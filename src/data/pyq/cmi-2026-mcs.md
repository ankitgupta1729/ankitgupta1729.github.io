---
id: cmi-2026-mcs
exam: cmi
year: 2026
subject: Computer Science (M.Sc./Ph.D.)
title: CMI 2026, M.Sc./Ph.D. Computer Science entrance
paper: https://www.cmi.ac.in/admissions/sample-qp/pgcs2026.pdf
source: official
status: verified
key: Checked against CMI's own solutions (https://www.cmi.ac.in/admissions/sample-qp/pgcs2026-solutions.pdf); every Part A answer and every final result in Parts B and C agrees with them.
marking: 3 hours, 100 marks. Part A has 10 multiple-choice questions at 3 marks each (some have more than one right option; you must mark all the right ones and no wrong one; no partial credit and no negative marks). Part B has 3 long questions at 10 marks each. Part C has 8 long questions at 10 marks each, of which the best 4 count.
notes: Exam held on 2 May 2026. Questions are restated in our own words; open the official paper for the exact wording and figures. The long answers here are model solutions written by us; CMI's own solutions are linked above.
---

## A1 | mcq | Logical reasoning · seating arrangement | c | m=3 part=A
Six people A, B, C, D, E, F sit at a round table with six equally spaced seats. A sits directly opposite D; B is not next to A; C sits immediately to the right of B; E sits next to D. Who sits directly opposite C?
- B
- D
- E
- F

### Method 1: Shortcut, fix A and D, then B has only one pair of seats
1. Number the seats 0 to 5 round the table and put A in seat 0. Then D is in seat 3 (opposite).
2. B is not next to A, so B is not in 1 or 5; seat 3 is taken, so B is in 2 or 4.
3. C sits on one particular side of B. Seat 3 is taken by D, so only one choice of B leaves C's seat free: under one reading of "right" it is B in 2 with C in 1, under the other it is the mirror image, B in 4 with C in 5.
4. E must be next to D, so E takes the free one of seats 2 and 4. F takes the last seat, which is next to A.
5. In the first case E is in 4, opposite C in 1; in the mirror case E is in 2, opposite C in 5. Either way **answer (c): E.**

### Method 2: Why the other options fail
1. B is always next to C, so it can't be opposite C. D is opposite A, not C.
2. F always ends up opposite B (seat 5 against 2, or seat 1 against 4), so F is not opposite C either.

### Check it by computer
```python
import itertools
ans = set()
for conv in (1, -1):              # "right" clockwise or anticlockwise
    for p in itertools.permutations(range(6)):
        s = dict(zip("ABCDEF", p))
        adj = lambda x, y: (x - y) % 6 in (1, 5)
        if s["A"] == 0 and s["D"] == 3 and not adj(s["A"], s["B"]) \
           and s["C"] == (s["B"] + conv) % 6 and adj(s["E"], s["D"]):
            ans |= {k for k, v in s.items() if v == (s["C"] + 3) % 6}
print(ans)  # {'E'}
```

### Sources
- [Lesson: Arrangements and puzzles](/lessons/arrangements-and-puzzles)
- [CMI admissions: syllabus and past papers](https://www.cmi.ac.in/admissions/syllabus.php)

## A2 | mcq | Logical reasoning · inference | d | m=3 part=A
At a party three rules hold. (1) If both dumb charades and musical chairs are played, Dhruva leaves. (2) If Abhay does not dance or Bharat does not juggle (or both), Dhruva leaves. (3) If Abhay dances and Bharat juggles, everyone gets free chocolate. Mahesh, a guest, did not get free chocolate, and musical chairs was played. What follows for certain?
- Dumb charades was not played.
- Abhay did not dance.
- Bharat did not juggle.
- Dhruva left the party.

### Method 1: Shortcut, contrapositive of rule 3, then rule 2
1. "Everyone gets chocolate" is false, because Mahesh got none. By the contrapositive of rule 3, it is not true that Abhay danced and Bharat juggled.
2. So Abhay did not dance or Bharat did not juggle. That is exactly the condition of rule 2, so Dhruva left. **Answer (d).**

### Method 2: Why (a), (b), (c) don't follow
1. (a): the rules only say what happens if both games are played; dumb charades may well have been played, and Dhruva leaving is consistent with that.
2. (b) and (c): we only know that at least one of "Abhay didn't dance", "Bharat didn't juggle" holds. Either could be the true one, so neither is forced on its own.

### Sources
- [Lesson: Propositional and first-order logic](/lessons/propositional-and-first-order-logic)
- [Contraposition](https://en.wikipedia.org/wiki/Contraposition)

## A3 | mcq | Probability · expectation | b | m=3 part=A
An exam has 100 multiple-choice questions, each with 4 options of which exactly one is right. A student knows the answers to 80% of the questions and picks an option uniformly at random on the rest. What is the expected number of correct answers?
- 82
- 85
- 90
- 95

### Method 1: Shortcut, linearity of expectation
1. 80 questions are known, so they give 80 correct answers for sure.
2. Each of the other 20 is right with probability $1/4$, contributing $20 \times \frac14 = 5$ on average.
3. Total $80 + 5 = 85$. **Answer (b).**

### Method 2: Why the others are tempting
1. 82 or 90 come from using the wrong guessing chance (1/10 or 1/2); 95 assumes three in four guesses are right. Only $1/4$ matches four options.

### Check it by computer
```python
from fractions import Fraction
print(80 + 20 * Fraction(1, 4))  # 85
```

### Sources
- [Lesson: Random variables and distributions](/lessons/random-variables-and-distributions)
- [Linearity of expectation](https://en.wikipedia.org/wiki/Expected_value#Properties)

## A4 | mcq | Probability · Bayes' theorem | d | m=3 part=A
A test has 100 questions with 5 options each, exactly one right. A student knows the answers to 40 questions and guesses uniformly at random on the other 60. One question is picked uniformly at random and the student answers it correctly. What is the probability that the student actually knew the answer?
- 2/5
- 5/13
- 13/25
- 10/13

### Method 1: Shortcut, count the expected correct answers
1. On average the student gets 40 right by knowing and $60 \times \frac15 = 12$ right by guessing: 52 correct answers.
2. Of those 52, 40 come from knowing. So the chance is $40/52 = 10/13$. **Answer (d).**

### Method 2: Bayes' theorem
1. $P(\text{know}) = 2/5$, $P(\text{correct} \mid \text{know}) = 1$, $P(\text{correct} \mid \text{guess}) = 1/5$.
2. $P(\text{correct}) = \frac25 + \frac35 \cdot \frac15 = \frac{13}{25}$.
3. $P(\text{know} \mid \text{correct}) = \frac{2/5}{13/25} = \frac{10}{13}$. Option (a) is the prior $P(\text{know})$, and (c) is $P(\text{correct})$: both are traps.

### Check it by computer
```python
from fractions import Fraction as F
p = F(2, 5)
print(p / (p + (1 - p) * F(1, 5)))  # 10/13
```

### Sources
- [Lesson: Conditional probability and Bayes](/lessons/conditional-probability-bayes)
- [Bayes' theorem](https://en.wikipedia.org/wiki/Bayes%27_theorem)

## A5 | msq | Logical reasoning · counting and pigeonhole | a;b | m=3 part=A
1000 candidates take a test of 50 questions, each worth 2 marks with no partial credit, so scores lie in $\{0, 1, \dots, 100\}$. Only 10 candidates scored 80 or more. Let $n_i$ be the number of candidates with score $i$. Which of these situations are possible?
- $n_0 = 100$
- $n_i = 0$ for every odd $i$
- $n_i < 25$ for every $i$
- $n_i = 0$ for at most 30 values of $i$

### Method 1: Shortcut, every score is even
1. Each question gives 0 or 2, so every score is even. Hence $n_i = 0$ for all 50 odd $i$: (b) always holds, so it is possible.
2. That already gives 50 values of $i$ with $n_i = 0$, more than 30, so (d) is impossible.
3. (c): 990 candidates scored below 80, i.e. one of the 40 even scores $0, 2, \dots, 78$. With fewer than 25 each, at most $40 \times 24 = 960 < 990$ fit. Impossible.
4. (a): put 100 candidates at 0, the 10 top candidates at 80 or more and spread the remaining 890 over scores 2 to 78. Nothing forbids it. **Answer (a) and (b).**

### Method 2: Pigeonhole view of (c)
1. 990 candidates into 40 boxes (even scores below 80) forces some box to hold at least $\lceil 990/40 \rceil = 25$. So some $n_i \ge 25$, and (c) fails.

### Check it by computer
```python
import math
print(math.ceil(990 / 40), len(range(1, 101, 2)))  # 25 50
```

### Sources
- [Lesson: Counting and recurrences](/lessons/counting-and-recurrences)
- [Pigeonhole principle](https://en.wikipedia.org/wiki/Pigeonhole_principle)

## A6 | msq | Combinatorics · domino tilings | a;b | m=3 part=A
Let $T(n)$ be the number of ways to tile a $3 \times n$ rectangle with $1 \times 2$ dominoes (the paper shows four sample tilings of the $3 \times 4$ board). Which statements are true?
- $T(2) = 3$
- $T(n) = 0$ for every odd $n$
- $T(n) = T(n-1) + T(n-2)$ for all large enough $n$
- $T(4) < 9$

### Method 1: Shortcut, area parity and small cases
1. A domino covers 2 squares, so the area $3n$ must be even. For odd $n$ it isn't, so $T(n) = 0$: (b) is true.
2. On a $3 \times 2$ board: three horizontal dominoes, or one horizontal on top with two vertical below, or two vertical on top with one horizontal below. $T(2) = 3$: (a) is true.
3. (c) would give $T(3) = T(2) + T(1) = 3 + 0 = 3$, but $T(3) = 0$. False.
4. (d): the known values are $T(4) = 11$ (the recurrence is $T(n) = 4T(n-2) - T(n-4)$, so $T(4) = 4 \cdot 3 - 1 = 11$). Since $11 \ge 9$, (d) is false. **Answer (a) and (b).**

### Method 2: Lower bound for T(4) without the full count
1. Cut the $3 \times 4$ board into two $3 \times 2$ halves: $3 \times 3 = 9$ tilings already.
2. There are also tilings with a domino crossing the middle line (for example a bricklike pattern), so $T(4) > 9$. Either way (d) fails.

### Check it by computer
```python
from functools import lru_cache
def T(n, rows=3):
    @lru_cache(None)
    def go(i, mask):
        if i == rows * n: return 1
        if mask & 1: return go(i + 1, mask >> 1)
        c, r = divmod(i, rows); t = 0
        if r + 1 < rows and not (mask >> 1) & 1: t += go(i + 2, mask >> 2)
        if c + 1 < n: t += go(i + 1, (mask | (1 << rows)) >> 1)
        return t
    return go(0, 0)
print([T(n) for n in range(1, 7)])  # [0, 3, 0, 11, 0, 41]
```

### Sources
- [Lesson: Counting and recurrences](/lessons/counting-and-recurrences)
- [Domino tiling](https://en.wikipedia.org/wiki/Domino_tiling)

## A7 | msq | Combinatorics · binary strings | a;c | m=3 part=A
A binary string $s$ of length 2026 starts with 0 and ends with 1. Let $N_{00}, N_{01}, N_{10}, N_{11}$ count the adjacent pairs of $s$ equal to 00, 01, 10, 11. Which equations always hold?
- $N_{01} = N_{10} + 1$
- $N_{10} = N_{01} + 1$
- $N_{01} = 1013 - (N_{00} + N_{11})/2$
- $N_{01} = 2026 - N_{00} - N_{11}$

### Method 1: Shortcut, count switches and pairs
1. Reading left to right, each 01 is a switch from 0 to 1 and each 10 a switch back. Starting at 0 and ending at 1, the up-switches are one more than the down-switches: $N_{01} = N_{10} + 1$. (a) holds, (b) fails.
2. There are $2025$ adjacent pairs, so $N_{00} + N_{01} + N_{10} + N_{11} = 2025$.
3. Substitute $N_{10} = N_{01} - 1$: $2N_{01} = 2026 - (N_{00} + N_{11})$, i.e. $N_{01} = 1013 - (N_{00}+N_{11})/2$. (c) holds.
4. (d) would make $N_{10} = 2025 - N_{00} - N_{11} - N_{01} = -1$, impossible. **Answer (a) and (c).**

### Check it by computer
```python
import itertools
L = 10; ok = [True] * 4
for mid in itertools.product("01", repeat=L - 2):
    s = "0" + "".join(mid) + "1"
    N = {k: sum(s[i:i+2] == k for i in range(L - 1)) for k in ("00", "01", "10", "11")}
    ok[0] &= N["01"] == N["10"] + 1
    ok[1] &= N["10"] == N["01"] + 1
    ok[2] &= 2 * N["01"] == L - (N["00"] + N["11"])   # same as (c) with L = 2026
    ok[3] &= N["01"] == L - N["00"] - N["11"]
print(ok)  # [True, False, True, False]
```

### Sources
- [Lesson: Counting and recurrences](/lessons/counting-and-recurrences)
- [MIT OCW 6.042J: Mathematics for Computer Science](https://ocw.mit.edu/courses/6-042j-mathematics-for-computer-science-spring-2015/)

## A8 | mcq | Programming · binary representation | c | m=3 part=A
For a non-negative integer $x$, a function runs: set $a = 0$; while $x > 0$: let $r$ be the remainder of $x$ divided by 2, set $a = 10a + r$, set $x = (x - r)/2$; finally return $a$. What is $f(43)$?
- 101000
- 101011
- 110101
- 110100

### Method 1: Shortcut, it writes the binary digits in reverse
1. Each pass takes the last binary digit of $x$ and drops it, and $a = 10a + r$ appends that digit to the decimal-looking number $a$.
2. So $a$ is the binary of $x$ read backwards. $43 = 101011_2$, reversed: 110101. **Answer (c).**
3. Trap: (b) is the binary of 43 written the normal way.

### Method 2: Trace the loop
1. $x = 43$: $r = 1$, $a = 1$, $x = 21$.
2. $r = 1$, $a = 11$, $x = 10$. Then $r = 0$, $a = 110$, $x = 5$.
3. $r = 1$, $a = 1101$, $x = 2$. Then $r = 0$, $a = 11010$, $x = 1$. Then $r = 1$, $a = 110101$, $x = 0$. Stop.

### Check it by computer
```python
def f(x):
    a = 0
    while x > 0:
        r = x % 2; a = 10 * a + r; x = (x - r) // 2
    return a
print(f(43), bin(43))  # 110101 0b101011
```

### Sources
- [Lesson: Number representation](/lessons/number-representation)
- [Binary number](https://en.wikipedia.org/wiki/Binary_number)

## A9 | mcq | Algorithms · running time | c | m=3 part=A
For the same function $f$ as in A8, how does its running time grow with $x$?
- Linear in $x$
- Quadratic in $x$
- Logarithmic in $x$
- Exponential in $x$

### Method 1: Shortcut, x halves on every pass
1. Each pass replaces $x$ by about $x/2$, so the loop runs once per binary digit of $x$: $\lfloor \log_2 x \rfloor + 1$ times.
2. Each pass does a constant number of operations, so the time is logarithmic in $x$. **Answer (c).**
3. Linear would need $x$ to drop by a constant each time; quadratic and exponential grow even faster, which the halving rules out.

### Check it by computer
```python
import math
def passes(x):
    c = 0
    while x > 0: x //= 2; c += 1
    return c
print([(x, passes(x), math.floor(math.log2(x)) + 1) for x in (43, 1000, 10**6)])
```

### Sources
- [Big O notation](https://en.wikipedia.org/wiki/Big_O_notation)
- [MIT OCW 6.006: Introduction to Algorithms](https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/)

## A10 | msq | Concurrency · interleavings | b;c;d | m=3 part=A
Shared integers start at $x = 6$, $y = 3$. Two processes run in parallel, and any number of lines of one may run between two lines of the other (each line runs as one step). Process 1 runs `x = 2*y` then `x = x - y`. Process 2 runs `y = 2*x` then `y = y - x`. Which final pairs $(x, y)$ are possible?
- $(8, 5)$
- $(3, 3)$
- $(0, 6)$
- $(36, -12)$

### Method 1: Shortcut, list the six interleavings
1. Call the lines P1a, P1b, P2a, P2b. Keeping each process's order, there are $\binom42 = 6$ orders.
2. P1a P1b P2a P2b: $x = 6, x = 3, y = 6, y = 3$, giving $(3, 3)$. That is (b).
3. P2a P2b P1a P1b: $y = 12, y = 6, x = 12, x = 6$, giving $(6, 6)$.
4. P1a P2a P1b P2b: $x = 6, y = 12, x = -6, y = 18$, giving $(-6, 18)$. P1a P2a P2b P1b: $x = 6, y = 12, y = 6, x = 0$, giving $(0, 6)$. That is (c).
5. P2a P1a P1b P2b: $y = 12, x = 24, x = 12, y = 0$, giving $(12, 0)$. P2a P1a P2b P1b: $y = 12, x = 24, y = -12, x = 36$, giving $(36, -12)$. That is (d).
6. $(8, 5)$ never appears. **Answer (b), (c) and (d).**

### Check it by computer
```python
import itertools
out = set()
for order in set(itertools.permutations("1122")):
    x, y, i, j = 6, 3, 0, 0
    for p in order:
        if p == "1":
            x = 2 * y if i == 0 else x - y; i += 1
        else:
            y = 2 * x if j == 0 else y - x; j += 1
    out.add((x, y))
print(sorted(out))  # [(-6, 18), (0, 6), (3, 3), (6, 6), (12, 0), (36, -12)]
```

### Sources
- [Lesson: Synchronisation](/lessons/synchronisation)
- [Race condition](https://en.wikipedia.org/wiki/Race_condition)

## B1 | long | Formal systems · invariants (MU puzzle) | - | m=10 part=B
Strings over the letters M, I, U are written line by line, starting with MI on line 1. Each new line comes from the line above by one rule ($x, y$ are any strings, possibly empty):
R1: from $Mx$ write $Mxx$. R2: from $xI$ (ending in I) write $xIU$. R3: from $xUUy$ write $xy$ (delete a UU). R4: from $xIIIy$ write $xUy$ (replace III by U).
The last line written is "derived"; MI itself is derived. Sample derivations: E2 is MI, MII, MIIII, MUI, MUIUI; E3 is MI, MII, MIIII, MIIIIU, MUIU.
(a) Say which rule gives each line of E2 and E3. (b) Derive MIUIU and MIUIUU (hint: pass through M followed by eight I's). (c) Show that MIIMII cannot be derived. (d) If a derived string has $n$ letters I, what can $n \bmod 3$ be? (e) Can MU be derived?

### Method 1: Shortcut, track the number of I's modulo 3
1. **(a)** E2: MII by R1, MIIII by R1, MUI by R4 (first three I's become U), MUIUI by R1 (with $x = $ UI). E3: MII by R1, MIIII by R1, MIIIIU by R2, MUIU by R4.
2. **(b)** MIUIU: MI, MII (R1), MIIII (R1), MIU (R4 on the last three I's), MIUIU (R1 with $x = $ IU).
3. MIUIUU: MI, MII, MIIII, MIIIIIIII (R1 three times, now eight I's), MIIIIIIIIU (R2), MIUIIIIU (R4 on I's 2 to 4), MIUIUU (R4 on the last three I's).
4. **(c)** No rule creates or deletes an M: R1 copies only the part after M, and R2, R3, R4 never touch M. So every derived string has exactly one M, at the front. MIIMII has two, so it cannot be derived.
5. **(d)** Let $n$ be the number of I's. R1 doubles $n$, R4 lowers it by 3, R2 and R3 leave it unchanged. Modulo 3, R3, R4 and R2 keep $n \bmod 3$, and R1 sends $1 \to 2$, $2 \to 1$, $0 \to 0$.
6. We start at $n = 1$. Since nothing ever turns a nonzero residue into 0, $n \bmod 3$ is always 1 or 2, and both happen (MI has 1, MII has 2). **So $n \bmod 3 \in \{1, 2\}$.**
7. **(e)** MU has $n = 0$, and $0 \bmod 3 = 0$ is not allowed by (d). **MU cannot be derived.**

### Method 2: Why doubling never reaches a multiple of 3
1. After R1 and R4 steps, $n$ has the form $2^a - 3b$ (each R4 subtracts 3; doubling also doubles earlier subtractions, which stay multiples of 3).
2. $2^a$ is never divisible by 3, so $n = 2^a - 3b$ is never divisible by 3. This is the same invariant, written as a formula.

### Check it by computer
```python
from collections import deque
def nexts(s):
    out = {s + s[1:]}                       # R1 (s always starts with M)
    if s.endswith("I"): out.add(s + "U")    # R2
    for i in range(len(s)):
        if s[i:i+2] == "UU": out.add(s[:i] + s[i+2:])   # R3
        if s[i:i+3] == "III": out.add(s[:i] + "U" + s[i+3:])  # R4
    return out
seen, q = {"MI"}, deque(["MI"])
while q:
    s = q.popleft()
    for t in nexts(s):
        if len(t) <= 14 and t not in seen: seen.add(t); q.append(t)
print("MIUIU" in seen, "MIUIUU" in seen, "MU" in seen)        # True True False
print({s.count("I") % 3 for s in seen}, {s.count("M") for s in seen})  # {1, 2} {1}
```

### Sources
- [Lesson: Number theory and congruences](/lessons/number-theory-congruences)
- [MU puzzle](https://en.wikipedia.org/wiki/MU_puzzle)
- [CMI's official solutions](https://www.cmi.ac.in/admissions/sample-qp/pgcs2026-solutions.pdf)

## B2 | long | Formal languages · prefix codes | - | m=10 part=B
A homomorphism $f : \Sigma^* \to \{0,1\}^*$ satisfies $f(\varepsilon) = \varepsilon$ and $f(xy) = f(x)f(y)$, so it is fixed by the codes $f(a)$ of the letters. It is prefix-free if for distinct letters $a \ne b$, $f(a)$ is never a prefix of $f(b)$ (example: $f(a) = 01$, $f(b) = 101$ gives $f(aba) = 0110101$). Here $|\Sigma| = 8$ and $f$ is a prefix-free homomorphism.
(a) Can every letter have a code of length at most 3? (b) Can one letter have a code of length 2 and the other seven codes of length 3? (c) Prove that $f(x) = f(y)$ implies $x = y$.

### Method 1: Shortcut, count the strings that are still free
1. **(a) Yes.** There are exactly $2^3 = 8$ binary strings of length 3. Give each letter a different one, e.g. $000, 001, \dots, 111$. Distinct strings of the same length are never prefixes of each other, so $f$ is prefix-free.
2. **(b) No.** Say $f(a) = 00$ (any length-2 code works the same way). A length-3 code starting with $00$ would have $f(a)$ as a prefix, so the other codes must come from the $8 - 2 = 6$ length-3 strings that do not start with $00$.
3. Seven letters need seven distinct codes, but only six are available. Impossible.
4. **(c)** Suppose $x \ne y$ but $f(x) = f(y)$; take such a pair with $|x| + |y|$ smallest. If both are non-empty with first letters $a, b$: since $f(x) = f(y)$ starts with both $f(a)$ and $f(b)$, the shorter of the two codes is a prefix of the longer.
5. Prefix-freeness then forces $a = b$, and cancelling $f(a)$ from the front gives $f(x') = f(y')$ for the rests $x', y'$ with $x' \ne y'$, a smaller pair. Contradiction.
6. If one of them, say $x$, is empty, then $f(y) = \varepsilon$, so $y$ is empty too (no code is empty: if $f(a) = \varepsilon$, it would be a prefix of every other code). So $x = y$. **Hence $f$ is one-to-one.**

### Method 2: Kraft's inequality for (b)
1. For a prefix-free binary code with lengths $\ell_i$, $\sum 2^{-\ell_i} \le 1$ (each code "uses up" the fraction $2^{-\ell_i}$ of all long strings).
2. In (b): $2^{-2} + 7 \cdot 2^{-3} = \frac14 + \frac78 = \frac98 > 1$. So no such code exists, the same answer.
3. In (a): $8 \cdot 2^{-3} = 1$, so the inequality allows it, and the construction above meets it exactly.

### Check it by computer
```python
import itertools
from fractions import Fraction as F
print(F(1, 4) + 7 * F(1, 8))   # 9/8 > 1, so (b) is impossible
threes = ["".join(t) for t in itertools.product("01", repeat=3)]
print(sum(not s.startswith("00") for s in threes))   # 6 free length-3 codes, 7 needed
```

### Sources
- [Prefix code](https://en.wikipedia.org/wiki/Prefix_code)
- [Kraft–McMillan inequality](https://en.wikipedia.org/wiki/Kraft%E2%80%93McMillan_inequality)
- [Lesson: Finite automata](/lessons/finite-automata)

## B3 | long | Graph theory · triangle-free graphs (Mantel) | - | m=10 part=B
A graph $G = (V, E)$ has $|V| = 2k$ vertices ($k \ge 1$) and no triangle (no cycle of length 3). Prove that $|E| \le k^2$.

### Method 1: Shortcut, induction on k by removing an edge
1. $k = 1$: two vertices have at most $1 = 1^2$ edge.
2. Let $k \ge 2$ and assume the claim for $2(k-1)$ vertices. If $G$ has no edge we are done; otherwise pick an edge $uv$.
3. The other $2k - 2$ vertices form a triangle-free graph, so they span at most $(k-1)^2$ edges by induction.
4. No vertex $w$ is joined to both $u$ and $v$ (that would make the triangle $uvw$), so at most $2k - 2$ edges go from $\{u, v\}$ to the rest.
5. Adding the edge $uv$ itself: $|E| \le (k-1)^2 + (2k - 2) + 1 = k^2$. **Proved.**
6. The bound is exact: the complete bipartite graph $K_{k,k}$ has no odd cycle, so no triangle, and has $k^2$ edges.

### Method 2: Degree sums and Cauchy–Schwarz
1. For an edge $uv$, $u$ and $v$ have no common neighbour, so $d(u) + d(v) \le 2k$.
2. Sum over all edges: each vertex $w$ appears in $d(w)$ edges, so $\sum_{uv \in E} (d(u) + d(v)) = \sum_w d(w)^2 \le 2k\,|E|$.
3. By Cauchy–Schwarz, $\sum_w d(w)^2 \ge \frac{(\sum_w d(w))^2}{2k} = \frac{(2|E|)^2}{2k}$.
4. So $\frac{4|E|^2}{2k} \le 2k|E|$, which gives $|E| \le k^2$.

### Check it by computer
```python
import itertools
best = {}
for n in (4, 6):
    edges = list(itertools.combinations(range(n), 2)); m = 0
    for mask in range(1 << len(edges)):
        E = {e for i, e in enumerate(edges) if mask >> i & 1}
        if len(E) <= m: continue
        if not any({(a, b), (a, c), (b, c)} <= E for a, b, c in itertools.combinations(range(n), 3)):
            m = len(E)
    best[n] = m
print(best)   # {4: 4, 6: 9} = k^2 for k = 2, 3
```

### Sources
- [Lesson: Graph theory](/lessons/graph-theory)
- [Turán's theorem (Mantel's theorem is the triangle case)](https://en.wikipedia.org/wiki/Tur%C3%A1n%27s_theorem)

## C1 | long | Automata · closure of regular languages | - | m=10 part=C
Over $\Sigma = \{0, 1\}$, define $\pi_{\text{even}}$ on strings by $\pi_{\text{even}}(\varepsilon) = \varepsilon$ and, for a string $w$ and letter $a$: $\pi_{\text{even}}(wa) = \pi_{\text{even}}(w)$ if $|wa|$ is odd, and $\pi_{\text{even}}(w)\,a$ if $|wa|$ is even. So it keeps the letters in positions 2, 4, 6, … For a language, $\pi_{\text{even}}(L) = \{\pi_{\text{even}}(w) : w \in L\}$.
(a) Find $\pi_{\text{even}}(001011)$. (b) Find $\pi_{\text{even}}((01)^*)$. (c) Prove that if $L$ is regular, so is $\pi_{\text{even}}(L)$.

### Method 1: Shortcut, an NFA that guesses the dropped letters
1. **(a)** The letters in positions 2, 4, 6 of $0\,0\,1\,0\,1\,1$ are $0, 0, 1$. **Answer $001$.**
2. **(b)** In $(01)^n$ every even position holds 1, and there are $n$ of them, so the image is $1^n$. Over all $n \ge 0$: **$\pi_{\text{even}}((01)^*) = 1^*$.**
3. **(c)** Let $D = (Q, \Sigma, \delta, q_0, F)$ be a DFA for $L$. Build an NFA $N$ with states $Q \times \{0, 1\}$, where the bit records how many letters of the original string $w$ have been read, modulo 2. Start state $(q_0, 0)$.
4. From $(q, 0)$ the next letter of $w$ is in an odd position and is thrown away, so $N$ reads nothing: add $\varepsilon$-moves $(q, 0) \to (\delta(q, a), 1)$ for both $a \in \Sigma$. This is where $N$ guesses the hidden letter.
5. From $(q, 1)$ the next letter of $w$ is in an even position and is kept: on input $a$ move $(q, 1) \to (\delta(q, a), 0)$.
6. Accepting states: all $(q, b)$ with $q \in F$ (so $w$ may have odd or even length).
7. A run of $N$ on $u$ is exactly a run of $D$ on some $w$ whose even-position letters spell $u$; it accepts iff $w \in L$. So $N$ accepts $\pi_{\text{even}}(L)$, and since NFAs with $\varepsilon$-moves accept only regular languages, **$\pi_{\text{even}}(L)$ is regular.**

### Method 2: Closure under homomorphisms
1. Let $\Gamma = \{0, 1\}^2$, letters being pairs $\langle b, a \rangle$. The homomorphism $h(\langle b, a\rangle) = ba$ maps $\Gamma^*$ onto even-length strings, and $g(\langle b, a\rangle) = a$ keeps the second letter.
2. Cutting an even-length word into pairs shows that $h^{-1}(L)$ is the set of even-length words of $L$ written as pairs, and $g$ then keeps the even positions: $\pi_{\text{even}}(L \cap (\Sigma\Sigma)^*) = g(h^{-1}(L))$.
3. Odd-length strings: $w = w'c$ with $|w'|$ even and $\pi_{\text{even}}(w) = \pi_{\text{even}}(w')$; the set of such $w'$ is the right quotient $L/\Sigma$, regular. So $\pi_{\text{even}}(L) = g(h^{-1}(L)) \cup g(h^{-1}(L/\Sigma))$.
4. Regular languages are closed under inverse homomorphism, homomorphism, quotient and union, so the result is regular.

### Check it by computer
```python
def pe(w): return w[1::2]          # letters in positions 2, 4, 6, ...
print(pe("001011"))                 # 001
print({pe("01" * n) for n in range(5)})   # {'', '1', '11', '111', '1111'}
```

### Sources
- [Lesson: Finite automata](/lessons/finite-automata)
- [Lesson: Pumping lemma and closure properties](/lessons/pumping-lemma-and-closure)
- [Nondeterministic finite automaton](https://en.wikipedia.org/wiki/Nondeterministic_finite_automaton)

## C2 | long | Automata · Myhill–Nerode equivalence | - | m=10 part=C
For $L \subseteq \Sigma^*$, strings $u, v$ are $L$-equivalent if for every $z \in \Sigma^*$, $uz \in L \iff vz \in L$.
(a) With $\Sigma = \{0,1\}$ and $L = 0^*1^*0^*$, decide whether (i) $u = 0, v = 1$ and (ii) $u = 0, v = 00$ are $L$-equivalent. (b) Prove that if $L$ is regular, every infinite set $S$ of strings contains two distinct $L$-equivalent strings.

### Method 1: Shortcut, find one separating suffix, or show none exists
1. **(a)(i)** Take $z = 010$. Then $uz = 0010 = 0^2 1^1 0^1 \in L$, but $vz = 1010$ has a 1 after a 0 after a 1, so it is not of the form $0^*1^*0^*$. **Not equivalent.** (The shorter suffix $z = 01$ also separates them: $001 \in L$, $101 \notin L$.)
2. **(a)(ii)** Claim: $0z \in L \iff z \in L$, and likewise $00z \in L \iff z \in L$. If $z \in L$, adding 0's at the front only lengthens the first block, so $0z, 00z \in L$.
3. Conversely, if $0z \in L$, write $0z = 0^i 1^j 0^k$. If $i \ge 1$, then $z = 0^{i-1}1^j0^k \in L$; if $i = 0$ then $j = 0$ too (the string starts with 0), so $z = 0^{k-1} \in L$. The same with two zeros.
4. So for every $z$, $0z \in L \iff z \in L \iff 00z \in L$. **Equivalent.**
5. **(b)** Let $D$ be a DFA for $L$ with $m$ states, and $\hat\delta(q_0, w)$ the state after reading $w$. $S$ is infinite, so by the pigeonhole principle two distinct strings $u \ne v$ in $S$ end in the same state $q$.
6. For any $z$, $\hat\delta(q_0, uz) = \hat\delta(q, z) = \hat\delta(q_0, vz)$, so $uz$ and $vz$ are both accepted or both rejected. **$u$ and $v$ are $L$-equivalent.**

### Method 2: The equivalence classes of this L
1. A useful way to see (a): the classes of $L = 0^*1^*0^*$ are "still in the first 0-block" ($0^*$), "in the 1-block" ($0^*1^+$), "in the last 0-block" ($0^*1^+0^+$), and "dead" (everything else).
2. $0$ and $00$ are both in the first class, so they are equivalent; $1$ is in the second class, so it is not equivalent to $0$. Four classes means a 4-state minimal DFA, which is (b) in action.

### Check it by computer
```python
import itertools, re
L = re.compile(r"0*1*0*$")
zs = ["".join(t) for n in range(7) for t in itertools.product("01", repeat=n)]
sep = lambda u, v: [z for z in zs if bool(L.match(u + z)) != bool(L.match(v + z))]
print(sep("0", "1")[:3], sep("0", "00"))   # ['01', '001', '010'] []
```

### Sources
- [Lesson: Pumping lemma and closure properties](/lessons/pumping-lemma-and-closure)
- [Myhill–Nerode theorem](https://en.wikipedia.org/wiki/Myhill%E2%80%93Nerode_theorem)
