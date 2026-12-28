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

## Q13 | mcq | Programming · order of evaluation in C | a | m=1 neg=0.33 part=CS
A C program has `g(int p)` and `h(int q)`, each of which prints its argument with `printf("%d", ...)` and returns it, and `void f(int x, int y)`, whose body calls `g(x);` and then `h(y);`. `main` calls `f(g(10), h(20));`. Assume a function's arguments are evaluated from right to left. What does the program print?
- 20101020
- 10202010
- 20102010
- 10201020

### Method 1: Shortcut, arguments first (right to left), then the body
1. Before `f` runs, its arguments are evaluated right to left: `h(20)` prints 20, then `g(10)` prints 10. Output so far: 2010.
2. Inside `f`, `x = 10` and `y = 20`. The body calls `g(x)`, printing 10, then `h(y)`, printing 20.
3. Full output: 20101020. **Answer (a).**
4. (d) assumes left-to-right evaluation of the arguments. (b) and (c) mix the order of the body's calls.

### Check it by computer
```python
out = []
def g(p): out.append(str(p)); return p
def h(q): out.append(str(q)); return q
def f(x, y): g(x); h(y)
y = h(20)   # right to left: last argument first
x = g(10)
f(x, y)
print("".join(out))
```

### Sources
- [Lesson: C programming and recursion](/lessons/c-programming-and-recursion)
- [cppreference: Order of evaluation](https://en.cppreference.com/w/c/language/eval_order)

## Q14 | mcq | Computer organisation · IEEE 754 single precision | b | m=1 neg=0.33 part=CS
Four 32-bit patterns are read as IEEE 754 single-precision numbers (bit 31 is the sign, bits 30 to 23 the exponent, bits 22 to 0 the fraction). Which is the largest value?
- 0011 1111 1111 1111 1111 1111 1111 1111
- 0111 1111 0111 1111 1111 1111 1111 1111
- 0111 1111 1111 1111 1111 1111 1111 1111
- 0011 1111 1000 0000 0000 0000 0000 0000

### Method 1: Shortcut, read off the exponent field and watch for the all-ones exponent
1. Split each pattern after the sign bit. (a): exponent 0111 1111 (127), fraction all ones: about $1.99999988 \times 2^{0}$.
2. (b): exponent 1111 1110 (254), fraction all ones: $(2 - 2^{-23}) \times 2^{127} \approx 3.4 \times 10^{38}$, the largest finite single-precision number.
3. (c): exponent 1111 1111 with a non-zero fraction is NaN (not a number), which is not a value at all, so it cannot be the largest.
4. (d): exponent 127, fraction 0: exactly 1.0. So the largest is (b). **Answer (b).**

### Check it by computer
```python
import struct
for s in ["00111111111111111111111111111111", "01111111011111111111111111111111",
          "01111111111111111111111111111111", "00111111100000000000000000000000"]:
    print(struct.unpack(">f", int(s, 2).to_bytes(4, "big"))[0])
```

### Sources
- [Lesson: Number representation](/lessons/number-representation)
- [Wikipedia: Single-precision floating-point format](https://en.wikipedia.org/wiki/Single-precision_floating-point_format)

## Q15 | mcq | Algorithms · linear recurrences | a | m=1 neg=0.33 part=CS
$T(0) = 1$, $T(1) = 2$ and $T(n) = 5T(n-1) - 6T(n-2)$ for $n \ge 2$. Which is correct?
- $T(n) = \Theta(2^n)$
- $T(n) = \Theta(n \cdot 2^n)$
- $T(n) = \Theta(3^n)$
- $T(n) = \Theta(n \cdot 3^n)$

### Method 1: Shortcut, check whether $2^n$ already fits the start values
1. The characteristic equation $r^2 - 5r + 6 = 0$ has roots 2 and 3, so $T(n) = a\,2^n + b\,3^n$.
2. $T(0) = 1$ and $T(1) = 2$ are exactly $2^0$ and $2^1$, so $a = 1$, $b = 0$: $T(n) = 2^n$. **Answer (a).**
3. The trap is (c): the larger root wins only if its coefficient is non-zero, and here the start values kill it.

### Method 2: Compute a few terms
1. $T(2) = 10 - 6 = 4$, $T(3) = 20 - 12 = 8$, $T(4) = 40 - 24 = 16$: the powers of 2.

### Check it by computer
```python
T = [1, 2]
for n in range(2, 12):
    T.append(5 * T[-1] - 6 * T[-2])
print(T, all(T[n] == 2 ** n for n in range(12)))
```

### Sources
- [Lesson: Counting and recurrences](/lessons/counting-and-recurrences)

## Q16 | mcq | Calculus · symmetry in definite integrals | b | m=1 neg=0.33 part=CS
$f$ is continuous on the real line and $f(x) = 1 - f(2 - x)$ for every $x$. What is $\int_0^2 f(x)\,dx$?
- 0
- 1
- 2
- -1

### Method 1: Shortcut, the substitution $x \to 2 - x$ keeps the interval
1. Let $I = \int_0^2 f(x)\,dx$. Putting $x = 2 - t$ gives $I = \int_0^2 f(2 - t)\,dt$.
2. Add the two forms: $2I = \int_0^2 [f(x) + f(2 - x)]\,dx = \int_0^2 1\,dx = 2$.
3. So $I = 1$. **Answer (b).**

### Method 2: Try a function that obeys the rule
1. $f(x) = \tfrac12 + (x - 1)^3$ satisfies $f(x) + f(2 - x) = 1$, and $\int_0^2 f = 1 + 0 = 1$.

### Check it by computer
```python
from scipy.integrate import quad
f = lambda x: 0.5 + (x - 1) ** 3
print(f(0.3) + f(1.7), quad(f, 0, 2)[0])
```

### Sources
- [Lesson: Integration techniques](/lessons/integration-techniques)

## Q17 | mcq | Graph theory · adjacency matrix equal to its inverse | b | m=1 neg=0.33 part=CS
$A$ is the adjacency matrix of a simple undirected graph $G$, and $A$ is its own inverse ($A^2 = I$). Which is true?
- $G$ is a cycle
- $G$ is a perfect matching
- $G$ is a complete graph
- There is no such graph $G$

### Method 1: Shortcut, read the diagonal and off-diagonal of $A^2$
1. The $(i, i)$ entry of $A^2$ is the degree of vertex $i$. $A^2 = I$ forces every degree to be 1.
2. A graph where every vertex has exactly one neighbour is a perfect matching (disjoint edges covering all vertices). **Answer (b).**
3. Check: for a perfect matching, $A$ is a permutation matrix of swaps, and swapping twice is the identity, so $A^2 = I$ really holds, which rules out (d).
4. A cycle has degree 2 and a complete graph on more than 2 vertices has degree $n - 1 > 1$, so (a) and (c) fail.

### Check it by computer
```python
import numpy as np
A = np.array([[0,1,0,0],[1,0,0,0],[0,0,0,1],[0,0,1,0]])
print((A @ A == np.eye(4)).all())
```

### Sources
- [Lesson: Graph theory](/lessons/graph-theory)

## Q18 | mcq | Probability · all faces on six dice | b | m=1 neg=0.33 part=CS
Six fair six-sided dice are rolled. What is the probability that all six faces 1 to 6 appear?
- 1/324
- 5/324
- 7/324
- 11/324

### Method 1: Shortcut, favourable outcomes are the orderings of 1 to 6
1. Total outcomes: $6^6 = 46656$.
2. Favourable outcomes: the dice show 1 to 6 in some order, $6! = 720$ ways.
3. Probability $= 720 / 46656 = 5/324$. **Answer (b).**

### Check it by computer
```python
from fractions import Fraction
from math import factorial
print(Fraction(factorial(6), 6 ** 6))
```

### Sources
- [Lesson: Random variables and distributions](/lessons/random-variables-and-distributions)

## Q19 | mcq | Databases · ACID properties | a | m=1 neg=0.33 part=CS
Once the DBMS tells the user that a transaction has completed successfully, its effects must survive even if the system crashes before all its changes are written to disk. Which property is this?
- durability
- atomicity
- consistency
- isolation

### Method 1: Shortcut, "survives a crash after commit" is the D of ACID
1. Durability means committed changes persist through failures (the log lets the DBMS redo them after a crash). **Answer (a).**
2. Atomicity is all-or-nothing for a transaction, consistency keeps the database's rules true, and isolation hides concurrent transactions from each other; none of these is about surviving a crash after commit.

### Sources
- [Lesson: Transactions and concurrency](/lessons/transactions-and-concurrency)

## Q20 | mcq | Databases · weak entity sets | a | m=1 neg=0.33 part=CS
In the ER model, think of an owner entity set and a weak entity set joined by the identifying relationship. Which statement is true?
- The weak entity set must have total participation in the identifying relationship
- The owner entity set must have total participation in the identifying relationship
- Both must have total participation in the identifying relationship
- Neither needs total participation in the identifying relationship

### Method 1: Shortcut, a weak entity cannot exist without its owner
1. A weak entity has no full key of its own; it is identified through its owner. So every weak entity must be linked to an owner: total participation on the weak side. **Answer (a).**
2. An owner may have no weak entities at all (an employee with no dependants), so the owner side need not be total. That rules out (b) and (c), and (d) contradicts step 1.

### Sources
- [Lesson: The ER model](/lessons/er-model)

## Q21 | mcq | Compilers · phases and their outputs | b | m=1 neg=0.33 part=CS
Match each compiler phase to what it is linked with. Phases: P lexical analyser, Q syntax analyser, R intermediate code generator, S code optimiser. Items: 1 abstract syntax tree, 2 token, 3 parse tree, 4 constant folding.
- P-4, Q-1, R-3, S-2
- P-2, Q-3, R-1, S-4
- P-2, Q-1, R-3, S-4
- P-4, Q-3, R-2, S-1

### Method 1: Shortcut, fix the two certain pairs first
1. The lexical analyser produces tokens: P-2. Constant folding is an optimisation: S-4. Only (b) and (c) remain.
2. The syntax analyser (parser) builds the parse tree: Q-3. The intermediate code generator works from, or builds, the abstract syntax tree: R-1.
3. So P-2, Q-3, R-1, S-4. **Answer (b).**

### Sources
- [Lesson: Lexing and parsing](/lessons/lexing-and-parsing)
- [Lesson: Intermediate code generation](/lessons/intermediate-code-generation)

## Q22 | mcq | Theory of computation · DFA to regular expression | a | m=1 neg=0.33 part=CS note="DFA described in words"
A DFA over {0, 1} has two states. The start state $q_0$ is not accepting; it loops on 0 and goes to $q_1$ on 1. The state $q_1$ is accepting; it loops on 0 and goes back to $q_0$ on 1. Which regular expression describes the language it accepts?
- $0^*1(0 + 10^*1)^*$
- $0^*(10^*11)^*0^*$
- $0^*1(010^*1)^*0^*$
- $0(1 + 0^*10^*1)^*0^*$

### Method 1: Shortcut, name the language first
1. Reading 0 never changes state, and each 1 flips between $q_0$ and $q_1$. So the DFA accepts exactly the strings with an odd number of 1s.
2. In (a), $0^*1$ reaches $q_1$; after that, each loop is either a 0 (stay) or $10^*1$ (out to $q_0$ and back). That is exactly every way to start and end at $q_1$. **Answer (a).**
3. (b) matches the empty string, which has zero 1s (even). (c) cannot match 111, which has three 1s. (d) forces the string to begin with 0, so it misses the string 1.

### Method 2: State elimination
1. Paths from $q_0$ to $q_1$: $0^*1$. Loops at $q_1$: $0$, or $1\,0^*\,1$ (via $q_0$).
2. So $L = 0^*1(0 + 10^*1)^*$, which is (a) as written.

### Check it by computer
```python
import re, itertools
def words(n):
    for L in range(n + 1):
        for w in itertools.product("01", repeat=L):
            yield "".join(w)
print(all(bool(re.fullmatch(r"0*1(0|10*1)*", w)) == (w.count("1") % 2 == 1) for w in words(10)))
```

### Sources
- [Lesson: Finite automata](/lessons/finite-automata)

## Q23 | msq | Computer networks · addresses on a frame leaving the host | b | m=1 neg=0 part=CS
Host X has a TCP connection to host Y. Packets from X to Y pass through an IP router R, and an Ethernet switch S is the first switch on the path from X to R. When a packet of this connection leaves X, which statements about its destination addresses are true?
- The destination IP address is the IP address of R
- The destination IP address is the IP address of Y
- The destination MAC address is the MAC address of S
- The destination MAC address is the MAC address of Y

### Method 1: Shortcut, IP names the end host, MAC names the next IP hop
1. The IP header carries the final destination all the way: it is Y's IP address. So (b) is true and (a) false.
2. The Ethernet frame is addressed to the next device that works at the IP layer, here the router R. A switch is transparent: it forwards frames but is not their addressee, so (c) is false.
3. Y is on another network, behind R, so its MAC address is not on the frame: (d) is false. **Answer (b).**

### Sources
- [Lesson: IPv4, ARP, DHCP, ICMP and NAT](/lessons/ipv4-arp-dhcp-icmp-nat)
- [Lesson: Data link layer](/lessons/data-link-layer)

## Q24 | msq | Operating systems · what the MMU does | b;c;d | m=1 neg=0 part=CS
In a paging system, which of these are jobs of the memory management unit (MMU), the hardware that translates addresses?
- Allocating a new page table for a newly created process
- Translating a virtual address to a physical address using the page table
- Raising a trap when a virtual address is not found in the page table
- Raising a trap when a process tries to write to a page marked read-only in the page table

### Method 1: Shortcut, hardware translates and checks; software allocates
1. The MMU walks the page table (with the TLB) on every memory access: (b) is its core job.
2. If the entry is invalid it raises a page fault, and if the access breaks the permission bits it raises a protection fault: (c) and (d) are its jobs too. **Answer (b), (c), (d).**
3. Creating a page table means allocating memory and filling it in, which the operating system does in software when it creates the process, so (a) is not the MMU's job.

### Sources
- [Lesson: Processes and threads](/lessons/processes-and-threads)
- [Wikipedia: Memory management unit](https://en.wikipedia.org/wiki/Memory_management_unit)

## Q25 | msq | Operating systems · events that force a context switch | a;b | m=1 neg=0 part=CS
Process P is running on a CPU. Which events will always make the OS switch P out of the running state (to ready or blocked)?
- P makes a blocking system call to read a block from the disk
- P touches a page that is in swap space, causing a page fault
- The disk raises an interrupt to deliver data asked for by some other process
- The hardware raises a timer interrupt

### Method 1: Shortcut, ask "does P itself have to wait?"
1. A blocking disk read makes P wait for the disk, so P must be blocked: (a) always switches.
2. A page fault on a swapped-out page needs a disk read before P can continue, so P is blocked: (b) always switches. **Answer (a), (b).**
3. A disk interrupt for another process is handled and P may simply resume; the OS may or may not pre-empt P, so (c) is not "always".
4. A timer interrupt causes a switch only if P's time slice has run out; many timer ticks just update counters. So (d) is not "always" either.

### Sources
- [Lesson: Processes and threads](/lessons/processes-and-threads)
- [Lesson: CPU and disk scheduling](/lessons/cpu-and-disk-scheduling)

## Q26 | msq | Databases · file organisations and full scans | a;b | m=1 neg=0 part=CS
Which file organisations are I/O efficient for a scan (reading every record) in a DBMS?
- Sorted file organisation
- Heap file organisation
- Unclustered tree index
- Unclustered hash index

### Method 1: Shortcut, a scan wants records packed in pages
1. In a heap file and in a sorted file, the records sit packed in data pages; a scan reads each page once, about $B$ page reads for $B$ pages. So (a) and (b) are efficient. **Answer (a), (b).**
2. Scanning through an unclustered index visits records in index order, and neighbouring entries point to different pages, so the cost can approach one page read per record. That makes (c) and (d) inefficient for a scan.

### Sources
- [Lesson: Indexing and B+ trees](/lessons/indexing-b-plus-trees)

## Q27 | msq | Databases · two-phase locking | a;c;d | m=1 neg=0 part=CS
Which statements about the two-phase locking (2PL) protocol are true?
- 2PL permits only serialisable schedules
- With 2PL, a transaction locks an item just before each read or write and releases the lock just after it
- With 2PL, once a transaction releases any lock, it cannot obtain any new lock
- Deadlock is possible with 2PL

### Method 1: Shortcut, growing phase then shrinking phase
1. 2PL splits a transaction into a growing phase (only acquire) and a shrinking phase (only release). That is exactly (c).
2. Every schedule obeying 2PL is conflict serialisable (order transactions by their lock points), so (a) is true.
3. Two transactions can each hold one item and wait for the other's, and 2PL does nothing to stop this: (d) is true. **Answer (a), (c), (d).**
4. (b) describes locking and unlocking around each operation, which breaks the two-phase rule as soon as a later operation needs a new lock.

### Sources
- [Lesson: Transactions and concurrency](/lessons/transactions-and-concurrency)

## Q28 | msq | Computer networks · IPv4 fragmentation | b;c | m=1 neg=0 part=CS
Which statements about fragmentation in IPv4 are true?
- An IP datagram is fragmented only at its source
- An IP datagram may be fragmented at any router that finds it larger than the next link's MTU
- Fragments are reassembled only at the final destination
- Fragments are reassembled at every router along the path

### Method 1: Shortcut, IPv4 lets routers cut, only the host joins
1. In IPv4 any router whose outgoing link has a smaller MTU may fragment a datagram (unless the "don't fragment" bit is set). So (b) is true and (a) false (that rule belongs to IPv6).
2. Fragments may take different paths, so only the destination can collect them all: reassembly happens there alone. (c) is true and (d) false. **Answer (b), (c).**

### Sources
- [Lesson: IPv4, ARP, DHCP, ICMP and NAT](/lessons/ipv4-arp-dhcp-icmp-nat)
- [RFC 791: Internet Protocol](https://www.rfc-editor.org/rfc/rfc791)

## Q29 | msq | Compilers · syntax-directed definitions | b;d | m=1 neg=0 part=CS
Which statements about attribute grammars and syntax-directed definitions (SDDs) are FALSE?
- An attribute grammar is an SDD whose semantic rules have no side effects
- The attributes of an L-attributed definition cannot always be evaluated in depth-first order
- Synthesised attributes can be evaluated by a bottom-up parser as the input is parsed
- Every L-attributed definition based on an LR(1) grammar can be evaluated with a bottom-up parsing strategy

### Method 1: Shortcut, recall the textbook facts, then mark the wrong ones
1. (a) is the standard definition of an attribute grammar: true.
2. L-attributed means every inherited attribute depends only on the parent and on siblings to the left, which is exactly what a left-to-right depth-first walk can supply. So they can always be evaluated depth-first: (b) is false.
3. (c) is true: an LR parser computes synthesised attributes when it reduces.
4. Bottom-up evaluation of inherited attributes needs marker non-terminals, and adding them can make an LR(1) grammar lose the LR property. So not every such definition can be evaluated bottom-up: (d) is false. **Answer (b), (d).**

### Sources
- [Lesson: Intermediate code generation](/lessons/intermediate-code-generation)
- [Wikipedia: L-attributed grammar](https://en.wikipedia.org/wiki/L-attributed_grammar)

## Q30 | msq | Digital logic · Boolean identities | b;c | m=1 neg=0 part=CS
For a Boolean variable $x$, which of these are FALSE?
- $x \cdot 1 = x$
- $x + 1 = x$
- $x \cdot x = 0$
- $x + \bar{x} = 1$

### Method 1: Shortcut, test $x = 1$ and $x = 0$
1. $x + 1 = 1$ for every $x$, so (b) fails at $x = 0$.
2. $x \cdot x = x$ (idempotence), so (c) fails at $x = 1$. **Answer (b), (c).**
3. (a) is the identity law and (d) the complement law: both true.

### Sources
- [Lesson: Boolean algebra and K-maps](/lessons/boolean-algebra-k-maps)

## Q31 | msq | Computer organisation · data hazards | a | m=1 neg=0 part=CS
Instructions are written "Op destination, source1, source2". This sequence runs on a pipelined processor: I1: DIV R3, R1, R2; I2: SUB R5, R3, R4; I3: ADD R3, R5, R6; I4: MUL R7, R3, R8. Which statements are true?
- There is a RAW dependency on R3 between I1 and I2
- There is a WAR dependency on R3 between I1 and I3
- There is a RAW dependency on R3 between I2 and I3
- There is a WAW dependency on R3 between I3 and I4

### Method 1: Shortcut, label each pair by who writes and who reads R3
1. I1 writes R3, I2 reads R3: read after write (RAW). (a) is true.
2. I1 writes R3 and I3 also writes R3: that is WAW, not WAR. (b) is false.
3. I2 reads R3 and I3 later writes it: that is WAR, not RAW. (c) is false.
4. I3 writes R3 and I4 reads it: that is RAW, not WAW. (d) is false. **Answer (a).**

### Sources
- [Lesson: Pipelining and hazards](/lessons/pipelining-hazards)

## Q32 | msq | Computer networks · IPv4 header fields changed by routers | c;d | m=1 neg=0 part=CS
Which IPv4 header fields does every router always change before forwarding a packet?
- Source IP address
- Protocol
- Time to live (TTL)
- Header checksum

### Method 1: Shortcut, TTL goes down, so the checksum must be redone
1. Every router decrements TTL by one before forwarding: (c).
2. The header checksum covers the TTL, so it must be recomputed whenever TTL changes: (d). **Answer (c), (d).**
3. A plain router does not change the source address (only NAT does, and that is not "every router"), and the protocol field names the payload's protocol, which stays fixed.

### Sources
- [Lesson: IPv4, ARP, DHCP, ICMP and NAT](/lessons/ipv4-arp-dhcp-icmp-nat)
- [RFC 791: Internet Protocol](https://www.rfc-editor.org/rfc/rfc791)

## Q33 | msq | Programming · pointers and strings in C | a;b;d | m=1 neg=0 part=CS
This C function is given:
```c
int fX(char *a) {
    char *b = a;
    while (*b)
        b++;
    return b - a;
}
```
Which statements are true?
- The call `fX("abcd")` will always return a value
- If `main` declares `char c[] = "abcd";`, then `fX(c)` will always return a value
- The function's code will not compile
- If `main` declares `char *c = "abcd";`, then `fX(c)` will always return a value

### Method 1: Shortcut, the function is strlen, and every argument here ends with '\0'
1. The loop moves `b` until it meets the terminating null character; `b - a` is then the string's length. The code is valid C, so (c) is false.
2. A string literal, an array initialised from one, and a pointer to one all end with '\0', so the loop stops and the call returns 4 in each case. (a), (b) and (d) are true. **Answer (a), (b), (d).**

### Check it by computer
```python
def fX(s):
    s = s + "\0"          # every C string literal ends with a null byte
    b = 0
    while s[b] != "\0":
        b += 1
    return b
print(fX("abcd"))
```

### Sources
- [Lesson: C programming and recursion](/lessons/c-programming-and-recursion)

## Q34 | num | Discrete mathematics · linear extensions of a partial order | 5 | m=1 neg=0 part=CS
$P$ is the partial order on $\{1, 2, 3, 4\}$ made of all pairs $(x, x)$ together with $(1, 2)$, $(3, 2)$ and $(3, 4)$. How many total orders on $\{1, 2, 3, 4\}$ contain $P$?

### Method 1: Shortcut, list orders where 1 and 3 come before 2, and 3 before 4
1. We need 1 before 2, 3 before 2, and 3 before 4.
2. If 3 is first: the rest (1, 2, 4) only need 1 before 2, giving $3!/2 = 3$ orders: 3124, 3142, 3412.
3. If 1 is first: 3 must come next (it must precede both 2 and 4), then 2 and 4 in either order: 1324, 1342.
4. 2 and 4 cannot be first. Total $3 + 2 = 5$. **Answer 5.**

### Check it by computer
```python
from itertools import permutations
need = [(1, 2), (3, 2), (3, 4)]
print(sum(all(p.index(a) < p.index(b) for a, b in need) for p in permutations([1, 2, 3, 4])))
```

### Sources
- [Lesson: Sets, relations and lattices](/lessons/sets-relations-lattices)

## Q35 | num | Algorithms · fewest replacements to sort | 3 | m=1 neg=0 part=CS
The "distance" of an integer array is the least number of elements that must be replaced by other integers so that the array becomes non-decreasing. What is the distance of [2, 5, 3, 1, 4, 2, 6]?

### Method 1: Shortcut, keep the longest non-decreasing subsequence, replace the rest
1. Elements we keep must already be in non-decreasing order, and every other element can be replaced by a suitable value. So distance $= n -$ (length of the longest non-decreasing subsequence).
2. One longest such subsequence is 2, 3, 4, 6 (length 4); no length-5 one exists.
3. Distance $= 7 - 4 = 3$. **Answer 3.**

### Check it by computer
```python
from bisect import bisect_right
A = [2, 5, 3, 1, 4, 2, 6]
tails = []
for x in A:
    i = bisect_right(tails, x)
    tails[i:i + 1] = [x]
print(len(A) - len(tails))
```

### Sources
- [Lesson: Greedy, divide and conquer, and dynamic programming](/lessons/greedy-divide-dp)
