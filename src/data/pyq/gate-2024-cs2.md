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

## Q8 | mcq | General aptitude · reading pie charts | d | m=2 neg=0.66 part=GA hint="Pie charts given as numbers"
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

## Q10 | mcq | General aptitude · grid logic | a | m=2 neg=0.66 part=GA hint="Grid given in words"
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

## Q22 | mcq | Theory of computation · DFA to regular expression | a | m=1 neg=0.33 part=CS hint="DFA described in words"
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

## Q36 | mcq | Programming · pointer arithmetic in C | b | m=2 neg=0.66 part=CS
A C program declares `double a[2] = {20.0, 25.0}, *p, *q;`, sets `p = a;` and `q = p + 1;`, and then prints `printf("%d,%d", (int)(q - p), (int)(*q - *p));`. What is printed?
- 4,8
- 1,5
- 8,5
- 1,8

### Method 1: Shortcut, pointer difference counts elements, not bytes
1. `q - p` is measured in elements of type `double`: `q` is one element after `p`, so it is 1 (not 8, the size of a double in bytes).
2. `*q - *p` $= 25.0 - 20.0 = 5.0$, cast to `int` gives 5.
3. Output: 1,5. **Answer (b).**
4. (c) and (d) count bytes instead of elements; (a) mixes up both.

### Check it by computer
```python
a = [20.0, 25.0]
p, q = 0, 1          # indices stand for the pointers
print(f"{q - p},{int(a[q] - a[p])}")
```

### Sources
- [Lesson: C programming and recursion](/lessons/c-programming-and-recursion)

## Q37 | mcq | Operating systems · SRTF and non-preemptive SJF | b | m=2 neg=0.66 part=CS
Four processes on one CPU have (arrival time, burst time): A (0, 10), B (2, 6), C (4, 3), D (6, 7). Find the average waiting time under pre-emptive shortest remaining time first (SRTF) and under non-pre-emptive shortest job first (NP-SJF).
- SRTF = 6, NP-SJF = 7
- SRTF = 6, NP-SJF = 7.5
- SRTF = 7, NP-SJF = 7.5
- SRTF = 7, NP-SJF = 8.5

### Method 1: Shortcut, draw both Gantt charts
1. SRTF: A runs 0 to 2 (8 left). B arrives with 6 < 8 and runs 2 to 4 (4 left). C arrives with 3 < 4 and runs 4 to 7. Then B (4) beats D (7) and A (8): 7 to 11. Then D 11 to 18, A 18 to 26.
2. Waiting = finish − arrival − burst: A $26 - 0 - 10 = 16$, B $11 - 2 - 6 = 3$, C $7 - 4 - 3 = 0$, D $18 - 6 - 7 = 5$. Average $24/4 = 6$.
3. NP-SJF: A runs 0 to 10 (only A had arrived). Then the shortest waiting job: C 10 to 13, B 13 to 19, D 19 to 26.
4. Waiting: A 0, C $13 - 4 - 3 = 6$, B $19 - 2 - 6 = 11$, D $26 - 6 - 7 = 13$. Average $30/4 = 7.5$. **Answer (b).**

```figure Gantt charts for SRTF (top) and non-pre-emptive SJF (bottom); time runs left to right from 0 to 26.
<svg viewBox="0 0 560 200" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Two Gantt charts. SRTF: A 0 to 2, B 2 to 4, C 4 to 7, B 7 to 11, D 11 to 18, A 18 to 26. NP-SJF: A 0 to 10, C 10 to 13, B 13 to 19, D 19 to 26.">
<rect width="560" height="200" fill="#f7f8fe"/>
<text x="10" y="55" font-size="14" fill="#1b2160">SRTF</text>
<text x="10" y="135" font-size="14" fill="#1b2160">NP-SJF</text>
<rect x="70" y="35" width="36" height="30" fill="#2a3bd1" opacity="0.25" stroke="#1b2160"/><text x="82" y="55" font-size="13" fill="#1b2160">A</text>
<rect x="106" y="35" width="36" height="30" fill="#e8553a" opacity="0.25" stroke="#1b2160"/><text x="118" y="55" font-size="13" fill="#1b2160">B</text>
<rect x="142" y="35" width="54" height="30" fill="#15803d" opacity="0.25" stroke="#1b2160"/><text x="163" y="55" font-size="13" fill="#1b2160">C</text>
<rect x="196" y="35" width="72" height="30" fill="#e8553a" opacity="0.25" stroke="#1b2160"/><text x="226" y="55" font-size="13" fill="#1b2160">B</text>
<rect x="268" y="35" width="126" height="30" fill="#b7791f" opacity="0.25" stroke="#1b2160"/><text x="325" y="55" font-size="13" fill="#1b2160">D</text>
<rect x="394" y="35" width="144" height="30" fill="#2a3bd1" opacity="0.25" stroke="#1b2160"/><text x="460" y="55" font-size="13" fill="#1b2160">A</text>
<text x="66" y="82" font-size="13" fill="#64748b">0</text><text x="102" y="82" font-size="13" fill="#64748b">2</text><text x="138" y="82" font-size="13" fill="#64748b">4</text><text x="192" y="82" font-size="13" fill="#64748b">7</text><text x="260" y="82" font-size="13" fill="#64748b">11</text><text x="386" y="82" font-size="13" fill="#64748b">18</text><text x="530" y="82" font-size="13" fill="#64748b">26</text>
<rect x="70" y="115" width="180" height="30" fill="#2a3bd1" opacity="0.25" stroke="#1b2160"/><text x="155" y="135" font-size="13" fill="#1b2160">A</text>
<rect x="250" y="115" width="54" height="30" fill="#15803d" opacity="0.25" stroke="#1b2160"/><text x="271" y="135" font-size="13" fill="#1b2160">C</text>
<rect x="304" y="115" width="108" height="30" fill="#e8553a" opacity="0.25" stroke="#1b2160"/><text x="352" y="135" font-size="13" fill="#1b2160">B</text>
<rect x="412" y="115" width="126" height="30" fill="#b7791f" opacity="0.25" stroke="#1b2160"/><text x="470" y="135" font-size="13" fill="#1b2160">D</text>
<text x="66" y="162" font-size="13" fill="#64748b">0</text><text x="242" y="162" font-size="13" fill="#64748b">10</text><text x="296" y="162" font-size="13" fill="#64748b">13</text><text x="404" y="162" font-size="13" fill="#64748b">19</text><text x="530" y="162" font-size="13" fill="#64748b">26</text>
</svg>
```

### Check it by computer
```python
P = {"A": (0, 10), "B": (2, 6), "C": (4, 3), "D": (6, 7)}
def srtf():
    rem = {k: v[1] for k, v in P.items()}; t = 0; fin = {}
    while rem:
        k = min((k for k in rem if P[k][0] <= t), key=lambda k: (rem[k], P[k][0]))
        rem[k] -= 1; t += 1
        if rem[k] == 0: del rem[k]; fin[k] = t
    return fin
def sjf():
    t = 0; fin = {}; left = set(P)
    while left:
        k = min((k for k in left if P[k][0] <= t), key=lambda k: (P[k][1], P[k][0]))
        t += P[k][1]; fin[k] = t; left.remove(k)
    return fin
for f in (srtf, sjf):
    fin = f(); print(sum(fin[k] - P[k][0] - P[k][1] for k in P) / 4)
```

### Sources
- [Lesson: CPU and disk scheduling](/lessons/cpu-and-disk-scheduling)

## Q38 | mcq | Computer networks · CIDR blocks | a | m=2 neg=0.66 part=CS
Which CIDR prefix covers exactly the addresses 10.12.2.0 to 10.12.3.255?
- 10.12.2.0/23
- 10.12.2.0/24
- 10.12.0.0/22
- 10.12.2.0/22

### Method 1: Shortcut, count the addresses, then check alignment
1. The range holds two full /24 blocks (x.x.2.x and x.x.3.x): $512 = 2^9$ addresses, so the prefix length is $32 - 9 = 23$.
2. A /23 block must start at an even third octet; 2 is even, so 10.12.2.0/23 is a valid block covering exactly 10.12.2.0 to 10.12.3.255. **Answer (a).**
3. /24 covers only 10.12.2.x. 10.12.0.0/22 covers 10.12.0.0 to 10.12.3.255, which is too much. 10.12.2.0/22 is not a proper /22 block (a /22 must start at a multiple of 4 in the third octet).

### Check it by computer
```python
import ipaddress
n = ipaddress.ip_network("10.12.2.0/23")
print(n[0], n[-1], n.num_addresses)
```

### Sources
- [Lesson: IP subnetting](/lessons/ip-subnetting)

## Q39 | mcq | Data structures · binary search trees | a | m=2 neg=0.66 part=CS
A set $V$ of distinct integers is inserted, one by one in some unknown order, into an empty binary search tree $T$ (smaller keys go left). We know $V$ but not the order or the tree. Which statement is true?
- The inorder traversal of $T$ can be found from $V$
- The root of $T$ can be found from $V$
- The preorder traversal of $T$ can be found from $V$
- The postorder traversal of $T$ can be found from $V$

### Method 1: Shortcut, inorder of any BST is the sorted order
1. Whatever the insertion order, an inorder walk of a BST lists the keys in increasing order. So the inorder traversal is just $V$ sorted. **Answer (a).**
2. The root is the first key inserted, which we do not know, so (b) fails; preorder and postorder both depend on the shape of the tree, which depends on the order, so (c) and (d) fail. For example, inserting 1, 2 or 2, 1 gives different roots and different preorders.

### Sources
- [Lesson: Trees, BSTs and heaps](/lessons/trees-bst-heaps)

## Q40 | mcq | Compilers · LL(1) parsing table | a | m=2 neg=0.66 part=CS hint="Table described in words"
Grammar with start symbol $S$ and terminals a, b, c, d: $S \to AaAb \mid BbBa$, $A \to cS \mid \epsilon$, $B \to dS \mid \epsilon$. In a partly filled LL(1) table with columns a, b, c, d, \$: row $S$ has $S \to AaAb$ under a, $S \to BbBa$ under b, blank (1) under c and blank (2) under d. Row $A$ has $A \to \epsilon$ under a, blank (3) under b, $A \to cS$ under c. Row $B$ has blank (4) under a, $B \to \epsilon$ under b, $B \to dS$ under d. Which option fills (1) to (4) correctly ("blank" means the cell stays empty)?
- (1) $S \to AaAb$, (2) $S \to BbBa$, (3) $A \to \epsilon$, (4) $B \to \epsilon$
- (1) $S \to BbBa$, (2) $S \to AaAb$, (3) $A \to \epsilon$, (4) $B \to \epsilon$
- (1) $S \to AaAb$, (2) $S \to BbBa$, (3) blank, (4) blank
- (1) $S \to BbBa$, (2) $S \to AaAb$, (3) blank, (4) blank

### Method 1: Shortcut, FIRST for (1) and (2), FOLLOW for (3) and (4)
1. FIRST($AaAb$) $= \{c, a\}$ (A starts with c, or vanishes and a follows). So $S \to AaAb$ goes under c: (1) is $S \to AaAb$.
2. FIRST($BbBa$) $= \{d, b\}$, so $S \to BbBa$ goes under d: (2) is $S \to BbBa$.
3. $A$ is followed by a (in $AaAb$, first A) and by b (second A), so FOLLOW($A$) $= \{a, b\}$: $A \to \epsilon$ goes under both a and b, so (3) is $A \to \epsilon$.
4. Likewise FOLLOW($B$) $= \{b, a\}$: (4) is $B \to \epsilon$. **Answer (a).**
5. (b) and (d) swap the S productions; (c) and (d) forget that an $\epsilon$-production goes under every symbol in FOLLOW.

### Sources
- [Lesson: Lexing and parsing](/lessons/lexing-and-parsing)

## Q41 | mcq | Theory of computation · NFA with epsilon moves | b | m=2 neg=0.66 part=CS hint="NFA described in words"
A 5-state NFA $M$ has start state 1 and accepting states 2 and 5. Its moves: 1 to 2 on $\epsilon$; 1 to 4 on $\epsilon$; 2 to 3 on 0 and 3 to 2 on 0; 3 to 5 on $\epsilon$; 4 to 5 on 1 and 5 to 4 on 1. Which regular expression gives the language of $M$?
- $(00)^* + 1(11)^*$
- $0^* + (1 + 0(00)^*)(11)^*$
- $(00)^* + (1 + (00)^*)(11)^*$
- $0^+ + 1(11)^* + 0(11)^*$

### Method 1: Shortcut, follow the two branches out of the start state
1. Branch through 2: an even number of 0s ends at 2 (accept): $(00)^*$. An odd number of 0s ends at 3, which can slip to 5 by $\epsilon$; from 5, pairs of 1s return to 5. So we also get $0(00)^*(11)^*$.
2. Branch through 4: an odd number of 1s ends at 5: $1(11)^*$.
3. $L = (00)^* + 0(00)^*(11)^* + 1(11)^*$.
4. Option (b): $0^* = (00)^* + 0(00)^*$, and $0(00)^* \subseteq 0(00)^*(11)^*$, so (b) $= (00)^* + 0(00)^*(11)^* + 1(11)^*$, the same language. **Answer (b).**
5. (a) misses 011 (odd 0s then 11). (c) contains 11 (from $(00)^*(11)^*$ with no 0s), which $M$ rejects. (d) misses 00011.

### Check it by computer
```python
import re, itertools
d = {(2, "0"): [3], (3, "0"): [2], (4, "1"): [5], (5, "1"): [4]}
eps = {1: [2, 4], 3: [5]}
def close(S):
    S = set(S); st = list(S)
    while st:
        for y in eps.get(st.pop(), []):
            if y not in S: S.add(y); st.append(y)
    return S
def accepts(w):
    S = close({1})
    for ch in w:
        S = close({y for x in S for y in d.get((x, ch), [])})
    return bool(S & {2, 5})
words = ["".join(t) for L in range(11) for t in itertools.product("01", repeat=L)]
print(all(bool(re.fullmatch(r"0*|(1|0(00)*)(11)*", w)) == accepts(w) for w in words))
```

### Sources
- [Lesson: Finite automata](/lessons/finite-automata)

## Q42 | mcq | Algorithms · longest subarray with two distinct values | b | m=2 neg=0.66 part=CS
An array X holds n positive integers. This C fragment should find the length of the longest run of consecutive positions holding at most two distinct values:
```c
int first=0, second=0, len1=0, len2=0, maxlen=0;
for (int i=0; i<n; i++) {
  if (X[i] == first) {
    len2++; len1++;
  } else if (X[i] == second) {
    len2++;
    len1 = (P);
    second = first;
  } else {
    len2 = (Q);
    len1 = 1; second = first;
  }
  if (len2 > maxlen) { maxlen = len2; }
  first = X[i];
}
```
Hint given: after step i, len1 is the length of the longest run ending at X[i] with all values equal, and len2 the longest ending at X[i] with at most two distinct values. Which expressions fill (P) and (Q)?
- (P) len1+1, (Q) len2+1
- (P) 1, (Q) len1+1
- (P) 1, (Q) len2+1
- (P) len2+1, (Q) len1+1

### Method 1: Shortcut, ask what each branch means
1. `first` is the previous value and `second` the other value in the current two-value window.
2. In the middle branch X[i] equals `second`, not the previous value, so a new run of equal values starts here: len1 becomes 1. So (P) is 1, which leaves (b) and (c).
3. In the last branch X[i] is a third value. The new two-value window can only keep the final run of equal values before it (length len1) plus X[i]: len2 becomes len1 + 1. So (Q) is len1+1. **Answer (b).**
4. (c) would keep the whole old window, which already holds two other values, so it would allow three distinct values.

### Check it by computer
```python
import random
def run(X, P, Q):
    first = second = len1 = len2 = maxlen = 0
    for x in X:
        if x == first: len2 += 1; len1 += 1
        elif x == second: len2 += 1; len1 = P(len1, len2); second = first
        else: len2 = Q(len1, len2); len1 = 1; second = first
        maxlen = max(maxlen, len2); first = x
    return maxlen
def brute(X):
    return max(j - i for i in range(len(X)) for j in range(i + 1, len(X) + 1) if len(set(X[i:j])) <= 2)
random.seed(1)
tests = [[random.randint(1, 4) for _ in range(random.randint(1, 12))] for _ in range(2000)]
print(all(run(t, lambda a, b: 1, lambda a, b: a + 1) == brute(t) for t in tests))
```

### Sources
- [Lesson: Arrays, stacks, queues and lists](/lessons/arrays-stacks-queues-lists)

## Q43 | mcq | Compilers · triples for array expressions | a | m=2 neg=0.66 part=CS
The statement $x[i] = (p + r) * -s[i] + u/w$ is written as triples: (0) + p r; (1) missing; (2) uminus (1); (3) missing; (4) / u w; (5) + (3) (4); (6) missing; (7) = (6) (5). Which option fills (1), (3) and (6)?
- (1) =[] s i, (3) * (0) (2), (6) []= x i
- (1) []= s i, (3) − (0) (2), (6) =[] x (5)
- (1) =[] s i, (3) * (0) (2), (6) []= x (5)
- (1) []= s i, (3) − (0) (2), (6) =[] x i

### Method 1: Shortcut, read s[i], multiply, then set up the store into x[i]
1. Triple (2) negates (1), so (1) must fetch s[i]: the read form is `=[] s i`. That leaves (a) and (c).
2. Triple (5) adds (3) to u/w, so (3) is $(p + r) \times (-s[i])$: `* (0) (2)`.
3. Triple (7) assigns (5) into the location named by (6), so (6) must name x[i] as a target: `[]= x i`. The value comes in at (7), so (6) should not already take (5). **Answer (a).**
4. (c) puts (5) into (6), which would store the value before (7) and make (7) pointless.

### Sources
- [Lesson: Intermediate code generation](/lessons/intermediate-code-generation)

## Q44 | mcq | Probability · mean of a product | d | m=2 neg=0.66 part=CS
Random variables $x$ and $y$, not necessarily independent, take values in $[0, 1]$. Let $z = xy$, and let $\bar{x}, \bar{y}, \bar{z}$ be their means. Which must be true?
- $\bar{z} = \bar{x}\bar{y}$
- $\bar{z} \le \bar{x}\bar{y}$
- $\bar{z} \ge \bar{x}\bar{y}$
- $\bar{z} \le \bar{x}$

### Method 1: Shortcut, $y \le 1$ means $xy \le x$
1. Since $0 \le y \le 1$ and $x \ge 0$, we have $xy \le x$ for every outcome. Taking means keeps the inequality: $\bar{z} \le \bar{x}$. **Answer (d).**
2. (a) needs zero covariance, which dependence can break. Take $x = y$, equal to 0 or 1 with probability 1/2: $\bar{z} = 1/2 > 1/4 = \bar{x}\bar{y}$, so (a) and (b) fail.
3. Take $y = 1 - x$ with the same $x$: $\bar{z} = 0 < 1/4$, so (c) fails.

### Sources
- [Lesson: Random variables and distributions](/lessons/random-variables-and-distributions)

## Q45 | mcq | Databases · relational algebra without aggregation | b | m=2 neg=0.66 part=CS
The relation Person(pid, city) gives each person's city; pid is the key. Using only selection, projection, cross product and renaming, what is the least number of cross products needed to list the cities where at least 3 people live?
- 1
- 2
- 3
- 4

### Method 1: Shortcut, "at least 3" means three different people in the same city
1. With no counting operator, we must find three tuples $t_1, t_2, t_3$ of Person with the same city and pairwise different pids.
2. Bringing three copies together takes two cross products: $\rho_{P1}(\text{Person}) \times \rho_{P2}(\text{Person}) \times \rho_{P3}(\text{Person})$.
3. Then select $P1.city = P2.city = P3.city$ and $P1.pid \ne P2.pid$, $P2.pid \ne P3.pid$, $P1.pid \ne P3.pid$, and project the city. **Answer (b).**
4. One cross product only pairs two people, which tests "at least 2".

### Sources
- [Lesson: Relational algebra and SQL](/lessons/relational-algebra-and-sql)

## Q46 | msq | Operating systems · semaphores and deadlock | b;c | m=2 neg=0 part=CS
Threads T1 and T2 share semaphores s1 (initially 1) and s2 (initially 0) and a global x (initially 0).
T1 runs: `wait(s1); x = x+1; print(x); wait(s2); signal(s1);`
T2 runs: `wait(s1); x = x+1; print(x); signal(s2); signal(s1);`
Which outcomes are possible when they run concurrently?
- T1 runs first and prints 1, then T2 runs and prints 2
- T2 runs first and prints 1, then T1 runs and prints 2
- T1 runs first and prints 1, and T2 prints nothing (deadlock)
- T2 runs first and prints 1, and T1 prints nothing (deadlock)

### Method 1: Shortcut, see who holds s1 while waiting
1. If T1 gets s1 first, it prints 1 and then waits on s2, still holding s1. Only T2 can signal s2, but T2 is stuck on wait(s1). Deadlock: (c) is possible and (a) is not.
2. If T2 gets s1 first, it prints 1, signals s2 and releases s1. T1 then gets s1, prints 2, passes wait(s2) (its value is 1) and finishes: (b) is possible and (d) is not. **Answer (b), (c).**

### Sources
- [Lesson: Synchronisation](/lessons/synchronisation)
- [Lesson: Deadlock](/lessons/deadlock)

## Q47 | msq | Linear algebra · swapping two rows | a;b | m=2 neg=0 part=CS
$A$ is a real $n \times n$ matrix and $B$ is $A$ with two rows swapped. Which statements are true?
- $\det B = -\det A$
- If $A$ is invertible, so is $B$
- If $A$ is symmetric, so is $B$
- If the trace of $A$ is zero, so is the trace of $B$

### Method 1: Shortcut, a row swap flips the determinant's sign and nothing more
1. Swapping two rows multiplies the determinant by $-1$: (a) is true.
2. So $\det B \ne 0$ exactly when $\det A \ne 0$: (b) is true. **Answer (a), (b).**
3. (c) fails: $A = \begin{pmatrix} 1 & 2 \\ 2 & 3 \end{pmatrix}$ is symmetric, but swapping its rows gives $B = \begin{pmatrix} 2 & 3 \\ 1 & 2 \end{pmatrix}$, which is not.
4. (d) fails: $A = \begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}$ has trace 0, but swapping its rows gives the identity, with trace 2.

### Check it by computer
```python
import numpy as np
A = np.array([[1, 2], [2, 3]]); B = A[[1, 0]]
print(np.linalg.det(A), np.linalg.det(B), (B == B.T).all())
C = np.array([[0, 1], [1, 0]]); print(np.trace(C), np.trace(C[[1, 0]]))
```

### Sources
- [Lesson: Systems of equations and determinants](/lessons/systems-of-equations-and-determinants)

## Q48 | msq | Data structures · output orders with two stacks | b;c;d | m=2 neg=0 part=CS
Stack S1 (capacity 4) holds 100, 200, 300, 400 from bottom to top. Stack S2 (capacity 2) is empty. The allowed moves are: pop S1 and push onto S2; pop S2 and push onto S1; pop S1 and output the value. No popping an empty stack and no pushing onto a full one. Which output sequences are possible?
- 100, 200, 400, 300
- 200, 300, 400, 100
- 400, 200, 100, 300
- 300, 200, 400, 100

### Method 1: Shortcut, S2 can park at most two values, so 100 can only be reached when two values are parked
1. (a) needs 100 out first: 400, 300 and 200 must be off S1, but S2 holds only two. Impossible.
2. (b): park 400 and 300 on S2, output 200; move 300 back, output 300; move 400 back, output 400; output 100. Possible.
3. (c): output 400; park 300 on S2; output 200, then 100; move 300 back and output it. Possible.
4. (d): park 400 on S2; output 300, then 200; move 400 back, output 400; output 100. Possible. **Answer (b), (c), (d).**

### Check it by computer
```python
from collections import deque
start = ((100, 200, 300, 400), (), ())
seen = {start}; q = deque([start]); out = set()
while q:
    s1, s2, o = q.popleft()
    if len(o) == 4: out.add(o); continue
    nxt = []
    if s1 and len(s2) < 2: nxt.append((s1[:-1], s2 + (s1[-1],), o))
    if s2 and len(s1) < 4: nxt.append((s1 + (s2[-1],), s2[:-1], o))
    if s1: nxt.append((s1[:-1], s2, o + (s1[-1],)))
    for n in nxt:
        if n not in seen: seen.add(n); q.append(n)
for o in [(100,200,400,300), (200,300,400,100), (400,200,100,300), (300,200,400,100)]:
    print(o, o in out)
```

### Sources
- [Lesson: Arrays, stacks, queues and lists](/lessons/arrays-stacks-queues-lists)

## Q49 | msq | Digital logic · number bases | a;b;d | m=2 neg=0 part=CS
Which of these equal 224 written in base 5?
- 64 in base 10
- 100 in base 8
- 50 in base 16
- 121 in base 7

### Method 1: Shortcut, convert everything to base 10
1. $224_5 = 2 \cdot 25 + 2 \cdot 5 + 4 = 64$.
2. $100_8 = 64$, $50_{16} = 80$, $121_7 = 49 + 14 + 1 = 64$. **Answer (a), (b), (d).**

### Check it by computer
```python
print(int("224", 5), int("100", 8), int("50", 16), int("121", 7))
```

### Sources
- [Lesson: Number systems](/lessons/number-systems)

## Q50 | msq | Digital logic · combining minterm lists through gates | c;d | m=2 neg=0 part=CS hint="Circuit described in words"
Four functions of four variables: $f_1 = \sum(0,2,3,5,7,8,11,13)$, $f_2 = \sum(1,3,5,7,11,13,15)$, $f_3 = \sum(0,1,4,11)$, $f_4 = \sum(0,2,6,13)$. In the circuit, $f_1$ and $f_2$ feed an AND gate, $f_3$ and $f_4$ feed an OR gate, and the two gate outputs feed an XOR gate whose output is $Y$. Which are correct?
- $Y = \sum(0,1,2,11,13)$
- $Y = \prod(3,4,5,6,7,8,9,10,12,14,15)$
- $Y = \sum(0,1,2,3,4,5,6,7)$
- $Y = \prod(8,9,10,11,12,13,14,15)$

### Method 1: Shortcut, AND is intersection, OR is union, XOR is symmetric difference
1. $f_1 f_2$: minterms in both lists: $\{3, 5, 7, 11, 13\}$.
2. $f_3 + f_4$: minterms in either: $\{0, 1, 2, 4, 6, 11, 13\}$.
3. XOR keeps minterms in exactly one: $\{0,1,2,3,4,5,6,7\}$ (11 and 13 cancel). So $Y = \sum(0,\dots,7)$: (c).
4. The maxterms are the rest, 8 to 15, so (d) says the same thing. **Answer (c), (d).**
5. (a) treats XOR as AND; (b) lists the maxterms of (a).

### Check it by computer
```python
f1 = {0,2,3,5,7,8,11,13}; f2 = {1,3,5,7,11,13,15}; f3 = {0,1,4,11}; f4 = {0,2,6,13}
Y = (f1 & f2) ^ (f3 | f4)
print(sorted(Y), sorted(set(range(16)) - Y))
```

### Sources
- [Lesson: Boolean algebra and K-maps](/lessons/boolean-algebra-k-maps)
- [Lesson: Combinational circuits](/lessons/combinational-circuits)

## Q51 | msq | Graph theory · parity of spanning-tree weights | d | m=2 neg=0 part=CS
$G$ is a connected undirected graph whose edge weights are positive integers, and every spanning tree of $G$ has even total weight. Which statements hold for every such $G$?
- All edges of $G$ have even weight
- All edges of $G$ are even, or all are odd
- In every cycle of $G$, all edges have even weight
- In every cycle of $G$, the edges are either all even or all odd

### Method 1: Shortcut, swapping one edge of a cycle keeps a spanning tree
1. Take any cycle $C$ and two of its edges $e$ and $f$. There is a spanning tree $T$ containing $e$ but not $f$ (build one from $C$ minus $f$). Then $T - e + f$ is also a spanning tree.
2. Both have even weight, so $w(e) \equiv w(f) \pmod 2$: all edges of a cycle share a parity. (d) holds. **Answer (d).**
3. Counter-examples: a path with two edges of weight 1 has only one spanning tree, of weight 2 (even), so (a) fails. A triangle of odd edges (each spanning tree has 2 odd edges, total even) joined at a vertex to a pendant edge of weight 2 breaks (b) and (c).

### Sources
- [Lesson: MST and shortest paths](/lessons/mst-and-shortest-paths)
- [Lesson: Graph theory](/lessons/graph-theory)

## Q52 | msq | Theory of computation · counting symbols in a CFG's strings | b;c | m=2 neg=0 part=CS
Grammar $G$: $S \to aS \mid aSbS \mid c$. For a string $w$ in $L(G)$, let $n_a, n_b, n_c$ be its numbers of a, b and c. Which statements are true for every such $w$?
- $n_a(w) > n_b(w)$
- $n_a(w) > n_c(w) - 2$
- $n_c(w) = n_b(w) + 1$
- $n_c(w) = 2 n_b(w)$

### Method 1: Shortcut, track what each rule adds
1. Each $S \to aSbS$ adds one a, one b and one extra $S$; each $S \to aS$ adds one a; each $S \to c$ removes one $S$ and adds a c.
2. Starting from one $S$, the number of $S$'s ever created is $1 + n_b$, and each ends as a c: $n_c = n_b + 1$. (c) is true, and (d) fails (for $w = c$, $1 \ne 0$).
3. Each b comes with an a, so $n_a \ge n_b = n_c - 1 > n_c - 2$: (b) is true. **Answer (b), (c).**
4. (a) fails for $w = c$ ($0 > 0$ is false).

### Check it by computer
```python
from collections import deque
words = set(); q = deque(["S"])
while q:
    s = q.popleft()
    if "S" not in s: words.add(s); continue
    if len(s.replace("S", "")) > 7: continue
    i = s.index("S")
    for r in ["aS", "aSbS", "c"]: q.append(s[:i] + r + s[i + 1:])
n = lambda w, ch: w.count(ch)
print(all(n(w, "a") > n(w, "c") - 2 and n(w, "c") == n(w, "b") + 1 for w in words),
      all(n(w, "a") > n(w, "b") for w in words), all(n(w, "c") == 2 * n(w, "b") for w in words))
```

### Sources
- [Lesson: Context-free grammars and PDAs](/lessons/context-free-grammars-pda)

## Q53 | num | Operating systems · disk access time | 29.50..30.50 | m=2 neg=0 part=CS
A disk spins at 6000 RPM, has average seek time 5 ms, 500 sectors per track and 512-byte sectors. A file of 3000 sectors is scattered randomly over the disk. Using the average rotational latency, how long (in seconds, to 2 decimal places) does it take to read the whole file?

### Method 1: Shortcut, every sector pays seek + half a turn + its own transfer
1. One turn takes $60/6000$ s $= 10$ ms, so the average rotational latency is 5 ms.
2. Reading one sector takes $10/500 = 0.02$ ms.
3. Since sectors are scattered, each costs $5 + 5 + 0.02 = 10.02$ ms.
4. Total $3000 \times 10.02$ ms $= 30.06$ s. **Answer 30.06** (the key accepts 29.50 to 30.50).

### Check it by computer
```python
rev_ms = 60_000 / 6000
print(3000 * (5 + rev_ms / 2 + rev_ms / 500) / 1000)
```

### Sources
- [Lesson: File systems](/lessons/file-systems)
- [Lesson: CPU and disk scheduling](/lessons/cpu-and-disk-scheduling)

## Q54 | num | Computer networks · TCP congestion window after a timeout | 4 | m=2 neg=0 part=CS
A TCP connection's congestion window is 12 MSS when a timeout occurs. Every segment sent in the next two round trips is acknowledged. What is the congestion window, in MSS, during the third round trip?

### Method 1: Shortcut, timeout means slow start from 1 with threshold halved
1. On a timeout, the threshold becomes $12/2 = 6$ MSS and the window drops to 1 MSS.
2. Slow start doubles the window each round trip while it is below the threshold: 1 in the first RTT, 2 in the second, 4 in the third. **Answer 4.**
3. The threshold 6 is not reached yet, so no switch to linear growth.

### Sources
- [Lesson: Computer networks](/lessons/computer-networks)
- [RFC 5681: TCP Congestion Control](https://www.rfc-editor.org/rfc/rfc5681)

## Q55 | num | Computer networks · minimum frame size for CSMA/CD | 500 | m=2 neg=0 part=CS
An Ethernet segment transmits at $10^8$ bits/s, is at most 500 m long, and signals travel at $2 \times 10^8$ m/s. What is the minimum frame size, in bits, needed for collision detection?

### Method 1: Shortcut, the frame must last one round trip
1. One-way propagation time $= 500 / (2 \times 10^8) = 2.5\ \mu$s; round trip $5\ \mu$s.
2. The sender must still be sending when news of a collision returns, so the frame needs at least $10^8 \times 5 \times 10^{-6} = 500$ bits. **Answer 500.**

### Check it by computer
```python
print(1e8 * 2 * 500 / 2e8)
```

### Sources
- [Lesson: Data link layer](/lessons/data-link-layer)

## Q56 | num | Databases · counting non-trivial functional dependencies | 50 | m=2 neg=0 part=CS
Call a functional dependency $X \to Y$ useful if $X$ is non-empty, $Y$ is non-empty and $X \cap Y = \emptyset$. How many useful functional dependencies can a relation with 4 attributes have?

### Method 1: Shortcut, give each attribute a label: in X, in Y, or in neither
1. Each of the 4 attributes goes to $X$, to $Y$ or to neither (never both, since they must be disjoint): $3^4 = 81$ ways.
2. Remove the cases with $X$ empty ($2^4 = 16$) and with $Y$ empty (16), and add back the one case where both are empty: $81 - 16 - 16 + 1 = 50$. **Answer 50.**

### Check it by computer
```python
from itertools import product
print(sum(1 for a in product(range(3), repeat=4) if 1 in a and 2 in a))
```

### Sources
- [Lesson: Normal forms](/lessons/normal-forms)

## Q57 | num | Computer organisation · instruction format | 32 | m=2 neg=0 part=CS
A processor has 16 general-purpose registers and a 32-bit instruction made of an opcode field, an addressing-mode field, two register fields and a 16-bit scalar field. It supports 8 addressing modes. What is the largest number of distinct opcodes possible for each addressing mode?

### Method 1: Shortcut, subtract the fixed fields from 32 bits
1. Addressing mode: 8 modes need 3 bits. Each register field: 16 registers need 4 bits, so 8 bits for two. Scalar: 16 bits.
2. Opcode bits $= 32 - 3 - 8 - 16 = 5$, so $2^5 = 32$ opcodes. **Answer 32.**

### Check it by computer
```python
print(2 ** (32 - 3 - 2 * 4 - 16))
```

### Sources
- [Lesson: Instructions and addressing modes](/lessons/instructions-and-addressing-modes)

## Q58 | num | Computer organisation · pipeline speed-up with stalls | 2.9..3.1 | m=2 neg=0 part=CS
A non-pipelined unit at 2 GHz needs on average 6 cycles per instruction of program P. It is redesigned as a 5-stage pipeline, still at 2 GHz, with an ideal rate of 1 instruction per cycle. In P, 20% of instructions stall on average 2 cycles for data hazards, and 20% stall on average 3 cycles for control hazards. What is the speed-up (to one decimal place) over the non-pipelined design?

### Method 1: Shortcut, speed-up is the ratio of CPIs at the same clock
1. Pipelined CPI $= 1 + 0.2 \times 2 + 0.2 \times 3 = 2.0$.
2. Speed-up $= 6 / 2.0 = 3.0$. **Answer 3.0** (the key accepts 2.9 to 3.1).
3. The trap is to say 5 (the number of stages); the old design's CPI is 6, not 5, and the stalls add a full cycle per instruction.

### Check it by computer
```python
print(6 / (1 + 0.2 * 2 + 0.2 * 3))
```

### Sources
- [Lesson: Pipelining and hazards](/lessons/pipelining-hazards)

## Q59 | num | Algorithms · counting minimum spanning trees | 9 | m=2 neg=0 part=CS hint="Graph redrawn below"
A weighted graph has vertices a to g and these edges: a–b 1, a–f 1, c–d 1, d–e 1, a–g 2, b–g 2, f–g 2, c–g 2, d–g 2, e–g 2, b–c 3, e–f 3. How many distinct minimum-weight spanning trees does it have?

```figure The graph of Q59 redrawn: g sits in the middle and has an edge of weight 2 to every other vertex.
<svg viewBox="0 0 560 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Seven vertices. g in the centre joined to a, b, c, d, e, f by edges of weight 2. Edges a-b and a-f weight 1 on the left, c-d and d-e weight 1 on the right, b-c and f-e weight 3 along top and bottom.">
<rect width="560" height="260" fill="#f7f8fe"/>
<g stroke="#64748b" stroke-width="2">
<line x1="80" y1="130" x2="180" y2="50"/><line x1="80" y1="130" x2="180" y2="210"/><line x1="380" y1="50" x2="480" y2="130"/><line x1="380" y1="210" x2="480" y2="130"/>
<line x1="180" y1="50" x2="380" y2="50"/><line x1="180" y1="210" x2="380" y2="210"/>
<line x1="280" y1="130" x2="80" y2="130"/><line x1="280" y1="130" x2="180" y2="50"/><line x1="280" y1="130" x2="180" y2="210"/><line x1="280" y1="130" x2="380" y2="50"/><line x1="280" y1="130" x2="380" y2="210"/><line x1="280" y1="130" x2="480" y2="130"/>
</g>
<g fill="#ffffff" stroke="#1b2160" stroke-width="2">
<circle cx="80" cy="130" r="16"/><circle cx="180" cy="50" r="16"/><circle cx="180" cy="210" r="16"/><circle cx="280" cy="130" r="16"/><circle cx="380" cy="50" r="16"/><circle cx="380" cy="210" r="16"/><circle cx="480" cy="130" r="16"/>
</g>
<g font-size="15" fill="#1b2160" text-anchor="middle">
<text x="80" y="135">a</text><text x="180" y="55">b</text><text x="180" y="215">f</text><text x="280" y="135">g</text><text x="380" y="55">c</text><text x="380" y="215">e</text><text x="480" y="135">d</text>
</g>
<g font-size="14" text-anchor="middle">
<text x="118" y="80" fill="#e8553a">1</text><text x="118" y="192" fill="#e8553a">1</text><text x="442" y="80" fill="#e8553a">1</text><text x="442" y="192" fill="#e8553a">1</text>
<text x="280" y="40" fill="#7c3aed">3</text><text x="280" y="232" fill="#7c3aed">3</text>
<text x="180" y="124" fill="#2a3bd1">2</text><text x="380" y="124" fill="#2a3bd1">2</text><text x="240" y="82" fill="#2a3bd1">2</text><text x="320" y="82" fill="#2a3bd1">2</text><text x="240" y="186" fill="#2a3bd1">2</text><text x="320" y="186" fill="#2a3bd1">2</text>
</g>
</svg>
```

### Method 1: Shortcut, take all weight-1 edges, then join the pieces cheaply
1. Kruskal takes the four weight-1 edges first, with no cycle: they form two pieces, {a, b, f} and {c, d, e}, and g is alone.
2. We need 2 more edges to join three pieces, and weight-2 edges all touch g. Join g to the left piece with one of a–g, b–g, f–g (3 choices) and to the right piece with one of c–g, d–g, e–g (3 choices).
3. Any two edges from the same side would make a cycle, and weight-3 edges cost more. So there are $3 \times 3 = 9$ minimum spanning trees, each of weight $4 + 4 = 8$. **Answer 9.**

### Check it by computer
```python
from itertools import combinations
E = [("a","b",1),("a","f",1),("c","d",1),("d","e",1),("a","g",2),("b","g",2),("f","g",2),
     ("c","g",2),("d","g",2),("e","g",2),("b","c",3),("e","f",3)]
def is_tree(es):
    p = {v: v for v in "abcdefg"}
    def root(x):
        while p[x] != x: x = p[x]
        return x
    for u, v, _ in es:
        ru, rv = root(u), root(v)
        if ru == rv: return False
        p[ru] = rv
    return True
ws = [sum(e[2] for e in c) for c in combinations(E, 6) if is_tree(c)]
print(min(ws), ws.count(min(ws)))
```

### Sources
- [Lesson: MST and shortest paths](/lessons/mst-and-shortest-paths)

## Q60 | num | Graph theory · chromatic number | 2 | m=2 neg=0 part=CS hint="Graph described in words"
A graph has 8 vertices placed like the corners of an octagon: top-left T1, top-right T2, right-upper R1, right-lower R2, bottom-right B2, bottom-left B1, left-lower L2, left-upper L1. Its 16 edges are the octagon's sides (T1–T2, T2–R1, R1–R2, R2–B2, B2–B1, B1–L2, L2–L1, L1–T1), two vertical chords T1–B1 and T2–B2, two horizontal chords L1–R1 and L2–R2, and four long diagonals T1–R2, T2–L2, L1–B2 and R1–B1. What is its chromatic number?

### Method 1: Shortcut, look for a 2-colouring
1. The graph has edges, so it needs at least 2 colours.
2. Colour T1, R1, B2, L2 red and T2, R2, B1, L1 blue. Check: every octagon side joins neighbours of different colours, T1–B1, T2–B2, L1–R1, L2–R2 all join red to blue, and so do T1–R2, T2–L2, L1–B2 and R1–B1.
3. No edge joins two vertices of the same colour, so the graph is bipartite and 2 colours suffice. **Answer 2.**
4. The picture looks crowded with crossing chords, which tempts a guess of 3 or 4; but crossings in a drawing do not matter, only odd cycles do, and this graph has none.

### Check it by computer
```python
from itertools import product
E = [("T1","T2"),("T2","R1"),("R1","R2"),("R2","B2"),("B2","B1"),("B1","L2"),("L2","L1"),("L1","T1"),
     ("T1","B1"),("T2","B2"),("L1","R1"),("L2","R2"),("T1","R2"),("T2","L2"),("L1","B2"),("R1","B1")]
V = sorted({v for e in E for v in e})
for k in range(1, 5):
    if any(all(c[V.index(a)] != c[V.index(b)] for a, b in E) for c in product(range(k), repeat=len(V))):
        print(k); break
```

### Sources
- [Lesson: Graph theory](/lessons/graph-theory)

## Q61 | num | Computer organisation · instruction encoding | 34 | m=2 neg=0 part=CS
A processor has 32-bit instructions and byte-addressable memory. Its ISA has 150 instructions, 75 of R-type and 75 of I-type. R-type fields: OPCODE, UNUSED, DST register, SRC register 1, SRC register 2. I-type fields: OPCODE, DST register, SRC register, immediate value or address. One opcode bit tells R-type from I-type and the rest name the operation. There are 50 registers, and all register fields are the same size. With $X$ the UNUSED width, $Y$ the OPCODE width and $Z$ the immediate width, find $X + 2Y + Z$.

### Method 1: Shortcut, size the register and opcode fields first
1. 50 registers need $\lceil \log_2 50 \rceil = 6$ bits per register field.
2. 75 operations per type need $\lceil \log_2 75 \rceil = 7$ bits, plus 1 type bit: $Y = 8$.
3. R-type: $32 = 8 + X + 3 \times 6$, so $X = 6$. I-type: $32 = 8 + 2 \times 6 + Z$, so $Z = 12$.
4. $X + 2Y + Z = 6 + 16 + 12 = 34$. **Answer 34.**

### Check it by computer
```python
from math import ceil, log2
r = ceil(log2(50)); Y = 1 + ceil(log2(75))
X = 32 - Y - 3 * r; Z = 32 - Y - 2 * r
print(X, Y, Z, X + 2 * Y + Z)
```

### Sources
- [Lesson: Instructions and addressing modes](/lessons/instructions-and-addressing-modes)

## Q62 | num | Theory of computation · counting short strings in a regular language | 15 | m=2 neg=0 part=CS
$L_1$ is given by the regular expression $b^*ab^*(ab^*ab^*)^*$, and $L_2$ is the set of strings over {a, b} of length at most 4. How many strings of $L_2$ are in $L_1$?

### Method 1: Shortcut, $L_1$ is "an odd number of a's"
1. $b^*ab^*$ gives exactly one a; each round of $(ab^*ab^*)$ adds two more. So $L_1$ is the set of strings with an odd number of a's.
2. Count by length $n$: strings with an odd number of a's number $2^{n-1}$ for $n \ge 1$, and none for $n = 0$.
3. Total $1 + 2 + 4 + 8 = 15$. **Answer 15.**

### Check it by computer
```python
import re, itertools
print(sum(1 for n in range(5) for t in itertools.product("ab", repeat=n)
          if re.fullmatch(r"b*ab*(ab*ab*)*", "".join(t))))
```

### Sources
- [Lesson: Finite automata](/lessons/finite-automata)

## Q63 | num | Group theory · elements equal to their own inverse | 4 | m=2 neg=0 part=CS
In the group $\mathbb{Z}_2 \times \mathbb{Z}_3 \times \mathbb{Z}_4$ (each $\mathbb{Z}_n$ is $\{0, \dots, n-1\}$ under addition mod $n$), how many elements are their own inverses?

### Method 1: Shortcut, count solutions of $2g = 0$ in each factor
1. An element is its own inverse when $g + g = 0$, and this holds exactly when it holds in each coordinate.
2. In $\mathbb{Z}_2$: both 0 and 1 (2 choices). In $\mathbb{Z}_3$: only 0 (1 choice). In $\mathbb{Z}_4$: 0 and 2 (2 choices).
3. Total $2 \times 1 \times 2 = 4$. **Answer 4.**

### Check it by computer
```python
print(sum(1 for a in range(2) for b in range(3) for c in range(4)
          if (2 * a) % 2 == 0 and (2 * b) % 3 == 0 and (2 * c) % 4 == 0))
```

### Sources
- [Lesson: Groups and Lagrange's theorem](/lessons/groups-lagrange)

## Q64 | num | Operating systems · two-level page tables | 1028 | m=2 neg=0 part=CS
A 32-bit system uses 4 KB pages and 4-byte page table entries in a two-level page table: one outer page directory (given one page when the process starts) and inner page tables, where an inner-table page is allocated only if it holds at least one valid entry. A process touches 2000 distinct pages, none swapped out. Let $X$ and $Y$ be the least and the greatest number of page-table pages (both levels together) it can need. Find $X + Y$.

### Method 1: Shortcut, one inner page covers 1024 pages
1. A 4 KB page holds $4096 / 4 = 1024$ entries, so one inner table maps 1024 consecutive virtual pages. The outer directory also has 1024 entries.
2. Least: pack the 2000 pages together, needing $\lceil 2000/1024 \rceil = 2$ inner pages, plus the directory: $X = 3$.
3. Most: spread the pages so each lands in a different inner table; but there are only 1024 inner tables, so at most 1024 inner pages, plus the directory: $Y = 1025$.
4. $X + Y = 1028$. **Answer 1028.**
5. The trap is $Y = 2001$: there cannot be more inner tables than directory entries.

### Check it by computer
```python
from math import ceil
per = 4096 // 4
X = 1 + ceil(2000 / per)
Y = 1 + min(2000, per)
print(X, Y, X + Y)
```

### Sources
- [Lesson: Processes and threads](/lessons/processes-and-threads)
- [OSTEP: Paging, smaller tables](https://pages.cs.wisc.edu/~remzi/OSTEP/vm-smalltables.pdf)

## Q65 | num | Compilers · LR(0) item sets | 9 | m=2 neg=0 part=CS
The augmented grammar $S' \to S$, $S \to SS \mid Aa \mid bAc \mid Bc \mid bBa$, $A \to d\#$, $B \to @$ (terminals a, b, c, d, #, @) is to be parsed by an SLR parser. With $I_0 = \text{CLOSURE}(\{S' \to \cdot S\})$, how many items are in GOTO($I_0$, $S$)?

### Method 1: Shortcut, two kernel items, then a full closure on S
1. Items in $I_0$ with the dot before $S$: $S' \to \cdot S$ and $S \to \cdot SS$. Moving over $S$ gives the kernel $S' \to S\cdot$ and $S \to S\cdot S$.
2. The dot now stands before $S$ in $S \to S\cdot S$, so the closure adds all five $S$-items: $S \to \cdot SS$, $\cdot Aa$, $\cdot bAc$, $\cdot Bc$, $\cdot bBa$.
3. $\cdot Aa$ and $\cdot Bc$ put the dot before $A$ and $B$, adding $A \to \cdot d\#$ and $B \to \cdot @$.
4. Total $2 + 5 + 2 = 9$ items. **Answer 9.**

### Check it by computer
```python
G = {"S'": [["S"]], "S": [["S","S"],["A","a"],["b","A","c"],["B","c"],["b","B","a"]],
     "A": [["d","#"]], "B": [["@"]]}
def closure(items):
    items = set(items); changed = True
    while changed:
        changed = False
        for lhs, rhs, dot in list(items):
            if dot < len(rhs) and rhs[dot] in G:
                for r in G[rhs[dot]]:
                    it = (rhs[dot], tuple(r), 0)
                    if it not in items: items.add(it); changed = True
    return items
I0 = closure({("S'", ("S",), 0)})
J = closure({(l, r, d + 1) for l, r, d in I0 if d < len(r) and r[d] == "S"})
print(len(J))
```

### Sources
- [Lesson: Lexing and parsing](/lessons/lexing-and-parsing)
