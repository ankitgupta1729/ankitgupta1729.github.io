---
id: gate-2026-cs1
exam: gate
year: 2026
subject: Computer Science and Information Technology
title: GATE 2026, Computer Science and Information Technology (Set 1)
paper: https://gate2026.iitg.ac.in/doc/download/2026/QPs/CS1.pdf
source: official
status: verified
key: Every answer was checked against the answer key published by IIT Guwahati (https://gate2026.iitg.ac.in/doc/download/2026/Keys/CS1_Keys.pdf, the same file kept as the final record at https://gate2027.iitm.ac.in/static/doc/download/2026/Keys/CS1_Keys.pdf); all 65 answers agree with it, and the key marks no question as marks to all.
marking: 65 questions for 100 marks in 3 hours, held in the forenoon session (CS-1). General Aptitude (Q1 to Q10) carries 15 marks and the CS part (Q11 to Q65) 85 marks. A wrong MCQ loses 1/3 of a mark (1-mark questions) or 2/3 (2-mark questions, shown here as 0.66); MSQ and numerical-answer questions have no negative marks and no partial credit.
notes: Questions are restated in our own words; open the official paper for the exact wording and the figures. Options are listed in the paper's order, so (a) here is the paper's (A). The figures of Q2, Q7, Q8 and Q42 are redrawn or described in full.
---

## Q1 | mcq | General aptitude · antonyms | b | m=1 neg=0.33 part=GA
Which word is the opposite of "protagonist"?
- agnostic
- antagonist
- arsonist
- anarchist

### Method 1: Shortcut, hero against opponent
1. The protagonist is the main character who drives a story forward; the character who opposes them is the antagonist. **Answer (b).**
2. An agnostic is unsure whether God exists, an arsonist sets fires on purpose and an anarchist rejects government. None of them is the opposite of a lead character, even though all four words look alike.

### Sources
- [Lesson: Verbal ability and grammar](/lessons/verbal-ability-grammar)
- [Cambridge Dictionary: antagonist](https://dictionary.cambridge.org/dictionary/english/antagonist)

## Q2 | mcq | General aptitude · tiling | c | m=1 neg=0.33 part=GA
Two tiles are given, each made of 4 unit squares: a $2 \times 2$ square and a straight $1 \times 4$ bar. Using either or both tiles any number of times, in any orientation and without overlaps, which of these solid rectangles of unit squares can NOT be built?
- 2 rows of 4 squares
- 3 rows of 4 squares
- 3 rows of 5 squares
- 4 rows of 5 squares

### Method 1: Shortcut, count the squares
1. Every tile covers exactly 4 squares, so any shape built from them has a multiple of 4 squares.
2. The areas are $8$, $12$, $15$ and $20$. Only $15$ is not a multiple of 4, so the $3 \times 5$ rectangle is impossible. **Answer (c).**
3. The others really can be built: $2 \times 4$ is two squares (or two bars), $3 \times 4$ is three bars lying flat, and $4 \times 5$ is five bars standing upright.

### Sources
- [Lesson: Spatial reasoning](/lessons/spatial-reasoning)
- [Polyomino tiling](https://en.wikipedia.org/wiki/Polyomino)

## Q3 | mcq | General aptitude · knockout tournament | c | m=1 neg=0.33 part=GA
A knock-out singles tournament starts with 64 players. Every game has a winner and the loser is out; the last player left unbeaten wins. How many games are played in all?
- 127
- 64
- 63
- 32

### Method 1: Shortcut, one game per loser
1. Every game knocks out exactly one player, and at the end 63 of the 64 players have been knocked out.
2. So exactly 63 games are played. **Answer (c).**
3. Check by rounds: $32 + 16 + 8 + 4 + 2 + 1 = 63$. 32 is only the first round, 64 counts the champion as a loser and 127 is $2 \times 64 - 1$, the number of nodes in the whole bracket tree, not the games.

### Sources
- [Lesson: Games and tournaments](/lessons/games-and-tournaments)
- [Single-elimination tournament](https://en.wikipedia.org/wiki/Single-elimination_tournament)

## Q4 | mcq | General aptitude · constraints | d | m=1 neg=0.33 part=GA
A student must take at least 60 and at most 70 credits, split among a project and three kinds of courses: core, specialisation and elective. Core must be exactly 15 credits and the project exactly 20, and specialisation must be at least 10. What is the most elective credit the student can take?
- 10
- 15
- 20
- 25

### Method 1: Shortcut, fill the fixed parts with their minimum
1. To leave the most room for electives, take the total at its maximum, 70, and every other part at its minimum.
2. Core and project are fixed at $15 + 20 = 35$, and specialisation is at least 10, so at least 45 credits are already used.
3. Electives can take at most $70 - 45 = 25$. **Answer (d).**
4. The lower bound of 60 does not bind here; 10, 15 and 20 are all possible elective loads but none is the maximum.

### Sources
- [Lesson: Equations, inequalities and functions](/lessons/equations-inequalities-functions)

## Q5 | mcq | General aptitude · conditional statements | c | m=1 neg=0.33 part=GA
Accept as true: "Whenever the teacher is in the room, all the students stand silently." Which of these is NOT necessarily true?
- If some student is not standing silently, the teacher is not in the room.
- When the teacher is in the room, all the students are silent.
- If all the students are standing, the teacher is in the room.
- When the teacher is in the room, all the students are standing.

### Method 1: Shortcut, the converse does not follow
1. The statement has the form "teacher in room $\Rightarrow$ every student stands and is silent".
2. (a) is the contrapositive, which is always equivalent. (b) and (d) each keep only part of the conclusion, so they follow too.
3. (c) reverses the arrow: students standing does not tell us the teacher is there (they may stand for some other reason). The converse of a true statement need not be true. **Answer (c).**

### Sources
- [Lesson: Propositional and first-order logic](/lessons/propositional-and-first-order-logic)
- [Converse (logic)](https://en.wikipedia.org/wiki/Converse_(logic))

## Q6 | mcq | General aptitude · reading inference | b | m=2 neg=0.66 part=GA
A short passage says: combinatorics is about counting (for example, how many ways N distinct objects can be placed in M places on a circle); this kind of counting is *sometimes* used to model physical phenomena; *often* in such models the possibilities are given probabilities, and that lets one compute average values of physical quantities. Statement P: combinatorics is always used in modelling physical phenomena. Statement Q: modelling some physical phenomena involves assigning probabilities to combinatorial possibilities to compute averages. What follows from the passage?
- P false, Q false
- P false, Q true
- P true, Q false
- P true, Q true

### Method 1: Shortcut, watch the quantifier words
1. The passage says counting is *sometimes* used in physical modelling. That contradicts "always", so P is false.
2. It says that in such models probabilities are *often* assigned to the possibilities to get average values. "Some phenomena" is exactly what that supports, so Q is true. **Answer (b).**
3. Options (c) and (d) fall for the strong word "always"; (a) misses that "often" is enough to support a claim about "some".

### Sources
- [Lesson: Reading comprehension](/lessons/reading-comprehension)

## Q7 | mcq | General aptitude · views of solids | d | m=2 neg=0.66 part=GA
Panel I gives two views of a solid built from unit cubes on a $3 \times 3$ base: a front view and a top view (redrawn below, with each region a separate face). Panel II shows four solids, (i) to (iv), drawn in 3D. Which solid has exactly these views? (Open the official paper to see the four drawings.)
- (i)
- (ii)
- (iii)
- (iv)

### Method 1: Shortcut, turn the two views into a height map
1. The two views, redrawn. In the front view the left column rises to height 3 and the other two to height 2. In the top view the front-right square is missing. Lines inside a view separate faces that lie at different depths (front view) or heights (top view).

```figure Front view (left) and top view (right) from Panel I. Each region is one flat face; the numbers on the top view are the column heights that both views force.
<svg viewBox="0 0 560 250" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Front view: left column three cubes high, middle and right columns two high, split into four faces. Top view: three by three grid without the front right square, with column heights written in">
<rect width="560" height="250" fill="#f7f8fe"/>
<g fill="#cbd5e1" stroke="#1b2160" stroke-width="2">
<rect x="60" y="40" width="50" height="50"/>
<polygon points="60,90 110,90 110,140 160,140 160,190 60,190"/>
<rect x="110" y="90" width="100" height="50"/>
<rect x="160" y="140" width="50" height="50"/>
</g>
<text x="135" y="225" font-size="15" text-anchor="middle" fill="#1b2160">Front view</text>
<g fill="#cbd5e1" stroke="#1b2160" stroke-width="2">
<rect x="340" y="40" width="50" height="100"/>
<rect x="340" y="140" width="50" height="50"/>
<rect x="390" y="40" width="100" height="50"/>
<polygon points="390,90 490,90 490,140 440,140 440,190 390,190"/>
</g>
<g font-size="16" text-anchor="middle" fill="#2a3bd1">
<text x="365" y="70">3</text><text x="365" y="120">3</text><text x="365" y="170">2</text>
<text x="415" y="70">2</text><text x="465" y="70">2</text>
<text x="415" y="120">1</text><text x="465" y="120">1</text><text x="415" y="170">1</text>
</g>
<text x="415" y="225" font-size="15" text-anchor="middle" fill="#1b2160">Top view (back row at the top)</text>
</svg>
```

2. Top view: the left column has one height in its back two squares and another in its front square; the back row of the other two columns is one height; the remaining three squares (middle row right two, and front middle) form one face, so they share a height.
3. Front view: the left column shows a face up to height 2 at the very front with a face from 2 to 3 further back, so the left column is 2 at the front and 3 behind. The front middle square shows a face of height 1 flush with the left one, and above it a face from 1 to 2 that spans the two right columns at the back. The right column shows a separate face of height 1 one row back.
4. Put together, the heights are: back row 3, 2, 2; middle row 3, 1, 1; front row 2, 1, empty. Both views come out exactly right from this map.
5. Of the four drawings, only (iv) is a tall back-left tower of 3 with a 2-high step in front of it, a 2-high wall along the back on the right, and a one-cube-high L of three cubes in front of that wall with the front-right corner empty. **Answer (d).**
6. The tempting mistake is to match only the outline of each view. All four drawings have nearly the same outlines; the inner lines (which faces are flush and which are set back) are what single out (iv).

### Sources
- [Lesson: Spatial reasoning](/lessons/spatial-reasoning)
- [Orthographic projection](https://en.wikipedia.org/wiki/Orthographic_projection)

## Q8 | mcq | General aptitude · piecewise linear functions | a | m=2 neg=0.66 part=GA
For positive $S$ and $K$, let $H_K(S) = \max(S - K, 0)$. A graph shows a function $N(S)$ for $0 \le S \le 30$: it is 0 up to $S = 10$, rises in a straight line to 10 at $S = 20$, and stays at 10 after that. Which formula gives $N(S)$?
- $H_{10}(S) - H_{20}(S)$
- $H_{10}(S) - 2H_{20}(S)$
- $-H_{10}(S) + H_{20}(S)$
- $H_{15}(S) - H_{20}(S)$

### Method 1: Shortcut, a ramp that turns on and a ramp that cancels it
1. $H_{10}(S)$ is 0 until 10, then rises with slope 1. That matches $N$ between 10 and 20.
2. After 20, $N$ must stop rising, so subtract a second ramp of slope 1 that starts at 20: $H_{10} - H_{20}$ has slope $1 - 1 = 0$ beyond 20 and value $10$ there. **Answer (a).**
3. (b) would make the graph fall after 20, (c) is the negative of the right answer, and (d) would start rising at 15 and reach only 5.

### Check it by computer
```python
H = lambda K, S: max(S - K, 0)
print([H(10, s) - H(20, s) for s in (0, 10, 15, 20, 30)])  # [0, 0, 5, 10, 10]
```

### Plot
{"x":[0,30],"y":[-1,12],"fns":[{"f":"Math.max(x-10,0)-Math.max(x-20,0)","label":"H10(S) - H20(S)"}],"note":"Flat at 0, a ramp from 10 to 20, then flat at 10, matching the graph in the paper."}

### Sources
- [Lesson: Equations, inequalities and functions](/lessons/equations-inequalities-functions)
- [Ramp function](https://en.wikipedia.org/wiki/Ramp_function)

## Q9 | mcq | General aptitude · logic puzzle | a | m=2 neg=0.66 part=GA
The men's javelin final at the 2020 Olympics had six rounds, one throw per athlete per round, and each athlete's best throw counted. Gold went to Neeraj Chopra, silver to Jakub Vadlejch and bronze to Vitezslav Vesely. Clues: (1) Chopra led rounds 1 and 2 and threw his gold-winning throw in round 2; Vadlejch and Vesely made no medal-winning throws in those two rounds. (2) The round-6 throws of Vadlejch and Vesely were fouls. (3) After round 4 Vesely was second and never improved his best after that. (4) Vadlejch's round-4 throw was the best throw of round 4. In which round did Vesely make his best throw?
- Third
- Fourth
- Fifth
- Sixth

### Method 1: Shortcut, rule out rounds one by one
1. Clue 3: Vesely did not improve after round 4, so his best throw came in rounds 1 to 4. That rules out the fifth and sixth (and clue 2 says round 6 was a foul anyway).
2. Clue 1: his medal-winning best was not in rounds 1 or 2. So it was round 3 or round 4.
3. Suppose it was round 4. Clue 4 says Vadlejch's round-4 throw beat it, so after round 4 both Chopra and Vadlejch would be ahead of Vesely, making him third. That contradicts clue 3.
4. So Vesely's best throw came in round 3. **Answer (a).**

### Sources
- [Lesson: Arrangements and puzzles](/lessons/arrangements-and-puzzles)

## Q10 | mcq | General aptitude · probability | c | m=2 neg=0.66 part=GA
A fair six-sided die is rolled twice. What is the probability that the second number is an integer multiple of the first?
- $1/6$
- $5/18$
- $7/18$
- $5/6$

### Method 1: Shortcut, count multiples for each first roll
1. If the first roll is $a$, the second must be one of $a, 2a, 3a, \dots$ up to 6. That gives 6, 3, 2, 1, 1, 1 choices for $a = 1, \dots, 6$.
2. Total favourable pairs: $6 + 3 + 2 + 1 + 1 + 1 = 14$ out of 36.
3. Probability $14/36 = 7/18$. **Answer (c).**
4. $5/18$ comes from forgetting that every number is a multiple of itself for some $a$; $1/6$ counts only equal rolls.

### Check it by computer
```python
from fractions import Fraction
print(Fraction(sum(b % a == 0 for a in range(1, 7) for b in range(1, 7)), 36))  # 7/18
```

### Sources
- [Lesson: Random variables and distributions](/lessons/random-variables-and-distributions)
- [MIT OCW: Introduction to Probability](https://ocw.mit.edu/courses/res-6-012-introduction-to-probability-spring-2018/)

## Q11 | mcq | Probability · Polya urn | b | m=1 neg=0.33 part=CS
An urn starts with one red and one blue ball. At each step a ball is drawn uniformly at random and put back together with one more ball of the same colour. What is the probability that after two steps the urn holds equally many red and blue balls?
- $1/4$
- $1/3$
- $1/2$
- $2/3$

### Method 1: Shortcut, list the two-step paths
1. After two steps there are 4 balls, so "equal" means 2 red and 2 blue: one red draw and one blue draw.
2. Red then blue: $\frac{1}{2} \cdot \frac{1}{3} = \frac{1}{6}$ (after a red draw the urn is 2 red, 1 blue). Blue then red: also $\frac{1}{6}$.
3. Total $\frac{1}{6} + \frac{1}{6} = \frac{1}{3}$. **Answer (b).**
4. The tempting $1/2$ treats the draws as independent fair coin tosses; but each draw makes its own colour more likely next time.

### Method 2: The Polya urn fact
1. Starting from one ball of each colour, after $n$ steps the number of extra red balls is equally likely to be $0, 1, \dots, n$.
2. With $n = 2$ the three outcomes 0, 1, 2 extra reds each have probability $1/3$, and "equal" is the middle one. **Answer (b).**

### Check it by computer
```python
from fractions import Fraction
def walk(r, b, steps):
    if steps == 0:
        return Fraction(int(r == b))
    return Fraction(r, r + b) * walk(r + 1, b, steps - 1) + Fraction(b, r + b) * walk(r, b + 1, steps - 1)
print(walk(1, 1, 2))  # 1/3
```

### Sources
- [Lesson: Conditional probability and Bayes](/lessons/conditional-probability-bayes)
- [Polya urn model](https://en.wikipedia.org/wiki/P%C3%B3lya_urn_model)

## Q12 | mcq | Combinatorics · parity matrices | a | m=1 neg=0.33 part=CS
How many $4 \times 4$ matrices with entries 0 or 1 have an even number of 1s in every row and in every column?
- 512
- 1025
- 1023
- 255

### Method 1: Shortcut, the free $3 \times 3$ block
1. Fill the top-left $3 \times 3$ block any way you like: $2^9$ ways.
2. The last entry of each of the first three rows is then forced (to make that row even), and so is the last entry of each of the first three columns.
3. The corner entry is forced too, and it is consistent: it fixes the parity of the last row and the last column at the same time, because both equal the parity of the whole $3 \times 3$ block.
4. So there are exactly $2^9 = 512$ such matrices. **Answer (a).**
5. These matrices are closed under adding entries mod 2, so they form a vector space over GF(2) and their number must be a power of two. That rules out 1023, 1025 and 255 at once.

### Check it by computer
```python
from itertools import product
count = 0
for bits in product((0, 1), repeat=16):
    M = [bits[4 * i:4 * i + 4] for i in range(4)]
    if all(sum(r) % 2 == 0 for r in M) and all(sum(M[i][j] for i in range(4)) % 2 == 0 for j in range(4)):
        count += 1
print(count)  # 512
```

### Sources
- [Lesson: Counting and recurrences](/lessons/counting-and-recurrences)
- [Lesson: Vector spaces, basis and rank](/lessons/vector-spaces-basis-rank)

## Q13 | mcq | Linear algebra · eigenvalue multiplicity | a | m=1 neg=0.33 part=CS
For an $n \times n$ real matrix with $n > 1$, what is the largest possible multiplicity of an eigenvalue?
- $n$
- $n - 1$
- $1$
- $n + 1$

### Method 1: Shortcut, the identity matrix
1. The characteristic polynomial has degree $n$, so no eigenvalue can be a root more than $n$ times.
2. The identity matrix $I_n$ reaches that bound: its only eigenvalue 1 has multiplicity $n$ (both algebraic and geometric). **Answer (a).**
3. $n + 1$ is impossible by degree, and $1$ or $n - 1$ are just values that some matrices have.

### Sources
- [Lesson: Eigenvalues and eigenvectors](/lessons/eigenvalues-eigenvectors)
- [MIT OCW 18.06 Linear Algebra](https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/)

## Q14 | mcq | Computer organisation · addressing modes | b | m=1 neg=0.33 part=CS
Match each addressing mode with the high-level data item it naturally serves. Modes: P immediate, Q indirect, R base with index, S base with offset (displacement). Items: 1 array element, 2 pointer, 3 record (struct) field, 4 constant.
- P-4, Q-3, R-1, S-2
- P-4, Q-2, R-1, S-3
- P-1, Q-4, R-3, S-2
- P-2, Q-3, R-1, S-4

### Method 1: Shortcut, ask what is fixed and what varies
1. Immediate: the value sits inside the instruction, so it is a constant (P-4).
2. Indirect: the instruction names a location that holds an address, which is exactly a pointer (Q-2).
3. Base plus index: a base address plus a register that changes, as in `a[i]` (R-1).
4. Base plus a fixed offset: a record's start plus a field's fixed position, as in `p.x` (S-3). **Answer (b).**
5. (a) swaps pointer and record; (c) and (d) put the constant somewhere other than immediate mode, which is its whole purpose.

### Sources
- [Lesson: Instructions and addressing modes](/lessons/instructions-and-addressing-modes)

## Q15 | mcq | Computer organisation · load-store ISA | d | m=1 neg=0.33 part=CS
A processor has a load-store architecture, and the first operand of each instruction is the destination. X, Y and Z are memory operands and R0, R1, R2 are registers. Which sequence carries out $Z = X + Y$?
- `ADD Z, X, Y`
- `LOAD R0, X` then `ADD Z, R0, Y`
- `ADD R0, X, Y` then `STORE Z, R0`
- `LOAD R0, X`, `LOAD R1, Y`, `ADD R2, R0, R1`, `STORE Z, R2`

### Method 1: Shortcut, only LOAD and STORE touch memory
1. In a load-store machine, arithmetic works only on registers; memory is reached only by LOAD and STORE.
2. (a), (b) and (c) each give ADD a memory operand (Z, Y, or X and Y), which is not allowed.
3. (d) loads both operands, adds register to register and stores the result. **Answer (d).**

### Sources
- [Lesson: Instructions and addressing modes](/lessons/instructions-and-addressing-modes)
- [Load-store architecture](https://en.wikipedia.org/wiki/Load%E2%80%93store_architecture)

## Q16 | mcq | Computer organisation · data hazards | b | m=1 neg=0.33 part=CS
Which dependency between register operands of different instructions can cause a data hazard in a pipelined processor?
- Read after read
- Read after write
- Write after read
- Write after write

### Method 1: Shortcut, the true dependency
1. Read after write: a later instruction needs a value that an earlier one has not yet written back. In an ordinary in-order pipeline this is the hazard that forces stalls or forwarding. **Answer (b).**
2. Read after read changes nothing, so it can never be a hazard.
3. Write after read and write after write are name dependencies; they cause trouble only when instructions can complete out of order, which the basic in-order pipeline intended here does not do. Only one option is to be chosen, and RAW is the standard answer.

### Sources
- [Lesson: Pipelining and hazards](/lessons/pipelining-hazards)
- [Hazard (computer architecture)](https://en.wikipedia.org/wiki/Hazard_(computer_architecture))

## Q17 | mcq | Algorithms · recurrences | a | m=1 neg=0.33 part=CS
For $n > 1$, $T_1(n) = 4T_1(n/2) + T_2(n)$ and $T_2(n) = 5T_2(n/4) + \Theta(\log_2 n)$, with $T_1(n) = T_2(n) = 1$ for $n \le 1$. Which bound holds for $T_1$?
- $\Theta(n^2)$
- $\Theta(n^2 \log_2 n)$
- $\Theta(n^{\log_4 5})$
- $\Theta(n^{\log_4 5}\log_2 n)$

### Method 1: Shortcut, Master theorem twice
1. $T_2$: $a = 5$, $b = 4$, so $n^{\log_4 5} \approx n^{1.161}$, which beats $\log n$ polynomially. Hence $T_2(n) = \Theta(n^{\log_4 5})$.
2. $T_1$: $a = 4$, $b = 2$, so $n^{\log_2 4} = n^2$. The extra term $T_2(n) = \Theta(n^{1.161})$ is polynomially smaller than $n^2$.
3. Case 1 of the Master theorem gives $T_1(n) = \Theta(n^2)$. **Answer (a).**
4. (b) would need the extra term to be $\Theta(n^2)$; (c) and (d) mix up $T_1$ with $T_2$.

### Check it by computer
```python
import math
from functools import lru_cache
@lru_cache(None)
def T2(n):
    return 1 if n <= 1 else 5 * T2(n // 4) + math.log2(n)
@lru_cache(None)
def T1(n):
    return 1 if n <= 1 else 4 * T1(n // 2) + T2(n)
for k in (10, 14, 18, 22):
    n = 2 ** k
    print(k, round(T1(n) / n ** 2, 4))  # settles to a constant
```

### Sources
- [Lesson: Counting and recurrences](/lessons/counting-and-recurrences)
- [Master theorem](https://en.wikipedia.org/wiki/Master_theorem_(analysis_of_algorithms))

## Q18 | mcq | Computer networks · TCP connections | d | m=1 neg=0.33 part=CS
Which statement about a TCP connection between a client and a server is true?
- Client and server use a two-way handshake before data transfer starts.
- The server cannot start closing the connection before the client does.
- A TCP connection is half-duplex.
- Client and server can start closing the connection at the same time.

### Method 1: Shortcut, recall the TCP state machine
1. TCP allows a simultaneous close: both ends send FIN at once, both pass through CLOSING and TIME_WAIT, and the connection ends cleanly. **Answer (d).**
2. Setup uses a three-way handshake, not two, so (a) is false. Either side may close first (a web server often does), so (b) is false. TCP carries data both ways at once (full duplex), so (c) is false.

### Sources
- [Lesson: Computer networks](/lessons/computer-networks)
- [RFC 9293: Transmission Control Protocol](https://www.rfc-editor.org/rfc/rfc9293)

## Q19 | msq | Computer networks · HTTP/1.1 | a;c;d | m=1 neg=0 part=CS
Which statements about a browser talking to a web server over HTTP/1.1 are true?
- Several objects of one web page can be fetched over the same TCP connection if they are on the same server.
- Several objects of one web page can be fetched over the same TCP connection even if they are on different servers.
- A request for one object can be sent before an earlier requested object has finished downloading.
- Several web pages on the same server can be fetched over one TCP connection.

### Method 1: Shortcut, persistent connections and pipelining
1. HTTP/1.1 connections are persistent by default: one TCP connection to a server can carry many requests, for objects of one page or for different pages on that server. So (a) and (d) are true.
2. HTTP/1.1 also allows pipelining: the client may send the next request without waiting for the previous response to finish. So (c) is true. **Answer (a;c;d).**
3. A TCP connection joins exactly two endpoints, so objects on a different server need a different connection; (b) is false.

### Sources
- [Lesson: Application layer](/lessons/application-layer)
- [RFC 9112: HTTP/1.1](https://www.rfc-editor.org/rfc/rfc9112)

## Q20 | msq | Linear algebra · null space | b;d | m=1 neg=0 part=CS
For $n > 1$, an $n \times n$ real matrix $M$ has the vector $(0, 1, 0, \dots, 0)$ in its null space. Which statements always hold?
- $\det M = 1$
- $\det M = 0$
- The rank of $M$ is 1.
- The null space of $M$ contains at least two non-zero vectors.

### Method 1: Shortcut, a non-zero null vector means singular
1. $M e_2 = 0$ with $e_2 \ne 0$, so $M$ is not invertible and $\det M = 0$. (b) holds and (a) fails.
2. If $e_2$ is in the null space, so is $2e_2$ (and every multiple), giving at least two non-zero null vectors. (d) holds. **Answer (b;d).**
3. The rank can be anything from 0 to $n - 1$ (for example, the zero matrix has rank 0), so (c) need not hold.

### Sources
- [Lesson: Vector spaces, basis and rank](/lessons/vector-spaces-basis-rank)
- [Kernel (linear algebra)](https://en.wikipedia.org/wiki/Kernel_(linear_algebra))

## Q21 | msq | Digital logic · XOR identities | a;c | m=1 neg=0 part=CS
$F(P, Q) = (\overline{P} + Q) \oplus (\overline{P}Q)$. Which expressions equal $F$?
- $\overline{P \oplus Q}$
- $P \oplus Q$
- $\overline{P} \oplus Q$
- $\overline{P} \oplus \overline{Q}$

### Method 1: Shortcut, a truth table of four rows
1. $(P, Q) = (0,0)$: $1 \oplus 0 = 1$. $(0,1)$: $1 \oplus 1 = 0$. $(1,0)$: $0 \oplus 0 = 0$. $(1,1)$: $1 \oplus 0 = 1$.
2. $F$ is 1 exactly when $P = Q$, so $F$ is XNOR: $F = \overline{P \oplus Q}$.
3. Complementing one input of an XOR complements the result, so $\overline{P} \oplus Q = \overline{P \oplus Q}$ as well. **Answer (a;c).**
4. Complementing both inputs cancels out: $\overline{P} \oplus \overline{Q} = P \oplus Q$, the opposite of $F$, so (b) and (d) are wrong.

### Check it by computer
```python
F = lambda p, q: ((1 - p) | q) ^ ((1 - p) & q)
rows = [(p, q) for p in (0, 1) for q in (0, 1)]
print([F(p, q) for p, q in rows])            # [1, 0, 0, 1]
print([1 - (p ^ q) for p, q in rows])        # option (a)
print([(1 - p) ^ q for p, q in rows])        # option (c)
```

### Sources
- [Lesson: Boolean algebra and K-maps](/lessons/boolean-algebra-k-maps)

## Q22 | msq | Computer organisation · sign-magnitude overflow | b;c | m=1 neg=0 part=CS
$X$, $Y$ and $Z$ are 8-bit signed integers in sign-magnitude form, with $X = 10110100$ and $Y = 01001100$. Which ways of computing $Z$ overflow?
- $Z = X + Y$
- $Z = X - Y$
- $Z = -X + Y$
- $Z = -X - Y$

### Method 1: Shortcut, decode and compare with the range
1. The first bit is the sign and the other seven the magnitude. $X$: sign 1, magnitude $0110100_2 = 52$, so $X = -52$. $Y$: sign 0, magnitude $1001100_2 = 76$, so $Y = 76$.
2. An 8-bit sign-magnitude number holds $-127$ to $+127$.
3. $X + Y = 24$ and $-X - Y = -24$ fit. $X - Y = -128$ and $-X + Y = 128$ do not. **Answer (b;c).**
4. Two's complement could hold $-128$, which is the trap in (b); sign-magnitude cannot, because it spends a pattern on $-0$.

### Check it by computer
```python
X, Y = -int("0110100", 2), int("1001100", 2)
for name, z in [("X+Y", X + Y), ("X-Y", X - Y), ("-X+Y", -X + Y), ("-X-Y", -X - Y)]:
    print(name, z, "overflow" if abs(z) > 127 else "ok")
```

### Sources
- [Lesson: Number representation](/lessons/number-representation)

## Q23 | msq | Data structures · heap indices | b;c | m=1 neg=0 part=CS
A binary min-heap holds $n$ elements in an array $P$ indexed from 1, where $n$ is odd and greater than 100. Which of these indices are NOT leaves?
- $(n + 1)/2$
- $(n - 1)/2$
- $(n - 3)/2$
- $n$

### Method 1: Shortcut, leaves start after index $\lfloor n/2 \rfloor$
1. Node $i$ has a left child at $2i$, which exists exactly when $2i \le n$. So the internal nodes are $1, \dots, \lfloor n/2 \rfloor$ and the leaves are $\lfloor n/2 \rfloor + 1, \dots, n$.
2. For odd $n$, $\lfloor n/2 \rfloor = (n - 1)/2$. So $(n - 1)/2$ and $(n - 3)/2$ are internal (not leaves), while $(n + 1)/2$ and $n$ are leaves. **Answer (b;c).**
3. Check with $n = 101$: internal nodes are 1 to 50; 50 and 49 are internal, 51 and 101 are leaves.

### Sources
- [Lesson: Trees, BSTs and heaps](/lessons/trees-bst-heaps)
- [Binary heap](https://en.wikipedia.org/wiki/Binary_heap)

## Q24 | msq | Data structures · linear probing | c | m=1 neg=0 part=CS
A hash table $P[0..10]$ uses open addressing with linear probing and $h(x) = (x + 7) \bmod 11$. The keys 1, 13, 22, 15, 11, 24 are inserted in that order into the empty table. Which of these slots are still empty?
- 0
- 10
- 2
- 1

### Method 1: Shortcut, insert one key at a time
1. $1 \to 8$. $13 \to 20 \bmod 11 = 9$. $22 \to 29 \bmod 11 = 7$. $15 \to 22 \bmod 11 = 0$.
2. $11 \to 18 \bmod 11 = 7$, taken; probe 8 and 9 (taken), then 10. So 11 goes to slot 10.
3. $24 \to 31 \bmod 11 = 9$, taken; probe 10 and 0 (taken), then 1. So 24 goes to slot 1.
4. Filled slots: 0, 1, 7, 8, 9, 10. Of the options, only slot 2 is empty. **Answer (c).**

### Check it by computer
```python
T = [None] * 11
for x in (1, 13, 22, 15, 11, 24):
    i = (x + 7) % 11
    while T[i] is not None:
        i = (i + 1) % 11
    T[i] = x
print(T, [i for i in (0, 10, 2, 1) if T[i] is None])  # [2]
```

### Sources
- [Lesson: Hashing](/lessons/hashing)

## Q25 | msq | Theory of computation · ambiguity | a;b;c | m=1 neg=0 part=CS
Grammar with start symbol $S$: $S \to aSbS \mid bS \mid \epsilon$. Which statements are true?
- The grammar is ambiguous.
- The string $abb$ has two different derivations (parse trees) in this grammar.
- The string $abab$ has exactly one rightmost derivation.
- The language of the grammar is undecidable.

### Method 1: Shortcut, find two trees for a short string
1. For $abb$, use $S \to aSbS$ in two ways: inner first $S \to bS \to b$ and second $S \to \epsilon$ gives $a\,b\,b$; or first $S \to \epsilon$ and second $S \to bS \to b$ gives $a\,b\,b$ again. Two different parse trees, so (b) is true and the grammar is ambiguous, (a) true.
2. For $abab$ the first step must be $S \to aSbS$, and the $b$ it produces is either the 2nd or the 4th letter. If it is the 4th, the first inner $S$ must derive $ba$, which is impossible (an $a$ is always followed later by its own $b$). So the first inner $S$ is $\epsilon$ and the second derives $ab$, which it can do in only one way. One parse tree means one rightmost derivation; (c) true. **Answer (a;b;c).**
3. Every context-free language is decidable (CYK parsing decides membership), so (d) is false.

### Check it by computer
```python
from functools import lru_cache
@lru_cache(None)
def trees(w):  # number of parse trees of S for the string w
    n = 1 if w == "" else 0
    if w[:1] == "b":
        n += trees(w[1:])
    if w[:1] == "a":
        n += sum(trees(w[1:i]) * trees(w[i + 1:]) for i in range(1, len(w)) if w[i] == "b")
    return n
print(trees("abb"), trees("abab"))  # 2 1
```

### Sources
- [Lesson: Context-free grammars and PDAs](/lessons/context-free-grammars-pda)

## Q26 | msq | Theory of computation · subset construction | b;d | m=1 neg=0 part=CS
$M$ is an NFA with 6 states. Which numbers can NOT be the number of states of the minimal DFA equivalent to $M$?
- 32
- 65
- 1
- 128

### Method 1: Shortcut, subset construction caps the size at $2^6$
1. The subset construction turns an $n$-state NFA into a DFA with at most $2^n$ states (one per subset, the empty set included). For $n = 6$ that is 64.
2. The minimal DFA is no bigger, so 65 and 128 are impossible. **Answer (b;d).**
3. 1 is possible (an NFA for "all strings" or for the empty language) and 32 is below the cap, so both can occur.

### Sources
- [Lesson: Finite automata](/lessons/finite-automata)
- [Powerset construction](https://en.wikipedia.org/wiki/Powerset_construction)

## Q27 | msq | Compilers · kinds of errors | c | m=1 neg=0 part=CS
Three C declarations: S1 is `char *str1 = "Hello;` followed by the comment `/* Statement S1 */` (the string is never closed on that line); S2 is `char *str2 = "Hello;";`; S3 is `int *str3 = "Hello";`. Which classification is correct?
- S1 and S2 have syntax errors.
- S2 has a lexical error and S3 a syntax error.
- S1 has a lexical error and S3 a semantic error.
- S1 has a syntax error and S3 a semantic error.

### Method 1: Shortcut, which phase notices each problem
1. S1: the lexer reaches the end of the line inside a string literal and cannot form a token. That is a lexical error.
2. S2 is legal: the string literal is `"Hello;"` and the statement ends with its own semicolon.
3. S3 parses fine, but assigning a `char *` value to an `int *` is a type mismatch, found during semantic analysis. **Answer (c).**
4. (a) and (d) call S1 a syntax error, but the parser never gets a valid token stream; (b) blames S2, which is correct C.

### Sources
- [Lesson: Lexing and parsing](/lessons/lexing-and-parsing)

## Q28 | msq | Compilers · LL(1) | c | m=1 neg=0 part=CS
Which statements about LL(1) parsing are true?
- An LL(1) parser uses backtracking.
- An LL(1) grammar must be left-recursive.
- An LL(1) grammar must be left-factored.
- LL(1) parsers are more powerful than SLR parsers.

### Method 1: Shortcut, one token of lookahead decides everything
1. An LL(1) parser picks the production from one lookahead token, so two alternatives that start with the same symbol cannot both be allowed. The grammar must be left-factored. **Answer (c).**
2. Because the choice is always determined, there is no backtracking: (a) false.
3. Left recursion makes a top-down parser loop forever, so an LL(1) grammar must be free of it: (b) false.
4. LL(1) and SLR are incomparable (each handles grammars the other cannot), so neither is "more powerful": (d) false.

### Sources
- [Lesson: Lexing and parsing](/lessons/lexing-and-parsing)
- [LL parser](https://en.wikipedia.org/wiki/LL_parser)

## Q29 | msq | Operating systems · deadlock | a;c | m=1 neg=0 part=CS
Which statements about deadlocks are FALSE?
- The Banker's algorithm is used to prevent deadlocks.
- Deadlock can be prevented by never allowing hold-and-wait.
- In a resource allocation graph an assignment edge goes from a process to a resource.
- A safe state guarantees that all processes can finish without deadlock.

### Method 1: Shortcut, prevention, avoidance and edge directions
1. The Banker's algorithm is deadlock avoidance (it checks each request against a safe state), not prevention. (a) is false.
2. Breaking any one of the four Coffman conditions, hold-and-wait included, prevents deadlock: (b) is true.
3. An assignment edge points from the resource to the process holding it; a request edge points from process to resource. (c) is false.
4. By definition a safe state has an order in which every process can finish: (d) is true. **Answer (a;c).**

### Sources
- [Lesson: Deadlock](/lessons/deadlock)
- [OSTEP: Common concurrency problems](https://pages.cs.wisc.edu/~remzi/OSTEP/threads-bugs.pdf)

## Q30 | msq | Databases · functional dependencies | c;d | m=1 neg=0 part=CS
For attributes P, Q, R, S, which implications about functional dependencies always hold?
- If $PQ \to R$ and $P \to R$, then $Q \to R$.
- If $PQ \to R$, then $P \to R$ or $Q \to R$.
- If $P \to R$ and $Q \to S$, then $PQ \to RS$.
- If $P \to R$, then $PQ \to R$.

### Method 1: Shortcut, Armstrong's axioms and a tiny counterexample
1. (d) is augmentation: adding attributes on the left keeps a dependency true.
2. (c): augment $P \to R$ to $PQ \to RQ$ and $Q \to S$ to $PQ \to S$; by union, $PQ \to RS$. True. **Answer (c;d).**
3. Counterexample for (a) and (b): rows $(P, Q, R) = (1, 1, 1)$ and $(2, 1, 2)$, plus $(1, 2, 2)$. Here $PQ \to R$ holds, $Q \to R$ fails (rows 1 and 2), and $P \to R$ fails (rows 1 and 3), so (b) fails. For (a), the table $(1,1,1), (2,1,2)$ has $PQ \to R$ and $P \to R$ but not $Q \to R$.

### Check it by computer
```python
def fd(rows, lhs, rhs):
    seen = {}
    for r in rows:
        k, v = tuple(r[i] for i in lhs), tuple(r[i] for i in rhs)
        if seen.setdefault(k, v) != v:
            return False
    return True
P, Q, R = 0, 1, 2
t1 = [(1, 1, 1), (2, 1, 2), (1, 2, 2)]
t2 = [(1, 1, 1), (2, 1, 2)]
print(fd(t1, [P, Q], [R]), fd(t1, [P], [R]), fd(t1, [Q], [R]))  # True False False
print(fd(t2, [P, Q], [R]), fd(t2, [P], [R]), fd(t2, [Q], [R]))  # True True False
```

### Sources
- [Lesson: Normal forms](/lessons/normal-forms)
- [Armstrong's axioms](https://en.wikipedia.org/wiki/Armstrong%27s_axioms)

## Q31 | msq | Databases · decomposition | a;b;c | m=1 neg=0 part=CS
Which statements about decomposing a relation are true?
- A dependency-preserving 3NF decomposition always exists.
- A dependency-preserving 1NF decomposition always exists.
- A dependency-preserving BCNF decomposition does not always exist.
- A dependency-preserving 2NF decomposition does not always exist.

### Method 1: Shortcut, 3NF synthesis always works, BCNF sometimes cannot
1. The 3NF synthesis algorithm always gives a lossless, dependency-preserving decomposition: (a) true.
2. A relation (with atomic values) is already in 1NF, so "decompose" it into itself; nothing is lost: (b) true.
3. The classic $R(A, B, C)$ with $AB \to C$ and $C \to B$ has no dependency-preserving BCNF decomposition: (c) true. **Answer (a;b;c).**
4. Any 3NF decomposition is also in 2NF, so a dependency-preserving 2NF decomposition always exists and (d) is false.

### Sources
- [Lesson: Normal forms](/lessons/normal-forms)

## Q32 | num | Calculus · continuity | 3 | m=1 neg=0 part=CS
$f(x) = c_1 e^x - c_2 \ln(1/x)$ for $x > 0$ and $f(x) = 3$ otherwise, with real constants $c_1, c_2$. If $f$ is continuous at $x = 0$, find $c_1 + c_2$.

### Method 1: Shortcut, the logarithm must vanish
1. For $x > 0$, $-c_2 \ln(1/x) = c_2 \ln x$, which goes to $\mp\infty$ as $x \to 0^+$ unless $c_2 = 0$.
2. So $c_2 = 0$, and the right-hand limit is $c_1 e^0 = c_1$.
3. Continuity needs this to equal $f(0) = 3$, so $c_1 = 3$ and $c_1 + c_2 = 3$. **Answer 3.**

### Sources
- [Lesson: Limits, continuity and differentiability](/lessons/limits-continuity-differentiability)

## Q33 | num | Data structures · full binary trees | 11 | m=1 neg=0 part=CS
The height of a binary tree is the number of edges on the longest root-to-leaf path. What is the largest possible height of a full binary tree (every node has 0 or 2 children) with 23 nodes?

### Method 1: Shortcut, a caterpillar tree
1. A full binary tree with $n$ nodes has $(n - 1)/2 = 11$ internal nodes.
2. Height is largest when the internal nodes form a single chain, each with one leaf hanging off and the chain continuing on the other side.
3. Each internal node adds one edge to the longest path, so the height is 11. **Answer 11.**

### Sources
- [Lesson: Trees, BSTs and heaps](/lessons/trees-bst-heaps)

## Q34 | num | Programming · scope and shadowing | 9 | m=1 neg=0 part=CS
In C, `func(int i, int j)` does: if `i < j`, declare a new `int i = 0;` inside that block and loop `while (i < 10) { j += 2; i++; }`; after the block, `printf("%d", i);`. `main` calls `func(9, 10)`. What is printed?

### Method 1: Shortcut, the inner `i` dies with its block
1. $9 < 10$, so the block runs; but `int i = 0;` declares a new variable that hides the parameter.
2. The loop changes only the inner `i` (and `j`). When the block ends, the inner `i` disappears.
3. `printf` sees the parameter `i`, still 9. **Answer 9.**
4. The tempting answer 10 is the inner `i` after the loop, which is out of scope at the print.

### Sources
- [Lesson: C programming and recursion](/lessons/c-programming-and-recursion)

## Q35 | num | Operating systems · deadlock-free resources | 6 | m=1 neg=0 part=CS
Five processes share $k$ instances of a resource R. Each needs at most 2 instances, requests or releases one at a time, and asks for the second only after holding the first. What is the smallest $k$ that makes the system deadlock-free?

### Method 1: Shortcut, give everyone one short of the maximum
1. The worst case: every process holds 1 instance and waits for its second. With $k = 5$ that uses everything and no one can proceed: deadlock.
2. With $k = 6$, after every process holds one instance one more is free, so some process gets its second, finishes and releases both, and the rest follow.
3. In general $k \ge n(m - 1) + 1 = 5 \cdot 1 + 1 = 6$. **Answer 6.**

### Sources
- [Lesson: Deadlock](/lessons/deadlock)

## Q36 | mcq | Computer organisation · IEEE 754 addition | c | m=2 neg=0.66 part=CS
In IEEE 754 single precision, $X$ = `35C00000` and $Y$ = `34A00000` (hexadecimal). What is the bit pattern of $Z = X + Y$ in hexadecimal?
- `35C80000`
- `35CC0000`
- `35E80000`
- `35EC0000`

### Method 1: Shortcut, decode, add, re-encode
1. `35C00000` = 0 01101011 1000...: exponent $107 - 127 = -20$, significand $1.1_2 = 1.5$. So $X = 1.5 \times 2^{-20}$.
2. `34A00000` = 0 01101001 0100...: exponent $105 - 127 = -22$, significand $1.01_2 = 1.25$. So $Y = 1.25 \times 2^{-22} = 0.3125 \times 2^{-20}$.
3. $X + Y = 1.8125 \times 2^{-20} = 1.1101_2 \times 2^{-20}$. The exponent field stays 01101011 and the fraction is 1101000...
4. Bits 0 01101011 1101 000... group as 0011 0101 1110 1000 0..., that is `35E80000`. **Answer (c).**
5. `35C80000` adds $Y$ without shifting it by two places; the others misplace the fraction bits.

### Check it by computer
```python
import struct
f = lambda h: struct.unpack(">f", bytes.fromhex(h))[0]
z = f("35C00000") + f("34A00000")
print(struct.pack(">f", z).hex().upper())  # 35E80000
```

### Sources
- [Lesson: Number representation](/lessons/number-representation)
- [IEEE 754 single precision](https://en.wikipedia.org/wiki/Single-precision_floating-point_format)

## Q37 | mcq | Digital logic · counter design | b | m=2 neg=0.66 part=CS
A 2-bit saturating counter (state $Q_1Q_0$) counts up when $P = 0$ and down when $P = 1$, built from D flip-flops. Its next-state table ($P Q_1 Q_0 \to Q_1^+ Q_0^+$) is: 000→01, 001→10, 010→11, 011→11, 100→00, 101→00, 110→01, 111→10. Which gives $D_1$ and $D_0$?
- $D_1 = PQ_1 + \overline{P}Q_0 + Q_1Q_0$; $D_0 = PQ_0 + \overline{P}Q_1 + Q_1\overline{Q_0}$
- $D_1 = \overline{P}Q_1 + \overline{P}Q_0 + Q_1Q_0$; $D_0 = \overline{P}\,\overline{Q_0} + \overline{P}Q_1 + Q_1\overline{Q_0}$
- $D_1 = \overline{P}\,\overline{Q_1} + \overline{P}Q_0 + Q_1Q_0$; $D_0 = \overline{P}Q_0 + \overline{P}Q_1 + Q_1\overline{Q_0}$
- $D_1 = P\overline{Q_1} + \overline{P}Q_0 + Q_1Q_0$; $D_0 = P\overline{Q_0} + \overline{P}Q_1 + Q_1\overline{Q_0}$

### Method 1: Shortcut, for D flip-flops $D = Q^+$
1. $D_1 = Q_1^+$ is 1 in rows 001, 010, 011 and 111. Grouping: $\overline{P}Q_0$ (001, 011), $\overline{P}Q_1$ (010, 011), $Q_1Q_0$ (011, 111).
2. $D_0 = Q_0^+$ is 1 in rows 000, 010, 011 and 110. Grouping: $\overline{P}\,\overline{Q_0}$ (000, 010), $\overline{P}Q_1$ (010, 011), $Q_1\overline{Q_0}$ (010, 110).
3. That is option (b). **Answer (b).**
4. One row is enough to kill each of the others. Row 000 needs $D_0 = 1$, but (a) gives $D_0 = 0$ there. Row 000 needs $D_1 = 0$, but (c) gives $D_1 = \overline{P}\,\overline{Q_1} = 1$. Row 100 needs $D_1 = 0$, but (d) gives $D_1 = P\overline{Q_1} = 1$.

### Check it by computer
```python
table = {(0,0,0):(0,1),(0,0,1):(1,0),(0,1,0):(1,1),(0,1,1):(1,1),(1,0,0):(0,0),(1,0,1):(0,0),(1,1,0):(0,1),(1,1,1):(1,0)}
n = lambda x: 1 - x
D1 = lambda P, A, B: (n(P) & A) | (n(P) & B) | (A & B)
D0 = lambda P, A, B: (n(P) & n(B)) | (n(P) & A) | (A & n(B))
print(all((D1(*k), D0(*k)) == v for k, v in table.items()))  # True
```

### Sources
- [Lesson: Sequential circuits](/lessons/sequential-circuits)
- [Lesson: Boolean algebra and K-maps](/lessons/boolean-algebra-k-maps)

## Q38 | mcq | Computer organisation · cache tag bits | a | m=2 neg=0.66 part=CS
Physical addresses are 32 bits, the cache holds $2^{23}$ bytes and blocks are 128 bytes. The cache can be direct mapped or $K$-way set associative with $K = 2^L$, $L \in \{1, 2, 3\}$. The tag is $M$ bits for direct mapping and $N$ bits for the set-associative cache. Which is true?
- $N = M + L$
- $N = M - L$
- $N = M + K$
- $N = M - K$

### Method 1: Shortcut, each doubling of ways moves one index bit into the tag
1. Offset: $\log_2 128 = 7$ bits. Lines: $2^{23}/2^7 = 2^{16}$.
2. Direct mapped: index 16 bits, so $M = 32 - 16 - 7 = 9$.
3. $K = 2^L$ ways: $2^{16}/2^L$ sets, index $16 - L$ bits, so $N = 32 - (16 - L) - 7 = 9 + L = M + L$. **Answer (a).**
4. The tag grows by $L = \log_2 K$ bits, not by $K$ itself, so (c) and (d) are wrong; it grows rather than shrinks, so (b) is wrong.

### Sources
- [Lesson: Cache memory](/lessons/cache-memory)

## Q39 | mcq | Programming · recursion on lists | b | m=2 neg=0.66 part=CS
`int getListSize(struct node *head) { if (E1) return 1; return E2; }` should count the nodes of a non-empty singly linked list (each node has `elt` and `next`). Which replacements are correct?
- E1: `head == NULL`; E2: `1 + getListSize(head)`
- E1: `head->next == NULL`; E2: `1 + getListSize(head->next)`
- E1: `head == NULL`; E2: `1 + getListSize(head->next)`
- E1: `head->next == NULL`; E2: `1 + getListSize(head)`

### Method 1: Shortcut, the base case returns 1
1. Returning 1 must mean "this is the last node", so E1 tests `head->next == NULL`.
2. Otherwise count this node and recurse on the rest: `1 + getListSize(head->next)`. **Answer (b).**
3. (a) and (d) recurse on the same node forever. (c) returns 1 for an empty list and counts one extra (a list of 3 nodes gives 4).

### Sources
- [Lesson: Arrays, stacks, queues and lists](/lessons/arrays-stacks-queues-lists)
- [Lesson: C programming and recursion](/lessons/c-programming-and-recursion)

## Q40 | mcq | Data structures · BST insertion order | d | m=2 neg=0.66 part=CS
The integers 1 to 15 are inserted into a binary search tree in some order that produces a complete binary tree. Which element can NEVER be the third one inserted?
- 4
- 2
- 10
- 5

### Method 1: Shortcut, only the top three levels can come early
1. 15 nodes in a complete tree means a perfect tree of height 3: root 8, level 1 holds 4 and 12, level 2 holds 2, 6, 10, 14, and the leaves are the odd numbers.
2. A node can be inserted only after its parent. So the first insert is 8, the second is 4 or 12, and the third is the other of 4 and 12 or a child of the second (2 or 6 under 4, 10 or 14 under 12).
3. The possible third elements are 2, 4, 6, 10, 12 and 14. The leaf 5 sits at depth 3, so it needs three ancestors (8, 4, 6) before it. **Answer (d).**

### Sources
- [Lesson: Trees, BSTs and heaps](/lessons/trees-bst-heaps)

## Q41 | mcq | Algorithms · shortest paths with hop limits | a | m=2 neg=0.66 part=CS
In an undirected graph with integer edge weights and a source $s$, let $d_k(u)$ be the least weight of an $s$-to-$u$ path with at most $k$ edges ($\infty$ if none). S1: $d_{k+1}(u) \le d_k(u)$ for all $k \ge 0$ and all $u$. S2: if edge $(u, v)$ lies on a shortest (least-weight) path from $s$ to $v$, then $d_k(u) \le d_k(v)$ for every $k \ge 0$. Which is true?
- Only S1
- Only S2
- Both S1 and S2
- Neither

### Method 1: Shortcut, more hops can only help; but hops can be short for $v$ and long for $u$
1. S1: every path with at most $k$ edges also has at most $k + 1$, so the minimum over the larger set is no bigger. True.
2. S2 counterexample: edges $s$–$v$ of weight 10, $s$–$a$ of weight 1, $a$–$u$ of weight 1, $u$–$v$ of weight 1. The shortest $s$-to-$v$ path is $s, a, u, v$ (weight 3) and uses edge $(u, v)$.
3. With $k = 1$: $d_1(v) = 10$ (the direct edge) but $d_1(u) = \infty$, so $d_1(u) > d_1(v)$ and S2 fails. **Answer (a).**
4. S2 does hold for $k$ large enough (it then compares true distances), which is why it looks plausible; the trap is the words "for every $k$".

### Check it by computer
```python
INF = float("inf")
E = [("s", "v", 10), ("s", "a", 1), ("a", "u", 1), ("u", "v", 1)]
d = {x: INF for x in "savu"}; d["s"] = 0
for k in range(1, 4):
    nd = dict(d)
    for x, y, w in E:
        nd[y] = min(nd[y], d[x] + w); nd[x] = min(nd[x], d[y] + w)
    d = nd
    print(k, d["u"], d["v"])  # k=1: inf 10
```

### Sources
- [Lesson: MST and shortest paths](/lessons/mst-and-shortest-paths)
- [Bellman-Ford algorithm](https://en.wikipedia.org/wiki/Bellman%E2%80%93Ford_algorithm)

## Q42 | mcq | Compilers · common subexpressions | d | m=2 neg=0.66 part=CS
A control-flow graph (all variables integers): ENTRY → B1 = {`a = b + i`}. B1 branches to B2 = {`a = g * k`; `f = d - f`; `a = c * 4`} and to B3 = {`t = g * k`; `b = c + m`}. Both B2 and B3 flow into B4 = {`x = g * k`; `y = b + i`}, then B4 → B5 = {`z = c + m`} → EXIT. Which expressions in B4 and B5 are redundant (available common subexpressions)?
- B4: {b + i}; B5: {c + m}
- B4: {g * k}; B5: {c + m}
- B4: {g * k, b + i}; B5: { }
- B4: {g * k}; B5: { }

### Method 1: Shortcut, an expression is redundant only if every path computes it and nothing kills it
1. `g * k` is computed in both B2 and B3, and neither `g` nor `k` changes afterwards, so it is available at B4: redundant.
2. `b + i` is computed in B1, but B3 assigns `b`, which kills it on the B3 path. Not available at B4.
3. `c + m` is computed in B3 but not on the path through B2, so it is not available at B5. **Answer (d).**
4. (a) and (c) ignore the redefinition of `b`; (b) ignores the B2 path.

### Sources
- [Lesson: Code optimisation and data flow](/lessons/code-optimisation-data-flow)
- [Available expression](https://en.wikipedia.org/wiki/Available_expression)

## Q43 | mcq | Databases · relational calculus to algebra | b | m=2 neg=0.66 part=CS
Relations $R(P, Q)$ and $S(X, Y)$. Expression $E = \{\langle u \rangle \mid \exists v\, \exists w\, (\langle u, v \rangle \in R \wedge \langle v, w \rangle \in S)\}$. Which relational-algebra expression is equivalent to $E$?
- $\Pi_P(R \bowtie_{R.P = S.X} S)$
- $\Pi_P(S \bowtie_{S.X = R.Q} R)$
- $\Pi_P(R \bowtie_{R.P = S.Y} S)$
- $\Pi_P(S \bowtie_{S.Y = R.Q} R)$

### Method 1: Shortcut, read off which attributes are shared
1. $\langle u, v \rangle \in R$ means $u$ is a $P$ value and $v$ the matching $Q$ value.
2. $\langle v, w \rangle \in S$ puts the same $v$ in $S$'s first column $X$. So the join condition is $R.Q = S.X$ and we keep $P$.
3. $\Pi_P(S \bowtie_{S.X = R.Q} R)$; the order of the two join operands does not matter. **Answer (b).**
4. (a) and (c) join on $P$, the output column; (d) matches $v$ with $S$'s second column.

### Sources
- [Lesson: Relational algebra and SQL](/lessons/relational-algebra-and-sql)

## Q44 | mcq | Computer networks · TCP slow start | b | m=2 neg=0.66 part=CS
A TCP sender has just opened a connection. The slow-start threshold is 10000 segments, the round-trip time is fixed at 1 ms, the sender always has data, segments are numbered from 1 and none is lost. If $t$ is the time (in ms) at which segment 2000 starts to be sent, which holds?
- $9 \le t < 10$
- $10 \le t < 11$
- $11 \le t < 12$
- $12 \le t < 13$

### Method 1: Shortcut, the window doubles every RTT
1. Slow start begins with a window of 1 segment (the usual assumption) and doubles each RTT while below the threshold, which here is never reached.
2. In the RTT starting at time $j$ ms the sender sends $2^j$ segments, so by the end of that round it has sent $2^{j+1} - 1$.
3. After the round at $t = 9$: $2^{10} - 1 = 1023$ segments. The round starting at $t = 10$ sends segments 1024 to 2047, which includes 2000. **Answer (b).**
4. Starting at 1 versus 0 is the usual slip: it moves the answer by one round.

### Check it by computer
```python
sent, t, cwnd = 0, 0, 1
while sent + cwnd < 2000:
    sent += cwnd; t += 1; cwnd *= 2
print(t, sent + 1, sent + cwnd)  # 10 1024 2047
```

### Sources
- [Lesson: Computer networks](/lessons/computer-networks)
- [RFC 5681: TCP congestion control](https://www.rfc-editor.org/rfc/rfc5681)

## Q45 | mcq | Computer networks · sliding window | b | m=2 neg=0.66 part=CS
A lossless link runs a sliding-window protocol with a window of $W$ frames. Each frame is 1000 bits (header included), the bandwidth is 100 kbps ($1\text{k} = 10^3$), the one-way propagation delay is 100 ms, and processing and ACK transmission times are zero. What is the smallest $W$ for 100% utilisation?
- 10
- 21
- 20
- 11

### Method 1: Shortcut, keep the pipe full for one cycle
1. Transmission time of a frame: $1000 / 10^5 = 10$ ms.
2. The first ACK returns after $10 + 2 \times 100 = 210$ ms.
3. To keep sending all that time the sender needs $210 / 10 = 21$ frames in flight. **Answer (b).**
4. 20 forgets the frame's own transmission time; 10 and 11 use only the one-way delay.

### Sources
- [Lesson: Data link layer](/lessons/data-link-layer)
- [Sliding window protocol](https://en.wikipedia.org/wiki/Sliding_window_protocol)

## Q46 | msq | Calculus · piecewise behaviour at a kink | a;c;d | m=2 neg=0 part=CS
$f(x) = \left(\frac{|x|}{2} - x\right)\left(x - \frac{|x|}{2}\right)$ for real $x$. Which statements are true?
- $f$ has a local maximum.
- $f$ has a local minimum.
- $f'$ is continuous on $\mathbb{R}$.
- $f'$ is not differentiable on all of $\mathbb{R}$.

### Method 1: Shortcut, it is minus a square
1. $f(x) = -\left(x - \frac{|x|}{2}\right)^2$. For $x \ge 0$ this is $-\left(\frac{x}{2}\right)^2 = -\frac{x^2}{4}$; for $x < 0$ it is $-\left(\frac{3x}{2}\right)^2 = -\frac{9x^2}{4}$.
2. $f \le 0$ with $f(0) = 0$, so 0 is a local (indeed global) maximum and there is no local minimum: (a) true, (b) false.
3. $f'(x) = -x/2$ for $x > 0$ and $-9x/2$ for $x < 0$; both tend to 0 and $f'(0) = 0$, so $f'$ is continuous: (c) true.
4. The slope of $f'$ jumps from $-9/2$ to $-1/2$ at 0, so $f'$ is not differentiable there, and hence not differentiable on all of $\mathbb{R}$: (d) true. **Answer (a;c;d).**

### Plot
{"x":[-2,2],"y":[-4,0.5],"fns":[{"f":"-Math.pow(x-Math.abs(x)/2,2)","label":"f(x)"}],"note":"An upside-down parabola that is steeper on the left: a peak at 0 with a kink in the curvature."}

### Sources
- [Lesson: Maxima and minima](/lessons/maxima-and-minima)
- [Lesson: Limits, continuity and differentiability](/lessons/limits-continuity-differentiability)

## Q47 | msq | Graph theory · vertex cover | a | m=2 neg=0 part=CS
In a simple undirected graph the smallest vertex cover has size $k$, and $S$ is any vertex cover of size $k$. Which condition on a vertex $v$ always forces $v \in S$?
- The degree of $v$ is at least $k + 1$.
- $v$ lies on a path of length $k + 1$.
- $v$ lies on a cycle of length $k + 1$.
- $v$ belongs to a clique of size $k$.

### Method 1: Shortcut, leaving $v$ out costs all its neighbours
1. If $v \notin S$, every edge at $v$ must be covered by its other end, so all of $v$'s neighbours are in $S$.
2. With degree at least $k + 1$ that needs $k + 1$ vertices, more than $|S| = k$. So $v \in S$. **Answer (a).**
3. Counterexamples for the rest. (b): the path $a, b, c$ has $k = 1$ and $S = \{b\}$; $a$ lies on a path of length 2 but is not in $S$. (c): a triangle has $k = 2$, and the cover $\{x, y\}$ leaves out the third vertex, which lies on a cycle of length 3. (d): in the same triangle every vertex is in a clique of size 2 (an edge), yet one vertex is left out.

### Sources
- [Lesson: Graph theory](/lessons/graph-theory)
- [Vertex cover](https://en.wikipedia.org/wiki/Vertex_cover)

## Q48 | msq | Digital logic · minimal SOP | b;d | m=2 neg=0 part=CS
$F(P, Q, R, S) = \sum m(1, 2, 3, 4, 5, 7, 10, 12, 13, 14)$. Which are minimal sum-of-products forms of $F$?
- $\overline{P}S + Q\overline{R} + \overline{P}\,\overline{Q}R + \overline{Q}R\overline{S}$
- $\overline{P}S + Q\overline{R} + \overline{P}\,\overline{Q}R + PR\overline{S}$
- $\overline{P}S + Q\overline{R} + PQ\overline{S} + PR\overline{S}$
- $\overline{P}S + Q\overline{R} + PQ\overline{S} + \overline{Q}R\overline{S}$

### Method 1: Shortcut, essential primes first, then two ways to finish
1. On the K-map, $\overline{P}S$ (1, 3, 5, 7) and $Q\overline{R}$ (4, 5, 12, 13) are essential. They leave minterms 2, 10 and 14 uncovered.
2. Minterm 2 needs $\overline{P}\,\overline{Q}R$ (2, 3) or $\overline{Q}R\overline{S}$ (2, 10); minterm 14 needs $PR\overline{S}$ (10, 14) or $PQ\overline{S}$ (12, 14); minterm 10 must also be covered.
3. Two 4-term covers work: $\overline{P}\,\overline{Q}R + PR\overline{S}$ (covers 2, 10, 14) and $\overline{Q}R\overline{S} + PQ\overline{S}$ (also 2, 10, 14). These are (b) and (d). **Answer (b;d).**
4. (a) never covers 14, and (c) never covers 2.

### Check it by computer
```python
from itertools import product
ms = {1, 2, 3, 4, 5, 7, 10, 12, 13, 14}
n = lambda x: not x
opts = {
 "a": lambda P,Q,R,S: (n(P) and S) or (Q and n(R)) or (n(P) and n(Q) and R) or (n(Q) and R and n(S)),
 "b": lambda P,Q,R,S: (n(P) and S) or (Q and n(R)) or (n(P) and n(Q) and R) or (P and R and n(S)),
 "c": lambda P,Q,R,S: (n(P) and S) or (Q and n(R)) or (P and Q and n(S)) or (P and R and n(S)),
 "d": lambda P,Q,R,S: (n(P) and S) or (Q and n(R)) or (P and Q and n(S)) or (n(Q) and R and n(S)),
}
for k, f in opts.items():
    got = {8*P + 4*Q + 2*R + S for P, Q, R, S in product((0, 1), repeat=4) if f(P, Q, R, S)}
    print(k, got == ms)  # a False, b True, c False, d True
```

### Sources
- [Lesson: Boolean algebra and K-maps](/lessons/boolean-algebra-k-maps)

## Q49 | msq | Algorithms · MST properties | a;d | m=2 neg=0 part=CS
$G$ is a simple undirected graph with distinct edge weights. Which statements about minimum spanning trees are true?
- In every cycle, the heaviest edge of the cycle is in no MST.
- In every cycle, the lightest edge of the cycle is in every MST.
- For every vertex, the heaviest edge at that vertex is in no MST.
- For every vertex, the lightest edge at that vertex is in every MST.

### Method 1: Shortcut, the cycle property and the cut property
1. Cycle property: the unique heaviest edge of a cycle can be swapped out for a lighter edge of the same cycle, so it is never in an MST. (a) true.
2. Cut property: the cut separating one vertex $v$ from the rest is crossed only by $v$'s edges, and the lightest edge across any cut is in every MST. (d) true. **Answer (a;d).**
3. (b) fails when the lightest edge of one cycle is the heaviest edge of another. Take edges $ca = 1$, $ab = 2$, $bc = 3$, $cd = 4$, $db = 5$. In the cycle $b, c, d$ the lightest edge is $bc = 3$, but $bc$ is the heaviest edge of the cycle $a, b, c$, so by (a) it is in no MST.
4. (c) fails for a leaf: a vertex of degree 1 has its only edge in every spanning tree, even though it is also its heaviest edge.

### Check it by computer
```python
edges = [(2, "a", "b"), (3, "b", "c"), (1, "c", "a"), (4, "c", "d"), (5, "d", "b")]
parent = {v: v for v in "abcd"}
def find(v):
    while parent[v] != v:
        v = parent[v]
    return v
mst = []
for w, u, v in sorted(edges):
    if find(u) != find(v):
        parent[find(u)] = find(v); mst.append((u, v, w))
print(mst)  # bc (weight 3) is missing although it is the lightest edge of cycle b, c, d
```

### Sources
- [Lesson: MST and shortest paths](/lessons/mst-and-shortest-paths)
- [Minimum spanning tree](https://en.wikipedia.org/wiki/Minimum_spanning_tree)

## Q50 | msq | Algorithms · DFS on a DAG | b;d | m=2 neg=0 part=CS
DFS is run on a directed acyclic graph with the usual clock: `Explore(v)` marks $v$, sets $d[v] = $ ++t, explores every unmarked out-neighbour, then sets $f[v] = $ ++t; the outer loop calls `Explore` on every still-unmarked vertex. For an edge $(u, v)$ of the DAG, which orderings can NEVER occur?
- $d[u] < d[v] < f[v] < f[u]$
- $d[v] < d[u] < f[u] < f[v]$
- $d[v] < f[v] < d[u] < f[u]$
- $d[u] < d[v] < f[u] < f[v]$

### Method 1: Shortcut, intervals nest or are disjoint, and a DAG has no back edges
1. By the parenthesis theorem, two DFS intervals $[d, f]$ are either nested or disjoint. (d) has them overlapping without nesting, so it never happens.
2. (b) nests $u$ inside $v$: $u$ is a descendant of $v$, so there is a path $v \to \dots \to u$. Together with the edge $u \to v$ that is a cycle, impossible in a DAG.
3. (a) is a tree or forward edge, and (c) is a cross edge to a vertex already finished; both happen in DAGs. **Answer (b;d).**
4. The useful corollary: in a DAG every edge has $f[u] > f[v]$, which is why sorting by finishing time gives a topological order.

### Sources
- [Lesson: Graph traversals](/lessons/graph-traversals)
- [MIT OCW 6.006: Depth-first search](https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/)

## Q51 | msq | Theory of computation · closure | c | m=2 neg=0 part=CS
$L_1$ and $L_2$ are languages over a finite alphabet, and both $L_1 \cap L_2$ and $L_2$ are regular. Which statements always hold?
- $L_1$ is regular.
- $L_1 \cup L_2$ is regular.
- $L_2$ is context-free.
- $L_1$ is context-free.

### Method 1: Shortcut, choose $L_2$ empty
1. Take $L_2 = \emptyset$. Then $L_1 \cap L_2 = \emptyset$ is regular whatever $L_1$ is, and $L_1 \cup L_2 = L_1$.
2. Let $L_1$ be undecidable (for example the halting problem's language). Then (a), (b) and (d) all fail.
3. $L_2$ is regular, and every regular language is context-free, so (c) always holds. **Answer (c).**

### Sources
- [Lesson: Pumping lemma and closure](/lessons/pumping-lemma-and-closure)

## Q52 | msq | Theory of computation · counting letters | b;d | m=2 neg=0 part=CS
Grammar $G$: $S \to abaABAbba$, $A \to aaBBAb \mid bBabaa$, $B \to aBb \mid ab$. Let $n_1(s)$ and $n_2(s)$ be the numbers of $a$s and $b$s in $s$. Which are true?
- Some $s \in L(G)$ has $n_1(s) < n_2(s)$.
- Every $s \in L(G)$ has $n_1(s) \ge n_2(s)$.
- Some $s \in L(G)$ has $n_1(s) > 2n_2(s)$.
- Every $s \in L(G)$ has $n_1(s) \le 2n_2(s)$.

### Method 1: Shortcut, track $a$ minus $b$
1. $B$ always gives equal numbers of $a$s and $b$s (each rule adds one of each).
2. $A \to bBabaa$ adds 3 $a$s and 2 $b$s beyond $B$: a surplus of $+1$. $A \to aaBBAb$ adds 2 $a$s and 1 $b$: $+1$ more, then another $A$. So every $A$ has $a - b \ge 1$.
3. $S \to abaABAbba$: the terminals $aba$ and $bba$ have 3 $a$s and 3 $b$s, so $n_1 - n_2 \ge 2$ always. (b) true, (a) false.
4. For (d): in every rule the $a$s never exceed twice the $b$s (counting $B$ as balanced: $aaBBAb$ adds $2 \le 2 \cdot 1$, $bBabaa$ adds $3 \le 2 \cdot 2$, $S$'s own letters $3 \le 2 \cdot 3$). So $n_1 \le 2n_2$ always: (d) true and (c) false. **Answer (b;d).**

### Check it by computer
```python
import random
def gen(sym, depth=0):
    rules = {"S": ["abaABAbba"], "A": ["aaBBAb", "bBabaa"], "B": ["aBb", "ab"]}
    if sym not in rules:
        return sym
    opts = rules[sym] if depth < 6 else rules[sym][-1:]
    return "".join(gen(c, depth + 1) for c in random.choice(opts))
random.seed(1)
words = [gen("S") for _ in range(2000)]
print(all(w.count("a") >= w.count("b") for w in words), all(w.count("a") <= 2 * w.count("b") for w in words))
```

### Sources
- [Lesson: Context-free grammars and PDAs](/lessons/context-free-grammars-pda)

## Q53 | msq | Compilers · syntax-directed definitions | a;b;d | m=2 neg=0 part=CS
Start symbol $D$; terminals `int`, `float`, `id`; `put(id.entry, type)` records a type in the symbol table. SDD1 (grammar G1): $D \to T\,V$ {D.type = T.type; V.type = T.type}; $T \to$ int {T.type = int}; $T \to$ float {T.type = float}; $V \to V_1\,$id {V1.type = V.type; put(id.entry, V.type)}; $V \to$ id {put(id.entry, V.type)}. SDD2 (grammar G2): $D \to D_1\,$id {D.type = D1.type; put(id.entry, D1.type)}; $D \to T\,$id {D.type = T.type; put(id.entry, T.type)}; $T \to$ int / float as before. $P$ and $Q$ are the languages of G1 and G2. Which are true?
- $P$ and $Q$ are the same language.
- SDD2 is S-attributed and uses only synthesized attributes.
- SDD1 is L-attributed and uses only inherited attributes.
- SDD1 and SDD2 add the same entries to the symbol table.

### Method 1: Shortcut, classify each attribute
1. Both grammars generate a type keyword followed by one or more `id`s, so $P = Q$: (a) true.
2. In SDD2 every attribute (D.type, T.type) is computed from children only: synthesized, so SDD2 is S-attributed. (b) true.
3. SDD1 passes V.type down from the parent (inherited), but D.type and T.type are computed from children (synthesized). So it is L-attributed but not "only inherited": (c) false.
4. Both record every `id` with the declared type, so the symbol tables end up the same: (d) true. **Answer (a;b;d).**

### Sources
- [Lesson: Intermediate code generation](/lessons/intermediate-code-generation)
- [Attribute grammar](https://en.wikipedia.org/wiki/Attribute_grammar)

## Q54 | msq | Operating systems · TLB, page table, cache | b;c | m=2 neg=0 part=CS
A cache is indexed and tagged by physical address, and when a page is evicted from memory its cache blocks are invalidated. Which sequences of events can NEVER happen for one memory access?
- TLB miss, page table hit, cache hit
- TLB hit, page table miss, cache hit
- TLB miss, page table miss, cache hit
- TLB miss, page table miss, cache miss

### Method 1: Shortcut, follow the lookup order
1. A TLB hit gives the frame number at once; the page table is not even consulted, and the TLB holds only pages that are in memory. So "TLB hit, page table miss" is impossible: (b) never happens.
2. A page table miss is a page fault: the page is not in memory, and its cache blocks were invalidated when it left. So the cache cannot hit: (c) never happens. **Answer (b;c).**
3. (a) is the normal path after a TLB miss, and (d) is a page fault followed by loading the data, which naturally misses in the cache.

### Sources
- [Lesson: Cache memory](/lessons/cache-memory)
- [OSTEP: Paging and TLBs](https://pages.cs.wisc.edu/~remzi/OSTEP/vm-tlbs.pdf)

## Q55 | msq | Graph theory · bipartite testing | b;c | m=2 neg=0 part=CS
A graph is 2-colourable if its vertices can be coloured 0 or 1 with the ends of every edge different. Which statements are true?
- A 2-colourable graph may contain cycles of odd length.
- A 2-colourable graph may contain cycles of even length.
- With adjacency lists, an optimal test for 2-colourability runs in $\Theta(|V| + |E|)$.
- With adjacency lists, an optimal test for 2-colourability runs in $\Theta(|E| \log |V|)$.

### Method 1: Shortcut, bipartite means no odd cycle
1. Colours must alternate around a cycle, which is possible only for even lengths. So odd cycles are forbidden (a false) and even cycles are allowed, as in a square (b true).
2. BFS or DFS colouring each vertex opposite to its parent, and checking every edge, takes $\Theta(|V| + |E|)$; no algorithm can avoid reading the whole input. (c) true and (d) false. **Answer (b;c).**

### Sources
- [Lesson: Graph traversals](/lessons/graph-traversals)
- [Bipartite graph](https://en.wikipedia.org/wiki/Bipartite_graph)

## Q56 | msq | Computer networks · CIDR allocation | a;b;c | m=2 neg=0 part=CS
An ISP owns 202.16.0.0/15 and must give a client a block of 6000 addresses using CIDR. Which blocks can it assign?
- 202.16.0.0/19
- 202.17.64.0/19
- 202.16.32.0/19
- 202.17.24.0/19

### Method 1: Shortcut, size and alignment
1. 6000 addresses need $2^{13} = 8192$ (since $2^{12} = 4096$ is too small), so a /19 block.
2. A /19 block must start on a multiple of 8192 addresses, so its third octet must be a multiple of 32 (0, 32, 64, ...).
3. 202.16.0.0, 202.17.64.0 and 202.16.32.0 qualify and lie inside 202.16.0.0 to 202.17.255.255. **Answer (a;b;c).**
4. 202.17.24.0 has third octet 24, not a multiple of 32, so it is not a valid /19 block.

### Check it by computer
```python
import ipaddress
isp = ipaddress.ip_network("202.16.0.0/15")
for b in ("202.16.0.0/19", "202.17.64.0/19", "202.16.32.0/19", "202.17.24.0/19"):
    try:
        n = ipaddress.ip_network(b)
        print(b, n.subnet_of(isp) and n.num_addresses >= 6000)
    except ValueError:
        print(b, "not a valid block")
```

### Sources
- [Lesson: IP subnetting](/lessons/ip-subnetting)

## Q57 | num | Combinatorics · matchings in a path | 34 | m=2 neg=0 part=CS
$G$ is a path on 8 vertices. How many matchings (sets of edges, no two sharing a vertex, the empty set included) does $G$ have?

### Method 1: Shortcut, Fibonacci
1. Let $M_n$ be the count for a path on $n$ vertices. Either the last vertex is unmatched ($M_{n-1}$ ways) or it is matched to its neighbour ($M_{n-2}$ ways).
2. $M_1 = 1$, $M_2 = 2$, then $3, 5, 8, 13, 21, 34$. So $M_8 = 34$. **Answer 34.**

### Check it by computer
```python
from itertools import combinations
E = [(i, i + 1) for i in range(7)]
print(sum(1 for r in range(5) for S in combinations(E, r) if len({v for e in S for v in e}) == 2 * r))  # 34
```

### Sources
- [Lesson: Counting and recurrences](/lessons/counting-and-recurrences)

## Q58 | num | Probability · expectation | 4.24..4.26 | m=2 neg=0 part=CS
$X$ takes values 1 to 8 with $P(X = 1) = P(X = 2) = P(X = 5) = P(X = 7) = 1/6$ and $P(X = 3) = P(X = 4) = P(X = 6) = P(X = 8) = 1/12$. Find $E[X]$ to two decimal places.

### Method 1: Shortcut, group by probability
1. $\frac{1}{6}(1 + 2 + 5 + 7) = \frac{15}{6} = 2.5$.
2. $\frac{1}{12}(3 + 4 + 6 + 8) = \frac{21}{12} = 1.75$.
3. $E[X] = 4.25$. **Answer 4.25** (the key accepts 4.24 to 4.26).

### Sources
- [Lesson: Random variables and distributions](/lessons/random-variables-and-distributions)

## Q59 | num | Operating systems · disk access time | 77.3 | m=2 neg=0 part=CS
A disk spins at 15000 rpm, moving the head between adjacent tracks takes 1 ms, the head starts at track 0, each track has 400 sectors of 1024 bytes. We read 10 randomly placed sectors on each of tracks 5, 12 and 7, in that order. What is the total time in ms, to one decimal place?

### Method 1: Shortcut, seek + rotational latency + transfer
1. One rotation takes $60000 / 15000 = 4$ ms, so the average rotational latency is 2 ms and one sector passes in $4 / 400 = 0.01$ ms.
2. Seeks: $0 \to 5$, $5 \to 12$, $12 \to 7$ cost $5 + 7 + 5 = 17$ ms.
3. Each of the 30 random sectors costs $2 + 0.01 = 2.01$ ms, so $30 \times 2.01 = 60.3$ ms.
4. Total $17 + 60.3 = 77.3$ ms. **Answer 77.3.**

### Sources
- [Lesson: CPU and disk scheduling](/lessons/cpu-and-disk-scheduling)

## Q60 | num | Computer organisation · structural hazards | 95 | m=2 neg=0 part=CS
A pipeline has a 1 ns clock and negligible latch delay. A 100-instruction program contains: 15 LOAD (EX takes 1.8 ns), 10 IMUL (1.5 ns), 5 IDIV (2.5 ns), 10 FADD (1.7 ns), 5 FSUB (1.7 ns), 15 FMUL (2.8 ns), 5 FDIV (3.2 ns), and 35 other instructions (under 1.0 ns). The EX stage handles one instruction at a time. How many clock cycles does the pipeline stall because of structural hazards in EX?

### Method 1: Shortcut, extra cycles per instruction
1. An instruction whose EX takes $t$ ns holds EX for $\lceil t \rceil$ cycles and stalls the next one for $\lceil t \rceil - 1$ cycles.
2. LOAD 1 each, IMUL 1, IDIV 2, FADD 1, FSUB 1, FMUL 2, FDIV 3; the others 0.
3. Total $15(1) + 10(1) + 5(2) + 10(1) + 5(1) + 15(2) + 5(3) = 15 + 10 + 10 + 10 + 5 + 30 + 15 = 95$. **Answer 95.**

### Check it by computer
```python
import math
mix = [(1.8, 15), (1.5, 10), (2.5, 5), (1.7, 10), (1.7, 5), (2.8, 15), (3.2, 5), (0.9, 35)]
print(sum((math.ceil(t) - 1) * m for t, m in mix))  # 95
```

### Sources
- [Lesson: Pipelining and hazards](/lessons/pipelining-hazards)

## Q61 | num | Programming · nested recursion | 65536 | m=2 neg=0 part=CS
`bar(n)` returns 0 if `n == 1`, else `1 + bar(n/2)` (integer division). `foo(n)` returns 1 if `n == 1`, else `1 + foo(bar(n))`. What is the smallest positive $n$ with `foo(n) == 5`?

### Method 1: Shortcut, bar is the floor of log base 2
1. `bar(n)` halves until it reaches 1, counting steps: `bar(n)` $= \lfloor \log_2 n \rfloor$.
2. So `foo` counts how many times you can apply $\lfloor \log_2 \rfloor$ before reaching 1, plus one: foo(1) = 1, foo(2) = 2, foo(4) = 3, foo(16) = 4, and these are the smallest arguments for each value.
3. foo(n) = 5 needs $\lfloor \log_2 n \rfloor = 16$ at least, and the smallest such $n$ is $2^{16} = 65536$. **Answer 65536.**

### Check it by computer
```python
def bar(n): return 0 if n == 1 else 1 + bar(n // 2)
def foo(n): return 1 if n == 1 else 1 + foo(bar(n))
print(next(n for n in range(1, 10**6) if foo(n) == 5))  # 65536
```

### Sources
- [Lesson: C programming and recursion](/lessons/c-programming-and-recursion)

## Q62 | num | Data structures · BST traversals | 7 | m=2 neg=0 part=CS
The preorder traversal of a binary search tree is 50, 25, 13, 40, 30, 47, 75, 60, 70, 80, 77. At which position (counting from 1) does 60 appear in its postorder traversal?

### Method 1: Shortcut, rebuild the tree from the preorder
1. Root 50; left subtree keys below 50: 25, 13, 40, 30, 47; right subtree: 75, 60, 70, 80, 77.
2. Left: 25 with left child 13 and right child 40 (children 30 and 47). Right: 75 with left child 60 (right child 70) and right child 80 (left child 77).
3. Postorder: 13, 30, 47, 40, 25, 70, 60, 77, 80, 75, 50. 60 is 7th. **Answer 7.**

### Check it by computer
```python
def post(pre):
    if not pre: return []
    r = pre[0]
    return post([x for x in pre[1:] if x < r]) + post([x for x in pre[1:] if x > r]) + [r]
p = post([50, 25, 13, 40, 30, 47, 75, 60, 70, 80, 77])
print(p, p.index(60) + 1)  # position 7
```

### Sources
- [Lesson: Trees, BSTs and heaps](/lessons/trees-bst-heaps)

## Q63 | num | Operating systems · fork | 4 | m=2 neg=0 part=CS
In C: `for (i = 0; i < 3; i++) { if (fork() == 0) continue; break; } printf("Hello!");` Assume every `fork()` succeeds. How many times is "Hello!" printed in total?

### Method 1: Shortcut, a chain, not a tree
1. At each pass the parent breaks out of the loop at once and prints; only the child goes on to the next pass.
2. So pass 0 makes one child, which at pass 1 makes one child, which at pass 2 makes one child; that last child leaves the loop when $i$ reaches 3.
3. Processes: the original plus 3 children, each printing once: 4. **Answer 4.**
4. The tempting 8 is $2^3$, which would be right only if both parent and child kept looping.

### Sources
- [Lesson: Processes and threads](/lessons/processes-and-threads)

## Q64 | num | Operating systems · FCFS scheduling | 9.5 | m=2 neg=0 part=CS
One CPU uses FCFS. Type A processes need 6 s of CPU and arrive at $t$ = 10, 20, 30, 40, 50 s; type C processes need 8 s and arrive at $t$ = 11, 22, 33, 44, 55 s. Find the average waiting time over all 10 processes, to one decimal place.

### Method 1: Shortcut, run the queue
1. Start and finish times: A1 10 to 16, C1 16 to 24, A2 24 to 30, C2 30 to 38, A3 38 to 44, C3 44 to 52, A4 52 to 58, C4 58 to 66, A5 66 to 72, C5 72 to 80.
2. Waiting time = start minus arrival: 0, 5, 4, 8, 8, 11, 12, 14, 16, 17. Their sum is 95.
3. Average $95 / 10 = 9.5$ s. **Answer 9.5.**

### Check it by computer
```python
jobs = sorted([(10 * k, 6) for k in range(1, 6)] + [(11 * k, 8) for k in range(1, 6)])
t, waits = 0, []
for arrive, burst in jobs:
    start = max(t, arrive); waits.append(start - arrive); t = start + burst
print(sum(waits) / len(waits))  # 9.5
```

### Sources
- [Lesson: CPU and disk scheduling](/lessons/cpu-and-disk-scheduling)

## Q65 | num | Databases · superkeys | 6 | m=2 neg=0 part=CS
Relation $R(A, B, C, D)$ has exactly two candidate keys, $\{A, B\}$ and $\{A, C\}$. How many superkeys does it have?

### Method 1: Shortcut, inclusion-exclusion
1. Superkeys containing $AB$: add any subset of $\{C, D\}$, 4 sets. Containing $AC$: any subset of $\{B, D\}$, 4 sets.
2. Containing both, i.e. $ABC$: any subset of $\{D\}$, 2 sets.
3. Total $4 + 4 - 2 = 6$. **Answer 6.**

### Check it by computer
```python
from itertools import combinations
attrs = "ABCD"
print(sum(1 for r in range(5) for s in combinations(attrs, r) if {"A", "B"} <= set(s) or {"A", "C"} <= set(s)))  # 6
```

### Sources
- [Lesson: Normal forms](/lessons/normal-forms)

