---
id: gate-2021-cs2
exam: gate
year: 2021
subject: Computer Science and Information Technology
title: GATE 2021, Computer Science and Information Technology (Set 2)
paper: https://gate2026.iitg.ac.in/doc/download/2021/cs_2021.pdf
source: official
status: verified
key: Every answer was checked against the official CS-2 (session 6) answer key of GATE 2021, organised by IIT Bombay and now kept on the GATE downloads page (https://gate2026.iitg.ac.in/doc/download/Answer_keys2021/cs_merged_2021.pdf, listed on https://gate2026.iitg.ac.in/download.html); the official PDF holds both CS sessions, and this page is the second (afternoon session, 6 February 2021).
marking: 65 questions for 100 marks in 3 hours (CS-2, session 6 of GATE 2021). General Aptitude (Q1 to Q10) carries 15 marks and the CS part (Q11 to Q65) 85 marks. A wrong MCQ loses 1/3 of a mark (1-mark questions) or 2/3 (2-mark questions, shown here as 0.66); MSQ and numerical-answer questions have no negative marks and no partial credit.
notes: Questions are restated in our own words; open the official paper (its second half, session 2) for the exact wording and the figures. Options are listed in the paper's order, so (a) here is the paper's (A). Figures are described in words or redrawn. The CS questions are numbered Q11 to Q65 here; the paper numbers them Q1 to Q55 after the aptitude section.
---

## Q1 | mcq | General aptitude · comparatives | a | m=1 neg=0.33 part=GA
Fill the blank: "Gauri said that she can play the keyboard ___ her sister."
- as well as
- as better as
- as nicest as
- as worse as

### Method 1: Shortcut, "as ... as" takes the plain form
1. An equal comparison uses "as + plain adjective or adverb + as": as tall as, as fast as, as well as.
2. "Play ... as well as her sister" means she plays equally well. **Answer (a).**
3. (b) and (d) put a comparative (better, worse) inside "as ... as", and (c) puts a superlative there. Neither form is allowed in an equal comparison.

### Sources
- [Lesson: Verbal ability and grammar](/lessons/verbal-ability-grammar)
- [Cambridge Dictionary: as ... as](https://dictionary.cambridge.org/grammar/british-grammar/as-as)

## Q2 | mcq | General aptitude · paper folding | b | m=1 neg=0.33 part=GA hint="The sheet and the four options are pictures in the paper; they are described here in words."
A transparent square sheet has a dotted vertical fold line down its middle. On the left half, a curve rises from the left edge to meet the fold line near the top, with two short upright ticks standing on it. On the right half, a curve falls from that same point to the lower right corner, with two short horizontal ticks beside it. The sheet is folded along the dotted line (left half onto right half). How does the folded sheet look?
- two curves leaving one point on the fold edge, one rising and one falling, with the upright ticks and the horizontal ticks apart
- a leaf shape made by the two curves, with the upright and horizontal ticks meeting inside it as two small steps
- a leaf shape with two parallel slanting strokes inside it and no ticks
- a leaf shape with two small arrowhead marks inside it

### Method 1: Shortcut, a fold is a mirror, and a transparent sheet shows both layers
1. Folding the left half over the right half reflects every mark of the left half in the fold line. A reflection in a vertical line keeps vertical lines vertical and horizontal lines horizontal.
2. The left curve, reflected, now starts at the fold point and runs down to the right, so together with the right curve it closes a leaf shape. Option (a) slides the left curve across without flipping it, so that curve rises instead of falling.
3. Because the sheet is transparent, all the marks stay visible: the upright ticks (from the left half) and the horizontal ticks (from the right half) now lie inside the leaf and touch, forming two small steps. **Answer (b).**
4. (c) loses the ticks' directions (they cannot become slanted strokes, since a reflection keeps them upright and level), and (d) bends them into arrowheads, which a reflection cannot do.

### Sources
- [Lesson: Spatial reasoning](/lessons/spatial-reasoning)

## Q3 | mcq | General aptitude · geometry of a cube | b | m=1 neg=0.33 part=GA
$\theta$ is the angle between the longest diagonal of a cube and any one of its edges. Find $\cos\theta$.
- $\tfrac12$
- $\tfrac{1}{\sqrt3}$
- $\tfrac{1}{\sqrt2}$
- $\tfrac{\sqrt3}{2}$

### Method 1: Shortcut, put the cube on coordinate axes
1. Take a unit cube with one corner at the origin. The long (space) diagonal runs from $(0,0,0)$ to $(1,1,1)$, and one edge runs along $(1,0,0)$.
2. $\cos\theta = \dfrac{(1,1,1)\cdot(1,0,0)}{\sqrt3 \cdot 1} = \dfrac{1}{\sqrt3}$. **Answer (b).**
3. $\tfrac{1}{\sqrt2}$ in (c) is the angle between a face diagonal and an edge (45°), the usual mix-up. (a) and (d) are the cosines of 60° and 30°, which do not come from a cube's diagonal.

### Method 2: Right triangle
1. The edge (length $a$), a face diagonal ($a\sqrt2$) and the space diagonal ($a\sqrt3$) form a right triangle with the right angle between the edge and the face diagonal, so the edge is adjacent to $\theta$.
2. $\cos\theta = a / (a\sqrt3) = 1/\sqrt3$.

### Check it by computer
```python
import numpy as np
d, e = np.array([1,1,1]), np.array([1,0,0])
print(d @ e / np.linalg.norm(d) / np.linalg.norm(e), 1/np.sqrt(3))
```

### Sources
- [Lesson: Geometry and mensuration](/lessons/geometry-and-mensuration)

## Q4 | mcq | General aptitude · algebra | b | m=1 neg=0.33 part=GA
If $\left(x - \tfrac12\right)^2 - \left(x - \tfrac32\right)^2 = x + 2$, find $x$.
- 2
- 4
- 6
- 8

### Method 1: Shortcut, difference of squares
1. $A^2 - B^2 = (A-B)(A+B)$ with $A = x - \tfrac12$, $B = x - \tfrac32$: $A - B = 1$ and $A + B = 2x - 2$.
2. So the left side is $2x - 2$, and $2x - 2 = x + 2$ gives $x = 4$. **Answer (b).**
3. Check: $3.5^2 - 2.5^2 = 12.25 - 6.25 = 6 = 4 + 2$. The other options fail this check (for $x = 2$: $2 \ne 4$).

### Sources
- [Lesson: Equations, inequalities and functions](/lessons/equations-inequalities-functions)

## Q5 | mcq | General aptitude · analogy | c | m=1 neg=0.33 part=GA
Pen : Write :: Knife : ___ . Pick the word that keeps the same relation.
- Vegetables
- Sharp
- Cut
- Blunt

### Method 1: Shortcut, tool and its job
1. A pen is the tool used to write; the pair is "tool : what it does".
2. A knife is the tool used to cut. **Answer (c).**
3. Vegetables are what a knife cuts (an object, not the action), and sharp and blunt describe the knife's edge.

### Sources
- [Lesson: Verbal ability and grammar](/lessons/verbal-ability-grammar)

## Q6 | mcq | General aptitude · inference from a passage | c | m=2 neg=0.66 part=GA
Facts from the short passage in the paper: listening to music while exercising improves performance and reduces discomfort. Studies on whether music helps students learn gave mixed results: students who need outside stimulation to study did worse with music, while students who need none did better with it. Which inference is correct?
- Music has no effect on learning and a positive effect on physical exercise.
- Music has a clear positive effect on both physical exercise and learning.
- Music has a clear positive effect on physical exercise; it helps learning only in some students.
- Music has a clear positive effect on learning in all students; it helps only some students who exercise.

### Method 1: Shortcut, match each half of the passage
1. Exercise: the passage states a plain benefit, so "clear positive effect on exercise" is right.
2. Learning: it helped one group and hurt the other, so it helps only some students. That is (c). **Answer (c).**
3. (a) says no effect on learning, but there were effects (in opposite directions). (b) and (d) say learning improves for everyone, which the mixed results contradict, and (d) also wrongly limits the exercise benefit.

### Sources
- [Lesson: Reading comprehension](/lessons/reading-comprehension)

## Q7 | mcq | General aptitude · jigsaw fitting | a | m=2 neg=0.66 part=GA hint="The pieces are pictures in the paper; open it to see them. Here they are described in words." note="The shapes are too detailed to restate exactly; this answer is the official key, and the paper's pictures show the fit."
A jigsaw puzzle has 2 pieces. The given piece has one long straight edge; its opposite side is a jagged edge of rectangular prongs of different lengths and widths (one prong sticks out much further than the others). Each option shows a candidate second piece with a flat base and a skyline of rectangular towers and slots on top; the four options differ only in the depth of some slots and the height of some towers. The piece may be moved, rotated or flipped. Which option completes a rectangle with the given piece?
- option (a)
- option (b)
- option (c)
- option (d)

### Method 1: Shortcut, match the longest prong first
1. For the two pieces to form a rectangle, every prong of the given piece must fill a slot of exactly the same depth and width, and every tower must fill a gap between prongs.
2. Turn the given piece so its straight edge is at the top; its prongs then point down. The longest prong needs the deepest slot, at the matching position, and the short prongs need shallow slots.
3. Comparing slot by slot, only option (a) has its deepest slot and each step in the places the given piece needs. **Answer (a).**
4. Each of (b), (c) and (d) differs from the needed pattern in at least one slot depth or step position, which would leave a gap or an overlap.

### Sources
- [Lesson: Spatial reasoning](/lessons/spatial-reasoning)

## Q8 | mcq | General aptitude · ratios | c | m=2 neg=0.66 part=GA
Three classes have students in the ratio $3 : 13 : 6$. After 18 students join each class, the ratio becomes $15 : 35 : 21$. How many students were there in all three classes at the start?
- 22
- 66
- 88
- 110

### Method 1: Shortcut, write the classes as multiples of one number
1. Let the classes hold $3k$, $13k$ and $6k$ students. Then $(3k+18) : (13k+18) = 15 : 35 = 3 : 7$.
2. $7(3k + 18) = 3(13k + 18)$ gives $21k + 126 = 39k + 54$, so $18k = 72$ and $k = 4$.
3. The total at the start is $22k = 88$. **Answer (c).**
4. Check the third class: $(12+18) : (52+18) : (24+18) = 30 : 70 : 42 = 15 : 35 : 21$. 22 in (a) is the sum of the ratio parts, not of the students.

### Check it by computer
```python
for k in range(1, 20):
    a, b, c = 3*k+18, 13*k+18, 6*k+18
    if a*35 == b*15 and a*21 == c*15:
        print(k, 22*k)
```

### Sources
- [Lesson: Ratios, mixtures and averages](/lessons/ratios-mixtures-averages)

## Q9 | mcq | General aptitude · data interpretation | a | m=2 neg=0.66 part=GA
A bar chart gives units sold and net profit (in rupees) for three years: Year 1, 100 units and profit 240; Year 2, 200 units and profit 296; Year 3, 300 units and profit 210. The cost per unit in Year 3 was Rs 1, half the cost per unit in Year 2 and one third of the cost per unit in Year 1. Taxes on the selling price were 10%, 13% and 15% in the three years. Net profit = selling price − (cost + tax) for that year. Find the ratio of the selling price in Year 2 to that in Year 3.
- 4 : 3
- 1 : 1
- 3 : 4
- 1 : 2

### Method 1: Shortcut, selling price × (1 − tax rate) = profit + cost
1. Costs: Year 2 is Rs 2 per unit, so $200 \times 2 = 400$; Year 3 is Rs 1 per unit, so $300 \times 1 = 300$.
2. If $S$ is the year's total selling price, profit $= S - \text{cost} - tS$, so $S(1 - t) = \text{profit} + \text{cost}$.
3. Year 2: $0.87\,S_2 = 296 + 400 = 696$, so $S_2 = 800$. Year 3: $0.85\,S_3 = 210 + 300 = 510$, so $S_3 = 600$.
4. $S_2 : S_3 = 800 : 600 = 4 : 3$. **Answer (a).**
5. Comparing profits alone (296 : 210) or forgetting the tax gives none of the options exactly; (c) is the ratio upside down.

### Check it by computer
```python
S2 = (296 + 200*2) / (1 - 0.13)
S3 = (210 + 300*1) / (1 - 0.15)
print(S2, S3, S2 / S3)
```

### Sources
- [Lesson: Data interpretation](/lessons/data-interpretation)

## Q10 | mcq | General aptitude · ordering by height | c | m=2 neg=0.66 part=GA
Six students P, Q, R, S, T, U all have different heights. S is taller than R. Q is the shortest. U is taller than exactly one student. T is taller than S but is not the tallest. The number of students taller than R equals the number of students shorter than whom?
- T
- R
- S
- P

### Method 1: Shortcut, build the line from the bottom
1. Q is shortest and U is taller than only one student, so U is second from the bottom.
2. T > S > R, and T is not the tallest; the only student left for the top is P. The order, tallest first, is P, T, S, R, U, Q.
3. Taller than R: P, T, S, that is 3. Shorter than S: R, U, Q, also 3. **Answer (c).**
4. Shorter than T is 4, shorter than R is 2 and shorter than P is 5, so (a), (b) and (d) fail.

### Check it by computer
```python
from itertools import permutations
for order in permutations("PQRSTU"):          # tallest first
    pos = {c: i for i, c in enumerate(order)}
    if (pos['S'] < pos['R'] and order[-1] == 'Q' and pos['U'] == 4
            and pos['T'] < pos['S'] and pos['T'] != 0):
        taller_R = pos['R']
        print(order, [c for c in order if 5 - pos[c] == taller_R])
```

### Sources
- [Lesson: Arrangements and puzzles](/lessons/arrangements-and-puzzles)

## Q11 | mcq | Algorithms · minimum spanning trees | c | m=1 neg=0.33 part=CS
$G$ is a connected, undirected, weighted graph. $S_1$: some minimum-weight edge of $G$ lies in every minimum spanning tree (MST) of $G$. $S_2$: if all edge weights of $G$ are distinct, $G$ has exactly one MST. Which is correct?
- Both $S_1$ and $S_2$ are true
- $S_1$ is true and $S_2$ is false
- $S_1$ is false and $S_2$ is true
- Both $S_1$ and $S_2$ are false

### Method 1: Shortcut, test $S_1$ on a triangle of equal weights
1. Take a triangle whose three edges all have weight 1. Every edge is a minimum-weight edge, and any two edges form an MST.
2. Each edge is left out of one of these MSTs, so no minimum-weight edge is in every MST: $S_1$ is false.
3. $S_2$ is the standard uniqueness result: with distinct weights, the cut property forces the lightest edge across every cut into the tree, so only one MST exists. **Answer (c).**
4. $S_1$ would be true with distinct weights (the single lightest edge is in the unique MST), which is why (a) tempts; but the statement must hold for every graph, ties included.

### Sources
- [Lesson: Minimum spanning trees and shortest paths](/lessons/mst-and-shortest-paths)
- [Wikipedia: Minimum spanning tree, uniqueness](https://en.wikipedia.org/wiki/Minimum_spanning_tree#Uniqueness)

## Q12 | mcq | Data structures · heaps | c | m=1 neg=0.33 part=CS
$H$ is a binary min-heap of $n$ elements stored in an array. What is the worst-case time of an optimal algorithm that finds the maximum element of $H$?
- $\Theta(1)$
- $\Theta(\log n)$
- $\Theta(n)$
- $\Theta(n \log n)$

### Method 1: Shortcut, the maximum is a leaf, and there are about $n/2$ leaves
1. In a min-heap every parent is at most its children, so the maximum has no larger child: it must be a leaf.
2. The leaves are positions $\lfloor n/2 \rfloor + 1$ to $n$, about $n/2$ elements, with no order among them. Any of them could be the maximum, so each must be looked at.
3. Scanning them takes $\Theta(n)$, and no algorithm can do better. **Answer (c).**
4. $\Theta(1)$ is the time for the minimum (the root), and $\Theta(\log n)$ would need an order among the leaves that a heap does not keep.

### Sources
- [Lesson: Trees, BSTs and heaps](/lessons/trees-bst-heaps)
- [MIT OCW 6.006: Heaps](https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/)

## Q13 | mcq | Compiler design · phases of a compiler | c | m=1 neg=0.33 part=CS
An ANSI C program is `int main() { Integer x; return 0; }`. Which phase of a seven-phase C compiler reports the error?
- Lexical analyser
- Syntax analyser
- Semantic analyser
- Machine-dependent optimiser

### Method 1: Shortcut, ask what is actually wrong
1. `Integer` is a valid identifier, so the lexer simply makes the tokens identifier, identifier, semicolon: no lexical error.
2. A C grammar must accept "type-name identifier ;" where the type name may be a typedef name, which is an identifier. So the parser can build a declaration: no syntax error.
3. The fault is that `Integer` has never been declared as a type. Checking that names are declared and used correctly is the semantic analyser's job. **Answer (c).**
4. The optimiser works on code that has already passed analysis, so it never sees this program.

### Sources
- [Lesson: Lexing and parsing](/lessons/lexing-and-parsing)
- [Wikipedia: Semantic analysis (compilers)](https://en.wikipedia.org/wiki/Semantic_analysis_(compilers))

## Q14 | mcq | Digital logic · IEEE 754 single precision | c | m=1 neg=0.33 part=CS
A single-precision IEEE 754 number has a sign bit, an 8-bit exponent field and a 23-bit mantissa (fraction) field. Which pattern gives the smallest normalised positive number?
- exponent 00000000, mantissa all zeros
- exponent 00000000, mantissa all zeros except a final 1
- exponent 00000001, mantissa all zeros
- exponent 00000001, mantissa all zeros except a final 1

### Method 1: Shortcut, exponent 0 is reserved
1. An exponent field of all zeros is reserved for zero (mantissa 0) and for denormalised numbers (mantissa not 0), so (a) and (b) are not normalised.
2. The smallest normalised exponent field is 00000001, meaning $2^{1-127} = 2^{-126}$, and the value is $1.\text{mantissa} \times 2^{-126}$.
3. The smallest mantissa, all zeros, gives $1.0 \times 2^{-126}$. **Answer (c).**
4. (d) is the next normalised number after it, slightly larger. (b) is the smallest positive denormal, the usual trap.

### Check it by computer
```python
import struct
v = struct.unpack('>f', bytes.fromhex('00800000'))[0]   # sign 0, exponent 00000001, mantissa 0
print(v, v == 2.0**-126)
```

### Sources
- [Lesson: Number representation](/lessons/number-representation)
- [Wikipedia: Single-precision floating-point format](https://en.wikipedia.org/wiki/Single-precision_floating-point_format)

## Q15 | mcq | Digital logic · multiplexers | a | m=1 neg=0.33 part=CS
Which circuit implements $f(x, y, z) = m_0 + m_1 + m_3 + m_4 + m_5 + m_6$ (with $x$ the most significant variable)? Each option is a 4-to-1 multiplexer with select lines $s_1 = y$ and $s_0 = z$; the data inputs $I_0, I_1, I_2, I_3$ are:
- $1, 1, x, x'$
- $x, 1, x', 1$
- $1, 1, x', x$
- $x', 1, x, 1$

### Method 1: Shortcut, split the minterms by $yz$
1. With $y, z$ choosing the input, input $I_k$ must equal $f$ as a function of $x$ when $yz = k$.
2. $yz = 00$: minterms 0 ($x = 0$) and 4 ($x = 1$) are both in $f$, so $I_0 = 1$. $yz = 01$: minterms 1 and 5 are both in, so $I_1 = 1$.
3. $yz = 10$: minterm 2 ($x = 0$) is out and 6 ($x = 1$) is in, so $I_2 = x$. $yz = 11$: minterm 3 ($x = 0$) is in and 7 is out, so $I_3 = x'$.
4. Inputs $1, 1, x, x'$. **Answer (a).**
5. (c) swaps $x$ and $x'$ on the last two inputs, which gives minterms 2 and 7 instead of 3 and 6.

### Check it by computer
```python
f = {0, 1, 3, 4, 5, 6}
for yz in range(4):
    col = [(x << 2 | yz) in f for x in (0, 1)]
    print(yz, {(1,1): '1', (0,0): '0', (0,1): 'x', (1,0): "x'"}[tuple(map(int, col))])
```

### Sources
- [Lesson: Combinational circuits](/lessons/combinational-circuits)

## Q16 | mcq | Databases · foreign keys | d | m=1 neg=0.33 part=CS
Two statements about the relational model. $S1$: a relation scheme can have at most one foreign key. $S2$: a foreign key in a relation scheme $R$ cannot refer to tuples of $R$ itself. Which is correct?
- Both $S1$ and $S2$ are true
- $S1$ is true and $S2$ is false
- $S1$ is false and $S2$ is true
- Both $S1$ and $S2$ are false

### Method 1: Shortcut, one example breaks each
1. $S1$: an Enrolment(student_id, course_id) table has two foreign keys, one to Student and one to Course. So $S1$ is false.
2. $S2$: Employee(emp_id, name, manager_id), where manager_id refers to emp_id of the same table, is a self-referencing foreign key. So $S2$ is false. **Answer (d).**

### Sources
- [Lesson: ER model](/lessons/er-model)
- [Wikipedia: Foreign key](https://en.wikipedia.org/wiki/Foreign_key)

## Q17 | mcq | Computer networks · TCP three-way handshake | c | m=1 neg=0.33 part=CS
P opens a TCP connection to Q with a segment carrying SYN = 1, SEQ = X, ACK = 0, where X and Y are the random 32-bit initial sequence numbers of P and Q. Q accepts. Which header values does Q send back?
- SYN = 1, SEQ = X+1, ACK bit = 0, ACK number = Y, FIN = 0
- SYN = 0, SEQ = X+1, ACK bit = 0, ACK number = Y, FIN = 1
- SYN = 1, SEQ = Y, ACK bit = 1, ACK number = X+1, FIN = 0
- SYN = 1, SEQ = Y, ACK bit = 1, ACK number = X, FIN = 0

### Method 1: Shortcut, the reply is a SYN-ACK
1. Q sends its own SYN, so SYN = 1 and SEQ = Y, Q's own initial number.
2. It also acknowledges P's SYN, which uses up one sequence number, so ACK bit = 1 and ACK number = X+1. FIN stays 0. **Answer (c).**
3. (a) and (b) use P's number as Q's sequence number and leave the ACK bit off; (b) even closes the connection with FIN. (d) acknowledges X instead of X+1, forgetting that a SYN counts as one byte.

### Sources
- [Lesson: Computer networks](/lessons/computer-networks)
- [RFC 9293: Transmission Control Protocol](https://www.rfc-editor.org/rfc/rfc9293)

## Q18 | mcq | Algorithms · binary search | b | m=1 neg=0.33 part=CS
In the worst case, how many arithmetic operations does recursive binary search perform on a sorted array of size $n$?
- $\Theta(\sqrt n)$
- $\Theta(\log_2 n)$
- $\Theta(n^2)$
- $\Theta(n)$

### Method 1: Shortcut, constant work per halving
1. Each call computes a middle index and compares: a fixed number of arithmetic operations.
2. Each call halves the range, so there are at most about $\log_2 n + 1$ calls: $T(n) = T(n/2) + c$.
3. Total: $\Theta(\log_2 n)$. **Answer (b).**
4. $\Theta(n)$ is linear search; $\Theta(\sqrt n)$ is jump search; $\Theta(n^2)$ has no basis here.

### Sources
- [Lesson: Searching and sorting](/lessons/searching-and-sorting)

## Q19 | mcq | Theory of computation · minimal DFAs | c | m=1 neg=0.33 part=CS
$L \subseteq \{0,1\}^*$ is any regular language whose minimal DFA has $k$ states. Which language must also have a minimal DFA with exactly $k$ states?
- $L - \{01\}$
- $L \cup \{01\}$
- $\{0,1\}^* - L$
- $L \cdot L$

### Method 1: Shortcut, complement only flips final states
1. Take the minimal DFA of $L$ and swap final and non-final states. It accepts $\{0,1\}^* - L$, and it is still minimal: two states are distinguishable for $L$ exactly when they are for its complement. So it has exactly $k$ states. **Answer (c).**
2. Adding or removing the one string 01 can change the number of states. For example, $L = \emptyset$ has a 1-state minimal DFA, but $\{01\}$ needs 4 states (start, saw 0, saw 01, dead).
3. $L \cdot L$ can also change size: for $L = \{0\}$ (3 states: start, accept, dead), $L\cdot L = \{00\}$ needs 4.

### Sources
- [Lesson: Finite automata](/lessons/finite-automata)
- [Wikipedia: DFA minimisation](https://en.wikipedia.org/wiki/DFA_minimization)

## Q20 | mcq | Programming in C · 2D arrays and pointers | c | m=1 neg=0.33 part=CS
An ANSI C program fills `int arr[4][5]` with `arr[i][j] = 10*i + j` and prints `*(arr[1] + 9)`. What is printed?
- 14
- 20
- 24
- 30

### Method 1: Shortcut, count in row-major order
1. `arr[1]` points to the first element of row 1, which is element number 5 counting from 0 in the flat row-major layout.
2. Adding 9 moves to flat element $5 + 9 = 14$, which is row $14 \div 5 = 2$, column $14 \bmod 5 = 4$.
3. `arr[2][4]` $= 10 \cdot 2 + 4 = 24$. **Answer (c).**
4. 14 in (a) is the flat index itself, or "row 1, column 4" if you forget that column 9 runs past the end of the row.

### Check it by computer
```python
arr = [[10*i + j for j in range(5)] for i in range(4)]
flat = [x for row in arr for x in row]
print(flat[1*5 + 9])
```

### Sources
- [Lesson: C programming and recursion](/lessons/c-programming-and-recursion)

## Q21 | msq | Discrete mathematics · counting functions | b;c | m=1 neg=0 part=CS
For $n \ge 2$, $S_1$ is the set of all $n \times n$ matrices with entries from $\{a, b, c\}$, and $S_2$ is the set of all functions from $\{0, 1, \dots, n^2 - 1\}$ to $\{0, 1, 2\}$. Which statements are correct?
- There is no bijection from $S_1$ to $S_2$.
- There is a surjection from $S_1$ to $S_2$.
- There is a bijection from $S_1$ to $S_2$.
- There is no injection from $S_1$ to $S_2$.

### Method 1: Shortcut, both sets have $3^{n^2}$ elements
1. A matrix has $n^2$ cells, each with 3 choices: $|S_1| = 3^{n^2}$.
2. A function on $n^2$ inputs picks one of 3 outputs for each: $|S_2| = 3^{n^2}$.
3. Equal finite sizes give a bijection (read the cells in row order and map $a, b, c$ to $0, 1, 2$). A bijection is also a surjection and an injection. So (b) and (c) are true and (a) and (d) are false. **Answer (b), (c).**

### Sources
- [Lesson: Sets, relations and lattices](/lessons/sets-relations-lattices)

## Q22 | msq | Theory of computation · closure properties | b;c;d | m=1 neg=0 part=CS
$L_1$ is regular and $L_2$ is context-free. Which of these languages must be context-free?
- $L_1 \cap \overline{L_2}$
- $\overline{\overline{L_1} \cup \overline{L_2}}$
- $L_1 \cup (L_2 \cup \overline{L_2})$
- $(L_1 \cap L_2) \cup (\overline{L_1} \cap L_2)$

### Method 1: Shortcut, simplify each set first
1. (b): by De Morgan it is $L_1 \cap L_2$. A CFL intersected with a regular language is context-free. True.
2. (c): $L_2 \cup \overline{L_2} = \Sigma^*$, so the whole thing is $\Sigma^*$, which is regular and so context-free. True.
3. (d): $L_2 \cap (L_1 \cup \overline{L_1}) = L_2 \cap \Sigma^* = L_2$. True. **Answer (b), (c), (d).**
4. (a): the complement of a CFL need not be context-free. Take $L_1 = \Sigma^*$ and $L_2$ the complement of $\{a^n b^n c^n\}$, which is context-free; then (a) is $\{a^n b^n c^n\}$, which is not.

### Sources
- [Lesson: Pumping lemma and closure](/lessons/pumping-lemma-and-closure)
- [Wikipedia: Context-free language, closure properties](https://en.wikipedia.org/wiki/Context-free_language#Closure_properties)

## Q23 | msq | Compiler design · intermediate representations | d | m=1 neg=0 part=CS
In compilers, which of these is NOT an intermediate representation of the source program?
- Three-address code
- Abstract syntax tree (AST)
- Control flow graph (CFG)
- Symbol table

### Method 1: Shortcut, does it hold the program's computation?
1. An intermediate representation encodes what the program does, so later phases can work on it. Three-address code (linear), the AST (tree) and the CFG (graph of basic blocks) all do.
2. A symbol table only records facts about names (type, scope, address). You cannot rebuild the program from it, so it is a support structure, not an IR. **Answer (d).**

### Sources
- [Lesson: Intermediate code generation](/lessons/intermediate-code-generation)

## Q24 | msq | Operating systems · CPU scheduling | a;c;d | m=1 neg=0 part=CS
Which statements about CPU scheduling are correct?
- Turnaround time includes waiting time.
- The goal is only to maximise CPU utilisation and minimise throughput.
- Round robin can be used even when the CPU time each process needs is not known in advance.
- Preemptive scheduling needs hardware support.

### Method 1: Shortcut, check each against the definitions
1. Turnaround time = completion time − arrival time, which covers waiting in the ready queue plus running (and I/O). True.
2. Schedulers try to maximise throughput (jobs done per unit time), not minimise it, and they care about waiting and response times too. False.
3. Round robin just gives each process a fixed time slice in turn; it needs no burst-time estimate (unlike SJF). True.
4. To take the CPU away from a running process the OS needs a timer interrupt, which is hardware. True. **Answer (a), (c), (d).**

### Sources
- [Lesson: CPU and disk scheduling](/lessons/cpu-and-disk-scheduling)

## Q25 | msq | Discrete mathematics · propositional logic | b;d | m=1 neg=0 part=CS
$S$ is $\big((P \wedge Q) \to R\big) \to \big((P \wedge Q) \to (Q \to R)\big)$. Which statements are correct?
- $S$ is neither a tautology nor a contradiction.
- $S$ is a tautology.
- $S$ is a contradiction.
- The antecedent of $S$ is logically equivalent to the consequent of $S$.

### Method 1: Shortcut, rewrite both sides with $\neg$ and $\vee$
1. Antecedent: $(P \wedge Q) \to R \equiv \neg P \vee \neg Q \vee R$.
2. Consequent: $(P \wedge Q) \to (Q \to R) \equiv \neg P \vee \neg Q \vee (\neg Q \vee R) \equiv \neg P \vee \neg Q \vee R$.
3. The two sides are the same formula, so (d) holds, and $A \to A$ is always true, so $S$ is a tautology. **Answer (b), (d).**
4. A tautology is never false, so (a) and (c) are wrong.

### Check it by computer
```python
from itertools import product
imp = lambda a, b: (not a) or b
ant = [imp(p and q, r) for p, q, r in product([0,1], repeat=3)]
con = [imp(p and q, imp(q, r)) for p, q, r in product([0,1], repeat=3)]
print(all(imp(a, c) for a, c in zip(ant, con)), ant == con)
```

### Sources
- [Lesson: Propositional and first-order logic](/lessons/propositional-and-first-order-logic)

## Q26 | num | Data structures · BFS and DFS | 1 | m=1 neg=0 part=CS
A complete binary tree has 7 nodes. $A$ is the set of the first 3 nodes visited by breadth-first search from the root, and $B$ the set of the first 3 visited by depth-first search from the root. Find $|A - B|$.

### Method 1: Shortcut, write both visit orders
1. Name the root 1, its children 2 and 3, and the grandchildren 4, 5 (under 2) and 6, 7 (under 3).
2. BFS goes level by level: $A = \{1, 2, 3\}$. DFS goes down first: $B = \{1, 2, 4\}$ (or $\{1, 3, 6\}$ if it takes the right child first).
3. Either way $A - B$ has exactly one node (3, or 2). **Answer 1.**

### Sources
- [Lesson: Graph traversals](/lessons/graph-traversals)

## Q27 | num | Theory of computation · counting accepted strings | 256 | m=1 neg=0 part=CS
A DFA has a start state $q_0$. From $q_0$, input 0 goes to $A$ and 1 goes to $B$. From $A$ and from $B$ alike, 0 goes to $C$ and 1 goes to $D$. From $C$ and from $D$, both 0 and 1 go to the only accepting state $F$, which loops to itself on 0 and 1. How many strings of length 8 does it accept?

### Method 1: Shortcut, every path of length 3 ends in $F$
1. Whatever the bits, the machine moves $q_0 \to \{A, B\} \to \{C, D\} \to F$ in exactly three steps, and then stays in $F$.
2. So every string of length 3 or more is accepted, and every string of length 8 is accepted: $2^8 = 256$. **Answer 256.**
3. The crossing arrows in the picture make the machine look selective, but they only decide which of two equivalent states it passes through.

### Check it by computer
```python
from itertools import product
d = {('q0','0'):'A', ('q0','1'):'B', ('A','0'):'C', ('A','1'):'D', ('B','0'):'C', ('B','1'):'D',
     ('C','0'):'F', ('C','1'):'F', ('D','0'):'F', ('D','1'):'F', ('F','0'):'F', ('F','1'):'F'}
def run(s):
    q = 'q0'
    for c in s: q = d[(q, c)]
    return q == 'F'
print(sum(run(s) for s in product('01', repeat=8)))
```

### Sources
- [Lesson: Finite automata](/lessons/finite-automata)

## Q28 | num | Digital logic · binary fractions | 3 | m=1 neg=0 part=CS
$x$ and $y$ are decimal digits with $(0.1101)_2 = (0.8xy5)_{10}$. Find $x + y$.

### Method 1: Shortcut, add the place values
1. $(0.1101)_2 = \tfrac12 + \tfrac14 + \tfrac1{16} = 0.5 + 0.25 + 0.0625 = 0.8125$.
2. So $0.8xy5 = 0.8125$: $x = 1$, $y = 2$, and $x + y = 3$. **Answer 3.**

### Method 2: As a fraction
1. $(1101)_2 = 13$, so the number is $13/16 = 0.8125$.

### Check it by computer
```python
v = int('1101', 2) / 16
print(v)
```

### Sources
- [Lesson: Number systems](/lessons/number-systems)

## Q29 | num | Computer organisation · set-associative cache | 2 | m=1 neg=0 part=CS
A set-associative cache holds 2 KB with 64-byte blocks. Memory is byte-addressable with 32-bit addresses, and the tag field is 22 bits wide. What is the associativity?

### Method 1: Shortcut, split the address
1. Block offset: $64 = 2^6$, so 6 bits. Set index: $32 - 22 - 6 = 4$ bits, so $2^4 = 16$ sets.
2. The cache has $2048 / 64 = 32$ blocks, so each set holds $32 / 16 = 2$ blocks. **Answer 2.**

### Check it by computer
```python
from math import log2
blocks = 2048 // 64
sets = 2 ** (32 - 22 - int(log2(64)))
print(blocks // sets)
```

### Sources
- [Lesson: Cache memory](/lessons/cache-memory)

## Q30 | num | Computer organisation · DMA cycle stealing | 80000 | m=1 neg=0 part=CS
A DMA module moves one 8-bit character from a device to memory in one CPU cycle, stealing cycles at regular intervals. The processor runs at 2 MHz, and 0.5% of its cycles go to DMA. What is the device's data rate in bits per second?

### Method 1: Shortcut, stolen cycles per second times bits per cycle
1. Cycles per second: $2 \times 10^6$. DMA uses 0.5% of them: $0.005 \times 2 \times 10^6 = 10^4$ cycles per second.
2. Each stolen cycle moves 8 bits: $10^4 \times 8 = 80\,000$ bits per second. **Answer 80000.**
3. Forgetting the factor 8 gives 10 000, which is the rate in bytes per second.

### Check it by computer
```python
print(2e6 * 0.005 * 8)
```

### Sources
- [Lesson: I/O, interrupts and DMA](/lessons/io-interrupts-dma)

## Q31 | num | Databases · index file size | 698 | m=1 neg=0 part=CS
A data file of 1,50,000 student records sits on a disk with 4096-byte blocks, sorted on the primary key RollNo. A record pointer takes 7 bytes. Each record has a candidate key ANum of 12 bytes. An index file is built whose entries hold an ANum value and a pointer to the matching record (one entry per record), stored on the same disk. Records of either file are never split across blocks. How many blocks does the index file take?

### Method 1: Shortcut, a dense index has one entry per record
1. The file is sorted on RollNo, not ANum, so an index on ANum must be dense: 1,50,000 entries.
2. Each entry is $12 + 7 = 19$ bytes, so a block holds $\lfloor 4096 / 19 \rfloor = 215$ entries.
3. Blocks needed: $\lceil 150000 / 215 \rceil = \lceil 697.67 \rceil = 698$. **Answer 698.**
4. Dividing bytes, $150000 \times 19 / 4096 \approx 695.8$, ignores the rule that entries are not split, and gives a wrong 696.

### Check it by computer
```python
import math
per_block = 4096 // (12 + 7)
print(per_block, math.ceil(150000 / per_block))
```

### Sources
- [Lesson: Indexing and B+ trees](/lessons/indexing-b-plus-trees)

## Q32 | num | Probability · binomial distribution | 15.00..16.00 | m=1 neg=0 part=CS hint="Round off to two decimal places." note="The official key accepts any value from 15.00 to 16.00; the exact value rounds to 15.49."
A biased coin shows heads with probability 0.4. It is tossed 1000 times and $X$ counts the heads. Find the standard deviation of $X$.

### Method 1: Shortcut, binomial variance $np(1-p)$
1. $X \sim \text{Binomial}(1000, 0.4)$, so $\operatorname{Var}(X) = 1000 \times 0.4 \times 0.6 = 240$.
2. $\sigma = \sqrt{240} \approx 15.49$. **Answer 15.49 (the key accepts 15.00 to 16.00).**
3. Reporting the variance 240, or $\sqrt{400} = 20$ from $np$ alone, are the usual slips.

### Check it by computer
```python
import math
print(round(math.sqrt(1000 * 0.4 * 0.6), 2))
```

### Sources
- [Lesson: Random variables and distributions](/lessons/random-variables-and-distributions)

## Q33 | num | Programming in C · recursion | 15 | m=1 neg=0 part=CS
A C function: `SomeFunction(x, y)` returns 1 if $x = 1$ or $y = 1$; returns $x$ if $x = y$; returns `SomeFunction(x - y, y)` if $x > y$; and returns `SomeFunction(x, y - x)` if $y > x$. What does `SomeFunction(15, 255)` return?

### Method 1: Shortcut, it is Euclid's subtraction algorithm
1. Replacing the larger number by the difference keeps the gcd the same, and the process stops when the two are equal (or one is 1, where the gcd is 1 anyway).
2. So the function returns $\gcd(15, 255)$. Since $255 = 17 \times 15$, the gcd is 15. **Answer 15.**
3. Trace: $(15, 255) \to (15, 240) \to \dots \to (15, 15)$, after 16 subtractions, returns 15.

### Check it by computer
```python
def f(x, y):
    if x == 1 or y == 1: return 1
    if x == y: return x
    return f(x - y, y) if x > y else f(x, y - x)
print(f(15, 255))
```

### Sources
- [Lesson: C programming and recursion](/lessons/c-programming-and-recursion)
- [Lesson: Number theory and congruences](/lessons/number-theory-congruences)

## Q34 | num | Linear algebra · rank and nullity | 4 | m=1 neg=0 part=CS
$P$ is a $4 \times 5$ matrix, and every solution of $Px = 0$ is a scalar multiple of $(2, 5, 4, 3, 1)^T$. Find the rank of $P$.

### Method 1: Shortcut, rank–nullity
1. The null space is spanned by one non-zero vector, so its dimension (the nullity) is 1.
2. Rank + nullity = number of columns = 5, so rank $= 4$. **Answer 4.**
3. Rank 4 is also the most a $4 \times 5$ matrix can have, so there is no clash with the number of rows.

### Check it by computer
```python
import numpy as np
v = np.array([2,5,4,3,1.])
# build a 4x5 matrix whose rows span the orthogonal complement of v
q, _ = np.linalg.qr(np.column_stack([v, np.eye(5)[:, :4]]))
P = q[:, 1:5].T
print(np.linalg.matrix_rank(P), np.allclose(P @ v, 0))
```

### Sources
- [Lesson: Vector spaces, basis and rank](/lessons/vector-spaces-basis-rank)

## Q35 | num | Calculus · mean value theorem | 19 | m=1 neg=0 part=CS
$f : \mathbb{R} \to \mathbb{R}$ is continuous on $[-3, 3]$, differentiable on $(-3, 3)$, and $f'(x) \le 2$ for every $x$ there. If $f(-3) = 7$, what is the largest possible value of $f(3)$?

### Method 1: Shortcut, mean value theorem
1. By the MVT, $f(3) - f(-3) = 6 f'(c)$ for some $c$ in $(-3, 3)$.
2. Since $f'(c) \le 2$, $f(3) \le 7 + 6 \times 2 = 19$.
3. $f(x) = 2x + 13$ meets every condition and gives $f(3) = 19$, so the bound is reached. **Answer 19.**
4. Using the interval length 3 instead of 6 gives 13, a common slip.

### Sources
- [Lesson: Mean value theorem and Taylor](/lessons/mean-value-theorem-and-taylor)

## Q36 | mcq | Algorithms · Huffman coding | b | m=2 neg=0.66 part=CS
The string abbccddeee is to be encoded with a binary prefix code (no letter's code is a prefix of another's). Also, of two letters with the same frequency, the one earlier in the alphabet must get a code no longer than the other's. What is the shortest possible length of the encoded string?
- 21
- 23
- 25
- 30

### Method 1: Shortcut, Huffman gives the minimum, then fix ties
1. Frequencies: a 1, b 2, c 2, d 2, e 3 (10 letters in all).
2. Huffman merges the two smallest each time: a(1) with one 2 to make 3; the other two 2's to make 4; 3 with e(3) to make 6; then 4 with 6.
3. Code lengths: the letter merged with a and a itself get 3 bits; e and the other two letters get 2 bits.
4. The tie rule says b ≤ c ≤ d in length, so pair a with d: lengths a 3, d 3, b 2, c 2, e 2.
5. Total bits: $1\cdot3 + 2\cdot2 + 2\cdot2 + 2\cdot3 + 3\cdot2 = 3 + 4 + 4 + 6 + 6 = 23$. Huffman is optimal and the tie rule did not change the total. **Answer (b).**
6. 21 is below the Huffman optimum, so no prefix code reaches it; 25 and 30 are longer codes (30 is a fixed 3-bit code).

### Check it by computer
```python
import heapq
freq = {'a':1,'b':2,'c':2,'d':2,'e':3}
h = [(f, [ch]) for ch, f in freq.items()]
heapq.heapify(h); depth = {ch: 0 for ch in freq}
while len(h) > 1:
    f1, s1 = heapq.heappop(h); f2, s2 = heapq.heappop(h)
    for ch in s1 + s2: depth[ch] += 1
    heapq.heappush(h, (f1 + f2, s1 + s2))
print(sum(freq[c] * depth[c] for c in freq))
```

### Sources
- [Lesson: Greedy, divide and conquer, dynamic programming](/lessons/greedy-divide-dp)
- [Wikipedia: Huffman coding](https://en.wikipedia.org/wiki/Huffman_coding)

## Q37 | mcq | Computer organisation · cache write policies | a | m=2 neg=0.66 part=CS
A two-level inclusive cache has L1 and a larger L2. $S_1$: read misses in a write-through L1 never cause dirty lines to be written back to L2. $S_2$: write-allocate must be used with write-through caches, and no-write-allocate with write-back caches. Which is correct?
- $S_1$ is true and $S_2$ is false
- $S_1$ is false and $S_2$ is true
- $S_1$ is true and $S_2$ is true
- $S_1$ is false and $S_2$ is false

### Method 1: Shortcut, a write-through cache has no dirty lines
1. With write-through, every write goes to L2 at once, so L1's copy always matches L2. Evicting a line on a read miss never needs a write-back. $S_1$ is true.
2. The allocation policy is a separate choice. The usual pairings are the opposite (write-back with write-allocate, write-through with no-write-allocate), and no pairing is forced. $S_2$ is false. **Answer (a).**

### Sources
- [Lesson: Cache memory](/lessons/cache-memory)
- [Wikipedia: Cache write policies](https://en.wikipedia.org/wiki/Cache_(computing)#Writing_policies)

## Q38 | mcq | Digital logic · Mealy machine design | b | m=2 neg=0.66 part=CS
A synchronous circuit reads a bit string and, in every run of consecutive 1s, turns the first 1 into 0; for example, input 00100011000011100 gives output 00000001000001100. It is a two-state Mealy machine with present state $s$, next state $t$, input bit $b$ and output $y$, starting in state 0. Which equations describe it?
- $t = s + b$, $y = sb$
- $t = b$, $y = sb$
- $t = b$, $y = s\bar b$
- $t = s + b$, $y = s\bar b$

### Method 1: Shortcut, the state is "was the last bit 1?"
1. A 1 should pass through only if the bit just before it was also 1. So the machine must remember the previous bit: $t = b$.
2. Output 1 exactly when the previous bit was 1 and the current bit is 1: $y = sb$. **Answer (b).**
3. Check on 0110: states 0, 0, 1, 1; outputs 0, 0, 1, 0, giving 0010, as required.
4. $t = s + b$ never returns to state 0 after the first 1, so a later run's first 1 would wrongly pass through. $y = s\bar b$ outputs 1 on a 0 input.

### Check it by computer
```python
def run(bits, T, Y):
    s, out = 0, ''
    for ch in bits:
        b = int(ch); out += str(Y(s, b)); s = T(s, b)
    return out
inp = '00100011000011100'
print(run(inp, lambda s, b: b, lambda s, b: s & b) == '00000001000001100')
```

### Sources
- [Lesson: Sequential circuits](/lessons/sequential-circuits)

## Q39 | mcq | Probability · expected value | d | m=2 neg=0.66 part=CS
A student answers two independent questions in an order she chooses. If the first is wrong she scores 0; if the first is right and the second wrong she scores the first's marks; if both are right she scores both. QuesA: probability 0.8 of being right, 10 marks. QuesB: probability 0.5, 20 marks. Which order maximises her expected marks, and what is that expectation?
- A first, then B; expected marks 14
- B first, then A; expected marks 14
- B first, then A; expected marks 22
- A first, then B; expected marks 16

### Method 1: Shortcut, expected marks for each order
1. A first: $0.8 \times (10 + 0.5 \times 20) = 0.8 \times 20 = 16$.
2. B first: $0.5 \times (20 + 0.8 \times 10) = 0.5 \times 28 = 14$.
3. A first is better, with 16. **Answer (d).**
4. (a) pairs the right order with B-first's value; (b) is the worse order; 22 in (c) adds the two expectations as if the first question's failure did not stop the second.

### Check it by computer
```python
pa, ma, pb, mb = 0.8, 10, 0.5, 20
print(pa*(ma + pb*mb), pb*(mb + pa*ma))
```

### Sources
- [Lesson: Random variables and distributions](/lessons/random-variables-and-distributions)

## Q40 | mcq | Compiler design · common sub-expression elimination | d | m=2 neg=0.66 part=CS
In this C fragment, `y` points to a heap struct with fields `f1` and `f2`, and `x, y, z, p, q, i` are in registers:
`z = x + 3 + y->f1 + y->f2; for (i = 0; i < 200; i = i + 2) { if (z > i) { p = p + x + 3; q = q + y->f1; } else { p = p + y->f2; q = q + x + 3; } }`.
After common sub-expression elimination, how many additions are executed, and how many dereferences (`y->f1` or `y->f2`)?
- 403 and 102
- 203 and 2
- 303 and 102
- 303 and 2

### Method 1: Shortcut, compute $x+3$, `y->f1`, `y->f2` once
1. Before the loop: $t = x + 3$ (1 addition), $a$ = `y->f1`, $b$ = `y->f2` (2 dereferences), $z = t + a + b$ (2 more additions). That is 3 additions and 2 dereferences.
2. Nothing in the loop changes $x$, $y$ or the struct, so the loop uses $t$, $a$, $b$ again: each iteration does 2 additions in whichever branch runs, plus 1 for $i = i + 2$.
3. The loop runs for $i = 0, 2, \dots, 198$: 100 times, so $100 \times 3 = 300$ additions.
4. Totals: $3 + 300 = 303$ additions and 2 dereferences. **Answer (d).**
5. 102 dereferences in (a) and (c) would mean reloading a field in every iteration, which CSE removes.

### Sources
- [Lesson: Code optimisation and data flow](/lessons/code-optimisation-data-flow)

## Q41 | mcq | Databases · SQL nested query | b | m=2 neg=0.66 part=CS
Table emp(empId, name, gender, salary, deptId), key empId; each employee is in one department. The query selects deptId and count(*) from emp where gender = "female" and salary > (select avg(salary) from emp), grouped by deptId. For each department it counts the female employees whose salary exceeds the average salary of whom?
- employees in the department
- employees in the company
- female employees in the department
- female employees in the company

### Method 1: Shortcut, the inner query has no filter
1. `select avg(salary) from emp` has no WHERE and no link to the outer row, so it is computed once over the whole table: the average of all employees in the company.
2. The outer query keeps female employees above that value and counts them per department. **Answer (b).**
3. A department average would need a correlated subquery (`where e2.deptId = e1.deptId`), and a female-only average would need `gender = "female"` inside the subquery.

### Sources
- [Lesson: Relational algebra and SQL](/lessons/relational-algebra-and-sql)

## Q42 | mcq | Databases · serialisability and recoverability | b | m=2 neg=0.66 part=CS
Schedule $S$: $R_2(Y), R_1(X), R_3(Z), R_1(Y), W_1(X), R_2(Z), W_2(Y), R_3(X), W_3(Z)$. $P$: $S$ is conflict-serialisable. $Q$: if $T_3$ commits before $T_1$ finishes, $S$ is recoverable. Which is correct?
- Both $P$ and $Q$ are true
- $P$ is true and $Q$ is false
- $P$ is false and $Q$ is true
- Both $P$ and $Q$ are false

### Method 1: Shortcut, precedence graph, then who read from whom
1. Conflicts: $R_1(Y)$ before $W_2(Y)$ gives $T_1 \to T_2$; $W_1(X)$ before $R_3(X)$ gives $T_1 \to T_3$; $R_2(Z)$ before $W_3(Z)$ gives $T_2 \to T_3$. ($R_2(Y)$ before $W_2(Y)$ is the same transaction.)
2. The graph $T_1 \to T_2 \to T_3$, $T_1 \to T_3$ has no cycle, so $S$ is conflict-serialisable, equivalent to $T_1, T_2, T_3$. $P$ is true.
3. $T_3$ reads $X$ written by $T_1$. If $T_3$ commits while $T_1$ can still abort, $T_3$ has committed a value that may be rolled back: not recoverable. $Q$ is false. **Answer (b).**

### Check it by computer
```python
ops = [(2,'R','Y'),(1,'R','X'),(3,'R','Z'),(1,'R','Y'),(1,'W','X'),(2,'R','Z'),(2,'W','Y'),(3,'R','X'),(3,'W','Z')]
edges = {(a[0], b[0]) for i, a in enumerate(ops) for b in ops[i+1:]
         if a[0] != b[0] and a[2] == b[2] and 'W' in (a[1], b[1])}
print(sorted(edges))
```

### Sources
- [Lesson: Transactions and concurrency](/lessons/transactions-and-concurrency)

## Q43 | mcq | Probability · Pólya urn | a | m=2 neg=0.66 part=CS
A bag holds $r$ red and $b$ black balls. In each trial a ball is drawn at random, its colour noted, and it is put back together with one more ball of the same colour. Four trials are made. What is the probability that the fourth draw is red?
- $\dfrac{r}{r+b}$
- $\dfrac{r}{r+b+3}$
- $\dfrac{r+3}{r+b+3}$
- $\dfrac{r}{r+b}\cdot\dfrac{r+1}{r+b+1}\cdot\dfrac{r+2}{r+b+2}\cdot\dfrac{r+3}{r+b+3}$

### Method 1: Shortcut, the chance of red never changes on average
1. Second draw: $P(\text{red}) = \frac{r}{r+b}\cdot\frac{r+1}{r+b+1} + \frac{b}{r+b}\cdot\frac{r}{r+b+1} = \frac{r(r+1+b)}{(r+b)(r+b+1)} = \frac{r}{r+b}$.
2. The same calculation repeats at every step (this is the Pólya urn, whose draws are exchangeable), so every draw, the fourth included, is red with probability $\frac{r}{r+b}$. **Answer (a).**
3. (d) is the chance that all four draws are red; (b) and (c) adjust the count as if the added balls were all of one colour.

### Check it by computer
```python
from fractions import Fraction as F
from functools import lru_cache
@lru_cache(None)
def p_red(r, b, k):           # probability that draw number k is red
    if k == 1: return F(r, r+b)
    return F(r, r+b)*p_red(r+1, b, k-1) + F(b, r+b)*p_red(r, b+1, k-1)
print(p_red(3, 5, 4), F(3, 8))
```

### Sources
- [Lesson: Conditional probability and Bayes](/lessons/conditional-probability-bayes)
- [Wikipedia: Pólya urn model](https://en.wikipedia.org/wiki/P%C3%B3lya_urn_model)

## Q44 | mcq | Computer networks · CRC | c | m=2 neg=0.66 part=CS
A CRC uses the generator $X^3 + X + 1$. The message $m_4 m_3 m_2 m_1 m_0 = 11000$ is sent as $m_4 \dots m_0 c_2 c_1 c_0$ with three check bits. What is $c_2 c_1 c_0$?
- 101
- 110
- 100
- 111

### Method 1: Shortcut, divide 11000 000 by 1011 (mod 2)
1. The generator is 1011 (degree 3), so append three zeros: 11000000.
2. XOR 1011 under each leading 1: 11000000 → 01110000 → 00101000 → 00000100. The last three bits are the remainder, 100. **Answer (c).**
3. Check: 11000100 divided by 1011 leaves remainder 000.

### Check it by computer
```python
def crc(msg, gen):
    m = [int(c) for c in msg] + [0]*(len(gen)-1); g = [int(c) for c in gen]
    for i in range(len(msg)):
        if m[i]:
            for j in range(len(g)): m[i+j] ^= g[j]
    return ''.join(map(str, m[-(len(gen)-1):]))
print(crc('11000', '1011'), crc('11000100', '1011'))
```

### Sources
- [Lesson: Data link layer](/lessons/data-link-layer)

## Q45 | mcq | Programming in C · linked lists | d | m=2 neg=0.66 part=CS
A C program mallocs a head node with value 0, then in a loop for index 1 to 3 mallocs a new node, links it after the current last node and gives it value index. The `next` field of the last node is never set. A second loop for index 0 to 3 prints `head->value`, moves `head = head->next`, and prints `head->value` again. `main` has no return statement. Which statement is correct?
- The program creates a linked list of five nodes.
- The program goes into an infinite loop.
- The missing return is reported as an error by the compiler.
- It dereferences an uninitialised pointer, which may cause a run-time error.

### Method 1: Shortcut, follow head through the second loop
1. The list has four nodes with values 0, 1, 2, 3, and the last node's `next` holds garbage (malloc does not clear memory).
2. In the second loop, at index 3, `head` is the last node; `head = head->next` sets it to that garbage, and `head->value` then dereferences an uninitialised pointer. **Answer (d).**
3. (a): only four nodes are made. (b): both loops have fixed bounds. (c): reaching the end of `main` without a return is allowed in C (it returns 0 since C99), and at worst a compiler warns.

### Sources
- [Lesson: Arrays, stacks, queues and lists](/lessons/arrays-stacks-queues-lists)

## Q46 | mcq | Theory of computation · regular and undecidable languages | c | m=2 neg=0.66 part=CS
$S_1$: every infinite regular language has an undecidable language as a subset. $S_2$: every finite language is regular. Which is correct?
- Only $S_1$ is true
- Only $S_2$ is true
- Both $S_1$ and $S_2$ are true
- Neither $S_1$ nor $S_2$ is true

### Method 1: Shortcut, count subsets against Turing machines
1. An infinite language $L$ (regular or not) has uncountably many subsets, since its subsets match the subsets of the natural numbers.
2. There are only countably many Turing machines, so only countably many decidable languages. Hence some subset of $L$ is undecidable: $S_1$ is true.
3. A finite language $\{w_1, \dots, w_k\}$ is described by the regular expression $w_1 + \dots + w_k$: $S_2$ is true. **Answer (c).**
4. $S_1$ can feel wrong because $L$ itself is easy to decide; but being a subset of a simple set says nothing about how hard the subset is.

### Sources
- [Lesson: Decidability](/lessons/decidability)

## Q47 | mcq | Linear algebra · orthogonal vectors | b | m=2 neg=0.66 part=CS
For real $n$-dimensional vectors, $s(P, Q) = \sum_{i=1}^n P[i]\,Q[i]$ (the dot product). $\mathcal{L}$ is a set of non-zero 10-dimensional real vectors with $s(P, Q) = 0$ for every pair of distinct $P, Q$ in $\mathcal{L}$. What is the largest possible size of $\mathcal{L}$?
- 9
- 10
- 11
- 100

### Method 1: Shortcut, orthogonal non-zero vectors are independent
1. If $\sum c_k P_k = 0$, taking the dot product with $P_j$ leaves $c_j\, s(P_j, P_j) = 0$, and $s(P_j, P_j) > 0$ for a non-zero vector, so $c_j = 0$. Mutually orthogonal non-zero vectors are linearly independent.
2. $\mathbb{R}^{10}$ has at most 10 independent vectors, and the 10 standard unit vectors reach that. **Answer (b).**
3. 11 would need 11 independent vectors in a 10-dimensional space; 100 counts entries, not directions.

### Sources
- [Lesson: Inner products and projections](/lessons/inner-products-and-projections)

## Q48 | mcq | Compiler design · liveness analysis | a | m=2 neg=0.66 part=CS
For a statement $S$: USE($S$) is the set of variables used in $S$, IN($S$) the variables live on entry to $S$, and OUT($S$) the variables live on exit. A basic block has $S_1$ followed by $S_2$. Which equation is correct?
- OUT($S_1$) = IN($S_2$)
- OUT($S_1$) = IN($S_1$) ∪ USE($S_1$)
- OUT($S_1$) = IN($S_2$) ∪ OUT($S_2$)
- OUT($S_1$) = USE($S_1$) ∪ IN($S_2$)

### Method 1: Shortcut, inside a block there is one successor
1. In general OUT($S$) is the union of IN over the successors of $S$.
2. Inside a basic block, $S_2$ is the only successor of $S_1$, so OUT($S_1$) = IN($S_2$). **Answer (a).**
3. (b) runs the dataflow the wrong way (IN is computed from OUT, not the reverse). (c) adds OUT($S_2$), but a variable live after $S_2$ and redefined in $S_2$ is dead between them. (d) adds what $S_1$ uses, which matters at its entry, not its exit.

### Sources
- [Lesson: Code optimisation and data flow](/lessons/code-optimisation-data-flow)

## Q49 | mcq | Algorithms · master theorem | c | m=2 neg=0.66 part=CS
For constants $a \ge 1$, $b > 1$, $T(n) = a\,T(n/b) + f(n)$. Which statement is correct?
- If $f(n) = n\log_2 n$, then $T(n) = \Theta(n \log_2 n)$.
- If $f(n) = n / \log_2 n$, then $T(n) = \Theta(\log_2 n)$.
- If $f(n) = O(n^{\log_b a - \epsilon})$ for some $\epsilon > 0$, then $T(n) = \Theta(n^{\log_b a})$.
- If $f(n) = \Theta(n^{\log_b a})$, then $T(n) = \Theta(n^{\log_b a})$.

### Method 1: Shortcut, recite the three cases
1. Case 1 of the master theorem: when $f$ is polynomially smaller than $n^{\log_b a}$, the leaves dominate and $T(n) = \Theta(n^{\log_b a})$. That is (c). **Answer (c).**
2. (d) is case 2 with the log factor dropped: the right result is $\Theta(n^{\log_b a} \log n)$.
3. (a) depends on $a$ and $b$: with $a = 4$, $b = 2$ the answer is $\Theta(n^2)$; even with $a = b = 2$ it is $\Theta(n \log^2 n)$. (b) can never hold, since $T(n) \ge f(n) = n/\log n$.

### Sources
- [Lesson: Counting and recurrences](/lessons/counting-and-recurrences)
- [Wikipedia: Master theorem](https://en.wikipedia.org/wiki/Master_theorem_(analysis_of_algorithms))

## Q50 | msq | Databases · functional dependencies | a;c;d | m=2 neg=0 part=CS
On relation $U(P, Q, R, S, T)$, the dependencies $P \to QR$ and $RS \to T$ hold. Which dependencies follow?
- $PS \to T$
- $R \to T$
- $P \to R$
- $PS \to Q$

### Method 1: Shortcut, take closures
1. $P^+$: $P \to QR$ gives $\{P, Q, R\}$. So $P \to R$ holds (c).
2. $(PS)^+$: add $Q, R$ from $P$; then $RS \to T$ adds $T$. So $PS \to T$ (a) and $PS \to Q$ (d) hold. **Answer (a), (c), (d).**
3. $R^+ = \{R\}$: nothing has $R$ alone on the left, so $R \to T$ does not follow. A two-row table with equal $R$, different $S$ and different $T$ satisfies both given dependencies and breaks it.

### Check it by computer
```python
fds = [("P", "QR"), ("RS", "T")]
def closure(attrs):
    c = set(attrs); changed = True
    while changed:
        changed = False
        for l, r in fds:
            if set(l) <= c and not set(r) <= c:
                c |= set(r); changed = True
    return c
for l, r in [("PS","T"), ("R","T"), ("P","R"), ("PS","Q")]:
    print(l, "->", r, set(r) <= closure(l))
```

### Sources
- [Lesson: Normal forms](/lessons/normal-forms)

## Q51 | msq | Theory of computation · context-free languages | b;c;d | m=2 neg=0 part=CS
$w^R$ is the reverse of $w$ (for example, $01101^R = 10110$). Which languages over $\{0,1\}$ are context-free? (All of $w, x$ range over $\{0,1\}^*$.)
- $\{w x w^R x^R\}$
- $\{w w^R x x^R\}$
- $\{w x w^R\}$
- $\{w x x^R w^R\}$

### Method 1: Shortcut, nested matches are fine, crossed matches are not
1. (b) is two even palindromes side by side: concatenation of two CFLs, so context-free.
2. (c): take $w = \varepsilon$, then $x$ can be any string. So the language is all of $\{0,1\}^*$, which is regular.
3. (d): $x x^R$ sits inside $w \dots w^R$, a nested pattern a stack can match: $S \to 0S0 \mid 1S1 \mid A$, $A \to 0A0 \mid 1A1 \mid \varepsilon$. Context-free. **Answer (b), (c), (d).**
4. (a) makes $w$ match $w^R$ and $x$ match $x^R$, but the two pairs cross ($w$, $x$, $w^R$, $x^R$). A single stack can only match nested pairs: after pushing $w$ and then $x$, the stack top holds $x$, yet $w^R$ must be checked first. A pumping-lemma argument (long, because a string can split into $w$ and $x$ in many ways) confirms that (a) is not context-free; here we give the idea, not the full proof.

### Sources
- [Lesson: Context-free grammars and PDAs](/lessons/context-free-grammars-pda)
- [Lesson: Pumping lemma and closure](/lessons/pumping-lemma-and-closure)

## Q52 | msq | Operating systems · processes, threads and locks | a;d | m=2 neg=0 part=CS
A program has a global integer `x = 0` and a global lock `L1`. `main` creates two threads that both run `foo()`, waits for both, then prints `x`. `foo()` has a local `y = 0`; it acquires `L1`, does `x = x + 1` and `y = y + 1`, releases `L1`, and prints `y`. Two processes P1 and P2 each run this program (so each has threads T1 and T2). Which statements are correct?
- Both P1 and P2 print x as 2.
- At least one of P1 and P2 prints x as 4.
- At least one thread prints y as 2.
- Both T1 and T2, in both processes, print y as 1.

### Method 1: Shortcut, globals are shared by threads, not by processes
1. Each process has its own address space, so P1 and P2 each have their own `x` starting at 0. Within a process, the two threads share `x` and the lock makes the two increments safe, so each process prints 2. (a) true, (b) false.
2. `y` is a local variable, so every call of `foo` has its own `y` on its own thread's stack: it goes from 0 to 1 and prints 1. (d) true, (c) false. **Answer (a), (d).**

### Sources
- [Lesson: Processes and threads](/lessons/processes-and-threads)
- [Lesson: Synchronisation](/lessons/synchronisation)

## Q53 | msq | Operating systems · deadlock prevention by preemption | a;b;c | m=2 neg=0 part=CS
A system has several resource types with one instance each; an instance can be owned by one process at a time. Owning and freeing go through a global lock L. To own resource R: acquire L; if R is free, take it and release L; otherwise, if another process P owns R, terminate P (after P releases all its resources), take R, restart P, and release L. Which statements are correct?
- The scheme ensures that deadlocks will not occur.
- The scheme may lead to live-lock.
- The scheme may lead to starvation.
- The scheme violates mutual exclusion.

### Method 1: Shortcut, which Coffman condition is broken?
1. A requester never waits for a held resource: it takes it by force. With no waiting there is no hold-and-wait cycle, so no deadlock. (a) true.
2. Two processes can keep killing and restarting each other, each grabbing what the other needs, so neither makes progress although both are active: live-lock. (b) true.
3. A process can be terminated again and again by others and never finish: starvation. (c) true.
4. R passes to the new owner only after P has released everything, and all changes happen under L, so no instance ever has two owners. (d) false. **Answer (a), (b), (c).**

### Sources
- [Lesson: Deadlock](/lessons/deadlock)

## Q54 | msq | Computer organisation · endianness | a;d | m=2 neg=0 part=CS
The same 2 bytes in memory, read as an unsigned integer, give a value on a little-endian machine that is 255 more than on a big-endian machine. Which of these could be the integer as seen on the little-endian machine?
- 0x6665
- 0x0001
- 0x4243
- 0x0100

### Method 1: Shortcut, swapping bytes changes the value by $255(H - L)$
1. Let the little-endian value be $0xHL$ with high byte $H$ and low byte $L$: it is $256H + L$. The big-endian machine reads the same bytes swapped: $256L + H$.
2. The difference is $255(H - L)$, so we need $H - L = 1$.
3. 0x6665: $H - L = 0x66 - 0x65 = 1$. 0x0100: $1 - 0 = 1$. Both work. 0x0001 and 0x4243 give $-1$ (the big-endian value is the larger one). **Answer (a), (d).**

### Check it by computer
```python
for v in [0x6665, 0x0001, 0x4243, 0x0100]:
    H, L = v >> 8, v & 0xFF
    print(hex(v), v - (256*L + H))
```

### Sources
- [Lesson: Number representation](/lessons/number-representation)
- [Wikipedia: Endianness](https://en.wikipedia.org/wiki/Endianness)

## Q55 | msq | Computer networks · distance vector routing | b;c | m=2 neg=0 part=CS hint="The paper's figure only shows R joined to X, Y and Z, with P and Q further away; every number needed is in the text."
Router R runs distance vector routing and does not yet know routes to P and Q. Its neighbours are X, Y, Z with link costs 3, 2, 5. The neighbours report distances to P of 7 (X), 6 (Y), 5 (Z) and to Q of 4 (X), 6 (Y), 8 (Z). After this round, which statements about R's table are correct?
- R stores its distance to P as 10.
- R stores its distance to Q as 7.
- R's next hop for P is Y.
- R's next hop for Q is Z.

### Method 1: Shortcut, Bellman–Ford: link cost plus reported distance
1. To P: via X $3 + 7 = 10$, via Y $2 + 6 = 8$, via Z $5 + 5 = 10$. Best is 8 via Y.
2. To Q: via X $3 + 4 = 7$, via Y $2 + 6 = 8$, via Z $5 + 8 = 13$. Best is 7 via X.
3. So (b) and (c) are true; (a) gives 10, not the minimum, and (d) names Z, the worst route to Q. **Answer (b), (c).**
4. Picking Z for P because Z reports the smallest distance (5) ignores the link cost to reach Z.

### Check it by computer
```python
cost = {'X': 3, 'Y': 2, 'Z': 5}
dv = {'P': {'X': 7, 'Y': 6, 'Z': 5}, 'Q': {'X': 4, 'Y': 6, 'Z': 8}}
for dest in dv:
    print(dest, min((cost[n] + dv[dest][n], n) for n in cost))
```

### Sources
- [Lesson: IPv4, ARP, DHCP, ICMP and NAT](/lessons/ipv4-arp-dhcp-icmp-nat)
- [Wikipedia: Distance-vector routing protocol](https://en.wikipedia.org/wiki/Distance-vector_routing_protocol)

## Q56 | msq | Algorithms · DFS and edge classification | a;b | m=2 neg=0 part=CS hint="The graph is a picture in the paper; it is listed here edge by edge."
A directed graph has 16 vertices on a 4 × 4 grid. Write $(r, c)$ for row $r$ (0 at the bottom) and column $c$ (0 at the left); $S = (0,0)$. Horizontal edges: bottom row $(0,0)\to(0,1)\to(0,2)\to(0,3)$; row 1: $(1,1)\to(1,0)$, $(1,1)\to(1,2)$, $(1,3)\to(1,2)$; row 2: $(2,0)\to(2,1)\to(2,2)\to(2,3)$; top row: $(3,0)\to(3,1)$, $(3,2)\to(3,1)$, $(3,2)\to(3,3)$. Vertical edges: column 0: $(1,0)\to(0,0)$, $(1,0)\to(2,0)\to(3,0)$; column 1: $(0,1)\to(1,1)\to(2,1)$, $(3,1)\to(2,1)$; column 2: $(1,2)\to(0,2)$, $(1,2)\to(2,2)\to(3,2)$; column 3: $(0,3)\to(1,3)\to(2,3)\to(3,3)$. Which statements are correct?
- The graph has no topological order.
- A depth-first traversal from $S$ classifies exactly three edges as back edges.
- The graph has no strongly connected component.
- There is a directed path from every vertex to every other vertex.

### Method 1: Shortcut, find the cycles
1. $S \to (0,1) \to (1,1) \to (1,0) \to S$ is a directed cycle, so no topological order exists. (a) true.
2. There are exactly three cycles, and they share no edges: the one above; $(0,2)\to(0,3)\to(1,3)\to(1,2)\to(0,2)$; and $(2,1)\to(2,2)\to(3,2)\to(3,1)\to(2,1)$. Every vertex is reachable from $S$, so a DFS from $S$ meets each cycle and closes it with one back edge, and no other edge closes a cycle: exactly three back edges, in whatever order the neighbours are visited. (b) true.
3. Every directed graph has strongly connected components (at worst single vertices), so (c) is false.
4. $(3,3)$ has no outgoing edge, so nothing can be reached from it: (d) is false. **Answer (a), (b).**

### Check it by computer
```python
import random
E = [((3,0),(3,1)),((3,2),(3,1)),((3,2),(3,3)),((2,0),(2,1)),((2,1),(2,2)),((2,2),(2,3)),
     ((1,1),(1,0)),((1,1),(1,2)),((1,3),(1,2)),((0,0),(0,1)),((0,1),(0,2)),((0,2),(0,3)),
     ((1,0),(0,0)),((1,0),(2,0)),((2,0),(3,0)),((0,1),(1,1)),((1,1),(2,1)),((3,1),(2,1)),
     ((1,2),(0,2)),((1,2),(2,2)),((2,2),(3,2)),((0,3),(1,3)),((1,3),(2,3)),((2,3),(3,3))]
V = sorted({v for e in E for v in e})
def back_edges(adj):
    colour, cnt = {v: 0 for v in V}, [0]
    def dfs(u):
        colour[u] = 1
        for w in adj[u]:
            if colour[w] == 1: cnt[0] += 1
            elif colour[w] == 0: dfs(w)
        colour[u] = 2
    dfs((0, 0))
    return cnt[0]
seen = set()
for _ in range(500):
    adj = {v: [b for a, b in E if a == v] for v in V}
    for v in V: random.shuffle(adj[v])
    seen.add(back_edges(adj))
print(seen)
```

### Sources
- [Lesson: Graph traversals](/lessons/graph-traversals)

## Q57 | msq | Theory of computation · regular expressions | a;b;c | m=2 neg=0 part=CS
Which regular expressions describe exactly the binary numbers divisible by 3 (counting the empty string as divisible by 3)?
- $(0 + 1(01^*0)^*1)^*$
- $(0 + 11 + 10(1 + 00)^*01)^*$
- $(0^*(1(01^*0)^*1)^*)^*$
- $(0 + 11 + 11(1 + 00)^*00)^*$

### Method 1: Shortcut, read the expressions off the mod-3 DFA
1. The DFA tracks the remainder: from remainder $r$, reading bit $c$ goes to $2r + c \bmod 3$. So $0 \xrightarrow{0} 0$, $0 \xrightarrow{1} 1$, $1 \xrightarrow{0} 2$, $1 \xrightarrow{1} 0$, $2 \xrightarrow{0} 1$, $2 \xrightarrow{1} 2$.
2. Loops from state 0 back to 0: a 0; or a 1 to state 1, any number of trips $1 \to 2 \to \dots \to 1$ (each is $0\,1^*\,0$), then a 1 back. That is (a).
3. (c) is (a) rearranged: $(0^* X^*)^* = (0 + X)^*$ with $X = 1(01^*0)^*1$. So (c) equals (a).
4. (b) splits the loops differently: $11$ (0→1→0) or $10$ to state 2, loops there by 1 or by $00$ (2→1→2), then $01$ back (2→1→0). That also covers every return to state 0. **Answer (a), (b), (c).**
5. (d) fails both ways. It accepts $11100_2 = 28$ (take $11$, then $1$, then $00$), which is not a multiple of 3, and it rejects $1001_2 = 9$, which is.

### Check it by computer
```python
import re, itertools
regs = {'a': r'(0|1(01*0)*1)*', 'b': r'(0|11|10(1|00)*01)*',
        'c': r'(0*(1(01*0)*1)*)*', 'd': r'(0|11|11(1|00)*00)*'}
for k, r in regs.items():
    ok = all(bool(re.fullmatch(r, s)) == (s == '' or int(s, 2) % 3 == 0)
             for n in range(13) for s in map(''.join, itertools.product('01', repeat=n)))
    print(k, ok)
```

### Sources
- [Lesson: Finite automata](/lessons/finite-automata)

## Q58 | num | Operating systems · multi-level page tables | 4108 | m=2 neg=0 part=CS
A three-level page table translates a 39-bit virtual address split as 9 bits (level 1 index), 9 bits (level 2), 9 bits (level 3) and a 12-bit page offset. Pages are 4 KB and every page-table entry is 8 bytes. Process P uses 2 GB of virtual memory, mapped to 2 GB of physical memory. What is the minimum memory, in KB, needed for P's page tables at all levels?

### Method 1: Shortcut, count the tables at each level
1. Each table has $2^9 = 512$ entries of 8 bytes: exactly 4 KB, one page.
2. P uses $2^{31} / 2^{12} = 2^{19}$ pages. Packed as tightly as possible, they need $2^{19} / 2^9 = 1024$ level-3 tables.
3. Those 1024 tables need $1024 / 512 = 2$ level-2 tables, and those need 1 level-1 table.
4. Total: $1024 + 2 + 1 = 1027$ tables of 4 KB, which is $4108$ KB. **Answer 4108.**
5. "Minimum" means the 2 GB is contiguous in the virtual space; scattered pages would need more level-3 and level-2 tables.

### Check it by computer
```python
pages = 2**31 // 2**12
l3 = -(-pages // 512); l2 = -(-l3 // 512); l1 = -(-l2 // 512)
print(l3, l2, l1, (l3 + l2 + l1) * 4)
```

### Sources
- [Lesson: Processes and threads](/lessons/processes-and-threads)
- [Wikipedia: Page table, multilevel](https://en.wikipedia.org/wiki/Page_table#Multilevel_page_tables)

## Q59 | num | Programming in C · recursion tree | 60 | m=2 neg=0 part=CS
A C function: `foo(x, y, q)` returns `q` if $x \le 0$ and $y \le 0$; returns `foo(x, y-q, q)` if only $x \le 0$; returns `foo(x-q, y, q)` if only $y \le 0$; otherwise returns `foo(x, y-q, q) + foo(x-q, y, q)`. `main` prints `foo(15, 15, 10)`. What is printed?

### Method 1: Shortcut, count the ways to drive both values to $\le 0$
1. Each call subtracts 10 from $x$ or from $y$, and only the base case contributes, adding 10. So the result is 10 times the number of base-case calls.
2. From 15, a value needs exactly two subtractions to reach $\le 0$ ($15 \to 5 \to -5$). While both are positive the function branches both ways; once one is $\le 0$, only the other is reduced.
3. The branching happens only while both are positive, so we count orders of the moves "x, x, y, y" where the branch point is still open: the sequences are xxyy, xyxy, xyyx, yxxy, yxyx, yyxx. That is $\binom{4}{2} = 6$ base cases.
4. Result: $6 \times 10 = 60$. **Answer 60.**

### Check it by computer
```python
def foo(x, y, q):
    if x <= 0 and y <= 0: return q
    if x <= 0: return foo(x, y - q, q)
    if y <= 0: return foo(x - q, y, q)
    return foo(x, y - q, q) + foo(x - q, y, q)
print(foo(15, 15, 10))
```

### Sources
- [Lesson: C programming and recursion](/lessons/c-programming-and-recursion)

## Q60 | num | Discrete mathematics · counting subsets | 59049 | m=2 neg=0 part=CS
$S$ has 10 elements. How many ordered pairs $(A, B)$ are there with $A \subseteq B \subseteq S$?

### Method 1: Shortcut, three choices per element
1. Each element of $S$ is in exactly one of: both $A$ and $B$; $B$ only; neither. ($A$ but not $B$ is impossible.)
2. Ten independent choices of 3: $3^{10} = 59049$. **Answer 59049.**

### Method 2: Sum over $|B|$
1. Choose $B$ with $k$ elements ($\binom{10}{k}$ ways), then any subset $A$ of $B$ ($2^k$ ways): $\sum_k \binom{10}{k} 2^k = (1 + 2)^{10} = 3^{10}$.

### Check it by computer
```python
from math import comb
print(sum(comb(10, k) * 2**k for k in range(11)), 3**10)
```

### Sources
- [Lesson: Counting and recurrences](/lessons/counting-and-recurrences)

## Q61 | num | Compiler design · LR(0) items | 8 | m=2 neg=0 part=CS
Augmented grammar with terminals $\{\#, @, <, >, a, b, c\}$: $S' \to S$; $S \to S\#cS \mid SS \mid S@ \mid {<}S{>} \mid a \mid b \mid c$. With $I_0 = \text{CLOSURE}(\{S' \to \bullet S\})$, how many items are in $\text{GOTO}(\text{GOTO}(I_0, <), <)$?

### Method 1: Shortcut, the kernel is one item, the closure adds all seven $S$-items
1. $I_0$ holds $S' \to \bullet S$ and the seven items $S \to \bullet\alpha$ for every $S$-production.
2. $\text{GOTO}(I_0, <)$: only $S \to \bullet{<}S{>}$ has $<$ after the dot, giving the kernel $S \to {<}\bullet S{>}$. The dot is before $S$, so the closure adds all seven $S \to \bullet\alpha$ items: 8 items.
3. GOTO on $<$ again: once more only $S \to \bullet{<}S{>}$ moves, giving the same kernel and the same closure. So the set has $1 + 7 = 8$ items. **Answer 8.**
4. Forgetting that $S \to \bullet SS$, $S \to \bullet S\#cS$ and $S \to \bullet S@$ are also added (they start with $S$) gives a wrong 5.

### Check it by computer
```python
prods = [("S'", ["S"]), ("S", list("S#cS")), ("S", ["S","S"]), ("S", ["S","@"]),
         ("S", ["<","S",">"]), ("S", ["a"]), ("S", ["b"]), ("S", ["c"])]
def closure(items):
    items = set(items); changed = True
    while changed:
        changed = False
        for (i, d) in list(items):
            rhs = prods[i][1]
            if d < len(rhs) and rhs[d] == "S":
                for j, (lhs, _) in enumerate(prods):
                    if lhs == "S" and (j, 0) not in items:
                        items.add((j, 0)); changed = True
    return items
def goto(items, sym):
    return closure({(i, d + 1) for (i, d) in items if d < len(prods[i][1]) and prods[i][1][d] == sym})
I0 = closure({(0, 0)})
print(len(goto(goto(I0, "<"), "<")))
```

### Sources
- [Lesson: Lexing and parsing](/lessons/lexing-and-parsing)

## Q62 | num | Digital logic · K-map minimisation | 6 | m=2 neg=0 part=CS
A Boolean function $f(w, x, y, z)$ satisfies $f(w, 0, 0, z) = 1$, $f(1, x, 1, z) = x + z$ and $f(w, 1, y, z) = wz + y$. How many literals are in the minimal sum-of-products form of $f$?

### Method 1: Shortcut, fill the K-map from the three rules
1. $x = 0, y = 0$: $f = 1$ (4 cells). $x = 1$: $f = wz + y$ (8 cells). $w = 1, x = 0, y = 1$: $f = z$ (2 cells). The two cells $w = 0, x = 0, y = 1$ are not fixed by any rule: don't-cares. (Where the rules overlap they agree.)
2. Groups: $x'y'$ covers the first rule; $xy$ covers $x = 1, y = 1$; $wz$ covers $w = 1, z = 1$ with $x = 1, y = 0$ and with $x = 0, y = 1$.
3. Minimal form: $f = x'y' + xy + wz$, with $2 + 2 + 2 = 6$ literals. **Answer 6.**
4. The don't-cares (the cells $w = 0, x = 0, y = 1$) cannot merge any of these three terms into a shorter one, so 6 literals is the minimum; the computer check below, which may use them freely, finds the same form.

### Check it by computer
```python
import itertools
from sympy import symbols
from sympy.logic import SOPform
w, x, y, z = symbols('w x y z')
ones, dc = [], []
for W, X, Y, Z in itertools.product([0, 1], repeat=4):
    vals = []
    if X == 0 and Y == 0: vals.append(1)
    if W == 1 and Y == 1: vals.append(int(X or Z))
    if X == 1: vals.append(int((W and Z) or Y))
    if not vals: dc.append([W, X, Y, Z])
    elif vals[0]: ones.append([W, X, Y, Z])
print(SOPform([w, x, y, z], ones, dc))
```

### Sources
- [Lesson: Boolean algebra and K-maps](/lessons/boolean-algebra-k-maps)

## Q63 | num | Computer organisation · pipeline hazards and forwarding | 1.87..1.88 | m=2 neg=0 part=CS hint="Round off to two decimal places."
A 5-stage pipeline (IF, ID, EX, MEM, WB) takes one cycle per stage except EX. ID only decodes; registers are read in EX. EX takes 1 cycle for ADD and 2 for MUL. The program is ADD, MUL, ADD, MUL, ADD, MUL, ADD, MUL; each MUL depends on the ADD just before it and each ADD (except the first) on the MUL just before it. Speedup = time without operand forwarding ÷ time with forwarding. Find the speedup.

### Method 1: Shortcut, the chain of EX stages sets the time
1. With forwarding, a result leaving EX is ready for the next instruction's EX in the next cycle, so the EX stages run back to back: $1 + 2 + 1 + 2 + 1 + 2 + 1 + 2 = 12$ cycles starting at cycle 3. The last EX ends at cycle 14, then MEM (15) and WB (16): 16 cycles.
2. Without forwarding, a dependent instruction can start EX only after its producer's WB. ADD1: EX 3, WB 5. MUL2: EX 6–7, WB 9. ADD3: EX 10, WB 12. MUL4: EX 13–14, WB 16. ADD5: EX 17, WB 19. MUL6: EX 20–21, WB 23. ADD7: EX 24, WB 26. MUL8: EX 27–28, MEM 29, WB 30: 30 cycles.
3. Speedup $= 30 / 16 = 1.875$. **Answer 1.875 (the key accepts 1.87 to 1.88).**

### Check it by computer
```python
ex = [1, 2] * 4
def total(forward):
    t_ex_end = None
    for k, e in enumerate(ex):
        start = 3 if k == 0 else (t_ex_end + 1 if forward else t_ex_end + 2 + 1)
        t_ex_end = start + e - 1
    return t_ex_end + 2           # MEM and WB of the last instruction
print(total(False), total(True), total(False) / total(True))
```

### Sources
- [Lesson: Pipelining and hazards](/lessons/pipelining-hazards)

## Q64 | num | Computer networks · pure ALOHA throughput | 130..140 | m=2 neg=0 part=CS hint="Round off to the nearest integer."
A pure ALOHA network sends 1000-bit frames on a 1 Mbps channel. All transmissions (new frames and retransmissions) together form a Poisson process of 1000 frames per second. Throughput is the average number of frames sent successfully per second. Find it.

### Method 1: Shortcut, $S = G e^{-2G}$
1. Frame time $= 1000 / 10^6 = 1$ ms. Offered load per frame time: $G = 1000 \times 0.001 = 1$.
2. A frame succeeds if no other frame starts within one frame time before or after it (a window of $2$ frame times): probability $e^{-2G} = e^{-2}$.
3. Successful frames per second $= 1000 \times e^{-2} \approx 135.3$, so about 135. **Answer 135 (the key accepts 130 to 140).**
4. Using slotted ALOHA's $G e^{-G}$ gives 368, a common mix-up.

### Check it by computer
```python
import math
print(1000 * math.exp(-2))
```

### Sources
- [Lesson: Data link layer](/lessons/data-link-layer)
- [Wikipedia: ALOHAnet, pure ALOHA](https://en.wikipedia.org/wiki/ALOHAnet#Pure_ALOHA)

## Q65 | num | Algorithms · longest paths in a DAG | 929 | m=2 neg=0 part=CS hint="The graph is a picture in the paper; its weighted edges are listed here."
In a directed acyclic graph with source $s$, the quality-score of a path is the product of its edge weights, and the quality-score of a vertex $v \ne s$ is the largest quality-score over all paths from $s$ to $v$; $s$ itself scores 1. The graph's edges (with weights) are: $s\to a$ (9), $a\to b$ (1), $s\to c$ (1), $c\to f$ (9), $c\to d$ (1), $a\to d$ (1), $f\to g$ (1), $d\to g$ (9), $d\to e$ (9), $b\to e$ (1), $g\to t$ (1), $e\to t$ (9). Find the sum of the quality-scores of all vertices.

### Method 1: Shortcut, dynamic programming in topological order
1. Each vertex's score is the largest (predecessor's score × edge weight). Work in topological order.
2. $s = 1$; $a = 9$; $c = 1$; $b = 9 \cdot 1 = 9$; $f = 1 \cdot 9 = 9$; $d = \max(1 \cdot 1, 9 \cdot 1) = 9$.
3. $g = \max(9 \cdot 1, 9 \cdot 9) = 81$; $e = \max(9 \cdot 9, 9 \cdot 1) = 81$; $t = \max(81 \cdot 1, 81 \cdot 9) = 729$.
4. Sum: $1 + 9 + 1 + 9 + 9 + 9 + 81 + 81 + 729 = 929$. **Answer 929.**

### Check it by computer
```python
edges = [('s','a',9),('a','b',1),('s','c',1),('c','f',9),('c','d',1),('a','d',1),
         ('f','g',1),('d','g',9),('d','e',9),('b','e',1),('g','t',1),('e','t',9)]
order = ['s','a','c','b','f','d','g','e','t']
score = {'s': 1}
for v in order[1:]:
    score[v] = max(score[u] * w for u, x, w in edges if x == v)
print(score, sum(score.values()))
```

### Sources
- [Lesson: Greedy, divide and conquer, dynamic programming](/lessons/greedy-divide-dp)
