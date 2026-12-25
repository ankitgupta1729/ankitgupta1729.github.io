---
slug: counting-and-recurrences
title: Counting: permutations to generating functions
subject: Discrete mathematics
unit: Combinatorics
exams: gate, tifr, cmi, iiith, cat, iit-jee
level: Beginner to exam level
summary: Count arrangements and selections without double counting, share identical objects with stars and bars, correct overcounts with inclusion–exclusion, use the pigeonhole principle in proofs, and solve recurrences by characteristic roots and generating functions.
refs:
  - MIT OpenCourseWare 6.042J: Mathematics for Computer Science | https://ocw.mit.edu/courses/6-042j-mathematics-for-computer-science-spring-2015/
  - NCERT Mathematics Class 11, Chapters 6 and 7 | https://ncert.nic.in/textbook.php
  - Herbert Wilf, generatingfunctionology (free from the author) | https://www2.math.upenn.edu/~wilf/DownldGF.html
  - Wikipedia: Inclusion–exclusion principle | https://en.wikipedia.org/wiki/Inclusion%E2%80%93exclusion_principle
---

## Count the passwords

A website wants a 4-character PIN made of digits. How many are there? Ten choices for the first character, ten for the second, and so on: $10^4 = 10{,}000$. Now forbid repeated digits: $10 \times 9 \times 8 \times 7 = 5040$. Now say the order does not matter, because you only want to know which four digits were used: each set of four digits was counted $4! = 24$ times, once for each order, so there are $5040 / 24 = 210$.

Those three answers use the three moves that all of counting is built from: **multiply** choices made in sequence, **divide** out orders you did not want to distinguish, and (soon) **subtract** what you counted twice. The hard part is never the arithmetic. It is deciding, before you calculate, what exactly counts as "different".

## The two rules and the basic formulas

**Sum rule.** If a task can be done in one of several disjoint ways, add the counts. **Product rule.** If it is done in stages, and each stage has a fixed number of options whatever happened before, multiply.

From these:

| Situation | Count |
|---|---|
| Arrange $n$ distinct objects in a row | $n!$ |
| Arrange $r$ of $n$ distinct objects in a row | ${}^nP_r = \dfrac{n!}{(n-r)!}$ |
| Choose $r$ of $n$, order irrelevant | $\dbinom{n}{r} = \dfrac{n!}{r!\,(n-r)!}$ |
| Length-$r$ strings from $n$ symbols, repeats allowed | $n^r$ |
| Arrange $n$ objects with $a$ alike of one kind, $b$ of another, ... | $\dfrac{n!}{a!\,b!\cdots}$ |
| $n$ distinct people round a table (rotations same) | $(n-1)!$ |
| $n$ distinct beads on a necklace (rotations and flips same) | $(n-1)!/2$, for $n \ge 3$ |
| Put $n$ distinct balls into $k$ distinct boxes | $k^n$ |

**Worked example 1.** How many distinct arrangements of the letters of BANANA?

Six letters with A three times and N twice: $\dfrac{6!}{3!\,2!} = \dfrac{720}{12} =$ **60**.

**Worked example 2 (CAT style).** Eight people sit at a round table. Two of them, Asha and Ravi, refuse to sit together. How many seatings?

All seatings: $(8-1)! = 5040$. Seatings with them together: glue them into one block, giving 7 units round a table, $(7-1)! = 720$, times 2 for the order inside the block, $1440$. **Answer: $5040 - 1440 = 3600$.**

### Useful identities

- **Symmetry**: $\binom{n}{r} = \binom{n}{n-r}$.
- **Pascal's rule**: $\binom{n}{r} = \binom{n-1}{r-1} + \binom{n-1}{r}$. (Either a particular element is chosen or it is not.)
- **Vandermonde**: $\sum_k \binom{m}{k}\binom{n}{r-k} = \binom{m+n}{r}$. (Choose $r$ people from $m$ men and $n$ women.)
- **Hockey stick**: $\binom{r}{r} + \binom{r+1}{r} + \dots + \binom{n}{r} = \binom{n+1}{r+1}$.

```figure Pascal's triangle. Adding down a diagonal (gold) gives the entry just below and to the side of where you stop (green): this is the hockey-stick identity.
<svg viewBox="0 0 560 325" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Pascal's triangle, rows 0 to 7, with the cells 1, 3, 6, 10, 15 down a diagonal highlighted and their sum 35 highlighted below">
<rect width="560" height="325" fill="#f7f8fe"/>
<g font-family="sans-serif" font-size="14" fill="#1b2160">
<rect x="256" y="16" width="48" height="28" rx="6" fill="#fff" stroke="#c9cfe8" stroke-width="1"/>
<text x="280" y="35" font-size="14" fill="#1b2160" text-anchor="middle">1</text>
<rect x="227" y="52" width="48" height="28" rx="6" fill="#fff" stroke="#c9cfe8" stroke-width="1"/>
<text x="251" y="71" font-size="14" fill="#1b2160" text-anchor="middle">1</text>
<rect x="285" y="52" width="48" height="28" rx="6" fill="#fff" stroke="#c9cfe8" stroke-width="1"/>
<text x="309" y="71" font-size="14" fill="#1b2160" text-anchor="middle">1</text>
<rect x="198" y="88" width="48" height="28" rx="6" fill="#fff" stroke="#c9cfe8" stroke-width="1"/>
<text x="222" y="107" font-size="14" fill="#1b2160" text-anchor="middle">1</text>
<rect x="256" y="88" width="48" height="28" rx="6" fill="#fff" stroke="#c9cfe8" stroke-width="1"/>
<text x="280" y="107" font-size="14" fill="#1b2160" text-anchor="middle">2</text>
<rect x="314" y="88" width="48" height="28" rx="6" fill="#fff4d6" stroke="#b7791f" stroke-width="1.5"/>
<text x="338" y="107" font-size="14" fill="#1b2160" text-anchor="middle" font-weight="bold">1</text>
<rect x="169" y="124" width="48" height="28" rx="6" fill="#fff" stroke="#c9cfe8" stroke-width="1"/>
<text x="193" y="143" font-size="14" fill="#1b2160" text-anchor="middle">1</text>
<rect x="227" y="124" width="48" height="28" rx="6" fill="#fff" stroke="#c9cfe8" stroke-width="1"/>
<text x="251" y="143" font-size="14" fill="#1b2160" text-anchor="middle">3</text>
<rect x="285" y="124" width="48" height="28" rx="6" fill="#fff4d6" stroke="#b7791f" stroke-width="1.5"/>
<text x="309" y="143" font-size="14" fill="#1b2160" text-anchor="middle" font-weight="bold">3</text>
<rect x="343" y="124" width="48" height="28" rx="6" fill="#fff" stroke="#c9cfe8" stroke-width="1"/>
<text x="367" y="143" font-size="14" fill="#1b2160" text-anchor="middle">1</text>
<rect x="140" y="160" width="48" height="28" rx="6" fill="#fff" stroke="#c9cfe8" stroke-width="1"/>
<text x="164" y="179" font-size="14" fill="#1b2160" text-anchor="middle">1</text>
<rect x="198" y="160" width="48" height="28" rx="6" fill="#fff" stroke="#c9cfe8" stroke-width="1"/>
<text x="222" y="179" font-size="14" fill="#1b2160" text-anchor="middle">4</text>
<rect x="256" y="160" width="48" height="28" rx="6" fill="#fff4d6" stroke="#b7791f" stroke-width="1.5"/>
<text x="280" y="179" font-size="14" fill="#1b2160" text-anchor="middle" font-weight="bold">6</text>
<rect x="314" y="160" width="48" height="28" rx="6" fill="#fff" stroke="#c9cfe8" stroke-width="1"/>
<text x="338" y="179" font-size="14" fill="#1b2160" text-anchor="middle">4</text>
<rect x="372" y="160" width="48" height="28" rx="6" fill="#fff" stroke="#c9cfe8" stroke-width="1"/>
<text x="396" y="179" font-size="14" fill="#1b2160" text-anchor="middle">1</text>
<rect x="111" y="196" width="48" height="28" rx="6" fill="#fff" stroke="#c9cfe8" stroke-width="1"/>
<text x="135" y="215" font-size="14" fill="#1b2160" text-anchor="middle">1</text>
<rect x="169" y="196" width="48" height="28" rx="6" fill="#fff" stroke="#c9cfe8" stroke-width="1"/>
<text x="193" y="215" font-size="14" fill="#1b2160" text-anchor="middle">5</text>
<rect x="227" y="196" width="48" height="28" rx="6" fill="#fff4d6" stroke="#b7791f" stroke-width="1.5"/>
<text x="251" y="215" font-size="14" fill="#1b2160" text-anchor="middle" font-weight="bold">10</text>
<rect x="285" y="196" width="48" height="28" rx="6" fill="#fff" stroke="#c9cfe8" stroke-width="1"/>
<text x="309" y="215" font-size="14" fill="#1b2160" text-anchor="middle">10</text>
<rect x="343" y="196" width="48" height="28" rx="6" fill="#fff" stroke="#c9cfe8" stroke-width="1"/>
<text x="367" y="215" font-size="14" fill="#1b2160" text-anchor="middle">5</text>
<rect x="401" y="196" width="48" height="28" rx="6" fill="#fff" stroke="#c9cfe8" stroke-width="1"/>
<text x="425" y="215" font-size="14" fill="#1b2160" text-anchor="middle">1</text>
<rect x="82" y="232" width="48" height="28" rx="6" fill="#fff" stroke="#c9cfe8" stroke-width="1"/>
<text x="106" y="251" font-size="14" fill="#1b2160" text-anchor="middle">1</text>
<rect x="140" y="232" width="48" height="28" rx="6" fill="#fff" stroke="#c9cfe8" stroke-width="1"/>
<text x="164" y="251" font-size="14" fill="#1b2160" text-anchor="middle">6</text>
<rect x="198" y="232" width="48" height="28" rx="6" fill="#fff4d6" stroke="#b7791f" stroke-width="1.5"/>
<text x="222" y="251" font-size="14" fill="#1b2160" text-anchor="middle" font-weight="bold">15</text>
<rect x="256" y="232" width="48" height="28" rx="6" fill="#fff" stroke="#c9cfe8" stroke-width="1"/>
<text x="280" y="251" font-size="14" fill="#1b2160" text-anchor="middle">20</text>
<rect x="314" y="232" width="48" height="28" rx="6" fill="#fff" stroke="#c9cfe8" stroke-width="1"/>
<text x="338" y="251" font-size="14" fill="#1b2160" text-anchor="middle">15</text>
<rect x="372" y="232" width="48" height="28" rx="6" fill="#fff" stroke="#c9cfe8" stroke-width="1"/>
<text x="396" y="251" font-size="14" fill="#1b2160" text-anchor="middle">6</text>
<rect x="430" y="232" width="48" height="28" rx="6" fill="#fff" stroke="#c9cfe8" stroke-width="1"/>
<text x="454" y="251" font-size="14" fill="#1b2160" text-anchor="middle">1</text>
<rect x="53" y="268" width="48" height="28" rx="6" fill="#fff" stroke="#c9cfe8" stroke-width="1"/>
<text x="77" y="287" font-size="14" fill="#1b2160" text-anchor="middle">1</text>
<rect x="111" y="268" width="48" height="28" rx="6" fill="#fff" stroke="#c9cfe8" stroke-width="1"/>
<text x="135" y="287" font-size="14" fill="#1b2160" text-anchor="middle">7</text>
<rect x="169" y="268" width="48" height="28" rx="6" fill="#fff" stroke="#c9cfe8" stroke-width="1"/>
<text x="193" y="287" font-size="14" fill="#1b2160" text-anchor="middle">21</text>
<rect x="227" y="268" width="48" height="28" rx="6" fill="#dcf2e3" stroke="#15803d" stroke-width="1.5"/>
<text x="251" y="287" font-size="14" fill="#1b2160" text-anchor="middle" font-weight="bold">35</text>
<rect x="285" y="268" width="48" height="28" rx="6" fill="#fff" stroke="#c9cfe8" stroke-width="1"/>
<text x="309" y="287" font-size="14" fill="#1b2160" text-anchor="middle">35</text>
<rect x="343" y="268" width="48" height="28" rx="6" fill="#fff" stroke="#c9cfe8" stroke-width="1"/>
<text x="367" y="287" font-size="14" fill="#1b2160" text-anchor="middle">21</text>
<rect x="401" y="268" width="48" height="28" rx="6" fill="#fff" stroke="#c9cfe8" stroke-width="1"/>
<text x="425" y="287" font-size="14" fill="#1b2160" text-anchor="middle">7</text>
<rect x="459" y="268" width="48" height="28" rx="6" fill="#fff" stroke="#c9cfe8" stroke-width="1"/>
<text x="483" y="287" font-size="14" fill="#1b2160" text-anchor="middle">1</text>
<text x="20" y="318" font-size="14" fill="#b7791f" text-anchor="start">1 + 3 + 6 + 10 + 15 = 35</text>
<text x="540" y="318" font-size="14" fill="#15803d" text-anchor="end">C(2,2) + … + C(6,2) = C(7,3)</text>
</g>
</svg>
```

## The binomial theorem

$$(a + b)^n = \sum_{r=0}^{n} \binom{n}{r} a^{n-r} b^r.$$

Why: expanding $n$ brackets, each term picks $a$ or $b$ from every bracket; the terms with exactly $r$ copies of $b$ number $\binom{n}{r}$. The general term is $T_{r+1} = \binom{n}{r} a^{n-r} b^r$.

Consequences, by putting in special values:

- $a = b = 1$: $\sum_r \binom{n}{r} = 2^n$ (the number of subsets).
- $a = 1, b = -1$: $\sum_r (-1)^r \binom{n}{r} = 0$, so even-sized and odd-sized subsets are equally many, $2^{n-1}$ each.
- Differentiate $(1+x)^n$ and put $x = 1$: $\sum_r r\binom{n}{r} = n\,2^{n-1}$.

The **multinomial theorem** extends this: the coefficient of $x_1^{a_1}\cdots x_k^{a_k}$ in $(x_1 + \dots + x_k)^n$ is $\dfrac{n!}{a_1!\cdots a_k!}$.

**Worked example 3 (JEE style).** Find the coefficient of $x^5$ in $\left(2x - \dfrac{1}{x}\right)^9$.

General term: $\binom{9}{r}(2x)^{9-r}\left(-\tfrac{1}{x}\right)^r = \binom{9}{r} 2^{9-r} (-1)^r x^{9-2r}$. We need $9 - 2r = 5$, so $r = 2$: $\binom{9}{2} \cdot 2^7 = 36 \times 128 =$ **4608**.

For a negative exponent the series never stops, and this is the formula stars and bars rests on:

$$\frac{1}{(1-x)^k} = \sum_{n \ge 0} \binom{n + k - 1}{k - 1} x^n.$$

## Stars and bars

How many ways can 7 identical sweets be shared among 3 children? Line up the 7 sweets as stars and drop in 2 bars to cut them into 3 groups. Every sharing gives exactly one picture, and every picture gives one sharing.

```figure Each row of 7 stars and 2 bars is one way to share 7 identical sweets among 3 children: the stars before the first bar go to child 1, and so on. Choosing which 2 of the 9 slots hold bars gives C(9, 2) = 36 ways.
<svg viewBox="0 0 560 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Stars and bars: seven stars and two bars in a row. Each arrangement is one way to share seven identical sweets among three children">
<rect width="560" height="240" fill="#f7f8fe"/>
<g font-family="sans-serif" font-size="14" fill="#1b2160">
<text x="54" y="68" font-size="28" fill="#b7791f" text-anchor="middle">★</text>
<rect x="40" y="34" width="28" height="44" rx="0" fill="none" stroke="#64748b" stroke-width="0.8"/>
<text x="84" y="68" font-size="28" fill="#b7791f" text-anchor="middle">★</text>
<rect x="70" y="34" width="28" height="44" rx="0" fill="none" stroke="#64748b" stroke-width="0.8"/>
<line x1="114" y1="38" x2="114" y2="74" stroke="#e8553a" stroke-width="4"/>
<rect x="100" y="34" width="28" height="44" rx="0" fill="none" stroke="#64748b" stroke-width="0.8"/>
<text x="144" y="68" font-size="28" fill="#b7791f" text-anchor="middle">★</text>
<rect x="130" y="34" width="28" height="44" rx="0" fill="none" stroke="#64748b" stroke-width="0.8"/>
<text x="174" y="68" font-size="28" fill="#b7791f" text-anchor="middle">★</text>
<rect x="160" y="34" width="28" height="44" rx="0" fill="none" stroke="#64748b" stroke-width="0.8"/>
<text x="204" y="68" font-size="28" fill="#b7791f" text-anchor="middle">★</text>
<rect x="190" y="34" width="28" height="44" rx="0" fill="none" stroke="#64748b" stroke-width="0.8"/>
<line x1="234" y1="38" x2="234" y2="74" stroke="#e8553a" stroke-width="4"/>
<rect x="220" y="34" width="28" height="44" rx="0" fill="none" stroke="#64748b" stroke-width="0.8"/>
<text x="264" y="68" font-size="28" fill="#b7791f" text-anchor="middle">★</text>
<rect x="250" y="34" width="28" height="44" rx="0" fill="none" stroke="#64748b" stroke-width="0.8"/>
<text x="294" y="68" font-size="28" fill="#b7791f" text-anchor="middle">★</text>
<rect x="280" y="34" width="28" height="44" rx="0" fill="none" stroke="#64748b" stroke-width="0.8"/>
<text x="330" y="64" font-size="15" fill="#1b2160" text-anchor="start">→ (2, 3, 2)</text>
<line x1="54" y1="108" x2="54" y2="144" stroke="#e8553a" stroke-width="4"/>
<rect x="40" y="104" width="28" height="44" rx="0" fill="none" stroke="#64748b" stroke-width="0.8"/>
<text x="84" y="138" font-size="28" fill="#b7791f" text-anchor="middle">★</text>
<rect x="70" y="104" width="28" height="44" rx="0" fill="none" stroke="#64748b" stroke-width="0.8"/>
<text x="114" y="138" font-size="28" fill="#b7791f" text-anchor="middle">★</text>
<rect x="100" y="104" width="28" height="44" rx="0" fill="none" stroke="#64748b" stroke-width="0.8"/>
<text x="144" y="138" font-size="28" fill="#b7791f" text-anchor="middle">★</text>
<rect x="130" y="104" width="28" height="44" rx="0" fill="none" stroke="#64748b" stroke-width="0.8"/>
<text x="174" y="138" font-size="28" fill="#b7791f" text-anchor="middle">★</text>
<rect x="160" y="104" width="28" height="44" rx="0" fill="none" stroke="#64748b" stroke-width="0.8"/>
<text x="204" y="138" font-size="28" fill="#b7791f" text-anchor="middle">★</text>
<rect x="190" y="104" width="28" height="44" rx="0" fill="none" stroke="#64748b" stroke-width="0.8"/>
<line x1="234" y1="108" x2="234" y2="144" stroke="#e8553a" stroke-width="4"/>
<rect x="220" y="104" width="28" height="44" rx="0" fill="none" stroke="#64748b" stroke-width="0.8"/>
<text x="264" y="138" font-size="28" fill="#b7791f" text-anchor="middle">★</text>
<rect x="250" y="104" width="28" height="44" rx="0" fill="none" stroke="#64748b" stroke-width="0.8"/>
<text x="294" y="138" font-size="28" fill="#b7791f" text-anchor="middle">★</text>
<rect x="280" y="104" width="28" height="44" rx="0" fill="none" stroke="#64748b" stroke-width="0.8"/>
<text x="330" y="134" font-size="15" fill="#1b2160" text-anchor="start">→ (0, 5, 2)</text>
<text x="54" y="208" font-size="28" fill="#b7791f" text-anchor="middle">★</text>
<rect x="40" y="174" width="28" height="44" rx="0" fill="none" stroke="#64748b" stroke-width="0.8"/>
<text x="84" y="208" font-size="28" fill="#b7791f" text-anchor="middle">★</text>
<rect x="70" y="174" width="28" height="44" rx="0" fill="none" stroke="#64748b" stroke-width="0.8"/>
<text x="114" y="208" font-size="28" fill="#b7791f" text-anchor="middle">★</text>
<rect x="100" y="174" width="28" height="44" rx="0" fill="none" stroke="#64748b" stroke-width="0.8"/>
<text x="144" y="208" font-size="28" fill="#b7791f" text-anchor="middle">★</text>
<rect x="130" y="174" width="28" height="44" rx="0" fill="none" stroke="#64748b" stroke-width="0.8"/>
<text x="174" y="208" font-size="28" fill="#b7791f" text-anchor="middle">★</text>
<rect x="160" y="174" width="28" height="44" rx="0" fill="none" stroke="#64748b" stroke-width="0.8"/>
<text x="204" y="208" font-size="28" fill="#b7791f" text-anchor="middle">★</text>
<rect x="190" y="174" width="28" height="44" rx="0" fill="none" stroke="#64748b" stroke-width="0.8"/>
<text x="234" y="208" font-size="28" fill="#b7791f" text-anchor="middle">★</text>
<rect x="220" y="174" width="28" height="44" rx="0" fill="none" stroke="#64748b" stroke-width="0.8"/>
<line x1="264" y1="178" x2="264" y2="214" stroke="#e8553a" stroke-width="4"/>
<rect x="250" y="174" width="28" height="44" rx="0" fill="none" stroke="#64748b" stroke-width="0.8"/>
<line x1="294" y1="178" x2="294" y2="214" stroke="#e8553a" stroke-width="4"/>
<rect x="280" y="174" width="28" height="44" rx="0" fill="none" stroke="#64748b" stroke-width="0.8"/>
<text x="330" y="204" font-size="15" fill="#1b2160" text-anchor="start">→ (7, 0, 0)</text>
<text x="470" y="30" font-size="14" fill="#1b2160" text-anchor="middle">9 slots,</text>
<text x="470" y="50" font-size="14" fill="#1b2160" text-anchor="middle">pick 2 for bars</text>
</g>
</svg>
```

> The number of solutions of x₁ + x₂ + ⋯ + xₖ = n in non-negative integers is C(n + k − 1, k − 1). In positive integers it is C(n − 1, k − 1).

For positive solutions, give each child one sweet first, then share the remaining $n - k$ freely: $\binom{n - k + k - 1}{k - 1} = \binom{n-1}{k-1}$. A lower bound $x_i \ge c$ is handled the same way: hand out $c$ first. An **upper** bound needs inclusion–exclusion, which comes next.

Other things stars and bars counts: the number of terms in the expansion of $(x_1 + \dots + x_k)^n$, which is $\binom{n+k-1}{k-1}$; and the number of ways to choose $n$ items from $k$ types with repetition allowed (multisets).

## Inclusion–exclusion

If you count the elements of $A \cup B$ as $|A| + |B|$, the overlap is counted twice, so subtract it. With three sets the triple overlap is added three times, subtracted three times, and must be added back once:

$$|A \cup B \cup C| = |A| + |B| + |C| - |A \cap B| - |A \cap C| - |B \cap C| + |A \cap B \cap C|.$$

In general, add the single sets, subtract the pairs, add the triples, and so on. An element lying in exactly $j \ge 1$ of the sets is counted $\binom{j}{1} - \binom{j}{2} + \dots = 1 - (1-1)^j = 1$ time, which is why the formula works.

**Worked example 4.** How many integers from 1 to 1000 are divisible by none of 2, 3, 5?

Divisible by 2, 3, 5: 500, 333, 200. By 6, 10, 15: 166, 100, 66. By 30: 33. The union has $1033 - 332 + 33 = 734$ elements. **None: $1000 - 734 = 266$.**

**Worked example 5.** How many solutions does $x_1 + x_2 + x_3 + x_4 = 10$ have with every $x_i \in \{0, 1, 2, 3, 4\}$?

Without the cap: $\binom{13}{3} = 286$. Let $A_i$ be the solutions with $x_i \ge 5$; hand 5 to $x_i$ first, leaving 5 to share: $\binom{8}{3} = 56$. Two variables $\ge 5$ use all 10: $\binom{3}{3} = 1$ way each, for $\binom{4}{2} = 6$ pairs. Three is impossible. **$286 - 4 \cdot 56 + 6 = 68$.**

### Derangements

A **derangement** is an arrangement in which nothing is in its own place: letters in envelopes, all wrong. Let $A_i$ be the arrangements fixing item $i$; any $j$ chosen items can be fixed in $(n-j)!$ ways. Inclusion–exclusion gives

$$D_n = n!\left(1 - \frac{1}{1!} + \frac{1}{2!} - \dots + \frac{(-1)^n}{n!}\right), \qquad D_n = (n-1)(D_{n-1} + D_{n-2}).$$

The values are $D_1 = 0, D_2 = 1, D_3 = 2, D_4 = 9, D_5 = 44, D_6 = 265$. The bracket is the start of the series for $e^{-1}$, so $D_n / n! \to 1/e \approx 0.368$, and $D_n$ is $n!/e$ rounded to the nearest integer.

**Worked example 6.** Five letters go into five addressed envelopes at random. Probability that every letter is in a wrong envelope?

$D_5 / 5! = 44/120 \approx$ **0.367**. And the probability that **exactly two** are right: choose the two, derange the other three: $\binom{5}{2} D_3 / 120 = 10 \cdot 2 / 120 = 1/6$.

The same method gives Euler's totient: for $n = p_1^{a_1}\cdots p_k^{a_k}$, the count of $1 \le m \le n$ coprime to $n$ is $\varphi(n) = n \prod_i (1 - 1/p_i)$. Worked example 4 is $\varphi$-like: $1000 \cdot \tfrac12 \cdot \tfrac23 \cdot \tfrac45 = 266.67$, close but not exact because 1000 is not a multiple of 30.

## The pigeonhole principle

> If more than k·m objects go into m boxes, some box gets more than k. In particular, n + 1 objects in n boxes put two in one box.

It is simple to state and the art is choosing the boxes. CMI, ISI and TIFR use it in proofs.

**Worked example 7.** Show that among any $n + 1$ numbers chosen from $\{1, 2, \dots, 2n\}$, one divides another.

Write each number as $2^k m$ with $m$ odd. The odd part $m$ is one of $1, 3, \dots, 2n - 1$: only $n$ boxes. With $n + 1$ numbers, two share the same odd part, say $2^a m$ and $2^b m$ with $a < b$. Then the first **divides** the second. ∎ (The bound is tight: $\{n+1, \dots, 2n\}$ has $n$ numbers and no divisibility.)

**Worked example 8.** In any group of 6 people, show there are 3 mutual friends or 3 mutual strangers.

Fix a person $P$. Of the other 5, at least 3 are on the same side for $P$ (pigeonhole with 2 boxes), say friends $A, B, C$. If any two of $A, B, C$ are friends, they and $P$ form a friendly triangle. If none are, $A, B, C$ are mutual strangers. ∎ This is the Ramsey number $R(3, 3) = 6$.

Other standard boxes: remainders mod $n$ (among any $n$ integers, some non-empty block of consecutive ones has sum divisible by $n$, via prefix sums), and the halves of a square for points in geometry.

## Recurrences

Many counts are easiest to describe by how they grow. Tiling a strip of length $n$ with squares (length 1) and dominoes (length 2): the last tile is a square, leaving a strip of length $n-1$, or a domino, leaving $n-2$. So $t_n = t_{n-1} + t_{n-2}$.

```figure The five tilings of a strip of length 4, split by the last tile. Each group is a complete list of shorter tilings with one tile added, which is why the counts add.
<svg viewBox="0 0 560 270" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="All five ways to tile a strip of length 4 with squares and dominoes, grouped by whether the last tile is a square or a domino">
<rect width="560" height="270" fill="#f7f8fe"/>
<g font-family="sans-serif" font-size="14" fill="#1b2160">
<text x="140" y="30" font-size="14" fill="#2a3bd1" text-anchor="middle" font-weight="bold">last tile a square: t₃ = 3</text>
<rect x="60" y="50" width="40" height="40" rx="4" fill="#e6e9fb" stroke="#2a3bd1" stroke-width="2"/>
<rect x="100" y="50" width="40" height="40" rx="4" fill="#e6e9fb" stroke="#2a3bd1" stroke-width="2"/>
<rect x="140" y="50" width="40" height="40" rx="4" fill="#e6e9fb" stroke="#2a3bd1" stroke-width="2"/>
<rect x="180" y="50" width="40" height="40" rx="4" fill="#e6e9fb" stroke="#2a3bd1" stroke-width="2"/>
<rect x="60" y="110" width="80" height="40" rx="4" fill="#fde3dd" stroke="#e8553a" stroke-width="2"/>
<rect x="140" y="110" width="40" height="40" rx="4" fill="#e6e9fb" stroke="#2a3bd1" stroke-width="2"/>
<rect x="180" y="110" width="40" height="40" rx="4" fill="#e6e9fb" stroke="#2a3bd1" stroke-width="2"/>
<rect x="60" y="170" width="40" height="40" rx="4" fill="#e6e9fb" stroke="#2a3bd1" stroke-width="2"/>
<rect x="100" y="170" width="80" height="40" rx="4" fill="#fde3dd" stroke="#e8553a" stroke-width="2"/>
<rect x="180" y="170" width="40" height="40" rx="4" fill="#e6e9fb" stroke="#2a3bd1" stroke-width="2"/>
<text x="420" y="30" font-size="14" fill="#e8553a" text-anchor="middle" font-weight="bold">last tile a domino: t₂ = 2</text>
<rect x="340" y="50" width="40" height="40" rx="4" fill="#e6e9fb" stroke="#2a3bd1" stroke-width="2"/>
<rect x="380" y="50" width="40" height="40" rx="4" fill="#e6e9fb" stroke="#2a3bd1" stroke-width="2"/>
<rect x="420" y="50" width="80" height="40" rx="4" fill="#fde3dd" stroke="#e8553a" stroke-width="2"/>
<rect x="340" y="110" width="80" height="40" rx="4" fill="#fde3dd" stroke="#e8553a" stroke-width="2"/>
<rect x="420" y="110" width="80" height="40" rx="4" fill="#fde3dd" stroke="#e8553a" stroke-width="2"/>
<text x="420" y="225" font-size="16" fill="#1b2160" text-anchor="middle" font-weight="bold">t₄ = t₃ + t₂ = 5</text>
<text x="420" y="250" font-size="13" fill="#64748b" text-anchor="middle">counts 1, 2, 3, 5, 8, … (Fibonacci)</text>
</g>
</svg>
```

### Linear recurrences with constant coefficients

For $a_n = c_1 a_{n-1} + c_2 a_{n-2}$, try $a_n = r^n$. Dividing by $r^{n-2}$ gives the **characteristic equation** $r^2 = c_1 r + c_2$.

- Two distinct roots $r_1, r_2$: $a_n = A r_1^n + B r_2^n$.
- A repeated root $r$: $a_n = (A + Bn) r^n$.

The constants come from the initial values. The same pattern extends to higher order: each root of multiplicity $k$ contributes $(A_0 + A_1 n + \dots + A_{k-1}n^{k-1}) r^n$.

**Worked example 9.** Solve $a_n = 5a_{n-1} - 6a_{n-2}$, $a_0 = 1$, $a_1 = 4$.

$r^2 - 5r + 6 = 0$, roots 2 and 3. $a_n = A \cdot 2^n + B \cdot 3^n$ with $A + B = 1$ and $2A + 3B = 4$, so $B = 2$, $A = -1$. **$a_n = 2 \cdot 3^n - 2^n$.** Check: $a_2 = 18 - 4 = 14 = 5 \cdot 4 - 6 \cdot 1$.

**Non-homogeneous** recurrences $a_n = c_1 a_{n-1} + \dots + f(n)$: the answer is the general homogeneous solution plus any one particular solution. Guess a particular solution of the same shape as $f(n)$: a constant for a constant, a polynomial for a polynomial, $C s^n$ for $s^n$. If $s$ is already a characteristic root, multiply the guess by $n$.

**Worked example 10 (Tower of Hanoi).** Moving $n$ discs takes $h_n = 2h_{n-1} + 1$ moves, $h_0 = 0$ (move $n-1$ discs aside, the big disc across, the $n-1$ back on top). A constant particular solution $c = 2c + 1$ gives $c = -1$, so $h_n = A \cdot 2^n - 1$ and $h_0 = 0$ forces $A = 1$: **$h_n = 2^n - 1$.**

**Worked example 11 (GATE pattern).** How many binary strings of length 10 have no two consecutive 1s?

A valid string ends in 0 (any valid string of length $n-1$ before it) or in 01 (any valid string of length $n-2$). So $a_n = a_{n-1} + a_{n-2}$, with $a_1 = 2$, $a_2 = 3$. Then $5, 8, 13, 21, 34, 55, 89, 144$: **$a_{10} = 144$.**

### Divide-and-conquer recurrences

GATE also asks for the order of $T(n) = a\,T(n/b) + \Theta(n^d)$. The **master theorem** compares $d$ with $\log_b a$:

- $d < \log_b a$: $T(n) = \Theta(n^{\log_b a})$;
- $d = \log_b a$: $T(n) = \Theta(n^d \log n)$;
- $d > \log_b a$: $T(n) = \Theta(n^d)$.

Merge sort, $2T(n/2) + n$: $\Theta(n \log n)$. Binary search, $T(n/2) + 1$: $\Theta(\log n)$. Strassen, $7T(n/2) + n^2$: $\Theta(n^{\log_2 7}) \approx \Theta(n^{2.81})$.

### Catalan numbers

$C_n = \dfrac{1}{n+1}\dbinom{2n}{n}$: $1, 1, 2, 5, 14, 42, 132$. They satisfy $C_{n+1} = \sum_{i=0}^{n} C_i C_{n-i}$ and count balanced strings of $n$ pairs of brackets, binary trees with $n$ internal nodes, binary search trees on $n$ keys, triangulations of a convex $(n+2)$-gon, and lattice paths that never cross the diagonal. With 4 keys there are **14** BSTs.

## Generating functions

A **generating function** packs a whole sequence into one power series, $A(x) = \sum_n a_n x^n$, so that counting becomes algebra. The key fact: multiplying series multiplies choices. The coefficient of $x^n$ in $A(x)B(x)$ counts ways to split $n$ into a part counted by $A$ and a part counted by $B$.

**Worked example 12.** In how many ways can you pay Rs 20 with coins of Rs 1, 2 and 5 (any number of each)?

The answer is the coefficient of $x^{20}$ in $\dfrac{1}{(1-x)(1-x^2)(1-x^5)}$: each factor $1 + x^c + x^{2c} + \dots$ chooses how much is paid with coin $c$. Group by the number of 5s: with $j$ fives, the remaining $20 - 5j$ is paid in 1s and 2s in $\lfloor (20 - 5j)/2 \rfloor + 1$ ways. For $j = 0, 1, 2, 3, 4$: $11 + 8 + 6 + 3 + 1 =$ **29**.

**Solving a recurrence.** For $a_n = 2a_{n-1} + 1$, $a_0 = 0$: multiply by $x^n$ and sum over $n \ge 1$:

$$A(x) = 2xA(x) + \frac{x}{1-x} \quad\Longrightarrow\quad A(x) = \frac{x}{(1-x)(1-2x)} = \frac{1}{1-2x} - \frac{1}{1-x}.$$

Reading off coefficients, $a_n = 2^n - 1$, the Hanoi answer again.

The program checks several answers in this lesson by brute force.

```python
from math import comb, factorial
from itertools import product, permutations

sols = sum(1 for x in product(range(5), repeat=4) if sum(x) == 10)
print("x1+..+x4 = 10, each at most 4:", sols, comb(13, 3) - 4 * comb(8, 3) + 6 * comb(3, 3))

print("1..1000 coprime to 30:", sum(1 for k in range(1, 1001) if k % 2 and k % 3 and k % 5))

der = sum(1 for p in permutations(range(5)) if all(p[i] != i for i in range(5)))
print("derangements of 5:", der, round(der / factorial(5), 4))

ways = [1] + [0] * 20
for coin in (1, 2, 5):
    for s in range(coin, 21):
        ways[s] += ways[s - coin]
print("ways to pay 20 with coins 1, 2, 5:", ways[20])

a = [1, 4]
for n in range(2, 8):
    a.append(5 * a[-1] - 6 * a[-2])
print(a, [2 * 3**n - 2**n for n in range(8)])
```

Output: 68 and 68, then 266, then 44 and 0.3667, then 29, then two identical lists starting `[1, 4, 14, 46, 146, ...]`.

## Shortcuts and traps

- **Decide what "different" means first.** Are the objects distinct? Are the boxes? Does order matter? Rotations? Write the answer to each before computing.
- **Distinct into distinct: $k^n$. Identical into distinct: stars and bars. Distinct into identical: Stirling numbers** (see [Sets, relations and lattices](/lessons/sets-relations-lattices)).
- **"At least one" is usually total minus "none".**
- **Upper limits in stars and bars need inclusion–exclusion**; lower limits just need handing out first.
- **Gluing** handles "must be together"; **total minus together** handles "must not be together"; the **gap method** (arrange the others, then place the restricted ones in the gaps) handles "no two together".
- **Circular arrangements fix one person** to kill rotations. Divide by 2 more only if flips are also the same (necklaces, garlands).
- **$D_n \approx n!/e$**; memorise $D_4 = 9$, $D_5 = 44$.
- **Repeated characteristic root gives $(A + Bn)r^n$.** Forgetting the $n$ is the commonest recurrence error.
- **Overcounting check:** if a "choose a leader, then choose the rest" argument counts each group several times, divide by that number.

## Test yourself

<details><summary>1. In how many ways can 10 identical balls go into 4 distinct boxes so that no box is empty?</summary>

Positive solutions of $x_1 + x_2 + x_3 + x_4 = 10$: $\binom{9}{3} = 84$.
</details>

<details><summary>2. How many 5-digit numbers have digits in strictly increasing order?</summary>

Pick any 5 distinct digits from 1 to 9 (0 cannot be the first digit, and in increasing order 0 could only come first); the order is then forced. $\binom{9}{5} = 126$.
</details>

<details><summary>3. Find the term independent of x in the expansion of (x squared plus 1 over x) to the power 6.</summary>

General term $\binom{6}{r} x^{2(6-r)} x^{-r} = \binom{6}{r} x^{12 - 3r}$. Need $12 - 3r = 0$, so $r = 4$: $\binom{6}{4} = 15$.
</details>

<details><summary>4. Solve the recurrence a(n) = 4 a(n-1) - 4 a(n-2) with a(0) = 1 and a(1) = 6.</summary>

$r^2 - 4r + 4 = 0$ has the repeated root 2, so $a_n = (A + Bn)2^n$. $a_0 = A = 1$; $a_1 = 2(1 + B) = 6$, so $B = 2$. Thus $a_n = (1 + 2n)2^n$. Check: $a_2 = 5 \cdot 4 = 20 = 4 \cdot 6 - 4 \cdot 1$.
</details>

<details><summary>5. Prove that among any 5 points inside a square of side 2, two are at distance at most square root of 2.</summary>

Cut the square into four unit squares. By pigeonhole, two of the five points lie in the same unit square (boundaries included), and two points in a unit square are at most its diagonal apart, $\sqrt{2}$.
</details>

<details><summary>6. How many permutations of 1, 2, ..., 6 leave exactly 2 numbers in their original place?</summary>

Choose the 2 fixed numbers, derange the remaining 4: $\binom{6}{2} D_4 = 15 \times 9 = 135$.
</details>

<details><summary>7. What is the order of T(n) = 4T(n/2) + n squared, and of T(n) = 3T(n/4) + n?</summary>

First: $\log_2 4 = 2 = d$, so $\Theta(n^2 \log n)$. Second: $\log_4 3 \approx 0.79 < 1 = d$, so $\Theta(n)$.
</details>

<details><summary>8. A shop sells 4 kinds of samosa. In how many ways can you buy 6 samosas?</summary>

Choosing 6 items from 4 types with repetition is stars and bars: $\binom{6 + 4 - 1}{4 - 1} = \binom{9}{3} = 84$.
</details>
