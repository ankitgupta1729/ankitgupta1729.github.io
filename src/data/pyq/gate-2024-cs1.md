---
id: gate-2024-cs1
exam: gate
year: 2024
subject: Computer Science and Information Technology
title: GATE 2024, Computer Science and Information Technology (Set 1)
paper: https://gate2025.iitr.ac.in/doc/download/2024/CS124S5.pdf
source: official
status: verified
key: Every answer was checked against the final answer key for CS1 published by IISc Bengaluru, the organising institute of GATE 2024 (https://gate2025.iitr.ac.in/doc/download/2024/CS1FinalAnswerKey.pdf, listed on https://gate2025.iitr.ac.in/download.html); 64 of 65 answers agree with our own working, and for Q10 we keep the official answer and explain the difference in a note.
marking: 65 questions for 100 marks in 3 hours (CS1, session 5 of GATE 2024). General Aptitude (Q1 to Q10) carries 15 marks and the CS part (Q11 to Q65) 85 marks. A wrong MCQ loses 1/3 of a mark (1-mark questions) or 2/3 (2-mark questions, shown here as 0.66); MSQ and numerical-answer questions have no negative marks and no partial credit.
notes: Questions are restated in our own words; open the official paper for the exact wording and the figures. Options are listed in the paper's order, so (a) here is the paper's (A). The figures of Q8, Q10, Q20, Q28, Q50 and Q64 are described in words or redrawn.
---

## Q1 | mcq | General aptitude · analogies | a | m=1 neg=0.33 part=GA
The arrow means "rising in intensity". In the chain dry → arid → parched, each word is a stronger form of the one before. Complete the matching chain: diet → fast → ___.
- starve
- reject
- feast
- deny

### Method 1: Shortcut, climb the same ladder of eating less
1. Diet means eating less, fast means eating nothing for a while; the next, stronger step is going without food to the point of suffering, which is to starve. **Answer (a).**
2. "Feast" goes the other way (eating a lot). "Reject" and "deny" are not about food intake at all, so they do not continue the ladder.

### Sources
- [Lesson: Verbal ability and grammar](/lessons/verbal-ability-grammar)
- [Cambridge Dictionary: starve](https://dictionary.cambridge.org/dictionary/english/starve)

## Q2 | mcq | General aptitude · proportion | d | m=1 neg=0.33 part=GA
$x$ and $y$ are two distinct non-zero real numbers, and $x + y$ is proportional to $x - y$. What can be said about $x/y$?
- it depends on $xy$
- it depends only on $x$, not on $y$
- it depends only on $y$, not on $x$
- it is a constant

### Method 1: Shortcut, divide through by y
1. Proportional means $x + y = k(x - y)$ for one fixed constant $k$.
2. Divide by $y$ and write $t = x/y$: $t + 1 = k(t - 1)$, so $t = \dfrac{k + 1}{k - 1}$.
3. That depends only on the fixed $k$, so $x/y$ is a constant. **Answer (d).**
4. The other options all make $x/y$ change with $x$ or $y$, which the equation in step 2 rules out.

### Sources
- [Lesson: Ratios, mixtures and averages](/lessons/ratios-mixtures-averages)

## Q3 | mcq | General aptitude · median | a | m=1 neg=0.33 part=GA
Find the median of the ten numbers 9, 18, 11, 14, 15, 17, 10, 69, 11, 13.
- 13.5
- 14
- 11
- 18.7

### Method 1: Shortcut, sort and average the middle pair
1. Sorted: 9, 10, 11, 11, 13, 14, 15, 17, 18, 69.
2. With ten numbers the median is the mean of the 5th and 6th: $(13 + 14)/2 = 13.5$. **Answer (a).**
3. 18.7 is the mean, which the outlier 69 drags up; the median ignores how large the outlier is. 14 and 11 are single middle-ish values, not the average of the two middle ones.

### Check it by computer
```python
import statistics
print(statistics.median([9, 18, 11, 14, 15, 17, 10, 69, 11, 13]))  # 13.5
```

### Sources
- [Lesson: Data interpretation](/lessons/data-interpretation)
- [Median](https://en.wikipedia.org/wiki/Median)

## Q4 | mcq | General aptitude · ratios | c | m=1 neg=0.33 part=GA
A bag holds Rs 1, Rs 5 and Rs 10 coins whose numbers are in the ratio 5 : 3 : 13. What percentage of the total money is in Rs 5 coins?
- 21%
- $14\frac{2}{7}$%
- 10%
- 30%

### Method 1: Shortcut, turn counts into money
1. Take 5, 3 and 13 coins. Their values are $5 \times 1 = 5$, $3 \times 5 = 15$ and $13 \times 10 = 130$ rupees.
2. Total $= 150$, and the Rs 5 coins hold $15/150 = 10\%$. **Answer (c).**
3. $14\frac{2}{7}\% = 3/21$ is the share of Rs 5 coins by count, not by value, which is the usual trap.

### Sources
- [Lesson: Ratios, mixtures and averages](/lessons/ratios-mixtures-averages)

## Q5 | mcq | General aptitude · logarithms | a | m=1 neg=0.33 part=GA
$p$ and $q$ are positive reals with $\log(p^2 + q^2) = \log p + \log q + 2\log 3$. Find $\dfrac{p^4 + q^4}{p^2 q^2}$.
- 79
- 81
- 9
- 83

### Method 1: Shortcut, square the relation and subtract 2
1. The right side is $\log(9pq)$, so $p^2 + q^2 = 9pq$.
2. Square: $p^4 + 2p^2q^2 + q^4 = 81p^2q^2$, so $p^4 + q^4 = 79p^2q^2$.
3. The ratio is 79. **Answer (a).**
4. 81 forgets to remove the cross term $2p^2q^2$; 9 stops before squaring.

### Check it by computer
```python
import math
# choose q = 1, solve p^2 - 9p + 1 = 0 for p > 0
p, q = (9 + math.sqrt(77)) / 2, 1.0
print(round((p**4 + q**4) / (p**2 * q**2), 6))  # 79.0
```

### Sources
- [Lesson: Equations, inequalities and functions](/lessons/equations-inequalities-functions)

## Q6 | mcq | General aptitude · prepositions | c | m=2 neg=0.66 part=GA
Fill the four blanks: Steve was told to keep his head (i) before heading (ii) to bat; for although he had a head (iii) batting, he could only do it with a cool head (iv) his shoulders.
- down, down, on, for
- on, down, for, on
- down, out, for, on
- on, out, on, for

### Method 1: Shortcut, use the fixed phrases
1. "Keep your head down" means stay focused and avoid trouble, so (i) is down.
2. A batter "heads out" to the middle to bat, so (ii) is out.
3. "A head for" something means a natural talent for it, so (iii) is for.
4. "A cool head on one's shoulders" means calm good sense, so (iv) is on. **Answer (c).**
5. (a) and (d) put "on" in (iii), which gives no idiom; (b) and (d) use "keep his head on", which is not a phrase about focus.

### Sources
- [Lesson: Verbal ability and grammar](/lessons/verbal-ability-grammar)
- [Cambridge Dictionary: have a head for](https://dictionary.cambridge.org/dictionary/english/have-a-head-for)

## Q7 | mcq | General aptitude · mensuration | a | m=2 neg=0.66 part=GA
A 54 cm by 4 cm sheet is rolled so that its two long edges meet, making a tube. A cube has surface area equal to the area of the sheet. Find (volume of the tube) / (volume of the cube).
- $1/\pi$
- $2/\pi$
- $3/\pi$
- $4/\pi$

### Method 1: Shortcut, the 4 cm side becomes the circle
1. Joining the long (54 cm) edges makes them the length of the tube, so the height is 54 and the 4 cm side wraps round as the circumference: $2\pi r = 4$, $r = 2/\pi$.
2. Tube volume $= \pi r^2 h = \pi \cdot \dfrac{4}{\pi^2} \cdot 54 = \dfrac{216}{\pi}$.
3. Sheet area $= 216 = 6a^2$, so $a = 6$ and the cube's volume is 216.
4. Ratio $= \dfrac{216/\pi}{216} = \dfrac{1}{\pi}$. **Answer (a).**
5. Rolling the other way (circumference 54, height 4) gives $2916/\pi$ and a ratio of $13.5/\pi$, which is not offered.

### Check it by computer
```python
import math
r, h = 4 / (2 * math.pi), 54
a = (54 * 4 / 6) ** 0.5
print(round(math.pi * r * r * h / a**3 * math.pi, 6))  # 1.0, so the ratio is 1/pi
```

### Sources
- [Lesson: Geometry and mensuration](/lessons/geometry-and-mensuration)

## Q8 | mcq | General aptitude · data interpretation | c | m=2 neg=0.66 part=GA
A pie chart splits the energy of a 2,000 kcal daily diet as: carbohydrates 35%, proteins 20%, unsaturated fat 20%, saturated fat 20%, trans fat 5%. Energy densities are 4 kcal/g for carbohydrates and proteins and 9 kcal/g for each kind of fat. How many grams of fat (all three kinds) does the person eat?
- 44.4
- 77.8
- 100
- 3,600

### Method 1: Shortcut, total fat energy divided by 9
1. Fat share $= 20 + 20 + 5 = 45\%$ of 2,000 kcal $= 900$ kcal.
2. At 9 kcal per gram: $900 / 9 = 100$ g. **Answer (c).**
3. 44.4 uses only one 20% slice ($400/9$); 77.8 leaves out a slice ($700/9$); 3,600 multiplies by 4 instead of dividing by 9.

### Sources
- [Lesson: Data interpretation](/lessons/data-interpretation)

## Q9 | mcq | General aptitude · paper folding | a | m=2 neg=0.66 part=GA
A 20 cm by 8 cm sheet is folded three times. Each fold is along the sheet's line of symmetry that is perpendicular to its current long edge. Find the perimeter of the folded sheet in cm.
- 18
- 24
- 20
- 21

### Method 1: Shortcut, halve whichever side is longer at that moment
1. Fold 1 halves the long side 20: the sheet is 10 by 8.
2. Now the long side is 10; fold 2 halves it: 5 by 8.
3. Now the long side is 8; fold 3 halves it: 5 by 4.
4. Perimeter $= 2(5 + 4) = 18$. **Answer (a).**
5. 21 comes from halving the 20 cm side three times (2.5 by 8), forgetting that after two folds the 8 cm side has become the long edge.

### Sources
- [Lesson: Spatial reasoning](/lessons/spatial-reasoning)

## Q10 | mcq | General aptitude · symmetry | a | m=2 neg=0.66 part=GA note="Our own count of the figure gives 5; the official key gives 6, and we keep the official answer."
A horizontal dashed line AB runs through a figure of seven unit squares (redrawn in Method 1). Columns 1 to 5 from left to right, column 3 empty. Column 1: one square just below the line. Column 2: one square just above the line, one just below and one below that. Column 4: one square just below the line. Column 5: one square just below and one below that. What is the least number of squares to add so that AB becomes a line of symmetry?
- 6
- 4
- 5
- 7

### Method 1: Shortcut, mirror each square and count what is missing
```figure The given seven squares in blue; the five mirror images that are missing in dashed coral.
<svg viewBox="0 0 420 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Seven squares around a horizontal line AB, with five dashed squares showing the missing mirror images above the line">
<rect width="420" height="260" fill="#f7f8fe"/>
<line x1="20" y1="130" x2="400" y2="130" stroke="#1b2160" stroke-width="2" stroke-dasharray="8 6"/>
<text x="24" y="120" font-size="15" fill="#1b2160">A</text>
<text x="386" y="120" font-size="15" fill="#1b2160">B</text>
<rect x="80" y="130" width="40" height="40" fill="#2a3bd1" fill-opacity="0.25" stroke="#2a3bd1" stroke-width="2"/>
<rect x="120" y="90" width="40" height="40" fill="#2a3bd1" fill-opacity="0.25" stroke="#2a3bd1" stroke-width="2"/>
<rect x="120" y="130" width="40" height="40" fill="#2a3bd1" fill-opacity="0.25" stroke="#2a3bd1" stroke-width="2"/>
<rect x="120" y="170" width="40" height="40" fill="#2a3bd1" fill-opacity="0.25" stroke="#2a3bd1" stroke-width="2"/>
<rect x="200" y="130" width="40" height="40" fill="#2a3bd1" fill-opacity="0.25" stroke="#2a3bd1" stroke-width="2"/>
<rect x="240" y="130" width="40" height="40" fill="#2a3bd1" fill-opacity="0.25" stroke="#2a3bd1" stroke-width="2"/>
<rect x="240" y="170" width="40" height="40" fill="#2a3bd1" fill-opacity="0.25" stroke="#2a3bd1" stroke-width="2"/>
<rect x="80" y="90" width="40" height="40" fill="none" stroke="#e8553a" stroke-width="2" stroke-dasharray="5 4"/>
<rect x="120" y="50" width="40" height="40" fill="none" stroke="#e8553a" stroke-width="2" stroke-dasharray="5 4"/>
<rect x="200" y="90" width="40" height="40" fill="none" stroke="#e8553a" stroke-width="2" stroke-dasharray="5 4"/>
<rect x="240" y="90" width="40" height="40" fill="none" stroke="#e8553a" stroke-width="2" stroke-dasharray="5 4"/>
<rect x="240" y="50" width="40" height="40" fill="none" stroke="#e8553a" stroke-width="2" stroke-dasharray="5 4"/>
<text x="300" y="235" font-size="13" fill="#1b2160">blue: given</text>
<text x="300" y="252" font-size="13" fill="#e8553a">dashed: to add</text>
</svg>
```
1. For AB to be a mirror line, every square must have its reflection across AB.
2. Below the line there are six squares: column 1 row 1, column 2 rows 1 and 2, column 4 row 1, column 5 rows 1 and 2. Each needs a partner above.
3. Only one partner is already there (the square above the line in column 2 mirrors the one just below it). So by our count $6 - 1 = 5$ squares must be added.
4. The official final key gives (a) 6, and we keep it as the answer. With the figure as printed, we cannot find a sixth missing square; if you read the figure differently, open the official paper. **Answer (a), as per the official key.**

### Sources
- [Lesson: Spatial reasoning](/lessons/spatial-reasoning)
- [Reflection symmetry](https://en.wikipedia.org/wiki/Reflection_symmetry)

## Q11 | mcq | Calculus · differentiability | d | m=1 neg=0.33 part=CS
$f(x) = \max\{x, x^3\}$ for real $x$. At which points is $f$ not differentiable?
- $\{-1, 1, 2\}$
- $\{-2, -1, 1\}$
- $\{0, 1\}$
- $\{-1, 0, 1\}$

### Method 1: Shortcut, corners appear where the two curves cross
1. $x^3 = x$ at $x = -1, 0, 1$. Between crossings one curve is on top: $x^3 \ge x$ on $[-1, 0]$ and $[1, \infty)$, and $x \ge x^3$ elsewhere.
2. At each crossing the slopes differ: at $x = \pm 1$ the slopes are 1 and 3, at $x = 0$ they are 1 and 0. So each crossing is a corner.
3. Away from the crossings $f$ is a single polynomial and smooth. **Answer (d).**
4. Points like 2 or $-2$ are not crossings; (c) misses $-1$, where $x^3$ overtakes $x$ from below.

### Check it by computer
```python
import sympy as sp
x = sp.symbols('x')
pts = sp.solve(sp.Eq(x**3, x), x)
print(sorted(pts), [(1, sp.diff(x**3, x).subs(x, p)) for p in sorted(pts)])
```

### Plot
{"x":[-1.6,1.6],"y":[-1.6,2.5],"fns":[{"f":"Math.max(x, x*x*x)","label":"max(x, x^3)"}],"note":"Corners at x = -1, 0 and 1, where the line and the cubic swap places."}

### Sources
- [Lesson: Limits, continuity and differentiability](/lessons/limits-continuity-differentiability)

## Q12 | mcq | Linear algebra · eigenvalues | b | m=1 neg=0.33 part=CS
Find the product of all eigenvalues of the matrix with rows (1, 2, 3), (4, 5, 6), (7, 8, 9).
- $-1$
- 0
- 1
- 2

### Method 1: Shortcut, product of eigenvalues = determinant
1. The product of the eigenvalues equals the determinant.
2. Row 3 minus row 2 equals row 2 minus row 1 (both are (3, 3, 3)), so the rows are dependent and the determinant is 0. **Answer (b).**
3. Any non-zero option would need the matrix to be invertible, which it is not.

### Check it by computer
```python
import numpy as np
A = np.array([[1, 2, 3], [4, 5, 6], [7, 8, 9]])
print(round(np.linalg.det(A), 9), round(np.prod(np.linalg.eigvals(A)).real, 9))
```

### Sources
- [Lesson: Eigenvalues and eigenvectors](/lessons/eigenvalues-eigenvectors)
- [MIT OCW 18.06 Linear Algebra](https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/)

## Q13 | mcq | Digital logic · two's complement overflow | b | m=1 neg=0.33 part=CS
Signed integers use 5-bit two's complement. $A = 01010$ and $B = 11010$. Which operation overflows (or underflows)?
- $A + B$
- $A - B$
- $B - A$
- $2 \times B$

### Method 1: Shortcut, decode and compare with the range $-16$ to $15$
1. $A = 01010 = 10$. $B = 11010 = 26 - 32 = -6$.
2. Five bits hold $-16$ to $15$.
3. $A + B = 4$, $B - A = -16$, $2B = -12$: all fit. $A - B = 16$: too big. **Answer (b).**
4. $B - A = -16$ is the tempting wrong pick, but $-16$ is exactly the smallest 5-bit value, so it fits.

### Check it by computer
```python
A, B = 10, -6
for name, v in [('A+B', A + B), ('A-B', A - B), ('B-A', B - A), ('2B', 2 * B)]:
    print(name, v, 'overflow' if not -16 <= v <= 15 else 'ok')
```

### Sources
- [Lesson: Number representation](/lessons/number-representation)
- [Two's complement](https://en.wikipedia.org/wiki/Two%27s_complement)

## Q14 | mcq | Probability · independence | b | m=1 neg=0.33 part=CS
A uniformly random permutation of $\{1, 2, \dots, n\}$ is chosen, $n \ge 4$. $X$: 1 comes before 2. $Y$: 3 comes before 4. Which is true?
- $X$ and $Y$ are mutually exclusive
- $X$ and $Y$ are independent
- at least one of $X$, $Y$ must occur
- $X$ is more likely than $Y$

### Method 1: Shortcut, the two pairs do not interact
1. By symmetry $P(X) = P(Y) = 1/2$.
2. The relative order of 1 and 2 says nothing about the relative order of 3 and 4: each of the 4 combinations of the two orders is equally likely, so $P(X \cap Y) = 1/4 = P(X)P(Y)$. **Answer (b).**
3. Both can happen together (so not exclusive), both can fail together (so (c) is false), and they are equally likely (so (d) is false).

### Check it by computer
```python
from itertools import permutations
ps = list(permutations(range(1, 5)))
X = [p.index(1) < p.index(2) for p in ps]
Y = [p.index(3) < p.index(4) for p in ps]
n = len(ps)
print(sum(X) / n, sum(Y) / n, sum(a and b for a, b in zip(X, Y)) / n)  # 0.5 0.5 0.25
```

### Sources
- [Lesson: Conditional probability and Bayes](/lessons/conditional-probability-bayes)

## Q15 | mcq | Computer organisation · I/O and DMA | c | m=1 neg=0.33 part=CS
Which statement is FALSE?
- In cycle-stealing DMA, one word moves between the device and memory in each stolen cycle.
- For bulk transfers, burst-mode DMA has higher throughput than cycle stealing.
- Programmed I/O uses the CPU better than interrupt-driven I/O.
- With vectored interrupts the CPU can start the service routine sooner than with non-vectored ones.

### Method 1: Shortcut, programmed I/O wastes the CPU on busy waiting
1. In programmed I/O the CPU keeps polling the device's status, doing no useful work while it waits. Interrupt-driven I/O lets the CPU work until the device interrupts. So (c) has it backwards and is false. **Answer (c).**
2. (a) is the definition of cycle stealing; (b) holds because burst mode keeps the bus for the whole block; (d) holds because the vector gives the routine's address directly, with no polling to find the source.

### Sources
- [Lesson: I/O, interrupts and DMA](/lessons/io-interrupts-dma)
- [Direct memory access](https://en.wikipedia.org/wiki/Direct_memory_access)

## Q16 | mcq | Computer networks · loading a web page | c | m=1 neg=0.33 part=CS
A browser with empty caches loads a page (an index page with embedded images) over one TCP connection. In what order do these leave the computer: (i) HTTP GET for the index page, (ii) DNS query for the server's name, (iii) HTTP GET for an image, (iv) TCP SYN to the server?
- (iv), (ii), (iii), (i)
- (ii), (iv), (iii), (i)
- (ii), (iv), (i), (iii)
- (iv), (ii), (i), (iii)

### Method 1: Shortcut, name, then connection, then page, then its parts
1. The browser needs the server's IP address before it can open a connection: DNS first.
2. Then the TCP handshake starts with SYN.
3. Only on the open connection can it send GET for the index page, and only after reading the index page does it know which images to ask for. **Answer (c).**
4. (a) and (d) send SYN before knowing the address; (b) asks for an image before fetching the page that names it.

### Sources
- [Lesson: Application layer](/lessons/application-layer)
- [MDN: An overview of HTTP](https://developer.mozilla.org/en-US/docs/Web/HTTP/Overview)

## Q17 | mcq | Algorithms · asymptotic notation | a | m=1 neg=0.33 part=CS
To check whether an array of $N$ integers is sorted (ascending or descending), an algorithm makes one pass comparing neighbours. Its worst-case time is:
- both $O(N)$ and $\Omega(N)$
- $O(N)$ but not $\Omega(N)$
- $\Omega(N)$ but not $O(N)$
- neither $O(N)$ nor $\Omega(N)$

### Method 1: Shortcut, a sorted array must be read to the end
1. One pass does at most about $2N$ comparisons, so the time is $O(N)$.
2. In the worst case (the array really is sorted) every element must be looked at, since any unchecked element could break the order, so the time is also $\Omega(N)$. **Answer (a).**
3. "Not $\Omega(N)$" would mean the worst case can finish early, which a sorted input forbids.

### Sources
- [Lesson: Searching and sorting](/lessons/searching-and-sorting)
- [Big O notation](https://en.wikipedia.org/wiki/Big_O_notation)

## Q18 | mcq | Programming in C · loops | c | m=1 neg=0.33 part=CS
What does this program do?
```c
int a = 6, b = 0;
while (a < 10) {
    a = a / 12 + 1;
    a += b;
}
printf("%d", a);
```
- prints 9
- prints 10
- loops for ever
- prints 6

### Method 1: Shortcut, trace one round
1. First round: $6 / 12 = 0$ in integer division, so $a = 1$; adding $b = 0$ keeps $a = 1$.
2. Every later round: $1 / 12 = 0$, so $a = 1$ again. Since $1 < 10$ always holds, the loop never ends. **Answer (c).**
3. 9, 10 or 6 would need $a$ to grow, but it is stuck at 1.

### Check it by computer
```python
a, b, rounds = 6, 0, 0
while a < 10 and rounds < 1000:
    a = a // 12 + 1
    a += b
    rounds += 1
print(a, rounds)  # 1 1000: still in the loop after 1000 rounds
```

### Sources
- [Lesson: C programming and recursion](/lessons/c-programming-and-recursion)

## Q19 | mcq | Programming in C · recursion | c | m=1 neg=0.33 part=CS
```c
void fX() {
    char a;
    if ((a = getchar()) != '\n')
        fX();
    if (a != '\n')
        putchar(a);
}
```
`main` calls `fX()` once. The input is `1234` followed by a newline. What happens?
- the program does not terminate
- it terminates with no output
- it terminates and prints 4321
- it terminates and prints 1234

### Method 1: Shortcut, read on the way down, print on the way up
1. Each call reads one character and, if it is not the newline, recurses before printing. So the calls read 1, 2, 3, 4 and then the newline.
2. The innermost call (newline) prints nothing and returns. The calls then return in reverse order, each printing its own character: 4, 3, 2, 1. **Answer (c).**
3. The newline stops the recursion, so it terminates; printing happens after the recursive call, so the order is reversed, not 1234.

### Check it by computer
```python
def fX(chars):
    a = chars.pop(0)
    out = ''
    if a != '\n':
        out += fX(chars)
    if a != '\n':
        out += a
    return out
print(fX(list('1234\n')))  # 4321
```

### Sources
- [Lesson: C programming and recursion](/lessons/c-programming-and-recursion)

## Q20 | mcq | Databases · ER model | d | m=1 neg=0.33 part=CS
Specification: instructors teach courses; students register for courses; courses are allocated classrooms; instructors guide students. Four ER diagrams are shown (entities in rectangles, relationships in diamonds):
(i) Instructor–Teaches–Course; Course–Allocation–Classroom; Registration drawn as an entity box hanging off Course; Student drawn as a diamond between Course and Guides; Guides joined to Instructor.
(ii) Instructor–Teaches–Course; Course–Allocation–Classroom; Course–Registration–Projects; Instructor–Guides–Projects (no Student entity).
(iii) Instructor–Teaches–Course; Classroom joined to Course by a plain line, with an Allocation diamond attached only to Course; Course–Registration–Student; Instructor–Guides–Student.
(iv) Instructor–Teaches–Course; Course–Allocation–Classroom; Course–Registration–Student; Instructor–Guides–Student.
Which diagram represents the specification correctly?
- (i)
- (ii)
- (iii)
- (iv)

### Method 1: Shortcut, nouns are rectangles, verbs are diamonds
1. The nouns Instructor, Course, Student and Classroom must be entities; the verbs teach, register, allocate and guide must be relationships, each joining the two entities it names.
2. (iv) has exactly that: Teaches (Instructor, Course), Registration (Student, Course), Allocation (Course, Classroom), Guides (Instructor, Student). **Answer (d).**
3. (i) makes Student a relationship and Registration an entity; (ii) has no Student and invents Projects; (iii) leaves Allocation linked to one entity only and joins Classroom to Course with no relationship.

### Sources
- [Lesson: ER model](/lessons/er-model)
- [Entity-relationship model](https://en.wikipedia.org/wiki/Entity%E2%80%93relationship_model)

## Q21 | mcq | Databases · B+ trees | a | m=1 neg=0.33 part=CS
In a B+ tree, for which nodes is the rule "at least half full" relaxed?
- only the root
- all leaves
- all internal nodes
- only the leftmost leaf

### Method 1: Shortcut, the root may hold a single key
1. Every node except the root must be at least half full; the root may have as few as one key (two children if it is internal), because when the tree grows or shrinks by one level, the new or remaining root can hold very little. **Answer (a).**
2. Leaves and internal nodes (including the leftmost leaf) all keep the half-full rule, which is what keeps the tree's height logarithmic.

### Sources
- [Lesson: Indexing and B+ trees](/lessons/indexing-b-plus-trees)
- [B+ tree](https://en.wikipedia.org/wiki/B%2B_tree)

## Q22 | msq | Databases · first normal form | a;c | m=1 neg=0 part=CS
Which statements about a relation R in first normal form are true?
- R can have a key made of several attributes
- R cannot have a foreign key
- R cannot have a composite attribute
- R cannot have more than one candidate key

### Method 1: Shortcut, 1NF only asks for atomic values
1. 1NF means every attribute holds a single atomic value. So a composite attribute (like an address with parts) is not allowed as one attribute: (c) is true.
2. Keys are a separate matter: a key may be made of several attributes, so (a) is true. **Answer (a) and (c).**
3. 1NF says nothing against foreign keys or several candidate keys, so (b) and (d) are false.

### Sources
- [Lesson: Normal forms](/lessons/normal-forms)
- [First normal form](https://en.wikipedia.org/wiki/First_normal_form)

## Q23 | msq | Theory of computation · closure properties | c;d | m=1 neg=0 part=CS
$L_1$ and $L_2$ are regular, $L_3$ is not regular. Which statements are always true? ($\overline{L}$ is the complement.)
- $L_1 = L_2$ if and only if $L_1 \cap \overline{L_2} = \emptyset$
- $L_1 \cup L_3$ is not regular
- $\overline{L_3}$ is not regular
- $\overline{L_1} \cup \overline{L_2}$ is regular

### Method 1: Shortcut, regular languages are closed under complement and union
1. (d): complements and unions of regular languages are regular. True.
2. (c): if $\overline{L_3}$ were regular, its complement $L_3$ would be too. So $\overline{L_3}$ is not regular. True. **Answer (c) and (d).**
3. (a): $L_1 \cap \overline{L_2} = \emptyset$ only says $L_1 \subseteq L_2$. Take $L_1 = \emptyset$ and $L_2 = \Sigma^*$: the condition holds but $L_1 \ne L_2$. False.
4. (b): take $L_1 = \Sigma^*$; then $L_1 \cup L_3 = \Sigma^*$ is regular. False.

### Sources
- [Lesson: Pumping lemma and closure](/lessons/pumping-lemma-and-closure)
- [Regular language: closure properties](https://en.wikipedia.org/wiki/Regular_language#Closure_properties)

## Q24 | msq | Operating systems · threads | d | m=1 neg=0 part=CS
Which statements about threads are true?
- threads can only be implemented in kernel space
- each thread has its own file descriptor table
- all threads of a process share one stack
- threads of a process are, by default, not protected from each other

### Method 1: Shortcut, threads share everything except registers and stack
1. Threads of one process share code, data, heap and open files; each has its own registers, program counter and stack.
2. Because they share the address space, one thread can overwrite another's data: there is no protection between them by default. (d) is true. **Answer (d).**
3. (a) is false (user-level thread libraries exist); (b) is false (the file table belongs to the process); (c) is false (each thread needs its own stack for its own calls).

### Sources
- [Lesson: Processes and threads](/lessons/processes-and-threads)
- [Thread (computing)](https://en.wikipedia.org/wiki/Thread_(computing))

## Q25 | msq | Operating systems · process states | b;c | m=1 neg=0 part=CS
Which process state transitions are NOT possible?
- Running to Ready
- Waiting to Running
- Ready to Waiting
- Running to Terminated

### Method 1: Shortcut, only a running process can block, and a woken process queues first
1. A process waits only because it asked for something (I/O, a lock) while running, so Ready to Waiting cannot happen.
2. When the awaited event happens, the process goes to Ready and must be picked by the scheduler; it never jumps straight from Waiting to Running. **Answer (b) and (c).**
3. Running to Ready happens on preemption (time slice over), and Running to Terminated on exit, so (a) and (d) are possible.

### Sources
- [Lesson: Processes and threads](/lessons/processes-and-threads)
- [Process state](https://en.wikipedia.org/wiki/Process_state)

## Q26 | msq | Compiler design · parsers | a;d | m=1 neg=0 part=CS
Which are bottom-up parsers?
- shift-reduce parser
- predictive parser
- LL(1) parser
- LR parser

### Method 1: Shortcut, bottom-up parsers reduce
1. A bottom-up parser builds the tree from the leaves, replacing handles by non-terminals: that is what shift-reduce parsers do, and LR parsers are the standard shift-reduce parsers. **Answer (a) and (d).**
2. Predictive and LL(1) parsers expand non-terminals from the start symbol downwards, so they are top-down.

### Sources
- [Lesson: Lexing and parsing](/lessons/lexing-and-parsing)
- [Bottom-up parsing](https://en.wikipedia.org/wiki/Bottom-up_parsing)

## Q27 | msq | Probability · events | b;c | m=1 neg=0 part=CS
$P(A) = 0.3$, $P(B) = 0.5$, $P(A \cap B) = 0.1$. Which are true? ($A^c$ is the complement of $A$.)
- $A$ and $B$ are independent
- $P(A \cup B) = 0.7$
- $P(A \cap B^c) = 0.2$
- $P(A^c \cap B^c) = 0.4$

### Method 1: Shortcut, fill in the four cells of the Venn diagram
1. Only A: $0.3 - 0.1 = 0.2$. Only B: $0.5 - 0.1 = 0.4$. Both: 0.1. Neither: $1 - 0.2 - 0.4 - 0.1 = 0.3$.
2. $P(A \cup B) = 0.7$ (true) and $P(A \cap B^c) = 0.2$ (true). **Answer (b) and (c).**
3. Independence would need $P(A \cap B) = 0.3 \times 0.5 = 0.15$, not 0.1, so (a) is false. Neither-event is 0.3, not 0.4, so (d) is false.

### Check it by computer
```python
pa, pb, pab = 0.3, 0.5, 0.1
print(round(pa * pb, 2), round(pa + pb - pab, 2), round(pa - pab, 2), round(1 - (pa + pb - pab), 2))
```

### Sources
- [Lesson: Conditional probability and Bayes](/lessons/conditional-probability-bayes)

## Q28 | msq | Digital logic · hazards | a;c | m=1 neg=0 part=CS
Input $X$ goes straight into one input of an AND gate and also, through a NOT gate, into the other input; the AND output is $Y$. Gates may have propagation delay; wires have none and transitions are instantaneous. Which statements are correct?
- with no delays, $Y$ is always 0
- with no delays, $Y$ is always 1
- with delays, $Y$ can show a brief 1 after $X$ goes from 0 to 1
- with delays, $Y$ can show a brief 0 after $X$ goes from 1 to 0

### Method 1: Shortcut, $Y = X \cdot \overline{X}$ plus a late inverter
1. Ideally $Y = X\overline{X} = 0$ always, so (a) is true and (b) false.
2. When $X$ rises from 0 to 1, the direct input becomes 1 at once, but the NOT output stays 1 (its old value) for one gate delay. For that moment both AND inputs are 1 and $Y$ glitches to 1. So (c) is true. **Answer (a) and (c).**
3. When $X$ falls, the direct input is 0 at once, which forces $Y = 0$ whatever the inverter does; $Y$ was already 0, so there is no brief 0 to see. (d) is false.

### Sources
- [Lesson: Combinational circuits](/lessons/combinational-circuits)
- [Hazard (logic)](https://en.wikipedia.org/wiki/Hazard_(logic))

## Q29 | msq | Computer networks · TCP handshake | a;d | m=1 neg=0 part=CS
Client P opens a TCP connection to server Q. $N_P$ is the sequence number in P's SYN and $N_Q$ is the acknowledgement number in Q's SYN-ACK. Which are true?
- $N_P$ is chosen randomly by P
- $N_P$ is always 0 for a new connection
- $N_Q = N_P$
- $N_Q = N_P + 1$

### Method 1: Shortcut, a SYN uses up one sequence number
1. The initial sequence number is chosen (pseudo)randomly, to avoid confusion with old segments and to make spoofing harder. (a) true, (b) false.
2. The SYN counts as one byte of sequence space, so Q acknowledges the next number it expects: $N_P + 1$. **Answer (a) and (d).**
3. $N_Q = N_P$ would acknowledge nothing; tools may show relative sequence number 0, but the real one is random.

### Sources
- [Lesson: Computer networks](/lessons/computer-networks)
- [RFC 9293: TCP](https://www.rfc-editor.org/rfc/rfc9293)

## Q30 | msq | Computer organisation · operand forwarding | a;b;c | m=1 neg=0 part=CS
In a 5-stage pipeline (IF, ID, EX, MEM, WB), which statements about operand forwarding are true?
- forwarding passes a result from a stage of an earlier instruction to a stage of a later one
- data at the output of the MEM stage can be passed to the input of the EX stage of the next instruction
- forwarding cannot remove every stall
- forwarding needs no extra hardware

### Method 1: Shortcut, forwarding is extra wires and multiplexers
1. (a) is the definition of forwarding (bypassing), and (b) is one of its standard paths (the MEM/WB latch back to the ALU input). Both true.
2. A load followed at once by an instruction that uses the loaded value still needs one stall: the data exists only at the end of MEM, after the next instruction's EX has started. So (c) is true. **Answer (a), (b) and (c).**
3. Forwarding needs extra paths, multiplexers at the ALU inputs and a forwarding unit to control them, so (d) is false.

### Sources
- [Lesson: Pipelining and hazards](/lessons/pipelining-hazards)
- [Operand forwarding](https://en.wikipedia.org/wiki/Operand_forwarding)

## Q31 | msq | Computer networks · NAT | a;c | m=1 neg=0 part=CS
A NAT device sends a packet from the inside network to the outside. Which IP header fields does it change?
- source IP
- destination IP
- header checksum
- total length

### Method 1: Shortcut, swap the private source, then fix the checksum
1. Outgoing, NAT replaces the private source address with its public address. (a) true.
2. Any change to the header changes the header checksum, so it is recomputed. (c) true. **Answer (a) and (c).**
3. The destination is the outside host and stays as it is; the packet's size does not change, so total length stays. (The source port in the TCP or UDP header may also change, but that is not an IP header field.)

### Sources
- [Lesson: IPv4, ARP, DHCP, ICMP and NAT](/lessons/ipv4-arp-dhcp-icmp-nat)
- [RFC 3022: Traditional NAT](https://www.rfc-editor.org/rfc/rfc3022)

## Q32 | num | Discrete mathematics · functions and cardinality | 2 | m=1 neg=0 part=CS
$A$ and $B$ are non-empty finite sets with a bijection from $A$ to $B$ and a bijection from $A \times A$ to $A \cup B$. How many values can $|A|$ take?

### Method 1: Shortcut, $n^2$ must lie between $n$ and $2n$
1. Let $|A| = |B| = n$. Then $|A \times A| = n^2$ must equal $|A \cup B|$, which lies between $n$ (if $A = B$) and $2n$ (if disjoint).
2. $n \le n^2 \le 2n$ gives $n \le 2$. Both work: $n = 1$ with $A = B$, and $n = 2$ with $A$, $B$ disjoint (union of size 4). **Answer: 2.**

### Check it by computer
```python
print([n for n in range(1, 50) if n <= n * n <= 2 * n])  # [1, 2]
```

### Sources
- [Lesson: Sets, relations and lattices](/lessons/sets-relations-lattices)

## Q33 | num | Compiler design · precedence and associativity | 6 | m=1 neg=0 part=CS
Integer operators have unusual rules: $+$ highest precedence, left associative; $-$ next, right associative; $*$ next, right associative; $/$ lowest, right associative. Evaluate $3 + 1 + 5 * 2 / 7 + 2 - 4 - 7 - 6 / 2$.

### Method 1: Shortcut, split at the lowest operator first
1. The lowest operator, $/$, splits the expression into three parts, and right associativity groups them as $P / (Q / R)$ with $P = 3 + 1 + 5 * 2$, $Q = 7 + 2 - 4 - 7 - 6$, $R = 2$.
2. $P$: $+$ binds tighter than $*$, so $P = (3 + 1 + 5) * 2 = 18$.
3. $Q$: first $7 + 2 = 9$; then the minus signs group from the right: $9 - (4 - (7 - 6)) = 9 - 3 = 6$.
4. $Q / R = 6 / 2 = 3$, and $P / 3 = 18 / 3 = 6$. **Answer: 6.**

### Check it by computer
```python
P = (3 + 1 + 5) * 2
Q = (7 + 2) - (4 - (7 - 6))
R = 2
print(P // (Q // R))  # 6
```

### Sources
- [Lesson: Lexing and parsing](/lessons/lexing-and-parsing)
- [Operator associativity](https://en.wikipedia.org/wiki/Operator_associativity)

## Q34 | num | Graph theory · spanning trees | 16 | m=1 neg=0 part=CS
How many spanning trees does the complete graph on 4 labelled vertices A, B, C, D have?

### Method 1: Shortcut, Cayley's formula
1. $K_n$ has $n^{n-2}$ labelled spanning trees, so $4^2 = 16$. **Answer: 16.**

### Method 2: Count by shape
1. A tree on 4 vertices is either a path or a star.
2. Paths: $4!/2 = 12$ (each path read from either end is the same). Stars: 4 (choose the centre). Total 16.

### Check it by computer
```python
from itertools import combinations
V = range(4)
E = list(combinations(V, 2))
def connected(es):
    p = list(V)
    def f(x):
        while p[x] != x: x = p[x]
        return x
    for a, b in es: p[f(a)] = f(b)
    return len({f(v) for v in V}) == 1
print(sum(connected(t) for t in combinations(E, 3)))  # 16
```

### Sources
- [Lesson: Graph theory](/lessons/graph-theory)
- [Cayley's formula](https://en.wikipedia.org/wiki/Cayley%27s_formula)

## Q35 | num | Databases · relational algebra | 2 | m=1 neg=0 part=CS
$R(A, B)$ has rows (10, 20), (20, 30), (30, 40), (30, 50). $S(A, C)$ has rows (10, 90), (30, 45), (40, 80), (50, 95). How many tuples does $\sigma_{B < C}(R \bowtie_{R.A = S.A} S)$ return?

### Method 1: Shortcut, join on A, then test B < C
1. Matching A values: 10 gives (10, 20, 90); 30 gives (30, 40, 45) and (30, 50, 45). R's 20 has no partner.
2. Keep B < C: $20 < 90$ yes, $40 < 45$ yes, $50 < 45$ no. **Answer: 2.**

### Check it by computer
```python
R = [(10, 20), (20, 30), (30, 40), (30, 50)]
S = [(10, 90), (30, 45), (40, 80), (50, 95)]
print(sum(1 for a, b in R for a2, c in S if a == a2 and b < c))  # 2
```

### Sources
- [Lesson: Relational algebra and SQL](/lessons/relational-algebra-and-sql)

## Q36 | mcq | Computer networks · store-and-forward delay | b | m=2 neg=0.66 part=CS
A file of $10^6$ bytes goes from P to R through router Q in chunks of $10^3$ bytes, sent back to back from $t = 0$. Both links P–Q and Q–R run at $10^6$ bits/s with negligible propagation delay; headers, processing and queueing are negligible, and Q can receive and send at the same time. When (in seconds, to 3 decimals) has R received the whole file?
- 8.000
- 8.008
- 15.992
- 16.000

### Method 1: Shortcut, one file time plus one extra chunk time
1. Pushing the whole file through one link takes $8 \times 10^6 / 10^6 = 8$ s; one chunk takes $8000 / 10^6 = 0.008$ s.
2. The links work like a two-stage pipeline: while Q forwards chunk $k$, P is already sending chunk $k + 1$. The last chunk leaves P at 8 s and needs one more chunk time on the second link.
3. Total $= 8 + 0.008 = 8.008$ s. **Answer (b).**
4. 16 s would be true only if Q waited for the whole file before forwarding; 8.000 forgets the second hop of the last chunk.

### Check it by computer
```python
chunks, t_chunk = 1000, 8000 / 1e6
print(round(chunks * t_chunk + (2 - 1) * t_chunk, 3))  # 8.008
```

### Sources
- [Lesson: Switching and delays](/lessons/switching-and-delays)
- [Store and forward](https://en.wikipedia.org/wiki/Store_and_forward)

## Q37 | mcq | Compiler design · syntax-directed definitions | a | m=2 neg=0.66 part=CS
A syntax-directed definition:
- $S \to D\,H\,T\,U$ with $S.val = D.val + H.val + T.val + U.val$
- $D \to$ "M" $D_1$ with $D.val = 5 + D_1.val$; $D \to \varepsilon$ with $D.val = -5$
- $H \to$ "L" $H_1$ with $H.val = 5 \times 10 + H_1.val$; $H \to \varepsilon$ with $H.val = -10$
- $T \to$ "C" $T_1$ with $T.val = 5 \times 100 + T_1.val$; $T \to \varepsilon$ with $T.val = -5$
- $U \to$ "K" with $U.val = 5$

What is $S.val$ for the input MMLK?
- 45
- 50
- 55
- 65

### Method 1: Shortcut, add each part bottom-up
1. $D$ derives MM: $5 + 5 + (-5) = 5$.
2. $H$ derives L: $50 + (-10) = 40$.
3. $T$ derives nothing: $-5$. $U$ derives K: 5.
4. $S.val = 5 + 40 - 5 + 5 = 45$. **Answer (a).**
5. 55 and 65 come from forgetting the negative values of the $\varepsilon$ rules.

### Sources
- [Lesson: Intermediate code generation](/lessons/intermediate-code-generation)
- [Syntax-directed translation](https://en.wikipedia.org/wiki/Syntax-directed_translation)

## Q38 | mcq | Compiler design · FIRST and FOLLOW | a | m=2 neg=0.66 part=CS
A grammar over terminals $\{a, b, c, d, f\}$ has gaps (1), (2), (3): $S \to d\,a\,T \mid$ (1); $T \to a\,S \mid b\,T \mid$ (2); $R \to$ (3) $\mid \varepsilon$. It is known that FIRST(S) = {c, d, f}, FIRST(T) = {a, b, ε}, FIRST(R) = {c, ε}, FOLLOW(S) = FOLLOW(T) = {c, f, \$}, FOLLOW(R) = {f}. Which choice fills the gaps?
- (1) $S \to Rf$, (2) $T \to \varepsilon$, (3) $R \to cTR$
- (1) $S \to fR$, (2) $T \to \varepsilon$, (3) $R \to cTR$
- (1) $S \to fR$, (2) $T \to cT$, (3) $R \to cR$
- (1) $S \to Rf$, (2) $T \to cT$, (3) $R \to cR$

### Method 1: Shortcut, check FIRST sets, then FOLLOW
1. FIRST(T) contains ε, so (2) must be $T \to \varepsilon$: this removes (c) and (d).
2. FIRST(S) must contain c. With $S \to fR$ it would be {d, f} only; with $S \to Rf$ it is FIRST(R) minus ε plus f = {c, f}, plus d. So (1) is $S \to Rf$. **Answer (a).**
3. Check FOLLOW: $S \to Rf$ gives FOLLOW(R) = {f}; $R \to cTR$ puts FIRST(R) = {c} and, since R can vanish, FOLLOW(R) = {f} into FOLLOW(T). With $T \to aS$ and $S \to daT$, FOLLOW(S) and FOLLOW(T) feed each other and both get \$. So both are {c, f, \$}, as given.

### Sources
- [Lesson: Lexing and parsing](/lessons/lexing-and-parsing)
- [LL parser: constructing the table](https://en.wikipedia.org/wiki/LL_parser)

## Q39 | mcq | Compiler design · basic blocks | d | m=2 neg=0.66 part=CS
Three-address code, lines L1 to L15:
L1: t1 = −1; L2: t2 = 0; L3: t3 = 0; L4: t4 = 4 * t3; L5: t5 = 4 * t2; L6: t6 = t5 * M; L7: t7 = t4 + t6; L8: t8 = a[t7]; L9: if t8 <= max goto L11; L10: t1 = t8; L11: t3 = t3 + 1; L12: if t3 < M goto L4; L13: t2 = t2 + 1; L14: if t2 < N goto L3; L15: max = t1.
Give the number of basic blocks and the number of instructions in the largest one.
- 6 and 6
- 6 and 7
- 7 and 7
- 7 and 6

### Method 1: Shortcut, mark the leaders
1. Leaders are: the first line (L1); every jump target (L3, L4, L11); every line right after a jump (L10, L13, L15).
2. Leaders in order: L1, L3, L4, L10, L11, L13, L15, so there are 7 blocks: L1–L2, L3, L4–L9, L10, L11–L12, L13–L14, L15.
3. The largest is L4 to L9: 6 instructions. **Answer (d).**
4. Six blocks comes from missing L3 as a target of L14; seven instructions comes from wrongly joining L3 to L4 or L10 to L9.

### Check it by computer
```python
jumps = {9: 11, 12: 4, 14: 3}           # line -> target
leaders = {1} | set(jumps.values()) | {j + 1 for j in jumps if j < 15}
L = sorted(leaders) + [16]
sizes = [L[i + 1] - L[i] for i in range(len(L) - 1)]
print(len(sizes), max(sizes))  # 7 6
```

### Sources
- [Lesson: Code optimisation and data flow](/lessons/code-optimisation-data-flow)
- [Basic block](https://en.wikipedia.org/wiki/Basic_block)

## Q40 | mcq | Operating systems · interleavings | a | m=2 neg=0.66 part=CS
Shared variables start at $a = b = 1$. Thread T1 runs `a = a + 1; b = b + 1;` and thread T2 runs `b = 2 * b; a = 2 * a;`. Each statement is atomic, but switches can happen between statements. Which option lists all possible final $(a, b)$?
- (4, 4); (3, 3); (4, 3)
- (3, 4); (4, 3); (3, 3)
- (4, 4); (4, 3); (3, 4)
- (2, 2); (2, 3); (3, 4)

### Method 1: Shortcut, each variable depends only on which update came first
1. $a$ ends as $2(1 + 1) = 4$ if T1's update of $a$ comes first, or $2 \cdot 1 + 1 = 3$ if T2's comes first. Likewise $b$ is $2(1 + 1) = 4$ or $2 \cdot 1 + 1 = 3$.
2. $a = 3$ needs T2's $a$-update before T1's. T2 updates $b$ before $a$, and T1 updates $a$ before $b$, so then T2's $b$-update is also before T1's: $b = 3$. So (3, 4) is impossible.
3. The other three, (4, 4), (3, 3) and (4, 3), all occur (T1 then T2; T2 then T1; T1's first line, then all of T2, then T1's second line). **Answer (a).**
4. (b) and (c) contain the impossible (3, 4); (d) contains values like 2 that need an update to be lost, which atomic statements prevent.

### Check it by computer
```python
from itertools import combinations
res = set()
for pos in combinations(range(4), 2):
    a = b = 1; i = j = 0
    for k in range(4):
        if k in pos:
            if i == 0: a += 1
            else: b += 1
            i += 1
        else:
            if j == 0: b *= 2
            else: a *= 2
            j += 1
    res.add((a, b))
print(sorted(res))  # [(3, 3), (4, 3), (4, 4)]
```

### Sources
- [Lesson: Synchronisation](/lessons/synchronisation)

## Q41 | mcq | Data structures · heaps | d | m=2 neg=0.66 part=CS
The array [82, 101, 90, 11, 111, 75, 33, 131, 44, 93] is heapified. Which option gives the first three elements of the resulting array?
- 82, 90, 101
- 82, 11, 93
- 131, 11, 93
- 131, 111, 90

### Method 1: Shortcut, the root must be an extreme value
1. The paper does not say min or max. A min-heap would start with 11, the smallest value, and no option does; so it is a max-heap, which must start with 131. That leaves (c) and (d).
2. In (c) the second element 11 would have to be larger than its children, but nearly every other value is larger than 11. So (c) cannot be a max-heap. **Answer (d).**

### Method 2: Run bottom-up heapify
1. Sift down from index 4 back to 0 (0-indexed). Index 4 (111) is already larger than 93; index 3 (11) swaps with 131; index 2 (90) stays above 75 and 33; index 1 (101) swaps with 131, then 101 moves down above 11 and 44; index 0 (82) swaps with 131, then with 111, then with 93.
2. The array becomes [131, 111, 90, 101, 93, 75, 33, 11, 44, 82]: it starts 131, 111, 90.

### Check it by computer
```python
a = [82, 101, 90, 11, 111, 75, 33, 131, 44, 93]
def sift(i, n):
    while True:
        l, r, m = 2 * i + 1, 2 * i + 2, i
        if l < n and a[l] > a[m]: m = l
        if r < n and a[r] > a[m]: m = r
        if m == i: return
        a[i], a[m] = a[m], a[i]; i = m
for i in range(len(a) // 2 - 1, -1, -1): sift(i, len(a))
print(a[:3])  # [131, 111, 90]
```

### Sources
- [Lesson: Trees, BSTs and heaps](/lessons/trees-bst-heaps)
- [Binary heap: building a heap](https://en.wikipedia.org/wiki/Binary_heap#Building_a_heap)

## Q42 | mcq | Algorithms · recurrences | a | m=2 neg=0.66 part=CS
$T(n) = \sqrt{n}\,T(\sqrt{n}) + n$ for $n > 1$, $T(1) = 1$. Which is correct?
- $T(n) = \Theta(n \log\log n)$
- $T(n) = \Theta(n \log n)$
- $T(n) = \Theta(n^2 \log n)$
- $T(n) = \Theta(n^2 \log\log n)$

### Method 1: Shortcut, divide by n
1. Let $S(n) = T(n)/n$. Dividing the recurrence by $n$ gives $S(n) = S(\sqrt{n}) + 1$.
2. Taking square roots repeatedly reaches a constant after about $\log_2 \log_2 n$ steps, so $S(n) = \Theta(\log\log n)$.
3. $T(n) = n\,S(n) = \Theta(n \log\log n)$. **Answer (a).**
4. $n \log n$ would need $\log n$ levels; here each level takes a square root, which shrinks $n$ much faster. The $n^2$ options overcount the work per level, which is exactly $n$.

### Method 2: Recursion tree
1. At depth $i$ there are $n^{1 - 1/2^i}$ subproblems of size $n^{1/2^i}$, each adding its own size, so every level costs exactly $n$.
2. There are $\Theta(\log\log n)$ levels, so the total is $\Theta(n \log\log n)$.

### Sources
- [Lesson: Counting and recurrences](/lessons/counting-and-recurrences)
- [MIT OCW 6.006](https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/)

## Q43 | mcq | Data structures · heaps | a | m=2 neg=0.66 part=CS
A binary min-heap holds 105 distinct elements. Let $k$ be the array index of the largest element. How many values can $k$ take?
- 53
- 52
- 27
- 1

### Method 1: Shortcut, the maximum is always a leaf, and any leaf can hold it
1. In a min-heap every parent is smaller than its children, so the largest element has no children: it is at a leaf.
2. A heap of $n$ nodes has $\lceil n/2 \rceil$ leaves, here $\lceil 105/2 \rceil = 53$ (indices 53 to 105 with 1-based indexing).
3. Any leaf can hold the maximum (put it there and fill the rest in heap order), so $k$ has 53 possible values. **Answer (a).**
4. 52 is $\lfloor 105/2 \rfloor$, the number of internal nodes, not leaves. Of the 53 leaves, 42 fill the last level (depth 6) and 11 sit at depth 5, so 27 matches no natural count, and 1 would wrongly assume the maximum has a fixed place.

### Check it by computer
```python
n = 105
leaves = [i for i in range(1, n + 1) if 2 * i > n]
print(len(leaves), leaves[0], leaves[-1])  # 53 53 105
```

### Sources
- [Lesson: Trees, BSTs and heaps](/lessons/trees-bst-heaps)

## Q44 | msq | Databases · functional dependencies | b;c;d | m=2 neg=0 part=CS
For attributes $X, Y, Z, W$, which implications are always true?
- $XY \to ZW$ implies $X \to ZW$
- $XY \to ZW$ implies $XY \to Z$
- $XY \to Z$ and $W \to Y$ imply $XW \to Z$
- $X \to Y$ and $Y \to Z$ imply $X \to Z$

### Method 1: Shortcut, Armstrong's rules
1. (b) is decomposition: if $XY$ fixes both $Z$ and $W$, it fixes $Z$. True.
2. (c) is pseudo-transitivity: from $W \to Y$, $XW \to XY$, and then $XY \to Z$. True.
3. (d) is transitivity. True. **Answer (b), (c) and (d).**
4. (a) drops $Y$ from the left side, which is not allowed: in a table where rows with the same $X$ differ in $Y$, $XY \to ZW$ can hold while $X \to ZW$ fails.

### Sources
- [Lesson: Normal forms](/lessons/normal-forms)
- [Armstrong's axioms](https://en.wikipedia.org/wiki/Armstrong%27s_axioms)

## Q45 | msq | Algorithms · DFS and BFS trees | c | m=2 neg=0 part=CS
In a directed graph $G$, a DFS from vertex $v$ produces tree $T$, and $T$ is also a BFS tree from $v$. Which statements hold for every such $G$ and $T$?
- $G$ has no back edges with respect to $T$
- $G$ has no cross edges with respect to $T$
- $G$ has no forward edges with respect to $T$
- the only edges of $G$ are those of $T$

### Method 1: Shortcut, a forward edge is a shortcut BFS would have taken
1. A forward edge $u \to w$ jumps to a descendant $w$ at least two levels below $u$. BFS would then reach $w$ at depth at most depth($u$) + 1, so $T$ could not be the BFS tree. So there are no forward edges: (c) holds. **Answer (c).**
2. Back edges can exist: $v \to x$, $x \to v$ gives the same tree for DFS and BFS, with $x \to v$ a back edge.
3. Cross edges can exist: $v \to x$, $v \to y$, $y \to x$; DFS visits $x$ first, then $y$, and $y \to x$ is a cross edge, while BFS gives the same tree.
4. These examples also show $G$ can have edges outside $T$, so (d) fails.

### Sources
- [Lesson: Graph traversals](/lessons/graph-traversals)
- [Depth-first search: edge classification](https://en.wikipedia.org/wiki/Depth-first_search#Output_of_a_depth-first_search)

## Q46 | msq | Databases · conflict serializability | b;c;d | m=2 neg=0 part=CS
Schedule $S$: $r_1(z), w_1(z), r_2(x), r_3(y), w_3(y), r_2(y), w_2(x), w_2(y)$. Which serial schedules are conflict equivalent to $S$?
- $T_1 T_2 T_3$
- $T_1 T_3 T_2$
- $T_3 T_2 T_1$
- $T_3 T_1 T_2$

### Method 1: Shortcut, draw the precedence graph
1. $T_1$ touches only $z$, which no one else uses, so it has no conflicts and can go anywhere.
2. On $y$: $w_3(y)$ comes before $r_2(y)$, and $r_3(y)$, $w_3(y)$ come before $w_2(y)$. So $T_3 \to T_2$. Nothing points from $T_2$ to $T_3$.
3. Every serial order with $T_3$ before $T_2$ works: $T_1T_3T_2$, $T_3T_2T_1$, $T_3T_1T_2$. **Answer (b), (c) and (d).**
4. $T_1T_2T_3$ puts $T_2$ before $T_3$, against the edge.

### Sources
- [Lesson: Transactions and concurrency](/lessons/transactions-and-concurrency)
- [Precedence graph](https://en.wikipedia.org/wiki/Precedence_graph)

## Q47 | msq | Digital logic · canonical forms | a;b | m=2 neg=0 part=CS
$F(X, Y, Z) = \Sigma(3, 5, 6, 7)$. Which statements are correct?
- $F = \Pi(0, 1, 2, 4)$
- $F = XY + YZ + XZ$
- $F$ does not depend on $Y$
- $F$ does not depend on $X$

### Method 1: Shortcut, minterms 3, 5, 6, 7 are "at least two ones"
1. 3 = 011, 5 = 101, 6 = 110, 7 = 111: exactly the inputs with two or more 1s. That is the majority function $XY + YZ + XZ$. (b) true.
2. The maxterms are the remaining rows 0, 1, 2, 4, so (a) is true. **Answer (a) and (b).**
3. The majority function depends on every input: with $X = 1$, $Z = 0$, changing $Y$ from 0 to 1 changes $F$ from 0 to 1; similarly for $X$. So (c) and (d) are false.

### Check it by computer
```python
from itertools import product
mins = [4 * x + 2 * y + z for x, y, z in product([0, 1], repeat=3) if (x & y) | (y & z) | (x & z)]
print(mins)  # [3, 5, 6, 7]
```

### Sources
- [Lesson: Boolean algebra and K-maps](/lessons/boolean-algebra-k-maps)

## Q48 | msq | Programming in C · loops | b;d | m=2 neg=0 part=CS
```c
int f(int x, int y) {
    for (int i = 0; i < y; i++)
        x = x + x + y;
    return x;
}
```
Which statements are true?
- for $x = 20$, $y = 10$, the result is greater than $2^{20}$
- for $x = 20$, $y = 20$, the result is greater than $2^{20}$
- for $x = 20$, $y = 10$, the result is less than $2^{10}$
- for $x = 10$, $y = 20$, the result is greater than $2^{20}$

### Method 1: Shortcut, solve $x_{k+1} = 2x_k + y$
1. Adding $y$ to both sides: $x_{k+1} + y = 2(x_k + y)$. After $y$ rounds, $x + y$ has doubled $y$ times, so $f(x, y) = 2^y (x + y) - y$.
2. $f(20, 10) = 2^{10} \cdot 30 - 10 = 30710$: more than $2^{10} = 1024$ and less than $2^{20}$. So (a) and (c) are false.
3. $f(20, 20) = 2^{20} \cdot 40 - 20$ and $f(10, 20) = 2^{20} \cdot 30 - 20$: both far above $2^{20}$. **Answer (b) and (d).**
4. (Both still fit in a 32-bit int, about $4.2 \times 10^7$ and $3.1 \times 10^7$, so no overflow spoils the comparison.)

### Check it by computer
```python
def f(x, y):
    for i in range(y):
        x = x + x + y
    return x
print(f(20, 10), f(20, 20) > 2**20, f(20, 10) < 2**10, f(10, 20) > 2**20)  # 30710 True False True
```

### Sources
- [Lesson: C programming and recursion](/lessons/c-programming-and-recursion)
- [Lesson: Counting and recurrences](/lessons/counting-and-recurrences)

## Q49 | msq | Linear algebra · homogeneous systems | a | m=2 neg=0 part=CS
$A$ is an $n \times m$ real matrix with $m > n$. Which statements about $Ax = 0$ are true?
- there are at least $m - n$ linearly independent solutions
- there are $m - n$ linearly independent vectors such that every solution is a combination of them
- there is a non-zero solution with at least $m - n$ zero entries
- there is a solution with at least $n$ non-zero entries

### Method 1: Shortcut, rank–nullity
1. rank$(A) \le n$, so the null space has dimension $m - \text{rank} \ge m - n$. That gives at least $m - n$ independent solutions: (a) true. **Answer (a).**
2. (b) claims the null space has dimension exactly $m - n$ at most; if rank $< n$, it is bigger and $m - n$ vectors cannot span it. Example: $A$ = the $2 \times 3$ zero matrix, null space of dimension 3, but $m - n = 1$.
3. (c) fails for $A = [1\ 1\ 1]$ ($n = 1$, $m = 3$): a non-zero solution of $x_1 + x_2 + x_3 = 0$ cannot have two zero entries.
4. (d) fails for $A$ with rows $(1, 0, 0)$ and $(0, 1, 0)$: every solution is $(0, 0, t)$, with at most one non-zero entry, fewer than $n = 2$.

### Check it by computer
```python
import numpy as np
from scipy.linalg import null_space
print(null_space(np.zeros((2, 3))).shape[1])              # 3 > m - n = 1, so (b) fails
print(null_space(np.array([[1., 0, 0], [0, 1, 0]])).ravel())  # only (0, 0, t), so (d) fails
```

### Sources
- [Lesson: Vector spaces, basis and rank](/lessons/vector-spaces-basis-rank)
- [Rank–nullity theorem](https://en.wikipedia.org/wiki/Rank%E2%80%93nullity_theorem)

## Q50 | msq | Theory of computation · DFA minimisation | b;c | m=2 neg=0 part=CS
A 5-state DFA $M$ over $\{0, 1\}$ has start state 1, which is also the only accepting state. Transitions (on 0, on 1): state 1 → (2, 4); state 2 → (3, 1); state 3 → (1, 2); state 4 → (1, 5); state 5 → (4, 1). Let $n_0(w)$, $n_1(w)$ be the numbers of 0s and 1s in $w$. Which statements are FALSE?
- states 2 and 4 are distinguishable
- states 3 and 4 are distinguishable
- states 2 and 5 are distinguishable
- every $w$ with $n_0(w) = n_1(w)$ is in $L(M)$

### Method 1: Shortcut, each state remembers $n_0 - n_1 \bmod 3$
1. Give state 1 the value 0. A 0 adds 1 and a 1 subtracts 1, mod 3. Following the arrows: state 2 is 1 (1 on a 0), state 3 is 2 (2 on a 0), state 4 is 2 (1 on a 1, since $-1 \equiv 2$), state 5 is 1 (4 on a 1). Every arrow agrees.
2. So $M$ accepts exactly the strings with $n_0 - n_1 \equiv 0 \pmod 3$, and states with the same value behave the same: 2 and 5 are equivalent, 3 and 4 are equivalent.
3. So (b) and (c) are false. **Answer (b) and (c).**
4. (a) is true: from 2 the string "1" is accepted (back to 1) but from 4 it is not (goes to 5). (d) is true: $n_0 = n_1$ gives difference 0, which is accepted.

### Method 2: Table filling
1. Split into {1} and {2, 3, 4, 5}. On 0 and 1, state 2 goes to (3, 1) and state 5 to (4, 1); state 3 goes to (1, 2) and state 4 to (1, 5).
2. 2 and 5 can reach 1 by "1", while 3 and 4 cannot, so the second block splits into {2, 5} and {3, 4}. Further checks split nothing, so the minimal DFA has 3 states: {1}, {2, 5}, {3, 4}.

### Check it by computer
```python
d = {1: (2, 4), 2: (3, 1), 3: (1, 2), 4: (1, 5), 5: (4, 1)}
P = [{1}, {2, 3, 4, 5}]
while True:
    blk = lambda s: next(i for i, b in enumerate(P) if s in b)
    Q = []
    for b in P:
        g = {}
        for s in b:
            g.setdefault((blk(d[s][0]), blk(d[s][1])), set()).add(s)
        Q += g.values()
    if len(Q) == len(P): break
    P = Q
print(P)  # [{1}, {2, 5}, {3, 4}]
```

### Sources
- [Lesson: Finite automata](/lessons/finite-automata)
- [DFA minimization](https://en.wikipedia.org/wiki/DFA_minimization)

## Q51 | msq | Graph theory · colouring | b;c | m=2 neg=0 part=CS
$G$ has $n$ vertices and chromatic number $k$. Which statements are always true?
- $G$ contains a complete subgraph on $k$ vertices
- $G$ has an independent set of size at least $n/k$
- $G$ has at least $k(k - 1)/2$ edges
- $G$ has a vertex of degree at least $k$

### Method 1: Shortcut, look at an optimal colouring
1. A proper $k$-colouring splits the vertices into $k$ independent colour classes; the largest has at least $n/k$ vertices. (b) true.
2. In an optimal colouring, any two colour classes must have an edge between them, or they could be merged into one colour. There are $\binom{k}{2}$ pairs, so at least $k(k-1)/2$ edges. (c) true. **Answer (b) and (c).**
3. (a) fails: the 5-cycle needs 3 colours but has no triangle. (d) fails: the complete graph $K_k$ has chromatic number $k$ but every degree is $k - 1$.

### Sources
- [Lesson: Graph theory](/lessons/graph-theory)
- [Graph coloring](https://en.wikipedia.org/wiki/Graph_coloring)

## Q52 | msq | Discrete mathematics · binary operations | b;d | m=2 neg=0 part=CS
On positive integers, $a \diamond b = a + 2b$ and $a \square b = ab$. Which are true?
- $\diamond$ is associative
- $\square$ is associative
- $\diamond$ distributes over $\square$
- $\square$ distributes over $\diamond$

### Method 1: Shortcut, expand both sides
1. $(a \diamond b) \diamond c = a + 2b + 2c$, but $a \diamond (b \diamond c) = a + 2b + 4c$. Not associative: (a) false.
2. Multiplication is associative: (b) true.
3. $a \square (b \diamond c) = a(b + 2c) = ab + 2ac = (a \square b) \diamond (a \square c)$, and from the right $(b \diamond c) \square a = ab + 2ac$ too. So $\square$ distributes over $\diamond$: (d) true. **Answer (b) and (d).**
4. $a \diamond (b \square c) = a + 2bc$, while $(a \diamond b) \square (a \diamond c) = (a + 2b)(a + 2c)$; with $a = b = c = 1$ these are 3 and 9. (c) false.

### Check it by computer
```python
from itertools import product
D = lambda a, b: a + 2 * b
M = lambda a, b: a * b
R = range(1, 6)
print(all(D(D(a, b), c) == D(a, D(b, c)) for a, b, c in product(R, R, R)),
      all(M(a, D(b, c)) == D(M(a, b), M(a, c)) and M(D(b, c), a) == D(M(b, a), M(c, a)) for a, b, c in product(R, R, R)),
      all(D(a, M(b, c)) == M(D(a, b), D(a, c)) for a, b, c in product(R, R, R)))  # False True False
```

### Sources
- [Lesson: Groups and Lagrange's theorem](/lessons/groups-lagrange)
- [Distributive property](https://en.wikipedia.org/wiki/Distributive_property)

## Q53 | msq | Computer organisation · write policies | b;c | m=2 neg=0 part=CS
Two set-associative caches with LRU replacement: WBC uses write-back, WTC uses write-through. Which are true?
- a read miss in WBC never evicts a dirty block
- a read miss in WTC never causes a block to be written back to memory
- a write hit in WBC can change a block's dirty bit
- a write miss in WTC always writes the victim block to memory before loading the missed one

### Method 1: Shortcut, only write-back caches hold dirty data
1. In write-through, memory is updated on every write, so no block in WTC is ever newer than memory and nothing is written back on eviction: (b) true, and (d) false.
2. In write-back, a write hit updates only the cache and sets the dirty bit (from 0 to 1 if it was clean): (c) true. **Answer (b) and (c).**
3. A read miss in WBC must evict an LRU block, which may well be dirty and need writing back, so (a) is false.

### Sources
- [Lesson: Cache memory](/lessons/cache-memory)
- [Cache (computing): writing policies](https://en.wikipedia.org/wiki/Cache_(computing)#Writing_policies)

## Q54 | num | Operating systems · disk geometry | 4096 | m=2 neg=0 part=CS
A 512 GB disk has 32 recording surfaces, 4096 sectors per track and 1024 bytes per sector. How many cylinders does it have?

### Method 1: Shortcut, capacity divided by one cylinder's bytes
1. One cylinder holds one track on each surface: $32 \times 4096 \times 1024 = 2^5 \cdot 2^{12} \cdot 2^{10} = 2^{27}$ bytes.
2. $512 \text{ GB} = 2^{39}$ bytes, so cylinders $= 2^{39} / 2^{27} = 2^{12} = 4096$. **Answer: 4096.**

### Check it by computer
```python
print(512 * 2**30 // (32 * 4096 * 1024))  # 4096
```

### Sources
- [Lesson: CPU and disk scheduling](/lessons/cpu-and-disk-scheduling)
- [Cylinder-head-sector](https://en.wikipedia.org/wiki/Cylinder-head-sector)

## Q55 | num | Computer organisation · parallel speed-up | 3 | m=2 neg=0 part=CS
A program takes 100 ns on one core at 2 GHz. 90% of that time can be split evenly over cores; each extra core adds 10 ns of overhead. How many cores give the shortest run time?

### Method 1: Shortcut, minimise $10 + 90/p + 10(p - 1)$
1. With $p$ cores: serial part 10 ns, parallel part $90/p$ ns, overhead $10(p - 1)$ ns.
2. $p = 2$: 65; $p = 3$: $10 + 30 + 20 = 60$; $p = 4$: 62.5. The minimum is at $p = 3$. **Answer: 3.**
3. Calculus agrees: $90/p + 10p$ is smallest at $p = \sqrt{9} = 3$.

### Check it by computer
```python
t = {p: 10 + 90 / p + 10 * (p - 1) for p in range(1, 9)}
print(min(t, key=t.get), t[3])  # 3 60.0
```

### Sources
- [Lesson: Pipelining and hazards](/lessons/pipelining-hazards)
- [Amdahl's law](https://en.wikipedia.org/wiki/Amdahl%27s_law)

## Q56 | num | Computer organisation · CPI with cache misses | 3.00 | m=2 neg=0 part=CS
25% of instructions are loads or stores. The ideal CPI (no memory stalls) is 2. The instruction cache misses 2% of the time and the data cache 8%, with a 100-cycle miss penalty. What speed-up would a perfect cache (no misses) give? (Two decimal places.)

### Method 1: Shortcut, add stall cycles per instruction
1. Every instruction is fetched: $0.02 \times 100 = 2$ stall cycles per instruction.
2. Only loads and stores touch data: $0.25 \times 0.08 \times 100 = 2$ more.
3. Real CPI $= 2 + 2 + 2 = 6$; perfect-cache CPI $= 2$. Speed-up $= 6/2 = 3.00$. **Answer: 3.00.**
4. A common slip is to apply the data miss rate to every instruction, giving CPI 12 and speed-up 6.

### Check it by computer
```python
print(round((2 + 0.02 * 100 + 0.25 * 0.08 * 100) / 2, 2))  # 3.0
```

### Sources
- [Lesson: Cache memory](/lessons/cache-memory)

## Q57 | num | Operating systems · fork | 14 | m=2 neg=0 part=CS
```c
int x = 3;
while (x > 0) {
    fork();
    printf("hello");
    wait(NULL);
    x--;
}
```
All system calls succeed. How many times is `printf` executed in total?

### Method 1: Shortcut, the number of processes doubles each round
1. Every process alive at the start of a round forks, so the round has twice as many processes, and each of them prints once.
2. Round 1: 2 processes print. Round 2: each of those forks, 4 print. Round 3: 8 print.
3. Total $= 2 + 4 + 8 = 14$. **Answer: 14.**
4. `wait` only orders the output (parents wait for children); it does not stop children from continuing the loop, since each child has its own copy of `x`.

### Check it by computer
```python
def run(x):
    prints = 0
    while x > 0:
        # fork: this process and its new child both continue from here
        child = run_after_fork(x)
        prints += 1 + child  # this process prints once; add the child's total
        x -= 1
    return prints
def run_after_fork(x):
    # the child prints, then continues the loop with its own copy of x
    return 1 + run(x - 1)
print(run(3))  # 14
```

### Sources
- [Lesson: Processes and threads](/lessons/processes-and-threads)
- [fork (system call)](https://en.wikipedia.org/wiki/Fork_(system_call))

## Q58 | num | Computer networks · longest prefix match | 40 | m=2 neg=0 part=CS
A router's table: 10.1.1.0/24 → R1, 10.1.1.128/25 → R2, 10.1.1.64/26 → R3, 10.1.1.192/26 → R4. It forwards 20 packets to each of 10.1.1.16, 10.1.1.72, 10.1.1.132, 10.1.1.191 and 10.1.1.205. How many packets go via R2?

### Method 1: Shortcut, look at the last byte
1. The /25 covers last bytes 128 to 255, the /26 entries cover 64 to 127 (R3) and 192 to 255 (R4); the /24 covers everything.
2. 16 → only /24 → R1. 72 → /26 R3. 132 → /25 R2. 191 → /25 (it is below 192, so not R4) → R2. 205 → both /25 and /26 match, longest is /26 → R4.
3. R2 gets two hosts, $2 \times 20 = 40$ packets. **Answer: 40.**
4. The trap is 191: it looks close to the R4 range, but R4 starts at 192.

### Check it by computer
```python
import ipaddress as ip
tbl = [('10.1.1.0/24', 'R1'), ('10.1.1.128/25', 'R2'), ('10.1.1.64/26', 'R3'), ('10.1.1.192/26', 'R4')]
hops = []
for h in ['10.1.1.16', '10.1.1.72', '10.1.1.132', '10.1.1.191', '10.1.1.205']:
    m = [(ip.ip_network(n).prefixlen, r) for n, r in tbl if ip.ip_address(h) in ip.ip_network(n)]
    hops.append(max(m)[1])
print(hops, 20 * hops.count('R2'))  # ['R1', 'R3', 'R2', 'R2', 'R4'] 40
```

### Sources
- [Lesson: IP subnetting](/lessons/ip-subnetting)
- [Longest prefix match](https://en.wikipedia.org/wiki/Longest_prefix_match)

## Q59 | num | Theory of computation · Chomsky normal form | 179 | m=2 neg=0 part=CS
A grammar in Chomsky normal form over $\{a, b, c\}$ has 10 variables. How many rule applications are in a derivation of $w = a^{30} b^{30} c^{30}$ from the start symbol?

### Method 1: Shortcut, $2n - 1$ steps for a string of length $n$
1. In CNF every rule is $A \to BC$ (adds one symbol) or $A \to a$ (turns a variable into a terminal).
2. Growing from 1 symbol to $n$ needs $n - 1$ rules of the first kind; turning $n$ variables into terminals needs $n$ of the second.
3. $|w| = 90$, so $2 \times 90 - 1 = 179$. **Answer: 179.**
4. The number of variables (10) does not matter.

### Sources
- [Lesson: Context-free grammars and PDA](/lessons/context-free-grammars-pda)
- [Chomsky normal form](https://en.wikipedia.org/wiki/Chomsky_normal_form)

## Q60 | num | Algorithms · DFS forests | 60 | m=2 neg=0 part=CS
A DFS of an undirected graph with 100 vertices produces a forest with 40 edges. How many connected components does the graph have?

### Method 1: Shortcut, a forest has vertices minus trees edges
1. DFS builds one spanning tree per component; a forest with $c$ trees on $V$ vertices has $V - c$ edges.
2. $100 - c = 40$, so $c = 60$. **Answer: 60.**

### Sources
- [Lesson: Graph traversals](/lessons/graph-traversals)

## Q61 | num | Theory of computation · regular expressions | 44 | m=2 neg=0 part=CS
Over $\{0, 1\}$, $r = 0^* + 1^*$ and $s = 01^* + 10^*$. How many strings of length at most 5 are in neither $r$ nor $s$?

### Method 1: Shortcut, count what each length loses
1. Strings of length $L$: $2^L$. $r$ takes the all-0 and all-1 strings (for $L \ge 1$: 2; for $L = 0$: just the empty string).
2. $s$ takes $01^{L-1}$ and $10^{L-1}$ (2 strings for $L \ge 1$). For $L = 1$ these are 0 and 1, already in $r$; for $L \ge 2$ they are new.
3. Neither: $L = 0$: 0; $L = 1$: 0; $L = 2$: $4 - 4 = 0$; $L = 3$: $8 - 4 = 4$; $L = 4$: $16 - 4 = 12$; $L = 5$: $32 - 4 = 28$.
4. Total $4 + 12 + 28 = 44$. **Answer: 44.**

### Check it by computer
```python
import re
from itertools import product
r, s = re.compile('0*|1*'), re.compile('01*|10*')
print(sum(1 for L in range(6) for t in product('01', repeat=L)
          if not r.fullmatch(''.join(t)) and not s.fullmatch(''.join(t))))  # 44
```

### Sources
- [Lesson: Finite automata](/lessons/finite-automata)

## Q62 | num | Operating systems · paging | 6596 | m=2 neg=0 part=CS
Pages are 2 KB; addresses start at 0. Pages 0, 1, 2, 3 are in frames 1, 3, 2, 0. What is the physical address (decimal) of virtual address 2500?

### Method 1: Shortcut, page number and offset
1. $2500 = 1 \times 2048 + 452$: page 1, offset 452.
2. Page 1 is in frame 3, which starts at $3 \times 2048 = 6144$.
3. Physical address $= 6144 + 452 = 6596$. **Answer: 6596.**

### Check it by computer
```python
frame = {0: 1, 1: 3, 2: 2, 3: 0}
p, off = divmod(2500, 2048)
print(frame[p] * 2048 + off)  # 6596
```

### Sources
- [Lesson: Processes and threads](/lessons/processes-and-threads)
- [Paging](https://en.wikipedia.org/wiki/Memory_paging)

## Q63 | num | Probability · conditional probability | 0.370..0.380 | m=2 neg=0 part=CS
A bag holds 10 red and 15 blue balls; two are drawn without replacement. Given that the first is red, what is the probability that both are red (3 decimals)?

### Method 1: Shortcut, the condition just removes one red ball
1. After a red ball is drawn, 9 red remain among 24 balls.
2. $P = 9/24 = 0.375$. **Answer: 0.375** (the key accepts 0.370 to 0.380).
3. $\frac{10}{25} \cdot \frac{9}{24} = 0.15$ is the unconditional chance of two reds; the question already gives the first draw.

### Check it by computer
```python
from fractions import Fraction
both = Fraction(10, 25) * Fraction(9, 24)
first = Fraction(10, 25)
print(both / first, float(both / first))  # 3/8 0.375
```

### Sources
- [Lesson: Conditional probability and Bayes](/lessons/conditional-probability-bayes)

## Q64 | num | Digital logic · multiplexers | 4 | m=2 neg=0 part=CS
Three 2-to-1 multiplexers: M1 has inputs X1 (on 0) and X2 (on 1) with select A, output Q1; M2 has X3 (on 0) and X4 (on 1) with select B, output Q2; M3 takes Q1 (on 0) and Q2 (on 1) with select C, output Y. With X1 = 1, X2 = 1, X3 = 0, X4 = 0, how many combinations of A, B, C give Y = 1?

### Method 1: Shortcut, A and B do not matter
1. M1 chooses between 1 and 1, so Q1 = 1 for either A. M2 chooses between 0 and 0, so Q2 = 0 for either B.
2. Y = Q1 = 1 exactly when C = 0; A and B are free.
3. That is $2 \times 2 = 4$ combinations. **Answer: 4.**

### Check it by computer
```python
from itertools import product
X1, X2, X3, X4 = 1, 1, 0, 0
print(sum((X4 if B else X3) if C else (X2 if A else X1) for A, B, C in product([0, 1], repeat=3)))  # 4
```

### Sources
- [Lesson: Combinational circuits](/lessons/combinational-circuits)
- [Multiplexer](https://en.wikipedia.org/wiki/Multiplexer)

## Q65 | num | Computer networks · IP fragmentation | 6 | m=2 neg=0 part=CS
A 1420-byte IP datagram (20-byte header) crosses two links through one router: the first link has MTU 542 bytes, the second 360 bytes. How many fragments reach the receiver?

### Method 1: Shortcut, data per fragment is a multiple of 8
1. Data to carry: $1420 - 20 = 1400$ bytes.
2. First link: room for $542 - 20 = 522$, rounded down to a multiple of 8: 520. Fragments carry 520, 520, 360.
3. Second link: room for $360 - 20 = 340$, rounded down to 336. The 520-byte pieces split into 336 + 184; the 360-byte piece splits into 336 + 24.
4. Fragments are not reassembled at the router, so the receiver gets $2 + 2 + 2 = 6$. **Answer: 6.**
5. Fragmenting the original 1400 bytes directly for MTU 360 would give 5; that ignores the first link.

### Check it by computer
```python
def frag(data, mtu):
    room = (mtu - 20) // 8 * 8
    out = []
    while data > 0:
        out.append(min(room, data)); data -= out[-1]
    return out
first = frag(1400, 542)
print(first, sum(len(frag(d, 360)) for d in first))  # [520, 520, 360] 6
```

### Sources
- [Lesson: IPv4, ARP, DHCP, ICMP and NAT](/lessons/ipv4-arp-dhcp-icmp-nat)
- [IP fragmentation](https://en.wikipedia.org/wiki/IP_fragmentation)
