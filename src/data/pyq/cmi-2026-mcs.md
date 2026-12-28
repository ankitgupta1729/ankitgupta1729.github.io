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
print(sorted({pe("01" * n) for n in range(5)}))   # ['', '1', '11', '111', '1111']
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

## C3 | long | Graph theory · edge colouring | - | m=10 part=C
A graph has $2k$ vertices $a_1, \dots, a_k, b_1, \dots, b_k$ and an edge $(a_i, b_j)$ exactly when $i \ne j$ (so $k(k-1)$ edges: the complete bipartite graph $K_{k,k}$ with a perfect matching removed). A proper edge colouring gives edges that share a vertex different colours. (a) Give an efficient algorithm that colours the edges with the fewest possible colours. (b) How many colours does it use?

### Method 1: Shortcut, colour by the difference of indices
1. Every vertex has degree $k - 1$ ($a_i$ meets all $b_j$ except $b_i$). Edges at one vertex need distinct colours, so **at least $k - 1$ colours** are needed (for $k \ge 2$).
2. Algorithm: give edge $(a_i, b_j)$ the colour $c(i, j) = (j - i) \bmod k$. Since $i \ne j$, the colour is one of $1, 2, \dots, k-1$: only $k - 1$ colours. One pass over the edges, $O(k^2)$ time, i.e. linear in the number of edges.
3. Proper at $a_i$: two edges $(a_i, b_j)$, $(a_i, b_{j'})$ with the same colour have $j \equiv j' \pmod k$, so $j = j'$, the same edge.
4. Proper at $b_j$: two edges $(a_i, b_j)$, $(a_{i'}, b_j)$ with the same colour have $i \equiv i' \pmod k$, so $i = i'$.
5. **(b) The algorithm uses exactly $k - 1$ colours, which is optimal.** (For $k = 1$ there are no edges and no colours are needed.)

### Method 2: König's theorem
1. The graph is bipartite (every edge joins an $a$ to a $b$). König's edge-colouring theorem says a bipartite graph can be edge coloured with $\Delta$ colours, $\Delta$ the maximum degree.
2. Here $\Delta = k - 1$, so $k - 1$ colours suffice and are needed. The formula in Method 1 is an explicit colouring that reaches this bound without any general matching algorithm.

### Check it by computer
```python
def ok(k):
    col = {(i, j): (j - i) % k for i in range(k) for j in range(k) if i != j}
    for v in range(k):
        a = [c for (i, j), c in col.items() if i == v]; b = [c for (i, j), c in col.items() if j == v]
        if len(set(a)) != len(a) or len(set(b)) != len(b): return False
    return len(set(col.values())) == k - 1
print(all(ok(k) for k in range(2, 12)))   # True
```

### Sources
- [Lesson: Graph theory](/lessons/graph-theory)
- [Edge coloring (König's theorem)](https://en.wikipedia.org/wiki/Edge_coloring)

## C4 | long | Algorithms · dynamic programming | - | m=10 part=C
Pots $P_1, \dots, P_n$ stand in a row; $G[i] \ge 0$ is the number of gold coins in $P_i$. You may remove any available pot and keep its coins, but removing $P_i$ makes its neighbours $P_{i-1}$ and $P_{i+1}$ unavailable for ever. All pots start available. (a) Write PotsOfGold$(G, n)$ returning the most coins you can collect, in $O(n)$ worst-case time. (b) Explain why it is correct. (c) Explain why it runs in $O(n)$ time.

### Method 1: Shortcut, maximum-weight set of non-adjacent pots
1. A set of pots can be collected exactly when no two of them are neighbours: removing a pot blocks its neighbours, and conversely non-adjacent pots never block one another, so they can be removed in any order. So we want the largest total of non-adjacent pots.
2. **(a)** Let $D[i]$ be the best total using only $P_1, \dots, P_i$. Then $D[0] = 0$, $D[1] = G[1]$, and $D[i] = \max(D[i-1],\ D[i-2] + G[i])$ for $i \ge 2$. Return $D[n]$.
3. In pseudocode: set D[0] = 0, D[1] = G[1]; for i = 2 to n set D[i] = max(D[i-1], D[i-2] + G[i]); return D[n]. (Two variables instead of the array also work.)
4. **(b)** Take a best collection from $P_1..P_i$. Either it skips $P_i$, and then it is a collection from $P_1..P_{i-1}$, worth at most $D[i-1]$; or it takes $P_i$, so it cannot take $P_{i-1}$, and the rest is a collection from $P_1..P_{i-2}$, worth at most $D[i-2] + G[i]$.
5. Both values are achievable (add $P_i$ to a best collection from $P_1..P_{i-2}$; it has no neighbour there). So $D[i]$ is exactly the maximum, by induction on $i$.
6. **(c)** The loop runs $n - 1$ times, each time doing one addition, one comparison and a constant number of array reads and writes. Total $O(n)$ in the worst case.

### Method 2: Worked example
1. For $G = [5, 1, 1, 5]$: $D = 0, 5, \max(5, 1) = 5, \max(5, 5+1) = 6, \max(6, 5+5) = 10$.
2. The answer 10 comes from pots 1 and 4. A greedy "take the biggest pot first" would also find it here, but on $[2, 3, 2]$ greedy takes 3 while the best is $2 + 2 = 4$: the DP is needed.

### Check it by computer
```python
import itertools, random
def dp(G):
    a, b = 0, 0                       # D[i-2], D[i-1]
    for g in G: a, b = b, max(b, a + g)
    return b
def brute(G):
    n = len(G); best = 0
    for S in itertools.product([0, 1], repeat=n):
        if all(not (S[i] and S[i+1]) for i in range(n - 1)):
            best = max(best, sum(g for g, s in zip(G, S) if s))
    return best
random.seed(1)
print(all(dp(G) == brute(G) for G in ([random.randint(0, 9) for _ in range(random.randint(0, 10))] for _ in range(500))))
print(dp([5, 1, 1, 5]), dp([2, 3, 2]))   # 10 4
```

### Sources
- [Lesson: Greedy, divide and conquer, dynamic programming](/lessons/greedy-divide-dp)
- [MIT OCW 6.006: Introduction to Algorithms](https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/)

## C5 | long | Real analysis · continuity | - | m=10 part=C
Consider functions $f : [0, 1] \to \mathbb{R}$. (a) Is there an $f$ that is continuous at 0 and discontinuous at every point of $(0, 1]$? (b) For a finite set $S \subseteq [0, 1]$, is there an $f$ continuous at every point of $S$ and discontinuous at every point outside $S$? Prove your answers.

### Method 1: Shortcut, multiply a Dirichlet-type function by something that vanishes on S
1. **(b) Yes.** Let $p(x) = \prod_{s \in S}(x - s)$ (with $p \equiv 1$ if $S$ is empty). Define $f(x) = p(x)$ for rational $x$ and $f(x) = 0$ for irrational $x$.
2. At $s \in S$: $f(s) = 0$, and for every $x$, $|f(x)| \le |p(x)|$. Since $p$ is continuous with $p(s) = 0$, $|f(x) - f(s)| \le |p(x)| \to 0$ as $x \to s$. So $f$ is continuous at $s$.
3. At $c \notin S$: $p(c) \ne 0$. Rationals and irrationals both come arbitrarily close to $c$. Along irrationals $f \to 0$; along rationals $f(x) = p(x) \to p(c) \ne 0$. The two limits differ, so $f$ has no limit at $c$ and is discontinuous there.
4. **(a) Yes**, as the case $S = \{0\}$: $f(x) = x$ for rational $x$, $f(x) = 0$ for irrational $x$. It is continuous at 0 (because $|f(x)| \le |x|$) and discontinuous at every $c \in (0, 1]$ (rational values approach $c \ne 0$, irrational values approach 0).

### Method 2: Sequences make the discontinuity concrete
1. For $c \notin S$ pick rationals $r_n \to c$ and irrationals $t_n \to c$ (both sets are dense in $[0, 1]$).
2. $f(r_n) = p(r_n) \to p(c) \ne 0$ while $f(t_n) = 0$. If $f$ were continuous at $c$, both sequences would tend to $f(c)$, which is impossible. This is the sequential test for continuity.

### Sources
- [Lesson: Limits, continuity and differentiability](/lessons/limits-continuity-differentiability)
- [Dirichlet function](https://en.wikipedia.org/wiki/Dirichlet_function)

## C6 | long | Probability · pairwise independence | - | m=10 part=C
$x_1, \dots, x_n$ are independent uniform random bits, and $\oplus$ is XOR (addition mod 2). Bits $y_1, \dots, y_m$ are pairwise independent if every two of them are independent. (a) Prove $x_1, x_2, x_1 \oplus x_2$ are pairwise independent. (b) Prove $x_1 \oplus x_2, x_1 \oplus x_3, x_3 \oplus x_2$ are pairwise independent. (c) Can 7 pairwise independent bits be built from $x_1, x_2, x_3$? (d) Show that $n$ independent uniform bits give $2^n - 1$ pairwise independent bits.

### Method 1: Shortcut, XORs over the non-empty subsets
1. For a non-empty set $T \subseteq \{1, \dots, n\}$ let $y_T = \bigoplus_{i \in T} x_i$. **Key fact:** each $y_T$ is a uniform bit. Pick $t \in T$; for any fixed values of the other bits, $y_T$ is $x_t$ XOR a constant, which is 0 or 1 with probability $\frac12$ each.
2. **Pairs.** Let $T \ne T'$ be non-empty. Say some $t \in T' \setminus T$ (otherwise swap the roles). Fix all bits except $x_t$: then $y_T$ is fixed, and $y_{T'}$ is $x_t$ XOR a constant, so it is uniform whatever $y_T$ is.
3. Hence $P[y_T = a, y_{T'} = b] = P[y_T = a] \cdot \frac12 = \frac14$ for all $a, b$, which is $P[y_T = a]\,P[y_{T'} = b]$: they are independent.
4. **(a)** is $T = \{1\}, \{2\}, \{1, 2\}$; **(b)** is $T = \{1,2\}, \{1,3\}, \{2,3\}$. Both follow.
5. **(c) Yes:** the 7 non-empty subsets of $\{1, 2, 3\}$ give $x_1, x_2, x_3, x_1 \oplus x_2, x_1 \oplus x_3, x_2 \oplus x_3, x_1 \oplus x_2 \oplus x_3$, pairwise independent by step 3.
6. **(d)** The same construction over all $2^n - 1$ non-empty subsets of $\{1, \dots, n\}$ gives $2^n - 1$ pairwise independent uniform bits. (They are not 3-wise independent: $y_{\{1\}} \oplus y_{\{2\}} = y_{\{1,2\}}$ always.)

### Method 2: Direct table for (a)
1. The four equally likely values of $(x_1, x_2)$ give $(x_1, x_2, x_1 \oplus x_2) = (0,0,0), (0,1,1), (1,0,1), (1,1,0)$.
2. For any two of the three coordinates, each of the four pairs $00, 01, 10, 11$ appears exactly once, so each has probability $\frac14 = \frac12 \cdot \frac12$. That is pairwise independence.
3. But all three together take only 4 of the 8 possible values, so they are not fully independent, which is why "pairwise" matters.

### Check it by computer
```python
import itertools
n = 3
subsets = [T for r in range(1, n + 1) for T in itertools.combinations(range(n), r)]
pts = list(itertools.product([0, 1], repeat=n))
y = lambda T, x: sum(x[i] for i in T) % 2
ok = all(sum(y(S, x) == a and y(T, x) == b for x in pts) * 4 == len(pts)
         for S, T in itertools.combinations(subsets, 2) for a in (0, 1) for b in (0, 1))
print(len(subsets), ok)   # 7 True
```

### Sources
- [Lesson: Random variables and distributions](/lessons/random-variables-and-distributions)
- [Pairwise independence](https://en.wikipedia.org/wiki/Pairwise_independence)

## C7 | long | Linear algebra · spaces of singular matrices | - | m=10 part=C
$V = M_n(\mathbb{R})$ is the space of real $n \times n$ matrices, with basis $e_{ij}$ (written $E_{ij}$: 1 in place $(i, j)$, 0 elsewhere) and dual coordinates $x_{ij}$. (a) For a given $E_{ij}$ (with $n \ge 2$), describe a subspace $L$ of dimension $n^2 - n$ containing $E_{ij}$ in which every matrix is singular; you may give it as the solutions of linear equations in the $x_{ij}$. (b) If $A$ has rank at most $n - 1$, show there is a subspace $L \ni A$ of singular matrices with $\dim L \ge n^2 - n$.

### Method 1: Shortcut, share a kernel vector
1. **(a)** Choose a column index $l \ne j$ (possible since $n \ge 2$). Let $L$ be the solutions of $x_{1l} = x_{2l} = \dots = x_{nl} = 0$: all matrices whose column $l$ is zero.
2. These are $n$ independent equations in $n^2$ unknowns, so $\dim L = n^2 - n$. $E_{ij}$ has its only non-zero entry in column $j \ne l$, so $E_{ij} \in L$. Every matrix with a zero column has determinant 0, so all of $L$ is singular.
3. **(b)** Since $\operatorname{rank} A \le n - 1$, the kernel of $A$ is non-zero: pick $v \ne 0$ with $Av = 0$. Let $L = \{B \in M_n(\mathbb{R}) : Bv = 0\}$.
4. $L$ is a subspace (the conditions are linear in the entries of $B$), $A \in L$, and every $B \in L$ kills the non-zero vector $v$, so $B$ is singular.
5. Dimension: the map $B \mapsto Bv$ from $M_n(\mathbb{R})$ to $\mathbb{R}^n$ is linear and onto (for any $w$, the matrix $B = \frac{1}{v^Tv}\,w\,v^T$ sends $v$ to $w$). By rank–nullity, $\dim L = n^2 - n$. **So $\dim L = n^2 - n \ge n^2 - n$.**

### Method 2: Part (a) is part (b) with v a basis vector
1. $E_{ij}$ has rank $1 \le n - 1$ when $n \ge 2$, and $E_{ij} e_l = 0$ for every standard basis vector $e_l$ with $l \ne j$.
2. Taking $v = e_l$ in (b), the condition $Bv = 0$ says column $l$ of $B$ is zero, which is exactly the subspace of (a). One could equally use rows: matrices with row $m \ne i$ zero (the transpose idea, $u^T B = 0$).

### Check it by computer
```python
import numpy as np
rng = np.random.default_rng(0); n = 4
A = rng.standard_normal((n, n - 1)) @ rng.standard_normal((n - 1, n))   # rank 3
v = np.linalg.svd(A)[2][-1]                                             # A v = 0
M = np.kron(np.eye(n), v)          # the n equations B v = 0 on vec(B) (row-major)
print(n * n - np.linalg.matrix_rank(M))                                  # 12 = n^2 - n
basis = np.linalg.svd(M)[2][n:]                                         # basis of L
B = (basis.T @ rng.standard_normal(n * n - n)).reshape(n, n)
print(abs(np.linalg.det(B)) < 1e-9, np.allclose(A @ v, 0))              # True True
```

### Sources
- [Lesson: Vector spaces, basis and rank](/lessons/vector-spaces-basis-rank)
- [Rank–nullity theorem](https://en.wikipedia.org/wiki/Rank%E2%80%93nullity_theorem)

## C8 | long | Real analysis · continuity in two variables | - | m=10 part=C
Let $f : \mathbb{R}^2 \to \mathbb{R}$. (a) Define continuity of $f$ at $(a, b)$. (b) For a straight line $L$ through $(a, b)$, show that restricting $f$ to $L$ gives a real function $f_L : \mathbb{R} \to \mathbb{R}$. (c) If $f_L$ is continuous at the point corresponding to $(a, b)$ for every line $L$ through $(a, b)$, must $f$ be continuous at $(a, b)$?

### Method 1: Shortcut, approach along a parabola
1. **(a)** $f$ is continuous at $(a, b)$ if for every $\varepsilon > 0$ there is $\delta > 0$ such that $\sqrt{(x-a)^2 + (y-b)^2} < \delta$ implies $|f(x, y) - f(a, b)| < \varepsilon$.
2. **(b)** A line through $(a, b)$ is $\{(a + tp,\ b + tq) : t \in \mathbb{R}\}$ for a direction $(p, q) \ne (0, 0)$. Each $t$ gives one point, so $f_L(t) = f(a + tp, b + tq)$ is a well-defined function $\mathbb{R} \to \mathbb{R}$, and $t = 0$ is the point $(a, b)$.
3. **(c) No.** Take $(a, b) = (0, 0)$ and $f(x, y) = \dfrac{x^2 y}{x^4 + y^2}$ for $(x, y) \ne (0, 0)$, $f(0, 0) = 0$.
4. On the line $x = 0$ or $y = 0$, $f$ is identically 0. On $y = mx$ with $m \ne 0$: $f_L(t) = \dfrac{m t^3}{t^4 + m^2 t^2} = \dfrac{m t}{t^2 + m^2} \to 0$ as $t \to 0$. (For a general direction $(p, q)$ the same calculation applies.) So every $f_L$ is continuous at $t = 0$.
5. But along the parabola $y = x^2$: $f(x, x^2) = \dfrac{x^4}{2x^4} = \frac12$ for $x \ne 0$. Points of this parabola come as close to $(0, 0)$ as we like with $f = \frac12 \ne 0 = f(0,0)$. **So $f$ is not continuous at $(0, 0)$.**

### Method 2: Why lines are not enough
1. Continuity in two variables needs $f$ to be close to $f(a, b)$ on a whole disc, i.e. along every path, not only straight ones.
2. In the example, each line eventually leaves the thin region around $y = x^2$ where $f$ is near $\frac12$, so along each line $f$ dies away; the parabola stays inside that region. Since (b) only tests straight paths, it cannot detect this.

### Check it by computer
```python
f = lambda x, y: x * x * y / (x**4 + y * y)
for m in (1, 5, 0.01):
    print(m, [round(f(t, m * t), 6) for t in (1e-2, 1e-4, 1e-6)])   # tends to 0
print([f(t, t * t) for t in (1e-2, 1e-4)])                          # always 0.5
```

### Sources
- [Lesson: Limits, continuity and differentiability](/lessons/limits-continuity-differentiability)
- [Continuous function: functions of several variables](https://en.wikipedia.org/wiki/Continuous_function)
