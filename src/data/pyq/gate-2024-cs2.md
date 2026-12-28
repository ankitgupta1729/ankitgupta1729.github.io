---
id: gate-2024-cs2
exam: gate
year: 2024
subject: Computer Science and Information Technology
title: GATE 2024, Computer Science and Information Technology (Set 2)
paper: https://gate2025.iitr.ac.in/doc/download/2024/CS224S6.pdf
source: official
status: verified
key: Every answer was checked against the final answer key for CS-2 (session 6) of GATE 2024, organised by IISc Bengaluru and now kept on the GATE download page (https://gate2025.iitr.ac.in/doc/download/2024/CS2FinalAnswerKey.pdf); all 65 answers here are the key's, and the key marks no question as marks to all.
marking: 65 questions for 100 marks in 3 hours (CS-2, session 6 of GATE 2024, organised by IISc Bengaluru). General Aptitude (Q1 to Q10) carries 15 marks and the CS part (Q11 to Q65) 85 marks. A wrong MCQ loses 1/3 of a mark (1-mark questions) or 2/3 (2-mark questions, shown here as 0.66); MSQ and numerical-answer questions have no negative marks and no partial credit.
notes: Questions are restated in our own words; open the official paper for the exact wording and the figures. Options are listed in the paper's order, so (a) here is the paper's (A). Figures are described in words or redrawn.
---

## Q1 | mcq | General aptitude · word intensity analogy | c | m=1 neg=0.33 part=GA
Walk, jog and sprint are three steps of rising intensity. In the same way, which word fits the blank in "bothered → ______ → daunted"?
- phased
- phrased
- fazed
- fused

### Method 1: Shortcut, find the word that sits between "bothered" and "daunted"
1. We need a word for being unsettled that is stronger than "bothered" but weaker than "daunted" (lost one's nerve).
2. "Fazed" means disturbed or thrown off balance, which fits the middle step. **Answer (c).**
3. "Phased" (done in stages) is the sound-alike trap. "Phrased" is about wording, and "fused" means joined; neither describes a feeling.

### Sources
- [Lesson: Verbal ability and grammar](/lessons/verbal-ability-grammar)

## Q2 | mcq | General aptitude · permutations | a | m=1 neg=0.33 part=GA
Two wizards each try to make a spell by mixing the four elements water, air, fire and earth in every possible order. They work separately, try every order, and find that none works. How many attempts does each wizard make?
- 24
- 48
- 16
- 12

### Method 1: Shortcut, count the orderings of four distinct things
1. Each attempt is one ordering of 4 different elements, and the number of orderings is $4! = 4 \times 3 \times 2 \times 1 = 24$.
2. Each wizard works alone and tries all of them, so each makes 24 attempts. **Answer (a).**
3. 48 is the total for both wizards together, which the question does not ask. 16 ($4^2$ or $2^4$) and 12 do not count orderings.

### Sources
- [Lesson: Counting and recurrences](/lessons/counting-and-recurrences)

## Q3 | mcq | General aptitude · sets and Venn diagrams | a | m=1 neg=0.33 part=GA
A college has 10,000 students. 1,500 of them like neither their core branch nor other branches. The number who like their core branch is one quarter of the number who like other branches, and 500 like both. How many like their core branch?
- 1,800
- 3,500
- 1,600
- 1,500

### Method 1: Shortcut, inclusion and exclusion with one unknown
1. Students who like at least one of the two: $10000 - 1500 = 8500$.
2. Let $C$ be those who like the core branch; then those who like other branches number $4C$.
3. Inclusion and exclusion: $C + 4C - 500 = 8500$, so $5C = 9000$ and $C = 1800$. **Answer (a).**
4. 1,500 and 1,600 come from forgetting to add back the 500 who like both, or from subtracting it twice.

### Check it by computer
```python
C = (10000 - 1500 + 500) / 5
print(C, 4 * C, C + 4 * C - 500)
```

### Sources
- [Lesson: Venn diagrams](/lessons/venn-diagrams)

## Q4 | mcq | General aptitude · logarithms and means | c | m=1 neg=0.33 part=GA
Positive real numbers $x$ and $y$ satisfy $\ln\left(\dfrac{x+y}{2}\right) = \dfrac{1}{2}\left[\ln x + \ln y\right]$. Find $\dfrac{x}{y} + \dfrac{y}{x}$.
- 1
- 1/2
- 2
- 4

### Method 1: Shortcut, the condition says AM = GM
1. The right side is $\ln\sqrt{xy}$, so the condition says $\dfrac{x+y}{2} = \sqrt{xy}$: the arithmetic mean equals the geometric mean.
2. That happens only when $x = y$ (since $\frac{x+y}{2} - \sqrt{xy} = \frac{1}{2}(\sqrt{x}-\sqrt{y})^2$).
3. Then $\dfrac{x}{y} + \dfrac{y}{x} = 1 + 1 = 2$. **Answer (c).**

### Method 2: Square and rearrange
1. $(x+y)^2 = 4xy$ gives $x^2 + y^2 = 2xy$.
2. Divide by $xy$: $\dfrac{x}{y} + \dfrac{y}{x} = 2$.

### Sources
- [Lesson: Polynomials and inequalities](/lessons/polynomials-inequalities)

## Q5 | mcq | General aptitude · number series | b | m=1 neg=0.33 part=GA
In the sequence 6, 9, 14, $x$, 30, 41, which is a possible value of $x$?
- 25
- 21
- 18
- 20

### Method 1: Shortcut, the gaps are consecutive odd numbers
1. The gaps $9-6 = 3$ and $14-9 = 5$ suggest gaps 3, 5, 7, 9, 11.
2. Then $x = 14 + 7 = 21$, and $21 + 9 = 30$, $30 + 11 = 41$ match the rest. **Answer (b).**
3. Any other choice breaks the pattern: with 25 the gaps would be 11 and 5; with 18 or 20 they would not grow steadily.

### Sources
- [Lesson: Sequences and series](/lessons/sequences-and-series)

## Q6 | mcq | General aptitude · ordering sentences | c | m=2 neg=0.66 part=GA
Four sentences about how the Himalayas formed must be put in a sensible order. In short: P says a lucky collision released huge energy and heat and lifted rocks about 4 km on average across the contact zone; Q says that is why geophysicists see the Himalayas as an ongoing process rather than a finished feature; R says the cooling of this huge mass drew a lot of carbon dioxide out of the air and made the atmosphere better for life; S says that long ago a piece of bedrock broke off the Antarctic Plate and crashed into the Eurasian Plate. Which order is right?
- QPSR
- QSPR
- SPRQ
- SRPQ

### Method 1: Shortcut, start with the event, end with the conclusion
1. S introduces the event (the plate breaking off and colliding); P and R both refer back to it, so S comes first. This rules out (a) and (b).
2. P describes the collision's energy and uplift; R speaks of "cooling this mass", which needs the mass from P first. So P comes before R, ruling out (d).
3. Q begins with a "that is why" idea that sums up the whole story, so it ends the passage: S, P, R, Q. **Answer (c).**

### Sources
- [Lesson: Paragraph summary and jumbles](/lessons/para-summary-jumbles)

## Q7 | mcq | General aptitude · profit and loss | c | m=2 neg=0.66 part=GA
A person sells two items at the same selling price, making a 10% profit on one and a 10% loss on the other. What is the overall result?
- 1% profit
- 2% profit
- 1% loss
- 2% loss

### Method 1: Shortcut, equal selling prices with $\pm x\%$ always give a loss of $x^2/100$ per cent
1. With the same selling price and equal percentages of gain and loss, the net result is a loss of $\frac{x^2}{100}\% = \frac{100}{100}\% = 1\%$. **Answer (c).**
2. The trap is to think a 10% gain and a 10% loss cancel. They do not, because the percentages are taken on different cost prices.

### Method 2: Use a selling price of 99
1. Cost of the first item: $99/1.1 = 90$. Cost of the second: $99/0.9 = 110$.
2. Total cost 200, total selling price 198: a loss of 2 on 200, that is 1%.

### Check it by computer
```python
s = 99.0
cost = s / 1.1 + s / 0.9
print(round((2 * s - cost) / cost * 100, 4))
```

### Sources
- [Lesson: Ratios, mixtures and averages](/lessons/ratios-mixtures-averages)

## Q8 | mcq | General aptitude · reading pie charts | d | m=2 neg=0.66 part=GA note="Pie charts given as numbers"
Two pie charts give a country's electricity generation by source. 2007: coal 35%, gas 25%, wind 5%, hydro 30%, solar 5%. 2023: coal 20%, gas 15%, wind 10%, hydro 35%, solar 20%. Renewables are hydro, solar and wind, and total generation is the same in both years. By what percentage has the renewables' share increased?
- 25%
- 50%
- 77.5%
- 62.5%

### Method 1: Shortcut, add the renewable slices, then take the relative change
1. 2007: $30 + 5 + 5 = 40\%$. 2023: $35 + 20 + 10 = 65\%$.
2. The increase is $25$ points on a base of 40: $\frac{25}{40} \times 100 = 62.5\%$. **Answer (d).**
3. 25% is the change in percentage points, not the percentage increase. 50% and 77.5% come from using the wrong base.

### Check it by computer
```python
a, b = 30 + 5 + 5, 35 + 20 + 10
print((b - a) / a * 100)
```

### Sources
- [Lesson: Data interpretation](/lessons/data-interpretation)

## Q9 | mcq | General aptitude · cutting a cube | a | m=2 neg=0.66 part=GA
A cube must be cut into 8 pieces of the same size and shape. Each cut is a straight plane that goes right through the cube. What is the least number of cuts needed?
- 3
- 4
- 7
- 8

### Method 1: Shortcut, one cut parallel to each pair of faces
1. Cut once through the middle parallel to each of the three pairs of faces. Each cut doubles the number of pieces: $2 \times 2 \times 2 = 8$ equal small cubes.
2. Two planes can make at most 4 pieces, so 3 is the minimum. **Answer (a).**
3. 7 and 8 would be needed only if pieces could not be stacked or cut together; here each plane passes through the whole cube, so 3 suffice.

### Sources
- [Lesson: Spatial reasoning](/lessons/spatial-reasoning)

## Q10 | mcq | General aptitude · grid logic | a | m=2 neg=0.66 part=GA note="Grid given in words"
A 4 by 4 grid has a cross (X) or a number in each cell of its first three rows: row 1 is 1, X, 4, 3; row 2 is X, 5, 5, 4; row 3 is 3, X, 6, X. Each number counts the neighbouring cells (left, right, up, down and the four diagonals) that do NOT hold a cross. The fourth row has no crosses. What is the sum of the four numbers that go in the fourth row?
- 11
- 10
- 12
- 9

### Method 1: Shortcut, count only the non-cross neighbours of each bottom cell
1. Row 3 is 3, X, 6, X, and row 4 has no crosses.
2. Bottom-left cell: neighbours are row 3 columns 1 and 2 (3 and X) and row 4 column 2. Non-cross: 2.
3. Bottom cell in column 2: row 3 columns 1 to 3 (3, X, 6) and row 4 columns 1 and 3. Non-cross: 4.
4. Bottom cell in column 3: row 3 columns 2 to 4 (X, 6, X) and row 4 columns 2 and 4. Non-cross: 3.
5. Bottom-right cell: row 3 columns 3 and 4 (6, X) and row 4 column 3. Non-cross: 2.
6. Sum $2 + 4 + 3 + 2 = 11$. **Answer (a).**

### Check it by computer
```python
g = [list("1X43"), list("X554"), list("3X6X"), list("....")]
total = 0
for c in range(4):
    n = 0
    for dr in (-1, 0, 1):
        for dc in (-1, 0, 1):
            r2, c2 = 3 + dr, c + dc
            if (dr, dc) != (0, 0) and 0 <= r2 < 4 and 0 <= c2 < 4 and g[r2][c2] != "X":
                n += 1
    total += n
print(total)
```

### Sources
- [Lesson: Arrangements and puzzles](/lessons/arrangements-and-puzzles)

## Q11 | mcq | Computer organisation · DMA cycle stealing | c | m=1 neg=0.33 part=CS
A processor runs at 4 MHz. Its DMA controller uses cycle stealing and moves 8 bytes in each stolen cycle. If 1% of the processor's cycles are used for DMA, what is the data transfer rate in bits per second?
- 2,56,000
- 3,200
- 25,60,000
- 32,000

### Method 1: Shortcut, stolen cycles per second times bits per cycle
1. Cycles per second: $4 \times 10^6$. One per cent of them: $4 \times 10^4$ cycles per second go to DMA.
2. Each stolen cycle moves 8 bytes $= 64$ bits.
3. Rate $= 4 \times 10^4 \times 64 = 2{,}560{,}000$ bits per second, written 25,60,000 in Indian grouping. **Answer (c).**
4. The other options are off by powers of ten (2,56,000 is one tenth of the right value), or forget that 8 bytes are 64 bits.

### Check it by computer
```python
print(4_000_000 * 0.01 * 8 * 8)
```

### Sources
- [Lesson: I/O, interrupts and DMA](/lessons/io-interrupts-dma)

## Q12 | mcq | Discrete mathematics · translating English to logic | a | m=1 neg=0.33 part=CS
Let $p$ be "a fail grade can be given" and $q$ be "the student scores more than 50% marks". Which formula expresses "A fail grade cannot be given when a student scores more than 50% marks"?
- $q \rightarrow \neg p$
- $q \rightarrow p$
- $p \rightarrow q$
- $\neg p \rightarrow q$

### Method 1: Shortcut, "A when B" means "if B then A"
1. The condition is the score: "when the student scores more than 50%", that is $q$.
2. The consequence is that a fail grade cannot be given: $\neg p$.
3. So the statement is $q \rightarrow \neg p$. **Answer (a).**
4. (b) says the opposite (a fail grade can be given). (c) and (d) swap the roles of condition and consequence.

### Sources
- [Lesson: Propositional and first-order logic](/lessons/propositional-and-first-order-logic)
