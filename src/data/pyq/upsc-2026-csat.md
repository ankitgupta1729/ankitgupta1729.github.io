---
id: upsc-2026-csat
exam: upsc
year: 2026
subject: General Studies Paper II (CSAT)
title: UPSC Civil Services (Preliminary) 2026, General Studies Paper II (CSAT)
paper: https://www.upsc.gov.in/active-examinations/civil-services-preliminary-examination-2026/
source: official
status: unverified
key: Every answer was checked against UPSC's provisional answer key of 27 May 2026 (Series A; no question dropped). UPSC issues the final key only after the whole examination cycle ends, so these answers are not yet final.
marking: 80 multiple-choice questions with four options, 2.5 marks each; one-third of the marks (0.83) is deducted for each wrong answer and a blank costs nothing. The paper is qualifying: a candidate needs 33% (66 of 200 marks).
notes: Numbering follows Series A of the question booklet (exam held on 24 May 2026). Questions are restated in our own words; open the official paper for the exact wording. The wording was taken from public transcriptions of Series D (Anantam IAS solutions page and examday.ai question pages) and renumbered to Series A: Series A question n is Series D question n - 20 (and Series A questions 1 to 20 are Series D questions 61 to 80), a shift that matches UPSC's Series A and Series D keys at all 80 places. Reading passages are summarised, not quoted; the summaries keep only the facts the questions need. Where coaching solutions differ from UPSC's provisional key (Q6, Q12, Q16, Q61, Q64), the provisional key is kept and the difference is explained.
---

## Q1 | mcq | Reasoning · data sufficiency | a | m=2.5 neg=0.83
**Data sufficiency (Q1 to Q5).** Each item has a question and two statements. Choose (a) if one statement alone answers it but the other alone does not, (b) if either statement alone answers it, (c) if both together answer it but neither alone does, (d) if it cannot be answered even with both.

X receives three coins of different denominations from 1, 2, 5, 10 and 20; the total is $m$. Does X receive a 5-coin? I: $m$ is not a prime number. II: the sum of the digits of $m$ is greater than 5.
- (a)
- (b)
- (c)
- (d)

### Method 1: Shortcut, list all ten triples
1. Without a 5: $1+2+10 = 13$, $1+2+20 = 23$, $1+10+20 = 31$, $2+10+20 = 32$.
2. With a 5: $8, 16, 17, 26, 27, 35$.
3. I: non-primes are 32 (no 5) and 8, 16, 26, 27, 35 (with 5). Both answers possible, so I alone fails.
4. II: digit sums without a 5 are 4, 5, 4, 5 (never above 5); with a 5 they are 8, 7, 8, 8, 9, 8 (always above 5). II alone says yes. **Answer (a).**

### Check it by computer
```python
from itertools import combinations
isprime = lambda n: n > 1 and all(n % d for d in range(2, int(n**0.5) + 1))
rows = [(sum(c), 5 in c) for c in combinations([1, 2, 5, 10, 20], 3)]
print({h for m, h in rows if not isprime(m)}, {h for m, h in rows if sum(map(int, str(m))) > 5})
```

### Sources
- [Lesson: Number systems](/lessons/number-systems)
- [UPSC: Civil Services (Preliminary) Examination 2026](https://www.upsc.gov.in/active-examinations/civil-services-preliminary-examination-2026/)

## Q2 | mcq | Reasoning · data sufficiency | d | m=2.5 neg=0.83
Data sufficiency (options as in Q1). For two distinct real numbers $x$ and $y$, which is bigger? I: $x^2 < y < 1$. II: $y < \sqrt{x} < 1$.
- (a)
- (b)
- (c)
- (d)

### Method 1: Shortcut, together they only say $x^2 < y < \sqrt x$
1. Both statements together put $y$ between $x^2$ and $\sqrt{x}$, with $0 < x < 1$.
2. Take $x = 0.5$: then $0.25 < y < 0.707$. $y = 0.3$ gives $y < x$; $y = 0.6$ gives $y > x$.
3. Even together the order is not fixed, so neither alone fixes it either. **Answer (d).**

### Sources
- [Lesson: Polynomials and inequalities](/lessons/polynomials-inequalities)

## Q3 | mcq | Reasoning · data sufficiency | c | m=2.5 neg=0.83
Data sufficiency (options as in Q1). $x$ and $y$ are integers. Is $x$ even? I: $x^2y^2$ is even. II: $1 + x^2 + y^2$ is odd.
- (a)
- (b)
- (c)
- (d)

### Method 1: Shortcut, parity
1. I says at least one of $x, y$ is even; $x = 3, y = 2$ fits with $x$ odd. Not enough.
2. II says $x^2 + y^2$ is even, so $x$ and $y$ have the same parity; both odd fits. Not enough.
3. Together: same parity and at least one even, so both are even. **Answer (c).**

### Check it by computer
```python
from itertools import product
r = range(-6, 7)
print({x % 2 == 0 for x, y in product(r, r) if (x*y) % 2 == 0 and (1 + x*x + y*y) % 2 == 1})  # {True}
```

### Sources
- [Lesson: Number systems](/lessons/number-systems)

## Q4 | mcq | Reasoning · data sufficiency | d | m=2.5 neg=0.83
Data sufficiency (options as in Q1). X is a collection of some odd numbers and Y a collection of some even numbers; every number of T comes from X or from Y. Is every number of T from Y? I: the sum of any two numbers of T is even. II: for any $p, q$ in T, $(p - 1)q$ is even.
- (a)
- (b)
- (c)
- (d)

### Method 1: Shortcut, test "all odd" and "all even"
1. If T is all even: sums are even, and $q$ even makes $(p-1)q$ even. Both statements hold.
2. If T is all odd: sums of two odds are even, and $p - 1$ is even. Both statements hold again.
3. Both statements rule out a mixed T but cannot tell all-even from all-odd. **Answer (d).**

### Sources
- [Lesson: Number systems](/lessons/number-systems)

## Q5 | mcq | Reasoning · data sufficiency | a | m=2.5 neg=0.83
Data sufficiency (options as in Q1). $x, y, z$ are integers, each greater than 1. Is $x$ prime? I: $xy^2 = 116$. II: $xz = 261$.
- (a)
- (b)
- (c)
- (d)

### Method 1: Shortcut, factorise
1. $116 = 2^2 \times 29$. The only square factor above 1 is 4, so $y = 2$ and $x = 29$, a prime. I alone answers "yes".
2. $261 = 3^2 \times 29$: $x$ could be 3 or 29 (prime) or 9 or 87 (not prime). II alone fails. **Answer (a).**

### Check it by computer
```python
print({x for x in range(2, 117) for y in range(2, 12) if x*y*y == 116}, {x for x in range(2, 262) if 261 % x == 0 and 261 // x > 1})
```

### Sources
- [Lesson: Number theory and congruences](/lessons/number-theory-congruences)

## Q6 | mcq | Comprehension · inference | a | m=2.5 neg=0.83 note="Several coaching keys give (d); UPSC's provisional key gives (a)."
**Passage (Q6 and Q7), summarised.** The passage, adapted from an account of Kalagram, the cultural village at the Maha Kumbh 2025, says that entering Kalagram feels like entering another world. It is laid out in thematic zones. Its seven "Sanskriti Angans" (culture courtyards), drawing on famous temples such as the Dakshineshwar Kali temple and the Brahma Mandir, are described as living galleries rich in regional art: Pattachitra paintings from Bengal, bamboo craft from Assam, Thanjavur paintings from Tamil Nadu and tribal sculpture from Madhya Pradesh. In them 230 master artisans worked with traditional, age-old techniques, turning India's ancient history into works worth seeing.

Which conclusions are valid? 1. Seven Sanskriti Angans representing different regions were showcased in Kalagram. 2. Regional artistry was recognised through inspiration drawn from iconic temples. 3. India's ancient history was crafted by the contemporary craftsmanship of 230 artisans. 4. Art forms from all regions of India were showcased.
- 1 and 2 only
- 2, 3 and 4
- 1, 2 and 4
- 1 and 3

### Method 1: Shortcut, check each claim against the passage's exact words
1. Statement 1 restates the seven Angans set in Kalagram: valid.
2. Statement 2: the Angans, drawn from iconic temples, are where regional art was gathered and honoured: valid.
3. Statement 3 says "contemporary craftsmanship", but the passage stresses age-old, traditional techniques: not valid.
4. Statement 4 says "all regions", but the passage only lists examples from four states: an overstatement. **Answer (a).**
5. Coaching solutions that chose (d) accepted statement 3 and rejected statement 2; the provisional key rewards the reading above.

### Sources
- [Lesson: Reading comprehension](/lessons/reading-comprehension)
- [PIB: Kalagram at Mahakumbh 2025](https://pib.gov.in/PressReleasePage.aspx?PRID=2101344)

## Q7 | mcq | Comprehension · detail | a | m=2.5 neg=0.83
Same passage as Q6 (Kalagram). Which statement is NOT correct?
- Paintings from four States of India are mentioned.
- Stepping into Kalagram is likened to stepping into another world.
- The Angans are described as living galleries.
- Kalagram is divided into thematic zones, inspired by well-known temples of India.

### Method 1: Shortcut, count the paintings
1. The four art forms come from four states, but only two are paintings (Pattachitra and Thanjavur); bamboo craft and tribal sculpture are not. So (a) is wrong. **Answer (a).**
2. (b), (c) and (d) repeat what the passage says about Kalagram, the living galleries and the temple-inspired zones.

### Sources
- [Lesson: Reading comprehension](/lessons/reading-comprehension)

## Q8 | mcq | Quantitative aptitude · linear equations | b | m=2.5 neg=0.83
The weight of a person X (in kg) is written X. For A, B, C, D, P, Q, R, S: $A + B + C + D = 17$, $A + C = 6$, $P + Q + S + D = 15$, $P + Q + R + B = 17$, $P = R$ and $Q = S$. Which is correct?
- B and D together weigh less than P and Q together.
- P and Q together weigh more than A and C together.
- P weighs more than Q.
- Q weighs more than P.

### Method 1: Shortcut, add the last two equations
1. $B + D = 17 - 6 = 11$.
2. With $R = P$, $S = Q$: $P + 2Q + D = 15$ and $2P + Q + B = 17$. Adding: $3(P + Q) + (B + D) = 32$, so $P + Q = 7$.
3. $P + Q = 7 > 6 = A + C$. **Answer (b).**
4. (a) is false ($11 > 7$); (c) and (d) cannot be decided, since only $P + Q$ is fixed.

### Check it by computer
```python
import itertools
ok = set()
for P, Q, B, D in itertools.product(range(0, 18), repeat=4):
    if B + D == 11 and P + 2*Q + D == 15 and 2*P + Q + B == 17:
        ok.add((P + Q, P > Q, Q > P))
print(ok)   # P+Q is always 7; both P>Q and Q>P occur
```

### Sources
- [Lesson: Equations, inequalities and functions](/lessons/equations-inequalities-functions)

## Q9 | mcq | Quantitative aptitude · permutations | d | m=2.5 neg=0.83
How many arrangements of the letters of QUEUE (meaning not needed) have Q always followed immediately by U?
- 6
- 8
- 10
- 12

### Method 1: Shortcut, glue QU into one block
1. Treat "QU" as one block. Items: QU, U, E, E.
2. Arrangements: $\frac{4!}{2!} = 12$. **Answer (d).**
3. 6 forgets the repeated E is only one repeat; 30 ($\frac{5!}{2!2!}$) is the count with no condition.

### Check it by computer
```python
from itertools import permutations
w = {''.join(p) for p in permutations('QUEUE')}
print(sum(1 for s in w if s.index('Q') < 4 and s[s.index('Q') + 1] == 'U'))
```

### Sources
- [Lesson: Counting and recurrences](/lessons/counting-and-recurrences)

## Q10 | mcq | Quantitative aptitude · LCM | d | m=2.5 neg=0.83
X, Y and Z jump forward 4 ft, 6 ft and 5 ft at a time. At 8 AM all three land on the 199 ft mark. All of them cross the 1000 ft mark by 9 AM. How many marks between 195 ft and 1000 ft do all three land on (not necessarily at the same moment)?
- 11
- 12
- 13
- 14

### Method 1: Shortcut, common marks repeat every LCM
1. Each lands on $199 + (\text{multiple of its jump})$. Common marks are $199 + 60k$, since $\operatorname{lcm}(4, 6, 5) = 60$.
2. $199 + 60k \le 1000$ gives $k \le 13$, so $k = 0, 1, \dots, 13$: 14 marks (199 up to 979). **Answer (d).**

### Check it by computer
```python
X, Y, Z = (set(range(199, 1001, s)) for s in (4, 6, 5))
print(len(X & Y & Z))
```

### Sources
- [Lesson: Number systems](/lessons/number-systems)

## Q11 | mcq | Comprehension · inference | d | m=2.5 neg=0.83
**Passage (Q11 and Q12), summarised.** Sport matters for more than medals or jobs won through a sports quota. Many young people now suffer from depression and anxiety, and parents complain that their children are inactive and hardly go out. Sport can help with these problems: it teaches time management, fitness, teamwork, coordination and more. The writer wants a culture in which sport is a way of life, leading to a healthier and happier society.

Which conclusions are valid? 1. Sport is more than games; it is a way of life. 2. Sport can help ease the seclusion of the young. 3. Winning laurels in sport can help one get a job through a quota. 4. Standard corporate-sector skills cannot be learnt through sport.
- 1 and 3 only
- 2 and 4 only
- 1, 2 and 4
- 1, 2 and 3

### Method 1: Shortcut, statement 4 contradicts the passage
1. Statement 4 is false: the passage lists teamwork, time management and coordination, skills every workplace values. That removes (b) and (c).
2. Statement 1 is the passage's closing call, and statement 2 matches "inactive, rarely leave the house".
3. Statement 3 rests on the passage's mention of jobs through a sports quota. So 1, 2 and 3. **Answer (d).**

### Sources
- [Lesson: Reading comprehension](/lessons/reading-comprehension)

## Q12 | mcq | Comprehension · inference | b | m=2.5 neg=0.83 note="Some coaching keys give (c); UPSC's provisional key gives (b)."
Same passage as Q11 (sport). Which statements are correct? 1. Parents do not encourage children enough to play sport. 2. Taking part in sport can help develop life skills. 3. Sport as a way of life can help change the very nature of society.
- 1 and 3
- 2 and 3
- 2 only
- 3 only

### Method 1: Shortcut, what the passage claims and what it does not
1. Statement 1 is not in the passage: parents only report that children are inactive; nothing blames the parents.
2. Statement 2: time management, teamwork and coordination are life skills. Correct.
3. Statement 3: the passage wants a culture of sport that builds a healthier, happier society, a change in society itself. UPSC's key accepts this. **Answer (b).**
4. Keys that chose (c) read statement 3 as going beyond "healthier, happier"; the provisional key does not.

### Sources
- [Lesson: Reading comprehension](/lessons/reading-comprehension)

## Q13 | mcq | Quantitative aptitude · linear equations | d | m=2.5 neg=0.83
A toy jumps 5 ft forward or 2 ft backward at each jump. In 31 jumps it ends exactly 15 ft forward. What is the difference between the numbers of forward and backward jumps?
- 6
- 7
- 8
- 9

### Method 1: Shortcut, two equations
1. $f + b = 31$ and $5f - 2b = 15$. Then $7f = 15 + 62 = 77$, so $f = 11$, $b = 20$.
2. Difference $= 20 - 11 = 9$. **Answer (d).**

### Check it by computer
```python
print([(f, 31 - f, abs(31 - 2*f)) for f in range(32) if 5*f - 2*(31 - f) == 15])
```

### Sources
- [Lesson: Equations, inequalities and functions](/lessons/equations-inequalities-functions)

## Q14 | mcq | Reasoning · seating arrangement | a | m=2.5 neg=0.83
Eight people P, Q, R, S, T, U, V, W sit evenly around a round table. Q sits between P and R; S sits between R and T; V sits between U and W; S and W are opposite each other. Going clockwise from P one meets R before T. Going clockwise from Q, how many people does Q pass before reaching W?
- 5
- 4
- 2
- 1

### Method 1: Shortcut, build the block P-Q-R-S-T
1. The pairs give a run of five: P, Q, R, S, T (clockwise, since R must come before T going clockwise from P).
2. Seats 1 to 5: P, Q, R, S, T. W is opposite S (seat 4), so W is at seat 8, and V, between U and W, is at 7 with U at 6.
3. Clockwise from Q (seat 2) to W (seat 8) passes R, S, T, U, V: 5 people. **Answer (a).**
4. Going the other way Q would pass only P, which is the trap in (d).

### Check it by computer
```python
from itertools import permutations
out = set()
for perm in permutations('QRSTUVW'):
    s = ('P',) + perm; p = {c: i for i, c in enumerate(s)}
    adj = lambda a, b: (p[a] - p[b]) % 8 in (1, 7)
    if adj('P','Q') and adj('R','Q') and adj('R','S') and adj('T','S') and adj('U','V') and adj('W','V') and (p['S'] - p['W']) % 8 == 4 and p['R'] < p['T']:
        out.add((p['W'] - p['Q']) % 8 - 1)
print(out)  # {5}
```

### Sources
- [Lesson: Arrangements and puzzles](/lessons/arrangements-and-puzzles)

## Q15 | mcq | Reasoning · spatial arrangements | b | m=2.5 neg=0.83
A rectangular table top, 6 ft by 10 ft, is fixed to the ground. Two rectangles, each 2.5 ft by 8 ft, are painted blue; each blue rectangle shares exactly two of its sides with edges of the table top. The rest is white. How many different patterns can be seen from above?
- 2
- 4
- 6
- 8

### Method 1: Shortcut, corners and overlaps
1. Sharing exactly two sides with the edges puts each blue rectangle in a corner. The 8 ft side cannot lie along the 6 ft edge, so it runs along a 10 ft edge: 4 possible corner positions.
2. Two of four corners: $\binom42 = 6$ pairs. Two rectangles along the same 10 ft edge need 16 ft, so they overlap: 2 pairs are ruled out.
3. That leaves 4 patterns (two stacked across the width, two diagonal). Since the table is fixed, rotations count as different. **Answer (b).**

### Check it by computer
```python
from itertools import combinations
R = {(x, y, x + 8, y + 2.5) for x in (0, 2) for y in (0, 3.5)}
ov = lambda a, b: min(a[2], b[2]) > max(a[0], b[0]) and min(a[3], b[3]) > max(a[1], b[1])
print(sum(1 for a, b in combinations(R, 2) if not ov(a, b)))
```

### Sources
- [Lesson: Spatial reasoning](/lessons/spatial-reasoning)

## Q16 | mcq | Comprehension · inference | d | m=2.5 neg=0.83 note="Several coaching keys give (a); UPSC's provisional key gives (d)."
**Passage (Q16 and Q17), summarised.** The passage explains how output is deflated to get real value added. Most countries use "double deflation": input prices and output prices are deflated separately. Take a manufacturer that imports oil as an input. If oil prices fall while the prices and quantities of its output stay the same, its real value added should not change. But if a single deflator is used for both inputs and outputs, as the passage says happens in India, the manufacturer looks more productive than it really is.

Which statements are correct? 1. Real value should not change when output cost is static and quantities are unchanged while oil prices fall. 2. Separate deflators for inputs and outputs is a practice adopted universally by all economies.
- 1 only
- 2 only
- Both 1 and 2
- Neither 1 nor 2

### Method 1: Shortcut, read the exact conditions
1. Statement 2 is wrong: the passage says "most countries", and names India as using a single deflator. Not universal.
2. Statement 1 changes the passage's terms: the passage fixes output prices and quantities and speaks of real value added; the statement fixes output "cost" and speaks of "real value". UPSC's key treats this as not what the passage says. **Answer (d).**
3. Many coaching keys read statement 1 as a paraphrase and chose (a); we keep the provisional key's answer.

### Sources
- [Lesson: Indian economy](/lessons/indian-economy)
- [Value added: real and nominal](https://en.wikipedia.org/wiki/Value_added)

## Q17 | mcq | Comprehension · assumptions | a | m=2.5 neg=0.83
Same passage as Q16 (deflation). Which assumptions are valid? 1. The choice of deflation method can make manufacturers appear to be doing better than they are. 2. Deflating both input and output prices against a single input price is called "double deflation".
- 1 only
- 2 only
- Both 1 and 2
- Neither 1 nor 2

### Method 1: Shortcut, statement 2 reverses the definition
1. Statement 1 is the passage's own warning: a single deflator makes the oil importer look more productive. Valid.
2. Double deflation means separate deflators for inputs and outputs, not one deflator for both. Statement 2 is wrong. **Answer (a).**

### Sources
- [Lesson: Indian economy](/lessons/indian-economy)

## Q18 | mcq | Reasoning · patterns | d | m=2.5 neg=0.83
In the string x b x a x a x x a x a x b a b (15 places), a pattern made of the letters a and b repeats more than once; each x hides one letter. What are the letters in the 7th and 8th places from the left?
- aa
- ab
- ba
- bb

### Method 1: Shortcut, try a period of 5
1. Split into blocks of 5: (x b x a x), (a x x a x), (a x b a b).
2. Reading the known letters column by column gives the block a b b a b, consistent everywhere.
3. Places 7 and 8 are the 2nd and 3rd letters of the second block: b and b. **Answer (d).**

### Check it by computer
```python
s = 'xbxaxaxxaxaxbab'
for p in range(2, 8):
    pat = ['?'] * p; ok = True
    for i, c in enumerate(s):
        if c != 'x':
            ok &= pat[i % p] in ('?', c); pat[i % p] = c
    if ok and '?' not in pat: print(p, ''.join(pat), pat[6 % p] + pat[7 % p])
```

### Sources
- [Lesson: Arrangements and puzzles](/lessons/arrangements-and-puzzles)

## Q19 | mcq | Quantitative aptitude · powers and prime factors | b | m=2.5 neg=0.83
$10^m \times 1000 \times n = 75^{25} \times 25^{32} \times 32^{75}$, where $n$ is not divisible by 10. Find $m$.
- 101
- 111
- 121
- 131

### Method 1: Shortcut, count 2s and 5s
1. $75^{25} = 3^{25}5^{50}$, $25^{32} = 5^{64}$, $32^{75} = 2^{375}$. So the right side is $2^{375}3^{25}5^{114}$.
2. The number of factors of 10 is $\min(375, 114) = 114$. Since $n$ has no factor 10, $m + 3 = 114$, so $m = 111$. **Answer (b).**

### Check it by computer
```python
N = 75**25 * 25**32 * 32**75
v = lambda n, p: next(k for k in range(10**4) if n % p**(k + 1))
print(min(v(N, 2), v(N, 5)) - 3)
```

### Sources
- [Lesson: Number systems](/lessons/number-systems)

## Q20 | mcq | Quantitative aptitude · trains | c | m=2.5 neg=0.83
A train runs at 100 km/h and a person walks at 4 km/h. The train passes the person in 15 seconds when both move the same way. About how many seconds does it take to pass the person when they move in opposite directions?
- 13.51
- 13.65
- 13.85
- 14.05

### Method 1: Shortcut, time is inversely proportional to relative speed
1. Same direction: relative speed 96 km/h; opposite: 104 km/h. The train's length is fixed.
2. Time $= 15 \times \frac{96}{104} = \frac{180}{13} \approx 13.85$ s. **Answer (c).**

### Method 2: Find the length first
1. $96 \text{ km/h} = \frac{80}{3}$ m/s, so length $= \frac{80}{3} \times 15 = 400$ m.
2. $104$ km/h $= \frac{260}{9}$ m/s, so time $= 400 \div \frac{260}{9} \approx 13.85$ s.

### Sources
- [Lesson: Time, speed and distance](/lessons/time-speed-distance)

## Q21 | mcq | Quantitative aptitude · inequalities | b | m=2.5 neg=0.83
For $\frac13 < x < y < 2$, which statements are always correct? I: $x + \frac1x < y + \frac1y$. II: $\frac{\sqrt{1 + y^2}}{y} < \frac{\sqrt{1 + x^2}}{x}$.
- I only
- II only
- Both I and II
- Neither I nor II

### Method 1: Shortcut, where is each function increasing?
1. $t + \frac1t$ falls on $(0, 1)$ and rises after 1. Example: $x = 0.5$, $y = 0.8$ gives $2.5 > 2.05$, so I fails.
2. $\frac{\sqrt{1 + t^2}}{t} = \sqrt{1 + \frac{1}{t^2}}$ is strictly decreasing for $t > 0$, so $y > x$ always gives the smaller value. II always holds. **Answer (b).**

### Check it by computer
```python
import random, math
I = II = True
for _ in range(20000):
    x, y = sorted(random.uniform(1/3, 2) for _ in range(2))
    I &= x + 1/x < y + 1/y; II &= math.sqrt(1 + y*y)/y < math.sqrt(1 + x*x)/x
print(I, II)  # False True
```

### Sources
- [Lesson: Polynomials and inequalities](/lessons/polynomials-inequalities)

## Q22 | mcq | Quantitative aptitude · measuring puzzles | b | m=2.5 neg=0.83
Measuring cylinders hold 1, 6, 25 and 100 litres. What is the least number of measurements needed to get exactly 298 litres of water from a tank?
- 4
- 5
- 9
- 13

### Method 1: Shortcut, overshoot and pour back
1. Draw 100 L three times (300 L), then take out 1 L twice: $300 - 2 = 298$. Five measurements. **Answer (b).**
2. Four cannot work: no four signed measures from $\{1, 6, 25, 100\}$ add to 298 (checked below).
3. 13 is the count if one only adds: $2 \times 100 + 3 \times 25 + 3 \times 6 + 5 \times 1$.

### Check it by computer
```python
from itertools import product
caps = [s*c for c in (1, 6, 25, 100) for s in (1, -1)]
print(next(k for k in range(1, 7) if any(sum(t) == 298 for t in product(caps, repeat=k))))
```

### Sources
- [Lesson: Arrangements and puzzles](/lessons/arrangements-and-puzzles)

## Q23 | mcq | Quantitative aptitude · counting solutions | b | m=2.5 neg=0.83
Weights of 1, 2, 5 and 10 kg are available (as many as needed). In how many ways can 20 kg be made if at least eight but at most eleven 1 kg weights are used?
- 7
- 8
- 9
- 10

### Method 1: Shortcut, fix the number of 1 kg weights
1. Eight 1 kg: make 12 from 2, 5, 10: $10 + 2$, $5 + 5 + 2$, $6 \times 2$: 3 ways.
2. Nine: make 11: only $5 + 3\times2$: 1 way. Ten: make 10: $10$, $5 + 5$, $5 \times 2$: 3 ways. Eleven: make 9: $5 + 2 + 2$: 1 way.
3. Total $3 + 1 + 3 + 1 = 8$. **Answer (b).**

### Check it by computer
```python
print(sum(1 for a in range(8, 12) for b in range(11) for c in range(5) for d in range(3) if a + 2*b + 5*c + 10*d == 20))
```

### Sources
- [Lesson: Counting and recurrences](/lessons/counting-and-recurrences)

## Q24 | mcq | Reasoning · spatial counting | a | m=2.5 neg=0.83
A plane cut splits a solid into two pieces, and one cut may pass through several pieces at once. Cuts are made on a solid cube and the pieces stay in place. $x_n$ is the number of pieces after $n$ cuts. If all pieces are identical after the third cut, which value is NOT possible for $x_4$?
- 16
- 12
- 8
- 5

### Method 1: Shortcut, the most four plane cuts can give is 15
1. The largest number of pieces from $n$ plane cuts of a solid is $\frac{n^3 + 5n + 6}{6}$: for $n = 4$ that is 15. So 16 is impossible. **Answer (a).**
2. 12: three perpendicular cuts give 8 equal cubes; a fourth cut through one layer of 4 adds 4.
3. 8: three parallel cuts give 4 equal slabs; a fourth cut across all of them doubles to 8. 5: a fourth parallel cut adds one slab.

### Sources
- [Lesson: Spatial reasoning](/lessons/spatial-reasoning)
- [Cake number](https://en.wikipedia.org/wiki/Cake_number)

## Q25 | mcq | Quantitative aptitude · averages | b | m=2.5 neg=0.83
A class average $x$ rises by 4 when one student's score is corrected from 0 to 100. Later another score, recorded as 81, is found to be 56. With no other corrections, the final average is $y$. Find $y - x$.
- 2
- 3
- 5
- 6

### Method 1: Shortcut, find the class size first
1. Adding 100 to the total raises the average by 4, so there are $100 / 4 = 25$ students.
2. Total change $= +100 - 25 = +75$, so the average changes by $75 / 25 = 3$. **Answer (b).**
3. 5 comes from adding the second correction instead of subtracting it.

### Sources
- [Lesson: Ratios, mixtures and averages](/lessons/ratios-mixtures-averages)

## Q26 | mcq | Comprehension · inference | b | m=2.5 neg=0.83
**Passage (Q26 to Q28), summarised.** The passage compares HMPV (human metapneumovirus) with SARS-CoV-2. SARS-CoV-2 was a new virus in 2019, so nobody had immunity. HMPV has circulated for decades and has been studied for a long time. The two belong to different virus families and differ in when they spread (seasonality), how severe they are, which groups they hit hardest and their long-term effects. HMPV usually causes milder illness, deaths are very rare, and it leaves no lasting symptoms after recovery.

Which conclusions are valid? 1. Although the two are similar viruses with somewhat different epidemiology, SARS-CoV-2 became a pandemic because it was new and people had no prior exposure. 2. Because the two affect populations in fundamentally different ways, they should not be handled the same way.
- 1 only
- 2 only
- Both 1 and 2
- Neither 1 nor 2

### Method 1: Shortcut, statement 1 calls them "similar"
1. The passage stresses that they are different viruses from different families, so the premise of statement 1 is wrong.
2. Statement 2 follows from the listed differences in severity and long-term effects. **Answer (b).**

### Sources
- [Lesson: Reading comprehension](/lessons/reading-comprehension)
- [Human metapneumovirus](https://en.wikipedia.org/wiki/Human_metapneumovirus)

## Q27 | mcq | Comprehension · author's purpose | d | m=2.5 neg=0.83
Same passage as Q26 (HMPV and SARS-CoV-2). Which reflect the writer's intent? 1. To develop methods for objective analysis of the two viruses. 2. To establish the epidemiological similarities and differences between them. 3. To give a better understanding of remedies for HMPV when studied together with SARS-CoV-2.
- 1 and 2
- 2 and 3
- 1 and 3
- None of the above

### Method 1: Shortcut, the passage informs, it does not set out a method or remedies
1. Nothing in it is about methods of analysis (1) or remedies (3).
2. It does not set out to "establish" similarities either; it simply reports how the viruses differ. **Answer (d).**

### Sources
- [Lesson: Reading comprehension](/lessons/reading-comprehension)

## Q28 | mcq | Comprehension · inference | b | m=2.5 neg=0.83
Same passage as Q26. Which inferences are logical? 1. HMPV has been studied for longer. 2. The two viruses lead to markedly different outcomes. 3. Their long-term impacts differ. 4. Seasonality is a trait the two share.
- 1 and 2 only
- 1, 2 and 3
- 3 and 4
- 1 and 3 only

### Method 1: Shortcut, statement 4 is the odd one out
1. 1: HMPV has been known for decades, SARS-CoV-2 only since 2019. 2 and 3: severity and long-term effects differ.
2. 4 is wrong: seasonality is listed among the differences. **Answer (b).**

### Sources
- [Lesson: Reading comprehension](/lessons/reading-comprehension)

## Q29 | mcq | Quantitative aptitude · maxima and minima | c | m=2.5 neg=0.83
$x, y, z$ are three different numbers from $\{2, 3, 4, 5\}$. $M$ and $N$ are the largest and smallest values of $xy + z$. Find $M - N$.
- 11
- 12
- 13
- 14

### Method 1: Shortcut, put the big pair in the product
1. Largest: $5 \times 4 + 3 = 23$. Smallest: $2 \times 3 + 4 = 10$ (better than $2 \times 4 + 3 = 11$).
2. $M - N = 13$. **Answer (c).**

### Check it by computer
```python
from itertools import permutations
v = [x*y + z for x, y, z in permutations([2, 3, 4, 5], 3)]
print(max(v) - min(v))
```

### Sources
- [Lesson: Equations, inequalities and functions](/lessons/equations-inequalities-functions)

## Q30 | mcq | Quantitative aptitude · variation | b | m=2.5 neg=0.83
$y$ is proportional to $x^2$ and $x$ is inversely proportional to $z$. When $z = \frac{7}{25}$, $x = 5$ and $y = 50$. Find $z$ when $y = 98$.
- $\frac17$
- $\frac15$
- $\frac57$
- $1$

### Method 1: Shortcut, scale step by step
1. $y \propto x^2$: $\frac{98}{50} = \frac{49}{25}$, so $x$ grows by $\frac75$: $x = 7$.
2. $x \propto \frac1z$: $z = \frac{7}{25} \times \frac57 = \frac15$. **Answer (b).**

### Sources
- [Lesson: Ratios, mixtures and averages](/lessons/ratios-mixtures-averages)

## Q31 | mcq | Comprehension · assumptions | d | m=2.5 neg=0.83
**Passage (Q31 and Q32), summarised.** India has started using AI for important tasks such as weather forecasting, pest detection and control, and raising crop yields, but so far only a few tech-savvy farmers benefit. In the US and Europe, generative AI tools already deliver precision farming at scale by combining large data sets into real-time advice. To spread AI widely in India, the passage suggests tools in Indian languages for small farmers, partnerships with AgTech firms for affordable solutions, and AI-based advisory services through government programmes.

Which assumptions are valid? 1. Farm productivity in the West rose because AI increased economies of scale. 2. Affordable AI tools in local languages can help AI reach more small farmers. 3. AI is already used for critical tasks in India, though its reach is low.
- 1, 2 and 3
- 2 only
- 1 and 3 only
- 2 and 3 only

### Method 1: Shortcut, cause is never claimed for the West
1. The passage describes Western precision farming but never says AI caused productivity growth: 1 is not assumed.
2. 2 underlies the local-language recommendation; 3 is the opening sentence. **Answer (d).**

### Sources
- [Lesson: Reading comprehension](/lessons/reading-comprehension)

## Q32 | mcq | Comprehension · detail | a | m=2.5 neg=0.83
Same passage as Q31 (AI in Indian farming). Which statements are NOT correct? 1. Tech-savvy farmers will drive future AgTech firms. 2. Government-run AI advisory services would help. 3. AI has replaced traditional farming in the US and Europe. 4. Real-time integration of large data sets is already happening.
- 1 and 3 only
- 1, 3 and 4
- 2 and 4
- 3 only

### Method 1: Shortcut, look for claims the passage never makes
1. 1: the passage only says tech-savvy farmers benefit now, not that they will drive AgTech firms. Not correct.
2. 3: precision farming at scale is not "replacing traditional farming". Not correct.
3. 2 is one of the passage's suggestions, and 4 matches its description of US and European tools. **Answer (a).**

### Sources
- [Lesson: Reading comprehension](/lessons/reading-comprehension)

## Q33 | mcq | Reasoning · ranking | d | m=2.5 neg=0.83
Ranks 1 to 5 are given to P, Q, R, S, T, one each. P is 4th, R is 1st, Q is not 5th, S is not 2nd and T is not 3rd. I: if S is 3rd, then T is 2nd. II: if Q is 3rd, then T is 5th. Which is correct?
- I only
- II only
- Both I and II
- Neither I nor II

### Method 1: Shortcut, fill the remaining ranks 2, 3, 5
1. If S is 3rd, Q and T take 2 and 5; Q cannot be 5th, so Q is 2nd and T is 5th. I is false.
2. If Q is 3rd, S and T take 2 and 5; S cannot be 2nd, so S is 5th and T is 2nd. II is false. **Answer (d).**

### Check it by computer
```python
from itertools import permutations
I, II = set(), set()
for P, Q, R, S, T in permutations(range(1, 6)):
    if P == 4 and R == 1 and Q != 5 and S != 2 and T != 3:
        if S == 3: I.add(T == 2)
        if Q == 3: II.add(T == 5)
print(I, II)  # {False} {False}
```

### Sources
- [Lesson: Arrangements and puzzles](/lessons/arrangements-and-puzzles)

## Q34 | mcq | Reasoning · arrangements | c | m=2.5 neg=0.83
Two identical rods are each divided into five equal coloured parts. The parts of one are labelled P1 to P5 and of the other Q1 to Q5, in some order. Laid side by side: P1 is level with Q3; P4 is level with Q1 or Q2; Q4 is level with P3 or P5; Q3 and Q5 are next to each other. Which are possible? I: Q3 is the middle part of its rod. II: P2 is an end part of its rod.
- I only
- II only
- Both I and II
- Neither I nor II

### Method 1: Shortcut, one example settles "possible"
1. Rod 1 positions 1 to 5: P3, P5, P1, P4, P2. Rod 2: Q4, Q5, Q3, Q1, Q2.
2. Check: P1 and Q3 at 3; P4 and Q1 at 4; Q4 and P3 at 1; Q3 (3) next to Q5 (2). All rules hold.
3. Here Q3 is in the middle and P2 at an end, so both are possible. **Answer (c).**

### Check it by computer
```python
from itertools import permutations
I = II = False
for p in permutations(range(5)):
    for q in permutations(range(5)):
        P = dict(zip(range(1, 6), p)); Q = dict(zip(range(1, 6), q))
        if P[1] == Q[3] and P[4] in (Q[1], Q[2]) and Q[4] in (P[3], P[5]) and abs(Q[3] - Q[5]) == 1:
            I |= Q[3] == 2; II |= P[2] in (0, 4)
print(I, II)
```

### Sources
- [Lesson: Arrangements and puzzles](/lessons/arrangements-and-puzzles)

## Q35 | mcq | Reasoning · grouping | b | m=2.5 neg=0.83
Seven people A to G travel in three cars X, Y, Z. A and two others go in X. Only E travels with G. C goes in Z, but B does not go in Y. A and B are not in the same car. Which are correct? I: no one travels alone. II: only D travels with F. III: only C travels with B.
- I and II only
- I and III only
- II and III only
- All three

### Method 1: Shortcut, place B first
1. B is not in Y and not with A (in X), so B is in Z with C.
2. E and G ride as a pair with nobody else, and not in X (which has three) or Z (which has B and C): they take Y.
3. D and F join A in X. Cars: X = {A, D, F}, Y = {E, G}, Z = {B, C}.
4. I true; II false (F also rides with A); III true. **Answer (b).**

### Sources
- [Lesson: Arrangements and puzzles](/lessons/arrangements-and-puzzles)

## Q36 | mcq | Reasoning · logical deduction | a | m=2.5 neg=0.83
Four statements W, X, Y, Z satisfy: if X is incorrect, so is Z; if Y is incorrect, W is correct; if W is correct, X is incorrect. Which follow? I: if X is correct, so is Y. II: if Z is correct, Y need not be correct.
- I only
- II only
- Both I and II
- Neither I nor II

### Method 1: Shortcut, use contrapositives
1. Contrapositives: Z correct ⇒ X correct; W incorrect ⇒ Y correct; X correct ⇒ W incorrect.
2. Chain: X correct ⇒ W incorrect ⇒ Y correct. So I holds.
3. Z correct ⇒ X correct ⇒ Y correct, so Y must be correct: II fails. **Answer (a).**

### Check it by computer
```python
from itertools import product
I, IIfalse = True, True
for W, X, Y, Z in product([0, 1], repeat=4):
    if (not X and Z) or (not Y and not W) or (W and X): continue
    if X and not Y: I = False
    if Z and not Y: IIfalse = False
print(I, IIfalse)  # True True: I holds, II does not
```

### Sources
- [Lesson: Propositional and first-order logic](/lessons/propositional-and-first-order-logic)

## Q37 | mcq | Quantitative aptitude · circular motion | a | m=2.5 neg=0.83
Runners X and Y start together in the same direction on a circular track at steady speeds. When X has run 7 rounds, Y has run exactly 5. Then Y turns round and runs the other way at double speed; X carries on. They stop when X completes exactly 21 rounds. How many times did they meet after starting and before stopping?
- 35
- 34
- 31
- 29

### Method 1: Shortcut, count relative laps in each phase
1. Phase 1 (time $T$): X gains $7 - 5 = 2$ laps on Y: 2 meetings (the second at the moment Y turns).
2. Phase 2: speeds 7 and 10 laps per $T$ in opposite directions, closing at 17 laps per $T$. X needs 14 more laps, which takes $2T$: $34$ meetings.
3. The 34th happens exactly when they stop (both back at the start), so it is not "before they stopped". Total $2 + 33 = 35$. **Answer (a).**

### Check it by computer
```python
from fractions import Fraction as F
m = 2 + sum(1 for k in range(1, 100) if 1 < F(15 + k, 17) < 3)   # phase 2: 17t - 15 is a whole number
print(m)
```

### Sources
- [Lesson: Time, speed and distance](/lessons/time-speed-distance)

## Q38 | mcq | Quantitative aptitude · linear equations | b | m=2.5 neg=0.83
A student answered every question of a test. Under scheme 1 (+5 for right, −2 for wrong) the score is 69; under scheme 2 (+4 for right, −1 for wrong) it is 84. How many questions were in the test?
- 99
- 81
- 84
- 79

### Method 1: Shortcut, solve for right and wrong
1. $5r - 2w = 69$ and $4r - w = 84$ give $w = 4r - 84$, so $5r - 8r + 168 = 69$: $r = 33$, $w = 48$.
2. Total $33 + 48 = 81$. **Answer (b).**

### Check it by computer
```python
print([(r, w, r + w) for r in range(200) for w in range(200) if 5*r - 2*w == 69 and 4*r - w == 84])
```

### Sources
- [Lesson: Equations, inequalities and functions](/lessons/equations-inequalities-functions)

## Q39 | mcq | Comprehension · inference | b | m=2.5 neg=0.83
**Passage (Q39 and Q40), summarised.** Under the Juvenile Justice (Care and Protection of Children) Act, 2015, a child above 16 accused of a "heinous" offence can be tried as an adult. A heinous offence is one with a minimum punishment of seven years. Offences such as culpable homicide not amounting to murder and death by negligence, common in drunken-driving cases, have no prescribed minimum, so they are not heinous. A 2021 amendment calls an offence "serious" when it has no minimum sentence but a maximum of seven years or more. Activists argue that such serious offences should not lead to transfer to the adult system.

Which conclusions are valid? 1. Only a serious offence, as defined by the revised Act, justifies moving a case to the adult system. 2. Under the 2021 amendment, a serious offence is defined by its maximum, not its minimum, sentence.
- 1 only
- 2 only
- Both 1 and 2
- Neither 1 nor 2

### Method 1: Shortcut, transfer depends on heinous offences
1. Statement 1 is wrong: transfer is tied to heinous offences, and activists argue serious offences should not lead to transfer.
2. Statement 2 restates the 2021 definition. **Answer (b).**

### Sources
- [Lesson: Reading comprehension](/lessons/reading-comprehension)
- [Juvenile Justice (Care and Protection of Children) Act, 2015](https://en.wikipedia.org/wiki/Juvenile_Justice_(Care_and_Protection_of_Children)_Act,_2015)

## Q40 | mcq | Comprehension · inference | c | m=2.5 neg=0.83
Same passage as Q39. Which are correct? 1. Under the 2015 Act, an offence with no minimum punishment cannot be heinous. 2. Under the 2021 amendment, an offence with no minimum but a maximum of seven years or more is serious.
- 1 only
- 2 only
- Both 1 and 2
- Neither 1 nor 2

### Method 1: Shortcut, both are restatements
1. Heinous needs a minimum of seven years, so no minimum means not heinous: 1 is correct.
2. 2 restates the 2021 definition. **Answer (c).**

### Sources
- [Lesson: Reading comprehension](/lessons/reading-comprehension)

## Q41 | mcq | Quantitative aptitude · speed and time | c | m=2.5 neg=0.83
An explosion happens some distance from an army camp. As soon as the camp's sensor hears it, a drone flies to the spot and its picture reaches the camp the moment it arrives. Immediately a second drone flies to the spot and also sends a picture on arrival. The pictures arrive at 5:02 PM and 5:05 PM. Drones fly at 30 m/s and sound travels at 300 m/s. When did the explosion happen?
- 4:59:00 PM
- 4:59:02 PM
- 4:58:42 PM
- 4:56:32 PM

### Method 1: Shortcut, the second drone gives the distance
1. The second drone flies from 5:02 to 5:05, that is 180 s, so the distance is $30 \times 180 = 5400$ m.
2. Sound took $5400 / 300 = 18$ s; the first drone also flew 180 s.
3. Explosion $= 5{:}02{:}00 - 180\text{ s} - 18\text{ s} = 4{:}58{:}42$ PM. **Answer (c).**
4. (a) forgets the sound delay; (d) subtracts both flights.

### Sources
- [Lesson: Time, speed and distance](/lessons/time-speed-distance)

## Q42 | mcq | Quantitative aptitude · unit digits | c | m=2.5 neg=0.83
What is the unit digit of $6^{129} \times 7^{307}$?
- 2
- 4
- 8
- 6

### Method 1: Shortcut, cycles of last digits
1. Any power of 6 ends in 6.
2. Powers of 7 end in 7, 9, 3, 1 (cycle 4). $307 = 4 \times 76 + 3$, so $7^{307}$ ends in 3.
3. $6 \times 3 = 18$: unit digit 8. **Answer (c).**

### Check it by computer
```python
print(pow(6, 129, 10) * pow(7, 307, 10) % 10)
```

### Sources
- [Lesson: Number theory and congruences](/lessons/number-theory-congruences)

## Q43 | mcq | Quantitative aptitude · percentages | b | m=2.5 neg=0.83
A person saves 10% of the salary. The salary rises by 12% and spending rises by 10%. What happens to the monthly saving?
- 20% increase
- 30% increase
- 3% decrease
- 2% decrease

### Method 1: Shortcut, take the salary as 100
1. Before: salary 100, spending 90, saving 10.
2. After: salary 112, spending 99, saving 13.
3. Saving rises from 10 to 13: a 30% increase. **Answer (b).**

### Sources
- [Lesson: Ratios, mixtures and averages](/lessons/ratios-mixtures-averages)

## Q44 | mcq | Reasoning · blood relations | d | m=2.5 neg=0.83
P has one son and one daughter. S is the mother of T and the spouse of R. Q and R are P's children. How is Q related to S?
- Q is a sister of S
- Q is a daughter of S
- Q is the mother of S
- Q is a sister of the husband of S

### Method 1: Shortcut, S is a mother, so R is the son
1. S is a mother, so S is a woman and her spouse R is P's son.
2. P's other child Q is then the daughter, R's sister: the sister of S's husband. **Answer (d).**

### Sources
- [Lesson: Arrangements and puzzles](/lessons/arrangements-and-puzzles)

## Q45 | mcq | Quantitative aptitude · powers of two | c | m=2.5 neg=0.83
How many three-digit numbers are integer powers of 2?
- 1
- 2
- 3
- 4

### Method 1: Shortcut, list them
1. $2^7 = 128$, $2^8 = 256$, $2^9 = 512$; $2^{10} = 1024$ has four digits.
2. Three numbers. **Answer (c).**

### Sources
- [Lesson: Number systems](/lessons/number-systems)

## Q46 | mcq | Comprehension · inference | c | m=2.5 neg=0.83
**Passage (Q46 and Q47), summarised.** Burning biomass and coal is a main cause of dirty air, so the fuel we use decides the fight for clean air. Bans on pet coke and coal and on diesel buses worked because viable alternatives were made available, for example an assured supply of CNG at a competitive price. The courts backed fiscal measures to keep clean fuel cheaper than dirty fuel. Now coal is banned, but natural gas is so costly that industry cannot compete.

Which inferences are correct? 1. The source of the energy we use is the key to the battle for cleaner air. 2. Bans work where the will is strong and people are convinced they serve the greater good. 3. There is judicial approval for fiscal intervention that keeps cleaner fuel affordably priced.
- 1 and 2
- 2 and 3
- 1 and 3
- 1 only

### Method 1: Shortcut, what made the bans work?
1. The passage credits viable, competitively priced alternatives, not public conviction: 2 is not supported.
2. 1 is its central claim; 3 matches the courts backing fiscal measures. **Answer (c).**

### Sources
- [Lesson: Reading comprehension](/lessons/reading-comprehension)

## Q47 | mcq | Comprehension · detail | c | m=2.5 neg=0.83
Same passage as Q46. Which statements are correct? 1. Delhi's thermal power plants had to shut down immediately. 2. A supply of CNG had to be assured when diesel vehicles were barred. 3. The Supreme Court banned coal across the National Capital Region.
- 1 and 2
- 3 only
- 2 only
- 2 and 3

### Method 1: Shortcut, only 2 is stated
1. The assured CNG supply as the alternative to diesel buses is in the passage: 2 is correct.
2. Nothing is said about thermal plants shutting at once (1) or about the Supreme Court itself banning coal across the NCR (3). **Answer (c).**

### Sources
- [Lesson: Reading comprehension](/lessons/reading-comprehension)

## Q48 | mcq | Reasoning · syllogisms | d | m=2.5 neg=0.83
Every red is blue, every blue is green and every green is yellow. Which conclusions follow? P: every blue is yellow. Q: every red is green. R: every red is yellow.
- P and Q only
- Q and R only
- P and R only
- P, Q and R

### Method 1: Shortcut, a chain of subsets
1. Red ⊆ Blue ⊆ Green ⊆ Yellow.
2. So Blue ⊆ Yellow (P), Red ⊆ Green (Q) and Red ⊆ Yellow (R) all follow. **Answer (d).**

### Sources
- [Lesson: Venn diagrams](/lessons/venn-diagrams)

## Q49 | mcq | Quantitative aptitude · counting digits | b | m=2.5 neg=0.83
How many times does the digit 5 appear when all two-digit positive integers are written out?
- 18
- 19
- 20
- 21

### Method 1: Shortcut, tens place and units place
1. Tens digit 5: 50 to 59, 10 times. Units digit 5: 15, 25, ..., 95, 9 times.
2. Total $10 + 9 = 19$ (55 is counted twice, once for each 5). **Answer (b).**

### Check it by computer
```python
print(sum(str(n).count('5') for n in range(10, 100)))
```

### Sources
- [Lesson: Counting and recurrences](/lessons/counting-and-recurrences)

## Q50 | mcq | Quantitative aptitude · average speed | d | m=2.5 neg=0.83
X cycles 6 km: the first 1 km at 5 km/h, the next 2 km at 10 km/h and the last 3 km at 4 km/h. Y covers the same three stretches at 4, 10 and 5 km/h. They start together. How many minutes earlier does Y finish?
- 3
- 4
- 5
- 6

### Method 1: Shortcut, add the times
1. X: $\frac15 + \frac{2}{10} + \frac34 = \frac{23}{20}$ h $= 69$ min.
2. Y: $\frac14 + \frac{2}{10} + \frac35 = \frac{21}{20}$ h $= 63$ min.
3. Y finishes 6 minutes earlier. **Answer (d).**

### Check it by computer
```python
from fractions import Fraction as F
print((F(1, 5) + F(2, 10) + F(3, 4) - F(1, 4) - F(2, 10) - F(3, 5)) * 60)
```

### Sources
- [Lesson: Time, speed and distance](/lessons/time-speed-distance)

## Q51 | mcq | Reasoning · weighing puzzles | a | m=2.5 neg=0.83
Seven identical-looking cubes: six weigh the same and one is lighter. Using a two-pan balance, what is the least number of weighings that finds the light cube for certain?
- 2
- 3
- 4
- 1

### Method 1: Shortcut, each weighing has three outcomes
1. Weigh 3 against 3. If they balance, the seventh cube is light (done in 1).
2. Otherwise take the lighter three and weigh 1 against 1: the lighter one, or the third if they balance.
3. Two weighings always suffice, and one cannot separate 7 cases (one weighing gives at most 3 outcomes). **Answer (a).**

### Sources
- [Lesson: Arrangements and puzzles](/lessons/arrangements-and-puzzles)
- [Balance puzzle](https://en.wikipedia.org/wiki/Balance_puzzle)

## Q52 | mcq | Comprehension · main idea | c | m=2.5 neg=0.83
**Passage (Q52 and Q53), summarised.** Earlier customer-service technologies, such as email and irritating telephone menus, raised fears of job losses that never came true. AI may be different. If it is, the effects could still be good: human agents could spend less time handling angry customers and more on creative, rewarding work, such as using customer feedback to improve products and services.

Which statement best reflects the passage's view?
- If AI takes over customer service, no work will be left for humans.
- Voice menus and email could not make people redundant to the extent AI might.
- The value of human work affected by AI could rise if people are moved to more fulfilling tasks.
- AI is the first technology in customer service to raise fears of replacing workers.

### Method 1: Shortcut, the passage ends on hope
1. Its conclusion is that people freed by AI could do creative, rewarding work: that is (c). **Answer (c).**
2. (a) contradicts this; (b) is only a side comparison; (d) is false, since earlier technologies raised the same fears.

### Sources
- [Lesson: Reading comprehension](/lessons/reading-comprehension)

## Q53 | mcq | Comprehension · inference | d | m=2.5 neg=0.83
Same passage as Q52. Which conclusions are correct? 1. New customer-service technology has repeatedly raised fears of job losses. 2. Often, instead of jobs being lost, new ways of engaging customers open up. 3. Technology inevitably causes stress.
- 1 and 3
- 2 only
- 3 only
- 1 and 2

### Method 1: Shortcut, statement 3 is too strong
1. 1: email and phone menus both raised such fears. 2: the feared losses did not happen and human work shifted to better tasks.
2. 3 ("inevitably causes stress") appears nowhere. **Answer (d).**

### Sources
- [Lesson: Reading comprehension](/lessons/reading-comprehension)

## Q54 | mcq | Comprehension · inference | c | m=2.5 neg=0.83
**Passage (Q54 and Q55), summarised.** (A literary extract about the farmer Hori.) Cattle from nearby villages had come to the common grazing ground while the air was still cool. Hori thought of resting a little, since the hot loo wind would torment him for the rest of the day. Several farmers had offered a good price to lease this strip of land, but Rai Sahib refused: it was meant for grazing and would not be given up at any price. A selfish zamindar would have taken the money and let the cattle fend for themselves, but Rai Sahib held to the old values and believed a landlord who did not care for his tenants was hardly a decent person.

Which conclusions are correct? 1. All landlords have some goodness in them. 2. A village's common grazing ground is meant for that village's cattle. 3. Landlords who believe in tradition tend to care more for their tenants. 4. Winds later in the day are cooler after the hot winds of the morning.
- 1 and 3
- 2 and 4
- 3 only
- 2 only

### Method 1: Shortcut, check each against the extract
1. 1 is contradicted by the mention of selfish zamindars. 2 is contradicted: cattle came from nearby villages too.
2. 4 reverses the extract: the morning is cool and the loo will blow for the rest of the day.
3. 3 matches the closing contrast between Rai Sahib's old values and selfish zamindars. **Answer (c).**

### Sources
- [Lesson: Reading comprehension](/lessons/reading-comprehension)

## Q55 | mcq | Comprehension · detail | d | m=2.5 neg=0.83
Same passage as Q54. Which statements are NOT correct? 1. Rai Sahib's land was not used for farming. 2. Rai Sahib was as greedy as other landlords. 3. It cannot be said that leasing the land would have earned him money. 4. Rai Sahib valued his tenants and protected their livelihoods.
- 1 and 2 only
- 1 and 3 only
- 3 and 4
- 1, 2 and 3

### Method 1: Shortcut, test each statement
1. 1: the extract speaks only of this grazing strip, not all his land, so 1 cannot be said: not correct.
2. 2 is the opposite of the extract. 3 is wrong because farmers offered a good price, so leasing would have earned money.
3. 4 is the extract's view of him, so it is correct. Not correct: 1, 2 and 3. **Answer (d).**

### Sources
- [Lesson: Reading comprehension](/lessons/reading-comprehension)

## Q56 | mcq | Reasoning · directions | d | m=2.5 neg=0.83
Facing east, a person walks 4 km, turns right and walks 3 km, turns left and walks 2 km, then turns left and walks 3 km. How far is the person from the start (shortest distance), and which way is the person facing?
- 12 km, East
- 6 km, East
- 8 km, North
- 6 km, North

### Method 1: Shortcut, track coordinates
1. East 4: $(4, 0)$. Right turn means south 3: $(4, -3)$. Left means east 2: $(6, -3)$. Left means north 3: $(6, 0)$.
2. Distance 6 km, facing north. **Answer (d).**

### Sources
- [Lesson: Spatial reasoning](/lessons/spatial-reasoning)

## Q57 | mcq | Quantitative aptitude · sequences | d | m=2.5 neg=0.83
In a sequence each term after the first two is the sum of the two before it. The first two terms are 4 and 7. What is the 6th term?
- 29
- 37
- 43
- 47

### Method 1: Shortcut, write it out
1. 4, 7, 11, 18, 29, 47. **Answer (d).**
2. 29 is the 5th term, a common slip.

### Sources
- [Lesson: Counting and recurrences](/lessons/counting-and-recurrences)

## Q58 | mcq | Quantitative aptitude · ratios | b | m=2.5 neg=0.83
In company A the ratio of male to female workers is 13 : 10, and in company B it is 7 : 5. Both have the same number of female workers. Find the ratio of total workers in A to B.
- 24 : 23
- 23 : 24
- 18 : 17
- 27 : 18

### Method 1: Shortcut, make the female parts equal
1. Take 50 women in each (LCM of 10 and 5). A: 65 men, total 115. B: 70 men, total 120.
2. $115 : 120 = 23 : 24$. **Answer (b).**

### Sources
- [Lesson: Ratios, mixtures and averages](/lessons/ratios-mixtures-averages)

## Q59 | mcq | Quantitative aptitude · HCF and LCM | c | m=2.5 neg=0.83
For two distinct positive integers, the product of their HCF and LCM equals the cube of one of them. I: their difference is even. II: one of them is a perfect square. Which must be true?
- I only
- II only
- Both I and II
- Neither I nor II

### Method 1: Shortcut, HCF times LCM is the product
1. $\text{HCF} \times \text{LCM} = ab$. If $ab = a^3$ then $b = a^2$.
2. $b = a^2$ is a perfect square (II), and $a^2 - a = a(a - 1)$ is a product of consecutive integers, so even (I). **Answer (c).**

### Check it by computer
```python
import math
I = II = True
for a in range(1, 200):
    for b in range(1, 200):
        if a != b and math.gcd(a, b) * (a*b // math.gcd(a, b)) in (a**3, b**3):
            I &= (a - b) % 2 == 0; II &= any(math.isqrt(t)**2 == t for t in (a, b))
print(I, II)
```

### Sources
- [Lesson: Number theory and congruences](/lessons/number-theory-congruences)

## Q60 | mcq | Quantitative aptitude · divisibility | d | m=2.5 neg=0.83
$x$ and $y$ are digits and the seven-digit number $4x5y790$ is divisible by 11. What is the remainder when $x + y$ is divided by 11?
- 1
- 3
- 5
- 7

### Method 1: Shortcut, alternating digit sum
1. From the right, digits in odd places: $0, 7, 5, 4$ (sum 16); in even places: $9, y, x$ (sum $9 + x + y$).
2. Divisible by 11 means $16 - (9 + x + y) = 7 - (x + y)$ is a multiple of 11, so $x + y \equiv 7 \pmod{11}$. **Answer (d).**

### Check it by computer
```python
print({(x + y) % 11 for x in range(10) for y in range(10) if int(f'4{x}5{y}790') % 11 == 0})
```

### Sources
- [Lesson: Number theory and congruences](/lessons/number-theory-congruences)

## Q61 | mcq | Comprehension · inference | c | m=2.5 neg=0.83 note="Some coaching keys give (a); UPSC's provisional key gives (c)."
**Passage (Q61 and Q62), summarised.** Perhaps it was the sunshine, the Wimbledon treats, Flavio Cobolli's errors against Novak Djokovic, or simply being 64 late in a very public life: either way, the actor Hugh Grant deserves sympathy. Sitting in the Royal Box among smart, well-rested spectators at a men's singles quarterfinal, he quietly fell asleep. The writer cheers this as an unexpected winning shot: a graceful case for surrender, not to laziness but to limits, putting the body's quiet wisdom above society's endless demand for measurable performance. The tennis was the main event, but for the chronically sleep-deprived Grant became a leading man of rest rather than action.

Which statements are correct? 1. Radical action can also take the form of mild surrender against what society expects. 2. Giving in to one's limits, given age and other factors, should not be confused with laziness. 3. "Leading man" usually means the lead actor of a film; here Grant plays a hero of rest, not of action.
- 1 and 2 only
- 2 and 3 only
- 1, 2 and 3
- 3 only

### Method 1: Shortcut, each statement restates a line
1. 1: the nap is presented as a quietly bold act of surrender against performance culture.
2. 2: "not to laziness, but to limits".
3. 3: the closing line twists "leading man" from action hero to a figure of rest. All three. **Answer (c).**
4. Keys that chose (a) argued the nap was not a performance; the provisional key accepts the reading of the metaphor in 3.

### Sources
- [Lesson: Reading comprehension](/lessons/reading-comprehension)

## Q62 | mcq | Comprehension · detail | b | m=2.5 neg=0.83
Same passage as Q61. Which statements are correct? 1. Grant was watching the men's semifinal between Cobolli and Djokovic. 2. "Unexpected ace" is a tennis term used to show disapproval of napping. 3. Grant places the wisdom of his body above the demands of society.
- 1 and 2
- 3 only
- 2 and 3
- 2 only

### Method 1: Shortcut, check the facts
1. 1 is wrong: it was a quarterfinal.
2. 2 is wrong: the writer praises the nap; the "ace" is a compliment.
3. 3 is the passage's own point. **Answer (b).**

### Sources
- [Lesson: Reading comprehension](/lessons/reading-comprehension)

## Q63 | mcq | Comprehension · inference | a | m=2.5 neg=0.83
**Passage (Q63 and Q64), summarised.** Convergence theory explains how countries close the gap in labour productivity with the technology leader. It splits each economic era into three phases (breakaway, catch-up, fine-tuning) and economies into two groups (leaders and followers). An era starts with a new technology: scavenging about three million years ago, hunting about one million years ago, farming about 12,000 years ago and industry a little over 200 years ago. In breakaway, leaders' (such as Western Europe and North America in the industrial era) income per head rises while followers' stays unchanged. In catch-up, followers adopt the technology and narrow the gap. In fine-tuning, everyone squeezes the last gains from a largely exhausted technology, and incomes per head become similar.

Which conclusions are correct? 1. In breakaway, economic progress is slow for followers. 2. In catch-up, leaders stagnate, so followers close the gap. 3. In fine-tuning, the technology is more or less exhausted and leaders and followers extract leftover benefits, reaching similar incomes. 4. Industrial technology followed scavenging, which preceded hunting, which was followed by farming.
- 3 and 4 only
- 1, 2, 3 and 4
- 1 and 2 only
- 2, 3 and 4 only

### Method 1: Shortcut, watch the exact words
1. 1: followers' income is "unchanged", not slowly rising. Wrong.
2. 2: the passage never says leaders stagnate. Wrong.
3. 3 restates fine-tuning. 4, read carefully, keeps the order scavenging, hunting, farming, industry. **Answer (a).**

### Sources
- [Lesson: Reading comprehension](/lessons/reading-comprehension)
- [Convergence (economics)](https://en.wikipedia.org/wiki/Convergence_(economics))

## Q64 | mcq | Comprehension · detail | b | m=2.5 neg=0.83 note="Some coaching keys give (c); UPSC's provisional key gives (b)."
Same passage as Q63. Which statements are correct? 1. The convergence model divides nations into three phases of economic progress. 2. At the heart of the theory is closing the gap between labour and productivity. 3. Technology leaders typically reach each economic era earlier. 4. The period covered by the theory, as described, is 4,012,200 years.
- 2 and 4
- 2 and 3
- 3 only
- 1, 3 and 4

### Method 1: Shortcut, rule out 1 and 4
1. 1 is wrong: the phases divide eras, while nations are split into leaders and followers.
2. 4 is a trap: 4,012,200 is the sum of the dates; the span is about three million years.
3. 3 follows: leaders gain first in breakaway, followers adopt later.
4. 2 is UPSC's reading of "closing the labour-productivity gap". **Answer (b).** (Keys that chose (c) read 2 literally as a gap between labour and productivity.)

### Sources
- [Lesson: Reading comprehension](/lessons/reading-comprehension)

## Q65 | mcq | Quantitative aptitude · mixtures | a | m=2.5 neg=0.83
Alloy P is 20% copper and 80% zinc by weight; alloy Q is 60% copper and 40% zinc. They are mixed to make alloy R with equal weights of copper and zinc. In what ratio are P and Q mixed?
- 1 : 3
- 3 : 1
- 2 : 3
- 3 : 2

### Method 1: Shortcut, alligation on copper
1. R must be 50% copper. P is 30 points below, Q is 10 points above.
2. P : Q $= 10 : 30 = 1 : 3$. **Answer (a).**

### Check it by computer
```python
print([(p, q) for p in range(1, 5) for q in range(1, 5) if 20*p + 60*q == 50*(p + q)])
```

### Sources
- [Lesson: Ratios, mixtures and averages](/lessons/ratios-mixtures-averages)

## Q66 | mcq | Quantitative aptitude · digits | b | m=2.5 neg=0.83
A is a two-digit number with different digits, and B is A with its digits reversed. A > B and A − B is a multiple of 27. How many such A are there?
- 6
- 9
- 12
- 18

### Method 1: Shortcut, A − B is 9 times the digit difference
1. With digits $a > b$: $A - B = 9(a - b)$, a multiple of 27 when $a - b = 3, 6$ or $9$.
2. B must also be a two-digit number, so $b \ge 1$: $a - b = 3$ gives 6 numbers (41, 52, ..., 96), $a - b = 6$ gives 3 (71, 82, 93), and $a - b = 9$ gives none.
3. Total 9. **Answer (b).** (Allowing $b = 0$ would add 30, 60, 90 and give 12, the trap.)

### Check it by computer
```python
print(sum(1 for A in range(10, 100) if A % 10 and A // 10 != A % 10 and A > int(str(A)[::-1]) and (A - int(str(A)[::-1])) % 27 == 0))
```

### Sources
- [Lesson: Number systems](/lessons/number-systems)

## Q67 | mcq | Reasoning · coding | b | m=2.5 neg=0.83
In a code, ZERO is written ADSN. How is STOP written?
- SPOT
- TSPO
- TSOP
- POST

### Method 1: Shortcut, alternate +1 and −1
1. Z→A (+1), E→D (−1), R→S (+1), O→N (−1).
2. S→T, T→S, O→P, P→O: TSPO. **Answer (b).**

### Sources
- [Lesson: Arrangements and puzzles](/lessons/arrangements-and-puzzles)

## Q68 | mcq | Quantitative aptitude · linear Diophantine equations | a | m=2.5 neg=0.83
Tiles of 3 ft × 3 ft, 3 ft × 7 ft and 3 ft × 11 ft are used, unbroken, to cover a 3 ft × 100 ft strip exactly. If $x$ and $y$ are the largest and smallest possible numbers of tiles, find $x - y$.
- 20
- 12
- 10
- 7

### Method 1: Shortcut, reduce to lengths
1. Need $3a + 7b + 11c = 100$. Most tiles: as many 3s as possible: $31 \times 3 + 7 = 100$, so $x = 32$.
2. Fewest: as many 11s as possible: $8 \times 11 + 4 \times 3 = 100$, so $y = 12$.
3. $x - y = 20$. **Answer (a).**

### Check it by computer
```python
n = [a + b + c for a in range(34) for b in range(15) for c in range(10) if 3*a + 7*b + 11*c == 100]
print(max(n), min(n), max(n) - min(n))
```

### Sources
- [Lesson: Number theory and congruences](/lessons/number-theory-congruences)

## Q69 | mcq | Quantitative aptitude · speed and time | a | m=2.5 neg=0.83
A train must travel 800 km. A minor accident halves its current speed; a mechanical defect cuts its current speed to one-fourth. It has the accident after 200 km and the defect 400 km later. Had the defect come after 200 km and the accident 400 km later, it would have taken 4 more hours. Find the original speed in km/h.
- 200
- 190
- 150
- 100

### Method 1: Shortcut, only the middle stretch differs
1. Actual: 200 km at $v$, 400 km at $\frac v2$, 200 km at $\frac v8$. Other order: 200 km at $v$, 400 km at $\frac v4$, 200 km at $\frac v8$.
2. The difference is in the middle 400 km: $\frac{1600}{v} - \frac{800}{v} = \frac{800}{v} = 4$, so $v = 200$. **Answer (a).**
3. Applying each cut to the original speed (not the current one) leads to the trap 100.

### Check it by computer
```python
for v in (200, 190, 150, 100):
    print(v, (200/v + 400/(v/4) + 200/(v/8)) - (200/v + 400/(v/2) + 200/(v/8)))
```

### Sources
- [Lesson: Time, speed and distance](/lessons/time-speed-distance)

## Q70 | mcq | Data interpretation · weighted scores | a | m=2.5 neg=0.83
Candidates are scored on three components weighted 0.2, 0.3 and 0.5. Scores (components 1, 2, 3): candidate 1: 5, 4, 6; candidate 2: 4, 6, 5; candidate 3: 3, 2, 8; candidate 4: 9, 4, 3; candidate 5: 8, 8, 2. Exactly three are to be selected. What is the cut-off score?
- 5.1
- 5.2
- 5.3
- 5.4

### Method 1: Shortcut, compute and sort
1. Weighted scores: 5.2, 5.1, 5.2, 4.5, 5.0.
2. The top three are 5.2, 5.2 and 5.1, so the cut-off is 5.1. **Answer (a).**

### Check it by computer
```python
s = {1: (5, 4, 6), 2: (4, 6, 5), 3: (3, 2, 8), 4: (9, 4, 3), 5: (8, 8, 2)}
print(sorted(round(0.2*a + 0.3*b + 0.5*c, 2) for a, b, c in s.values())[-3:])
```

### Sources
- [Lesson: Data interpretation](/lessons/data-interpretation)

## Q71 | mcq | Reasoning · relationships between statements | d | m=2.5 neg=0.83
Three statements. S1: given climate change, protecting the environment is an existential necessity. S2: there is no scientific consensus on how much humans contribute to climate change. S3: environmental activism includes alarmism and extremism, which climate-change deniers focus on. Which relationships are correct? 1. S3 counters S1. 2. S3 is unconnected to S1 and S2. 3. S2 could explain S3.
- 2 and 3 only
- 1, 2 and 3
- 1 and 2 only
- 3 only

### Method 1: Shortcut, ask what each statement attacks
1. S3 criticises how some activists argue; it does not deny that protecting the environment is necessary, so it does not counter S1. Relationship 1 is wrong.
2. S3 is clearly connected to the climate debate in S1 and S2, so relationship 2 is wrong.
3. If the human share is uncertain (S2), exaggerated claims (alarmism) become possible and give deniers a target, so S2 can explain S3. **Answer (d).**

### Sources
- [Lesson: Propositional and first-order logic](/lessons/propositional-and-first-order-logic)

## Q72 | mcq | Interpersonal skills · communication styles | b | m=2.5 neg=0.83
Match the relationship with the usual communication type.

| Relationship | Communication type |
|---|---|
| A. Cricket captain and team members | 1. Informal and firm |
| B. Judge and lawyers in court | 2. Informal and open-ended |
| C. Vice Chancellor and Deputy Registrar | 3. Formal and open-ended |
| D. Peers and co-workers | 4. Formal and firm |

- A-1, B-3, C-4, D-2
- A-1, B-4, C-3, D-2
- A-2, B-4, C-3, D-1
- A-2, B-3, C-4, D-1

### Method 1: Shortcut, fix the two easy ones
1. A judge in court: formal and binding, so B-4. Peers: informal and open, so D-2. Only (b) has both.
2. Check the rest: a team is friendly but the captain's calls must be followed (A-1); university administration is formal but consultative (C-3). **Answer (b).**

### Sources
- [Organizational communication](https://en.wikipedia.org/wiki/Organizational_communication)

## Q73 | mcq | Interpersonal skills · tools of communication | c | m=2.5 neg=0.83
Match the tool with its purpose.

| Tool | Purpose |
|---|---|
| A. Memorandum | 1. To record decisions |
| B. Flyer | 2. To inform confidentially |
| C. Bcc | 3. To intimate a directive |
| D. Minutes | 4. To spread non-targeted information |

- A-1, B-4, C-2, D-3
- A-1, B-2, C-4, D-3
- A-3, B-4, C-2, D-1
- A-3, B-2, C-4, D-1

### Method 1: Shortcut, minutes record decisions
1. Minutes are the record of a meeting's decisions: D-1, leaving (c) or (d).
2. Bcc hides recipients, so it informs confidentially (C-2); a flyer goes to anyone (B-4); a memo conveys an internal instruction (A-3). **Answer (c).**

### Sources
- [Blind carbon copy](https://en.wikipedia.org/wiki/Blind_carbon_copy)
- [Minutes](https://en.wikipedia.org/wiki/Minutes)

## Q74 | mcq | Interpersonal skills · conflict resolution | c | m=2.5 neg=0.83
Which directives would best resolve interpersonal conflict in a culturally diverse office? 1. Ask staff to practise the cultural activities of other groups. 2. Let conflicts settle naturally. 3. Encourage staff to seek one another's perspectives.
- 1 and 3
- 2 only
- 3 only
- 2 and 3

### Method 1: Shortcut, pick the respectful, active option
1. 1 forces people into others' customs, which can create new friction; 2 avoids the problem.
2. 3 builds understanding without forcing anyone. **Answer (c).**

### Sources
- [Conflict resolution](https://en.wikipedia.org/wiki/Conflict_resolution)

## Q75 | mcq | Interpersonal skills · barriers to communication | d | m=2.5 neg=0.83
Match the barrier with an example.

| Barrier | Example |
|---|---|
| A. Semantic | 1. Lack of feedback |
| B. Cognitive | 2. Misunderstanding the meaning of a word |
| C. Organisational | 3. Fear of social stigma |
| D. Affective | 4. Information overload |

- A-3, B-1, C-4, D-2
- A-3, B-4, C-1, D-2
- A-2, B-1, C-4, D-3
- A-2, B-4, C-1, D-3

### Method 1: Shortcut, semantic means meaning
1. Semantic barriers are about meaning: A-2, leaving (c) or (d).
2. Affective means feelings: D-3. Cognitive load is information overload: B-4. Organisational structure that gives no feedback: C-1. **Answer (d).**

### Sources
- [Communication](https://en.wikipedia.org/wiki/Communication)

## Q76 | mcq | Interpersonal skills · survey design | c | m=2.5 neg=0.83
You must design a questionnaire, filled in on location by visitors, for a report on whether a family-oriented holiday resort near a mountain lake is feasible. Which heads should it include? 1. Size of family. 2. Budget. 3. Number of earners in the family. 4. Food allergies and dietary restrictions.
- 1 and 3
- 1, 2 and 4
- 1 and 2 only
- 2 and 3

### Method 1: Shortcut, feasibility needs demand and spending power
1. Family size shapes the kind and number of rooms; budget shows what visitors will pay. Both are needed.
2. Number of earners adds nothing once the budget is known; allergies matter for running a resort, not for deciding whether to build it. **Answer (c).**

### Sources
- [Feasibility study](https://en.wikipedia.org/wiki/Feasibility_study)

## Q77 | mcq | Interpersonal skills · business letters | d | m=2.5 neg=0.83
About circular letters, which statements are correct? 1. They are usually addressed to a group of people. 2. Non-standard, customised content is typical of them. 3. They are used to tell employees about their appraisals and increments. 4. They are less cost-effective than personalised letters to specific recipients.
- 1 and 2
- 2 and 4
- 1, 3 and 4
- 1 only

### Method 1: Shortcut, a circular is one standard message to many
1. 1 is the definition of a circular.
2. Because it is the same text for everyone, it is standard (2 false) and cheap (4 false). Appraisals are confidential and sent individually (3 false). **Answer (d).**

### Sources
- [Business letter](https://en.wikipedia.org/wiki/Business_letter)

## Q78 | mcq | Quantitative aptitude · partnership | a | m=2.5 neg=0.83
A, B and C start a business. A puts in one-third of the capital for one-third of the time, B one-fourth of the capital for one-fourth of the time, and C the rest of the capital for the whole time. Out of a profit of Rs 17,000, how much does C get?
- Rs 12,000
- Rs 10,000
- Rs 12,500
- Rs 10,750

### Method 1: Shortcut, capital times time
1. Shares: A $\frac13 \cdot \frac13 = \frac19$, B $\frac14 \cdot \frac14 = \frac1{16}$, C $\left(1 - \frac13 - \frac14\right) \cdot 1 = \frac5{12}$.
2. Multiply by 144: $16 : 9 : 60$, total 85 parts of Rs 200 each.
3. C gets $60 \times 200 =$ Rs 12,000. **Answer (a).**

### Check it by computer
```python
from fractions import Fraction as F
print(F(5, 12) / (F(1, 9) + F(1, 16) + F(5, 12)) * 17000)
```

### Sources
- [Lesson: Ratios, mixtures and averages](/lessons/ratios-mixtures-averages)

## Q79 | mcq | Quantitative aptitude · replacement | b | m=2.5 neg=0.83
A container holds 10 litres of chemical A. One litre is removed and replaced by one litre of chemical B (they do not react). Then one litre of the mixture is removed and replaced by one litre of B, and this is done once more. About what percentage of the liquid is now B?
- 25
- 27
- 29
- 31

### Method 1: Shortcut, A shrinks by 0.9 each time
1. Three replacements in all: A left $= 10 \times 0.9^3 = 7.29$ L.
2. B $= 10 - 7.29 = 2.71$ L, about 27%. **Answer (b).**
3. 31% is impossible: only 3 L of B were ever poured in.

### Check it by computer
```python
A = 10.0
for _ in range(3):
    A -= A / 10
print(round(100 * (10 - A) / 10, 2))
```

### Sources
- [Lesson: Ratios, mixtures and averages](/lessons/ratios-mixtures-averages)

## Q80 | mcq | Reasoning · inequalities | d | m=2.5 neg=0.83
A delivery boy earns Rs 5 per delivery plus Rs 2 per kilometre travelled in the day. He wants to earn more than Rs 500 a day but not travel more than 100 km. Which number of deliveries would definitely meet his target?
- 80
- 85
- 90
- The question cannot be answered due to insufficient data

### Method 1: Shortcut, "definitely" means the worst case
1. Earnings $= 5d + 2k$ with $0 \le k \le 100$. The distance is not given, so take the worst case $k$ small.
2. With $k$ near 0 he needs $5d > 500$, that is more than 100 deliveries. None of 80, 85, 90 is certain to work, and the data do not fix $k$. **Answer (d).**

### Sources
- [Lesson: Equations, inequalities and functions](/lessons/equations-inequalities-functions)
