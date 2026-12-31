---
id: gate-2022-cs
exam: gate
year: 2022
subject: Computer Science and Information Technology
title: GATE 2022, Computer Science and Information Technology
paper: https://gate2026.iitg.ac.in/doc/download/2022/cs_2022.pdf
source: official
status: verified
key: Every answer was checked against the CS answer key of GATE 2022 (organised by IIT Kharagpur), kept on the official GATE downloads page (https://gate2026.iitg.ac.in/doc/download/Answer_keys2022/cs_2022.pdf, listed on https://gate2026.iitg.ac.in/download.html).
marking: 65 questions for 100 marks in 3 hours (GATE 2022 had a single CS paper). General Aptitude (Q1 to Q10) carries 15 marks and the CS part (Q11 to Q65) 85 marks. A wrong MCQ loses 1/3 of a mark (1-mark questions) or 2/3 (2-mark questions, shown here as 0.66); MSQ and numerical-answer questions have no negative marks and no partial credit.
notes: Questions are restated in our own words; open the official paper for the exact wording and the figures. Options are listed in the paper's order, so (a) here is the paper's (A). Figures are described in words or redrawn.
---

## Q1 | mcq | General aptitude · homophones | d | m=1 neg=0.33 part=GA
Fill both blanks: "The ___ is too high for it to be considered ___."
- fair / fare
- faer / fair
- fare / fare
- fare / fair

### Method 1: Shortcut, which word is a price and which a judgement
1. Something that can be "too high" is a price: a **fare** (the money paid for a journey).
2. A price is then judged reasonable or just: **fair**. So the sentence reads "The fare is too high for it to be considered fair." **Answer (d).**
3. (a) swaps the two words, (b) uses "faer", which is not an English word, and (c) repeats "fare", which makes no sense in the second blank.

### Sources
- [Lesson: Verbal ability and grammar](/lessons/verbal-ability-grammar)
- [Cambridge Dictionary: fare](https://dictionary.cambridge.org/dictionary/english/fare)

## Q2 | mcq | General aptitude · area under a step graph | c | m=1 neg=0.33 part=GA
On $[0, 1]$, $y(x) = 2$ for $0 \le x < \tfrac13$, $y(x) = 3$ for $\tfrac13 \le x < \tfrac34$ and $y(x) = 1$ for $\tfrac34 \le x \le 1$. Find the area under the graph of $y$ over $[0, 1]$.
- $\tfrac56$
- $\tfrac65$
- $\tfrac{13}{6}$
- $\tfrac{6}{13}$

### Method 1: Shortcut, add three rectangles
1. Each piece is a rectangle: height times width.
2. $2 \times \tfrac13 = \tfrac{8}{12}$, then $3 \times (\tfrac34 - \tfrac13) = 3 \times \tfrac{5}{12} = \tfrac{15}{12}$, then $1 \times \tfrac14 = \tfrac{3}{12}$.
3. Total $\tfrac{26}{12} = \tfrac{13}{6}$. **Answer (c).**
4. A quick sense check: the height is between 1 and 3 across a width of 1, so the area must lie between 1 and 3. Only $\tfrac{13}{6} \approx 2.17$ does; (a), (b) and (d) are all too small or are reciprocals.

### Check it by computer
```python
from fractions import Fraction as F
print(2*F(1,3) + 3*(F(3,4)-F(1,3)) + 1*F(1,4))
```

### Sources
- [Lesson: Integration techniques](/lessons/integration-techniques)

## Q3 | mcq | General aptitude · roots of a quadratic | d | m=1 neg=0.33 part=GA
$r$ is a root of $x^2 + 2x + 6 = 0$. Find $(r+2)(r+3)(r+4)(r+5)$.
- 51
- $-51$
- 126
- $-126$

### Method 1: Shortcut, pair the outer and inner factors
1. Pair them so the products share $r^2 + 7r$: $(r+2)(r+5) = r^2 + 7r + 10$ and $(r+3)(r+4) = r^2 + 7r + 12$.
2. Since $r^2 = -2r - 6$, these become $5r + 4$ and $5r + 6$.
3. Their product is $25r^2 + 50r + 24 = 25(r^2 + 2r) + 24 = 25(-6) + 24 = -126$. **Answer (d).**
4. The roots are complex, but the answer is real because the expression is symmetric in a way that only uses $r^2 + 2r = -6$. A sign slip gives 126, the trap in (c).

### Check it by computer
```python
import numpy as np
r = np.roots([1, 2, 6])[0]
v = (r+2)*(r+3)*(r+4)*(r+5)
print(round(v.real, 6), round(abs(v.imag), 6))
```

### Sources
- [Lesson: Complex numbers and quadratics](/lessons/complex-numbers-quadratics)

## Q4 | mcq | General aptitude · logical statements | a | m=1 neg=0.33 part=GA
A class has at least one student. Statements: (1) All students are inquisitive. (2) Some students are inquisitive. (3) No student is inquisitive. (4) Some students are not inquisitive. Which pair can never be true together?
- (1) and (3)
- (1) and (2)
- (2) and (4)
- (3) and (4)

### Method 1: Shortcut, test each pair with a small class
1. If (1) holds, every student is inquisitive; with at least one student, that contradicts (3). So (1) and (3) cannot both hold. **Answer (a).**
2. (1) and (2): a class where all are inquisitive makes both true. (2) and (4): a class with one inquisitive and one non-inquisitive student makes both true. (3) and (4): a class where nobody is inquisitive makes both true.

### Sources
- [Lesson: Propositional and first-order logic](/lessons/propositional-and-first-order-logic)

## Q5 | mcq | General aptitude · palindromes with rotated letters | b | m=1 neg=0.33 part=GA hint="The plates are described in words; open the official paper for the pictures."
A player has two plates painted with the letters A and D. Using three more plates from one option, all five plates exactly once, they must spell a five-letter palindrome. Plates may be turned in their own plane (but not flipped over). (a) D, a D turned on its side, J. (b) R, an upside-down A, an R turned upside down. (c) Z, an E turned round, D. (d) I, an L turned round, Y.
- the plates in (a)
- the plates in (b)
- the plates in (c)
- the plates in (d)

### Method 1: Shortcut, a five-letter palindrome needs two matched pairs
1. A five-letter palindrome has the form $xyzyx$: two pairs of equal letters and one middle letter.
2. Turning a plate in its plane keeps the letter, so the plates in (b) read R, A, R. With A and D we have R, A, D, A, R: **RADAR**. **Answer (b).**
3. (a) gives A, D, D, D, J: three D's and no partner for A or J. (c) gives A, D, Z, E, D: only one pair. (d) gives A, D, I, L, Y: no pair at all.

### Sources
- [Lesson: Spatial reasoning](/lessons/spatial-reasoning)

## Q6 | mcq | General aptitude · inference from a passage | b | m=2 neg=0.66 part=GA
A short passage says some people hold that measuring something improves it, while others hold that measuring it only gets it gamed. It explains the difference by work culture: where the work culture is good, metrics help improve outcomes; where it is poor, the same metrics backfire. Which inference is correct?
- Metrics are useful in organisations with poor work culture.
- Metrics are useful in organisations with good work culture.
- Metrics are always counterproductive in organisations with good work culture.
- Metrics are never useful in organisations with good work culture.

### Method 1: Shortcut, restate the passage's claim
1. The passage ties helpful metrics to a good work culture. That is exactly (b). **Answer (b).**
2. (a) contradicts the passage (poor culture makes metrics backfire). (c) and (d) both say the opposite of what the passage says about good work culture.

### Sources
- [Lesson: Reading comprehension](/lessons/reading-comprehension)

## Q7 | mcq | General aptitude · inference from percentages | d | m=2 neg=0.66 part=GA
In a national entrance test, boys were 65% of those who appeared, and girls were 60% of those who qualified. Which inference is correct?
- Equal numbers of boys and girls qualified.
- Equal numbers of boys and girls appeared.
- Fewer boys than girls appeared.
- Fewer boys than girls qualified.

### Method 1: Shortcut, read each percentage within its own group
1. Among those who qualified, girls are 60%, so boys are 40%. Whatever the total, 40% of it is less than 60%: fewer boys than girls qualified. **Answer (d).**
2. (a) would need 50% each among the qualified. (b) and (c) are about those who appeared, where boys were 65%, so more boys than girls appeared: both are false.

### Sources
- [Lesson: Ratios, mixtures and averages](/lessons/ratios-mixtures-averages)

## Q8 | mcq | General aptitude · probability | d | m=2 neg=0.66 part=GA
A box holds 5 balls of the same size: 3 green and 2 orange. A green ball that is drawn is not put back; an orange ball that is drawn is replaced by another orange ball. One ball has been drawn. What is the probability that the next ball drawn is orange?
- $\tfrac12$
- $\tfrac{8}{25}$
- $\tfrac{19}{50}$
- $\tfrac{23}{50}$

### Method 1: Shortcut, split on the first draw
1. First green (probability $\tfrac35$): the box now has 2 green and 2 orange, so orange next has probability $\tfrac24 = \tfrac12$.
2. First orange (probability $\tfrac25$): it is replaced by an orange ball, so the box is again 3 green, 2 orange, and orange next has probability $\tfrac25$.
3. Total: $\tfrac35 \cdot \tfrac12 + \tfrac25 \cdot \tfrac25 = \tfrac{15}{50} + \tfrac{8}{50} = \tfrac{23}{50}$. **Answer (d).**
4. (a) is only the first case, and (b) is only the second case's contribution $\tfrac{8}{25}$ read wrongly; neither weighs both cases.

### Check it by computer
```python
from fractions import Fraction as F
print(F(3,5)*F(2,4) + F(2,5)*F(2,5))
```

### Sources
- [Lesson: Conditional probability and Bayes](/lessons/conditional-probability-bayes)

## Q9 | mcq | General aptitude · arrangement on a triangle | b | m=2 neg=0.66 part=GA
The three corners and the three side midpoints of a triangle are labelled with the six distinct letters P, Q, R, S, T, U in some order. The line PR is parallel to the line QS. P lies on the side opposite corner T. S and U are not on the same side. Which statement is correct?
- P cannot be at a corner.
- S cannot be at a corner.
- U cannot be at a midpoint.
- R cannot be at a corner.

### Method 1: Shortcut, parallel lines come from a side and the midsegment facing it
1. Among these six points, two lines are parallel only when one joins two midpoints and the other lies along the opposite side (the midpoint theorem). So one of PR, QS joins two midpoints, and the other uses two points of the side that midsegment faces.
2. T is a corner. Suppose S were also a corner. A midsegment joins two midpoints, so QS lies along a side and PR is the midsegment: P and R are both midpoints.
3. Call the other corners X and Y. P is on the side opposite T, so P is the midpoint of XY. Say R is the midpoint of TY (the other case is the mirror image). The side parallel to PR is then TX, so Q and S are on TX. T is already used, so S = X and Q is the midpoint of TX.
4. The only label left is U, and the only point left is the corner Y. But X and Y both lie on side XY, so S and U share a side, which is forbidden. So S can never be a corner. **Answer (b).**
5. A full check of all $6! = 720$ labellings (below) finds 30 valid ones, with P, U and R each appearing both at a corner and at a midpoint, so (a), (c) and (d) are false.

### Check it by computer
```python
import itertools
from fractions import Fraction as F
p = {'A':(0,0), 'B':(4,0), 'C':(1,3)}
p['Ma'] = (F(5,2), F(3,2)); p['Mb'] = (F(1,2), F(3,2)); p['Mc'] = (2, 0)
side = {'A':{'B','C','Ma'}, 'B':{'A','C','Mb'}, 'C':{'A','B','Mc'}}  # side opposite each corner
def par(a, b, c, d):
    return (p[b][0]-p[a][0])*(p[d][1]-p[c][1]) == (p[b][1]-p[a][1])*(p[d][0]-p[c][0])
ok = []
for perm in itertools.permutations(p):
    L = dict(zip('PQRSTU', perm))
    if (par(L['P'],L['R'],L['Q'],L['S']) and L['T'] in side
            and L['P'] in side[L['T']]
            and not any(L['S'] in s and L['U'] in s for s in side.values())):
        ok.append(L)
print(len(ok), 'S ever at a corner:', any(L['S'] in side for L in ok))
```

### Sources
- [Lesson: Geometry and mensuration](/lessons/geometry-and-mensuration)
- [Lesson: Arrangements and puzzles](/lessons/arrangements-and-puzzles)

## Q10 | mcq | General aptitude · dividing a plot | d | m=2 neg=0.66 part=GA hint="The figure is described with grid coordinates; open the official paper for the picture."
Poles stand at the integer points $(x, y)$ with $0 \le x, y \le 6$. The plot is the $6 \times 6$ square with two opposite corners cut off: its boundary runs $(0,6) \to (5,6) \to (6,5) \to (6,0) \to (1,0) \to (0,1) \to (0,6)$. Rope R1 runs from $(0,2)$ to $(2,2)$ and rope R2 from $(4,6)$ to $(4,4)$; they cannot be moved. The plot must be split among four families into plots of similar shape (areas may differ). A straight rope can pass through poles in a line. What is the least number of additional straight ropes needed?
- 2
- 4
- 5
- 3

### Method 1: Shortcut, copy the cut corner at two sizes
1. The plot itself is a square with a corner cut off. The cut corners have legs of 1, so try pieces that are squares with a cut corner: two small ($2 \times 2$, leg 1) and two large ($4 \times 4$, leg 2). Areas: $2(4 - \tfrac12) + 2(16 - 2) = 7 + 28 = 35$, which is the plot's area $36 - 1$.
2. Top right: R2 plus a rope from $(4,4)$ to $(6,4)$ cuts off the square $4 \le x \le 6$, $4 \le y \le 6$ with its cut corner. Bottom left: R1 plus a rope from $(2,2)$ to $(2,0)$ cuts off the matching small piece.
3. The rest is split by one diagonal rope from $(2,2)$ through $(3,3)$ to $(4,4)$: the top-left piece is the $4 \times 4$ square $0 \le x \le 4$, $2 \le y \le 6$ with its corner at $(4,2)$ cut, and the bottom-right piece is the $4 \times 4$ square $2 \le x \le 6$, $0 \le y \le 4$ with its corner at $(2,4)$ cut.
4. All four pieces are squares with one corner cut at the same proportion, so they are similar. That used 3 ropes. **Answer (d).**
5. This split shows 3 ropes are enough, and IIT Kharagpur's key confirms 3 as the least; 4 and 5 are simply more ropes than needed.

### Check it by computer
```python
from fractions import Fraction as F
def area(poly):
    return abs(sum(F(x1*y2 - x2*y1) for (x1,y1),(x2,y2) in zip(poly, poly[1:]+poly[:1])))/2
plot = [(0,6),(5,6),(6,5),(6,0),(1,0),(0,1)]
pieces = [[(4,6),(5,6),(6,5),(6,4),(4,4)], [(0,2),(2,2),(2,0),(1,0),(0,1)],
          [(0,6),(4,6),(4,4),(2,2),(0,2)], [(2,0),(6,0),(6,4),(4,4),(2,2)]]
print(area(plot), sum(area(q) for q in pieces), [area(q) for q in pieces])
```

### Sources
- [Lesson: Spatial reasoning](/lessons/spatial-reasoning)

## Q11 | mcq | Algorithms · asymptotic notation | a | m=1 neg=0.33 part=CS
Which statement is true for all positive functions $f(n)$?
- $f(n^2) = \Theta(f(n)^2)$ when $f(n)$ is a polynomial
- $f(n^2) = o(f(n)^2)$
- $f(n^2) = O(f(n)^2)$ when $f(n)$ is an exponential function
- $f(n^2) = \Omega(f(n)^2)$

### Method 1: Shortcut, test one example from each family
1. Polynomial: if the leading term is $c\,n^k$, then $f(n^2)$ grows like $c\,n^{2k}$ and $f(n)^2$ like $c^2 n^{2k}$. Same degree, so they are within constant factors: $\Theta$. **Answer (a).**
2. (b) fails for $f(n) = n$: both sides are $n^2$, so neither is little-o of the other.
3. (c) fails for $f(n) = 2^n$: $f(n^2) = 2^{n^2}$ while $f(n)^2 = 2^{2n}$, and $2^{n^2}$ is far bigger.
4. (d) fails for the positive function $f(n) = 2^{-n}$: $f(n^2) = 2^{-n^2}$ shrinks much faster than $f(n)^2 = 2^{-2n}$.

### Sources
- [Lesson: Searching and sorting](/lessons/searching-and-sorting)
- [Wikipedia: Big O notation](https://en.wikipedia.org/wiki/Big_O_notation)

## Q12 | mcq | Theory of computation · automaton to regular expression | d | m=1 neg=0.33 part=CS hint="The automaton is given as a list of transitions."
A finite automaton has start state $q_0$ (not accepting) and accepting states $q_1$, $q_2$. Transitions: $q_0 \xrightarrow{a} q_1$, $q_1 \xrightarrow{b} q_1$, $q_1 \xrightarrow{b} q_0$, $q_0 \xrightarrow{b} q_2$, $q_2 \xrightarrow{a} q_2$, $q_2 \xrightarrow{a} q_0$. Which regular expression gives its language?
- $ab^*bab^* + ba^*aba^*$
- $(ab^*b)^*ab^* + (ba^*a)^*ba^*$
- $(ab^*b + ba^*a)^*(a^* + b^*)$
- $(ba^*a + ab^*b)^*(ab^* + ba^*)$

### Method 1: Shortcut, loops back to the start, then one final excursion
1. Every return to $q_0$ is either $a\,b^*\,b$ (go to $q_1$, loop on $b$, take the $b$ back) or $b\,a^*\,a$ (go to $q_2$, loop on $a$, take the $a$ back). So the strings that end at $q_0$ are $(ab^*b + ba^*a)^*$.
2. To accept, finish with one last trip into an accepting state and stay there: $ab^*$ (ending in $q_1$) or $ba^*$ (ending in $q_2$).
3. Language: $(ba^*a + ab^*b)^*(ab^* + ba^*)$. **Answer (d).**
4. (a) allows only one round trip. (b) does not let the two kinds of round trip mix (it misses $ab\,ba$). (c) accepts the empty string, but the start state is not accepting.

### Check it by computer
```python
import re, itertools
d = {(0,'a'):{1}, (0,'b'):{2}, (1,'b'):{0,1}, (2,'a'):{0,2}}
def acc(w):
    S = {0}
    for c in w:
        S = set().union(*[d.get((q, c), set()) for q in S]) if S else set()
    return bool(S & {1, 2})
r = r'(ba*a|ab*b)*(ab*|ba*)'
print(all(bool(re.fullmatch(r, ''.join(w))) == acc(w)
          for n in range(11) for w in itertools.product('ab', repeat=n)))
```

### Sources
- [Lesson: Finite automata](/lessons/finite-automata)

## Q13 | mcq | Compiler design · parsing | d | m=1 neg=0.33 part=CS
Which statement is true?
- If the LR(1) parser for a grammar G has no reduce-reduce conflict, the LALR(1) parser for G cannot have one either.
- The symbol table is used only during lexical analysis.
- Data flow analysis is needed for run-time memory management.
- LR(1) parsing is sufficient for deterministic context-free languages.

### Method 1: Shortcut, recall what each tool is for
1. Every deterministic context-free language has an LR(1) grammar (Knuth's theorem), so LR(1) parsing suffices for them. **Answer (d).**
2. (a) is false: LALR(1) merges LR(1) states with the same core, and merging can create a new reduce-reduce conflict that LR(1) did not have (it cannot create shift-reduce conflicts).
3. (b) is false: the symbol table is used by the parser, semantic analysis and code generation too. (c) is false: data flow analysis is a compile-time optimisation tool; run-time memory is managed by the run-time system (stack, heap, garbage collector).

### Sources
- [Lesson: Lexing and parsing](/lessons/lexing-and-parsing)
- [Wikipedia: LALR parser](https://en.wikipedia.org/wiki/LALR_parser)

## Q14 | mcq | Databases · normal forms | a | m=1 neg=0.33 part=CS
In the relational model, which statement is true?
- A relation with only two attributes is always in BCNF.
- If all attributes of a relation are prime, the relation is in BCNF.
- Every relation has at least one non-prime attribute.
- BCNF decompositions preserve functional dependencies.

### Method 1: Shortcut, check the two-attribute cases
1. With attributes A, B the only possible non-trivial dependencies are A → B and B → A. If A → B holds, A is a key; if B → A holds, B is a key; if neither, the key is AB and nothing violates BCNF. Every left side is a superkey. **Answer (a).**
2. (b): all-prime only guarantees 3NF. R(A, B, C) with AB → C and C → B has every attribute prime, but C → B breaks BCNF.
3. (c): R(A, B) with no dependencies has key AB and no non-prime attribute. (d): BCNF decomposition can lose dependencies (the same R(A, B, C) example loses AB → C).

### Sources
- [Lesson: Normal forms](/lessons/normal-forms)

## Q15 | mcq | Data structures · linked lists | a | m=1 neg=0.33 part=CS hint="The figure only shows a short list before and after reversal."
Consider algorithms that reverse a singly linked list of $n$ nodes using $O(1)$ extra space (the figure shows a list and its reversal). Which statement is true?
- The best such algorithm takes $\Theta(n)$ time in the worst case.
- The best such algorithm takes $\Theta(n \log n)$ time in the worst case.
- The best such algorithm takes $\Theta(n^2)$ time in the worst case.
- It is not possible to reverse a singly linked list in $O(1)$ space.

### Method 1: Shortcut, three pointers in one pass
1. Walk the list once with pointers prev, curr and next: save curr.next in next, point curr.next at prev, then move prev and curr forward. That is $O(1)$ extra space.
2. Each node is visited once, and every algorithm must at least touch each node's pointer, so $\Theta(n)$ is both achievable and necessary. **Answer (a).**
3. So (b) and (c) are slower than the best, and (d) is false.

### Check it by computer
```python
class N:
    def __init__(s, v, nx=None): s.v, s.nx = v, nx
h = None
for v in [5, 4, 3, 2, 1]: h = N(v, h)          # list 1 -> 2 -> 3 -> 4 -> 5
prev, cur = None, h
while cur: cur.nx, prev, cur = prev, cur, cur.nx
out = []
while prev: out.append(prev.v); prev = prev.nx
print(out)
```

### Sources
- [Lesson: Arrays, stacks, queues and lists](/lessons/arrays-stacks-queues-lists)

## Q16 | mcq | Data structures · hashing | b | m=1 neg=0.33 part=CS
$n$ keys go into a hash table with $m$ slots. Odd keys are hashed with $h_1$, even keys with $h_2$; both are simple uniform hash functions. What is the expected number of keys in a slot?
- $m/n$
- $n/m$
- $2n/m$
- $n^2/m$

### Method 1: Shortcut, each key still lands uniformly
1. Whichever function a key uses, it lands in any given slot with probability $1/m$.
2. By linearity of expectation, a slot expects $n \cdot \tfrac1m = n/m$ keys. **Answer (b).**
3. Using two functions does not double anything, so (c) is a trap; (a) is the reciprocal of the load factor and (d) has no basis.

### Sources
- [Lesson: Hashing](/lessons/hashing)

## Q17 | mcq | Computer organisation · I/O transfer | a | m=1 neg=0.33 part=CS
Which method moves bulk data from hard disk to main memory with the highest throughput?
- DMA-based I/O transfer
- Interrupt-driven I/O transfer
- Polling-based I/O transfer
- Programmed I/O transfer

### Method 1: Shortcut, keep the CPU out of the data path
1. With DMA the controller copies whole blocks straight into memory and interrupts the CPU once at the end, so a bulk transfer runs at bus speed. **Answer (a).**
2. Interrupt-driven, polling and programmed I/O all pass each word (or small unit) through the CPU, which caps the throughput.

### Sources
- [Lesson: I/O, interrupts and DMA](/lessons/io-interrupts-dma)

## Q18 | mcq | Digital logic · two's complement overflow | b | m=1 neg=0.33 part=CS
R1 and R2 are 4-bit registers holding two's complement numbers. For R1 + R2, which pair overflows?
- R1 = 1011, R2 = 1110
- R1 = 1100, R2 = 1010
- R1 = 0011, R2 = 0100
- R1 = 1001, R2 = 1111

### Method 1: Shortcut, convert and compare with the range $-8$ to $7$
1. (a) $-5 + (-2) = -7$; (b) $-4 + (-6) = -10$; (c) $3 + 4 = 7$; (d) $-7 + (-1) = -8$.
2. Only $-10$ falls outside $[-8, 7]$. In bits: $1100 + 1010 = 1\,0110$, and the kept 4 bits 0110 are positive although both inputs were negative. **Answer (b).**
3. (c) and (d) sit exactly on the edges of the range, which is the usual trap.

### Check it by computer
```python
def s4(b): v = int(b, 2); return v - 16 if v >= 8 else v
for a, b in [('1011','1110'), ('1100','1010'), ('0011','0100'), ('1001','1111')]:
    t = s4(a) + s4(b); print(a, b, t, not -8 <= t <= 7)
```

### Sources
- [Lesson: Number representation](/lessons/number-representation)

## Q19 | mcq | Operating systems · semaphores | c | m=1 neg=0.33 part=CS
Three threads run forever on one processor with binary semaphores S1, S2, S3. T1: wait(S3); print "C"; signal(S2). T2: wait(S1); print "B"; signal(S3). T3: wait(S2); print "A"; signal(S1). Context switches may happen at any time. Which initial values print BCABCABCA... ?
- S1 = 1, S2 = 1, S3 = 1
- S1 = 1, S2 = 1, S3 = 0
- S1 = 1, S2 = 0, S3 = 0
- S1 = 0, S2 = 1, S3 = 1

### Method 1: Shortcut, exactly one token, starting at B
1. The output must begin with B, so only T2 may run first: S1 = 1 and the other two 0.
2. Then T2 prints B and frees S3; T1 prints C and frees S2; T3 prints A and frees S1; and the cycle repeats with one token passing around. **Answer (c).**
3. (a) and (b) let T3 (and in (a) T1) start too, so A or C could come first. (d) starts with S1 = 0, so B cannot be first.

### Sources
- [Lesson: Synchronisation](/lessons/synchronisation)

## Q20 | mcq | Linear algebra · trace | c | m=1 neg=0.33 part=CS
$A$ is $m \times n$, $B$ is $n \times m$, and $C$, $D$ are $n \times n$. Statement 1: $\mathrm{tr}(AB) = \mathrm{tr}(BA)$. Statement 2: $\mathrm{tr}(CD) = \mathrm{tr}(DC)$. Which is right?
- Statement 1 correct, Statement 2 wrong
- Statement 1 wrong, Statement 2 correct
- Both correct
- Both wrong

### Method 1: Shortcut, swap the order of a double sum
1. $\mathrm{tr}(AB) = \sum_i \sum_j a_{ij} b_{ji}$ and $\mathrm{tr}(BA) = \sum_j \sum_i b_{ji} a_{ij}$: the same terms, so they are equal even though $AB$ is $m \times m$ and $BA$ is $n \times n$.
2. Statement 2 is the square case of the same fact. **Answer (c).**
3. The trap in (b) is thinking the sizes must match; only the products need to be square.

### Check it by computer
```python
import numpy as np
rng = np.random.default_rng(1)
A, B = rng.random((3, 5)), rng.random((5, 3))
C, D = rng.random((5, 5)), rng.random((5, 5))
print(np.isclose(np.trace(A@B), np.trace(B@A)), np.isclose(np.trace(C@D), np.trace(D@C)))
```

### Sources
- [Lesson: Eigenvalues and eigenvectors](/lessons/eigenvalues-eigenvectors)

## Q21 | mcq | Programming in C · pointers | d | m=1 neg=0.33 part=CS
What does this C program print?
```c
int x = 1, z[2] = {10, 11};
int *p = NULL;
p = &x;
*p = 10;
p = &z[1];
*(&z[0] + 1) += 3;
printf("%d, %d, %d\n", x, z[0], z[1]);
```
- 1, 10, 11
- 1, 10, 14
- 10, 14, 11
- 10, 10, 14

### Method 1: Shortcut, follow each write
1. `p = &x; *p = 10;` sets x to 10.
2. `&z[0] + 1` is the address of z[1], so `+= 3` makes z[1] = 14. z[0] stays 10. (The line `p = &z[1]` changes nothing by itself.)
3. Output: 10, 10, 14. **Answer (d).**
4. (a) and (b) forget that writing through p changed x; (c) adds 3 to the wrong element.

### Sources
- [Lesson: C programming and recursion](/lessons/c-programming-and-recursion)

## Q22 | mcq | Computer networks · subnets | c | m=1 neg=0.33 part=CS hint="The network is described in words."
An enterprise network: a firewall connects to the Internet. Inside, the firewall has one link to router R1 and another link to router R2. R2 has a separate link to the web server and another link to router R3. R1 serves Ethernet segment 1 (a group of hosts) and R3 serves Ethernet segment 2. How many subnets are inside the enterprise network?
- 3
- 12
- 6
- 8

### Method 1: Shortcut, every link between router or firewall interfaces is its own subnet
1. A router separates subnets: each of its interfaces sits on a different network. So count the separate links inside.
2. Firewall to R1, firewall to R2, R2 to the web server, R2 to R3: 4 subnets.
3. The two Ethernet segments behind R1 and R3: 2 more. Total 6. **Answer (c).**
4. (a) counts only the three routers, and (b) and (d) count individual hosts or interfaces instead of networks.

### Sources
- [Lesson: IP subnetting](/lessons/ip-subnetting)
- [Lesson: Computer networks](/lessons/computer-networks)

## Q23 | msq | Theory of computation · decidability and closure | b;c;d | m=1 neg=0 part=CS
Which statements are true?
- Every subset of a recursively enumerable language is recursive.
- If a language $L$ and its complement $\overline{L}$ are both recursively enumerable, then $L$ is recursive.
- The complement of a context-free language is recursive.
- If $L_1$ and $L_2$ are regular, then $L_1 \cap L_2$ is deterministic context-free.

### Method 1: Shortcut, recall the standard theorems
1. (b) Run the recognisers for $L$ and $\overline{L}$ side by side; one of them must accept, so we always get an answer. True.
2. (c) Every context-free language is decidable (CYK), and decidable languages are closed under complement. True.
3. (d) Regular languages are closed under intersection, and every regular language is deterministic context-free. True. **Answer (b), (c), (d).**
4. (a) is false: $\Sigma^*$ is recursively enumerable, and its subsets include the halting language, which is not recursive.

### Sources
- [Lesson: Decidability](/lessons/decidability)
- [Lesson: Pumping lemma and closure](/lessons/pumping-lemma-and-closure)

## Q24 | msq | Computer organisation · write-back and write-through caches | a;b;d | m=1 neg=0 part=CS
WB and WT are set-associative caches with LRU replacement; WB is write-back and WT is write-through. Which statements are false?
- Each cache block in WB and WT has a dirty bit.
- Every write hit in WB transfers data from the cache to main memory.
- Evicting a block from WT does not transfer data from the cache to main memory.
- A read miss in WB never evicts a dirty block from WB.

### Method 1: Shortcut, what does each policy keep in sync?
1. (a) False: WT keeps memory always up to date, so its blocks need no dirty bit; only WB does.
2. (b) False: WB writes to memory only when a dirty block is evicted, not on every write hit.
3. (c) True: in WT, memory already holds the latest data, so eviction just drops the block.
4. (d) False: a read miss needs a slot, and if the LRU victim is dirty, WB must write it back. **Answer (a), (b), (d).**

### Sources
- [Lesson: Cache memory](/lessons/cache-memory)

## Q25 | msq | Databases · relational algebra division | a;b | m=1 neg=0 part=CS
Relations Employee(eId, Name), Brand(bId, bName) and Own(eId, bId). Which expressions give the eIds of employees who own every brand?
- $\Pi_{eId}\big(\Pi_{eId,bId}(Own) / \Pi_{bId}(Brand)\big)$
- $\Pi_{eId}(Own) - \Pi_{eId}\big((\Pi_{eId}(Own) \times \Pi_{bId}(Brand)) - \Pi_{eId,bId}(Own)\big)$
- $\Pi_{eId}\big(\Pi_{eId,bId}(Own) / \Pi_{bId}(Own)\big)$
- $\Pi_{eId}\big((\Pi_{eId}(Own) \times \Pi_{bId}(Own)) / \Pi_{bId}(Brand)\big)$

### Method 1: Shortcut, division means "paired with every"
1. (a) is the textbook division: eIds that appear in Own with every bId of Brand. True.
2. (b) builds every (employee, brand) pair, removes the pairs that really exist, and so keeps the employees missing at least one brand; subtracting them leaves those who own all. This is division written out. True. **Answer (a), (b).**
3. (c) divides by the brands that someone owns, not by all brands; a brand nobody owns would be ignored.
4. (d) divides a full cross product: every employee in Own is paired with every owned brand, so the result is all employees in Own (or none), not those who own all brands.

### Sources
- [Lesson: Relational algebra and SQL](/lessons/relational-algebra-and-sql)

## Q26 | msq | Operating systems · deadlock | a;d | m=1 neg=0 part=CS
Which statements about deadlock are true?
- Circular wait is a necessary condition for deadlock.
- If every resource has more than one instance, a cycle in the wait-for graph means deadlock.
- If the current allocation leaves the system in an unsafe state, deadlock will surely occur.
- In a resource allocation graph where every edge is an assignment edge, there is no deadlock.

### Method 1: Shortcut, separate necessary from sufficient
1. (a) True: circular wait is one of the four Coffman conditions, all necessary.
2. (d) True: with only assignment edges, no process is waiting for anything, so nobody can be stuck. **Answer (a), (d).**
3. (b) False: with several instances a cycle is necessary but not sufficient; another instance may be freed and break it.
4. (c) False: unsafe means deadlock is possible, not certain; processes may release resources early.

### Sources
- [Lesson: Deadlock](/lessons/deadlock)

## Q27 | msq | Group theory · abelian groups | a;b;c | m=1 neg=0 part=CS
$G$ is a group with identity 1. Which statements are true?
- If $(xy)^2 = x^2y^2$ for all $x, y \in G$, then $G$ is commutative.
- If $x^2 = 1$ for all $x \in G$, then $G$ is commutative.
- If $G$ has exactly 2 elements, then $G$ is commutative.
- If $G$ is commutative, a subgroup of $G$ need not be commutative.

### Method 1: Shortcut, cancel and compare
1. (a) $xyxy = xxyy$; cancel $x$ on the left and $y$ on the right: $yx = xy$. True.
2. (b) Every element is its own inverse, so $xy = (xy)^{-1} = y^{-1}x^{-1} = yx$. True.
3. (c) A group of order 2 is $\{1, a\}$, and every pair of its elements commutes. True. **Answer (a), (b), (c).**
4. (d) False: a subgroup uses the same operation, so if all of $G$ commutes, so does every subgroup.

### Sources
- [Lesson: Groups and Lagrange's theorem](/lessons/groups-lagrange)

## Q28 | num | Data structures · binary search trees | 509 | m=1 neg=0 part=CS
A binary search tree holding 1000 distinct elements is also a complete binary tree, stored in an array like a binary heap (children of index $i$ at $2i+1$ and $2i+2$, indices from 0). At which index is the 3rd largest element?

### Method 1: Shortcut, walk right, then find predecessors
1. Indices run 0 to 999. The largest element is at the end of the rightmost path: 0, 2, 6, 14, 30, 62, 126, 254, 510 (the next, 1022, is past 999).
2. Index 510 has no left child (1021 > 999), so the 2nd largest is its parent, index 254.
3. The 3rd largest is the largest in 254's left subtree: go to 509, then right to 1020, which does not exist. So it is at index 509. **Answer 509.**

### Check it by computer
```python
n, order = 1000, []
def ino(i):
    if i < n: ino(2*i + 1); order.append(i); ino(2*i + 2)
ino(0)
print(order[-3])
```

### Sources
- [Lesson: Trees, BSTs and heaps](/lessons/trees-bst-heaps)

## Q29 | num | Compiler design · LR(0) items | 5 | m=1 neg=0 part=CS
The augmented grammar, with terminals $+$, $*$, (, ), id, is $S' \to S$, $S \to S + R \mid R$, $R \to R * P \mid P$, $P \to (S) \mid id$. Let $I_0 = \{[S' \to S\cdot],\ [S \to S\cdot + R]\}$. How many items are in $\mathrm{goto}(\mathrm{closure}(I_0), +)$?

### Method 1: Shortcut, move the dot over +, then close
1. Closure of $I_0$ adds nothing: the dots stand before $+$ or at the end, not before a non-terminal.
2. Moving over $+$ gives $[S \to S + \cdot R]$.
3. The dot is before $R$, so add $[R \to \cdot R * P]$ and $[R \to \cdot P]$; the dot before $P$ adds $[P \to \cdot (S)]$ and $[P \to \cdot\, id]$.
4. Total: $1 + 2 + 2 = 5$ items. **Answer 5.**

### Sources
- [Lesson: Lexing and parsing](/lessons/lexing-and-parsing)

## Q30 | num | Graph theory · disconnected graphs | 36 | m=1 neg=0 part=CS
A simple undirected graph on 10 vertices is disconnected. What is the largest number of edges it can have?

### Method 1: Shortcut, one isolated vertex and a complete rest
1. A disconnected graph splits into at least two parts with no edges between them. Splitting into sizes $k$ and $10-k$ allows at most $\binom{k}{2} + \binom{10-k}{2}$ edges.
2. This is largest when the split is as uneven as possible: $k = 9$ gives $\binom92 = 36$ edges (a complete graph on 9 vertices plus one isolated vertex). **Answer 36.**

### Check it by computer
```python
from math import comb
print(max(comb(k, 2) + comb(10 - k, 2) for k in range(1, 10)))
```

### Sources
- [Lesson: Graph theory](/lessons/graph-theory)

## Q31 | num | Databases · keys and superkeys | 8 | m=1 neg=0 part=CS
Relation R(A, B, C, D, E) has the functional dependencies AB → C, BC → D and C → E. How many superkeys does R have?

### Method 1: Shortcut, find the only key and add anything
1. A and B never appear on a right-hand side, so every key must contain both.
2. AB gives C, then BC gives D, and C gives E: $\{A,B\}^+$ is everything, so AB is the only candidate key.
3. A superkey is AB plus any subset of $\{C, D, E\}$: $2^3 = 8$. **Answer 8.**

### Check it by computer
```python
from itertools import combinations
fds = [('AB','C'), ('BC','D'), ('C','E')]
def clos(s):
    s = set(s)
    while True:
        new = s | {r for l, r in fds if set(l) <= s}
        if new == s: return s
        s = new
print(sum(clos(c) >= set('ABCDE') for k in range(1, 6) for c in combinations('ABCDE', k)))
```

### Sources
- [Lesson: Normal forms](/lessons/normal-forms)

## Q32 | num | Combinatorics · partitions | 7 | m=1 neg=0 part=CS
In how many ways can six identical balls go into three identical bins (bins may be empty)?

### Method 1: Shortcut, list partitions of 6 into at most 3 parts
1. Identical balls and identical bins: only the multiset of bin sizes matters, so we count partitions of 6 into at most 3 parts.
2. They are 6; 5+1; 4+2; 3+3; 4+1+1; 3+2+1; 2+2+2. That is 7. **Answer 7.**

### Check it by computer
```python
def p(n, k, m):                      # partitions of n into at most k parts, each <= m
    if n == 0: return 1
    if k == 0: return 0
    return sum(p(n - i, k - 1, i) for i in range(1, min(n, m) + 1))
print(p(6, 3, 6))
```

### Sources
- [Lesson: Counting and recurrences](/lessons/counting-and-recurrences)

## Q33 | num | Computer organisation · average memory access time | 0.85 | m=1 neg=0 part=CS hint="Round off to two decimal places."
A cache has hit rate 0.8, access latency 10 ns and miss penalty 100 ns. An optimisation lowers the miss rate but raises the access latency to 15 ns; the miss penalty is unchanged. What is the least hit rate after the change so that the average memory access time does not go up?

### Method 1: Shortcut, AMAT = hit time + miss rate × miss penalty
1. Before: $10 + 0.2 \times 100 = 30$ ns.
2. After: $15 + (1 - h) \times 100 \le 30$ gives $1 - h \le 0.15$, so $h \ge 0.85$. **Answer 0.85.**

### Method 2: The other common formula gives the same rounded answer
1. With AMAT $= h \cdot t_{hit} + (1-h) \cdot t_{miss}$: before, $0.8(10) + 0.2(100) = 28$ ns.
2. After: $15h + 100(1-h) \le 28$ gives $h \ge 72/85 \approx 0.847$, which rounds to 0.85 too.

### Check it by computer
```python
print(round(1 - (30 - 15) / 100, 2), round(72 / 85, 2))
```

### Sources
- [Lesson: Cache memory](/lessons/cache-memory)

## Q34 | num | Calculus · limits | -0.5 | m=1 neg=0 part=CS
Find $\displaystyle\lim_{x \to 0^+} \frac{\sqrt{x}}{1 - e^{2\sqrt{x}}}$.

### Method 1: Shortcut, use $e^u \approx 1 + u$ for small $u$
1. Put $u = \sqrt{x} \to 0^+$. Then $1 - e^{2u} \approx -2u$.
2. The ratio becomes $\dfrac{u}{-2u} = -\tfrac12$. **Answer $-0.5$.**

### Method 2: L'Hôpital's rule in $u$
1. With $u = \sqrt{x}$ the limit is $\lim_{u \to 0^+} \dfrac{u}{1 - e^{2u}}$, of the form $0/0$.
2. Differentiate top and bottom: $\dfrac{1}{-2e^{2u}} \to -\tfrac12$.

### Check it by computer
```python
import sympy as sp
x = sp.symbols('x', positive=True)
print(sp.limit(sp.sqrt(x) / (1 - sp.exp(2*sp.sqrt(x))), x, 0, '+'))
```

### Sources
- [Lesson: Limits, continuity and differentiability](/lessons/limits-continuity-differentiability)

## Q35 | num | Computer networks · DNS | 4 | m=1 neg=0 part=CS
A resolver looks up www.gate.org.in. No records are cached anywhere and queries are iterative. How many DNS query-response pairs are needed to resolve the name completely?

### Method 1: Shortcut, one pair per level of the hierarchy
1. With iterative queries the resolver itself asks each server in turn, and each answer points one level down.
2. Ask the root (refers to .in), then the .in server (refers to org.in), then the org.in server (refers to gate.org.in), then the gate.org.in server (gives the address of www). That is 4 pairs. **Answer 4.**

### Sources
- [Lesson: Application layer](/lessons/application-layer)

## Q36 | mcq | Discrete mathematics · generating functions | a | m=2 neg=0.66 part=CS
Find the closed form of the generating function $\sum_{n \ge 0} a_n x^n$, where $a_n = n + 1$ for odd $n$ and $a_n = 1$ otherwise.
- $\dfrac{x(1+x^2)}{(1-x^2)^2} + \dfrac{1}{1-x}$
- $\dfrac{x(3-x^2)}{(1-x^2)^2} + \dfrac{1}{1-x}$
- $\dfrac{2x}{(1-x^2)^2} + \dfrac{1}{1-x}$
- $\dfrac{x}{(1-x^2)^2} + \dfrac{1}{1-x}$

### Method 1: Shortcut, split off the 1s and check the first terms
1. Write $a_n = 1 + b_n$, where $b_n = n$ for odd $n$ and 0 for even $n$. The 1s give $\dfrac{1}{1-x}$, which every option has.
2. So we need $\sum_{n\ \text{odd}} n x^n = x + 3x^3 + 5x^5 + \dots$. Its coefficients start 1, 0, 3.
3. Expand (a)'s first part: $x(1 + x^2)(1 + 2x^2 + \dots) = x + 3x^3 + \dots$. That matches. **Answer (a).**
4. (b) starts $3x$, (c) starts $2x$, and (d) gives $x + 2x^3$, so none of them fits.

### Method 2: Derive it
1. $\sum_{n \ge 0} n x^n = \dfrac{x}{(1-x)^2}$. The odd part of a series $F(x)$ is $\tfrac12\big(F(x) - F(-x)\big)$.
2. $\tfrac12\left(\dfrac{x}{(1-x)^2} + \dfrac{x}{(1+x)^2}\right) = \dfrac{x\big((1+x)^2 + (1-x)^2\big)}{2(1-x^2)^2} = \dfrac{x(1+x^2)}{(1-x^2)^2}$.

### Check it by computer
```python
import sympy as sp
x = sp.symbols('x')
g = x*(1 + x**2)/(1 - x**2)**2 + 1/(1 - x)
print(sp.Poly(sp.series(g, x, 0, 8).removeO(), x).all_coeffs()[::-1])
print([n + 1 if n % 2 else 1 for n in range(8)])
```

### Sources
- [Lesson: Counting and recurrences](/lessons/counting-and-recurrences)

## Q37 | mcq | Graph theory · counting triangles | d | m=2 neg=0.66 part=CS
A simple undirected graph with at least 3 vertices has adjacency matrix $A$. The number of 3-cycles equals the trace of which matrix?
- $A^3$
- $A^3$ divided by 2
- $A^3$ divided by 3
- $A^3$ divided by 6

### Method 1: Shortcut, count closed walks of length 3
1. $(A^3)_{ii}$ counts closed walks of length 3 from vertex $i$, so $\mathrm{tr}(A^3)$ counts all closed 3-walks.
2. Each triangle gives 6 such walks: 3 choices of starting vertex times 2 directions. So the number of triangles is $\mathrm{tr}(A^3)/6$. **Answer (d).**
3. Dividing by 2 or 3 accounts for only the directions or only the starting points.

### Check it by computer
```python
import numpy as np
A = np.ones((4, 4), int) - np.eye(4, dtype=int)   # K4 has 4 triangles
print(np.trace(np.linalg.matrix_power(A, 3)) // 6)
```

### Sources
- [Lesson: Graph theory](/lessons/graph-theory)

## Q38 | mcq | Operating systems · TLB and page tables | c | m=2 neg=0.66 part=CS
Which statement is false?
- The TLB searches all its valid entries in parallel (associatively) using the page number of the virtual address.
- If a virtual address hits in the TLB but then misses in the cache, the word is certainly in main memory.
- With an inverted page table, the memory access time is the same for every virtual address.
- With a hashed page table, if two different virtual addresses V1 and V2 hash to the same value, their access times will differ.

### Method 1: Shortcut, which lookups take a variable time?
1. An inverted page table has one entry per physical frame and must be searched (or hashed with chains) to find the matching virtual page. The search length depends on the address, so access times differ. (c) is false. **Answer (c).**
2. (a) is how a TLB works. (b) A TLB hit means the page is mapped to a frame, so it is resident in memory; a cache miss just fetches it from there.
3. (d) Colliding addresses sit on the same chain, so one is found later than the other: their times differ, as stated.

### Sources
- [Lesson: Processes and threads](/lessons/processes-and-threads)
- [Wikipedia: Page table](https://en.wikipedia.org/wiki/Page_table)

## Q39 | mcq | Databases · conflict serialisability | a | m=2 neg=0.66 part=CS
$R_i(z)$ and $W_i(z)$ are a read and a write of item $z$ by transaction $T_i$. Schedule S: $R_4(x)\,R_2(x)\,R_3(x)\,R_1(y)\,W_1(y)\,W_2(x)\,W_3(y)\,R_4(y)$. Which serial schedule is conflict equivalent to S?
- $T_1 \to T_3 \to T_4 \to T_2$
- $T_1 \to T_4 \to T_3 \to T_2$
- $T_4 \to T_1 \to T_3 \to T_2$
- $T_3 \to T_1 \to T_4 \to T_2$

### Method 1: Shortcut, list conflicting pairs in order
1. On x: $R_4(x)$ and $R_3(x)$ come before $W_2(x)$, giving $T_4 \to T_2$ and $T_3 \to T_2$.
2. On y: $R_1(y), W_1(y)$ before $W_3(y)$ gives $T_1 \to T_3$; $W_1(y)$ before $R_4(y)$ gives $T_1 \to T_4$; $W_3(y)$ before $R_4(y)$ gives $T_3 \to T_4$.
3. The only order respecting all edges is $T_1, T_3, T_4, T_2$. **Answer (a).**
4. (b) puts $T_4$ before $T_3$, (c) puts $T_4$ before $T_1$, and (d) puts $T_3$ before $T_1$, each breaking an edge.

### Check it by computer
```python
from itertools import permutations
S = [(4,'R','x'),(2,'R','x'),(3,'R','x'),(1,'R','y'),(1,'W','y'),(2,'W','x'),(3,'W','y'),(4,'R','y')]
edges = {(a[0], b[0]) for i, a in enumerate(S) for b in S[i+1:]
         if a[0] != b[0] and a[2] == b[2] and 'W' in (a[1], b[1])}
print([p for p in permutations([1,2,3,4]) if all(p.index(u) < p.index(v) for u, v in edges)])
```

### Sources
- [Lesson: Transactions and concurrency](/lessons/transactions-and-concurrency)

## Q40 | mcq | Digital logic · decoders and multiplexers | c | m=2 neg=0.66 part=CS hint="The block diagram is described in words."
A display system shows the contents of register X. A 16-bit code word has a mode bit M, an S-address field and an R-address field. S is a 1024-word memory segment and R is a 32-word register file. Block P takes the S-address and selects a word of S; block Q takes the R-address and selects a word of R. The outputs of S and R go into block T, which also gets M and passes one of them on to load X. What are P, Q and T?
- P: 10:1 multiplexer; Q: 5:1 multiplexer; T: 2:1 multiplexer
- P: 10:$2^{10}$ decoder; Q: 5:$2^5$ decoder; T: 2:1 encoder
- P: 10:$2^{10}$ decoder; Q: 5:$2^5$ decoder; T: 2:1 multiplexer
- P: 1:10 demultiplexer; Q: 1:5 demultiplexer; T: 2:1 multiplexer

### Method 1: Shortcut, addresses need decoders, choosing needs a multiplexer
1. Picking one of 1024 words from a 10-bit address means turning 10 bits into one active line out of $2^{10}$: a 10:$2^{10}$ decoder. Likewise Q is a 5:$2^5$ decoder for 32 registers.
2. T chooses one of two data words under control of M: a 2:1 multiplexer. **Answer (c).**
3. (a) and (d) use multiplexers or demultiplexers of the wrong sizes for address decoding; (b) calls T an encoder, which converts lines to a code rather than selecting data.

### Sources
- [Lesson: Combinational circuits](/lessons/combinational-circuits)

## Q41 | mcq | Digital logic · IEEE 754 floating point | b | m=2 neg=0.66 part=CS
In IEEE 754 single precision, registers hold $R_A$ = 0xC1400000, $R_B$ = 0x42100000 and $R_C$ = 0x41400000 for numbers A, B, C. Which is false?
- $A + C = 0$
- $C = A + B$
- $B = 3C$
- $B - C > 0$

### Method 1: Shortcut, decode sign, exponent and fraction
1. 0x41400000: sign 0, exponent bits 1000 0010 = 130, so $2^{3}$, fraction .1 in binary = 0.5. $C = 1.5 \times 8 = 12$.
2. 0xC1400000 is the same with the sign bit set: $A = -12$.
3. 0x42100000: exponent 1000 0100 = 132, so $2^5$, fraction .001 = 0.125. $B = 1.125 \times 32 = 36$.
4. $A + C = 0$ ✓, $B = 3C$ ✓, $B - C = 24 > 0$ ✓, but $A + B = 24 \ne 12$. **Answer (b).**

### Check it by computer
```python
import struct
f = lambda h: struct.unpack('>f', bytes.fromhex(h))[0]
A, B, C = f('C1400000'), f('42100000'), f('41400000')
print(A, B, C, A + C == 0, C == A + B, B == 3*C, B - C > 0)
```

### Sources
- [Lesson: Number representation](/lessons/number-representation)

## Q42 | mcq | Operating systems · round robin scheduling | d | m=2 neg=0.66 part=CS
Processes P, Q, R, S arrive at time 0 in that order and run round robin with quantum 4. There is exactly one context switch from S to Q, exactly one from R to Q, exactly two from Q to R, and none from S to P. Switching to a ready process after one finishes counts as a context switch. Which burst times are not possible?
- P = 4, Q = 10, R = 6, S = 2
- P = 2, Q = 9, R = 5, S = 1
- P = 4, Q = 12, R = 5, S = 4
- P = 3, Q = 7, R = 7, S = 3

### Method 1: Shortcut, trace the queue for (d)
1. (d): P runs 3 and ends; Q runs 4 (3 left); R runs 4 (3 left); S runs 3 and ends; Q runs 3 and ends; R runs its last 3.
2. Order P, Q, R, S, Q, R: the switches are P→Q, Q→R, R→S, S→Q, Q→R. There is no R→Q switch, but one is required. **Answer (d).**
3. In (a), (b) and (c), Q needs more than 8 units in all, so the order is P, Q, R, S, Q, R, Q: exactly one S→Q, one R→Q, two Q→R and no S→P, as required.

### Check it by computer
```python
from collections import deque, Counter
def switches(b, q=4):
    rem, Q, seq = dict(b), deque(b), []
    while Q:
        p = Q.popleft(); rem[p] -= min(q, rem[p])
        if not seq or seq[-1] != p: seq.append(p)
        if rem[p]: Q.append(p)
    return Counter(zip(seq, seq[1:]))
for b in [dict(P=4,Q=10,R=6,S=2), dict(P=2,Q=9,R=5,S=1), dict(P=4,Q=12,R=5,S=4), dict(P=3,Q=7,R=7,S=3)]:
    c = switches(b)
    print(c[('S','Q')] == 1 and c[('R','Q')] == 1 and c[('Q','R')] == 2 and c[('S','P')] == 0)
```

### Sources
- [Lesson: CPU and disk scheduling](/lessons/cpu-and-disk-scheduling)

## Q43 | mcq | Programming in C · multidimensional arrays | a | m=2 neg=0.66 part=CS
`int a[3][3][3]` is initialised as `{{1,...,9}, {10,...,18}, {19,...,27}}` (each inner list fills one 3×3 block row by row). With `j = 0` fixed, the program runs `for (i = 0; i < 3; i++) { for (k = 0; k < 3; k++) printf("%d ", a[i][j][k]); printf("\n"); }`. What is printed?
- 1 2 3 / 10 11 12 / 19 20 21
- 1 4 7 / 10 13 16 / 19 22 25
- 1 2 3 / 4 5 6 / 7 8 9
- 1 2 3 / 13 14 15 / 25 26 27

### Method 1: Shortcut, first row of each block
1. `a[i][0][k]` is the first row of block $i$. Block 0 starts 1 2 3, block 1 starts 10 11 12, block 2 starts 19 20 21. **Answer (a).**
2. (b) walks down columns (varying j), (c) stays in block 0, and (d) takes the diagonal rows a[i][i][k].

### Check it by computer
```python
import numpy as np
a = np.arange(1, 28).reshape(3, 3, 3)
print([a[i][0].tolist() for i in range(3)])
```

### Sources
- [Lesson: C programming and recursion](/lessons/c-programming-and-recursion)

## Q44 | mcq | Programming in C · bitwise operators | a | m=2 neg=0.66 part=CS
With `char a = 'P'`, `char b = 'x'`, the program sets `c = (a & b) + '*'`, `d = (a | b) - '-'`, `e = (a ^ b) + '+'` and prints `%c %c %c` for c, d, e. ASCII: A to Z are 65 to 90, a to z are 97 to 122, '*' = 42, '+' = 43, '-' = 45. What is printed?
- z K S
- 122 75 83
- * - +
- P x +

### Method 1: Shortcut, work in binary
1. 'P' = 80 = 0101 0000 and 'x' = 120 = 0111 1000.
2. AND = 0101 0000 = 80, plus 42 = 122 = 'z'. OR = 0111 1000 = 120, minus 45 = 75 = 'K'. XOR = 0010 1000 = 40, plus 43 = 83 = 'S'.
3. `%c` prints characters: z K S. **Answer (a).**
4. (b) prints the codes, which `%d` would do, not `%c`; (c) and (d) ignore the arithmetic.

### Check it by computer
```python
a, b = ord('P'), ord('x')
print(chr((a & b) + 42), chr((a | b) - 45), chr((a ^ b) + 43))
```

### Sources
- [Lesson: C programming and recursion](/lessons/c-programming-and-recursion)

## Q45 | mcq | Linear algebra · LU decomposition | d | m=2 neg=0.66 part=CS
The system $x_1 + x_2 - 2x_3 = 4$, $x_1 + 3x_2 - x_3 = 7$, $2x_1 + x_2 - 5x_3 = 7$ is solved by LU decomposition, with $L$ lower triangular (entries $L_{ij}$) and $U$ upper triangular (entries $U_{ij}$). Which combination of $L_{32}$, $U_{33}$ and $x_1$ is right?
- $L_{32} = 2$, $U_{33} = -\tfrac12$, $x_1 = -1$
- $L_{32} = 2$, $U_{33} = 2$, $x_1 = -1$
- $L_{32} = -\tfrac12$, $U_{33} = 2$, $x_1 = 0$
- $L_{32} = -\tfrac12$, $U_{33} = -\tfrac12$, $x_1 = 0$

### Method 1: Shortcut, Gaussian elimination gives the multipliers
1. Take $L$ with 1s on the diagonal (Doolittle). Row 2 minus 1 × row 1: $(0, 2, 1 \mid 3)$. Row 3 minus 2 × row 1: $(0, -1, -1 \mid -1)$. So $L_{21} = 1$, $L_{31} = 2$.
2. Row 3 minus $(-\tfrac12)$ × row 2: $(0, 0, -\tfrac12 \mid \tfrac12)$. So $L_{32} = -\tfrac12$ and $U_{33} = -\tfrac12$.
3. Back-substitute: $x_3 = -1$, then $2x_2 + x_3 = 3$ gives $x_2 = 2$, then $x_1 = 4 - 2 - 2 = 0$. **Answer (d).**
4. $x_1 = 0$ alone rules out (a) and (b); the sign of $U_{33}$ rules out (c).

### Check it by computer
```python
import numpy as np
A = np.array([[1., 1, -2], [1, 3, -1], [2, 1, -5]]); b = np.array([4., 7, 7])
L, U = np.eye(3), A.copy()
for j in range(3):
    for i in range(j + 1, 3):
        L[i, j] = U[i, j] / U[j, j]; U[i] -= L[i, j] * U[j]
print(L[2, 1], U[2, 2], np.round(np.linalg.solve(A, b), 6) + 0.0)
```

### Sources
- [Lesson: LU decomposition](/lessons/lu-decomposition)

## Q46 | msq | Theory of computation · undecidability | a;b;c | m=2 neg=0 part=CS
Which problems are undecidable?
- Given Turing machines $M_1$, $M_2$, decide whether $L(M_1) = L(M_2)$.
- Given a Turing machine $M$, decide whether $L(M)$ is regular.
- Given a Turing machine $M$, decide whether $M$ accepts all strings.
- Given a Turing machine $M$, decide whether $M$ takes more than 1073 steps on every string.

### Method 1: Shortcut, Rice's theorem versus a bounded simulation
1. (b) and (c) ask about a non-trivial property of the language $L(M)$, so Rice's theorem makes them undecidable. (a) is at least as hard as (c): compare $M$ with a machine that accepts everything. **Answer (a), (b), (c).**
2. (d) is decidable: in 1073 steps a machine reads at most the first 1073 symbols, so it is enough to run $M$ for 1073 steps on every string of length at most 1073, a finite check.

### Sources
- [Lesson: Decidability](/lessons/decidability)
- [Wikipedia: Rice's theorem](https://en.wikipedia.org/wiki/Rice%27s_theorem)

## Q47 | msq | Theory of computation · regular languages | a;b;c | m=2 neg=0 part=CS
$L_1 = \{a^n w a^n \mid w \in \{a,b\}^*\}$ and $L_2 = \{w x w^R \mid w, x \in \{a,b\}^*,\ |w|, |x| > 0\}$, where $w^R$ is $w$ reversed. Which statements are true?
- $L_1$ and $L_2$ are regular.
- $L_1$ and $L_2$ are context-free.
- $L_1$ is regular and $L_2$ is context-free.
- $L_1$ and $L_2$ are context-free but not regular.

### Method 1: Shortcut, let the free middle part absorb everything
1. In $L_1$, $n = 0$ is allowed, so every string $w$ is in it: $L_1 = \{a,b\}^*$, regular. (Even with $n \ge 1$ it would be $a\{a,b\}^*a$, still regular.)
2. In $L_2$, take $w$ to be just the first letter: then $w^R$ is the same letter at the end, and $x$ is anything non-empty. So $L_2$ is all strings of length at least 3 that start and end with the same letter: $a(a+b)^+a + b(a+b)^+b$, regular.
3. Regular languages are context-free, so (a), (b) and (c) are all true. **Answer (a), (b), (c).**
4. (d) is false because both languages are regular.

### Sources
- [Lesson: Finite automata](/lessons/finite-automata)
- [Lesson: Pumping lemma and closure](/lessons/pumping-lemma-and-closure)

## Q48 | msq | Theory of computation · context-free languages | b;c;d | m=2 neg=0 part=CS
$L_1 = \{ww \mid w \in \{a,b\}^*\}$, $L_2 = \{a^n b^n c^m \mid m, n \ge 0\}$, $L_3 = \{a^m b^n c^n \mid m, n \ge 0\}$. Which statements are false?
- $L_1$ is not context-free, but $L_2$ and $L_3$ are deterministic context-free.
- Neither $L_1$ nor $L_2$ is context-free.
- $L_2$, $L_3$ and $L_2 \cap L_3$ are all context-free.
- Neither $L_1$ nor its complement is context-free.

### Method 1: Shortcut, recall the classic examples
1. $L_1$ (copy language) is not context-free, while $L_2$ and $L_3$ are each recognised by a deterministic PDA (match $a$'s with $b$'s, or $b$'s with $c$'s). So (a) is true.
2. (b) is false: $L_2$ is context-free.
3. (c) is false: $L_2 \cap L_3 = \{a^n b^n c^n\}$, which is not context-free.
4. (d) is false: the complement of $\{ww\}$ is context-free (guess a position where the two halves differ, or the length is odd). **Answer (b), (c), (d).**

### Sources
- [Lesson: Context-free grammars and PDAs](/lessons/context-free-grammars-pda)
- [Lesson: Pumping lemma and closure](/lessons/pumping-lemma-and-closure)

## Q49 | msq | Algorithms · minimum spanning trees | a;b;c | m=2 neg=0 part=CS
$G$ is a simple undirected weighted graph with all edge weights distinct. Which statements about its minimum spanning trees are true?
- The edge with the second smallest weight is in every MST.
- One or both of the edges with the third and fourth smallest weights are in every MST.
- For any non-empty proper subset $S$ of the vertices, the lightest edge between $S$ and the rest is in every MST.
- $G$ can have more than one MST.

### Method 1: Shortcut, think like Kruskal
1. (a) Kruskal takes the two lightest edges: two edges cannot form a cycle in a simple graph. True.
2. (b) The third edge is rejected only if it closes a triangle with the first two, which then form a path $u$–$v$–$w$ with the third edge $uw$. The fourth edge could only be rejected by joining two of $u, v, w$ again, which needs a parallel edge. So at least one of the two is taken. True.
3. (c) is the cut property. True. **Answer (a), (b), (c).**
4. (d) With distinct weights the MST is unique, so it is false.

### Sources
- [Lesson: MST and shortest paths](/lessons/mst-and-shortest-paths)

## Q50 | msq | Graph theory · Petersen graph | a;b;c | m=2 neg=0 part=CS hint="Both graphs are given as edge lists."
The Petersen graph (spelt "Peterson" in the paper): an outer 5-cycle 0–1–2–3–4–0, spokes $i$–$(i+5)$, and an inner star 5–7–9–6–8–5. Which statements are true?
- Its chromatic number is 3.
- It has a Hamiltonian path.
- The graph on vertices $v_0, \dots, v_8$ and $c$, with the 9-cycle $v_0 v_1 \dots v_8 v_0$, edges $c v_0$, $c v_3$, $c v_6$ and chords $v_1 v_5$, $v_2 v_7$, $v_4 v_8$, is isomorphic to the Petersen graph.
- Its largest independent set has 3 vertices.

### Method 1: Shortcut, use known facts and check the third graph's girth
1. (a) It has 5-cycles (odd), so it needs 3 colours, and 3 colours suffice. True.
2. (b) The Petersen graph has no Hamiltonian cycle, but it does have a Hamiltonian path, for example 0, 1, 2, 3, 4, 9, 6, 8, 5, 7. True.
3. (c) The second graph has 10 vertices, every vertex has degree 3 and its shortest cycle has length 5. The Petersen graph is the only 3-regular graph on 10 vertices with girth 5, so they are isomorphic. True. **Answer (a), (b), (c).**
4. (d) False: $\{0, 2, 8, 9\}$ is an independent set of size 4 (and 4 is the largest).

### Check it by computer
```python
import itertools
P = [(i,(i+1)%5) for i in range(5)] + [(i,i+5) for i in range(5)] + [(5+i,5+(i+2)%5) for i in range(5)]
E = [(i,(i+1)%9) for i in range(9)] + [(9,0),(9,3),(9,6),(1,5),(7,2),(8,4)]
Es = {frozenset(e) for e in E}
print(any({frozenset((p[a], p[b])) for a, b in P} == Es for p in itertools.permutations(range(10))))
adj = {v: set() for v in range(10)}
for a, b in P: adj[a].add(b); adj[b].add(a)
print(max(len(s) for r in range(1, 6) for s in itertools.combinations(range(10), r)
          if all(b not in adj[a] for a, b in itertools.combinations(s, 2))))
```

### Sources
- [Lesson: Graph theory](/lessons/graph-theory)
- [Wikipedia: Petersen graph](https://en.wikipedia.org/wiki/Petersen_graph)

## Q51 | msq | Discrete mathematics · recurrences | a;b;c | m=2 neg=0 part=CS
$f(1) = 1$, $f(2n) = 2f(n) - 1$ and $f(2n+1) = 2f(n) + 1$ for $n \ge 1$. Which statements are true?
- $f(2^n - 1) = 2^n - 1$
- $f(2^n) = 1$
- $f(5 \cdot 2^n) = 2^{n+1} + 1$
- $f(2^n + 1) = 2^n + 1$

### Method 1: Shortcut, read the binary digits
1. Writing $m$ in binary, each further bit 0 sends $f \mapsto 2f - 1$ and each bit 1 sends $f \mapsto 2f + 1$, starting from the leading 1 with $f = 1$.
2. (a) $2^n - 1$ is all 1s: $1, 3, 7, 15, \dots$, so $f = 2^n - 1$. True. (b) $2^n$ is 1 followed by 0s: $2 \cdot 1 - 1 = 1$ every time, so $f = 1$. True.
3. (c) $f(5) = 2f(2) + 1 = 3$, then each 0 bit gives $3 \to 5 \to 9 \to \dots$, which is $2^{n+1} + 1$. True. **Answer (a), (b), (c).**
4. (d) $f(2^n + 1) = 2f(2^{n-1}) + 1 = 3$, not $2^n + 1$ once $n \ge 2$ (for example $f(5) = 3$).

### Check it by computer
```python
from functools import lru_cache
@lru_cache(None)
def f(m):
    if m == 1: return 1
    return 2*f(m//2) - 1 if m % 2 == 0 else 2*f(m//2) + 1
ns = range(1, 12)
print(all(f(2**n - 1) == 2**n - 1 for n in ns), all(f(2**n) == 1 for n in ns),
      all(f(5 * 2**n) == 2**(n+1) + 1 for n in ns), all(f(2**n + 1) == 2**n + 1 for n in ns))
```

### Sources
- [Lesson: Counting and recurrences](/lessons/counting-and-recurrences)

## Q52 | msq | Graph theory · adjacency matrices | a | m=2 neg=0 part=CS
$A$ is the adjacency matrix of a simple undirected unweighted graph on $n$ vertices. Which properties hold?
- The diagonal entries of $A^2$ are the degrees of the vertices.
- If the graph is connected, no entry of $A^{n-1} + I_n$ is zero.
- If the sum of all entries of $A$ is at most $2(n-1)$, the graph has no cycle.
- If every row and every column of $A$ contains a 1, the graph is connected.

### Method 1: Shortcut, a small counterexample for each false one
1. (a) $(A^2)_{ii} = \sum_j a_{ij} a_{ji}$ counts the neighbours of $i$: its degree. True. **Answer (a).**
2. (b) Path 1–2–3 ($n = 3$): $A^2 + I$ has entry $(1,2) = 0$, because no walk of length exactly 2 goes from 1 to 2. ($(A + I)^{n-1}$ would have no zeros, but that is a different matrix.)
3. (c) The entry sum is twice the number of edges, so at most $n - 1$ edges. A triangle plus isolated vertices ($n = 5$, 3 edges) still has a cycle.
4. (d) Two separate edges on 4 vertices: every row and column has a 1, yet the graph is disconnected.

### Check it by computer
```python
import numpy as np
A = np.array([[0,1,0],[1,0,1],[0,1,0]])
print(np.diag(A @ A), (np.linalg.matrix_power(A, 2) + np.eye(3, dtype=int))[0, 1])
```

### Sources
- [Lesson: Graph theory](/lessons/graph-theory)

## Q53 | msq | Linear algebra · eigenvectors | a;c;d | m=2 neg=0 part=CS
Which of these are eigenvectors of
$M = \begin{pmatrix} -9 & -6 & -2 & -4 \\ -8 & -6 & -3 & -1 \\ 20 & 15 & 8 & 5 \\ 32 & 21 & 7 & 12 \end{pmatrix}$?
- $(-1, 1, 0, 1)^T$
- $(1, 0, -1, 0)^T$
- $(-1, 0, 2, 2)^T$
- $(0, 1, -3, 0)^T$

### Method 1: Shortcut, multiply and see if the vector comes back scaled
1. (a) $M(-1,1,0,1)^T = (9 - 6 - 4,\ 8 - 6 - 1,\ -20 + 15 + 5,\ -32 + 21 + 12) = (-1, 1, 0, 1)$: eigenvalue 1.
2. (c) $M(-1,0,2,2)^T = (-3, 0, 6, 6) = 3(-1, 0, 2, 2)$: eigenvalue 3.
3. (d) $M(0,1,-3,0)^T = (0, 3, -9, 0) = 3(0, 1, -3, 0)$: eigenvalue 3. **Answer (a), (c), (d).**
4. (b) gives $(-7, -5, 12, 25)$, not a multiple of $(1, 0, -1, 0)$.

### Check it by computer
```python
import numpy as np
M = np.array([[-9,-6,-2,-4],[-8,-6,-3,-1],[20,15,8,5],[32,21,7,12]])
for v in ([-1,1,0,1], [1,0,-1,0], [-1,0,2,2], [0,1,-3,0]):
    print(v, M @ np.array(v))
```

### Sources
- [Lesson: Eigenvalues and eigenvectors](/lessons/eigenvalues-eigenvectors)

## Q54 | msq | Computer organisation · direct-mapped cache | a;b;d | m=2 neg=0 part=CS
A 2 KB direct-mapped data cache has 64-byte blocks; physical addresses are 16 bits (64 KB) and words are 16 bits. Words P, Q, R, S, whose first bytes are at 0xA248, 0xC28A, 0xCA8A and 0xA262, are accessed in the order PQRS ten times (40 accesses). The cache starts empty and nothing else is accessed. Which statements are true?
- Every access to S is a hit.
- Once P is brought into the cache, it is never evicted.
- At the end, only R and S are in the cache.
- Every access to R evicts Q from the cache.

### Method 1: Shortcut, split each address into tag, line and offset
1. 2 KB / 64 B = 32 lines. Address = 5-bit tag, 5-bit line, 6-bit offset; the line number is (address div 64) mod 32.
2. P: block 649, line 9. S: block 649, line 9, the same block as P. Q: block 778, line 10. R: block 810, line 10. (Each word's two bytes stay inside its block.)
3. P and S share a block that nothing else uses, so after P's first miss, P stays and every S access hits: (a) and (b) are true.
4. Q and R fight over line 10, so each R access throws Q out (and each Q throws R out): (d) is true. **Answer (a), (b), (d).**
5. (c) is false: at the end line 9 holds the P–S block, so P is in the cache as well as R and S.

### Check it by computer
```python
addr = {'P':0xA248, 'Q':0xC28A, 'R':0xCA8A, 'S':0xA262}
cache, log = {}, []
for _ in range(10):
    for w in 'PQRS':
        b = addr[w] // 64; line = b % 32
        old = cache.get(line); cache[line] = b
        log.append((w, old == b, old))
print(all(h for w, h, o in log if w == 'S'),
      all(o == 0xC28A // 64 for w, h, o in log if w == 'R' and o is not None), cache)
```

### Sources
- [Lesson: Cache memory](/lessons/cache-memory)

## Q55 | msq | Computer networks · route aggregation | b;d | m=2 neg=0 part=CS
A router's table lists 12.20.164.0/255.255.252.0 (to R1), 12.20.170.0/255.255.254.0 (to R2), 12.20.168.0/255.255.254.0 (interface 0), 12.20.166.0/255.255.254.0 (interface 1) and a default route (to R3). Which CIDR prefixes can together correctly aggregate all these subnets?
- 12.20.164.0/20
- 12.20.164.0/22
- 12.20.164.0/21
- 12.20.168.0/22

### Method 1: Shortcut, look at the third byte
1. The subnets cover third-byte values 164 to 167 (the /22), 166 to 167, 168 to 169 and 170 to 171.
2. 12.20.164.0/22 covers 164 to 167 and 12.20.168.0/22 covers 168 to 171. Together they cover exactly the listed subnets. **Answer (b), (d).**
3. A /21 must start at a multiple of 8 in the third byte and a /20 at a multiple of 16; 164 is neither, so (a) and (c) are not valid prefixes for those blocks (the real /21 and /20 around them, 160.0/21 and 160.0/20, would also take in addresses not in the table).

### Check it by computer
```python
import ipaddress as ip
nets = [ip.ip_network(s) for s in ['12.20.164.0/22','12.20.170.0/23','12.20.168.0/23','12.20.166.0/23']]
agg = [ip.ip_network('12.20.164.0/22'), ip.ip_network('12.20.168.0/22')]
print(all(any(n.subnet_of(a) for a in agg) for n in nets), list(ip.collapse_addresses(nets)))
```

### Sources
- [Lesson: IP subnetting](/lessons/ip-subnetting)

## Q56 | num | Databases · SQL with NOT EXISTS | 2 | m=2 neg=0 part=CS
Tables: Student(sNo, sName, dNo) = (S01, James, D01), (S02, Rocky, D01), (S03, Jackson, D02), (S04, Jane, D01), (S05, Milli, D02). Dept(dNo, dName) = (D01, CSE), (D02, EEE). Course(cNo, cName, dNo) = (C11, DS, D01), (C12, OS, D01), (C21, DE, D02), (C22, PT, D02), (C23, CV, D03). Register(sNo, cNo) = (S01, C11), (S01, C12), (S02, C11), (S03, C21), (S03, C22), (S03, C23), (S04, C11), (S04, C12), (S05, C11), (S05, C21). How many rows does this query return?
```sql
SELECT * FROM Student AS S WHERE NOT EXISTS
  (SELECT cNo FROM Course WHERE dNo = 'D01'
   EXCEPT
   SELECT cNo FROM Register WHERE sNo = S.sNo)
```

### Method 1: Shortcut, the query is "registered for every D01 course"
1. The inner query lists D01 courses the student has not registered for. NOT EXISTS keeps students for whom that list is empty.
2. D01 courses are C11 and C12. S01 has both, S02 only C11, S03 neither, S04 both, S05 only C11.
3. S01 and S04 qualify: 2 rows. **Answer 2.**

### Check it by computer
```python
reg = {('S01','C11'),('S01','C12'),('S02','C11'),('S03','C21'),('S03','C22'),('S03','C23'),
       ('S04','C11'),('S04','C12'),('S05','C11'),('S05','C21')}
d01 = {'C11', 'C12'}
print(sum(d01 <= {c for s2, c in reg if s2 == s} for s in ['S01','S02','S03','S04','S05']))
```

### Sources
- [Lesson: Relational algebra and SQL](/lessons/relational-algebra-and-sql)

## Q57 | num | Computer networks · count to infinity | 0.5 | m=2 neg=0 part=CS hint="The network is described in words. Round off to one decimal place."
Routers P, Q, R are connected in a line, P–Q–R, every link with cost 1. Distance-vector routing has converged. Then the link Q–R fails. P and Q send their updates at random times, at the same average rate. What is the probability that a routing loop forms between P and Q (leading to count to infinity)?

### Method 1: Shortcut, who speaks first after the failure?
1. Before the failure, P's vector says R is at distance 2 (through Q). Q sees the failure directly.
2. If Q sends first, it tells P that R is unreachable, and P drops its route: no loop.
3. If P sends first, Q hears "R at distance 2" from P and sets its route to R through P at cost 3, while P still routes through Q: a loop, and the counts climb.
4. With equal rates, each is equally likely to send first, so the probability is $\tfrac12$. **Answer 0.5.**

### Sources
- [Lesson: Computer networks](/lessons/computer-networks)
- [Wikipedia: Distance-vector routing protocol](https://en.wikipedia.org/wiki/Distance-vector_routing_protocol)

## Q58 | num | Graph theory · directed spanning trees | 24 | m=2 neg=0 part=CS
A directed graph on $V = \{1, 2, 3, 4, 5\}$ has an edge $i \to j$ exactly when $1 \le j \le i \le 5$. A directed spanning tree rooted at $r$ is a subgraph whose undirected version is a tree and which has a directed path from $r$ to every vertex. How many directed spanning trees are rooted at vertex 5?

### Method 1: Shortcut, every vertex picks a parent with a larger label
1. In a tree rooted at 5, every other vertex has exactly one incoming tree edge, from its parent. An edge $u \to v$ with $u \ne v$ exists only when $u > v$ (self-loops are useless).
2. Any choice of parents works, because labels strictly drop along every edge, so no cycle can form and each vertex traces back up to 5.
3. Vertex 4 has 1 choice (5), vertex 3 has 2, vertex 2 has 3 and vertex 1 has 4: $1 \cdot 2 \cdot 3 \cdot 4 = 24$. **Answer 24.**

### Method 2: Matrix-tree theorem
1. For trees directed away from the root, use the in-degree Laplacian $L = D_{in} - A$ (self-loops dropped) and delete the root's row and column. The determinant counts the trees.
2. With the root 5 removed, $L$ is triangular with diagonal 4, 3, 2, 1 (the in-degrees of 1 to 4 from larger labels), so the count is $24$.

### Check it by computer
```python
import numpy as np, itertools
A = np.array([[1 if j <= i else 0 for j in range(1, 6)] for i in range(1, 6)])
np.fill_diagonal(A, 0)
L = np.diag(A.sum(axis=0)) - A          # in-degree Laplacian
print(round(np.linalg.det(np.delete(np.delete(L, 4, 0), 4, 1))))
```

### Sources
- [Lesson: Graph theory](/lessons/graph-theory)
- [Wikipedia: Kirchhoff's theorem](https://en.wikipedia.org/wiki/Kirchhoff%27s_theorem)

## Q59 | num | Computer networks · transmission and propagation delay | 7.07..7.09 | m=2 neg=0 part=CS hint="Answer in milliseconds, rounded off to two decimal places."
A 100 Mbps link runs from an earth station (sender) to a satellite (receiver) at an altitude of 2100 km. Signals travel at $3 \times 10^8$ m/s. How long, in milliseconds, until the receiver has completely received a 1000-byte packet?

### Method 1: Shortcut, transmission plus propagation
1. Transmission: $8000 \text{ bits} / 10^8 \text{ bit/s} = 0.08$ ms.
2. Propagation: $2.1 \times 10^6 \text{ m} / 3 \times 10^8 \text{ m/s} = 7$ ms.
3. The last bit leaves after 0.08 ms and arrives 7 ms later: $7.08$ ms. **Answer 7.08.**

### Check it by computer
```python
print(round((8000 / 100e6 + 2100e3 / 3e8) * 1000, 2))
```

### Sources
- [Lesson: Switching and delays](/lessons/switching-and-delays)

## Q60 | num | Computer networks · TCP sequence numbers | 33 | m=2 neg=0 part=CS
TCP runs over a 1 Gbps link and the maximum segment lifetime (MSL) is 60 seconds. What is the least number of bits in the sequence number field so that sequence numbers do not wrap around within one MSL?

### Method 1: Shortcut, count bytes sent in one MSL
1. TCP numbers bytes. In 60 s at $10^9$ bit/s the sender can send $60 \times 10^9 / 8 = 7.5 \times 10^9$ bytes.
2. We need $2^k \ge 7.5 \times 10^9$. Since $2^{32} \approx 4.29 \times 10^9$ is too small and $2^{33} \approx 8.59 \times 10^9$ is enough, $k = 33$. **Answer 33.**

### Check it by computer
```python
import math
print(math.ceil(math.log2(60 * 1e9 / 8)))
```

### Sources
- [Lesson: Computer networks](/lessons/computer-networks)

## Q61 | num | Computer organisation · branch prediction speedup | 1.42..1.45 | m=2 neg=0 part=CS hint="Round off to two decimal places."
Processor X1 (2 GHz, 5-stage RISC pipeline, ideal CPI 1) runs a program in which 30% of instructions are branches, each costing a 2-cycle stall. X2 is identical but adds a branch predictor that is right 80% of the time: correctly predicted branches cost nothing, mispredicted ones still cost 2 cycles. There are no other hazards. What is the speedup of X2 over X1?

### Method 1: Shortcut, compare average CPIs
1. X1: CPI $= 1 + 0.3 \times 2 = 1.6$.
2. X2: only 20% of branches stall, so CPI $= 1 + 0.3 \times 0.2 \times 2 = 1.12$.
3. Same clock, so speedup $= 1.6 / 1.12 \approx 1.43$. **Answer 1.43.**

### Check it by computer
```python
print(round((1 + 0.3*2) / (1 + 0.3*0.2*2), 4))
```

### Sources
- [Lesson: Pipelining and hazards](/lessons/pipelining-hazards)

## Q62 | num | Data structures · queues | 0 | m=2 neg=0 part=CS hint="The figure is described in words."
Queue Q1 holds 1, 2, 3, 4 with 1 at the head; Q2 is empty. Only Enqueue(Q, element) and Dequeue(Q) are allowed, with no other storage. The goal is Q2 holding 4, 3, 2, 1 with 4 at the head (and Q1 empty). What is the least number of Enqueue operations on Q1 needed?

### Method 1: Shortcut, rotate Q2 instead of Q1
1. Move 1 into Q2: Q2 = [1].
2. Move 2 into Q2, then dequeue 1 from Q2 and enqueue it back: Q2 = [2, 1].
3. Move 3 in and rotate Q2 twice: [3, 2, 1]. Move 4 in and rotate three times: [4, 3, 2, 1].
4. Every Enqueue went to Q2; Q1 was only dequeued. So 0 Enqueues on Q1 are needed. **Answer 0.**

### Check it by computer
```python
from collections import deque
Q1, Q2, enq_q1 = deque([1, 2, 3, 4]), deque(), 0
for k in range(4):
    Q2.append(Q1.popleft())
    for _ in range(k): Q2.append(Q2.popleft())
print(list(Q2), enq_q1)
```

### Sources
- [Lesson: Arrays, stacks, queues and lists](/lessons/arrays-stacks-queues-lists)

## Q63 | num | Operating systems · file allocation | 153 | m=2 neg=0 part=CS
File system A uses contiguous allocation and B uses linked allocation. A 100-block file is stored in each. A new block, already in memory, must be inserted between blocks 50 and 51. There are free blocks after the file, and the file control blocks are in memory. With $n_A$ and $n_B$ the numbers of disk accesses needed in A and B, find $n_A + n_B$.

### Method 1: Shortcut, count reads and writes
1. A (contiguous): blocks 51 to 100 each move one place down: 50 reads and 50 writes. Then write the new block: 1. So $n_A = 101$.
2. B (linked): follow the chain to block 50: 50 reads. Write the new block with its pointer set to block 51: 1 write. Rewrite block 50 so it points to the new block: 1 write. So $n_B = 52$.
3. $n_A + n_B = 153$. **Answer 153.**

### Sources
- [Lesson: File systems](/lessons/file-systems)

## Q64 | num | Operating systems · LRU page replacement | 0.6 | m=2 neg=0 part=CS hint="Round off to one decimal place."
Demand paging with 4 page frames (initially empty) and LRU replacement runs the reference string 7, 2, 7, 3, 2, 5, 3, 4, 6, 7, 7, 1, 5, 6, 1. What is the page fault rate (faults divided by references)?

### Method 1: Shortcut, track the four most recent pages
1. 7, 2 fault; 7 hits; 3 faults; 2 hits; 5 faults (frames full: 7, 2, 3, 5); 3 hits.
2. 4 faults, evicting 7 (least recent); 6 faults, evicting 2; 7 faults, evicting 5; 7 hits.
3. 1 faults, evicting 3; 5 faults, evicting 4; 6 hits; 1 hits.
4. Faults: 9 out of 15, so the rate is $9/15 = 0.6$. **Answer 0.6.**

### Check it by computer
```python
ref = [7,2,7,3,2,5,3,4,6,7,7,1,5,6,1]
fr, faults = [], 0
for p in ref:
    if p in fr: fr.remove(p)
    else:
        faults += 1
        if len(fr) == 4: fr.pop(0)
    fr.append(p)
print(faults, faults / len(ref))
```

### Sources
- [Lesson: Processes and threads](/lessons/processes-and-threads)

## Q65 | num | Compiler design · syntax-directed translation | 80 | m=2 neg=0 part=CS
A translation scheme: $S \to S_1 \# T$ with $S.val = S_1.val \times T.val$; $S \to T$ with $S.val = T.val$; $T \to T_1 \% R$ with $T.val = T_1.val \div R.val$; $T \to R$ with $T.val = R.val$; $R \to id$ with $R.val = id.val$. What is $S.val$ at the root for the expression $20 \# 10 \% 5 \# 8 \% 2 \% 2$?

### Method 1: Shortcut, read off precedence and associativity
1. % sits lower in the grammar (inside T), so it binds tighter than #. Both rules are left recursive, so both are left associative.
2. The expression groups as $\big(20 \# (10 \% 5)\big) \# \big((8 \% 2) \% 2\big)$.
3. % is division: $10 \div 5 = 2$ and $(8 \div 2) \div 2 = 2$. # is multiplication: $20 \times 2 \times 2 = 80$. **Answer 80.**
4. Reading left to right with no precedence would give a different value, which is the usual trap.

### Check it by computer
```python
expr = "20#10%5#8%2%2"
terms = [t.split('%') for t in expr.split('#')]
val = 1
for t in terms:
    v = int(t[0])
    for r in t[1:]: v //= int(r)
    val *= v
print(val)
```

### Sources
- [Lesson: Intermediate code generation](/lessons/intermediate-code-generation)
- [Lesson: Lexing and parsing](/lessons/lexing-and-parsing)
