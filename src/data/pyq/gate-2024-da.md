---
id: gate-2024-da
exam: gate
year: 2024
subject: Data Science and Artificial Intelligence
title: GATE 2024, Data Science and Artificial Intelligence (DA)
paper: https://gate2025.iitr.ac.in/doc/download/2024/DA24S1.pdf
source: official
status: verified
key: Every answer was checked against the final answer key of GATE 2024 (organised by IISc Bengaluru), as republished by IIT Roorkee at https://gate2025.iitr.ac.in/doc/download/2024/DAFinalAnswerKey.pdf (listed on https://gate2025.iitr.ac.in/download.html); all 65 answers agree with it, and Q59 was given marks to all.
marking: 65 questions for 100 marks in 3 hours. General Aptitude (Q1 to Q10) carries 15 marks and the DA subject part (Q11 to Q65) 85 marks. A wrong MCQ loses 1/3 of a mark (1-mark questions) or 2/3 (2-mark questions, shown here as 0.66); MSQ and numerical-answer questions have no negative marks and no partial credit.
notes: GATE 2024 was the first year of the DA paper. Questions are restated in our own words; open the official paper for the exact wording and the figures. Options are listed in the paper's order, so (a) here is the paper's (A). The figures of Q2, Q9, Q42, Q43, Q51, Q53 and Q63 were read from the official paper and are described in words.
---

## Q1 | mcq | General aptitude · analogy | d | m=1 neg=0.33 part=GA
The arrow means "rising in intensity". The chain sick → infirm → moribund matches the chain silly → ___ → daft. Which word fills the blank?
- frown
- fawn
- vein
- vain

### Method 1: Shortcut, keep the meaning and the ladder
1. Sick, infirm, moribund are three steps of the same idea (ill, weak, close to death), each stronger than the last. So the blank must be a word between "silly" and "daft" in meaning: a mild kind of foolishness.
2. "Vain" can mean foolish or futile (a vain hope, a vain attempt), so it sits on the foolishness ladder. **Answer (d).**
3. "Frown" is a facial expression, "fawn" means to flatter (or a young deer) and "vein" is a blood vessel. None of them is about being foolish; they are there because they sound alike.

### Sources
- [Lesson: Verbal ability and grammar](/lessons/verbal-ability-grammar)
- [Cambridge Dictionary: vain](https://dictionary.cambridge.org/dictionary/english/vain)

## Q2 | mcq | General aptitude · map colouring | a | m=1 neg=0.33 part=GA
A figure is cut into 15 parts, and the parts are to be painted so that two parts sharing a boundary line (touching only at a corner does not count) never get the same colour. What is the least number of colours needed? The figure: an ellipse with a square inside it. Inside the square is a circle split into 3 sectors by three radii (one pointing straight up, two pointing down-left and down-right). Four slanted lines join the square's corners to the circle, making 4 four-sided parts between circle and square (top, right, bottom, left). From each corner of the square two short lines run out to the ellipse, so the ring between square and ellipse has 4 side parts (one along each side of the square) and 4 corner parts. That is $3 + 4 + 8 = 15$ parts.
- 4
- 3
- 5
- 6

### Method 1: Shortcut, find the spot where three colours run out
1. The three sectors all touch each other, so they need three different colours. Call the lower sector colour 1 and the two upper sectors colours 2 and 3.
2. The bottom four-sided part touches only the lower sector of the circle, but it also touches the left and the right four-sided parts. The left part touches the lower sector (colour 1) and the upper-left sector, so it can only take the colour of the upper-right sector. In the same way the right part can only take the colour of the upper-left sector.
3. Now the bottom part touches colours 1 (lower sector), and both upper-sector colours (through the left and right parts). All three colours are used up around it, so a fourth colour is needed. **Answer (a).**
4. Four colours are enough: the outer ring has 8 parts in a cycle, an even cycle, and none of its parts touches the circle, so two colours alternate around it. 3 is the tempting answer if you only look at the circle.

### Check it by computer
```python
V = ['Sl','Sr','Sb','Tt','Tr','Tb','Tl','Ot','Or','Ob','Ol','Otl','Otr','Obr','Obl']
E = [('Sl','Sr'),('Sr','Sb'),('Sb','Sl'),('Tt','Sl'),('Tt','Sr'),('Tr','Sr'),('Tr','Sb'),
     ('Tb','Sb'),('Tl','Sl'),('Tl','Sb'),('Tt','Tr'),('Tr','Tb'),('Tb','Tl'),('Tl','Tt'),
     ('Ot','Tt'),('Or','Tr'),('Ob','Tb'),('Ol','Tl'),('Ot','Otl'),('Otl','Ol'),('Ol','Obl'),
     ('Obl','Ob'),('Ob','Obr'),('Obr','Or'),('Or','Otr'),('Otr','Ot')]
adj = {v: set() for v in V}
for a, b in E: adj[a].add(b); adj[b].add(a)
def ok(k, col={}, i=0):
    if i == len(V): return True
    for c in range(k):
        if all(col.get(u) != c for u in adj[V[i]]):
            col[V[i]] = c
            if ok(k, col, i + 1): return True
            del col[V[i]]
    return False
print(next(k for k in range(1, 7) if ok(k)))  # 4
```

### Sources
- [Lesson: Graph theory](/lessons/graph-theory)
- [Four colour theorem](https://en.wikipedia.org/wiki/Four_color_theorem)

## Q3 | mcq | General aptitude · counting with divisibility | b | m=1 neg=0.33 part=GA
How many 4-digit positive integers divisible by 3 can be written using only the digits 1, 3, 4, 6, 7, with no digit repeated in a number?
- 24
- 48
- 72
- 12

### Method 1: Shortcut, drop one digit and check the digit sum
1. A 4-digit number with no repeats uses exactly four of the five digits, so it is fixed by which digit is left out.
2. The five digits add to $1 + 3 + 4 + 6 + 7 = 21$, a multiple of 3. The four kept digits add to $21 - (\text{dropped digit})$, which is a multiple of 3 only if the dropped digit is a multiple of 3: drop 3 or drop 6.
3. Each of these two digit sets can be arranged in $4! = 24$ ways, so there are $2 \times 24 = 48$ numbers. **Answer (b).**
4. 24 counts only one digit set; 72 or 12 come from mixing up which digits may be dropped.

### Check it by computer
```python
from itertools import permutations
print(sum(1 for p in permutations([1, 3, 4, 6, 7], 4) if int(''.join(map(str, p))) % 3 == 0))  # 48
```

### Sources
- [Lesson: Counting and recurrences](/lessons/counting-and-recurrences)
- [Divisibility rule](https://en.wikipedia.org/wiki/Divisibility_rule)

## Q4 | mcq | General aptitude · geometric series | b | m=1 neg=0.33 part=GA
Find the sum of the infinite series $2 + \frac12 + \frac13 + \frac14 + \frac18 + \frac19 + \frac1{16} + \frac1{27} + \cdots$
- $11/3$
- $7/2$
- $13/4$
- $9/2$

### Method 1: Shortcut, split into two geometric series
1. After the first term 2, the terms are powers of $\frac12$ ($\frac12, \frac14, \frac18, \frac1{16}, \dots$) mixed with powers of $\frac13$ ($\frac13, \frac19, \frac1{27}, \dots$).
2. $\frac12 + \frac14 + \frac18 + \cdots = \frac{1/2}{1 - 1/2} = 1$ and $\frac13 + \frac19 + \cdots = \frac{1/3}{1 - 1/3} = \frac12$.
3. Total $= 2 + 1 + \frac12 = \frac72$. **Answer (b).**
4. Rearranging is allowed here because every term is positive, so the series converges absolutely.

### Check it by computer
```python
from fractions import Fraction as F
s = 2 + sum(F(1, 2**k) for k in range(1, 60)) + sum(F(1, 3**k) for k in range(1, 40))
print(float(s))  # 3.5 (to machine precision)
```

### Sources
- [Lesson: Sequences and series](/lessons/sequences-and-series)
- [Geometric series](https://en.wikipedia.org/wiki/Geometric_series)

## Q5 | mcq | General aptitude · pie chart | b | m=1 neg=0.33 part=GA
A pie chart splits the valid votes among four candidates: A 40%, B 25%, C 20%, D 15%. In all 1,15,000 votes were cast, of which 5,000 were invalid. How many valid votes did B and C get together?
- 45,000
- 49,500
- 51,750
- 54,000

### Method 1: Shortcut, remove invalid votes first
1. Valid votes $= 1{,}15{,}000 - 5{,}000 = 1{,}10{,}000$. The percentages in the chart are shares of these.
2. B and C together have $25\% + 20\% = 45\%$, and $0.45 \times 1{,}10{,}000 = 49{,}500$. **Answer (b).**
3. Using all 1,15,000 votes gives 51,750, option (c): the trap the question sets.

### Sources
- [Lesson: Data interpretation](/lessons/data-interpretation)
- [Pie chart](https://en.wikipedia.org/wiki/Pie_chart)

## Q6 | mcq | General aptitude · inference | d | m=2 neg=0.66 part=GA
A short passage says: thousands of years ago some groups of people began dairy farming, and this went together with mutations in a particular gene that let those people digest milk from dairy animals. Which statement can be inferred?
- All human beings can digest dairy milk.
- No human being can digest dairy milk.
- Digesting dairy milk is essential for human beings.
- In human beings, the ability to digest dairy milk came from a mutated gene.

### Method 1: Shortcut, keep only what the passage supports
1. The passage links the ability to digest dairy milk to mutations in a gene. So that ability came from a mutated gene: (d). **Answer (d).**
2. (a) and (b) are sweeping claims about every human; the passage talks only about some groups. (c) talks about what is "essential", which the passage never discusses.

### Sources
- [Lesson: Reading comprehension](/lessons/reading-comprehension)
- [Lactase persistence](https://en.wikipedia.org/wiki/Lactase_persistence)

## Q7 | mcq | General aptitude · probability | a | m=2 neg=0.66 part=GA
At each birth a boy and a girl are equally likely. In a family with three children, what is the probability of exactly two girls and one boy?
- $3/8$
- $1/8$
- $1/4$
- $1/2$

### Method 1: Shortcut, count where the boy can be
1. The boy can be the first, second or third child: 3 orders (BGG, GBG, GGB).
2. Each order has probability $(1/2)^3 = 1/8$, so the answer is $3/8$. **Answer (a).**
3. $1/8$ forgets the three orders, and $1/4$ treats "two girls" as one of four equally likely counts (0, 1, 2, 3), which are not equally likely.

### Check it by computer
```python
from itertools import product
print(sum(1 for s in product('BG', repeat=3) if s.count('G') == 2) / 8)  # 0.375
```

### Sources
- [Lesson: Random variables and distributions](/lessons/random-variables-and-distributions)
- [Binomial distribution](https://en.wikipedia.org/wiki/Binomial_distribution)

## Q8 | mcq | General aptitude · simple interest | b | m=2 neg=0.66 part=GA
Person 1 puts Rs 10,000 in fund A, Rs 20,000 in fund B and Rs 20,000 in fund C. Person 2 puts Rs 20,000 in A, Rs 15,000 in B and Rs 15,000 in C. Funds B and C each return 15% a year. After one year Person 1's total is Rs 500 more than Person 2's. What is fund A's annual return?
- 7.5%
- 10%
- 15%
- 20%

### Method 1: Shortcut, compare only the differences
1. Both put in Rs 50,000, so the Rs 500 gap is a gap in returns only.
2. Person 1 has Rs 10,000 more in B and C (40,000 against 30,000), earning $0.15 \times 10{,}000 = 1{,}500$ more there. Person 2 has Rs 10,000 more in A, earning $10{,}000 \times r$ more.
3. $1{,}500 - 10{,}000\,r = 500$, so $r = 0.10$, that is 10%. **Answer (b).**
4. Check: Person 1 gets $1{,}000 + 6{,}000 = 7{,}000$, Person 2 gets $2{,}000 + 4{,}500 = 6{,}500$, a gap of 500.

### Sources
- [Lesson: Simple and compound interest](/lessons/simple-and-compound-interest)
- [Rate of return](https://en.wikipedia.org/wiki/Rate_of_return)

## Q9 | mcq | General aptitude · cube nets | a | m=2 neg=0.66 part=GA
Three views of one die are shown, each with one face on top and two faces in front (left and right): view 1 has 5 on top, 4 at front-left, 1 at front-right; view 2 has 4 on top, 6 at front-left, 3 at front-right; view 3 has 2 on top, 6 at front-left, 5 at front-right. Each option is a net: a column of four squares with one extra square to the left of the top square and one to the right of the bottom square. Reading the column top to bottom, with the left flap and right flap: (A) column 1, 4, 6, 2, left flap 5, right flap 3; (B) column 1, 4, 2, 6, left flap 5, right flap 3; (C) column 1, 3, 2, 4, left flap 5, right flap 6; (D) column 1, 4, 6, 3, left flap 5, right flap 2. Which net folds into this die?
- net (A)
- net (B)
- net (C)
- net (D)

### Method 1: Shortcut, find the opposite pairs first
1. From views 1 and 2, the faces next to 4 are 5, 1, 6 and 3, so 4 is opposite 2. From views 2 and 3, the faces next to 6 are 4, 3, 2 and 5, so 6 is opposite 1. That leaves 5 opposite 3.
2. In these nets, squares two apart in the column are opposite, and the two flaps (one left at the top, one right at the bottom) are opposite.
3. (A): 1 and 6 opposite, 4 and 2 opposite, flaps 5 and 3 opposite. All three pairs match. (B) puts 1 opposite 2, (C) puts 1 opposite 2, and (D) puts 4 opposite 3, so they are out. **Answer (a).**
4. Pairs alone don't settle the mirror image, so check one corner: folding (A) with 4 in front gives 1 on top, 6 below, 2 at the back, 5 on the left and 3 on the right, and then all three views appear with the right left-right order.

### Method 2: Check every view by computer
1. Give each face an outward direction, and for each view check the turning sense of (top, front-right, front-left) with a determinant: a real view of a cube corner gives $-1$.

### Check it by computer
```python
import numpy as np
n = {4: (0, -1, 0), 1: (0, 0, 1), 6: (0, 0, -1), 2: (0, 1, 0), 5: (-1, 0, 0), 3: (1, 0, 0)}  # net (A) folded
views = [(5, 1, 4), (4, 3, 6), (2, 5, 6)]  # (top, front-right, front-left)
print([round(np.linalg.det(np.array([n[t], n[r], n[l]]))) for t, r, l in views])  # [-1, -1, -1]
```

### Sources
- [Lesson: Spatial reasoning](/lessons/spatial-reasoning)
- [GATE 2024 DA official paper (see the figure)](https://gate2025.iitr.ac.in/doc/download/2024/DA24S1.pdf)

## Q10 | mcq | General aptitude · solid geometry | a | m=2 neg=0.66 part=GA
Two identical right circular cones are joined base to base, one pointing up and the other pointing down. A plane cuts the solid and passes through both apexes. What is the shape of the outer edge of the cross-section?
- A rhombus
- A triangle
- An ellipse
- A hexagon

### Method 1: Shortcut, a plane through the axis cuts each cone in a triangle
1. Both apexes lie on the common axis, so the plane contains the axis. A plane through the axis of a cone cuts it in an isosceles triangle whose base is a diameter of the base circle.
2. The two triangles share that diameter as their common base and point in opposite directions. Together they make a quadrilateral with four equal sides (each a slant height): a rhombus. **Answer (a).**
3. An ellipse comes from a slanted plane that misses the apexes, and a single triangle from cutting only one cone.

### Sources
- [Lesson: Geometry and mensuration](/lessons/geometry-and-mensuration)
- [Wolfram MathWorld: Bicone](https://mathworld.wolfram.com/Bicone.html)

## Q11 | mcq | Probability · Poisson and normal | a | m=1 neg=0.33 part=DA
Statement (i): a Poisson random variable has mean equal to its variance. Statement (ii): a standard normal random variable has mean 0 and variance 1. Which is right?
- Both (i) and (ii) are true
- (i) is true, (ii) is false
- (ii) is true, (i) is false
- Both are false

### Method 1: Shortcut, recall the two parameter facts
1. A Poisson variable with rate $\lambda$ has $E[X] = \lambda$ and $\operatorname{Var}(X) = \lambda$, so (i) holds.
2. "Standard normal" means $N(0, 1)$ by definition: mean 0, variance 1, so (ii) holds. **Answer (a).**

### Sources
- [Lesson: Random variables and distributions](/lessons/random-variables-and-distributions)
- [Poisson distribution](https://en.wikipedia.org/wiki/Poisson_distribution)

## Q12 | mcq | Probability · events | a | m=1 neg=0.33 part=DA
Three fair coins are tossed independently. $T$ is the event "at least two heads" and $S$ is the event "at least two tails". Find $P(T \cap S)$.
- 0
- 0.5
- 0.25
- 1

### Method 1: Shortcut, count the coins
1. "At least two heads" and "at least two tails" together need at least 4 coins, but there are only 3.
2. So $T$ and $S$ cannot happen together and $P(T \cap S) = 0$. **Answer (a).**
3. 0.25 comes from wrongly multiplying $P(T) = P(S) = 1/2$: the events are not independent, they are disjoint.

### Sources
- [Lesson: Conditional probability and Bayes](/lessons/conditional-probability-bayes)
- [Mutual exclusivity](https://en.wikipedia.org/wiki/Mutual_exclusivity)

## Q13 | mcq | Linear algebra · eigenvalues of a 2 by 2 matrix | b | m=1 neg=0.33 part=DA
For $M = \begin{pmatrix} 2 & -1 \\ 3 & 1 \end{pmatrix}$, which is true of its eigenvalues?
- They are real and non-negative.
- They are a pair of complex conjugates.
- One is a positive real and the other is zero.
- One is a non-negative real and the other a negative real.

### Method 1: Shortcut, trace and determinant
1. The characteristic polynomial is $\lambda^2 - (\text{trace})\lambda + \det = \lambda^2 - 3\lambda + 5$.
2. Its discriminant is $9 - 20 = -11 < 0$, so the roots $\frac{3 \pm i\sqrt{11}}{2}$ are a complex-conjugate pair. **Answer (b).**
3. A zero eigenvalue would need $\det = 0$ (here it is 5), and real eigenvalues of opposite signs would need $\det < 0$.

### Check it by computer
```python
import numpy as np
print(np.linalg.eigvals(np.array([[2, -1], [3, 1]])))  # [1.5+1.658j 1.5-1.658j]
```

### Sources
- [Lesson: Eigenvalues and eigenvectors](/lessons/eigenvalues-eigenvectors)
- [MIT OCW 18.06 Linear Algebra](https://ocw.mit.edu/courses/18-06sc-linear-algebra-fall-2011/)

## Q14 | mcq | Algorithms · DFS edge types | a | m=1 neg=0.33 part=DA note="Official answer (a). Strictly, the stated condition does not force a tree edge: Method 2 gives a graph where the edge is a back edge."
In an undirected, unweighted graph $G$, depth-first search is run from $s$. Let $d[u]$ be the shortest-path distance from $s$ to $u$. An edge $(u, v)$ has $d[u] < d[v]$, and DFS explores it first in the direction from $u$ to $v$. What kind of edge does it become?
- tree
- cross
- back
- gray

### Method 1: Shortcut, the intended reading
1. In DFS of an undirected graph every edge is either a tree edge or a back edge; cross and forward edges cannot occur, and "gray" is a vertex colour, not an edge type. That leaves (a) and (c).
2. The intended picture: $u$ is nearer to $s$ than $v$, and the edge is met first from $u$'s side, so $v$ is taken to be still undiscovered at that moment, and DFS walks down the edge to discover $v$: a tree edge. **Answer (a)**, the official key.

### Method 2: Why the condition alone is not enough
1. A back edge is met first from the descendant's side, pointing up to an ancestor that is still on the stack. Nothing stops that ancestor from being farther from $s$ in shortest-path terms, because DFS depth is not BFS distance.
2. Example: edges $s$–$a$, $s$–$u$, $a$–$v$, $v$–$w$, $w$–$u$, $v$–$u$, with DFS trying neighbours in the order listed in the code below. DFS goes $s 	o a 	o v 	o w 	o u$; then $u$ looks at $v$, which is gray (on the stack): a back edge, explored first from $u$ to $v$. Yet $d[u] = 1$ and $d[v] = 2$.
3. So under the stated condition the edge can be a back edge too. The official key gives (a), and that is the answer kept here.

### Check it by computer
```python
from collections import deque
adj = {'s': ['a', 'u'], 'a': ['s', 'v'], 'v': ['a', 'w', 'u'], 'w': ['v', 'u'], 'u': ['w', 'v', 's']}
d = {'s': 0}; q = deque('s')
while q:
    x = q.popleft()
    for y in adj[x]:
        if y not in d: d[y] = d[x] + 1; q.append(y)
seen, first = set(), {}
def dfs(x):
    seen.add(x)
    for y in adj[x]:
        e = frozenset((x, y))
        if e not in first:
            first[e] = (x, y, 'tree' if y not in seen else 'back')
            if y not in seen: dfs(y)
dfs('s')
print(d['u'], d['v'], first[frozenset('uv')])  # 1 2 ('u', 'v', 'back')
```

### Sources
- [Lesson: Graph traversals](/lessons/graph-traversals)
- [Depth-first search](https://en.wikipedia.org/wiki/Depth-first_search)

## Q15 | mcq | Calculus · second derivative test | a | m=1 neg=0.33 part=DA
$f: \mathbb{R} \to \mathbb{R}$ is twice differentiable, $f'(x^*) = 0$ and $f''(x^*) > 0$. What must $f$ have at $x^*$?
- a local minimum
- a global minimum
- a local maximum
- a global maximum

### Method 1: Shortcut, second derivative test
1. $f'(x^*) = 0$ makes $x^*$ a critical point, and $f''(x^*) > 0$ means the slope is increasing through it: negative just before, positive just after.
2. So $f$ falls then rises: a local minimum. **Answer (a).**
3. It need not be global: $f(x) = x^3 - 3x$ has $f'(1) = 0$, $f''(1) = 6 > 0$, yet $f(-3) = -18 < f(1) = -2$.

### Sources
- [Lesson: Maxima and minima](/lessons/maxima-and-minima)
- [Second derivative test](https://en.wikipedia.org/wiki/Derivative_test#Second-derivative_test_(single_variable))

## Q16 | mcq | Data structures · matching | a | m=1 neg=0.33 part=DA
Match column 1 with column 2. Column 1: (p) FIFO, (q) lookup operation, (r) LIFO. Column 2: (i) stacks, (ii) queues, (iii) hash tables.
- p–ii, q–iii, r–i
- p–ii, q–i, r–iii
- p–i, q–ii, r–iii
- p–i, q–iii, r–ii

### Method 1: Shortcut, recall each structure's defining rule
1. First in, first out is the rule of a queue: p–ii.
2. Fast lookup by key is what a hash table is for: q–iii.
3. Last in, first out is the rule of a stack: r–i. **Answer (a).**

### Sources
- [Lesson: Arrays, stacks, queues and lists](/lessons/arrays-stacks-queues-lists)
- [Lesson: Hashing](/lessons/hashing)

## Q17 | mcq | Machine learning · support vectors | d | m=1 neg=0.33 part=DA
Six labelled points: $x_1 = (1, 0)$, $x_2 = (0, 1)$ with label $+1$; $x_3 = (0, -1)$, $x_4 = (-1, 0)$ with label $-1$; $x_5 = (2, 2)$ with label $+1$; $x_6 = (-2, -2)$ with label $-1$. A hard-margin linear SVM is trained. Which could be the set of support vectors?
- $\{x_1, x_2, x_5\}$
- $\{x_3, x_4, x_5\}$
- $\{x_4, x_5\}$
- $\{x_1, x_2, x_3, x_4\}$

### Method 1: Shortcut, the data are symmetric about the line $x + y = 0$
1. Every positive point has a negative mirror image through the origin, so the widest gap is centred on the line $x_1 + x_2 = 0$.
2. The points nearest to this line are $(1, 0)$, $(0, 1)$, $(0, -1)$ and $(-1, 0)$, all at distance $1/\sqrt2$. The points $(2, 2)$ and $(-2, -2)$ are at distance $2\sqrt2$, far away.
3. So the support vectors are $x_1, x_2, x_3, x_4$. **Answer (d).**
4. Any set without points of both classes (a) or that includes the far points $x_5$ (b, c) cannot define the margin.

### Check it by computer
```python
import numpy as np
X = np.array([[1, 0], [0, 1], [0, -1], [-1, 0], [2, 2], [-2, -2]]); y = np.array([1, 1, -1, -1, 1, -1])
w, b = np.array([1, 1]), 0  # canonical scaling: y(w.x+b) >= 1
m = y * (X @ w + b)
print(m, "support vectors:", [int(i) + 1 for i in np.where(m == 1)[0]])  # [1 1 1 1 4 4] support vectors: [1, 2, 3, 4]
```

### Sources
- [Support vector machine](https://en.wikipedia.org/wiki/Support_vector_machine)
- [Stanford CS229 notes: support vector machines](https://cs229.stanford.edu/main_notes.pdf)

## Q18 | mcq | Machine learning · model types | c | m=1 neg=0.33 part=DA
Match column 1 with column 2. Column 1: (p) principal component analysis, (q) naive Bayes classifier, (r) logistic regression. Column 2: (i) discriminative model, (ii) dimensionality reduction, (iii) generative model.
- p–iii, q–i, r–ii
- p–ii, q–i, r–iii
- p–ii, q–iii, r–i
- p–iii, q–ii, r–i

### Method 1: Shortcut, ask what each one models
1. PCA finds a few directions that keep most of the variance: dimensionality reduction, p–ii.
2. Naive Bayes models $P(x \mid y)$ and $P(y)$, so it could generate data: generative, q–iii.
3. Logistic regression models $P(y \mid x)$ directly: discriminative, r–i. **Answer (c).**

### Sources
- [Lesson: Linear regression](/lessons/linear-regression)
- [Generative model](https://en.wikipedia.org/wiki/Generative_model)

## Q19 | mcq | Machine learning · k-means clusters | d | m=1 neg=0.33 part=DA
Euclidean k-means with $k = 3$ is run on 100 points. The points $(1, 1)$ and $(-1, 1)$ both end up in cluster 3. Which point must also be in cluster 3?
- $(0, 0)$
- $(0, 2)$
- $(2, 0)$
- $(0, 1)$

### Method 1: Shortcut, k-means cells are convex
1. A point belongs to cluster 3 when it is closer to centre 3 than to the other centres. Each such condition is a half-plane, so cluster 3's region is an intersection of half-planes: a convex set.
2. A convex set that holds $(1, 1)$ and $(-1, 1)$ holds the whole segment between them, including its midpoint $(0, 1)$. **Answer (d).**
3. $(0, 0)$, $(0, 2)$ and $(2, 0)$ are off that segment, so a cell boundary can cut them off.

### Sources
- [k-means clustering](https://en.wikipedia.org/wiki/K-means_clustering)
- [Voronoi diagram](https://en.wikipedia.org/wiki/Voronoi_diagram)

## Q20 | mcq | Machine learning · naive Bayes parameters | b | m=1 neg=0.33 part=DA
A naive Bayes classifier for two classes uses $K$ binary attributes, $K > 2$. How many parameters must be estimated?
- $2^K + 1$
- $2K + 1$
- $2^{K+1} + 1$
- $K^2 + 1$

### Method 1: Shortcut, one number per attribute per class, plus the prior
1. The class prior needs one number, $P(y = 1)$ (the other is $1 - P(y = 1)$).
2. Naive Bayes treats attributes as independent given the class, so for each class and each attribute it needs one number, $P(x_j = 1 \mid y)$: that is $2K$ numbers.
3. Total $2K + 1$. **Answer (b).**
4. $2^{K+1} + 1$ or $2^K + 1$ is the count without the independence assumption, the whole joint table.

### Sources
- [Naive Bayes classifier](https://en.wikipedia.org/wiki/Naive_Bayes_classifier)
- [Lesson: Estimation and MLE](/lessons/estimation-mle)

## Q21 | mcq | Data structures · open addressing | b | m=1 neg=0.33 part=DA
In a hash table with open addressing under uniform hashing, the load factor is $\alpha = n/m < 1$, and an unsuccessful search takes at most $1/(1 - \alpha)$ probes on average. On average, at most how many probes does inserting a new element take?
- $\ln\frac{1}{1 - \alpha}$
- $\frac{1}{1 - \alpha}$
- $1 + \frac{\alpha}{2}$
- $\frac{1}{1 + \alpha}$

### Method 1: Shortcut, an insert is an unsuccessful search
1. To insert a key we probe until we find an empty slot, exactly the probes an unsuccessful search for that key makes.
2. So the bound is the same: $1/(1 - \alpha)$. **Answer (b).**
3. $\frac1\alpha \ln\frac1{1-\alpha}$ (close to option (a)) is the bound for a successful search; $1 + \alpha/2$ is the chaining figure for a successful search.

### Sources
- [Lesson: Hashing](/lessons/hashing)
- [Open addressing](https://en.wikipedia.org/wiki/Open_addressing)

## Q22 | mcq | Machine learning · Fisher's linear discriminant | a | m=1 neg=0.33 part=DA
For two classes, $S_B$ and $S_W$ are the between-class and within-class scatter matrices in $\mathbb{R}^{d \times d}$, with $S_W$ invertible and $S_B \neq 0$. Fisher's criterion is $J(u) = \frac{u^\top S_B u}{u^\top S_W u}$. If $u^*$ maximises $J$ and $\lambda = J(u^*)$, which equation must hold?
- $S_W^{-1} S_B u^* = \lambda u^*$
- $S_W u^* = \lambda S_B u^*$
- $S_B S_W u^* = \lambda u^*$
- $u^{*\top} u^* = \lambda^2$

### Method 1: Shortcut, set the gradient of the ratio to zero
1. At a maximum, $\nabla J = 0$. Differentiating the ratio gives $2\frac{(u^\top S_W u) S_B u - (u^\top S_B u) S_W u}{(u^\top S_W u)^2} = 0$.
2. Divide by $u^\top S_W u$: $S_B u = J(u)\, S_W u = \lambda S_W u$, a generalised eigenvalue problem.
3. Multiply by $S_W^{-1}$: $S_W^{-1} S_B u^* = \lambda u^*$. **Answer (a).**
4. (b) has $S_W$ and $S_B$ the wrong way round, and (c) multiplies instead of inverting; (d) is not even scale-free (rescaling $u^*$ changes the left side but not $\lambda$).

### Check it by computer
```python
import numpy as np
rng = np.random.default_rng(0)
A = rng.normal(size=(3, 3)); Sw = A @ A.T + np.eye(3)
m = rng.normal(size=3); Sb = np.outer(m, m)
vals, vecs = np.linalg.eig(np.linalg.solve(Sw, Sb)); u = np.real(vecs[:, np.argmax(np.real(vals))])
J = lambda v: (v @ Sb @ v) / (v @ Sw @ v)
print(round(J(u), 6), round(max(J(rng.normal(size=3)) for _ in range(20000)), 6) <= round(J(u), 6))  # J(u*) and True
```

### Sources
- [Linear discriminant analysis](https://en.wikipedia.org/wiki/Linear_discriminant_analysis#Fisher's_linear_discriminant)
- [Lesson: Eigenvalues and eigenvectors](/lessons/eigenvalues-eigenvectors)

## Q23 | mcq | Artificial intelligence · admissible heuristics | d | m=1 neg=0.33 part=DA
$h_1$ and $h_2$ are admissible heuristics for A* search. Which of these is always admissible?
- $h_1 + h_2$
- $h_1 \times h_2$
- $h_1 / h_2$, with $h_2 \neq 0$
- $|h_1 - h_2|$

### Method 1: Shortcut, stay below the larger of the two
1. Admissible means never above the true cost $h^*$: $0 \le h_1, h_2 \le h^*$.
2. For non-negative numbers, $|h_1 - h_2| \le \max(h_1, h_2) \le h^*$, so it is always admissible. **Answer (d).**
3. The others can overshoot: with $h_1 = h_2 = h^* = 5$, the sum is 10 and the product 25. With $h^* = 1$, $h_1 = 1$, $h_2 = 0.5$, the ratio is 2.

### Sources
- [A* search algorithm](https://en.wikipedia.org/wiki/A*_search_algorithm)
- [UC Berkeley CS188: Introduction to Artificial Intelligence](https://inst.eecs.berkeley.edu/~cs188/)

## Q24 | mcq | Artificial intelligence · Bayesian network independence | c | m=1 neg=0.33 part=DA
Five random variables factor as $P(U, V, W, X, Y) = P(U)\,P(V)\,P(W \mid U, V)\,P(X \mid W)\,P(Y \mid W)$. Which statement is FALSE?
- $Y$ is conditionally independent of $V$ given $W$.
- $X$ is conditionally independent of $U$ given $W$.
- $U$ and $V$ are conditionally independent given $W$.
- $Y$ and $X$ are conditionally independent given $W$.

### Method 1: Shortcut, draw the network and spot the collider
1. The factorisation is the network $U \to W \leftarrow V$, $W \to X$, $W \to Y$.
2. $W$ is a collider (two arrows meet) on the path $U \to W \leftarrow V$. Conditioning on a collider opens the path, so $U$ and $V$ become dependent given $W$ ("explaining away"). Statement (c) is false. **Answer (c).**
3. The others are true: every path from $X$ or $Y$ to anything else passes through $W$ as a chain or fork, and conditioning on $W$ blocks it.

### Check it by computer
```python
import itertools, random
random.seed(1)
pW = {(u, v): random.random() for u in (0, 1) for v in (0, 1)}  # P(W=1|U,V)
def P(u, v, w): return 0.5 * 0.5 * (pW[u, v] if w else 1 - pW[u, v])
pw1 = sum(P(u, v, 1) for u in (0, 1) for v in (0, 1))
puv = P(1, 1, 1) / pw1
pu = sum(P(1, v, 1) for v in (0, 1)) / pw1; pv = sum(P(u, 1, 1) for u in (0, 1)) / pw1
print(round(puv, 4), round(pu * pv, 4))  # unequal: U, V dependent given W
```

### Sources
- [Bayesian network: d-separation](https://en.wikipedia.org/wiki/Bayesian_network#d-separation)
- [Lesson: Conditional probability and Bayes](/lessons/conditional-probability-bayes)

## Q25 | mcq | Artificial intelligence · alpha-beta pruning | c | m=1 neg=0.33 part=DA
In alpha-beta pruning, $\alpha$ is the ___(m)___ value found so far for MAX and $\beta$ is the ___(n)___ value found so far for MIN. Which pair is right?
- m = highest, n = highest
- m = lowest, n = highest
- m = highest, n = lowest
- m = lowest, n = lowest

### Method 1: Shortcut, each player keeps its best guarantee
1. MAX wants large values, so $\alpha$ records the highest value MAX is already sure of.
2. MIN wants small values, so $\beta$ records the lowest value MIN is already sure of. A branch is pruned once $\alpha \ge \beta$. **Answer (c).**

### Sources
- [Alpha-beta pruning](https://en.wikipedia.org/wiki/Alpha%E2%80%93beta_pruning)
- [UC Berkeley CS188: Introduction to Artificial Intelligence](https://inst.eecs.berkeley.edu/~cs188/)

## Q26 | mcq | Databases · relational algebra | c | m=1 neg=0.33 part=DA
Relations: Defender(name, rating, side, goals), Forward(name, rating, assists, goals), Team(name, club, price). Which test checks that every name in Team appears in Defender or in Forward? ($\varphi$ is the empty set.)
- $\pi_{name}(Team) - (\pi_{name}(Defender) \cap \pi_{name}(Forward)) = \varphi$
- $(\pi_{name}(Defender) \cap \pi_{name}(Forward)) - \pi_{name}(Team) = \varphi$
- $\pi_{name}(Team) - (\pi_{name}(Defender) \cup \pi_{name}(Forward)) = \varphi$
- $(\pi_{name}(Defender) \cup \pi_{name}(Forward)) - \pi_{name}(Team) = \varphi$

### Method 1: Shortcut, "A is inside B" means "A minus B is empty"
1. "Every Team name is a Defender or a Forward" says $\pi_{name}(Team) \subseteq \pi_{name}(Defender) \cup \pi_{name}(Forward)$.
2. $A \subseteq B$ exactly when $A - B = \varphi$, which is option (c). **Answer (c).**
3. (a) uses "and" (∩) instead of "or"; (b) and (d) test the opposite inclusion.

### Sources
- [Lesson: Relational algebra and SQL](/lessons/relational-algebra-and-sql)
- [Relational algebra](https://en.wikipedia.org/wiki/Relational_algebra)

## Q27 | mcq | Statistics · z-score | b | m=1 neg=0.33 part=DA
For the income of data scientists, the minimum is 46000, the maximum 170000, the mean 96000 and the standard deviation 21000. Which option is closest to the z-score of 106000?
- 0.217
- 0.476
- 0.623
- 2.304

### Method 1: Shortcut, distance from the mean in standard deviations
1. $z = \frac{106000 - 96000}{21000} = \frac{10000}{21000} \approx 0.476$. **Answer (b).**
2. The minimum and maximum are distractors; they matter for min-max scaling, not for z-scores.

### Sources
- [Standard score](https://en.wikipedia.org/wiki/Standard_score)
- [Lesson: Random variables and distributions](/lessons/random-variables-and-distributions)

## Q28 | msq | Data structures · rebuilding a full binary tree | a;b;c | m=1 neg=0 part=DA
For a full binary tree (every node has 0 or 2 children), which pairs of traversals always determine the tree uniquely? (i) preorder, (ii) inorder, (iii) postorder.
- (i) and (ii)
- (ii) and (iii)
- (i) and (iii)
- (ii) only

### Method 1: Shortcut, what each pair tells you
1. Preorder (or postorder) gives the root; inorder then splits the rest into left and right subtrees. Repeating this rebuilds any binary tree, so (a) and (b) work.
2. Preorder with postorder fails for general binary trees (a lone child could be left or right). In a full binary tree every internal node has two children, so after the root, the next preorder node is the left child's root, and its place in postorder marks where the left subtree ends. So (c) works too.
3. Inorder alone cannot fix the root: $a\,b\,c$ in order fits a tree rooted at $b$ and a chain rooted at $a$. **Answer (a), (b), (c).**

### Sources
- [Lesson: Trees, BSTs and heaps](/lessons/trees-bst-heaps)
- [Tree traversal](https://en.wikipedia.org/wiki/Tree_traversal)

## Q29 | msq | Logic · tautologies | b;c;d | m=1 neg=0 part=DA
For propositions $x$ and $y$, which are tautologies?
- $(\neg x \wedge y) \Rightarrow (y \Rightarrow x)$
- $(x \wedge \neg y) \Rightarrow (\neg x \Rightarrow y)$
- $(\neg x \wedge y) \Rightarrow (\neg x \Rightarrow y)$
- $(x \wedge \neg y) \Rightarrow (y \Rightarrow x)$

### Method 1: Shortcut, only the row that makes the left side true matters
1. An implication fails only when its left side is true and its right side false.
2. (a): the left side needs $x = F, y = T$. Then $y \Rightarrow x$ is $T \Rightarrow F$, false. Not a tautology.
3. (b): the left side needs $x = T, y = F$. Then $\neg x \Rightarrow y$ is $F \Rightarrow F$, true. Tautology.
4. (c): $x = F, y = T$ makes $\neg x \Rightarrow y$ equal $T \Rightarrow T$, true. (d): $x = T, y = F$ makes $y \Rightarrow x$ equal $F \Rightarrow T$, true. **Answer (b), (c), (d).**

### Check it by computer
```python
imp = lambda p, q: (not p) or q
forms = {'a': lambda x, y: imp(not x and y, imp(y, x)), 'b': lambda x, y: imp(x and not y, imp(not x, y)),
         'c': lambda x, y: imp(not x and y, imp(not x, y)), 'd': lambda x, y: imp(x and not y, imp(y, x))}
print([k for k, f in forms.items() if all(f(x, y) for x in (0, 1) for y in (0, 1))])  # ['b', 'c', 'd']
```

### Sources
- [Lesson: Propositional and first-order logic](/lessons/propositional-and-first-order-logic)
- [Tautology (logic)](https://en.wikipedia.org/wiki/Tautology_(logic))

## Q30 | num | Algorithms · quicksort swaps | 0 | m=1 neg=0 part=DA
The array $[60, 70, 80, 90, 100]$ is sorted into ascending order with in-place quicksort that always picks the last element as pivot. What is the minimum number of swaps performed?

### Method 1: Shortcut, a sorted array never needs an exchange
1. The array is already in ascending order. With the last element as pivot, every other element is smaller than the pivot, so partitioning leaves every element where it is, and the pivot is already in its final place.
2. The same happens in each smaller call. No two different elements ever trade places, so the least number of swaps is 0. **Answer 0.**
3. A textbook Lomuto partition still runs "swap A[i] with A[j]" with $i = j$ (an element with itself). Those self-swaps move nothing, and the official key counts 0.

### Check it by computer
```python
def qs(a, lo, hi, cnt):
    if lo < hi:
        p, i = a[hi], lo - 1
        for j in range(lo, hi):
            if a[j] <= p:
                i += 1
                if i != j: a[i], a[j] = a[j], a[i]; cnt[0] += 1
        if i + 1 != hi: a[i + 1], a[hi] = a[hi], a[i + 1]; cnt[0] += 1
        qs(a, lo, i, cnt); qs(a, i + 2, hi, cnt)
a, c = [60, 70, 80, 90, 100], [0]; qs(a, 0, 4, c); print(a, c[0])  # real exchanges: 0
```

### Sources
- [Lesson: Searching and sorting](/lessons/searching-and-sorting)
- [Quicksort](https://en.wikipedia.org/wiki/Quicksort)

## Q31 | num | Databases · SQL join with filters | 3 | m=1 neg=0 part=DA
Raider(ID, Name, Raids, RaidPoints) has rows (1, Arjun, 200, 250), (2, Ankush, 190, 219), (3, Sunil, 150, 200), (4, Reza, 150, 190), (5, Pratham, 175, 220), (6, Gopal, 193, 215). Team(City, ID, BidPoints) has rows (Jaipur, 2, 200), (Patna, 3, 195), (Hyderabad, 5, 175), (Jaipur, 1, 250), (Patna, 4, 200), (Jaipur, 6, 200); Team.ID refers to Raider.ID. How many rows does this query return?
`SELECT * FROM Raider, Team WHERE Raider.ID = Team.ID AND City = "Jaipur" AND RaidPoints > 200;`

### Method 1: Shortcut, list the Jaipur raiders and check their points
1. Jaipur rows in Team have IDs 2, 1 and 6.
2. Their RaidPoints are 219, 250 and 215, all above 200. So all three rows pass. **Answer 3.**

### Check it by computer
```python
import sqlite3
c = sqlite3.connect(':memory:')
c.execute('create table Raider(ID, Name, Raids, RaidPoints)'); c.execute('create table Team(City, ID, BidPoints)')
c.executemany('insert into Raider values (?,?,?,?)', [(1,'Arjun',200,250),(2,'Ankush',190,219),(3,'Sunil',150,200),(4,'Reza',150,190),(5,'Pratham',175,220),(6,'Gopal',193,215)])
c.executemany('insert into Team values (?,?,?)', [('Jaipur',2,200),('Patna',3,195),('Hyderabad',5,175),('Jaipur',1,250),('Patna',4,200),('Jaipur',6,200)])
print(len(c.execute("select * from Raider, Team where Raider.ID = Team.ID and City = 'Jaipur' and RaidPoints > 200").fetchall()))  # 3
```

### Sources
- [Lesson: Relational algebra and SQL](/lessons/relational-algebra-and-sql)
- [SQLite: SELECT](https://www.sqlite.org/lang_select.html)

## Q32 | num | Data structures · deque | 17 | m=1 neg=0 part=DA
Starting from an empty double-ended queue D, run: insertFirst(10), insertLast(32), a ← removeFirst(), insertLast(28), insertLast(17), a ← removeFirst(), a ← removeLast(). What is the final value of $a$?

### Method 1: Shortcut, trace the deque front to back
1. insertFirst(10): [10]. insertLast(32): [10, 32]. removeFirst: $a = 10$, leaving [32].
2. insertLast(28): [32, 28]. insertLast(17): [32, 28, 17]. removeFirst: $a = 32$, leaving [28, 17].
3. removeLast: $a = 17$. **Answer 17.**

### Check it by computer
```python
from collections import deque
D = deque(); D.appendleft(10); D.append(32); a = D.popleft(); D.append(28); D.append(17); a = D.popleft(); a = D.pop()
print(a)  # 17
```

### Sources
- [Lesson: Arrays, stacks, queues and lists](/lessons/arrays-stacks-queues-lists)
- [Double-ended queue](https://en.wikipedia.org/wiki/Double-ended_queue)

## Q33 | num | Calculus · derivative of the sigmoid | 0.24 | m=1 neg=0 part=DA
$f(x) = \frac{1}{1 + e^{-x}}$. At the point where $f(x) = 0.4$, what is $f'(x)$, rounded to two decimal places?

### Method 1: Shortcut, $f' = f(1 - f)$
1. Differentiating, $f'(x) = \frac{e^{-x}}{(1 + e^{-x})^2} = f(x)\,(1 - f(x))$.
2. With $f = 0.4$: $f' = 0.4 \times 0.6 = 0.24$. **Answer 0.24.**

### Check it by computer
```python
import math
x = -math.log(1 / 0.4 - 1)  # where f(x) = 0.4
h = 1e-6; f = lambda t: 1 / (1 + math.exp(-t))
print(round((f(x + h) - f(x - h)) / (2 * h), 4))  # 0.24
```

### Sources
- [Lesson: Limits, continuity and differentiability](/lessons/limits-continuity-differentiability)
- [Logistic function: derivative](https://en.wikipedia.org/wiki/Logistic_function#Derivative)

## Q34 | num | Statistics · updating a mean | 42 | m=1 neg=0 part=DA
A sample of 50 points has mean 40. One more point, 142, is added. What is the new mean?

### Method 1: Shortcut, work with the total
1. Old total $= 50 \times 40 = 2000$. New total $= 2000 + 142 = 2142$.
2. New mean $= 2142 / 51 = 42$. **Answer 42.**
3. Quick check: the new point is $102$ above the old mean, and it is shared over 51 points: $40 + 102/51 = 42$.

### Sources
- [Lesson: Ratios, mixtures and averages](/lessons/ratios-mixtures-averages)
- [Arithmetic mean](https://en.wikipedia.org/wiki/Arithmetic_mean)

## Q35 | num | Linear algebra · determinant | 0 | m=1 neg=0 part=DA
$M = \begin{pmatrix} 1 & 2 & 3 \\ 3 & 1 & 3 \\ 4 & 3 & 6 \end{pmatrix}$. Find $\det(M^2 + 12M)$.

### Method 1: Shortcut, $M$ is singular
1. Row 3 is row 1 plus row 2, so $\det M = 0$.
2. $M^2 + 12M = M(M + 12I)$, so $\det(M^2 + 12M) = \det M \cdot \det(M + 12I) = 0$. **Answer 0.**

### Check it by computer
```python
import numpy as np
M = np.array([[1, 2, 3], [3, 1, 3], [4, 3, 6]])
print(round(np.linalg.det(M @ M + 12 * M), 6))  # 0.0 (up to rounding)
```

### Sources
- [Lesson: Systems of equations and determinants](/lessons/systems-of-equations-and-determinants)
- [Determinant: multiplicativity](https://en.wikipedia.org/wiki/Determinant#Multiplicativity_and_matrix_groups)
