---
id: gate-2026-da
exam: gate
year: 2026
subject: Data Science and Artificial Intelligence
title: GATE 2026, Data Science and Artificial Intelligence (DA)
paper: https://gate2026.iitg.ac.in/doc/download/2026/QPs/DA.pdf
source: official
status: verified
key: Every answer was checked against the final answer key published by IIT Guwahati (https://gate2026.iitg.ac.in/doc/download/2026/Keys/DA_Keys.pdf, also at https://gate2027.iitm.ac.in/static/doc/download/2026/Keys/DA_Keys.pdf); all 65 questions agree with it, and numerical answers carry the key's accepted range.
marking: 65 questions for 100 marks in 3 hours. General Aptitude (Q1 to Q10) carries 15 marks and the DA subject part (Q11 to Q65) 85 marks. A wrong MCQ loses 1/3 of a mark (1-mark questions) or 2/3 (2-mark questions, shown here as 0.66); MSQ and numerical-answer questions have no negative marks and no partial credit.
notes: Questions are restated in our own words; open the official paper for the exact wording and the figures. Options are listed in the paper's order, so (a) here is the paper's (A). The B+ tree of Q41 is redrawn as a figure. The figures of Q30 and Q43 are described from public solutions that agree with the official key.
---

## Q1 | mcq | General aptitude · analogy | b | m=1 neg=0.33 part=GA
Complete the analogy. Verbosity is to brevity as insolence is to which word?
- Innocence
- Respect
- Solace
- Wealth

### Method 1: Shortcut, name the relation first
1. Verbosity (using too many words) and brevity (using few) are opposites.
2. Insolence means rude, disrespectful behaviour; its opposite is respect. **Answer (b).**
3. Innocence is the opposite of guilt, solace means comfort, and wealth has nothing to do with manners, so none of them is an antonym of insolence.

### Sources
- [Lesson: Verbal ability and grammar](/lessons/verbal-ability-grammar)
- [Cambridge Dictionary: insolence](https://dictionary.cambridge.org/dictionary/english/insolence)

## Q2 | mcq | General aptitude · digits | b | m=1 neg=0.33 part=GA
The digits of a three-digit number multiply to 70. What is the sum of its digits?
- 12
- 14
- 16
- 18

### Method 1: Shortcut, factorise into single digits
1. $70 = 2 \times 5 \times 7$. Each digit is at most 9, so 10, 14 and 35 cannot be digits.
2. Using a digit 1 would need the other two to multiply to 70, which two single digits cannot do. So the digits are exactly 2, 5 and 7.
3. Their sum is $2 + 5 + 7 = 14$, whatever the order (257, 572, ...). **Answer (b).**

### Check it by computer
```python
print({sum(map(int, str(n))) for n in range(100, 1000) if eval("*".join(str(n))) == 70})  # {14}
```

### Sources
- [Lesson: Number systems](/lessons/number-systems)

## Q3 | mcq | General aptitude · spatial reasoning | a | m=1 neg=0.33 part=GA
The figure shows four black puzzle pieces: a left triangle whose inner edge has a semicircular bite and a pointed notch, a top strip shaped like an inverted trapezoid with a semicircular bite, a right triangle whose inner edge has a beak-shaped notch, and a bottom strip with two triangular bumps. Four black squares, P, Q, R and S, each have a white silhouette in the middle (a round head, a beak and a tilted square body, in different versions). Which square can be made by using each piece exactly once with no overlaps?
- P
- Q
- R
- S

### Method 1: Shortcut, the white hole is the union of the notches
1. When the four pieces close into a square, the white shape in the middle is exactly what the notches leave empty.
2. The two semicircular bites meet to make the round head, the long pointed notch on the right piece makes a long thin beak, and the bites of the left and bottom pieces leave a square body tilted at 45°.
3. Only P shows all three: a round head, a long beak pointing right and a tilted square body. **Answer (a).**
4. Q has no long beak, R's body is cut off flat at the bottom, and S's head is not round, so none of them can be built from these pieces.

### Sources
- [Lesson: Spatial reasoning](/lessons/spatial-reasoning)
- [GATE 2026 DA official paper (see the figure)](https://gate2026.iitg.ac.in/doc/download/2026/QPs/DA.pdf)

## Q4 | mcq | General aptitude · logarithms | c | m=1 neg=0.33 part=GA
$m$ and $n$ are distinct positive reals with $m > n$. Let $x = n^{\log_{10} m}$ and $y = m^{\log_{10} n}$. Which is true?
- $x > y$
- $x < y$
- $x = y$
- $x = \log_{10} y$

### Method 1: Shortcut, take logs of both
1. $\log_{10} x = \log_{10} m \cdot \log_{10} n$ and $\log_{10} y = \log_{10} n \cdot \log_{10} m$.
2. The two logs are equal, so $x = y$ for every such $m, n$. **Answer (c).**
3. The condition $m > n$ is a distraction: it would matter only if the exponents and bases were not swapped symmetrically.

### Method 2: Try numbers
1. $m = 100$, $n = 10$: $x = 10^{2} = 100$ and $y = 100^{1} = 100$. Equal, which rules out (a) and (b); and $\log_{10} 100 = 2 \ne 100$, so (d) fails too.

### Sources
- [Lesson: Equations, inequalities and functions](/lessons/equations-inequalities-functions)
- [Logarithm identities](https://en.wikipedia.org/wiki/List_of_logarithmic_identities)

## Q5 | mcq | General aptitude · logical reasoning | d | m=1 neg=0.33 part=GA
Using only this sentence: "If the actor's latest movie had been a commercial success, he would have earned enough money to sponsor his next movie." Which statement must be true?
- The actor will certainly sponsor his next movie.
- His latest movie was a commercial success.
- The actor made enough money from his latest movie.
- His latest movie was not a commercial success.

### Method 1: Shortcut, read the grammar of the condition
1. "If it had been ..., he would have ..." is a counterfactual: English uses it only for something that did not happen.
2. So the speaker is telling us the movie was not a commercial success. **Answer (d).**
3. (b) and (c) contradict this, and (a) is about the future, which the sentence does not settle.

### Sources
- [Lesson: Verbal ability and grammar](/lessons/verbal-ability-grammar)
- [British Council: third conditional](https://learnenglish.britishcouncil.org/grammar/b1-b2-grammar/conditionals-third-mixed)

## Q6 | mcq | General aptitude · prepositions | a | m=2 neg=0.66 part=GA
A sentence about two people parting has three blanks: they said goodbye ___ the door ___ the cabin that the speaker had rented ___ the night. Which prepositions fill the blanks in order?
- at; of; for
- for; at; of
- of; for; in
- in; of; for

### Method 1: Shortcut, test each blank alone
1. You stand **at** a door (a point), not "in" it.
2. The door belongs to the cabin: the door **of** the cabin.
3. A room or cabin is rented **for** a stretch of time: for the night. **Answer (a).**
4. Each other option breaks at least one blank, for example "for the door" or "in the door".

### Sources
- [Lesson: Verbal ability and grammar](/lessons/verbal-ability-grammar)
- [Cambridge Grammar: at, in, on](https://dictionary.cambridge.org/grammar/british-grammar/at-on-and-in-place)

## Q7 | mcq | General aptitude · mean, median, mode | b | m=2 neg=0.66 part=GA
Five integers are chosen from $0$ to $20$ (repeats allowed). Their mean is 12, their median is 18, and 20 is the only mode. Ignoring order, how many such collections are there?
- 0
- 1
- 2
- 3

### Method 1: Shortcut, fix the top half first
1. Sort them: $a \le b \le 18 \le d \le e$. The sum is $5 \times 12 = 60$.
2. 20 must appear more often than anything else. It cannot appear three times (then the median would be 20), so $d = e = 20$, and no other value may appear twice.
3. Then $a + b = 60 - 18 - 40 = 2$, with $a \ne b$ and neither equal to 18: only $\{0, 2\}$ works ($\{1, 1\}$ would tie with 20 as a mode).
4. The only collection is $\{0, 2, 18, 20, 20\}$. **Answer (b).**

### Check it by computer
```python
from itertools import combinations_with_replacement as cwr
from statistics import multimode
print(sum(1 for c in cwr(range(21), 5) if sum(c) == 60 and sorted(c)[2] == 18 and multimode(c) == [20]))  # 1
```

### Sources
- [Lesson: Ratios, mixtures and averages](/lessons/ratios-mixtures-averages)

## Q8 | mcq | General aptitude · logic puzzle | d | m=2 neg=0.66 part=GA
Rishi and Swathi are in Class 5; Pavan and Tanvi are in Class 4. Rishi and Pavan are boys, Swathi and Tanvi are girls. They play three chess games one after another, and whoever loses a game plays no more games. We know: (i) only the first game was between two students of the same class; (ii) Class 5 students won more games than Class 4 students; (iii) boys won two games and girls won one. Which student never lost?
- Pavan
- Rishi
- Swathi
- Tanvi

### Method 1: Shortcut, follow the survivors
1. Three games knock out three players, so exactly one student never loses.
2. Could game 1 be Pavan v Tanvi? Then Class 4 wins it, so Class 5 must win games 2 and 3. But after Class 5 wins game 2, no Class 4 player is left, and game 3 would be Rishi v Swathi, a same-class game. That breaks (i), so game 1 is Rishi v Swathi.
3. Call its winner W. Games 2 and 3 are cross-class. If W lost game 2, game 3 would be Pavan v Tanvi, again same class; so W wins game 2 and meets the last Class 4 student in game 3.
4. If W were Swathi, girls would already have two wins, breaking (iii). So W is Rishi, with two boy wins; game 3 must be a girl's win, so Rishi beat Pavan in game 2 and Tanvi beat Rishi in game 3.
5. Everyone except Tanvi has lost a game. **Answer (d).**

### Check it by computer
```python
import itertools
cls = {'R': 5, 'S': 5, 'P': 4, 'T': 4}; boys = {'R', 'P'}; found = set()
def play(active, games):
    if len(games) == 3:
        same = [cls[w] == cls[l] for w, l in games]
        if same == [True, False, False] and sum(cls[w] == 5 for w, l in games) >= 2 and sum(w in boys for w, l in games) == 2:
            found.add(tuple(active))
        return
    for a, b in itertools.combinations(sorted(active), 2):
        for w, l in ((a, b), (b, a)):
            play(active - {l}, games + [(w, l)])
play({'R', 'S', 'P', 'T'}, [])
print(found)  # {('T',)}
```

### Sources
- [Lesson: Arrangements and puzzles](/lessons/arrangements-and-puzzles)

## Q9 | mcq | General aptitude · digit puzzle | c | m=2 neg=0.66 part=GA
$P, Q, R, S, X, Y$ are six different digits. The two-digit numbers $PQ$ and $RS$ are consecutive integers, and $(PQ)^2 + (RS)^2$ equals the three-digit number $XYP$. What is $Y$?
- 4
- 5
- 6
- 7

### Method 1: Shortcut, bound the size, then use the last digit
1. Two consecutive squares add to at most 999, so $PQ \le 21$: the candidates are $10, 11, \dots, 21$.
2. The sum must end in $P$, the first digit of $PQ$, which is 1 or 2. Try the pair $19, 20$: $361 + 400 = 761$, which ends in 1 = P. Digits 1, 9, 2, 0, 7, 6 are all different.
3. So $XYP = 761$ and $Y = 6$. **Answer (c).**

### Check it by computer
```python
for a in range(10, 99):
    s = a * a + (a + 1) ** 2
    d = [a // 10, a % 10, (a + 1) // 10, (a + 1) % 10, s // 100, s // 10 % 10]
    if 100 <= s <= 999 and s % 10 == a // 10 and len(set(d)) == 6:
        print(a, a + 1, s)  # 19 20 761
```

### Sources
- [Lesson: Number systems](/lessons/number-systems)

## Q10 | mcq | General aptitude · circle geometry | c | m=2 neg=0.66 part=GA
$P, Q, R$ lie on a circle with centre $O$ and radius 10 cm. $PQ = RQ$ and $\angle PQR = 45^\circ$. The figure shades the region bounded by $P \to Q \to R \to O \to P$ (O lies inside triangle PQR). What is its area in cm²?
- $50$
- $25\sqrt{2}$
- $50\sqrt{2}$
- $100$

### Method 1: Shortcut, split along OQ
1. An inscribed angle is half the central angle on the same arc, so $\angle POR = 90^\circ$.
2. Since $PQ = RQ$, the arcs $PQ$ and $QR$ are equal: each is $(360^\circ - 90^\circ)/2 = 135^\circ$, so $\angle POQ = \angle QOR = 135^\circ$.
3. The shaded region is triangles $OPQ$ and $OQR$: area $= 2 \times \tfrac12 \cdot 10 \cdot 10 \sin 135^\circ = 100 \cdot \tfrac{\sqrt2}{2} = 50\sqrt2$. **Answer (c).**

### Method 2: Big triangle minus the small one
1. $PR = 10\sqrt2$ and $O$ is $5\sqrt2$ from $PR$; $Q$ is on the far side, at height $10 + 5\sqrt2$ above $PR$.
2. Area of $PQR = \tfrac12 \cdot 10\sqrt2 \cdot (10 + 5\sqrt2) = 50\sqrt2 + 50$; area of $POR = 50$.
3. Shaded area $= 50\sqrt2 + 50 - 50 = 50\sqrt2 \approx 70.7$. (50 is the tempting wrong answer: it is the triangle $POR$ that is left out.)

### Check it by computer
```python
import math
O = (0, 0); P = (10 * math.cos(math.radians(-45)), 10 * math.sin(math.radians(-45)))
R = (10 * math.cos(math.radians(225)), 10 * math.sin(math.radians(225))); Q = (0, 10)
pts = [P, Q, R, O]
area = abs(sum(pts[i][0] * pts[(i + 1) % 4][1] - pts[(i + 1) % 4][0] * pts[i][1] for i in range(4))) / 2
print(round(area, 3), round(50 * math.sqrt(2), 3))  # 70.711 70.711
```

### Sources
- [Lesson: Geometry and mensuration](/lessons/geometry-and-mensuration)
- [Inscribed angle theorem](https://en.wikipedia.org/wiki/Inscribed_angle)

## Q11 | mcq | Machine learning · PCA | b | m=1 neg=0.33 part=DA
PCA is used to reduce 100 features to 10. What is the angle $\theta$ between the first and the tenth principal components?
- $\theta = 0^\circ$
- $\theta = 90^\circ$
- $90^\circ < \theta \le 180^\circ$
- $0 < \theta < 90^\circ$

### Method 1: Shortcut, principal components are orthonormal
1. The principal components are eigenvectors of the (symmetric) covariance matrix, chosen to be orthonormal.
2. Any two different components are perpendicular, so $\theta = 90^\circ$. **Answer (b).**
3. 0° would mean the same direction (no new information), and any other angle would mean the components are correlated, which PCA removes by construction.

### Sources
- [Lesson: Eigenvalues and eigenvectors](/lessons/eigenvalues-eigenvectors)
- [Principal component analysis](https://en.wikipedia.org/wiki/Principal_component_analysis)

## Q12 | mcq | Machine learning · cross-validation | c | m=1 neg=0.33 part=DA
A 10-class classifier takes 512-dimensional inputs. Of 1000 samples, the first 100 are kept aside for testing, and leave-one-out cross-validation (LOOCV) is used for model selection before testing. How many validation splits does LOOCV make?
- 10
- 512
- 900
- 1000

### Method 1: Shortcut, one split per training sample
1. LOOCV leaves out one sample at a time from the data used for model selection.
2. The test set is never touched during model selection, so LOOCV runs on $1000 - 100 = 900$ samples and makes 900 splits. **Answer (c).**
3. 10 (classes) and 512 (dimensions) are distractors; 1000 forgets that the test samples are held out.

### Sources
- [Lesson: Linear regression](/lessons/linear-regression)
- [Cross-validation (statistics)](https://en.wikipedia.org/wiki/Cross-validation_(statistics))

## Q13 | mcq | Artificial intelligence · search | c | m=1 neg=0.33 part=DA
Which of these is **not** an uninformed search algorithm?
- Breadth-first search
- Depth-first search
- A* search
- Depth-limited search

### Method 1: Shortcut, look for a heuristic
1. Uninformed (blind) search uses only the problem definition: BFS, DFS and depth-limited search never estimate distance to the goal.
2. A* orders nodes by $f(n) = g(n) + h(n)$, where $h$ is a heuristic estimate of the remaining cost. That makes it informed. **Answer (c).**

### Sources
- [Lesson: Graph traversals](/lessons/graph-traversals)
- [A* search algorithm](https://en.wikipedia.org/wiki/A*_search_algorithm)

## Q14 | mcq | Artificial intelligence · first-order logic | c | m=1 neg=0.33 part=DA
Predicate names mean what they say. Which statement is **not** true?
- $\forall x\,\forall y\; Classmate(x,y) \Rightarrow Classmate(y,x)$
- $\forall x\; Likes(x, Icecream) \Rightarrow \neg\exists x\; \neg Likes(x, Icecream)$
- "Each king is a person" is equivalent to $\forall x\; IsKing(x) \wedge IsPerson(x)$
- "All humans are mortal" is equivalent to $\forall x\; IsHuman(x) \Rightarrow IsMortal(x)$

### Method 1: Shortcut, "every A is a B" uses an implication
1. "Each king is a person" says: for every $x$, if $x$ is a king then $x$ is a person, that is $\forall x\, IsKing(x) \Rightarrow IsPerson(x)$.
2. The formula in (c) says everything in the domain is both a king and a person, which is far stronger. So (c) is false. **Answer (c).**
3. (d) is the correct pattern; (a) is true because being classmates is symmetric; (b) is a valid equivalence ($\forall x\, L(x)$ is the same as $\neg \exists x\, \neg L(x)$).

### Sources
- [Lesson: Propositional and first-order logic](/lessons/propositional-and-first-order-logic)
- [Stanford Encyclopedia: Classical logic](https://plato.stanford.edu/entries/logic-classical/)

## Q15 | mcq | Algorithms · quicksort | d | m=1 neg=0.33 part=DA
Quicksort sorts $n$ distinct elements in random order, always taking the first element of the current subarray as pivot; partitioning takes time linear in the subarray size. Which recurrence gives the expected time $T(n)$?
- $T(n) = T(1) + T(n-1) + O(n)$
- $T(n) = T(n/4) + T(3n/4) + O(n)$
- $T(n) = 2T(n/2) + O(n)$
- $T(n) = \frac{1}{n}\sum_{k=0}^{n-1}\left[T(k) + T(n-k-1)\right] + O(n)$

### Method 1: Shortcut, average over the pivot's rank
1. On random input the first element is equally likely to be the smallest, second smallest, ..., largest: each rank $k+1$ has probability $1/n$.
2. With rank $k+1$ the two parts have sizes $k$ and $n-k-1$. Averaging gives (d). **Answer (d).**
3. (a) is the worst case, while (b) and (c) assume a fixed split that random input does not guarantee. (d) solves to $O(n \log n)$.

### Sources
- [Lesson: Searching and sorting](/lessons/searching-and-sorting)
- [MIT OCW 6.006](https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/)

## Q16 | mcq | Programming · Python default arguments | b | m=1 neg=0.33 part=DA
What does this program print?

```python
def append_to_lst(val, lst=[]):
    lst.append(val)
    return lst

print(append_to_lst(1))
print(append_to_lst(2))
print(append_to_lst(3, []))
```
- `[1]`, `[2]`, `[3]`
- `[1]`, `[1, 2]`, `[3]`
- `[1]`, `[2]`, `[1, 2, 3]`
- `[1]`, `[1, 2]`, `[1, 3]`

### Method 1: Shortcut, a default list is made once
1. Python evaluates `lst=[]` once, when the function is defined. Calls that omit `lst` all share that one list.
2. Call 1 gives `[1]`; call 2 appends to the same list: `[1, 2]`.
3. Call 3 passes a fresh empty list, so it prints `[3]`. **Answer (b).**

### Check it by computer
```python
def append_to_lst(val, lst=[]):
    lst.append(val)
    return lst
print(append_to_lst(1), append_to_lst(2), append_to_lst(3, []))  # [1, 2] [1, 2] [3]: the first list was changed after printing
```

### Sources
- [Python docs: default argument values](https://docs.python.org/3/tutorial/controlflow.html#default-argument-values)

## Q17 | mcq | Databases · candidate keys | a | m=1 neg=0.33 part=DA
$R(A, B, C, D, E)$ has functional dependencies $A \to BC$, $CD \to E$, $E \to A$. Which statement is correct?
- AD, ED and CD are the only candidate keys.
- AD and ED are the only candidate keys.
- A, E and CD are the only candidate keys.
- A and CD are the only candidate keys.

### Method 1: Shortcut, D must be in every key
1. No dependency produces $D$, so every key contains $D$. $D$ alone gives only $D$.
2. $AD^+$: $A$ gives $B, C$; then $CD$ gives $E$: all five. $ED^+$: $E \to A \to BC$: all five. $CD^+$: $E$, then $A$, then $B$: all five.
3. $BD^+ = \{B, D\}$ is not a key, and each of AD, ED, CD is minimal (dropping a letter leaves $D$ or a non-key). **Answer (a).**
4. (c) and (d) list keys without $D$, which cannot reach $D$.

### Check it by computer
```python
from itertools import combinations
F = [("A", "BC"), ("CD", "E"), ("E", "A")]
def closure(X):
    X = set(X)
    while True:
        new = X | {c for l, r in F if set(l) <= X for c in r}
        if new == X: return X
        X = new
keys = []
for k in range(1, 6):
    for c in combinations("ABCDE", k):
        if closure(c) == set("ABCDE") and not any(set(x) <= set(c) for x in keys): keys.append(c)
print(["".join(k) for k in keys])  # ['AD', 'CD', 'DE']
```

### Sources
- [Lesson: Normal forms](/lessons/normal-forms)
- [Candidate key](https://en.wikipedia.org/wiki/Candidate_key)

## Q18 | mcq | Data warehousing · OLAP | d | m=1 neg=0.33 part=DA
A data cube shows sales quantity by product type, month and country. We want sales by product type, month and state instead. Which OLAP operation is this?
- Slicing
- Dicing
- Roll-up
- Drill-down

### Method 1: Shortcut, which way does the hierarchy move?
1. In the location hierarchy, state is a finer level than country.
2. Moving to finer detail along a hierarchy is drill-down. **Answer (d).**
3. Roll-up goes the other way (state to country). Slicing fixes one value of a dimension and dicing picks a sub-cube; neither changes the level of detail.

### Sources
- [OLAP cube operations](https://en.wikipedia.org/wiki/OLAP_cube)

## Q19 | mcq | Probability · counting subsets | c | m=1 neg=0.33 part=DA
A non-empty subset $M$ of $S = \{1, 2, \dots, 2026\}$ is chosen uniformly at random. What is the probability that the product of the elements of $M$ is even?
- $\dfrac{2^{1013}(2^{1013}-1)}{2^{2026}}$
- $\dfrac{2^{1013}}{2^{2026}}$
- $\dfrac{2^{1013}(2^{1013}-1)}{2^{2026}-1}$
- $\dfrac{1}{2^{2026}-1}$

### Method 1: Shortcut, count the odd-product subsets
1. There are $2^{2026} - 1$ non-empty subsets, all equally likely.
2. The product is odd only when every element is odd. $S$ has 1013 odd numbers, so there are $2^{1013} - 1$ non-empty all-odd subsets.
3. Even-product subsets: $(2^{2026} - 1) - (2^{1013} - 1) = 2^{1013}(2^{1013} - 1)$. Divide by $2^{2026} - 1$. **Answer (c).**
4. (a) has the right numerator but counts the empty set in the denominator.

### Check it by computer
```python
from itertools import combinations
from math import prod
from fractions import Fraction
N = 6  # same pattern with S = {1..6}
subs = [c for k in range(1, N + 1) for c in combinations(range(1, N + 1), k)]
print(Fraction(sum(prod(c) % 2 == 0 for c in subs), len(subs)), Fraction(2**3 * (2**3 - 1), 2**6 - 1))  # 8/9 8/9
```

### Sources
- [Lesson: Counting and recurrences](/lessons/counting-and-recurrences)

## Q20 | mcq | Probability · stars and bars | a | m=1 neg=0.33 part=DA
A program returns a uniformly random non-negative integer solution of $n_1 + n_2 + n_3 + n_4 = 20$. What is the probability that all four values are positive?
- $\binom{19}{3} / \binom{23}{3}$
- $\binom{20}{4} / \binom{24}{4}$
- $\binom{20}{3} / \binom{23}{3}$
- $\binom{19}{4} / \binom{24}{4}$

### Method 1: Shortcut, stars and bars twice
1. Non-negative solutions: place 3 bars among 20 stars, $\binom{23}{3} = 1771$.
2. Positive solutions: give each variable 1 first, then share the remaining 16 freely: $\binom{19}{3} = 969$.
3. Probability $= \binom{19}{3}/\binom{23}{3} \approx 0.547$. **Answer (a).**

### Check it by computer
```python
from itertools import product
from math import comb
sols = [s for s in product(range(21), repeat=3) if sum(s) <= 20]
print(sum(all(x > 0 for x in s) and 20 - sum(s) > 0 for s in sols), len(sols), comb(19, 3), comb(23, 3))  # 969 1771 969 1771
```

### Sources
- [Lesson: Counting and recurrences](/lessons/counting-and-recurrences)
- [Stars and bars](https://en.wikipedia.org/wiki/Stars_and_bars_(combinatorics))

## Q21 | mcq | Linear algebra · rotation matrices | b | m=1 neg=0.33 part=DA
$M = \begin{pmatrix} \cos\theta & -\sin\theta \\ \sin\theta & \cos\theta \end{pmatrix}$ with $\theta = 2\pi/5$. Which matrix equals $M^{2026}$?
- $M^2$
- $M$
- $M^{-1}$
- $I_2$

### Method 1: Shortcut, rotations add their angles
1. $M$ rotates the plane by $72^\circ$, so $M^k$ rotates by $72k^\circ$, and $M^5$ is a full turn: $M^5 = I_2$.
2. $2026 = 5 \times 405 + 1$, so $M^{2026} = (M^5)^{405} M = M$. **Answer (b).**

### Check it by computer
```python
import numpy as np
t = 2 * np.pi / 5
M = np.array([[np.cos(t), -np.sin(t)], [np.sin(t), np.cos(t)]])
print(np.allclose(np.linalg.matrix_power(M, 2026), M))  # True
```

### Sources
- [Lesson: Eigenvalues and eigenvectors](/lessons/eigenvalues-eigenvectors)
- [Rotation matrix](https://en.wikipedia.org/wiki/Rotation_matrix)

## Q22 | mcq | Linear algebra · subspaces | a | m=1 neg=0.33 part=DA
$S_1 = \{x \in \mathbb{R}^3 : x^T x \le 16\}$ and $S_2$ is a two-dimensional subspace of $\mathbb{R}^3$. What is the area of $S_1 \cap S_2$?
- $16\pi$
- $4\pi$
- $4\pi^2$
- $16\pi^2$

### Method 1: Shortcut, a plane through the centre cuts a great disc
1. $S_1$ is the solid ball of radius 4 centred at the origin. A 2-dimensional subspace is a plane through the origin, the ball's centre.
2. The cut is a disc of radius 4, with area $\pi \cdot 4^2 = 16\pi$, whichever plane it is. **Answer (a).**
3. $4\pi$ uses the radius instead of its square, and the $\pi^2$ options have the wrong units.

### Sources
- [Lesson: Vector spaces, basis and rank](/lessons/vector-spaces-basis-rank)

## Q23 | msq | Machine learning · matching tasks to algorithms | b | m=1 neg=0 part=DA
Match each task with an algorithm that does it. Tasks: T1 clustering, T2 classification, T3 sampling, T4 feature extraction. Algorithms: A1 Markov chain Monte Carlo, A2 K-medoids, A3 linear discriminant analysis (LDA), A4 naive Bayes. Which matching(s) are correct?
- T1:A4, T2:A3, T3:A1, T4:A2
- T1:A2, T2:A4, T3:A1, T4:A3
- T1:A3, T2:A4, T3:A1, T4:A2
- T1:A4, T2:A2, T3:A1, T4:A3

### Method 1: Shortcut, place the unmistakable ones first
1. MCMC draws samples from a distribution, so T3:A1 (every option agrees).
2. K-medoids is a clustering method (like k-means, with real data points as centres), so T1:A2. Only option (b) has this.
3. Check the rest of (b): naive Bayes is a classifier (T2:A4), and LDA projects data onto the directions that best separate the classes, a standard feature-extraction step (T4:A3). **Answer (b).**
4. (a) and (d) cluster with naive Bayes, and (c) clusters with LDA; both are supervised methods that need labels, so they cannot cluster.

### Sources
- [Lesson: Linear regression](/lessons/linear-regression)
- [k-medoids](https://en.wikipedia.org/wiki/K-medoids)

## Q24 | msq | Artificial intelligence · entailment | a;b;c | m=1 neg=0 part=DA
Sentence $X$ entails sentence $Y$ when $Y$ is true in every model (situation) in which $X$ is true. Given that $X$ entails $Y$, which statements are correct?
- $X \Rightarrow Y$ (is valid)
- $X \wedge \neg Y$ is FALSE (unsatisfiable)
- "if $X$ then $Y$"
- "if $Y$ then $X$"

### Method 1: Shortcut, the deduction theorem
1. $X \models Y$ holds exactly when $X \Rightarrow Y$ is true in every model, so (a) and its English form (c) are correct.
2. $X \Rightarrow Y$ is false only when $X$ is true and $Y$ is false. So "$X \Rightarrow Y$ is always true" is the same as "$X \wedge \neg Y$ is never true": (b) is correct. This is the idea behind proof by refutation. **Answer (a), (b), (c).**
3. (d) is the converse. From "rain entails wet ground" you cannot conclude that wet ground entails rain.

### Sources
- [Lesson: Propositional and first-order logic](/lessons/propositional-and-first-order-logic)
- [Logical consequence](https://en.wikipedia.org/wiki/Logical_consequence)

## Q25 | msq | Data structures · tree traversals | a;b | m=1 neg=0 part=DA
A binary tree on nodes E, F, G, P, Q, R, S has pre-order P Q S E R F G and in-order S Q E P F R G. Which statements are true?
- P is the root.
- The post-order traversal is S E Q F G R P.
- Q has exactly one child.
- The left subtree of R contains G.

### Method 1: Shortcut, pre-order gives the root, in-order splits the rest
1. Pre-order starts with the root: P. In the in-order, S Q E is left of P and F R G is right of it.
2. Left part: in pre-order Q comes first, so Q is its root, with S on its left and E on its right.
3. Right part: R comes first in pre-order, with F on its left and G on its right.
4. Post-order (left, right, root): S E Q, then F G R, then P, giving S E Q F G R P. **Answer (a), (b).**
5. Q has two children (S and E), and G is R's right child, so (c) and (d) are false.

### Check it by computer
```python
pre, ino = "PQSERFG", "SQEPFRG"
def post(pre, ino):
    if not pre: return ""
    r = pre[0]; k = ino.index(r)
    return post(pre[1:k+1], ino[:k]) + post(pre[k+1:], ino[k+1:]) + r
print(post(pre, ino))  # SEQFGRP
```

### Sources
- [Lesson: Trees, BSTs and heaps](/lessons/trees-bst-heaps)
- [Tree traversal](https://en.wikipedia.org/wiki/Tree_traversal)

## Q26 | msq | Databases · foreign keys | a;b | m=1 neg=0 part=DA
$r(A, B)$ has primary key $A$. $s(E, C)$ has $E$ as a foreign key referring to $A$ of $r$. Which operations can never violate this foreign key constraint?
- Inserting records into $r$
- Deleting records from $s$
- Deleting records from $r$
- Inserting records into $s$

### Method 1: Shortcut, only orphans break a foreign key
1. The constraint fails only if some $s$ row has an $E$ value that no row of $r$ holds (an orphan).
2. Adding rows to $r$ adds referenced values; it cannot create an orphan. Removing rows from $s$ removes references; it cannot create one either. **Answer (a), (b).**
3. Deleting an $r$ row that some $s$ row still points to creates an orphan, and inserting an $s$ row with an $E$ that is not in $r$ does too, so (c) and (d) can violate it.

### Sources
- [Lesson: ER model](/lessons/er-model)
- [Foreign key](https://en.wikipedia.org/wiki/Foreign_key)

## Q27 | msq | Calculus · extrema and roots | b;d | m=1 neg=0 part=DA
$f(x) = x^3 - 3x^2 + 2$ on the interval $(-1, 3]$. Which statements are correct?
- $f$ has exactly two roots in $[-0.9, 0]$.
- $f$ has a minimum at $x = 2$ only.
- $f$ has a maximum at $x = 0$ only.
- $f$ has a root at $x = 1$.

### Method 1: Shortcut, factor and compare the candidates
1. $f(1) = 0$, so $f(x) = (x - 1)(x^2 - 2x - 2)$, with roots $1$ and $1 \pm \sqrt 3 \approx -0.732,\ 2.732$. (d) is true, and only one root, $-0.732$, lies in $[-0.9, 0]$, so (a) is false.
2. $f'(x) = 3x(x - 2)$: critical points $0$ and $2$, with $f(0) = 2$ and $f(2) = -2$.
3. Ends: $x = 3$ is included and $f(3) = 2$; $x = -1$ is excluded, and $f(x) \to -2$ there without reaching it.
4. So the least value $-2$ is reached only at $x = 2$: (b) is true. The greatest value $2$ is reached at both $x = 0$ and $x = 3$, so "at $x = 0$ only" fails. **Answer (b), (d).**

### Check it by computer
```python
import numpy as np
f = lambda x: x**3 - 3*x**2 + 2
print(np.roots([1, -3, 0, 2]).round(3), f(0), f(2), f(3), f(-1))  # roots 2.732, 1, -0.732; 2 -2 2 -2 (x=-1 excluded)
```

### Plot
{"x":[-1,3],"y":[-3,3],"fns":[{"f":"x*x*x-3*x*x+2","label":"f(x)"}],"note":"The minimum -2 at x = 2; the value 2 is reached at x = 0 and again at x = 3."}

### Sources
- [Lesson: Maxima and minima](/lessons/maxima-and-minima)

## Q28 | msq | Probability · normal and t distributions | a;c | m=1 neg=0 part=DA
$Z \sim N(0, 1)$ has pdf $g$ and CDF $G$. $Y$ has a $t$ distribution with 1 degree of freedom, with pdf $h$ and CDF $H$. Let $c > 0$ be the point where $g(c) = h(c)$. Which statements are correct?
- $G(0) = H(0)$
- $G(c) < H(c)$
- $G(-c) < H(-c)$
- $g(0) = h(0)$

### Method 1: Shortcut, both symmetric, the t has fatter tails
1. Both densities are symmetric about 0, so $G(0) = H(0) = 1/2$: (a) is true.
2. $t_1$ is the Cauchy distribution, $h(y) = \frac{1}{\pi(1 + y^2)}$. At 0, $g(0) = 1/\sqrt{2\pi} \approx 0.399$ and $h(0) = 1/\pi \approx 0.318$, so (d) is false.
3. Beyond $c$ the Cauchy density is the larger one (its tails fall like $1/y^2$, the normal's like $e^{-y^2/2}$), so it has more mass below $-c$: $G(-c) < H(-c)$, (c) is true.
4. By symmetry $G(c) = 1 - G(-c) > 1 - H(-c) = H(c)$, so (b) is false. **Answer (a), (c).**

### Check it by computer
```python
from scipy.stats import norm, t
from scipy.optimize import brentq
c = brentq(lambda x: norm.pdf(x) - t.pdf(x, 1), 0.5, 3)
print(round(c, 4), norm.cdf(-c) < t.cdf(-c, 1), norm.cdf(c) < t.cdf(c, 1), norm.pdf(0), t.pdf(0, 1))
```

### Sources
- [Lesson: Random variables and distributions](/lessons/random-variables-and-distributions)
- [Cauchy distribution](https://en.wikipedia.org/wiki/Cauchy_distribution)

## Q29 | num | Machine learning · gradient descent | 8.90..9.10 | m=1 neg=0 part=DA
The objective to be minimised is $f_w(x) = w x$, with $x, w$ real. Stochastic gradient descent with learning rate $0.10$ has $w = 10.00$ after iteration $i$. Iteration $i + 1$ uses the input $x = 10.00$. What is $w$ after iteration $i + 1$ (two decimal places)?

### Method 1: Shortcut, one update step
1. The gradient of $f_w(x) = wx$ with respect to $w$ is $x = 10$.
2. SGD moves against the gradient: $w \leftarrow w - \eta x = 10 - 0.1 \times 10 = 9.00$. **Answer 9.00.**
3. A common slip is to add the step ($w = 11$), which climbs the objective instead of descending.

### Sources
- [Lesson: Linear regression](/lessons/linear-regression)
- [Stochastic gradient descent](https://en.wikipedia.org/wiki/Stochastic_gradient_descent)

## Q30 | num | Artificial intelligence · minimax | 2 | m=1 neg=0 part=DA note="Figure described from public solutions; open the official paper for the tree."
A two-player game: MAX moves first, choosing strategy 1, 2 or 3; then MIN chooses strategy 1, 2 or 3, and the game ends with a utility for MAX. Under MAX's strategy 1 the three outcomes are 8, 6 and $-1$; under strategy 2 they are 1, 5 and 7; under strategy 3 they are $-4$, $-3$ and $-12$. Both play optimally. Which strategy (1, 2 or 3) should MAX pick at the root?

### Method 1: Shortcut, minimum inside, maximum outside
1. MIN replies to each MAX move with the smallest outcome: strategy 1 gives $\min(8, 6, -1) = -1$; strategy 2 gives $\min(1, 5, 7) = 1$; strategy 3 gives $\min(-4, -3, -12) = -12$.
2. MAX picks the largest of $-1, 1, -12$, which is 1, reached by strategy 2. **Answer 2.**
3. The game value is 1, but the question asks for the strategy number, which is 2. Picking strategy 1 for its big 8 ignores that MIN will never allow it.

### Sources
- [Minimax](https://en.wikipedia.org/wiki/Minimax)
- [GATE 2026 DA official paper (see the tree)](https://gate2026.iitg.ac.in/doc/download/2026/QPs/DA.pdf)

## Q31 | num | Algorithms · binary search | 10 | m=1 neg=0 part=DA
A sorted array holds 1000 distinct integers. Recursive binary search looks for $y$; each comparison tells whether the middle element equals, is less than or is greater than $y$. If $y$ is absent, what is the largest number of comparisons that may be needed?

### Method 1: Shortcut, count the halvings
1. Each comparison leaves at most half of the current range (the middle is ruled out): $1000 \to 500 \to 250 \to 125 \to 62 \to 31 \to 15 \to 7 \to 3 \to 1$.
2. That is 9 comparisons to get down to one element and a 10th to compare with it and fail. In general the worst case is $\lfloor \log_2 n \rfloor + 1 = 9 + 1$. **Answer 10.**

### Check it by computer
```python
def worst(n):  # comparisons needed in the worst case on n elements
    return 0 if n == 0 else 1 + worst(n // 2)  # the bigger half has n//2 elements
print(worst(1000))  # 10
```

### Sources
- [Lesson: Searching and sorting](/lessons/searching-and-sorting)

## Q32 | num | Databases · B+ tree order | 195 | m=1 neg=0 part=DA
A B+ tree index has nodes of 4096 bytes, node (tree) pointers of 10 bytes, search keys of 11 bytes and data record pointers of 12 bytes. What is the largest number of node pointers a non-leaf node can hold?

### Method 1: Shortcut, $p$ pointers need $p - 1$ keys
1. A non-leaf node with $p$ child pointers holds $p - 1$ keys, so $10p + 11(p - 1) \le 4096$.
2. $21p \le 4107$, so $p \le 195.57$ and $p = 195$. **Answer 195.**
3. Record pointers live only in the leaves, so the 12-byte size is a distractor here.

### Sources
- [Lesson: Indexing and B+ trees](/lessons/indexing-b-plus-trees)

## Q33 | num | Combinatorics · involutions | 10 | m=1 neg=0 part=DA
How many bijections $f : \{1, 2, 3, 4\} \to \{1, 2, 3, 4\}$ satisfy $f(f(n)) = n$ for every $n$?

### Method 1: Shortcut, only fixed points and swaps
1. Applying $f$ twice gives the identity, so every element is either fixed or swapped with one partner.
2. No swaps: 1 way. One swap: $\binom{4}{2} = 6$. Two swaps: the pairings of 4 elements, $3$.
3. Total $1 + 6 + 3 = 10$. **Answer 10.**

### Check it by computer
```python
from itertools import permutations
print(sum(all(p[p[i]] == i for i in range(4)) for p in permutations(range(4))))  # 10
```

### Sources
- [Lesson: Permutation and cyclic groups](/lessons/permutation-and-cyclic-groups)

## Q34 | num | Probability · memorylessness | 0.34..0.36 | m=1 neg=0 part=DA
$X$ is exponential with mean $\lambda > 0$ and $P(X > 5) = 0.35$. Find $P(X > 10 \mid X > 5)$ to two decimals.

### Method 1: Shortcut, the exponential forgets
1. The exponential distribution is memoryless: $P(X > 5 + 5 \mid X > 5) = P(X > 5)$. **Answer 0.35.**

### Method 2: Compute it
1. $P(X > t) = e^{-t/\lambda}$, so $P(X > 10 \mid X > 5) = e^{-10/\lambda} / e^{-5/\lambda} = e^{-5/\lambda} = 0.35$.

### Sources
- [Lesson: Random variables and distributions](/lessons/random-variables-and-distributions)

## Q35 | num | Calculus · geometric series | 1 | m=1 neg=0 part=DA
Evaluate $\displaystyle\sum_{i=0}^{\infty} \sum_{j=1}^{\infty} 2^{-i}\, 3^{-j}$.

### Method 1: Shortcut, the double sum splits
1. The term is a product of a part in $i$ and a part in $j$, so the double sum is $\left(\sum_{i \ge 0} 2^{-i}\right)\left(\sum_{j \ge 1} 3^{-j}\right)$.
2. $\sum_{i \ge 0} 2^{-i} = \frac{1}{1 - 1/2} = 2$ and $\sum_{j \ge 1} 3^{-j} = \frac{1/3}{1 - 1/3} = \frac12$.
3. Product $= 2 \times \frac12 = 1$. **Answer 1.**
4. Watch the starting indices: starting both at 0 would give $2 \times 1.5 = 3$.

### Check it by computer
```python
print(sum(2**-i * 3**-j for i in range(60) for j in range(1, 60)))  # 1.0 (to rounding)
```

### Sources
- [Lesson: Sequences and series](/lessons/sequences-and-series)

## Q36 | mcq | Machine learning · hierarchical clustering | d | m=2 neg=0.66 part=DA
Agglomerative hierarchical clustering with Manhattan ($L_1$) distance is run on $P_1 = (2, 3, -1)$, $P_2 = (3, 1, 1)$, $P_3 = (5, -2, 3)$, $P_4 = (3, 3, 3)$. Which pair is merged first?
- $P_1$ and $P_2$
- $P_2$ and $P_3$
- $P_3$ and $P_4$
- $P_2$ and $P_4$

### Method 1: Shortcut, the first merge is the closest pair
1. Add the absolute coordinate differences: $d(P_1,P_2) = 1 + 2 + 2 = 5$, $d(P_2,P_3) = 2 + 3 + 2 = 7$, $d(P_3,P_4) = 2 + 5 + 0 = 7$, $d(P_2,P_4) = 0 + 2 + 2 = 4$.
2. The other two pairs: $d(P_1,P_4) = 1 + 0 + 4 = 5$ and $d(P_1,P_3) = 3 + 5 + 4 = 12$.
3. The smallest distance is 4, between $P_2$ and $P_4$. **Answer (d).**
4. With Euclidean distance the picture can change; the question fixes $L_1$, so $P_1P_2$ (5) loses.

### Check it by computer
```python
from itertools import combinations
P = {1: (2, 3, -1), 2: (3, 1, 1), 3: (5, -2, 3), 4: (3, 3, 3)}
print(sorted((sum(abs(a - b) for a, b in zip(P[i], P[j])), i, j) for i, j in combinations(P, 2))[0])  # (4, 2, 4)
```

### Sources
- [Hierarchical clustering](https://en.wikipedia.org/wiki/Hierarchical_clustering)
- [Taxicab geometry](https://en.wikipedia.org/wiki/Taxicab_geometry)

## Q37 | mcq | Machine learning · ridge regression | d | m=2 neg=0.66 part=DA
Which statement about ridge regression is true?
- The penalty protects against a model that does well on test data but badly on training data.
- The penalty uses the $L_1$ norm.
- Ridge regression aims to reduce the number of negative parameters.
- The penalty may raise bias but lowers the variance of predictions.

### Method 1: Shortcut, ridge trades bias for variance
1. Ridge adds $\lambda \lVert w \rVert_2^2$ to the squared error. Shrinking the weights makes the model less flexible: a little more bias, much less variance. **Answer (d).**
2. (a) has overfitting backwards (overfitting is good on training data and bad on test data). (b) describes the lasso, not ridge. (c) is invented: the penalty shrinks the size of weights of either sign.

### Sources
- [Lesson: Linear regression](/lessons/linear-regression)
- [Ridge regression](https://en.wikipedia.org/wiki/Ridge_regression)

## Q38 | mcq | Artificial intelligence · propositional logic | b | m=2 neg=0.66 part=DA
$C$: the person is creative, $S$: the person succeeds, $D$: the person is disciplined. "A creative person succeeds if they are disciplined, and does not succeed otherwise." Which formulas express this? (i) $(C \wedge S) \Leftrightarrow D$; (ii) $C \Rightarrow (S \Leftrightarrow D)$; (iii) $C \Leftrightarrow ((D \Rightarrow S) \vee \neg S)$.
- (i) and (ii)
- Only (ii)
- (ii) and (iii)
- Only (iii)

### Method 1: Shortcut, the sentence is only about creative people
1. For a creative person, success happens exactly when they are disciplined: $C \Rightarrow (S \Leftrightarrow D)$, formula (ii).
2. (i) says something about everyone: a non-creative disciplined person would make $(C \wedge S)$ false and $D$ true, so (i) wrongly calls this impossible.
3. In (iii), $(D \Rightarrow S) \vee \neg S = \neg D \vee S \vee \neg S$ is always true, so (iii) reduces to "$C$", which says nothing about success. **Answer (b).**

### Check it by computer
```python
from itertools import product
imp = lambda a, b: (not a) or b
intended = lambda C, S, D: imp(C, S == D)
for name, f in [("i", lambda C, S, D: (C and S) == D), ("ii", lambda C, S, D: imp(C, S == D)), ("iii", lambda C, S, D: C == (imp(D, S) or not S))]:
    print(name, all(f(*v) == intended(*v) for v in product([0, 1], repeat=3)))  # only ii True
```

### Sources
- [Lesson: Propositional and first-order logic](/lessons/propositional-and-first-order-logic)

## Q39 | mcq | Programming · recursion | c | m=2 neg=0.66 part=DA
How many calls to `mystery` (counting the first) does `mystery(4)` make?

```python
def mystery(n):
    if n <= 0:
        return 1
    else:
        return mystery(n-1) + mystery(n-2)
```
- 5
- 9
- 15
- 17

### Method 1: Shortcut, a call-count recurrence
1. Let $C(n)$ be the number of calls made by `mystery(n)`. For $n \le 0$ it is 1; otherwise $C(n) = 1 + C(n - 1) + C(n - 2)$.
2. $C(0) = C(-1) = 1$, $C(1) = 3$, $C(2) = 1 + 3 + 1 = 5$, $C(3) = 1 + 5 + 3 = 9$, $C(4) = 1 + 9 + 5 = 15$. **Answer (c).**
3. 9 is $C(3)$, an off-by-one; 5 counts only the chain 4, 3, 2, 1, 0.

### Check it by computer
```python
calls = 0
def mystery(n):
    global calls
    calls += 1
    return 1 if n <= 0 else mystery(n - 1) + mystery(n - 2)
mystery(4)
print(calls)  # 15
```

### Sources
- [Lesson: C programming and recursion](/lessons/c-programming-and-recursion)

## Q40 | mcq | Algorithms · graph reversal | d | m=2 neg=0.66 part=DA
$G = (V, E)$ is a finite directed graph without self-loops (it may have cycles and need not be strongly connected). $G^R$ has the same vertices with every edge reversed. A BFS or DFS from $v$ visits exactly the vertices reachable from $v$. Which statement always holds?
- If BFS from $v$ in $G^R$ reaches $u$, then DFS from $v$ in $G$ reaches $u$.
- BFS from $v$ in $G^R$ visits the same set of vertices as DFS from $v$ in $G$.
- The BFS order from $v$ in $G^R$ is the reverse of the DFS order from $v$ in $G$.
- If DFS from $v$ in $G$ reaches $u$, then BFS from $u$ in $G^R$ reaches $v$.

### Method 1: Shortcut, reversing edges reverses paths
1. DFS from $v$ in $G$ reaches $u$ exactly when $G$ has a path $v \to \dots \to u$.
2. Reverse every edge of that path: it becomes a path $u \to \dots \to v$ in $G^R$, so BFS from $u$ in $G^R$ reaches $v$. **Answer (d).**
3. Counterexample for (a) and (b): the single edge $v \to w$. In $G$, $v$ reaches $w$; in $G^R$, $v$ reaches nothing. (c) fails for the same reason, and in general visit orders depend on tie-breaking.

### Sources
- [Lesson: Graph traversals](/lessons/graph-traversals)
- [Transpose graph](https://en.wikipedia.org/wiki/Transpose_graph)

## Q41 | mcq | Databases · B+ tree insertion | a | m=2 neg=0.66 part=DA
A B+ tree allows at most 2 keys in a leaf and at most 3 child pointers in an internal node. The root holds the keys 5 and 8 and has three leaf children, linked left to right: [1, 5], [7, 8] and [9, 12]. (So a key equal to a separator sits in the left subtree: 5 is in the first leaf, 8 in the second.) After inserting the key 3, which key or keys does the root hold?
- 5
- 8
- 3 and 5
- 3, 5 and 8

### Method 1: Shortcut, a full leaf under a full root makes the tree grow by one level
1. The figure, redrawn:

```figure The tree before inserting 3. Every node is full: each leaf has 2 keys and the root has 3 pointers, so any insertion splits a leaf and then the root.
<svg viewBox="0 0 560 220" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="B+ tree with root keys 5 and 8 and three leaves 1 5, 7 8 and 9 12 linked left to right">
<rect width="560" height="220" fill="#f7f8fe"/>
<rect x="230" y="25" width="100" height="36" fill="#ffffff" stroke="#1b2160" stroke-width="2"/>
<line x1="280" y1="25" x2="280" y2="61" stroke="#1b2160" stroke-width="2"/>
<text x="255" y="49" font-size="16" text-anchor="middle" fill="#1b2160">5</text>
<text x="305" y="49" font-size="16" text-anchor="middle" fill="#1b2160">8</text>
<line x1="240" y1="61" x2="110" y2="130" stroke="#2a3bd1" stroke-width="2"/>
<line x1="280" y1="61" x2="280" y2="130" stroke="#2a3bd1" stroke-width="2"/>
<line x1="320" y1="61" x2="450" y2="130" stroke="#2a3bd1" stroke-width="2"/>
<rect x="60" y="130" width="100" height="36" fill="#ffffff" stroke="#1b2160" stroke-width="2"/>
<line x1="110" y1="130" x2="110" y2="166" stroke="#1b2160" stroke-width="2"/>
<text x="85" y="154" font-size="16" text-anchor="middle" fill="#1b2160">1</text>
<text x="135" y="154" font-size="16" text-anchor="middle" fill="#1b2160">5</text>
<rect x="230" y="130" width="100" height="36" fill="#ffffff" stroke="#1b2160" stroke-width="2"/>
<line x1="280" y1="130" x2="280" y2="166" stroke="#1b2160" stroke-width="2"/>
<text x="255" y="154" font-size="16" text-anchor="middle" fill="#1b2160">7</text>
<text x="305" y="154" font-size="16" text-anchor="middle" fill="#1b2160">8</text>
<rect x="400" y="130" width="100" height="36" fill="#ffffff" stroke="#1b2160" stroke-width="2"/>
<line x1="450" y1="130" x2="450" y2="166" stroke="#1b2160" stroke-width="2"/>
<text x="425" y="154" font-size="16" text-anchor="middle" fill="#1b2160">9</text>
<text x="475" y="154" font-size="16" text-anchor="middle" fill="#1b2160">12</text>
<line x1="160" y1="148" x2="226" y2="148" stroke="#e8553a" stroke-width="2"/>
<polygon points="230,148 222,144 222,152" fill="#e8553a"/>
<line x1="330" y1="148" x2="396" y2="148" stroke="#e8553a" stroke-width="2"/>
<polygon points="400,148 392,144 392,152" fill="#e8553a"/>
<text x="280" y="200" font-size="14" text-anchor="middle" fill="#64748b">leaf links (coral) run left to right; the last leaf points to NULL</text>
</svg>
```

2. Since $3 \le 5$, key 3 goes to the first leaf, which becomes [1, 3, 5]: three keys, one too many. Split it into [1, 3] and [5] and send the separator 3 up to the root.
3. The root would now hold 3, 5, 8 and need 4 pointers, but only 3 are allowed. Split it: [3] and [8] become two internal nodes, and the middle key 5 moves up into a brand-new root.
4. The new root holds only 5. **Answer (a).**
5. (c) is the root you get if you forget the root itself overflows; (d) keeps all three keys in a node that can hold only two. (b) would need 8 to move up, but 8 is the largest of the three, not the middle one.

### Method 2: The same answer with the other split convention
1. Some books split [1, 3, 5] as [1] and [3, 5] and copy 1 up instead of 3.
2. The root would then hold 1, 5, 8, again too many, and splitting it still sends the middle key 5 up.
3. Either way, the original separators 5 and 8 bracket the new key, so the middle of the three root keys is always 5. **Answer (a).**

### Sources
- [Lesson: Indexing and B+ trees](/lessons/indexing-b-plus-trees)
- [B+ tree](https://en.wikipedia.org/wiki/B%2B_tree)

## Q42 | mcq | Databases · relational algebra | d | m=2 neg=0.66 part=DA
$X(P, Q, R)$ = {(P1, Q1, R1), (P2, Q2, R2), (P3, Q3, R2)}; $Y(P, Q, S)$ = {(P1, Q1, 2), (P1, Q2, 5), (P2, Q1, 6), (P3, Q3, 1)}; $Z(P, T)$ = {(P1, T1), (P3, T2), (P4, T3), (P4, NULL)}. With $\bowtie$ the natural join, evaluate $\pi_{P,R,S}\big(\sigma_{Q = Q3 \vee R = R2}(X \bowtie Y) \bowtie \sigma_{S > 1}(Y \bowtie Z)\big)$.
- two rows: (P1, R1, 2), (P1, R1, 5)
- three rows: (P1, R1, 2), (P1, R1, 5), (P2, R2, 6)
- one row: (P1, R1, 2)
- no rows

### Method 1: Shortcut, evaluate each side, then join on P, Q, S
1. $X \bowtie Y$ joins on $P, Q$: (P1, Q1, R1, 2) and (P3, Q3, R2, 1). The selection $Q = Q3 \vee R = R2$ keeps only (P3, Q3, R2, 1).
2. $Y \bowtie Z$ joins on $P$: (P1, Q1, 2, T1), (P1, Q2, 5, T1), (P3, Q3, 1, T2). The selection $S > 1$ keeps the two P1 rows.
3. The outer natural join matches on $P, Q, S$. The left side has only P3 and the right side only P1, so nothing matches. **Answer (d).**
4. (a) is what you get if you forget the left selection removed the P1 row.

### Check it by computer
```python
X = [dict(P="P1", Q="Q1", R="R1"), dict(P="P2", Q="Q2", R="R2"), dict(P="P3", Q="Q3", R="R2")]
Y = [dict(P="P1", Q="Q1", S=2), dict(P="P1", Q="Q2", S=5), dict(P="P2", Q="Q1", S=6), dict(P="P3", Q="Q3", S=1)]
Z = [dict(P="P1", T="T1"), dict(P="P3", T="T2"), dict(P="P4", T="T3"), dict(P="P4", T=None)]
def join(A, B):
    return [{**a, **b} for a in A for b in B if all(a[k] == b[k] for k in a.keys() & b.keys())]
L = [t for t in join(X, Y) if t["Q"] == "Q3" or t["R"] == "R2"]
Rr = [t for t in join(Y, Z) if t["S"] > 1]
print([(t["P"], t["R"], t["S"]) for t in join(L, Rr)])  # []
```

### Sources
- [Lesson: Relational algebra and SQL](/lessons/relational-algebra-and-sql)

## Q43 | mcq | Data warehousing · cuboids | a | m=2 neg=0.66 part=DA note="Figure described from a public solution; open the official paper for the hierarchies."
A data cube has three dimensions, and the figure gives each one a concept hierarchy with three levels (for example day, month, year for time). How many cuboids can be formed in total?
- $4^3$
- $2^3$
- $2!$
- $4!$

### Method 1: Shortcut, multiply (levels + 1)
1. A cuboid picks one level of aggregation for each dimension. Besides its three levels, each dimension can also be rolled up completely to "all".
2. So each dimension offers $3 + 1 = 4$ choices, and the dimensions choose independently: $4 \times 4 \times 4 = 4^3 = 64$. **Answer (a).**
3. $2^3 = 8$ is the count when there are no hierarchies (each dimension is either kept or dropped). The factorials count orderings, which play no part here.

### Sources
- [OLAP cube](https://en.wikipedia.org/wiki/OLAP_cube)
- [GATE 2026 DA official paper (see the figure)](https://gate2026.iitg.ac.in/doc/download/2026/QPs/DA.pdf)

## Q44 | mcq | Probability · variance | a | m=2 neg=0.66 part=DA
$X \sim \text{Bernoulli}(0.3)$ and $Y \sim N(0, 100)$ are independent. Find $\operatorname{Var}\big((2X - 1)Y\big)$.
- 100
- 90
- 49
- 21

### Method 1: Shortcut, $2X - 1$ is only a sign
1. $2X - 1$ is $+1$ or $-1$, so $\big((2X - 1)Y\big)^2 = Y^2$.
2. $E[(2X - 1)Y] = E[2X - 1]\,E[Y] = 0$ because $E[Y] = 0$.
3. $\operatorname{Var} = E[Y^2] - 0 = 100$. **Answer (a).**
4. The value of $p = 0.3$ does not matter at all: flipping the sign of $Y$ leaves $Y^2$ unchanged. Options 90, 49 and 21 all try to bring $p$ into the answer.

### Check it by computer
```python
import numpy as np
rng = np.random.default_rng(0)
X = rng.random(10**6) < 0.3
Y = rng.normal(0, 10, 10**6)
print(np.var((2 * X - 1) * Y))  # about 100
```

### Sources
- [Lesson: Random variables and distributions](/lessons/random-variables-and-distributions)

## Q45 | mcq | Probability · Poisson and CLT | a | m=2 neg=0.66 part=DA
Find $L = \displaystyle\lim_{n \to \infty} \sum_{k=0}^{n} e^{-n}\frac{n^k}{k!}$.
- 0.5
- 1.0
- 0
- $e^{-1}$

### Method 1: Shortcut, read it as a Poisson probability
1. The sum is $P(N_n \le n)$ for $N_n \sim \text{Poisson}(n)$, which has mean $n$ and variance $n$.
2. By the central limit theorem, $(N_n - n)/\sqrt n$ is nearly standard normal, so $P(N_n \le n) \to P(Z \le 0) = 1/2$. **Answer (a).**
3. 1 would be the full sum to infinity. The limit is not 0 or $e^{-1}$, because the cut-off sits exactly at the mean.

### Check it by computer
```python
from scipy.stats import poisson
print([round(poisson.cdf(n, n), 4) for n in (10, 100, 10000, 10**6)])  # tends to 0.5
```

### Sources
- [Lesson: Central limit theorem](/lessons/central-limit-theorem)

## Q46 | mcq | Linear algebra · eigenvalues of a rotation | c | m=2 neg=0.66 part=DA
$\gamma_1, \gamma_2, \gamma_3$ are the eigenvalues of $\begin{pmatrix} 1 & 0 & 0 \\ 0 & \cos t & \sin t \\ 0 & -\sin t & \cos t \end{pmatrix}$, $t \in [-\pi, \pi]$. For which $t$ is $\gamma_1 + \gamma_2 + \gamma_3 = 1 + \sqrt 2$?
- $\{\pi/3, -\pi/4\}$
- $\{\pi/4, -\pi/3\}$
- $\{\pi/4, -\pi/4\}$
- $\{\pi/3, -\pi/3\}$

### Method 1: Shortcut, sum of eigenvalues is the trace
1. $\gamma_1 + \gamma_2 + \gamma_3 = \operatorname{trace} = 1 + 2\cos t$.
2. $1 + 2\cos t = 1 + \sqrt 2$ gives $\cos t = \frac{\sqrt 2}{2}$, so $t = \pm\pi/4$ in $[-\pi, \pi]$. **Answer (c).**
3. Cosine is even, so the answer must be symmetric; (a) and (b) mix two angles, and $\pi/3$ gives $\cos = 1/2$, a trace of 2.

### Sources
- [Lesson: Eigenvalues and eigenvectors](/lessons/eigenvalues-eigenvectors)

## Q47 | msq | Machine learning · classification metrics | a;b | m=2 neg=0 part=DA
A classifier labels 30 stories, 20 by author X and 10 by author Y. It calls 6 of X's stories Y, and 2 of Y's stories X. Treating X and Y as the two classes, which statements are true?
- Accuracy is $11/15$.
- Precision of class X is higher than precision of class Y.
- Recall of class X is higher than recall of class Y.
- Accuracy is $14/15$.

### Method 1: Shortcut, build the 2 by 2 table
1. Correct: $20 - 6 = 14$ X stories and $10 - 2 = 8$ Y stories, so accuracy $= 22/30 = 11/15$. (a) true, (d) false.
2. Predicted X: $14 + 2 = 16$ stories, 14 right, precision $0.875$. Predicted Y: $6 + 8 = 14$, 8 right, precision $\approx 0.571$. (b) true.
3. Recall X $= 14/20 = 0.7$, recall Y $= 8/10 = 0.8$, so (c) is false. **Answer (a), (b).**

### Check it by computer
```python
from fractions import Fraction as F
tpX, fnX, tpY, fnY = 14, 6, 8, 2
print(F(tpX + tpY, 30), F(tpX, tpX + fnY), F(tpY, tpY + fnX), F(tpX, 20), F(tpY, 10))  # 11/15 7/8 4/7 7/10 4/5
```

### Sources
- [Precision and recall](https://en.wikipedia.org/wiki/Precision_and_recall)

## Q48 | msq | Artificial intelligence · validity in first-order logic | b;c;d | m=2 neg=0 part=DA
$P(x)$ is a predicate. Which of these are **not** valid in first-order logic?
- $\forall x\, P(x) \Rightarrow \exists x\, P(x)$
- $\exists x\, P(x) \Rightarrow \forall x\, P(x)$
- $\exists x\, P(x) \Leftrightarrow \forall x\, P(x)$
- $\forall x\, P(x) \Rightarrow \exists x\, \neg P(x)$

### Method 1: Shortcut, test on a two-element domain
1. First-order logic assumes a non-empty domain. If $P$ holds for every element, it holds for some element, so (a) is valid.
2. Domain $\{1, 2\}$ with $P$ true only at 1: $\exists x\, P(x)$ is true and $\forall x\, P(x)$ is false, so (b) and (c) fail.
3. Domain where $P$ holds everywhere: the left side of (d) is true and $\exists x\, \neg P(x)$ is false, so (d) fails. **Answer (b), (c), (d).**

### Sources
- [Lesson: Propositional and first-order logic](/lessons/propositional-and-first-order-logic)

## Q49 | msq | Algorithms · bubble and insertion sort | b;c;d | m=2 neg=0 part=DA
$P = [1, 2, 3, 5, 4]$ is sorted ascending. $N_1$ is the number of comparisons made by bubble sort, $N_2$ by insertion sort. Which statements are correct?
- $N_1 = 10$ and $N_2 = 4$
- $N_1 > N_2$
- Insertion sort makes only one swap on $P$.
- Both sorts make at least one unnecessary comparison (between two elements already in order).

### Method 1: Shortcut, insertion sort is cheap on nearly sorted data
1. Insertion sort: inserting 2, 3 and 5 costs one comparison each; inserting 4 compares with 5 (swap) and then with 3 (stop). So $N_2 = 5$ with exactly one swap. (a) fails, (c) holds.
2. Bubble sort: plain bubble sort makes $4 + 3 + 2 + 1 = 10$ comparisons; the version that stops after a pass with no swaps makes $4 + 3 = 7$. Either way $N_1 > N_2$: (b) holds.
3. Both compare 1 with 2, which are already in order, so (d) holds. **Answer (b), (c), (d).**

### Check it by computer
```python
def bubble(a, early=False):
    a, c = a[:], 0
    for i in range(len(a) - 1):
        sw = False
        for j in range(len(a) - 1 - i):
            c += 1
            if a[j] > a[j + 1]: a[j], a[j + 1] = a[j + 1], a[j]; sw = True
        if early and not sw: break
    return c
def insertion(a):
    a, c, s = a[:], 0, 0
    for i in range(1, len(a)):
        j = i
        while j > 0:
            c += 1
            if a[j - 1] > a[j]: a[j - 1], a[j] = a[j], a[j - 1]; s += 1; j -= 1
            else: break
    return c, s
P = [1, 2, 3, 5, 4]
print(bubble(P), bubble(P, True), insertion(P))  # 10 7 (5, 1)
```

### Sources
- [Lesson: Searching and sorting](/lessons/searching-and-sorting)

## Q50 | msq | Programming · Python closures | b;d | m=2 neg=0 part=DA
Which statements about this program are correct?

```python
def outer():
    x = []
    def inner(val):
        x.append(val)
        return x
    return inner
f1 = outer()
f2 = outer()
print(f1(10))  # Line P
print(f1(20))  # Line Q
print(f2(30))  # Line R
print(f1(40))  # Line S
```
- `f1` and `f2` share the same list `x`.
- Line Q prints `[10, 20]`.
- Line R prints `[10, 20, 30]`.
- Line S prints `[10, 20, 40]`.

### Method 1: Shortcut, each call of `outer` makes a new list
1. Every call to `outer()` runs `x = []` afresh, and the returned `inner` keeps that list alive (a closure). So `f1` and `f2` have separate lists: (a) is false.
2. `f1`'s list grows: `[10]`, then `[10, 20]` (Line Q), then `[10, 20, 40]` (Line S).
3. `f2`'s list starts empty, so Line R prints `[30]`, not (c). **Answer (b), (d).**
4. Compare Q16: there a default argument was shared because it was created once, at definition time.

### Check it by computer
```python
def outer():
    x = []
    def inner(val):
        x.append(val)
        return x
    return inner
f1, f2 = outer(), outer()
print(list(f1(10)), list(f1(20)), list(f2(30)), list(f1(40)))  # [10] [10, 20] [30] [10, 20, 40]
```

### Sources
- [Python docs: scopes and namespaces](https://docs.python.org/3/tutorial/classes.html#python-scopes-and-namespaces)

## Q51 | msq | Databases · SQL aggregation | a | m=2 neg=0 part=DA
`Employee(EmpID, TeamID)` has primary key `EmpID` and `TeamID` is never NULL. For each employee we want the size of their team; for rows (1,8), (2,8), (3,8), (4,7), (5,7), (6,9) the output should be (1,3), (2,3), (3,3), (4,2), (5,2), (6,1). Which queries do this?

(a)
```sql
SELECT E.EmpID, B.TeamSize
FROM Employee AS E,
     (SELECT TeamID, COUNT(TeamID) AS TeamSize FROM Employee GROUP BY TeamID) AS B
WHERE E.TeamID = B.TeamID
```
(b)
```sql
SELECT A.EmpID, COUNT(B.TeamID) AS TeamSize
FROM Employee AS A, Employee AS B
WHERE A.TeamID = B.TeamID AND A.EmpID = B.EmpID
GROUP BY A.EmpID
```
(c)
```sql
SELECT B.EmpID, B.TeamSize
FROM (SELECT EmpID, COUNT(TeamID) AS TeamSize FROM Employee GROUP BY EmpID) AS B
```
(d)
```sql
SELECT A.EmpID, B.TeamSize
FROM Employee AS A,
     (SELECT COUNT(TeamID) AS TeamSize FROM Employee GROUP BY TeamID) AS B
WHERE A.TeamID = B.TeamID
```
- Query (a)
- Query (b)
- Query (c)
- Query (d)

### Method 1: Shortcut, count per team, then attach to each employee
1. (a) counts rows per team in a derived table and joins it back on `TeamID`: exactly the wanted output.
2. (b) also requires `A.EmpID = B.EmpID`, so each employee pairs only with themself and every count is 1.
3. (c) groups by the primary key, so every group has one row: all counts are 1.
4. (d) is the right idea, but its derived table has no `TeamID` column, so `B.TeamID` does not exist and the query fails. **Answer (a).**

### Check it by computer
```python
import sqlite3
db = sqlite3.connect(":memory:")
db.execute("CREATE TABLE Employee(EmpID INT PRIMARY KEY, TeamID INT NOT NULL)")
db.executemany("INSERT INTO Employee VALUES (?, ?)", [(1, 8), (2, 8), (3, 8), (4, 7), (5, 7), (6, 9)])
qa = "SELECT E.EmpID, B.TeamSize FROM Employee AS E, (SELECT TeamID, COUNT(TeamID) AS TeamSize FROM Employee GROUP BY TeamID) AS B WHERE E.TeamID = B.TeamID ORDER BY 1"
qb = "SELECT A.EmpID, COUNT(B.TeamID) FROM Employee AS A, Employee AS B WHERE A.TeamID = B.TeamID AND A.EmpID = B.EmpID GROUP BY A.EmpID"
print(db.execute(qa).fetchall(), db.execute(qb).fetchall())
try:
    db.execute("SELECT A.EmpID, B.TeamSize FROM Employee AS A, (SELECT COUNT(TeamID) AS TeamSize FROM Employee GROUP BY TeamID) AS B WHERE A.TeamID = B.TeamID")
except sqlite3.OperationalError as e:
    print("(d) fails:", e)
```

### Sources
- [Lesson: Relational algebra and SQL](/lessons/relational-algebra-and-sql)

## Q52 | msq | Linear algebra · centring matrix | a;d | m=2 neg=0 part=DA
$M = I_n - \frac1n \mathbf 1 \mathbf 1^T$, where $\mathbf 1$ is the all-ones column vector in $\mathbb R^n$. Which statements are correct?
- $M^T = M$
- $M^2 = I_n$
- $\operatorname{trace}(M) = n$
- $M$ is a projection matrix

### Method 1: Shortcut, $M$ subtracts the mean
1. $Mx = x - \bar x \mathbf 1$: it removes the mean of $x$. Doing it twice changes nothing more, so $M^2 = M$: $M$ is a projection, (d).
2. $\mathbf 1 \mathbf 1^T$ is symmetric, so $M^T = M$, (a).
3. $M^2 = M \ne I_n$ (it sends $\mathbf 1$ to $0$), so (b) fails. $\operatorname{trace}(M) = n - \frac1n \cdot n = n - 1$, so (c) fails. **Answer (a), (d).**

### Check it by computer
```python
import numpy as np
n = 5
M = np.eye(n) - np.ones((n, n)) / n
print(np.allclose(M, M.T), np.allclose(M @ M, np.eye(n)), round(np.trace(M), 6), np.allclose(M @ M, M))  # True False 4.0 True
```

### Sources
- [Lesson: Inner products and projections](/lessons/inner-products-and-projections)
- [Centering matrix](https://en.wikipedia.org/wiki/Centering_matrix)

## Q53 | msq | Statistics · chi-square | a;b;c | m=2 neg=0 part=DA
$X_1, \dots, X_n$ are independent $N(0, 1)$ and $\bar X = \frac1n \sum X_i$. Which statements are correct?
- $\sum_{i=1}^n X_i^2 \sim \chi^2_n$
- $\sum_{i=1}^n (X_i - \bar X)^2 \sim \chi^2_{n-1}$
- $X_1^2 + X_n^2$ is exponential with mean 2
- $(\sqrt n\, \bar X)^2 \sim \chi^2_2$

### Method 1: Shortcut, count the independent squared normals
1. A sum of $k$ independent squared standard normals is $\chi^2_k$, so (a) holds.
2. Centring at $\bar X$ uses up one degree of freedom (Cochran's theorem): (b) holds.
3. $X_1^2 + X_n^2 \sim \chi^2_2$, and $\chi^2_2$ is the exponential distribution with mean 2: (c) holds.
4. $\sqrt n\, \bar X \sim N(0, 1)$, so its square is $\chi^2_1$, not $\chi^2_2$. **Answer (a), (b), (c).**

### Check it by computer
```python
import numpy as np
rng = np.random.default_rng(1)
n, N = 6, 200000
X = rng.normal(size=(N, n))
xb = X.mean(axis=1)
print(round((X**2).sum(1).mean(), 2), round(((X - xb[:, None])**2).sum(1).mean(), 2), round((X[:, 0]**2 + X[:, -1]**2).mean(), 2), round((n * xb**2).mean(), 2))  # means near 6, 5, 2, 1
```

### Sources
- [Lesson: Hypothesis testing and confidence intervals](/lessons/hypothesis-testing-and-confidence)
- [Chi-squared distribution](https://en.wikipedia.org/wiki/Chi-squared_distribution)

## Q54 | msq | Probability · CDF properties | b;c | m=2 neg=0 part=DA
$X$ is a discrete random variable with CDF $F$. Which statements are correct?
- $F$ is always positive.
- $F$ is non-decreasing.
- $F$ has a jump discontinuity.
- $F$ is left-continuous.

### Method 1: Shortcut, picture a staircase
1. A discrete CDF is a staircase: flat between the values $X$ can take, with a jump of $P(X = a)$ at each such value $a$. So (b) and (c) hold.
2. $F(x) = 0$ to the left of the smallest value (for example $F(-1) = 0$ for a Bernoulli), so "always positive" fails.
3. At each jump $F(a) = P(X \le a)$ includes the jump: $F$ is right-continuous, not left-continuous. **Answer (b), (c).**

### Sources
- [Lesson: Random variables and distributions](/lessons/random-variables-and-distributions)

## Q55 | num | Machine learning · regularised loss | 6.90..7.10 | m=2 neg=0 part=DA
Ridge regression predicts $y = w^T x$ with $w, x \in \mathbb R^2$; the error is measured by mean absolute error and the regulariser has weight $0.20$. At one step $w = [-3, 4]^T$. The next input is $x = [1, 2]^T$, whose true target is $x_1 + x_2$. Find the total regularised loss on this one example (two decimals).

### Method 1: Shortcut, error plus penalty
1. Prediction $w^T x = -3 + 8 = 5$; target $1 + 2 = 3$; absolute error $|5 - 3| = 2$.
2. Ridge penalty $0.2 \lVert w \rVert_2^2 = 0.2 (9 + 16) = 5$.
3. Total $2 + 5 = 7.00$. **Answer 7.00.**
4. Using the norm instead of its square gives $2 + 0.2 \times 5 = 3$, which is outside the key's range: ridge squares the weights.

### Sources
- [Lesson: Linear regression](/lessons/linear-regression)
- [Ridge regression](https://en.wikipedia.org/wiki/Ridge_regression)

## Q56 | num | Machine learning · neural network parameters | 135 | m=2 neg=0 part=DA
A fully connected feed-forward network has 30 inputs, hidden layers of 4 and 3 neurons, and 1 output neuron, with no biases. How many learnable parameters does it have?

### Method 1: Shortcut, one weight per pair of neighbouring neurons
1. Each layer has (neurons in) $\times$ (neurons out) weights: $30 \times 4 = 120$, $4 \times 3 = 12$, $3 \times 1 = 3$.
2. Total $120 + 12 + 3 = 135$. **Answer 135.**
3. With biases it would be $135 + 4 + 3 + 1 = 143$, but the question rules them out.

### Sources
- [Multilayer perceptron](https://en.wikipedia.org/wiki/Multilayer_perceptron)

## Q57 | num | Probability · Bayes' theorem | 0.76..0.78 | m=2 neg=0 part=DA
A test for disease D is positive for 80% of people with D and for 10% of people without D. 30% of the population has D. A person tests positive. What is the probability that they have D (two decimals)?

### Method 1: Shortcut, think of 100 people
1. Of 100 people, 30 have D and 24 of them test positive; 70 do not, and 7 of them test positive.
2. Among the $24 + 7 = 31$ positives, 24 have D: $24/31 \approx 0.774$. **Answer 0.77.**

### Method 2: Bayes' formula
1. $P(D \mid +) = \dfrac{0.8 \times 0.3}{0.8 \times 0.3 + 0.1 \times 0.7} = \dfrac{0.24}{0.31} \approx 0.774$.

### Sources
- [Lesson: Conditional probability and Bayes](/lessons/conditional-probability-bayes)

## Q58 | num | Programming · recursion and swaps | 8 | m=2 neg=0 part=DA
What does this program print?

```python
def fun(L, i=0):
    if i >= len(L)-1:
        return 0
    if L[i] > L[i+1]:
        L[i+1], L[i] = L[i], L[i+1]
        return 1+fun(L, i+1)
    else:
        return fun(L, i+1)

data = [5, 3, 4, 1, 2]
count = 0
for _ in range(len(data)):
    count += fun(data)
print(count)
```

### Method 1: Shortcut, it is bubble sort counting swaps
1. One call of `fun` is one bubble-sort pass that swaps neighbours out of order and returns the number of swaps. The list is changed in place, so the passes build on each other.
2. Five passes sort five elements, and bubble sort makes exactly one swap per inversion (pair out of order).
3. Inversions of $[5, 3, 4, 1, 2]$: 5 is before four smaller numbers (4), 3 before 1 and 2 (2), 4 before 1 and 2 (2): $4 + 2 + 2 = 8$. **Answer 8.**

### Check it by computer
```python
def fun(L, i=0):
    if i >= len(L) - 1:
        return 0
    if L[i] > L[i + 1]:
        L[i + 1], L[i] = L[i], L[i + 1]
        return 1 + fun(L, i + 1)
    return fun(L, i + 1)
data, count = [5, 3, 4, 1, 2], 0
for _ in range(len(data)):
    count += fun(data)
print(count, data)  # 8 [1, 2, 3, 4, 5]
```

### Sources
- [Lesson: Searching and sorting](/lessons/searching-and-sorting)

## Q59 | num | Databases · tuple relational calculus | 2..3 | m=2 neg=0 part=DA note="The final key accepts any answer from 2 to 3; our evaluation gives 2."
$X(P, Q, R)$ = {(P1, Q1, R1), (P2, Q2, R2), (P3, Q3, R2)} and $Y(P, S)$ = {(P1, 10), (P1, 15), (P2, 20), (P3, 1)}. How many tuples does $\{t \mid t \in X \wedge \exists z \in X\, (t[P] = z[P]) \wedge \exists m \in Y\, (m[P] = t[P] \wedge m[S] > 1)\}$ return?

### Method 1: Shortcut, drop the condition that is always true
1. $\exists z \in X\,(t[P] = z[P])$ always holds (take $z = t$), so the query keeps the rows of $X$ whose $P$ has some $Y$ row with $S > 1$.
2. P1 has $S = 10$ and $15$: kept. P2 has $S = 20$: kept. P3 has only $S = 1$: dropped.
3. Two tuples come out. **Answer 2.**
4. The official final key accepts every answer in the range 2 to 3, so 3 was also given the marks; the evaluation above gives 2.

### Check it by computer
```python
X = [("P1", "Q1", "R1"), ("P2", "Q2", "R2"), ("P3", "Q3", "R2")]
Y = [("P1", 10), ("P1", 15), ("P2", 20), ("P3", 1)]
print(len([t for t in X if any(z[0] == t[0] for z in X) and any(m[0] == t[0] and m[1] > 1 for m in Y)]))  # 2
```

### Sources
- [Lesson: Relational algebra and SQL](/lessons/relational-algebra-and-sql)
- [Tuple relational calculus](https://en.wikipedia.org/wiki/Tuple_relational_calculus)

## Q60 | num | Databases · correlated subqueries | 3 | m=2 neg=0 part=DA
`Account(AccNo, Balance)` holds (A1, 5000), (A2, 5000), (A3, 10000), (A4, 15000), (A5, 18000). How many rows does this query return?

```sql
SELECT AccNo FROM Account AS A
WHERE (SELECT COUNT(*) FROM Account AS B WHERE A.Balance < B.Balance)
   >= (SELECT COUNT(*) FROM Account AS C WHERE A.Balance > C.Balance)
```

### Method 1: Shortcut, richer-count against poorer-count
1. For each account compare the number of accounts with a larger balance with the number with a smaller one (ties count in neither).
2. A1 and A2 (5000): 3 larger, 0 smaller, kept. A3 (10000): 2 larger, 2 smaller, kept since $2 \ge 2$. A4: 1 against 3, dropped. A5: 0 against 4, dropped.
3. Three rows. **Answer 3.**

### Check it by computer
```python
import sqlite3
db = sqlite3.connect(":memory:")
db.execute("CREATE TABLE Account(AccNo TEXT, Balance INT)")
db.executemany("INSERT INTO Account VALUES (?, ?)", [("A1", 5000), ("A2", 5000), ("A3", 10000), ("A4", 15000), ("A5", 18000)])
q = """SELECT AccNo FROM Account AS A WHERE (SELECT COUNT(*) FROM Account AS B WHERE A.Balance < B.Balance)
       >= (SELECT COUNT(*) FROM Account AS C WHERE A.Balance > C.Balance)"""
print(db.execute(q).fetchall())  # A1, A2, A3
```

### Sources
- [Lesson: Relational algebra and SQL](/lessons/relational-algebra-and-sql)

## Q61 | num | Databases · ER to relations | 4 | m=2 neg=0 part=DA
Entity E1 has attributes A11 (key), A12, A13. Entity E2 has A21 (key), A22 (multi-valued) and A23. A many-to-many relationship R12 joins them, with total participation on both sides. With no other functional dependencies, what is the least number of relations, all in 3NF, that represent this design?

### Method 1: Shortcut, one table per thing that cannot merge
1. E1 becomes E1(A11, A12, A13).
2. E2 becomes E2(A21, A23). The multi-valued A22 needs its own table, E2_A22(A21, A22), because a relation cannot hold a set in one cell (first normal form).
3. A many-to-many relationship always needs its own table R12(A11, A21); total participation does not let it merge into either side.
4. That is $1 + 2 + 1 = 4$ relations, each in 3NF. **Answer 4.**

### Sources
- [Lesson: ER model](/lessons/er-model)
- [Lesson: Normal forms](/lessons/normal-forms)

## Q62 | num | Statistics · pairwise differences and variance | 10 | m=2 neg=0 part=DA
A data set $x_1, \dots, x_n$ with $n = 100$ has $\frac{1}{2000} \sum_{j=1}^{n}\sum_{i=1}^{n} (x_i - x_j)^2 = 99$. Find $\frac{1}{99}\sum_{i=1}^{n} (x_i - \bar x)^2$.

### Method 1: Shortcut, the pairwise identity
1. Expanding, $\sum_i \sum_j (x_i - x_j)^2 = 2n \sum_i x_i^2 - 2\left(\sum_i x_i\right)^2 = 2n \sum_i (x_i - \bar x)^2$.
2. With $n = 100$: $\frac{200}{2000} \sum (x_i - \bar x)^2 = 99$, so $\sum (x_i - \bar x)^2 = 990$.
3. Divide by 99 (this is the sample variance, $n - 1 = 99$): $990 / 99 = 10$. **Answer 10.**

### Check it by computer
```python
import numpy as np
x = np.random.default_rng(2).normal(size=100)
pair = ((x[:, None] - x[None, :])**2).sum()
print(np.isclose(pair, 2 * 100 * ((x - x.mean())**2).sum()))  # True: the identity holds
```

### Sources
- [Lesson: Estimation and MLE](/lessons/estimation-mle)

## Q63 | num | Probability · correlation | 0 | m=2 neg=0 part=DA
$X \sim U(-1, 1)$, and given $X = x$, $Y \sim U(x^2 - 0.1,\ x^2 + 0.1)$. Find the correlation of $X$ and $Y$.

### Method 1: Shortcut, $Y$ depends on $X^2$, which is symmetric
1. Write $Y = X^2 + N$, where the noise $N \sim U(-0.1, 0.1)$ has mean 0 and is independent of $X$.
2. $\operatorname{Cov}(X, Y) = \operatorname{Cov}(X, X^2) = E[X^3] - E[X]E[X^2] = 0 - 0 = 0$, because $X$ is symmetric about 0.
3. So the correlation is 0. **Answer 0.**
4. This is the classic warning: $Y$ is strongly dependent on $X$, yet uncorrelated with it, because correlation only measures straight-line relationships.

### Check it by computer
```python
import numpy as np
rng = np.random.default_rng(3)
X = rng.uniform(-1, 1, 10**6)
Y = rng.uniform(X**2 - 0.1, X**2 + 0.1)
print(round(np.corrcoef(X, Y)[0, 1], 3))  # about 0
```

### Sources
- [Lesson: Random variables and distributions](/lessons/random-variables-and-distributions)
- [Correlation does not imply independence](https://en.wikipedia.org/wiki/Correlation#Correlation_and_independence)

## Q64 | num | Probability · binomial counting | 0.08..0.12 | m=2 neg=0 part=DA
A $5 \times 5$ matrix has independent entries, each 1 with probability $0.5$ and 0 otherwise. Find the probability that row 2 sums to 3 **and** column 3 sums to 3 (two decimals).

### Method 1: Shortcut, condition on the shared entry
1. Row 2 and column 3 share the entry $a_{23}$; their other 4 + 4 entries are independent.
2. If $a_{23} = 1$, each line needs 2 more ones among its other 4: probability $\binom42/16 = 6/16$ each. If $a_{23} = 0$, each needs 3: $\binom43/16 = 4/16$ each.
3. $P = \frac12\left(\frac{6}{16}\right)^2 + \frac12\left(\frac{4}{16}\right)^2 = \frac{36 + 16}{512} = \frac{52}{512} \approx 0.10$. **Answer 0.10.**
4. Treating the two events as independent gives $\left(\binom53/32\right)^2 \approx 0.098$, close here, which is why the key's range is wide.

### Check it by computer
```python
from itertools import product
cnt = 0
for v in product([0, 1], repeat=9):  # a23 plus 4 other row entries plus 4 other column entries
    a23, r, c = v[0], v[1:5], v[5:9]
    cnt += (a23 + sum(r) == 3) and (a23 + sum(c) == 3)
print(cnt / 2**9)  # 0.1015625
```

### Sources
- [Lesson: Random variables and distributions](/lessons/random-variables-and-distributions)

## Q65 | num | Linear algebra · quadratic forms | 1 | m=2 neg=0 part=DA
$A = I_n - \frac1n \mathbf 1\mathbf 1^T$ (as in Q52) and $S = \{x \in \mathbb R^n : x^T x = 1\}$. Find $\max_{x \in S} x^T A x$.

### Method 1: Shortcut, a projection's eigenvalues are 0 and 1
1. $A$ is a symmetric projection (Q52), so its eigenvalues are 0 (along $\mathbf 1$) and 1 (on the $n - 1$ dimensional space of vectors summing to 0).
2. On the unit sphere, $x^T A x$ is at most the largest eigenvalue (Rayleigh quotient): 1, reached by any unit vector with entries summing to 0. **Answer 1.**

### Method 2: Direct
1. $x^T A x = \lVert x \rVert^2 - \frac1n (\mathbf 1^T x)^2 = 1 - \frac1n\left(\sum x_i\right)^2 \le 1$, with equality when $\sum x_i = 0$.

### Check it by computer
```python
import numpy as np
n = 7
A = np.eye(n) - np.ones((n, n)) / n
print(np.linalg.eigvalsh(A).round(6).max())  # 1.0
```

### Sources
- [Lesson: Eigenvalues and eigenvectors](/lessons/eigenvalues-eigenvectors)
- [Rayleigh quotient](https://en.wikipedia.org/wiki/Rayleigh_quotient)
