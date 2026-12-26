---
id: gate-2026-da
exam: gate
year: 2026
subject: Data Science and Artificial Intelligence
title: GATE 2026, Data Science and Artificial Intelligence (DA)
paper: https://gate2026.iitg.ac.in/doc/download/2026/QPs/DA.pdf
source: official
status: verified
key: Every answer was checked against the final answer key published by IIT Guwahati (https://gate2026.iitg.ac.in/doc/download/2026/Keys/DA_Keys.pdf); all 65 agree with it, and numerical answers carry the key's accepted range.
marking: 65 questions for 100 marks in 3 hours. General Aptitude (Q1 to Q10) carries 15 marks and the DA subject part (Q11 to Q65) 85 marks. A wrong MCQ loses 1/3 of a mark (1-mark questions) or 2/3 (2-mark questions, shown here as 0.66); MSQ and numerical-answer questions have no negative marks and no partial credit.
notes: Questions are restated in our own words; open the official paper for the exact wording and the figures. Options are listed in the paper's order, so (a) here is the paper's (A).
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
