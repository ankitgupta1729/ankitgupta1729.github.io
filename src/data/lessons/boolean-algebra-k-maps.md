---
slug: boolean-algebra-k-maps
title: Boolean algebra and K-map minimisation
subject: Digital logic
unit: Boolean algebra
exams: gate
level: Beginner to exam level
summary: Use the laws of Boolean algebra to simplify expressions, write any truth table as a sum of minterms or a product of maxterms, minimise functions of up to four variables with Karnaugh maps (don't cares included), count prime and essential prime implicants, and build anything from NAND or NOR alone.
refs:
  - MIT OpenCourseWare 6.004: Computation Structures | https://ocw.mit.edu/courses/6-004-computation-structures-spring-2017/
  - Wikipedia: Karnaugh map | https://en.wikipedia.org/wiki/Karnaugh_map
  - Wikipedia: Boolean algebra | https://en.wikipedia.org/wiki/Boolean_algebra
  - Wikipedia: Quine–McCluskey algorithm | https://en.wikipedia.org/wiki/Quine%E2%80%93McCluskey_algorithm
sims:
  - computer | Inside a computer in 3D
---

## Three judges and a buzzer

A talent show has three judges, A, B and C. Each presses a button (1) or doesn't (0). A buzzer should sound when at least two of them press. Write down every case:

| A | B | C | buzz |
|---|---|---|---|
| 0 | 0 | 0 | 0 |
| 0 | 0 | 1 | 0 |
| 0 | 1 | 0 | 0 |
| 0 | 1 | 1 | 1 |
| 1 | 0 | 0 | 0 |
| 1 | 0 | 1 | 1 |
| 1 | 1 | 0 | 1 |
| 1 | 1 | 1 | 1 |

Reading the table row by row gives one honest formula: buzz when (not A and B and C) or (A and not B and C) or (A and B and not C) or (A and B and C). In symbols,

$$f = A'BC + AB'C + ABC' + ABC.$$

That needs four 3-input AND gates and a 4-input OR. But think about it as a person: the buzzer sounds if A and B both press, or B and C do, or A and C do. So $f = AB + BC + CA$, three 2-input ANDs and a 3-input OR. Same behaviour, about half the hardware.

Getting from the first formula to the second, reliably and for any function, is what this lesson is about. Boolean algebra gives the rules; the Karnaugh map turns the rules into a picture you can read at a glance.

## The laws, and why each one is true

Boolean algebra works on two values, 0 and 1, with three operations: AND (written $AB$ or $A \cdot B$), OR ($A + B$) and NOT ($A'$ or $\bar A$). Every law below can be checked by trying all values, which is the surest proof you have.

| Law | AND form | OR form |
|---|---|---|
| Identity | $A \cdot 1 = A$ | $A + 0 = A$ |
| Null (domination) | $A \cdot 0 = 0$ | $A + 1 = 1$ |
| Idempotent | $AA = A$ | $A + A = A$ |
| Complement | $AA' = 0$ | $A + A' = 1$ |
| Involution | $(A')' = A$ | |
| Commutative, associative | $AB = BA$, $(AB)C = A(BC)$ | same with $+$ |
| Distributive | $A(B + C) = AB + AC$ | $A + BC = (A + B)(A + C)$ |
| Absorption | $A(A + B) = A$ | $A + AB = A$ |
| De Morgan | $(AB)' = A' + B'$ | $(A + B)' = A'B'$ |

Two of these surprise people who know ordinary algebra.

The second distributive law, $A + BC = (A+B)(A+C)$, has no match in school algebra. Expand the right side: $AA + AC + AB + BC = A + AC + AB + BC = A(1 + C + B) + BC = A + BC$, using $AA = A$ and then $1 + C + B = 1$.

Absorption says that once $A$ is in an OR, any term that contains $A$ adds nothing: if $A = 1$ the whole thing is already 1, and if $A = 0$ then $AB = 0$ too.

Three derived rules do most of the work in exams:

- **Redundant literal:** $A + A'B = A + B$. Proof: $A + A'B = (A + A')(A + B) = 1 \cdot (A + B)$. In words: in the second term we only reach $A'B$ when $A$ is 0, so the $A'$ tells us nothing new.
- **Consensus:** $AB + A'C + BC = AB + A'C$. The term $BC$ is the "consensus" of $AB$ and $A'C$ and is redundant. Proof: $BC = BC(A + A') = ABC + A'BC$; the first piece is absorbed by $AB$ and the second by $A'C$.
- **Dual of consensus:** $(A + B)(A' + C)(B + C) = (A + B)(A' + C)$.

> The duality principle: swap AND with OR and 0 with 1 everywhere in a true identity, and you get another true identity.

That is why every law in the table comes in pairs. Duality applies to identities, not to functions: the dual of $f = AB$ is $A + B$, a different function.

### A short algebraic simplification

Simplify $f = A'B'C + A'BC + AB'C + ABC$. Group the first two and the last two: $A'C(B' + B) + AC(B' + B) = A'C + AC = C(A' + A) = C$. **f = C.** Every term had $C$, and the other two variables ran through all four combinations, so they cancel out. Spotting that pattern is exactly what a K-map does for you.

## Minterms, maxterms and the two standard forms

A **minterm** of $n$ variables is an AND of all of them, each plain or complemented, that is 1 on exactly one row of the truth table. For row $ABC = 101$, the minterm is $AB'C$: plain where the bit is 1, primed where it is 0. Number it by the row in binary, so $AB'C = m_5$.

A **maxterm** is an OR of all variables that is 0 on exactly one row. For row 101 it is $A' + B + C'$: primed where the bit is 1. This is $M_5$, and $M_5 = m_5'$ by De Morgan.

Any function is the OR of the minterms of its 1-rows (**canonical sum of products**, SOP) and the AND of the maxterms of its 0-rows (**canonical product of sums**, POS). For the judges,

$$f = \sum m(3, 5, 6, 7) = \prod M(0, 1, 2, 4).$$

The index lists are complements of each other: every row is either a 1-row or a 0-row. And $f' = \sum m(0,1,2,4)$.

Counting facts that exams like:

- A function of $n$ variables is fixed by its $2^n$ output bits, so there are $2^{2^n}$ functions: 16 of two variables, 256 of three.
- A function is **self-dual** if its dual equals itself, which happens exactly when $f(A', B', C') = f(A,B,C)'$: rows that are bitwise complements must have opposite outputs. The $2^n$ rows pair up into $2^{n-1}$ pairs and only one output per pair is free, so there are $2^{2^{n-1}}$ self-dual functions: 16 for $n = 3$. The majority function is one of them.

## Karnaugh maps: adjacency you can see

The algebra step that does all the work is $XY + XY' = X$: two terms that differ in exactly one variable merge, and that variable disappears. A **Karnaugh map** lays out the truth table so that rows differing in one bit sit next to each other.

The trick is the column order 00, 01, 11, 10 (a **Gray code**): neighbours differ in one bit, and so do the two ends, 10 and 00. So the map wraps around left to right and top to bottom, like the surface of a doughnut.

```figure Grouping a 4-variable map: the four corners are neighbours because the map wraps round, and the four middle cells form a square.
<svg viewBox="0 0 600 310" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Four-variable K-map with ones in the four corners grouped as B prime D prime and four central ones grouped as BD">
<rect width="600" height="310" fill="#f7f8fe"/>
<text x="96" y="38" font-size="13" text-anchor="end" fill="#1b2160" font-family="sans-serif">AB\CD</text>
<text x="135" y="40" font-size="13" text-anchor="middle" fill="#64748b" font-family="sans-serif">00</text>
<text x="185" y="40" font-size="13" text-anchor="middle" fill="#64748b" font-family="sans-serif">01</text>
<text x="235" y="40" font-size="13" text-anchor="middle" fill="#64748b" font-family="sans-serif">11</text>
<text x="285" y="40" font-size="13" text-anchor="middle" fill="#64748b" font-family="sans-serif">10</text>
<text x="100" y="80" font-size="13" text-anchor="end" fill="#64748b" font-family="sans-serif">00</text>
<text x="100" y="130" font-size="13" text-anchor="end" fill="#64748b" font-family="sans-serif">01</text>
<text x="100" y="180" font-size="13" text-anchor="end" fill="#64748b" font-family="sans-serif">11</text>
<text x="100" y="230" font-size="13" text-anchor="end" fill="#64748b" font-family="sans-serif">10</text>
<rect x="110" y="50" width="50" height="50" fill="#fff" stroke="#64748b" stroke-width="1"/>
<text x="135" y="81" font-size="16" text-anchor="middle" fill="#1b2160" font-weight="bold" font-family="sans-serif">1</text>
<rect x="160" y="50" width="50" height="50" fill="#fff" stroke="#64748b" stroke-width="1"/>
<text x="185" y="81" font-size="16" text-anchor="middle" fill="#9aa3b8" font-family="sans-serif">0</text>
<rect x="210" y="50" width="50" height="50" fill="#fff" stroke="#64748b" stroke-width="1"/>
<text x="235" y="81" font-size="16" text-anchor="middle" fill="#9aa3b8" font-family="sans-serif">0</text>
<rect x="260" y="50" width="50" height="50" fill="#fff" stroke="#64748b" stroke-width="1"/>
<text x="285" y="81" font-size="16" text-anchor="middle" fill="#1b2160" font-weight="bold" font-family="sans-serif">1</text>
<rect x="110" y="100" width="50" height="50" fill="#fff" stroke="#64748b" stroke-width="1"/>
<text x="135" y="131" font-size="16" text-anchor="middle" fill="#9aa3b8" font-family="sans-serif">0</text>
<rect x="160" y="100" width="50" height="50" fill="#fff" stroke="#64748b" stroke-width="1"/>
<text x="185" y="131" font-size="16" text-anchor="middle" fill="#1b2160" font-weight="bold" font-family="sans-serif">1</text>
<rect x="210" y="100" width="50" height="50" fill="#fff" stroke="#64748b" stroke-width="1"/>
<text x="235" y="131" font-size="16" text-anchor="middle" fill="#1b2160" font-weight="bold" font-family="sans-serif">1</text>
<rect x="260" y="100" width="50" height="50" fill="#fff" stroke="#64748b" stroke-width="1"/>
<text x="285" y="131" font-size="16" text-anchor="middle" fill="#9aa3b8" font-family="sans-serif">0</text>
<rect x="110" y="150" width="50" height="50" fill="#fff" stroke="#64748b" stroke-width="1"/>
<text x="135" y="181" font-size="16" text-anchor="middle" fill="#9aa3b8" font-family="sans-serif">0</text>
<rect x="160" y="150" width="50" height="50" fill="#fff" stroke="#64748b" stroke-width="1"/>
<text x="185" y="181" font-size="16" text-anchor="middle" fill="#1b2160" font-weight="bold" font-family="sans-serif">1</text>
<rect x="210" y="150" width="50" height="50" fill="#fff" stroke="#64748b" stroke-width="1"/>
<text x="235" y="181" font-size="16" text-anchor="middle" fill="#1b2160" font-weight="bold" font-family="sans-serif">1</text>
<rect x="260" y="150" width="50" height="50" fill="#fff" stroke="#64748b" stroke-width="1"/>
<text x="285" y="181" font-size="16" text-anchor="middle" fill="#9aa3b8" font-family="sans-serif">0</text>
<rect x="110" y="200" width="50" height="50" fill="#fff" stroke="#64748b" stroke-width="1"/>
<text x="135" y="231" font-size="16" text-anchor="middle" fill="#1b2160" font-weight="bold" font-family="sans-serif">1</text>
<rect x="160" y="200" width="50" height="50" fill="#fff" stroke="#64748b" stroke-width="1"/>
<text x="185" y="231" font-size="16" text-anchor="middle" fill="#9aa3b8" font-family="sans-serif">0</text>
<rect x="210" y="200" width="50" height="50" fill="#fff" stroke="#64748b" stroke-width="1"/>
<text x="235" y="231" font-size="16" text-anchor="middle" fill="#9aa3b8" font-family="sans-serif">0</text>
<rect x="260" y="200" width="50" height="50" fill="#fff" stroke="#64748b" stroke-width="1"/>
<text x="285" y="231" font-size="16" text-anchor="middle" fill="#1b2160" font-weight="bold" font-family="sans-serif">1</text>
<rect x="114" y="54" width="42" height="42" rx="12" fill="none" stroke="#2a3bd1" stroke-width="2.5"/>
<rect x="264" y="54" width="42" height="42" rx="12" fill="none" stroke="#2a3bd1" stroke-width="2.5"/>
<rect x="114" y="204" width="42" height="42" rx="12" fill="none" stroke="#2a3bd1" stroke-width="2.5"/>
<rect x="264" y="204" width="42" height="42" rx="12" fill="none" stroke="#2a3bd1" stroke-width="2.5"/>
<rect x="167" y="107" width="86" height="86" rx="12" fill="none" stroke="#e8553a" stroke-width="2.5"/>
<text x="157" y="96" font-size="10" text-anchor="end" fill="#64748b" font-family="sans-serif">0</text>
<text x="207" y="96" font-size="10" text-anchor="end" fill="#64748b" font-family="sans-serif">1</text>
<text x="257" y="96" font-size="10" text-anchor="end" fill="#64748b" font-family="sans-serif">3</text>
<text x="307" y="96" font-size="10" text-anchor="end" fill="#64748b" font-family="sans-serif">2</text>
<text x="157" y="146" font-size="10" text-anchor="end" fill="#64748b" font-family="sans-serif">4</text>
<text x="207" y="146" font-size="10" text-anchor="end" fill="#64748b" font-family="sans-serif">5</text>
<text x="257" y="146" font-size="10" text-anchor="end" fill="#64748b" font-family="sans-serif">7</text>
<text x="307" y="146" font-size="10" text-anchor="end" fill="#64748b" font-family="sans-serif">6</text>
<text x="157" y="196" font-size="10" text-anchor="end" fill="#64748b" font-family="sans-serif">12</text>
<text x="207" y="196" font-size="10" text-anchor="end" fill="#64748b" font-family="sans-serif">13</text>
<text x="257" y="196" font-size="10" text-anchor="end" fill="#64748b" font-family="sans-serif">15</text>
<text x="307" y="196" font-size="10" text-anchor="end" fill="#64748b" font-family="sans-serif">14</text>
<text x="157" y="246" font-size="10" text-anchor="end" fill="#64748b" font-family="sans-serif">8</text>
<text x="207" y="246" font-size="10" text-anchor="end" fill="#64748b" font-family="sans-serif">9</text>
<text x="257" y="246" font-size="10" text-anchor="end" fill="#64748b" font-family="sans-serif">11</text>
<text x="307" y="246" font-size="10" text-anchor="end" fill="#64748b" font-family="sans-serif">10</text>
<text x="420" y="90" font-size="13" text-anchor="start" fill="#2a3bd1" font-weight="bold" font-family="sans-serif">Blue: the four corners</text>
<text x="420" y="110" font-size="13" text-anchor="start" fill="#1b2160" font-family="sans-serif">are all adjacent (the map</text>
<text x="420" y="128" font-size="13" text-anchor="start" fill="#1b2160" font-family="sans-serif">wraps both ways): B'D'</text>
<text x="420" y="170" font-size="13" text-anchor="start" fill="#e8553a" font-weight="bold" font-family="sans-serif">Coral: the middle square</text>
<text x="420" y="190" font-size="13" text-anchor="start" fill="#1b2160" font-family="sans-serif">B = 1 and D = 1: BD</text>
<text x="210" y="290" font-size="15" text-anchor="middle" fill="#1b2160" font-weight="bold" font-family="sans-serif">f = B'D' + BD</text>
</svg>
```

The small grey number in each cell is its minterm index. Notice the order: row 01 holds 4, 5, 7, 6, not 4, 5, 6, 7. Filling cells in plain binary order is the most common way to ruin a K-map.

The rules for grouping:

1. Circle only 1s, in rectangles of 1, 2, 4, 8 or 16 cells (powers of two). Rectangles may wrap round the edges.
2. Make each group as large as possible. A group of $2^k$ cells removes $k$ variables.
3. Use as few groups as possible, but cover every 1. Groups may overlap.
4. Read each group by keeping only the variables that stay constant across it.

For the figure, the four corners all have $B = 0$ and $D = 0$ (A and C both change), giving $B'D'$. The middle square has $B = 1$, $D = 1$, giving $BD$. So $f = B'D' + BD$, which is $(B \oplus D)'$, the XNOR of B and D. Two literals per term instead of four.

For three variables the map is 2 rows by 4 columns (A on the side, BC across). The judges' ones are at 3, 5, 6, 7: three overlapping pairs, each containing cell 7, give $BC$, $AC$ and $AB$. That is the formula we guessed.

### Don't cares

Sometimes some input combinations can never happen (a BCD digit is never 1010 to 1111) or we simply don't mind the output. Mark them X. An X may be treated as 1 if it helps make a bigger group and as 0 otherwise. You never have to cover an X.

**Example.** Minimise $f(A,B,C,D) = \sum m(1, 3, 7, 11, 15) + d(0, 2, 5)$.

- 3, 7, 11, 15 form the column $CD = 11$: the group $CD$.
- That leaves 1. Using don't cares, 1 can join 0, 2, 3 to make $A'B'$, or join 3, 5, 7 to make $A'D$. Both are quads.

**Answer: $f = CD + A'B'$ or $f = CD + A'D$.** Both are minimal. The two answers differ on cells 0, 2 and 5, which is allowed because those are don't cares. If an MCQ offers only one of them, either can be right; check each option against the 1-cells and 0-cells rather than hunting for "the" answer.

### Product of sums from the zeros

To get a minimal POS, group the **0s** instead. Each group of zeros gives a term of $f'$; then De Morgan turns it into a sum. Shortcut: write the sum directly by priming the variables that are 1 across the group and leaving plain those that are 0.

**Example.** $f = \sum m(0, 1, 2, 5, 8, 9, 10)$.

- Grouping the ones: $f = B'C' + B'D' + A'C'D$ (7 literals).
- The zeros are at 3, 4, 6, 7, 11, 12, 13, 14, 15. They group as $CD$, $BD'$ and $AB$, so $f' = CD + BD' + AB$.
- De Morgan: **$f = (C' + D')(B' + D)(A' + B')$**, 6 literals.

Here POS is cheaper. Neither form is always better, so when a question asks for "the minimal expression" check whether it means minimal SOP.

## Prime implicants and essential prime implicants

Exams ask you to count these, so the definitions must be exact.

- An **implicant** is a product term that is 1 only where $f$ is 1 (or don't care). On the map, any legal rectangle of 1s and Xs.
- A **prime implicant** (PI) is an implicant that can't be made bigger: no larger rectangle of 1s and Xs contains it.
- An **essential prime implicant** (EPI) is a PI that covers some 1-cell that no other PI covers. Every minimal SOP must contain every EPI.

The procedure: list all PIs; mark the EPIs (look for 1-cells circled only once); include them; then cover any 1s left over with as few extra PIs as possible.

```figure Each solid group holds a 1 that no other group can reach, so all four are essential. The dashed quad BD is the biggest group on the map, yet the minimal answer leaves it out.
<svg viewBox="0 0 640 310" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="K-map with four essential prime implicants drawn solid and one redundant prime implicant BD drawn dashed">
<rect width="640" height="310" fill="#f7f8fe"/>
<text x="96" y="38" font-size="13" text-anchor="end" fill="#1b2160" font-family="sans-serif">AB\CD</text>
<text x="135" y="40" font-size="13" text-anchor="middle" fill="#64748b" font-family="sans-serif">00</text>
<text x="185" y="40" font-size="13" text-anchor="middle" fill="#64748b" font-family="sans-serif">01</text>
<text x="235" y="40" font-size="13" text-anchor="middle" fill="#64748b" font-family="sans-serif">11</text>
<text x="285" y="40" font-size="13" text-anchor="middle" fill="#64748b" font-family="sans-serif">10</text>
<text x="100" y="80" font-size="13" text-anchor="end" fill="#64748b" font-family="sans-serif">00</text>
<text x="100" y="130" font-size="13" text-anchor="end" fill="#64748b" font-family="sans-serif">01</text>
<text x="100" y="180" font-size="13" text-anchor="end" fill="#64748b" font-family="sans-serif">11</text>
<text x="100" y="230" font-size="13" text-anchor="end" fill="#64748b" font-family="sans-serif">10</text>
<rect x="110" y="50" width="50" height="50" fill="#fff" stroke="#64748b" stroke-width="1"/>
<text x="135" y="81" font-size="16" text-anchor="middle" fill="#9aa3b8" font-family="sans-serif">0</text>
<rect x="160" y="50" width="50" height="50" fill="#fff" stroke="#64748b" stroke-width="1"/>
<text x="185" y="81" font-size="16" text-anchor="middle" fill="#9aa3b8" font-family="sans-serif">0</text>
<rect x="210" y="50" width="50" height="50" fill="#fff" stroke="#64748b" stroke-width="1"/>
<text x="235" y="81" font-size="16" text-anchor="middle" fill="#1b2160" font-weight="bold" font-family="sans-serif">1</text>
<rect x="260" y="50" width="50" height="50" fill="#fff" stroke="#64748b" stroke-width="1"/>
<text x="285" y="81" font-size="16" text-anchor="middle" fill="#9aa3b8" font-family="sans-serif">0</text>
<rect x="110" y="100" width="50" height="50" fill="#fff" stroke="#64748b" stroke-width="1"/>
<text x="135" y="131" font-size="16" text-anchor="middle" fill="#1b2160" font-weight="bold" font-family="sans-serif">1</text>
<rect x="160" y="100" width="50" height="50" fill="#fff" stroke="#64748b" stroke-width="1"/>
<text x="185" y="131" font-size="16" text-anchor="middle" fill="#1b2160" font-weight="bold" font-family="sans-serif">1</text>
<rect x="210" y="100" width="50" height="50" fill="#fff" stroke="#64748b" stroke-width="1"/>
<text x="235" y="131" font-size="16" text-anchor="middle" fill="#1b2160" font-weight="bold" font-family="sans-serif">1</text>
<rect x="260" y="100" width="50" height="50" fill="#fff" stroke="#64748b" stroke-width="1"/>
<text x="285" y="131" font-size="16" text-anchor="middle" fill="#9aa3b8" font-family="sans-serif">0</text>
<rect x="110" y="150" width="50" height="50" fill="#fff" stroke="#64748b" stroke-width="1"/>
<text x="135" y="181" font-size="16" text-anchor="middle" fill="#9aa3b8" font-family="sans-serif">0</text>
<rect x="160" y="150" width="50" height="50" fill="#fff" stroke="#64748b" stroke-width="1"/>
<text x="185" y="181" font-size="16" text-anchor="middle" fill="#1b2160" font-weight="bold" font-family="sans-serif">1</text>
<rect x="210" y="150" width="50" height="50" fill="#fff" stroke="#64748b" stroke-width="1"/>
<text x="235" y="181" font-size="16" text-anchor="middle" fill="#1b2160" font-weight="bold" font-family="sans-serif">1</text>
<rect x="260" y="150" width="50" height="50" fill="#fff" stroke="#64748b" stroke-width="1"/>
<text x="285" y="181" font-size="16" text-anchor="middle" fill="#1b2160" font-weight="bold" font-family="sans-serif">1</text>
<rect x="110" y="200" width="50" height="50" fill="#fff" stroke="#64748b" stroke-width="1"/>
<text x="135" y="231" font-size="16" text-anchor="middle" fill="#9aa3b8" font-family="sans-serif">0</text>
<rect x="160" y="200" width="50" height="50" fill="#fff" stroke="#64748b" stroke-width="1"/>
<text x="185" y="231" font-size="16" text-anchor="middle" fill="#1b2160" font-weight="bold" font-family="sans-serif">1</text>
<rect x="210" y="200" width="50" height="50" fill="#fff" stroke="#64748b" stroke-width="1"/>
<text x="235" y="231" font-size="16" text-anchor="middle" fill="#9aa3b8" font-family="sans-serif">0</text>
<rect x="260" y="200" width="50" height="50" fill="#fff" stroke="#64748b" stroke-width="1"/>
<text x="285" y="231" font-size="16" text-anchor="middle" fill="#9aa3b8" font-family="sans-serif">0</text>
<rect x="214" y="54" width="42" height="92" rx="12" fill="none" stroke="#2a3bd1" stroke-width="2.5"/>
<rect x="117" y="107" width="86" height="36" rx="12" fill="none" stroke="#15803d" stroke-width="2.5"/>
<rect x="170" y="160" width="30" height="80" rx="12" fill="none" stroke="#7c3aed" stroke-width="2.5"/>
<rect x="214" y="154" width="92" height="42" rx="12" fill="none" stroke="#b7791f" stroke-width="2.5"/>
<rect x="167" y="107" width="86" height="86" rx="12" fill="none" stroke="#e8553a" stroke-width="2.5" stroke-dasharray="6 4"/>
<text x="157" y="96" font-size="10" text-anchor="end" fill="#64748b" font-family="sans-serif">0</text>
<text x="207" y="96" font-size="10" text-anchor="end" fill="#64748b" font-family="sans-serif">1</text>
<text x="257" y="96" font-size="10" text-anchor="end" fill="#64748b" font-family="sans-serif">3</text>
<text x="307" y="96" font-size="10" text-anchor="end" fill="#64748b" font-family="sans-serif">2</text>
<text x="157" y="146" font-size="10" text-anchor="end" fill="#64748b" font-family="sans-serif">4</text>
<text x="207" y="146" font-size="10" text-anchor="end" fill="#64748b" font-family="sans-serif">5</text>
<text x="257" y="146" font-size="10" text-anchor="end" fill="#64748b" font-family="sans-serif">7</text>
<text x="307" y="146" font-size="10" text-anchor="end" fill="#64748b" font-family="sans-serif">6</text>
<text x="157" y="196" font-size="10" text-anchor="end" fill="#64748b" font-family="sans-serif">12</text>
<text x="207" y="196" font-size="10" text-anchor="end" fill="#64748b" font-family="sans-serif">13</text>
<text x="257" y="196" font-size="10" text-anchor="end" fill="#64748b" font-family="sans-serif">15</text>
<text x="307" y="196" font-size="10" text-anchor="end" fill="#64748b" font-family="sans-serif">14</text>
<text x="157" y="246" font-size="10" text-anchor="end" fill="#64748b" font-family="sans-serif">8</text>
<text x="207" y="246" font-size="10" text-anchor="end" fill="#64748b" font-family="sans-serif">9</text>
<text x="257" y="246" font-size="10" text-anchor="end" fill="#64748b" font-family="sans-serif">11</text>
<text x="307" y="246" font-size="10" text-anchor="end" fill="#64748b" font-family="sans-serif">10</text>
<text x="400" y="70" font-size="14" text-anchor="start" fill="#2a3bd1" font-weight="bold" font-family="sans-serif">A'CD</text>
<text x="400" y="88" font-size="13" text-anchor="start" fill="#1b2160" font-family="sans-serif">covers 3 alone</text>
<text x="400" y="108" font-size="14" text-anchor="start" fill="#15803d" font-weight="bold" font-family="sans-serif">A'BC'</text>
<text x="400" y="126" font-size="13" text-anchor="start" fill="#1b2160" font-family="sans-serif">covers 4 alone</text>
<text x="400" y="146" font-size="14" text-anchor="start" fill="#7c3aed" font-weight="bold" font-family="sans-serif">AC'D</text>
<text x="400" y="164" font-size="13" text-anchor="start" fill="#1b2160" font-family="sans-serif">covers 9 alone</text>
<text x="400" y="184" font-size="14" text-anchor="start" fill="#b7791f" font-weight="bold" font-family="sans-serif">ABC</text>
<text x="400" y="202" font-size="13" text-anchor="start" fill="#1b2160" font-family="sans-serif">covers 14 alone</text>
<text x="400" y="222" font-size="14" text-anchor="start" fill="#e8553a" font-weight="bold" font-family="sans-serif">BD (dashed)</text>
<text x="400" y="240" font-size="13" text-anchor="start" fill="#1b2160" font-family="sans-serif">prime, but every one</text>
<text x="400" y="258" font-size="13" text-anchor="start" fill="#1b2160" font-family="sans-serif">of its cells is already covered</text>
<text x="210" y="290" font-size="14" text-anchor="middle" fill="#1b2160" font-weight="bold" font-family="sans-serif">f = A'CD + A'BC' + AC'D + ABC</text>
</svg>
```

**Example.** For $f = \sum m(3, 4, 5, 7, 9, 13, 14, 15)$ there are **5 PIs**: $A'CD$, $A'BC'$, $AC'D$, $ABC$ and $BD$. Cell 3 lies only in $A'CD$, cell 4 only in $A'BC'$, cell 9 only in $AC'D$, cell 14 only in $ABC$, so those **4 are essential**. Together they already cover 5, 7, 13 and 15, so the big quad $BD$, though prime and the largest group on the map, is not needed. Greedily grabbing the biggest group first gives five terms; the correct minimum has four.

**Example (no essentials at all).** Take $f(A,B,C) = \sum m(0, 1, 2, 5, 6, 7)$. The ones form a ring around the map. Each 1 lies in exactly two pairs, so there are 6 PIs ($A'B'$, $A'C'$, $B'C$, $BC'$, $AC$, $AB$) and **0 EPIs**. Two different 3-term covers are minimal: $A'B' + BC' + AC$ and $A'C' + B'C + AB$. This is a **cyclic** function, and it is the standard counterexample to "the minimal SOP is unique".

For more than four or five variables, maps become hard to read and the same idea is carried out in a table by the **Quine–McCluskey** method: merge minterms that differ in one bit, repeat, and whatever never merges is prime.

## XOR, and building everything from NAND or NOR

$A \oplus B = A'B + AB'$ is 1 when the inputs differ. Facts to know cold: $A \oplus 0 = A$, $A \oplus 1 = A'$, $A \oplus A = 0$, it is commutative and associative, and $A \oplus B \oplus C$ is 1 when an odd number of inputs are 1. On a K-map XOR is a checkerboard: no two 1s are adjacent, so it cannot be simplified at all as an SOP.

A gate set is **functionally complete** (universal) if it can build every function. {AND, OR, NOT} is, by the canonical SOP. {AND, NOT} is too, since $A + B = (A'B')'$ by De Morgan. NAND alone is universal:

- NOT: $(AA)' = A'$, one NAND with both inputs tied.
- AND: a NAND followed by a NAND-inverter, 2 gates.
- OR: $A + B = (A'B')'$, so invert each input and NAND them, 3 gates.

NOR is universal by the dual argument (NOT 1, OR 2, AND 3).

```figure Exclusive OR from four NAND gates. Gate 1 makes (AB)'; gates 2 and 3 each let one input through only when the inputs differ; gate 4 combines them.
<svg viewBox="0 0 600 230" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Four two-input NAND gates wired to make an exclusive OR of A and B">
<rect width="600" height="230" fill="#f7f8fe"/>
<text x="30" y="64" font-size="15" text-anchor="middle" fill="#1b2160" font-weight="bold" font-family="sans-serif">A</text>
<text x="30" y="184" font-size="15" text-anchor="middle" fill="#1b2160" font-weight="bold" font-family="sans-serif">B</text>
<path d="M160,100.0 H185.0 A25.0,20.0 0 0 1 185.0,140.0 H160 Z" fill="#fff" stroke="#1b2160" stroke-width="2"/>
<circle cx="215" cy="120" r="5" fill="#fff" stroke="#1b2160" stroke-width="2"/>
<path d="M310,50.0 H335.0 A25.0,20.0 0 0 1 335.0,90.0 H310 Z" fill="#fff" stroke="#1b2160" stroke-width="2"/>
<circle cx="365" cy="70" r="5" fill="#fff" stroke="#1b2160" stroke-width="2"/>
<path d="M310,150.0 H335.0 A25.0,20.0 0 0 1 335.0,190.0 H310 Z" fill="#fff" stroke="#1b2160" stroke-width="2"/>
<circle cx="365" cy="170" r="5" fill="#fff" stroke="#1b2160" stroke-width="2"/>
<path d="M440,100.0 H465.0 A25.0,20.0 0 0 1 465.0,140.0 H440 Z" fill="#fff" stroke="#1b2160" stroke-width="2"/>
<circle cx="495" cy="120" r="5" fill="#fff" stroke="#1b2160" stroke-width="2"/>
<polyline points="42,60 310,60" fill="none" stroke="#1b2160" stroke-width="2"/>
<polyline points="110,60 110,110 160,110" fill="none" stroke="#1b2160" stroke-width="2"/>
<circle cx="110" cy="60" r="3.5" fill="#1b2160"/>
<polyline points="42,180 310,180" fill="none" stroke="#1b2160" stroke-width="2"/>
<polyline points="125,180 125,130 160,130" fill="none" stroke="#1b2160" stroke-width="2"/>
<circle cx="125" cy="180" r="3.5" fill="#1b2160"/>
<polyline points="220,120 260,120" fill="none" stroke="#1b2160" stroke-width="2"/>
<polyline points="260,80 260,160" fill="none" stroke="#1b2160" stroke-width="2"/>
<circle cx="260" cy="120" r="3.5" fill="#1b2160"/>
<polyline points="260,80 310,80" fill="none" stroke="#1b2160" stroke-width="2"/>
<polyline points="260,160 310,160" fill="none" stroke="#1b2160" stroke-width="2"/>
<polyline points="370,70 400,70 400,110 440,110" fill="none" stroke="#1b2160" stroke-width="2"/>
<polyline points="370,170 400,170 400,130 440,130" fill="none" stroke="#1b2160" stroke-width="2"/>
<polyline points="500,120 530,120" fill="none" stroke="#1b2160" stroke-width="2"/>
<text x="545" y="125" font-size="15" text-anchor="start" fill="#e8553a" font-weight="bold" font-family="sans-serif">A⊕B</text>
<text x="190" y="155" font-size="13" text-anchor="middle" fill="#2a3bd1" font-family="sans-serif">(AB)'</text>
<text x="372" y="40" font-size="13" text-anchor="middle" fill="#2a3bd1" font-family="sans-serif">(A·(AB)')'</text>
<text x="372" y="210" font-size="13" text-anchor="middle" fill="#2a3bd1" font-family="sans-serif">(B·(AB)')'</text>
<text x="175" y="125" font-size="12" text-anchor="middle" fill="#64748b" font-family="sans-serif">1</text>
<text x="325" y="75" font-size="12" text-anchor="middle" fill="#64748b" font-family="sans-serif">2</text>
<text x="325" y="175" font-size="12" text-anchor="middle" fill="#64748b" font-family="sans-serif">3</text>
<text x="455" y="125" font-size="12" text-anchor="middle" fill="#64748b" font-family="sans-serif">4</text>
</svg>
```

The XOR circuit above uses 4 NANDs, and no circuit of 2-input NANDs does it in fewer. The minimum counts for 2-input gates, found by trying every circuit:

| Function | NAND gates | NOR gates |
|---|---|---|
| NOT | 1 | 1 |
| AND | 2 | 3 |
| OR | 3 | 2 |
| XOR | 4 | 5 |
| XNOR | 5 | 4 |

The most useful fact for design: **a two-level AND–OR circuit becomes NAND–NAND by just replacing every gate with NAND.** $AB + CD = ((AB)'(CD)')'$ by De Morgan. Likewise a POS (OR–AND) circuit becomes NOR–NOR. So the minimal SOP from a K-map is also the minimal two-level NAND circuit.

## Shortcuts and traps

- **Cell order.** The rows and columns go 00, 01, 11, 10. A map numbered 0 to 15 left to right in plain order is wrong in its last two columns and rows.
- **Wrap-around.** The four corners of a 4-variable map form one quad. Left and right edges are adjacent; so are top and bottom. Diagonal cells are never adjacent.
- **Groups of 3 or 6 don't exist.** Only powers of two.
- **Biggest first is not always minimal.** Always find the essentials first, as in the $BD$ example.
- **"Minimal" may not be unique.** With don't cares or cyclic maps there can be several correct answers.
- **Don't cares when counting PIs:** a prime implicant may use Xs to grow, but a group made only of Xs is never chosen for a cover, and an X never needs covering. Read whether the question counts such groups before you answer.
- **Self-check in ten seconds.** Pick two or three input rows, one where $f = 1$ and one where $f = 0$, and evaluate your answer. A wrong option fails quickly.
- **XOR has no simplification** in SOP: $n$-input parity needs $2^{n-1}$ minterms.
- **Duals versus complements.** The complement of $AB + C$ is $(A' + B')C'$ (prime every literal and swap operators). The dual is $(A + B)C$ (swap operators only).
- **Literal count versus term count.** Some questions count gate inputs. State which you are minimising.

## Test yourself

<details><summary>1. Simplify (A + B)(A + C) using one law.</summary>

The second distributive law gives $A + BC$ directly. Check: if $A = 1$ both sides are 1; if $A = 0$ both sides are $BC$.
</details>

<details><summary>2. Minimise f(A,B,C,D) = Σm(0, 2, 8, 10) using a K-map.</summary>

These are the four corners, all with $B = 0$ and $D = 0$. **$f = B'D'$.**
</details>

<details><summary>3. How many Boolean functions of 4 variables are there, and how many are self-dual?</summary>

$2^{2^4} = 2^{16} = 65{,}536$ functions. Self-dual: $2^{2^{3}} = 256$.
</details>

<details><summary>4. For f(A,B,C,D) = Σm(2, 3, 4, 5, 6, 7, 9, 11, 12, 13), how many prime implicants and essential prime implicants are there?</summary>

The PIs are $A'C$, $BC'$, $A'B$, $B'CD$, $AB'D$ and $AC'D$: **6 PIs**. Cell 2 is only in $A'C$ and cell 12 only in $BC'$, so **2 EPIs**. They leave 9 and 11, which $AB'D$ covers, so the minimum is $f = A'C + BC' + AB'D$.
</details>

<details><summary>5. Give a minimal product of sums for f = Σm(0, 1, 2, 5, 8, 9, 10).</summary>

Group the zeros: $f' = CD + BD' + AB$, so $f = (C' + D')(B' + D)(A' + B')$.
</details>

<details><summary>6. What is the minimum number of 2-input NOR gates needed for A AND B?</summary>

**3**: one NOR as an inverter on each input, then $(A' + B')' = AB$.
</details>

<details><summary>7. Is the function AB + BC + CA self-dual? Show it.</summary>

Its dual is $(A + B)(B + C)(C + A)$. Expand: $(A + B)(B + C) = B + AC$, and $(B + AC)(C + A) = BC + AB + AC + AC = AB + BC + CA$. The dual equals the function, so **yes**.
</details>
