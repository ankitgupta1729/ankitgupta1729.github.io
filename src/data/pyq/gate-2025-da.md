---
id: gate-2025-da
exam: gate
year: 2025
subject: Data Science and Artificial Intelligence
title: GATE 2025, Data Science and Artificial Intelligence (DA)
paper: https://gate2025.iitr.ac.in/doc/2025/2025_QP/DA.pdf
source: official
status: verified
key: Every answer was checked against the final answer key published by IIT Roorkee (https://gate2025.iitr.ac.in/doc/2025/2025_Key/DA_Keys.pdf, listed on https://gate2025.iitr.ac.in/question-papers.html); all 65 questions agree with it, and numerical answers carry the key's accepted range.
marking: 65 questions for 100 marks in 3 hours. General Aptitude (Q1 to Q10) carries 15 marks and the DA subject part (Q11 to Q65) 85 marks. A wrong MCQ loses 1/3 of a mark (1-mark questions) or 2/3 (2-mark questions, shown here as 0.66); MSQ and numerical-answer questions have no negative marks and no partial credit.
notes: Questions are restated in our own words; open the official paper for the exact wording and the figures. Options are listed in the paper's order, so (a) here is the paper's (A). The figures of Q3, Q4, Q8, Q42, Q43 and Q44 are described from public solutions that agree with the official key; the indentation of the Python code in Q47 and Q63 is restored from the paper's text, and both give the key's answer.
---

## Q1 | mcq | General aptitude · analogy | a | m=1 neg=0.33 part=GA
Complete the analogy. Courage is to bravery as yearning is to which word?
- Longing
- Yelling
- Yawning
- Glaring

### Method 1: Shortcut, name the relation first
1. Courage and bravery mean the same thing, so the pair is a pair of synonyms.
2. Yearning is a strong wish for something; its synonym is longing. **Answer (a).**
3. Yelling and yawning only look like "yearning" (same first letters), and glaring means staring angrily. None of them means a strong wish.

### Sources
- [Lesson: Verbal ability and grammar](/lessons/verbal-ability-grammar)
- [Cambridge Dictionary: yearning](https://dictionary.cambridge.org/dictionary/english/yearning)

## Q2 | mcq | General aptitude · tenses | b | m=1 neg=0.33 part=GA
Fill the blank: "We ___ tennis in the lawn when it suddenly started to rain."
- have been playing
- had been playing
- would have been playing
- could be playing

### Method 1: Shortcut, an action in progress before a past event
1. "It suddenly started to rain" is a finished past event, told in the simple past.
2. The tennis was already going on when the rain came. An action in progress up to a past moment takes the past perfect continuous: "had been playing". **Answer (b).**
3. "Have been playing" is tied to the present, "would have been playing" is a guess about something unreal, and "could be playing" talks about a possibility. None of them fits a real past story.

### Sources
- [Lesson: Verbal ability and grammar](/lessons/verbal-ability-grammar)
- [British Council: past perfect continuous](https://learnenglish.britishcouncil.org/grammar/b1-b2-grammar/past-perfect)

## Q3 | mcq | General aptitude · counting in a grid | c | m=1 neg=0.33 part=GA hint="Grid values taken from a public solution that agrees with the official key."
A $4 \times 4$ digital image has these pixel intensities $U$, row by row: (0, 1, 0, 2), (4, 7, 3, 3), (5, 5, 4, 4), (6, 7, 3, 2). How many pixels have $U \le 4$?
- 3
- 8
- 11
- 9

### Method 1: Shortcut, count the big values and subtract
1. It is quicker to count the pixels with $U > 4$: the 7 in row 2, the two 5s in row 3, and the 6 and 7 in row 4. That is 5 pixels.
2. So $16 - 5 = 11$ pixels have $U \le 4$. **Answer (c).**
3. The trap is reading "$\le 4$" as "$< 4$": that would drop the three 4s and give 8, which is option (b).

### Check it by computer
```python
U = [[0, 1, 0, 2], [4, 7, 3, 3], [5, 5, 4, 4], [6, 7, 3, 2]]
print(sum(v <= 4 for row in U for v in row))  # 11
```

### Sources
- [Lesson: Data interpretation](/lessons/data-interpretation)
- [GATE 2025 DA official paper (see the figure)](https://gate2025.iitr.ac.in/doc/2025/2025_QP/DA.pdf)

## Q4 | mcq | General aptitude · overlapping shapes | a | m=1 neg=0.33 part=GA hint="Figure described from a public solution; open the official paper for the picture."
A rectangle, a triangle and an ellipse overlap and carry the numbers 1, 2 and 3. Each region of the picture is worth the sum of the numbers of the shapes covering it. Region P lies inside all three shapes, region Q inside the triangle and the ellipse only, and region R inside the rectangle and the triangle only. What are P, Q and R?
- P = 6, Q = 5, R = 3
- P = 5, Q = 6, R = 3
- P = 3, Q = 6, R = 6
- P = 5, Q = 3, R = 6

### Method 1: Shortcut, add the labels of the covering shapes
1. P is covered by all three: $1 + 2 + 3 = 6$.
2. Q is covered by the triangle and the ellipse: $2 + 3 = 5$.
3. R is covered by the rectangle and the triangle: $1 + 2 = 3$. **Answer (a).**
4. Only (a) has P = 6; any region inside all three shapes must have the largest possible total, so (b), (c) and (d) fail at once.

### Sources
- [Lesson: Venn diagrams](/lessons/venn-diagrams)
- [GATE 2025 DA official paper (see the figure)](https://gate2025.iitr.ac.in/doc/2025/2025_QP/DA.pdf)

## Q5 | mcq | General aptitude · percentage change | c | m=1 neg=0.33 part=GA
A rectangle has length $L$ and width $W$ with $L > W$. The width grows by 10% and the length stays the same. Which statement is true for every such $L$ and $W$?
- The perimeter grows by 10%.
- The diagonal grows by 10%.
- The area grows by 10%.
- The rectangle becomes a square.

### Method 1: Shortcut, which quantity is proportional to $W$ alone?
1. The area $LW$ is a product, so multiplying $W$ by 1.1 multiplies the area by exactly 1.1: a 10% rise. **Answer (c).**
2. The perimeter $2L + 2W$ grows by $0.2W$, which is a 10% rise only if $L = 0$.
3. The diagonal $\sqrt{L^2 + W^2}$ grows by less than 10% because $L$ did not change.
4. A square needs $1.1W = L$, true only for one special shape, not for all.

### Method 2: Try numbers
1. $L = 10$, $W = 5$: perimeter 30 becomes 31 (3.3%), diagonal 11.18 becomes 11.41 (2.1%), area 50 becomes 55 (10%), and $5.5 \ne 10$, so no square. Only (c) survives.

### Sources
- [Lesson: Geometry and mensuration](/lessons/geometry-and-mensuration)
- [Lesson: Ratios, mixtures and averages](/lessons/ratios-mixtures-averages)

## Q6 | mcq | General aptitude · phrasal verbs | b | m=2 neg=0.66 part=GA
Match Shanthala's remarks with Kanishk's replies.
Remarks: (P) "This house is in a mess." (Q) "I am unhappy with my marks." (R) "I do not want to talk about politics." (S) "I do not know what this word means."
Replies: (1) "Alright, I won't bring it up during our conversations." (2) "Well, you can easily look it up." (3) "No problem, let me clear it up for you." (4) "Don't worry, I will take it up with your teacher."
- P-2, Q-3, R-1, S-4
- P-3, Q-4, R-1, S-2
- P-4, Q-1, R-2, S-3
- P-1, Q-2, R-4, S-3

### Method 1: Shortcut, read each phrasal verb
1. A mess is cleared up: P-3.
2. A complaint about marks is taken up with the teacher: Q-4.
3. A topic you dislike is one the other person promises not to bring up: R-1.
4. An unknown word is looked up in a dictionary: S-2. **Answer (b).**
5. Each other option pairs at least one remark with a reply that makes no sense, such as "look it up" for a messy house.

### Sources
- [Lesson: Verbal ability and grammar](/lessons/verbal-ability-grammar)
- [Cambridge Grammar: phrasal verbs](https://dictionary.cambridge.org/grammar/british-grammar/phrasal-verbs)

## Q7 | mcq | General aptitude · functions | b | m=2 neg=0.66 part=GA
A person's weight is a function of age that rises strictly up to age 50 and then falls strictly. Two brothers follow the same function, with ages $a_1 < a_2$. On a day when they weigh the same, which must be true?
- $a_1 < a_2 < 50$
- $a_1 < 50 < a_2$
- $50 < a_1 < a_2$
- $a_1 = 50$ or $a_2 = 50$

### Method 1: Shortcut, equal values of a hill-shaped function lie on opposite sides
1. On the rising part (before 50) the function is one-to-one, so two different ages there give different weights. The same holds on the falling part (after 50).
2. So equal weights need one brother on each side of the peak: $a_1 < 50 < a_2$. **Answer (b).**
3. (d) fails because if one brother were exactly 50 he would be at the unique maximum and the other could not match him.

### Sources
- [Lesson: Equations, inequalities and functions](/lessons/equations-inequalities-functions)
- [Monotonic function](https://en.wikipedia.org/wiki/Monotonic_function)

## Q8 | mcq | General aptitude · polygon area | a | m=2 neg=0.66 part=GA hint="Figure described from a public solution; open the official paper for the picture."
A regular dodecagon (12 equal sides, side $d$) sits inside a circle of radius $r$. Joining the centre to the 12 vertices cuts it into 12 numbered triangles. Using each triangle exactly once, squares of side $r$ are made. How many squares, and how many triangles in each?
- 3; 4
- 4; 3
- 3; 3
- 3; 2

### Method 1: Shortcut, compare areas
1. Each triangle has two sides $r$ with a $30^\circ$ angle between them, so its area is $\frac{1}{2} r^2 \sin 30^\circ = \frac{r^2}{4}$.
2. All 12 triangles together have area $3r^2$, and each square has area $r^2$. So there are 3 squares.
3. Each square uses $r^2 \div \frac{r^2}{4} = 4$ triangles. **Answer (a).**
4. (b) would need area $4r^2$; (c) and (d) would leave triangles unused.

### Check it by computer
```python
from math import sin, radians
tri = 0.5 * sin(radians(30))  # area of one triangle with r = 1
print(12 * tri, 1 / tri)       # 3.0 squares' worth, 4 triangles per square
```

### Sources
- [Lesson: Geometry and mensuration](/lessons/geometry-and-mensuration)
- [Wolfram MathWorld: regular dodecagon](https://mathworld.wolfram.com/RegularDodecagon.html)

## Q9 | mcq | General aptitude · exponents | c | m=2 neg=0.66 part=GA
A real number $x$ satisfies $3^{x^2} = 27 \times 9^{x}$. What is $\dfrac{2^{x^2}}{(2^x)^2}$?
- $2^{-1}$
- $2^{0}$
- $2^{3}$
- $2^{15}$

### Method 1: Shortcut, find $x^2 - 2x$, not $x$
1. Write everything as powers of 3: $3^{x^2} = 3^{3} \cdot 3^{2x}$, so $x^2 = 3 + 2x$, that is $x^2 - 2x = 3$.
2. The expression is $2^{x^2} / 2^{2x} = 2^{x^2 - 2x} = 2^{3}$. **Answer (c).**
3. There is no need to solve for $x$: both roots ($x = 3$ and $x = -1$) give the same value.

### Method 2: Solve for $x$
1. $x^2 - 2x - 3 = (x - 3)(x + 1) = 0$, so $x = 3$ or $x = -1$.
2. $x = 3$: $2^{9}/2^{6} = 2^3$. $x = -1$: $2^{1}/2^{-2} = 2^3$. Same answer.

### Sources
- [Lesson: Equations, inequalities and functions](/lessons/equations-inequalities-functions)
- [Exponentiation rules](https://en.wikipedia.org/wiki/Exponentiation)

## Q10 | mcq | General aptitude · weighted average | a | m=2 neg=0.66 part=GA
A bar chart shows Dr. Gita's last 100 shifts by number of patients seen per shift, $X$: 20 shifts with $X = 5$, 40 with $X = 6$, 30 with $X = 7$ and 10 with $X = 8$. She earns Rs $1000(X - 0.2)$ in a shift. What were her average earnings per shift, in rupees?
- 6,100
- 6,300
- 6,000
- 6,500

### Method 1: Shortcut, average $X$ first
1. Earnings are a linear function of $X$, so the average earning is $1000(\bar{X} - 0.2)$.
2. $\bar{X} = \frac{20 \cdot 5 + 40 \cdot 6 + 30 \cdot 7 + 10 \cdot 8}{100} = \frac{630}{100} = 6.3$.
3. Average earning $= 1000 \times 6.1 = 6100$. **Answer (a).**
4. 6,300 forgets to subtract the 0.2; 6,000 and 6,500 come from misreading the bars.

### Check it by computer
```python
shifts = {5: 20, 6: 40, 7: 30, 8: 10}
print(sum(n * 1000 * (x - 0.2) for x, n in shifts.items()) / sum(shifts.values()))  # 6100.0
```

### Sources
- [Lesson: Data interpretation](/lessons/data-interpretation)
- [Lesson: Ratios, mixtures and averages](/lessons/ratios-mixtures-averages)

## Q11 | mcq | Probability · law of total expectation | c | m=1 neg=0.33 part=DA
For random variables $X$ and $Y$, which expression equals $E[E[X \mid Y]]$?
- $E[X \mid Y]$
- $\dfrac{E[X]}{E[Y]}$
- $E[X]$
- $E[Y]$

### Method 1: Shortcut, averaging the conditional averages
1. $E[X \mid Y]$ is the average of $X$ inside each slice $Y = y$; it is a random variable that depends on $Y$.
2. Averaging these slice averages over the distribution of $Y$ gives back the overall average: $E[E[X \mid Y]] = E[X]$ (the tower rule). **Answer (c).**
3. (a) is still random (a function of $Y$). (b) and (d) fail on a simple case: if $X = 2$ and $Y = 4$ always, then $E[E[X \mid Y]] = 2$, but $E[X]/E[Y] = 0.5$ and $E[Y] = 4$.

### Sources
- [Lesson: Random variables and distributions](/lessons/random-variables-and-distributions)
- [Law of total expectation](https://en.wikipedia.org/wiki/Law_of_total_expectation)

## Q12 | mcq | Linear algebra · cost of elimination | b | m=1 neg=0.33 part=DA
Gaussian elimination is used to solve a system whose $n \times n$ coefficient matrix is already upper triangular. What is the order of the number of additions and multiplications needed?
- $O(n)$
- $O(n^2)$
- $O(n^3)$
- $O(n^4)$

### Method 1: Shortcut, only back substitution is left
1. The forward phase (making zeros below the diagonal) has nothing to do: the matrix is already upper triangular.
2. Back substitution solves for $x_n$, then $x_{n-1}$, and so on. Row $i$ needs about $n - i$ multiplications and as many additions, so the total is about $\frac{n(n-1)}{2}$ of each: $O(n^2)$. **Answer (b).**
3. $O(n^3)$ is the cost for a full (dense) matrix, where the forward phase dominates; $O(n)$ would only be enough for a diagonal or bidiagonal matrix.

### Check it by computer
```python
n = 100
mults = sum(n - i for i in range(1, n + 1))  # multiplications in back substitution
print(mults, n * n / 2)  # 4950 vs 5000: grows like n^2
```

### Sources
- [Lesson: LU decomposition](/lessons/lu-decomposition)
- [Gaussian elimination: computational efficiency](https://en.wikipedia.org/wiki/Gaussian_elimination#Computational_efficiency)

## Q13 | mcq | Linear algebra · null space | c | m=1 neg=0.33 part=DA
$A$ is an $n \times n$ real matrix whose every row sums to 1. Let $B = A^3 - 2A^2 + A$. How many solutions does $Bx = 0$ have?
- No solution
- Exactly two solutions
- Infinitely many solutions
- A unique solution

### Method 1: Shortcut, the all-ones vector
1. Row sums equal to 1 means $A\mathbf{1} = \mathbf{1}$, where $\mathbf{1}$ is the vector of all ones.
2. $B = A(A - I)^2$, and $(A - I)\mathbf{1} = 0$, so $B\mathbf{1} = 0$.
3. A homogeneous system with a non-zero solution has every multiple $c\mathbf{1}$ as a solution too: infinitely many. **Answer (c).**
4. A homogeneous system always has $x = 0$, so (a) is impossible, and solution sets of linear systems are never exactly two points.

### Sources
- [Lesson: Eigenvalues and eigenvectors](/lessons/eigenvalues-eigenvectors)
- [Lesson: Systems of equations and determinants](/lessons/systems-of-equations-and-determinants)

## Q14 | mcq | Calculus · higher derivatives | a | m=1 neg=0.33 part=DA
Let $f(x) = \dfrac{e^x - e^{-x}}{2}$. What is the tenth derivative $f^{(10)}(0)$?
- 0
- 1
- $\dfrac{1}{10!}$
- $\dfrac{2}{10!}$

### Method 1: Shortcut, derivatives of sinh cycle with period 2
1. $f = \sinh x$, $f' = \cosh x$, $f'' = \sinh x$, and so on. Every even derivative is $\sinh x$ again.
2. So $f^{(10)}(0) = \sinh 0 = 0$. **Answer (a).**
3. Another view: $\sinh$ is an odd function, so its Taylor series has only odd powers and every even derivative at 0 vanishes. Options (c) and (d) confuse the derivative with a Taylor coefficient.

### Sources
- [Lesson: Mean value theorem and Taylor series](/lessons/mean-value-theorem-and-taylor)
- [Hyperbolic functions](https://en.wikipedia.org/wiki/Hyperbolic_functions)

## Q15 | mcq | Logic · equivalence | a | m=1 neg=0.33 part=DA
For propositions $p$ and $q$: $S_1: p \to q$, $S_2: \neg p \wedge q$, $S_3: \neg p \vee q$, $S_4: \neg p \vee \neg q$. Which equivalence holds?
- $S_1 \equiv S_3$
- $S_2 \equiv S_3$
- $S_2 \equiv S_4$
- $S_1 \equiv S_4$

### Method 1: Shortcut, the definition of implication
1. $p \to q$ is false only when $p$ is true and $q$ false, which is exactly when $\neg p \vee q$ is false. So $S_1 \equiv S_3$. **Answer (a).**
2. (b) fails at $p = q = F$: $S_2$ is false but $S_3$ is true. (c) fails at the same row ($S_4$ true). (d) fails at $p = q = T$: $S_1$ is true, $S_4$ false.

### Check it by computer
```python
from itertools import product
S1 = lambda p, q: (not p) or q
S3 = lambda p, q: (not p) or q
print(all(S1(p, q) == S3(p, q) for p, q in product([0, 1], repeat=2)))  # True
```

### Sources
- [Lesson: Propositional and first-order logic](/lessons/propositional-and-first-order-logic)
- [Stanford Encyclopedia: Classical logic](https://plato.stanford.edu/entries/logic-classical/)

## Q16 | mcq | Databases · dependency preservation | c | m=1 neg=0.33 part=DA
A relation is decomposed in a way that does not preserve functional dependencies. To keep enforcing those dependencies, which relational operation will have to run more often?
- Selection
- Projection
- Join
- Set union

### Method 1: Shortcut, a lost dependency spans two tables
1. A dependency that is not preserved has its attributes split across different tables of the decomposition.
2. To check it on every update, the tables must be put back together, that is joined, and then the dependency tested on the result. **Answer (c).**
3. Selection and projection work on one table and cannot bring split attributes together; union needs tables with the same schema.

### Sources
- [Lesson: Normal forms](/lessons/normal-forms)
- [Database normalisation](https://en.wikipedia.org/wiki/Database_normalization)

## Q17 | mcq | Databases · relational algebra | c | m=1 neg=0.33 part=DA
Relations: Car(model, year, serial, color), Make(maker, model), Own(owner, serial), where (owner, serial) is the key of Own. What does $\pi_{owner}\big(Own \bowtie \sigma_{color = \text{red}}(Car \bowtie \sigma_{maker = \text{ABC}}(Make))\big)$ return?
- Owners of a red car, or of a car made by ABC, or of a red car made by ABC
- Owners of more than one car, at least one of them red and made by ABC
- Owners of a red car made by ABC
- All red cars made by ABC

### Method 1: Shortcut, read from the inside out
1. $\sigma_{maker = ABC}(Make)$ keeps the models made by ABC; joining with Car keeps the cars of those models.
2. $\sigma_{color = red}$ keeps only the red ones among them: red cars made by ABC.
3. Joining with Own on serial and projecting on owner lists the people who own such a car. **Answer (c).**
4. Both selections must hold together, so (a)'s "or" is wrong; nothing counts cars, so (b) is wrong; (d) returns cars, not owners.

### Sources
- [Lesson: Relational algebra and SQL](/lessons/relational-algebra-and-sql)
- [Relational algebra](https://en.wikipedia.org/wiki/Relational_algebra)

## Q18 | mcq | Data structures · hashing | d | m=1 neg=0.33 part=DA
A hash table has slots 0 to 9, hash function $h(x) = 3x \bmod 10$ and linear probing. Starting empty, the keys 1, 4, 5, 6, 14, 15 are inserted in this order. Where do 14 and 15 end up?
- 2 and 5
- 2 and 6
- 4 and 5
- 4 and 6

### Method 1: Shortcut, place the keys one by one
1. $h(1) = 3$, $h(4) = 2$, $h(5) = 5$, $h(6) = 8$: all four go straight in.
2. $h(14) = 42 \bmod 10 = 2$: taken; 3 taken; 4 free. 14 goes to slot 4.
3. $h(15) = 45 \bmod 10 = 5$: taken; 6 free. 15 goes to slot 6. **Answer (d).**
4. (a) and (b) ignore collisions for 14; (c) ignores the collision for 15.

### Check it by computer
```python
T = [None] * 10
for k in [1, 4, 5, 6, 14, 15]:
    i = 3 * k % 10
    while T[i] is not None:
        i = (i + 1) % 10
    T[i] = k
print(T.index(14), T.index(15))  # 4 6
```

### Sources
- [Lesson: Hashing](/lessons/hashing)
- [Linear probing](https://en.wikipedia.org/wiki/Linear_probing)

## Q19 | mcq | Probability · median of a uniform distribution | a | m=1 neg=0.33 part=DA
A continuous random variable has CDF $F(x) = 0$ for $x \le t$, $F(x) = \dfrac{x - t}{4 - t}$ for $t \le x \le 4$, and $F(x) = 1$ for $x \ge 4$. Its median is 3. What is $t$?
- 2
- 1
- $-1$
- 0

### Method 1: Shortcut, the median of a uniform is the midpoint
1. The CDF rises in a straight line from $t$ to 4, so $X$ is uniform on $[t, 4]$.
2. Its median is the midpoint $\frac{t + 4}{2} = 3$, so $t = 2$. **Answer (a).**

### Method 2: Set the CDF to one half
1. $\frac{3 - t}{4 - t} = \frac{1}{2}$ gives $6 - 2t = 4 - t$, so $t = 2$. The other options give medians 2.5, 1.5 and 2.

### Sources
- [Lesson: Random variables and distributions](/lessons/random-variables-and-distributions)
- [Continuous uniform distribution](https://en.wikipedia.org/wiki/Continuous_uniform_distribution)

## Q20 | mcq | Probability · linear transform of a normal | a | m=1 neg=0.33 part=DA
$X = aZ + b$ where $Z$ is standard normal. We know $E[X] = 1$, $E[(X - E[X])Z] = -2$ and $E[(X - E[X])^2] = 4$. Find $a$ and $b$.
- $a = -2$, $b = 1$
- $a = 2$, $b = -1$
- $a = -2$, $b = -1$
- $a = 1$, $b = 1$

### Method 1: Shortcut, the covariance gives the sign of $a$
1. $E[X] = aE[Z] + b = b$, so $b = 1$.
2. $X - E[X] = aZ$, so $E[(X - E[X])Z] = aE[Z^2] = a$. Hence $a = -2$. **Answer (a).**
3. Check: the variance is $a^2 = 4$, as given. The variance alone allows $a = \pm 2$; the covariance rules out $+2$, and $b = -1$ breaks the mean.

### Sources
- [Lesson: Random variables and distributions](/lessons/random-variables-and-distributions)
- [Normal distribution](https://en.wikipedia.org/wiki/Normal_distribution)

## Q21 | mcq | Probability · exponential tail | a | m=1 neg=0.33 part=DA
$X$ is exponential with mean $1/\lambda$, and $P(X \ge 2) = 0.25$. What is $\lambda$?
- $\ln 2$
- $\ln 4$
- $\ln 3$
- $\ln 0.25$

### Method 1: Shortcut, the tail is $e^{-\lambda x}$
1. $P(X \ge 2) = e^{-2\lambda} = \frac{1}{4}$.
2. So $2\lambda = \ln 4 = 2 \ln 2$, giving $\lambda = \ln 2$. **Answer (a).**
3. (b) forgets to divide by 2, and (d) is negative, which a rate cannot be.

### Check it by computer
```python
from math import exp, log
print(exp(-2 * log(2)))  # 0.25
```

### Sources
- [Lesson: Random variables and distributions](/lessons/random-variables-and-distributions)
- [Exponential distribution](https://en.wikipedia.org/wiki/Exponential_distribution)

## Q22 | mcq | Machine learning · perceptron update | a | m=1 neg=0.33 part=DA
A linear classifier predicts $\text{sign}(w^\top x + b)$ (sign gives $-1$ at 0). On a misclassified sample it updates $w \leftarrow w + y_n x_n$ and $b \leftarrow b + y_n$. Take a sample $(x_n, +1)$ with $f(x_n; w_{old}, b_{old}) < 0$. Which is true?
- $f(x_n; w_{new}, b_{new}) > f(x_n; w_{old}, b_{old})$
- $f(x_n; w_{new}, b_{new}) < f(x_n; w_{old}, b_{old})$
- $f(x_n; w_{new}, b_{new}) = f(x_n; w_{old}, b_{old})$
- $y_n f(x_n; w_{old}, b_{old}) > 1$

### Method 1: Shortcut, compute the change
1. With $y_n = +1$: $f_{new}(x_n) = (w + x_n)^\top x_n + (b + 1) = f_{old}(x_n) + \|x_n\|^2 + 1$.
2. $\|x_n\|^2 + 1 \ge 1 > 0$, so the score goes up. **Answer (a).**
3. (b) and (c) contradict this, and (d) is false because $y_n f_{old} = f_{old} < 0$.

### Sources
- [Lesson: Linear regression](/lessons/linear-regression)
- [Perceptron](https://en.wikipedia.org/wiki/Perceptron)

## Q23 | mcq | Programming · Python lists | a | m=1 neg=0.33 part=DA
With `A = [1, 2, 3]` and `B = [4, 5, 6]`, which statement makes `A` equal to `[1, 2, 3, 4, 5, 6]`?
- `A.extend(B)`
- `A.append(B)`
- `A.update(B)`
- `A.insert(B)`

### Method 1: Shortcut, extend adds items, append adds one object
1. `extend` adds every element of `B` to the end of `A`, giving `[1, 2, 3, 4, 5, 6]`. **Answer (a).**
2. `append(B)` adds the whole list as one element: `[1, 2, 3, [4, 5, 6]]`.
3. Lists have no `update` method (sets and dictionaries do), and `insert` needs a position and a value, so both raise errors.

### Check it by computer
```python
A, B = [1, 2, 3], [4, 5, 6]
A.extend(B)
print(A, hasattr([], "update"))  # [1, 2, 3, 4, 5, 6] False
```

### Sources
- [Python docs: more on lists](https://docs.python.org/3/tutorial/datastructures.html#more-on-lists)
- [Lesson: Arrays, stacks, queues and lists](/lessons/arrays-stacks-queues-lists)

## Q24 | msq | Calculus · differentiability rules | a;b;c | m=1 neg=0 part=DA
$f: \mathbb{R} \to \mathbb{R}$ and $g: \mathbb{R} \to (1, \infty)$ are both differentiable at a point $c$. Which functions are always differentiable at $c$? ($\cdot$ is the product, $\circ$ is composition.)
- $f \pm g$
- $f \cdot g$
- $\dfrac{f}{g}$
- $f \circ g + g \circ f$

### Method 1: Shortcut, the rules need information only at $c$
1. Sum, difference and product rules use only the derivatives at $c$: (a) and (b) always hold.
2. The quotient rule also needs $g(c) \ne 0$, which is guaranteed because $g > 1$: (c) holds.
3. $f \circ g$ needs $f$ differentiable at the point $g(c)$, and we know nothing about $f$ there. Example: $c = 0$, $g(x) = 2 + x$, $f(x) = |x - 2|$; then $f(g(x)) = |x|$ is not differentiable at 0. So (d) can fail. **Answer (a), (b), (c).**

### Sources
- [Lesson: Limits, continuity and differentiability](/lessons/limits-continuity-differentiability)
- [Chain rule](https://en.wikipedia.org/wiki/Chain_rule)

## Q25 | msq | Linear algebra · orthonormal bases | b;d | m=1 neg=0 part=DA
Which statements about orthonormal vectors in $\mathbb{R}^n$ are correct?
- $\mathbb{R}^n$ has a unique set of orthonormal basis vectors.
- $\mathbb{R}^n$ does not have a unique set of orthonormal basis vectors.
- Linearly independent vectors in $\mathbb{R}^n$ are orthonormal.
- Orthonormal vectors in $\mathbb{R}^n$ are linearly independent.

### Method 1: Shortcut, rotate the standard basis
1. Rotating the standard basis by any angle gives another orthonormal basis, so there are infinitely many: (b) is true and (a) false.
2. If $\sum c_i u_i = 0$ for orthonormal $u_i$, taking the dot product with $u_j$ gives $c_j = 0$. So orthonormal vectors are independent: (d) is true. **Answer (b), (d).**
3. (c) fails: $(1, 0)$ and $(1, 1)$ are independent but neither perpendicular nor of length 1.

### Sources
- [Lesson: Inner products and projections](/lessons/inner-products-and-projections)
- [Orthonormal basis](https://en.wikipedia.org/wiki/Orthonormal_basis)

## Q26 | msq | Artificial intelligence · Bayesian network inference | c;d | m=1 neg=0 part=DA
Which statements about inference in Bayesian networks are correct?
- Variable elimination is an approximate inference algorithm.
- Gibbs sampling is an exact inference algorithm.
- Variable elimination is used to determine conditional probabilities.
- Rejection sampling is an approximate inference algorithm.

### Method 1: Shortcut, sampling is approximate, elimination is exact
1. Variable elimination sums out hidden variables one by one and returns the exact conditional probability $P(\text{query} \mid \text{evidence})$: (c) is true, (a) false.
2. Gibbs sampling and rejection sampling estimate probabilities from random samples, so their answers are approximate (they only converge as samples grow): (d) true, (b) false. **Answer (c), (d).**

### Sources
- [Lesson: Conditional probability and Bayes](/lessons/conditional-probability-bayes)
- [Bayesian network: inference](https://en.wikipedia.org/wiki/Bayesian_network#Inference_and_learning)

## Q27 | msq | Algorithms · binary search | c | m=1 neg=0 part=DA
On which inputs does binary search take $O(\log n)$ time in the worst case?
- An array of $n$ integers in any order
- A linked list of $n$ integers in any order
- An array of $n$ integers in increasing order
- A linked list of $n$ integers in increasing order

### Method 1: Shortcut, it needs sorted data and random access
1. Binary search discards half of the range at each step only if the data is sorted: (a) and (b) fail.
2. Each step jumps to the middle element. An array does this in $O(1)$; a linked list must walk there, costing $O(n)$ in total even when sorted, so (d) fails.
3. Only a sorted array gives $O(\log n)$. **Answer (c).**

### Sources
- [Lesson: Searching and sorting](/lessons/searching-and-sorting)
- [Binary search](https://en.wikipedia.org/wiki/Binary_search)

## Q28 | msq | Linear algebra · rank-one update | a;b | m=1 neg=0 part=DA
$A = I_n + xx^\top$, where $x \in \mathbb{R}^n$ and $x^\top x = 1$. Which statements are correct?
- The rank of $A$ is $n$.
- $A$ is invertible.
- 0 is an eigenvalue of $A$.
- $A^{-1}$ has a negative eigenvalue.

### Method 1: Shortcut, find the eigenvalues
1. $Ax = x + x(x^\top x) = 2x$, so 2 is an eigenvalue. Any $v \perp x$ gives $Av = v$, so 1 is an eigenvalue $n - 1$ times.
2. The eigenvalues $2, 1, \dots, 1$ are all non-zero, so $A$ is invertible and has rank $n$: (a), (b) true, (c) false. **Answer (a), (b).**
3. $A^{-1}$ has eigenvalues $\frac{1}{2}, 1, \dots, 1$, all positive, so (d) is false.

### Check it by computer
```python
import numpy as np
x = np.array([3, 4, 0]) / 5
A = np.eye(3) + np.outer(x, x)
print(np.round(np.linalg.eigvalsh(A), 6), np.linalg.matrix_rank(A))  # [1. 1. 2.] 3
```

### Sources
- [Lesson: Eigenvalues and eigenvectors](/lessons/eigenvalues-eigenvectors)
- [Sherman-Morrison formula](https://en.wikipedia.org/wiki/Sherman%E2%80%93Morrison_formula)

## Q29 | msq | Algorithms · insertion sort and inversions | a;c | m=1 neg=0 part=DA
Insertion sort on $[1, 3, 5, 7, 9, 11, x, 15, 13]$ makes exactly two swaps. Which values of $x$ are possible?
- 10
- 12
- 14
- 16

### Method 1: Shortcut, swaps equal inversions
1. Insertion sort makes one swap per inversion (a pair out of order). Without $x$ there is exactly one: (15, 13).
2. So $x$ must add exactly one more inversion.
3. $x = 10$: only 11 before it is larger, one inversion. $x = 12$: none. $x = 14$: only 13 after it is smaller, one. $x = 16$: 15 and 13 after it are smaller, two. **Answer (a), (c).**

### Check it by computer
```python
def swaps(a):
    a, s = a[:], 0
    for i in range(1, len(a)):
        j = i
        while j > 0 and a[j - 1] > a[j]:
            a[j - 1], a[j] = a[j], a[j - 1]; s += 1; j -= 1
    return s
print([x for x in [10, 12, 14, 16] if swaps([1, 3, 5, 7, 9, 11, x, 15, 13]) == 2])  # [10, 14]
```

### Sources
- [Lesson: Searching and sorting](/lessons/searching-and-sorting)
- [Insertion sort](https://en.wikipedia.org/wiki/Insertion_sort)

## Q30 | msq | Machine learning · linkage in clustering | b;d | m=1 neg=0 part=DA
For clusters $C_1$, $C_2$ and a distance $D$, define DIS-1 as the largest $D(x, y)$ with $x \in C_1$, $y \in C_2$, and DIS-2 as the smallest. Which statements are correct?
- Single linkage clustering uses DIS-1.
- Single linkage clustering uses DIS-2.
- Complete linkage clustering uses DIS-2.
- Complete linkage clustering uses DIS-1.

### Method 1: Shortcut, single link = closest pair, complete link = farthest pair
1. Single linkage measures two clusters by their closest pair of points, which is the minimum (DIS-2).
2. Complete linkage measures them by their farthest pair, the maximum (DIS-1). **Answer (b), (d).**
3. A memory aid: single linkage needs just a single short link to merge, complete linkage needs all pairs close.

### Sources
- [Hierarchical clustering](https://en.wikipedia.org/wiki/Hierarchical_clustering)
- [Stanford IR book: single-link and complete-link clustering](https://nlp.stanford.edu/IR-book/html/htmledition/single-link-and-complete-link-clustering-1.html)

## Q31 | num | Probability · Bayes' theorem | 0.25 | m=1 neg=0 part=DA
Box 1 holds 2 black and 1 white ball, Box 2 holds 1 black and 2 white, Box 3 holds 3 black and 3 white. A box is picked with probabilities $\frac12$, $\frac16$, $\frac13$, and one ball is drawn from it. The ball is white. What is the probability it came from Box 2? (Two decimal places.)

### Method 1: Shortcut, weigh each box by "chosen and white"
1. $P(\text{Box } i \text{ and white})$: Box 1: $\frac12 \cdot \frac13 = \frac16$; Box 2: $\frac16 \cdot \frac23 = \frac19$; Box 3: $\frac13 \cdot \frac12 = \frac16$.
2. Total $P(\text{white}) = \frac16 + \frac19 + \frac16 = \frac49$.
3. $P(\text{Box 2} \mid \text{white}) = \frac{1/9}{4/9} = 0.25$. **Answer 0.25.**

### Method 2: Count with 36 equally weighted trials
1. Out of 36 trials, Box 1 is chosen 18 times (6 white), Box 2 six times (4 white), Box 3 twelve times (6 white).
2. Of the 16 white draws, 4 came from Box 2: $4/16 = 0.25$.

### Sources
- [Lesson: Conditional probability and Bayes](/lessons/conditional-probability-bayes)
- [Bayes' theorem](https://en.wikipedia.org/wiki/Bayes%27_theorem)

## Q32 | num | Calculus · limits | 0.5 | m=1 neg=0 part=DA
Find $\displaystyle\lim_{t \to \infty} \left(\sqrt{t^2 + t} - t\right)$, to one decimal place.

### Method 1: Shortcut, multiply by the conjugate
1. $\sqrt{t^2 + t} - t = \dfrac{t}{\sqrt{t^2 + t} + t} = \dfrac{1}{\sqrt{1 + 1/t} + 1}$.
2. As $t \to \infty$ this tends to $\frac{1}{1 + 1} = 0.5$. **Answer 0.5.**

### Method 2: Binomial expansion
1. $\sqrt{t^2 + t} = t\sqrt{1 + 1/t} \approx t\left(1 + \frac{1}{2t}\right) = t + \frac12$, so the difference tends to $\frac12$.

### Check it by computer
```python
from math import sqrt
print(round(sqrt(1e12 + 1e6) - 1e6, 6))  # 0.5 (t = 10^6)
```

### Sources
- [Lesson: Limits, continuity and differentiability](/lessons/limits-continuity-differentiability)
- [MIT OCW 18.01 Single Variable Calculus](https://ocw.mit.edu/courses/18-01sc-single-variable-calculus-fall-2010/)

## Q33 | num | Databases · SQL subqueries | 3 | m=1 neg=0 part=DA
Table Loan(loan number, branch name, amount) has rows (L11, Banjara Hills, 90000), (L14, Kondapur, 50000), (L15, SR Nagar, 40000), (L22, SR Nagar, 25000), (L23, Balanagar, 80000), (L25, Kondapur, 70000), (L19, SR Nagar, 65000). How many rows does this query return?

```sql
SELECT L1.loan_number FROM Loan L1
WHERE L1.amount > (SELECT MAX(L2.amount) FROM Loan L2
                   WHERE L2.branch_name = 'SR Nagar');
```

### Method 1: Shortcut, evaluate the inner query once
1. The subquery is not correlated: it is the largest SR Nagar loan, $\max(40000, 25000, 65000) = 65000$.
2. Loans above 65000: L11 (90000), L23 (80000), L25 (70000). That is 3 rows. **Answer 3.**

### Check it by computer
```python
import sqlite3
db = sqlite3.connect(":memory:")
db.execute("CREATE TABLE Loan(loan_number, branch_name, amount)")
db.executemany("INSERT INTO Loan VALUES (?,?,?)", [("L11","Banjara Hills",90000),("L14","Kondapur",50000),("L15","SR Nagar",40000),("L22","SR Nagar",25000),("L23","Balanagar",80000),("L25","Kondapur",70000),("L19","SR Nagar",65000)])
print(len(db.execute("SELECT loan_number FROM Loan L1 WHERE amount > (SELECT MAX(amount) FROM Loan WHERE branch_name='SR Nagar')").fetchall()))  # 3
```

### Sources
- [Lesson: Relational algebra and SQL](/lessons/relational-algebra-and-sql)
- [SQLite: SELECT](https://www.sqlite.org/lang_select.html)

## Q34 | num | Machine learning · least squares | 0.285..0.287 | m=1 neg=0 part=DA
Fit $y = wx$ (no intercept) by least squares to the points $(-1, 1)$, $(2, -5)$, $(3, 5)$. Find the best $w$ to three decimal places.

### Method 1: Shortcut, $w = \sum xy / \sum x^2$
1. Setting the derivative of $\sum (y_i - w x_i)^2$ to zero gives $w = \dfrac{\sum x_i y_i}{\sum x_i^2}$.
2. $\sum xy = -1 - 10 + 15 = 4$ and $\sum x^2 = 1 + 4 + 9 = 14$, so $w = \frac{4}{14} \approx 0.286$. **Answer 0.286 (key range 0.285 to 0.287).**

### Check it by computer
```python
import numpy as np
x = np.array([-1, 2, 3.]); y = np.array([1, -5, 5.])
print(round(np.linalg.lstsq(x[:, None], y, rcond=None)[0][0], 4))  # 0.2857
```

### Sources
- [Lesson: Linear regression](/lessons/linear-regression)
- [Simple linear regression through the origin](https://en.wikipedia.org/wiki/Simple_linear_regression#Simple_linear_regression_without_the_intercept_term_(single_regressor))

## Q35 | num | Machine learning · Bayes error | 0.39..0.41 | m=1 neg=0 part=DA
A two-class naive Bayes classifier has priors $P(y_1) = \frac13$, $P(y_2) = \frac23$ and, for a particular feature vector $x$, likelihoods $P(x \mid y_1) = \frac34$, $P(x \mid y_2) = \frac14$. What is the probability of misclassifying $x$? (Two decimal places.)

### Method 1: Shortcut, the error is the smaller posterior
1. Unnormalised posteriors: $\frac13 \cdot \frac34 = \frac14$ for $y_1$ and $\frac23 \cdot \frac14 = \frac16$ for $y_2$.
2. Normalised: $P(y_1 \mid x) = \frac{1/4}{5/12} = 0.6$ and $P(y_2 \mid x) = 0.4$.
3. The classifier picks $y_1$ and is wrong whenever the true class is $y_2$: probability 0.4. **Answer 0.40.**

### Sources
- [Lesson: Conditional probability and Bayes](/lessons/conditional-probability-bayes)
- [Naive Bayes classifier](https://en.wikipedia.org/wiki/Naive_Bayes_classifier)

## Q36 | mcq | Probability · chi-square variance | b | m=2 neg=0.66 part=DA
$X$ is normal with mean $\mu$ and variance $\sigma^2$, $Z = (X - \mu)/\sigma$ and $Y = Z^2$. What is the variance of $Y$?
- 1
- 2
- 3
- 4

### Method 1: Shortcut, use the fourth moment of a standard normal
1. $Z$ is standard normal, so $E[Z^2] = 1$ and $E[Z^4] = 3$.
2. $\text{Var}(Y) = E[Z^4] - (E[Z^2])^2 = 3 - 1 = 2$. **Answer (b).**
3. 1 is the variance of $Z$ itself and 3 is $E[Z^4]$: both are the usual slips.

### Method 2: Chi-square fact
1. $Z^2$ has a chi-square distribution with 1 degree of freedom, whose mean is $k = 1$ and variance $2k = 2$.

### Check it by computer
```python
import numpy as np
z = np.random.default_rng(0).standard_normal(2_000_000)
print(round((z**2).var(), 2))  # about 2.0
```

### Sources
- [Lesson: Random variables and distributions](/lessons/random-variables-and-distributions)
- [Chi-squared distribution](https://en.wikipedia.org/wiki/Chi-squared_distribution)

## Q37 | mcq | Linear algebra · matrices with $A^3 = A$ | d | m=2 neg=0.66 part=DA
A real $n \times n$ matrix satisfies $A^3 = A$. Which statement is always true?
- $A$ is invertible.
- The determinant of $A$ is 0.
- The trace of $A$ is 1.
- $A$ and $A^2$ have the same rank.

### Method 1: Shortcut, test small examples, then argue rank
1. $A = I$ satisfies $A^3 = A$: it is invertible with determinant 1 and trace $n$, so (b) and (c) are not always true. $A = 0$ also works and is not invertible, so (a) fails.
2. For (d): $\text{rank}(A^2) \le \text{rank}(A)$ always, and $A = A \cdot A^2$ gives $\text{rank}(A) \le \text{rank}(A^2)$. So the ranks are equal. **Answer (d).**

### Method 2: Eigenvalues
1. The polynomial $t^3 - t = t(t - 1)(t + 1)$ has distinct roots, so $A$ is diagonalisable with eigenvalues in $\{0, 1, -1\}$.
2. $A^2$ has eigenvalues $0, 1, 1$ in the same places, so it has exactly as many non-zero eigenvalues as $A$: the same rank.

### Sources
- [Lesson: Eigenvalues and eigenvectors](/lessons/eigenvalues-eigenvectors)
- [Lesson: Vector spaces, basis and rank](/lessons/vector-spaces-basis-rank)

## Q38 | mcq | Linear algebra · Gram matrix | a | m=2 neg=0.66 part=DA
$x_1, \dots, x_n$ are linearly independent vectors in $\mathbb{R}^n$ and $A_{ij} = x_i^\top x_j$. Which statement is true?
- $A$ is invertible.
- 0 is a singular value of $A$.
- The determinant of $A$ is 0.
- $z^\top A z = 0$ for some non-zero $z$.

### Method 1: Shortcut, $A = X^\top X$
1. Put the vectors as columns of $X$. Then $A = X^\top X$ and $z^\top A z = \|Xz\|^2$.
2. Independence means $Xz \ne 0$ whenever $z \ne 0$, so $z^\top A z > 0$: $A$ is positive definite and hence invertible. **Answer (a).**
3. (b), (c) and (d) all say $A$ is singular, which positive definiteness rules out.

### Sources
- [Lesson: Inner products and projections](/lessons/inner-products-and-projections)
- [Gram matrix](https://en.wikipedia.org/wiki/Gram_matrix)

## Q39 | mcq | Probability · CDF calculations | c | m=2 neg=0.66 part=DA
$X$ has CDF $F(x) = 0$ for $x \le -1$, $F(x) = \frac14 (x + 1)^2$ for $-1 \le x \le 1$, and $F(x) = 1$ for $x \ge 1$. Find $P(X^2 \le 0.25)$.
- 0.625
- 0.25
- 0.5
- 0.5625

### Method 1: Shortcut, turn it into an interval
1. $X^2 \le 0.25$ means $-0.5 \le X \le 0.5$.
2. $P = F(0.5) - F(-0.5) = \frac{2.25}{4} - \frac{0.25}{4} = 0.5$. **Answer (c).**
3. 0.5625 is $F(0.5)$ alone, forgetting the lower end; 0.625 and 0.25 come from treating $X$ as uniform or squaring the wrong bound.

### Check it by computer
```python
F = lambda x: 0 if x <= -1 else 1 if x >= 1 else (x + 1)**2 / 4
print(F(0.5) - F(-0.5))  # 0.5
```

### Sources
- [Lesson: Random variables and distributions](/lessons/random-variables-and-distributions)
- [Cumulative distribution function](https://en.wikipedia.org/wiki/Cumulative_distribution_function)

## Q40 | mcq | Probability · central limit theorem | a | m=2 neg=0.66 part=DA
$Y = X_1 + \dots + X_{300}$ where the $X_i$ are independent Bernoulli(0.25). By the central limit theorem, $P(60 \le Y \le 90)$ is about (with $\phi$ the standard normal CDF):
- $\phi(2) - \phi(-2)$
- $\phi(1) - \phi(-1)$
- $\phi(3) - \phi(-3)$
- $\phi(90) - \phi(60)$

### Method 1: Shortcut, standardise both ends
1. Mean $300 \times 0.25 = 75$; variance $300 \times 0.25 \times 0.75 = 56.25$; standard deviation 7.5.
2. $\frac{60 - 75}{7.5} = -2$ and $\frac{90 - 75}{7.5} = 2$, so $P \approx \phi(2) - \phi(-2)$. **Answer (a).**
3. (d) forgets to standardise; (b) and (c) use the wrong standard deviation (15 or 5).

### Check it by computer
```python
from scipy.stats import norm, binom
print(round(norm.cdf(2) - norm.cdf(-2), 4), round(binom.cdf(90, 300, .25) - binom.cdf(59, 300, .25), 4))  # 0.9545 0.9615 (exact)
```

### Sources
- [Lesson: Central limit theorem](/lessons/central-limit-theorem)
- [De Moivre-Laplace theorem](https://en.wikipedia.org/wiki/De_Moivre%E2%80%93Laplace_theorem)

## Q41 | mcq | Probability · floor of an exponential | a | m=2 neg=0.66 part=DA
$X$ is exponential with mean $\frac{1}{\ln 10}$ and $Y = \lfloor X \rfloor$. For every positive integer $\ell$, $P(Y = \ell) = q^\ell (1 - q)$. What is $q$?
- 0.1
- 0.01
- 0.5
- 0.434

### Method 1: Shortcut, $q = e^{-\lambda}$
1. The rate is $\lambda = \ln 10$. $P(Y = \ell) = P(\ell \le X < \ell + 1) = e^{-\lambda \ell} - e^{-\lambda(\ell + 1)} = (e^{-\lambda})^\ell (1 - e^{-\lambda})$.
2. So $q = e^{-\ln 10} = 0.1$. **Answer (a).**
3. 0.434 is $1/\ln 10$, the mean, not $q$.

### Sources
- [Lesson: Random variables and distributions](/lessons/random-variables-and-distributions)
- [Geometric distribution](https://en.wikipedia.org/wiki/Geometric_distribution)

## Q42 | mcq | Machine learning · backpropagation | a | m=2 neg=0.66 part=DA hint="Figure described from a public solution; open the official paper for the diagram."
A small network has inputs $u, v$, two hidden ReLU units and one output ReLU unit. Hidden unit 1 computes $\text{ReLU}(au + bv)$, hidden unit 2 computes $\text{ReLU}(cu + dv)$, and the output is $y = \text{ReLU}(e h_1 + f h_2)$, where $h_1, h_2$ are the hidden outputs. With $u = 2$, $v = 3$, $a = 1$, $b = 1$, $c = 1$, $d = -1$, $e = 4$, $f = -1$, which is correct?
- $\partial y / \partial a = 8$, $\partial y / \partial f = 0$
- $\partial y / \partial a = 1$, $\partial y / \partial f = 0$
- $\partial y / \partial a = 1$, $\partial y / \partial f = -1$
- $\partial y / \partial a = 2$, $\partial y / \partial f = -1$

### Method 1: Shortcut, forward pass, then follow the live path
1. Forward: $au + bv = 5$, so $h_1 = 5$; $cu + dv = -1$, so $h_2 = 0$; output input $4 \cdot 5 - 1 \cdot 0 = 20 > 0$, so $y = 20$.
2. $\partial y / \partial f = h_2 = 0$, because the output ReLU is active and $f$ multiplies $h_2 = 0$.
3. $\partial y / \partial a = 1 \cdot e \cdot 1 \cdot u = 4 \times 2 = 8$ (output ReLU active, hidden unit 1 active). **Answer (a).**
4. (b) and (c) forget the factors $e$ and $u$; (c) and (d) ignore that hidden unit 2 is switched off.

### Check it by computer
```python
r = lambda z: max(z, 0)
def y(a=1, b=1, c=1, d=-1, e=4, f=-1, u=2, v=3):
    return r(e * r(a*u + b*v) + f * r(c*u + d*v))
eps = 1e-6
print(round((y(a=1+eps) - y()) / eps, 3), round((y(f=-1+eps) - y()) / eps, 3))  # 8.0 0.0
```

### Sources
- [Backpropagation](https://en.wikipedia.org/wiki/Backpropagation)
- [Lesson: Linear regression](/lessons/linear-regression)

## Q43 | mcq | Artificial intelligence · alpha-beta pruning | c | m=2 neg=0.66 part=DA hint="Tree layout reconstructed from public solutions; open the official paper for the figure."
Two game trees are searched left to right with alpha-beta pruning. In Tree-1 the MAX root A has already received the value 2 from its first MIN child, and its second child B is a MIN node whose leaves are $x$ (left) and 1 (right). In Tree-2, E is a MAX node with leaves $y$ (left) and 5 (right), sitting under a MIN node that has already received the value 2 from its first child. For which $x$ and $y$ are the right child of B and the right child of E pruned?
- $x \in [1, \infty)$ and $y \in (-\infty, 2]$
- $x \in (-\infty, 2]$ and $y \in (-\infty, 5]$
- $x \in (-\infty, 2]$ and $y \in [2, \infty)$
- $x \in [1, \infty)$ and $y \in (-\infty, 5]$

### Method 1: Shortcut, prune when a node can no longer change its parent's choice
1. At B, $\alpha = 2$ (MAX at A already has 2). After seeing $x$, B's value is at most $x$. If $x \le 2$, A will never prefer B, so B's right child is pruned: $x \in (-\infty, 2]$.
2. At E, $\beta = 2$ (the MIN parent already has 2). After seeing $y$, E's value is at least $y$. If $y \ge 2$, the MIN parent will never pick E, so E's right child is pruned: $y \in [2, \infty)$. **Answer (c).**
3. The other options swap the direction of the inequality at one of the nodes: a MIN node is cut when its value drops to $\alpha$ or below, a MAX node when its value climbs to $\beta$ or above.

### Sources
- [Alpha-beta pruning](https://en.wikipedia.org/wiki/Alpha%E2%80%93beta_pruning)
- [UC Berkeley CS188: Introduction to Artificial Intelligence](https://inst.eecs.berkeley.edu/~cs188/)

## Q44 | mcq | Artificial intelligence · A* search | c | m=2 neg=0.66 part=DA hint="Graph reconstructed from a public solution; open the official paper for the figure."
A* search runs from S to goal G on a graph with edge costs S-A 4, S-E 1, A-B 2, E-C 2, B-C 2, C-D 3, D-G 3, and heuristic values $h(A) = 2$, $h(B) = 2$, $h(C) = 6$, $h(D) = 2$, $h(E) = 6$, $h(G) = 0$. The frontier is a priority queue on $f = g + h$. In what order are nodes expanded?
- S, A, E, C, B, D, G
- S, E, A, C, B, D, G
- S, A, E, B, C, D, G
- S, A, B, E, C, D, G

### Method 1: Shortcut, track $f$ at each pop
1. Expand S: frontier A ($4 + 2 = 6$), E ($1 + 6 = 7$).
2. Expand A (6): add B ($6 + 2 = 8$). Frontier E 7, B 8.
3. Expand E (7): add C ($3 + 6 = 9$). Expand B (8): the path to C through B costs 8, worse than 3, so C stays at 9.
4. Expand C (9): add D ($6 + 2 = 8$). Expand D (8): add G ($9 + 0 = 9$). Expand G. Order S, A, E, B, C, D, G. **Answer (c).**
5. (b) expands E before A although $7 > 6$; (a) expands C (9) before B (8); (d) expands B (8) before E (7).

### Check it by computer
```python
import heapq
E = {"S": [("A", 4), ("E", 1)], "A": [("B", 2)], "E": [("C", 2)], "B": [("C", 2)], "C": [("D", 3)], "D": [("G", 3)], "G": []}
h = {"S": 0, "A": 2, "B": 2, "C": 6, "D": 2, "E": 6, "G": 0}
pq, best, done = [(0, 0, "S")], {"S": 0}, []
while pq:
    f, g, u = heapq.heappop(pq)
    if u in done: continue
    done.append(u)
    if u == "G": break
    for v, c in E[u]:
        if g + c < best.get(v, 1e9):
            best[v] = g + c; heapq.heappush(pq, (g + c + h[v], g + c, v))
print(done)  # ['S', 'A', 'E', 'B', 'C', 'D', 'G']
```

### Sources
- [Lesson: Graph traversals](/lessons/graph-traversals)
- [A* search algorithm](https://en.wikipedia.org/wiki/A*_search_algorithm)

## Q45 | mcq | Probability · complement rule | c | m=2 neg=0.66 part=DA
100 fair dice are thrown. What is the probability that at least one shows a 1?
- 0
- 1
- $1 - \left(\frac56\right)^{100}$
- $\left(\frac56\right)^{100}$

### Method 1: Shortcut, count the opposite event
1. "No die shows 1" has probability $\left(\frac56\right)^{100}$ by independence.
2. So "at least one 1" has probability $1 - \left(\frac56\right)^{100}$. **Answer (c).**
3. This is extremely close to 1 (about $1 - 1.2 \times 10^{-8}$) but not equal to it, so (b) is wrong; (d) is the probability of no 1 at all.

### Sources
- [Lesson: Conditional probability and Bayes](/lessons/conditional-probability-bayes)
- [Complementary event](https://en.wikipedia.org/wiki/Complementary_event)

## Q46 | mcq | Data warehousing · CUBE | d | m=2 neg=0.66 part=DA
A fact table Facts(D1, D2, val) has every combination of the 3 values of D1 and the 2 values of D2. How many rows does `SELECT D1, D2, SUM(val) FROM Facts GROUP BY CUBE(D1, D2)` return?
- 1
- 6
- 9
- 12

### Method 1: Shortcut, add up all the groupings
1. CUBE on two columns groups by (D1, D2), (D1), (D2) and () (the grand total).
2. Rows: $3 \times 2 + 3 + 2 + 1 = 12$. **Answer (d).**
3. 6 is a plain GROUP BY with no subtotals, and 9 adds only the D1 subtotals, forgetting the D2 subtotals and the grand total.

### Check it by computer
```python
D1, D2 = ["a", "b", "c"], ["x", "y"]
print(len(D1) * len(D2) + len(D1) + len(D2) + 1)  # 12
```

### Sources
- [Lesson: Relational algebra and SQL](/lessons/relational-algebra-and-sql)
- [PostgreSQL docs: GROUPING SETS, CUBE and ROLLUP](https://www.postgresql.org/docs/current/queries-table-expressions.html#QUERIES-GROUPING-SETS)

## Q47 | mcq | Programming · Python sets | b | m=2 neg=0.66 part=DA
After this program runs, which sets contain the string "this"?

```python
A = {"this", "that"}
B = {"that", "other"}
C = {"other", "this"}
while "other" in C:
    if "this" in A:
        A, B, C = A - B, B - C, C - A
    if "that" in B:
        A, B, C = C | A, A | B, B | C
```
- Only A
- Only B
- Only C
- A and C

### Method 1: Shortcut, trace one pass
1. "this" is in A, so the differences run, all computed from the old sets: A = {this}, B = {that}, C = {other}.
2. "that" is in B, so the unions run: A = C | A = {other, this}, B = A | B = {this, that}, C = B | C = {that, other}.
3. "other" is still in C, so loop again. "this" is in A: A = A - B = {other}, B = B - C = {this}, C = C - A = {that}.
4. "that" is not in B, and "other" is not in C, so the loop ends with A = {other}, B = {this}, C = {that}. Only B holds "this". **Answer (b).**
5. The trap is updating the sets one at a time: tuple assignment computes every right-hand side from the old values first.

### Check it by computer
```python
A, B, C = {"this", "that"}, {"that", "other"}, {"other", "this"}
while "other" in C:
    if "this" in A:
        A, B, C = A - B, B - C, C - A
    if "that" in B:
        A, B, C = C | A, A | B, B | C
print(A, B, C)  # {'other'} {'this'} {'that'}
```

### Sources
- [Python docs: sets](https://docs.python.org/3/tutorial/datastructures.html#sets)
- [Lesson: C programming and recursion](/lessons/c-programming-and-recursion)

## Q48 | msq | Calculus · ReLU | a;c | m=2 neg=0 part=DA
For $\text{ReLU}(x) = \max(x, 0)$ on $\mathbb{R}$, which statements are correct?
- ReLU is continuous everywhere.
- ReLU is differentiable everywhere.
- ReLU is not differentiable at $x = 0$.
- $\text{ReLU}(x) = \text{ReLU}(ax)$ for all $a \in \mathbb{R}$.

### Method 1: Shortcut, look at the corner at 0
1. Both pieces ($0$ and $x$) are continuous and meet at value 0, so ReLU is continuous everywhere: (a) true.
2. The left slope at 0 is 0 and the right slope is 1. They differ, so there is no derivative at 0: (c) true, (b) false. **Answer (a), (c).**
3. (d) fails for $a = -1$, $x = 1$: $\text{ReLU}(1) = 1$ but $\text{ReLU}(-1) = 0$.

### Sources
- [Lesson: Limits, continuity and differentiability](/lessons/limits-continuity-differentiability)
- [Rectifier (neural networks)](https://en.wikipedia.org/wiki/Rectifier_(neural_networks))

## Q49 | msq | Calculus · extrema on an interval | c;d | m=2 neg=0 part=DA
$f(x) = \dfrac{x^3}{3} + \dfrac{7}{2}x^2 + 10x + \dfrac{133}{2}$ on $[-8, 0]$. Which statements are correct?
- The maximum of $f$ is at $x = -5$.
- The minimum of $f$ is at $x = -2$.
- The maximum value of $f$ is $\frac{133}{2}$.
- The minimum value of $f'$ is attained at $x = -\frac72$.

### Method 1: Shortcut, compare critical points with the end points
1. $f'(x) = x^2 + 7x + 10 = (x + 2)(x + 5)$: a local maximum at $-5$ and a local minimum at $-2$.
2. Values: $f(-8) \approx 39.83$, $f(-5) \approx 62.33$, $f(-2) \approx 57.83$, $f(0) = 66.5$. The largest is $f(0) = \frac{133}{2}$ and the smallest $f(-8)$: (c) true, (a) and (b) false (they are only local).
3. $f'$ is a parabola opening upwards with vertex at $x = -\frac72$, which lies in the interval: (d) true. **Answer (c), (d).**

### Check it by computer
```python
from fractions import Fraction as Fr
f = lambda x: Fr(x)**3 / 3 + Fr(7, 2) * x**2 + 10 * x + Fr(133, 2)
print({x: float(f(x)) for x in [-8, -5, -2, 0]})  # max at 0 (66.5), min at -8
```

### Sources
- [Lesson: Maxima and minima](/lessons/maxima-and-minima)
- [MIT OCW 18.01: maxima and minima](https://ocw.mit.edu/courses/18-01sc-single-variable-calculus-fall-2010/)

## Q50 | msq | Linear algebra · projection matrices | a;b | m=2 neg=0 part=DA
$x_1, \dots, x_5$ are orthonormal vectors in $\mathbb{R}^{10}$ and $A = x_1 x_1^\top + \dots + x_5 x_5^\top$. Which statements are correct?
- The singular values of $A$ are also its eigenvalues.
- The singular values of $A$ are 0 or 1.
- The determinant of $A$ is 1.
- $A$ is invertible.

### Method 1: Shortcut, $A$ is an orthogonal projection onto a 5-dimensional subspace
1. $Ax_i = x_i$ for each $i$, and $Av = 0$ for every $v$ perpendicular to all five. So $A$ has eigenvalue 1 five times and 0 five times.
2. $A$ is symmetric with non-negative eigenvalues, so its singular values equal its eigenvalues: (a) and (b) true. **Answer (a), (b).**
3. Five zero eigenvalues make the determinant 0 and $A$ singular: (c) and (d) false.

### Check it by computer
```python
import numpy as np
Q, _ = np.linalg.qr(np.random.default_rng(1).standard_normal((10, 5)))
A = Q @ Q.T
print(np.round(np.linalg.svd(A, compute_uv=False), 6))  # five 1s and five 0s
```

### Sources
- [Lesson: Inner products and projections](/lessons/inner-products-and-projections)
- [Projection (linear algebra)](https://en.wikipedia.org/wiki/Projection_(linear_algebra))

## Q51 | msq | Calculus · strict convexity | b;c;d | m=2 neg=0 part=DA
$f: \mathbb{R} \to \mathbb{R}$ is twice differentiable with $f''(x) > 0$ everywhere. Which statements are always correct?
- $f$ has a local minimum.
- There are no $x \ne y$ with $f'(x) = f'(y) = 0$.
- $f$ has at most one global minimum.
- $f$ has at most one local minimum.

### Method 1: Shortcut, $f'$ is strictly increasing
1. $f'' > 0$ makes $f'$ strictly increasing, so $f'$ is zero at most once: (b) true.
2. A local minimum of a differentiable function needs $f' = 0$, so there is at most one, and then it is also the global minimum: (c) and (d) true. **Answer (b), (c), (d).**
3. (a) fails: $f(x) = e^x$ has $f'' > 0$ but keeps decreasing towards 0 as $x \to -\infty$ and never reaches a minimum.

### Sources
- [Lesson: Maxima and minima](/lessons/maxima-and-minima)
- [Convex function](https://en.wikipedia.org/wiki/Convex_function)

## Q52 | msq | Linear algebra · orthogonal matrices | a;d | m=2 neg=0 part=DA
A real $n \times n$ matrix satisfies $\|Ax\|_2 = \|x\|_2$ for every $x$. Which statements are always correct?
- $A$ must be orthogonal.
- $A = I$ is the only such matrix.
- The eigenvalues of $A$ are $+1$ or $-1$.
- $A$ has full rank.

### Method 1: Shortcut, length-preserving means $A^\top A = I$
1. $\|Ax\|^2 = x^\top A^\top A x = x^\top x$ for every $x$ forces $A^\top A = I$ (polarisation): $A$ is orthogonal, (a) true.
2. Then $Ax = 0$ implies $\|x\| = 0$, so $A$ has full rank: (d) true. **Answer (a), (d).**
3. A $90^\circ$ rotation $\begin{bmatrix} 0 & -1 \\ 1 & 0 \end{bmatrix}$ preserves length, is not $I$, and has eigenvalues $\pm i$. So (b) and (c) fail: eigenvalues of orthogonal matrices have modulus 1 but need not be real.

### Sources
- [Lesson: Eigenvalues and eigenvectors](/lessons/eigenvalues-eigenvectors)
- [Orthogonal matrix](https://en.wikipedia.org/wiki/Orthogonal_matrix)

## Q53 | msq | Machine learning · hard-margin SVM | b;c | m=2 neg=0 part=DA
A hard-margin SVM $f(x) = \text{sign}(w^\top x + b)$ in $\mathbb{R}^2$ is trained on Class 1: $(2, 0)$, $(0, 2)$, $(2, 2)$ and Class 2: $(0, 0)$. Which statements are correct?
- $w = (4, 4)$ and $b = 1$
- There are 3 support vectors.
- The margin is $\sqrt{2}$.
- The training accuracy is 98%.

### Method 1: Shortcut, separate the origin from the nearest side of the triangle
1. The closest Class 1 points to the origin are $(2, 0)$ and $(0, 2)$, on the line $x_1 + x_2 = 2$. The widest gap puts the boundary halfway: $x_1 + x_2 = 1$.
2. In canonical form ($w^\top x + b = \pm 1$ on the support vectors): $w = (1, 1)$, $b = -1$. Then $(2, 0)$ and $(0, 2)$ give $+1$ and $(0, 0)$ gives $-1$, while $(2, 2)$ gives $3$.
3. Support vectors: $(2, 0)$, $(0, 2)$, $(0, 0)$, three of them: (b) true. The margin $2/\|w\| = 2/\sqrt2 = \sqrt2$: (c) true. **Answer (b), (c).**
4. (a) gives positive scores to both $(0, 0)$ (score 1) and $(2, 0)$ (score 9), so it does not even separate the two classes. With 4 points the accuracy is a multiple of 25%, and a hard-margin SVM on separable data gets 100%, so (d) is impossible.

### Check it by computer
```python
import numpy as np
w, b = np.array([1, 1]), -1
X = np.array([[2, 0], [0, 2], [2, 2], [0, 0]]); y = np.array([1, 1, 1, -1])
print(y * (X @ w + b), 2 / np.linalg.norm(w))  # [1 1 3 1] 1.414...
```

### Sources
- [Support vector machine](https://en.wikipedia.org/wiki/Support_vector_machine)
- [Stanford CS229 notes: support vector machines](https://cs229.stanford.edu/main_notes.pdf)

## Q54 | msq | Statistics · sample proportion | a;c | m=2 neg=0 part=DA
A coin with $P(\text{head}) = p$ is tossed $n$ times; $X_i = 1$ for a head and 0 for a tail, and $\hat p = \frac1n \sum X_i$. Which statements are correct?
- $E[\hat p] = p$
- $E[\hat p] = p/n$
- As $n$ increases, the variance of $\hat p$ decreases.
- The variance of $\hat p$ does not depend on $n$.

### Method 1: Shortcut, mean and variance of an average
1. $E[\hat p] = \frac1n \cdot np = p$: unbiased, so (a) true and (b) false.
2. $\text{Var}(\hat p) = \frac{1}{n^2} \cdot np(1 - p) = \frac{p(1 - p)}{n}$, which shrinks as $n$ grows: (c) true, (d) false. **Answer (a), (c).**

### Sources
- [Lesson: Estimation and MLE](/lessons/estimation-mle)
- [Binomial distribution](https://en.wikipedia.org/wiki/Binomial_distribution)

## Q55 | msq | Machine learning · nearest-mean classifier | b;c | m=2 neg=0 part=DA
Two classes in $\mathbb{R}^d$ have means $\mu_r$ (red) and $\mu_g$ (green). The classifier computes $f(x) = \|\mu_r - x\|^2 - \|\mu_g - x\|^2$ and says red if $f(x) < 0$, green otherwise. Which statements are correct?
- $x = 0$ is labelled green if $\|\mu_r\| < \|\mu_g\|$.
- $f$ is a linear function of $x$.
- $f(x) = w^\top x + b$ with $w, b$ depending on $\mu_r$ and $\mu_g$.
- $f$ is a quadratic polynomial in $x$.

### Method 1: Shortcut, expand the squares
1. $f(x) = \|\mu_r\|^2 - 2\mu_r^\top x + \|x\|^2 - \|\mu_g\|^2 + 2\mu_g^\top x - \|x\|^2$.
2. The $\|x\|^2$ terms cancel: $f(x) = 2(\mu_g - \mu_r)^\top x + \|\mu_r\|^2 - \|\mu_g\|^2$, of the form $w^\top x + b$. So (b) and (c) are true and (d) false. **Answer (b), (c).**
3. At $x = 0$, $f = \|\mu_r\|^2 - \|\mu_g\|^2 < 0$ when $\|\mu_r\| < \|\mu_g\|$, so the origin is labelled red, not green: (a) false.

### Sources
- [Nearest centroid classifier](https://en.wikipedia.org/wiki/Nearest_centroid_classifier)
- [Lesson: Inner products and projections](/lessons/inner-products-and-projections)

## Q56 | msq | Databases · keys and NULLs | b;c | m=2 neg=0 part=DA
Two tables: Person(aadhaar CHAR(12) PRIMARY KEY, name VARCHAR(32)) and Customer(name VARCHAR(32), email VARCHAR(32) PRIMARY KEY, phone CHAR(10), aadhaar CHAR(12), FOREIGN KEY (aadhaar) REFERENCES Person(aadhaar)). Which statements are correct?
- aadhaar is a candidate key of Customer.
- phone can be NULL in Customer.
- aadhaar is a candidate key of Person.
- aadhaar can be NULL in Person.

### Method 1: Shortcut, read the constraints that are actually declared
1. In Person, aadhaar is the primary key: it is a candidate key and can never be NULL. So (c) true, (d) false.
2. In Customer, aadhaar is only a foreign key with no UNIQUE constraint: one person may hold several customer accounts (several emails), so it is not a candidate key. (a) false.
3. phone has no NOT NULL constraint, so it may be NULL. (b) true. **Answer (b), (c).**

### Sources
- [Lesson: ER model](/lessons/er-model)
- [Lesson: Relational algebra and SQL](/lessons/relational-algebra-and-sql)

## Q57 | msq | Databases · candidate keys and BCNF | b;d | m=2 neg=0 part=DA
$R(A, B, C, D, E, F, G)$ has functional dependencies $A \to BCEF$, $E \to DG$, $BC \to A$. Which statements are correct?
- A is the only candidate key.
- A and BC are the candidate keys.
- A, BC and E are the candidate keys.
- R is not in BCNF.

### Method 1: Shortcut, closures
1. $A^+ = ABCEF$, then $E \to DG$ adds D, G: all seven attributes. So A is a key.
2. $BC^+$: $BC \to A$, then everything as above. B alone or C alone determines nothing, so BC is a minimal key too.
3. $E^+ = EDG$ only, so E is not a key. Any key must produce A, which only A or BC can do, so the candidate keys are exactly A and BC: (b) true, (a) and (c) false.
4. $E \to DG$ has a left side that is not a superkey, so R breaks BCNF: (d) true. **Answer (b), (d).**

### Check it by computer
```python
from itertools import combinations
F = [("A", "BCEF"), ("E", "DG"), ("BC", "A")]
def cl(X):
    X = set(X)
    while True:
        new = X | {c for l, r in F if set(l) <= X for c in r}
        if new == X: return X
        X = new
keys = [k for n in range(1, 8) for k in combinations("ABCDEFG", n) if len(cl(k)) == 7]
print([''.join(k) for k in keys if not any(set(m) < set(k) for m in keys)])  # ['A', 'BC']
```

### Sources
- [Lesson: Normal forms](/lessons/normal-forms)
- [Boyce-Codd normal form](https://en.wikipedia.org/wiki/Boyce%E2%80%93Codd_normal_form)

## Q58 | msq | Graph theory · shortest paths | a;c;d | m=2 neg=0 part=DA
$G$ is a simple undirected unweighted graph containing vertices a, b, c, d, e, f, g, h. We are told: a-b-c-d is a shortest path from a to d, e-f-g-h is a shortest path from e to h, and a-f-c-h is a shortest path from a to h. Which of these can **not** be edges of $G$?
- (b, d)
- (b, g)
- (b, h)
- (e, g)

### Method 1: Shortcut, an edge must not create a shortcut
1. Each given path has length 3. An edge that makes a shorter route between its end points is impossible.
2. (b, d) would give a-b-d of length 2 from a to d. (e, g) would give e-g-h of length 2. (b, h) would give a-b-h of length 2 from a to h. All three are ruled out.
3. (b, g) creates no shorter route for any of the three pairs (for example a-b-g-h still has length 3), so it may exist. **Answer (a), (c), (d).**

### Sources
- [Lesson: Graph traversals](/lessons/graph-traversals)
- [Lesson: Graph theory](/lessons/graph-theory)

## Q59 | num | Calculus · functions with zero derivative | 0 | m=2 neg=0 part=DA
$f: \mathbb{R} \to \mathbb{R}$ satisfies $|f(x) - f(y)| \le (x - y)^2$ for all real $x, y$. Find $f(1) - f(0)$.

### Method 1: Shortcut, the derivative is zero everywhere
1. Divide by $|x - y|$: $\left|\frac{f(x) - f(y)}{x - y}\right| \le |x - y|$. Letting $y \to x$ gives $f'(x) = 0$ for every $x$.
2. So $f$ is constant and $f(1) - f(0) = 0$. **Answer 0.**

### Method 2: Chop the interval
1. Split $[0, 1]$ into $n$ equal steps of length $\frac1n$. By the triangle inequality, $|f(1) - f(0)| \le n \cdot \frac{1}{n^2} = \frac1n$.
2. This holds for every $n$, so $|f(1) - f(0)| = 0$, with no calculus needed.

### Sources
- [Lesson: Mean value theorem and Taylor series](/lessons/mean-value-theorem-and-taylor)
- [Lipschitz continuity](https://en.wikipedia.org/wiki/Lipschitz_continuity)

## Q60 | num | Machine learning · PCA variance | 100 | m=2 neg=0 part=DA
A dataset of $n$ points in $\mathbb{R}^{100}$ has mean zero, and its covariance matrix has eigenvalues $\lambda_i = 100^{2 - i}$ for $i = 1, \dots, 100$. Let $u$ be the unit direction of maximum variance. Find $\frac1n \sum_{i=1}^{n} (u^\top x^{(i)})^2$.

### Method 1: Shortcut, the top eigenvalue is the maximum variance
1. With mean zero, the quantity is $u^\top \Sigma u$, the variance of the data along $u$.
2. The direction of maximum variance is the top eigenvector, and the variance along it is the top eigenvalue: $\lambda_1 = 100^{1} = 100$. **Answer 100.**
3. The eigenvalues fall fast ($100, 1, 0.01, \dots$), which is a hint that one direction holds almost all the spread.

### Check it by computer
```python
import numpy as np
lam = 100.0 ** (2 - np.arange(1, 101))
S = np.diag(lam); u = np.eye(100)[0]
print(u @ S @ u)  # 100.0
```

### Sources
- [Lesson: Eigenvalues and eigenvectors](/lessons/eigenvalues-eigenvectors)
- [Principal component analysis](https://en.wikipedia.org/wiki/Principal_component_analysis)

## Q61 | num | Probability · binomial mean | 66.6..66.7 | m=2 neg=0 part=DA
A bag has 5 white and 10 black balls. Balls are drawn one at a time with replacement; $S_n$ counts black balls in $n$ draws. Find $E[S_{100}]$ to one decimal place.

### Method 1: Shortcut, $n \times p$
1. With replacement every draw is black with probability $\frac{10}{15} = \frac23$, independently.
2. $E[S_{100}] = 100 \times \frac23 \approx 66.7$. **Answer 66.7 (key range 66.6 to 66.7).**

### Method 2: Linearity of expectation
1. Write $S_{100} = I_1 + \dots + I_{100}$ with $I_k = 1$ if draw $k$ is black. Each $E[I_k] = \frac23$, so the sum has mean $\frac{200}{3}$. Linearity does not even need independence.

### Sources
- [Lesson: Random variables and distributions](/lessons/random-variables-and-distributions)
- [Binomial distribution](https://en.wikipedia.org/wiki/Binomial_distribution)

## Q62 | num | Databases · relational division | 1 | m=2 neg=0 part=DA
Loan(loan_num, branch_name, amount) is the table of Q33. Borrower(customer_name, loan_num) has rows (Anand, L11), (Karteek, L11), (Karteek, L14), (Ankita, L15), (Gopal, L19), (Karteek, L22), (Karteek, L23), (Sunil, L23), (Sunil, L25). How many tuples does $\pi_{branch\_name,\, customer\_name}(Loan \bowtie Borrower) \div \pi_{branch\_name}(Loan)$ return?

### Method 1: Shortcut, who has a loan at every branch?
1. Division returns the customers paired with every branch. The branches are Banjara Hills, Kondapur, SR Nagar and Balanagar.
2. Karteek: L11 (Banjara Hills), L14 (Kondapur), L22 (SR Nagar), L23 (Balanagar): all four.
3. Sunil has only Balanagar and Kondapur; Anand, Ankita and Gopal have one branch each. So only Karteek qualifies: 1 tuple. **Answer 1.**

### Check it by computer
```python
loan = {"L11": "Banjara Hills", "L14": "Kondapur", "L15": "SR Nagar", "L22": "SR Nagar", "L23": "Balanagar", "L25": "Kondapur", "L19": "SR Nagar"}
bor = [("Anand", "L11"), ("Karteek", "L11"), ("Karteek", "L14"), ("Ankita", "L15"), ("Gopal", "L19"), ("Karteek", "L22"), ("Karteek", "L23"), ("Sunil", "L23"), ("Sunil", "L25")]
pairs = {(loan[l], c) for c, l in bor}
print([c for c in {c for _, c in pairs} if all((b, c) in pairs for b in set(loan.values()))])  # ['Karteek']
```

### Sources
- [Lesson: Relational algebra and SQL](/lessons/relational-algebra-and-sql)
- [Relational algebra: division](https://en.wikipedia.org/wiki/Relational_algebra#Division)

## Q63 | num | Programming · recursion | 160 | m=2 neg=0 part=DA
What does this program print?

```python
def f(a, b):
    if (a == 0):
        return b
    if (a % 2 == 1):
        return 2 * f((a - 1) / 2, b)
    return b + f(a - 1, b)

print(f(15, 10))
```

### Method 1: Shortcut, follow the odd branch down
1. 15 is odd: $f(15) = 2f(7)$. 7 is odd: $f(7) = 2f(3)$. 3 is odd: $f(3) = 2f(1)$. 1 is odd: $f(1) = 2f(0)$.
2. $f(0) = 10$ (the test `a == 0` is true for the float `0.0`). So $f(1) = 20$, $f(3) = 40$, $f(7) = 80$, $f(15) = 160$. **Answer 160.**
3. The trap is assuming the function multiplies $a \times b = 150$. The odd branch doubles without adding $b$, so it does not compute a product.

### Check it by computer
```python
def f(a, b):
    if a == 0:
        return b
    if a % 2 == 1:
        return 2 * f((a - 1) / 2, b)
    return b + f(a - 1, b)
print(f(15, 10))  # 160.0, which the key gives as 160
```

### Sources
- [Lesson: C programming and recursion](/lessons/c-programming-and-recursion)
- [Python docs: defining functions](https://docs.python.org/3/tutorial/controlflow.html#defining-functions)

## Q64 | num | Data structures · stack trace | 24 | m=2 neg=0 part=DA
Trace this pseudocode and give the output.

```text
create empty stack S; x = 0, flag = 0, sum = 0
push x onto S
while S is not empty:
    if flag == 0: x = x + 1; push x onto S
    if x == 8: flag = 1
    if flag == 1:
        x = pop(S)
        if x is odd: pop(S)
        sum = sum + x
output sum
```

### Method 1: Shortcut, fill the stack, then pop in pairs
1. While flag is 0 the loop pushes 1, 2, ..., 8, so the stack holds 0 to 8. In the pass that pushes 8, flag becomes 1 and 8 is popped at once: sum = 8.
2. Each later pass pops an odd number and throws away the even number below it: pops 7 (drops 6), 5 (drops 4), 3 (drops 2), 1 (drops 0).
3. sum $= 8 + 7 + 5 + 3 + 1 = 24$, and the stack is now empty. **Answer 24.**

### Check it by computer
```python
S, x, flag, s = [0], 0, 0, 0
while S:
    if flag == 0:
        x += 1; S.append(x)
    if x == 8:
        flag = 1
    if flag == 1:
        x = S.pop()
        if x % 2: S.pop()
        s += x
print(s)  # 24
```

### Sources
- [Lesson: Arrays, stacks, queues and lists](/lessons/arrays-stacks-queues-lists)
- [Stack (abstract data type)](https://en.wikipedia.org/wiki/Stack_(abstract_data_type))

## Q65 | num | Algorithms · depth-first search | 75 | m=2 neg=0 part=DA
A directed graph has vertices $0, 1, \dots, 100$ and an edge $(i, j)$ whenever $0 < j - i \le 2$. Each adjacency list is in decreasing order. DFS starts at 0. How many vertices are discovered after vertex 50?

### Method 1: Shortcut, DFS jumps by 2 first, then mops up the odd ones
1. From $i$ the neighbours are $i + 2$ then $i + 1$. DFS always takes $i + 2$ first, so it discovers $0, 2, 4, \dots, 100$ in that order. Vertex 50 is the 26th discovered.
2. At 100 there are no edges, so DFS backtracks: from 98 it finds 99, from 96 it finds 97, ..., from 0 it finds 1. All 50 odd vertices are discovered during this unwinding, after 100.
3. After 50 come the even vertices $52, \dots, 100$ (25 of them) and all 50 odd vertices: $25 + 50 = 75$. **Answer 75.**
4. Check: 101 vertices in all, minus the 26 discovered up to and including 50, leaves 75.

### Check it by computer
```python
import sys; sys.setrecursionlimit(10000)
adj = {i: [j for j in (i + 2, i + 1) if j <= 100] for i in range(101)}
order, seen = [], set()
def dfs(u):
    seen.add(u); order.append(u)
    for v in adj[u]:
        if v not in seen: dfs(v)
dfs(0)
print(len(order) - order.index(50) - 1)  # 75
```

### Sources
- [Lesson: Graph traversals](/lessons/graph-traversals)
- [Depth-first search](https://en.wikipedia.org/wiki/Depth-first_search)
