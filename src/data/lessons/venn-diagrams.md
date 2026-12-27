---
slug: venn-diagrams
title: Venn diagrams: overlaps, extremes and syllogisms
subject: Logical reasoning
unit: DILR
exams: cat, upsc
level: Beginner to CAT level
summary: Draw two- and three-set problems as regions, count "exactly one", "exactly two" and "at least two" without double counting, find the largest and smallest possible overlaps, and use the same pictures to judge which conclusions follow from statements, as CSAT asks.
refs:
  - Wikipedia: Inclusion–exclusion principle | https://en.wikipedia.org/wiki/Inclusion%E2%80%93exclusion_principle
  - Wikipedia: Venn diagram | https://en.wikipedia.org/wiki/Venn_diagram
  - Wikipedia: Syllogism | https://en.wikipedia.org/wiki/Syllogism
  - NCERT Mathematics Class 11, Chapter 1: Sets | https://ncert.nic.in/textbook.php
---

## Why adding the groups gives the wrong total

A class of 60 students is asked two questions. 35 say they like cricket, 28 say they like football, and 10 say they like neither. How many like both?

The tempting move is $35 + 28 = 63$, more than the 50 students who like at least one sport. The extra 13 are not a mistake in the data: they are the students counted **twice**, once in each list. So **13 like both**.

That is the whole idea of this lesson. When groups overlap, adding their sizes counts the shared members more than once, and the fix is to subtract what was double counted. A **Venn diagram** makes the bookkeeping visible: each closed curve is a set, each separate region is a group of people with exactly one combination of properties, and every person sits in exactly one region.

For two sets $A$ and $B$:

$$n(A \cup B) = n(A) + n(B) - n(A \cap B).$$

In the cricket example: $50 = 35 + 28 - n(\text{both})$, so $n(\text{both}) = 13$. The regions are then: cricket only $35 - 13 = 22$, football only $28 - 13 = 15$, both 13, neither 10. They add to 60, which is the check you should always do.

## Three sets and inclusion–exclusion

With three sets there are seven regions inside the circles plus one outside. The formula grows by the same logic: add the singles, subtract the pairs (each was counted twice), and add back the triple (it was added three times and subtracted three times, so it vanished).

$$n(A \cup B \cup C) = \sum n(A) - \sum n(A \cap B) + n(A \cap B \cap C).$$

Here $\sum n(A)$ means $n(A) + n(B) + n(C)$, and $\sum n(A \cap B)$ means the three pairwise overlaps added.

**Worked example 1.** In a survey of 200 households, 100 read a Hindi newspaper, 80 an English one and 60 a Marathi one. 30 read both Hindi and English, 25 English and Marathi, 20 Hindi and Marathi, and 10 read all three. How many read none? How many read exactly one?

**Union:** $100 + 80 + 60 - (30 + 25 + 20) + 10 = 175$. So **25 read none**.

**Fill the diagram from the centre outwards.** This is the habit that prevents almost every error.

1. Centre (all three): 10.
2. Each "exactly these two" region is the pair minus the centre: Hindi and English only $30 - 10 = 20$, English and Marathi only $25 - 10 = 15$, Hindi and Marathi only $20 - 10 = 10$.
3. Each "only" region is the set minus everything else inside it: Hindi only $100 - 20 - 10 - 10 = 60$, English only $80 - 20 - 15 - 10 = 35$, Marathi only $60 - 15 - 10 - 10 = 25$.

**Exactly one:** $60 + 35 + 25 = $ **120**. Exactly two: $20 + 15 + 10 = 45$. All three: 10. Check: $120 + 45 + 10 + 25 = 200$.

```figure Worked example 1, filled from the centre outwards. Every household sits in exactly one of the eight regions.
<svg viewBox="0 0 560 325" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Three overlapping circles for Hindi, English and Marathi readers with the count in each of the seven regions and 25 outside">
<rect width="560" height="325" fill="#f7f8fe"/>
<circle cx="220" cy="125" r="85" fill="#2a3bd1" fill-opacity="0.10" stroke="#2a3bd1" stroke-width="2.5"/>
<circle cx="320" cy="125" r="85" fill="#e8553a" fill-opacity="0.10" stroke="#e8553a" stroke-width="2.5"/>
<circle cx="270" cy="205" r="85" fill="#15803d" fill-opacity="0.10" stroke="#15803d" stroke-width="2.5"/>
<text x="191.014" y="113.392" font-size="17" text-anchor="middle" fill="#1b2160" font-weight="bold" font-family="sans-serif">60</text>
<text x="348.986" y="113.392" font-size="17" text-anchor="middle" fill="#1b2160" font-weight="bold" font-family="sans-serif">35</text>
<text x="270" y="247.392" font-size="17" text-anchor="middle" fill="#1b2160" font-weight="bold" font-family="sans-serif">25</text>
<text x="270" y="102.959" font-size="17" text-anchor="middle" fill="#1b2160" font-weight="bold" font-family="sans-serif">20</text>
<text x="317.237" y="184.073" font-size="17" text-anchor="middle" fill="#1b2160" font-weight="bold" font-family="sans-serif">15</text>
<text x="222.763" y="184.073" font-size="17" text-anchor="middle" fill="#1b2160" font-weight="bold" font-family="sans-serif">10</text>
<text x="270" y="156.303" font-size="17" text-anchor="middle" fill="#1b2160" font-weight="bold" font-family="sans-serif">10</text>
<text x="120" y="40" font-size="15" text-anchor="middle" fill="#2a3bd1" font-weight="bold" font-family="sans-serif">Hindi 100</text>
<text x="425" y="40" font-size="15" text-anchor="middle" fill="#e8553a" font-weight="bold" font-family="sans-serif">English 80</text>
<text x="270" y="312" font-size="15" text-anchor="middle" fill="#15803d" font-weight="bold" font-family="sans-serif">Marathi 60</text>
<rect x="440" y="250" width="100" height="44" rx="8" fill="#fff" stroke="#64748b"/>
<text x="490" y="269" font-size="13" text-anchor="middle" fill="#64748b" font-family="sans-serif">in none</text>
<text x="490" y="287" font-size="16" text-anchor="middle" fill="#1b2160" font-weight="bold" font-family="sans-serif">25</text>
<text x="80" y="250" font-size="13" text-anchor="middle" fill="#1b2160" font-family="sans-serif">exactly one: 120</text>
<text x="80" y="270" font-size="13" text-anchor="middle" fill="#1b2160" font-family="sans-serif">exactly two: 45</text>
<text x="80" y="290" font-size="13" text-anchor="middle" fill="#1b2160" font-family="sans-serif">all three: 10</text>
</svg>
```

### "Exactly" versus "at least"

Questions mix these words on purpose. Let $e_1$, $e_2$, $e_3$ be the numbers in exactly one, exactly two and exactly three sets. Then, counting how often each person is counted:

| Sum | Counts a person in exactly one set | ...exactly two | ...all three | So it equals |
|---|---|---|---|---|
| $\sum n(A)$ | once | twice | three times | $e_1 + 2e_2 + 3e_3$ |
| $\sum n(A \cap B)$ | 0 times | once | three times | $e_2 + 3e_3$ |
| $n(A \cap B \cap C)$ | 0 | 0 | once | $e_3$ |

These three lines are worth more than any formula sheet. From them:

- exactly two $= \sum n(A \cap B) - 3\,n(A \cap B \cap C)$;
- at least two $= e_2 + e_3$;
- union $= e_1 + e_2 + e_3$.

In worked example 1: $\sum n(A) = 240 = 120 + 2(45) + 3(10)$. It checks.

### Four sets

The formula continues with alternating signs: add singles, subtract pairs, add triples, subtract the four-way overlap. One warning for drawing: four circles cannot show all 16 combinations (some regions are always missing), so four-set diagrams use ellipses or a table. In exams, a table with one row per combination is usually faster.

## The largest and smallest possible overlap

Many CAT and CSAT questions give only the set sizes and ask "at least how many" or "at most how many" are in the overlap.

**Two sets.** Of 100 people, 70 drink tea and 80 drink coffee. The overlap is **smallest** when the groups are pushed as far apart as possible: $70 + 80 - 100 = 50$ must share. It is **largest** when the smaller group sits entirely inside the larger: 70.

```figure The two extremes for 70 tea drinkers and 80 coffee drinkers among 100 people. The overlap must be at least 50 and can be at most 70.
<svg viewBox="0 0 560 290" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Two strips of 100 people. Top: tea drinkers from the left and coffee drinkers from the right overlap by 50. Bottom: coffee drinkers cover all tea drinkers, overlap 70">
<rect width="560" height="290" fill="#f7f8fe"/>
<text x="40" y="28" font-size="14" text-anchor="start" fill="#1b2160" font-weight="bold" font-family="sans-serif">Fewest in both: push the groups apart</text>
<rect x="40" y="40" width="480" height="22" fill="#fff" stroke="#64748b"/>
<rect x="40.0" y="40" width="336.0" height="22" fill="#2a3bd1" fill-opacity="0.55"/>
<rect x="136.0" y="66" width="384.0" height="22" fill="#e8553a" fill-opacity="0.6"/>
<rect x="40" y="66" width="480" height="22" fill="none" stroke="#64748b"/>
<rect x="136.0" y="37" width="240.0" height="54" fill="none" stroke="#15803d" stroke-width="3" stroke-dasharray="6 3"/>
<text x="256" y="110" font-size="13" text-anchor="middle" fill="#15803d" font-weight="bold" font-family="sans-serif">overlap = 70 + 80 − 100 = 50</text>
<text x="40" y="148" font-size="14" text-anchor="start" fill="#1b2160" font-weight="bold" font-family="sans-serif">Most in both: put the smaller group inside the larger</text>
<rect x="40" y="160" width="480" height="22" fill="#fff" stroke="#64748b"/>
<rect x="40.0" y="160" width="336.0" height="22" fill="#2a3bd1" fill-opacity="0.55"/>
<rect x="40.0" y="186" width="384.0" height="22" fill="#e8553a" fill-opacity="0.6"/>
<rect x="40" y="186" width="480" height="22" fill="none" stroke="#64748b"/>
<rect x="40.0" y="157" width="336.0" height="54" fill="none" stroke="#15803d" stroke-width="3" stroke-dasharray="6 3"/>
<text x="208" y="230" font-size="13" text-anchor="middle" fill="#15803d" font-weight="bold" font-family="sans-serif">overlap = smaller group = 70</text>
<text x="40" y="275" font-size="13" text-anchor="start" fill="#64748b" font-family="sans-serif">blue: 70 tea drinkers   coral: 80 coffee drinkers   (100 people in each strip)</text>
</svg>
```

> Minimum overlap of two sets $= n(A) + n(B) - \text{total}$ (or 0 if that is negative). Maximum $=$ the smaller set.

**Three sets: the "missing" argument.** Of 100 people, 70 like apples, 80 like bananas, 75 like cherries. At least how many like all three?

Count who **misses** each fruit: 30 miss apples, 20 miss bananas, 25 miss cherries. At most $30 + 20 + 25 = 75$ people miss at least one fruit (fewer if some miss two). So at least $100 - 75 = $ **25** like all three. And 25 is achievable: put 25 people in all three, 25 in apples and bananas only, 30 in bananas and cherries only, 20 in cherries and apples only. Check the sets: apples $25 + 25 + 20 = 70$, bananas $25 + 25 + 30 = 80$, cherries $25 + 30 + 20 = 75$, people $25 + 25 + 30 + 20 = 100$.

> Minimum of all three $= n(A) + n(B) + n(C) - 2 \times \text{total}$ (or 0).

The maximum of all three is simply the smallest set, 70. A computer search over every possible split of the 100 people into regions confirms the range **25 to 70**.

**Worked example 2 (CAT style).** A college has three clubs: A with 50 members, B with 60 and C with 70. Exactly 120 students belong to at least one club. What is the largest and the smallest possible number of students in exactly one club?

Use the table from the last section:

- $e_1 + e_2 + e_3 = 120$ (people);
- $e_1 + 2e_2 + 3e_3 = 50 + 60 + 70 = 180$ (memberships).

Subtracting, $e_2 + 2e_3 = 60$.

- To make $e_1$ **largest**, make $e_2 + e_3$ smallest. Since $e_2 + e_3 = 60 - e_3$, push $e_3$ up: $e_3 = 30$, $e_2 = 0$, $e_1 = 90$.
- To make $e_1$ **smallest**, push $e_3$ down to 0: $e_2 = 60$, $e_1 = 60$.

But the equations alone don't prove those extremes can be drawn with real club sizes. Check one: with $e_3 = 30$ and $e_2 = 0$, the "only" regions are $50 - 30 = 20$, $60 - 30 = 30$ and $70 - 30 = 40$, which add to 90. It works. A brute-force search over every region split confirms: **exactly one ranges from 60 to 90**, and all three from 0 to 30.

That last check matters. In harder versions a set is too small to support the extreme the algebra suggests, and the true answer is closer in.

## Venn diagrams for statements: syllogisms

UPSC's CSAT gives two or three statements and asks which conclusions **must** follow. Venn diagrams settle these without memorising rules. Draw each statement as circles, then ask: is there **any** drawing that fits all the statements but breaks the conclusion? If yes, the conclusion does not follow.

| Statement | Drawing |
|---|---|
| All A are B | A's circle inside B's |
| No A is B | the circles apart |
| Some A are B | the circles overlap (at least one A is a B) |
| Some A are not B | part of A lies outside B |

"Some" means "at least one, possibly all". So "some A are B" is still true if all A are B.

**Worked example 3.** Statements: All doctors are graduates. Some graduates are singers.
Conclusions: (I) Some doctors are singers. (II) Some singers are graduates.

The singers' circle must touch the graduates' circle, but nothing says where. It can overlap the graduates away from the doctors (possibility 1) or overlap the doctors (possibility 2). Since possibility 1 fits both statements and has no singing doctor, **I does not follow**. II is just statement 2 turned round ("some graduates are singers" means at least one person is both), so **II follows**.

```figure Two drawings that both fit the statements. Because the first one has no singing doctor, "some doctors are singers" is not a valid conclusion.
<svg viewBox="0 0 560 275" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Two Venn diagrams for all doctors are graduates and some graduates are singers. In the first the singers circle overlaps graduates away from doctors; in the second it overlaps doctors">
<rect width="560" height="275" fill="#f7f8fe"/>
<text x="140" y="24" font-size="14" text-anchor="middle" fill="#1b2160" font-weight="bold" font-family="sans-serif">Possibility 1</text>
<circle cx="120" cy="135" r="85" fill="#2a3bd1" fill-opacity="0.08" stroke="#2a3bd1" stroke-width="2.5"/>
<text x="120" y="70" font-size="13" text-anchor="middle" fill="#2a3bd1" font-weight="bold" font-family="sans-serif">graduates</text>
<circle cx="105" cy="150" r="38" fill="#b7791f" fill-opacity="0.15" stroke="#b7791f" stroke-width="2.5"/>
<text x="100" y="143" font-size="13" text-anchor="middle" fill="#b7791f" font-weight="bold" font-family="sans-serif">doctors</text>
<circle cx="210" cy="105" r="40" fill="#e8553a" fill-opacity="0.12" stroke="#e8553a" stroke-width="2.5"/>
<text x="220" y="161" font-size="13" text-anchor="middle" fill="#e8553a" font-weight="bold" font-family="sans-serif">singers</text>
<text x="140" y="258" font-size="13" text-anchor="middle" fill="#e8553a" font-weight="bold" font-family="sans-serif">no doctor sings</text>
<text x="420" y="24" font-size="14" text-anchor="middle" fill="#1b2160" font-weight="bold" font-family="sans-serif">Possibility 2</text>
<circle cx="400" cy="135" r="85" fill="#2a3bd1" fill-opacity="0.08" stroke="#2a3bd1" stroke-width="2.5"/>
<text x="400" y="70" font-size="13" text-anchor="middle" fill="#2a3bd1" font-weight="bold" font-family="sans-serif">graduates</text>
<circle cx="385" cy="150" r="38" fill="#b7791f" fill-opacity="0.15" stroke="#b7791f" stroke-width="2.5"/>
<text x="380" y="143" font-size="13" text-anchor="middle" fill="#b7791f" font-weight="bold" font-family="sans-serif">doctors</text>
<circle cx="440" cy="175" r="40" fill="#e8553a" fill-opacity="0.12" stroke="#e8553a" stroke-width="2.5"/>
<text x="465" y="227" font-size="13" text-anchor="middle" fill="#e8553a" font-weight="bold" font-family="sans-serif">singers</text>
<text x="420" y="258" font-size="13" text-anchor="middle" fill="#15803d" font-weight="bold" font-family="sans-serif">some doctors sing</text>
</svg>
```

**Worked example 4.** Statements: All pens are tools. No tool is a toy.
Conclusions: (I) No pen is a toy. (II) Some toys are pens.

The pens' circle sits inside tools, and toys sit wholly outside tools, so they cannot touch pens. **I follows; II does not** (it contradicts I).

### The "either–or" pair

Sometimes neither of two conclusions follows on its own, but one of them must be true. "Some A are B" and "No A is B" are such a pair: between them they cover every possibility. CSAT answer options often include "either I or II follows" for exactly this case. Use it only when the two conclusions are about the same two sets and one is the exact denial of the other.

## Shortcuts and traps

- **Fill from the centre out.** Triple first, then exactly-two regions, then only-regions. Most wrong answers come from subtracting a pair that still contains the triple.
- **"Both" in a three-set question usually means "at least both".** "30 read Hindi and English" includes the 10 who also read Marathi unless the question says "only" or "exactly".
- **Check the total.** The eight regions must add up to the whole group.
- **Use $e_1 + 2e_2 + 3e_3$.** When a question gives memberships and people, these two sums answer most "exactly" questions in two lines.
- **Extremes need a construction.** After the algebra, check that the extreme can be drawn with non-negative regions.
- **Minimum overlap uses the total; maximum overlap uses the smallest set.** Don't swap them.
- **"Some" is not "some but not all".** In syllogisms, "some A are B" allows all A to be B.
- **One counterexample kills a conclusion.** In syllogisms, you need just one valid drawing where it fails.
- **Percentages work the same way.** Treat the total as 100.

For set questions dressed as tables and charts, see [data interpretation](/lessons/data-interpretation); for "how many ways" questions that use the same inclusion–exclusion idea, see [permutations and combinations](/lessons/counting-and-recurrences); for logic sets with conditions, see [arrangements and puzzles](/lessons/arrangements-and-puzzles).

## Test yourself

<details><summary>1. Of 50 students, 30 take Physics, 25 take Chemistry and 8 take neither. How many take both, and how many take only Physics?</summary>

At least one: $50 - 8 = 42$. Both: $30 + 25 - 42 = $ **13**. Only Physics: $30 - 13 = $ **17**.
</details>

<details><summary>2. Three sets have sizes 40, 45 and 50. Exactly two sets contain 20 people, all three contain 5, and nobody is outside all three. How many people are there?</summary>

Pairs sum $= e_2 + 3e_3 = 20 + 15 = 35$. Union $= 135 - 35 + 5 = $ **105**. Check with $e_1 = 135 - 2(20) - 3(5) = 80$, and $80 + 20 + 5 = 105$.
</details>

<details><summary>3. In a town, 85% watch cricket, 75% watch football and 70% watch hockey. At least what percentage watch all three?</summary>

Missing: $15 + 25 + 30 = 70$%, so at least $100 - 70 = $ **30%** watch all three. (Formula: $85 + 75 + 70 - 200 = 30$.)
</details>

<details><summary>4. In worked example 2 (clubs of 50, 60 and 70 with 120 students), what is the largest possible number in exactly two clubs?</summary>

$e_2 = 60 - 2e_3$, largest when $e_3 = 0$: **60**. Construction: A∩B only 0, B∩C only 40, C∩A only 20, then A only 30, B only 20, C only 10. Check: A $= 30 + 0 + 20 = 50$, B $= 20 + 0 + 40 = 60$, C $= 10 + 40 + 20 = 70$, people $= 60 + 60 = 120$.
</details>

<details><summary>5. Statements: Some apples are fruits. All fruits are sweet. Which follows: (I) Some apples are sweet. (II) All sweet things are fruits.</summary>

The apples that are fruits are inside "sweet", so **I follows**. "All fruits are sweet" does not reverse: sweets can lie outside fruits, so **II does not follow**.
</details>

<details><summary>6. Statements: No cat is a dog. Some dogs are pets. Which follows: (I) Some pets are not cats. (II) No pet is a cat.</summary>

The dogs that are pets are not cats, so **I follows**. Nothing stops a cat from being a pet (the pets circle can also reach into cats), so **II does not follow**.
</details>
