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
print(np.round((r+2)*(r+3)*(r+4)*(r+5), 6))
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
1. Among these six points, two lines are parallel only when one joins two midpoints and the other lies along the opposite side (the midpoint theorem). So one of PR, QS joins two midpoints, and the other uses two points of the third side.
2. T is a corner. Suppose S were a corner. If QS were the midsegment, S would be a midpoint, so QS must lie along a side, and PR joins two midpoints. P is then a midpoint on the side opposite T, so it is the midpoint of the side that does not contain T.
3. Now U is the one remaining point. Working through where the labels can go, every such placement puts U on a side with S, which is not allowed. So S can never be a corner. **Answer (b).**
4. A full check of all $6! = 720$ labellings (below) finds 30 valid ones, with P, U and R each appearing both at a corner and at a midpoint, so (a), (c) and (d) are false.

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
print(len(ok), any(L['S'] in side for L in ok))   # S never at a corner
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
5. Two ropes cannot close off four pieces together with R1 and R2 here, and 4 or 5 is more than needed.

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
