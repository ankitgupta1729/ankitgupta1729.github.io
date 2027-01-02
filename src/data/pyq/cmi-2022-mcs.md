---
id: cmi-2022-mcs
exam: cmi
year: 2022
subject: Computer Science (M.Sc./Ph.D.)
title: CMI 2022, M.Sc./Ph.D. Computer Science entrance
paper: https://www.cmi.ac.in/admissions/sample-qp/pgcs2022.pdf
source: official
status: verified
key: Checked against CMI's own solutions (https://www.cmi.ac.in/admissions/sample-qp/pgcs2022-solutions.pdf); every Part A answer and every final result in Part B agrees with them, apart from a slip in the last-month case of B7 that is explained there.
marking: 100 marks. Part A has 10 multiple-choice questions at 3 marks each, each with exactly one right option, answered on the computer; the paper states no negative marks. Part B has 7 long questions at 10 marks each.
notes: Questions are restated in our own words; open the official paper for the exact wording, the code of A8 and A9, the automaton figure of B1 (given here by its list of moves) and the table of B7. The long answers here are model solutions written by us; CMI's own solutions are linked above.
---

## A1 | mcq | Logic · valid inference | d | m=3 part=A
Let $H$ = "Vinay finishes his homework", $E$ = "the school closes early", $P$ = "he plays in the park", $I$ = "he eats an ice cream" and $D$ = "he ends up at the dispensary with a tummy ache". We are told: if $H$ and $E$, then he can $P$ or $I$; and he ends up at the dispensary ($D$) if he eats ice cream and plays in the park. Which can be correctly inferred?
- If $D$ does not happen, then he did not finish his homework or the school closed late.
- If $D$ does not happen, then he did not eat ice cream and he did not play in the park.
- Both of the above.
- None of the above.

### Method 1: Shortcut, write the facts as formulas and look for one counterexample each
1. The facts are $(H \land E) \to (P \lor I)$ and $(I \land P) \to D$. The second one, turned around (contrapositive), says $\lnot D \to \lnot(I \land P)$, that is, $\lnot D \to (\lnot I \lor \lnot P)$.
2. Option (a) claims $\lnot D \to (\lnot H \lor \lnot E)$. Counterexample: $H, E$ true, he plays in the park but eats no ice cream, no dispensary. Both facts hold, yet $\lnot D$ is true and $\lnot H \lor \lnot E$ is false. So (a) does not follow.
3. Option (b) claims $\lnot D \to (\lnot I \land \lnot P)$. The same situation (he plays, no ice cream, no dispensary) breaks it too, since he did play in the park. From $\lnot D$ we only get "not both", never "neither".
4. Neither (a) nor (b) follows, so (c) fails too. **Answer (d).**
5. The trap: (b) confuses $\lnot(I \land P)$ with $\lnot I \land \lnot P$ (De Morgan gives an "or", not an "and").

### Check it by computer
```python
import itertools
imp = lambda x, y: (not x) or y
ok_a = ok_b = True
for H, E, P, I, D in itertools.product([False, True], repeat=5):
    if imp(H and E, P or I) and imp(I and P, D):          # a world where both facts hold
        ok_a &= imp(not D, (not H) or (not E))
        ok_b &= imp(not D, (not I) and (not P))
print(ok_a, ok_b)   # False False: neither follows, so (d)
```

### Sources
- [Lesson: Propositional and first-order logic](/lessons/propositional-and-first-order-logic)
- [De Morgan's laws](https://en.wikipedia.org/wiki/De_Morgan%27s_laws)

## A2 | mcq | Combinatorics · pigeonhole | d | m=3 part=A
An institute has $n$ members. No two members own the same number of books, each member owns strictly fewer than $n$ books, and no member owns exactly 200 books. Which of these is not a possible value of $n$?
- 100
- 199
- 200
- 201

### Method 1: Shortcut, the counts are forced to be $0, 1, \dots, n-1$
1. Each count is one of the $n$ values $0, 1, \dots, n-1$, and the $n$ members all have different counts. So the counts use every value $0, 1, \dots, n-1$ exactly once.
2. If $n \ge 201$, the value 200 is among $0, \dots, n-1$, so some member owns exactly 200 books, which is forbidden. So $n = 201$ is impossible. **Answer (d).**
3. For $n = 100, 199, 200$ the largest count is $n - 1 \le 199$, so nobody owns 200 books and all three facts can hold.

### Check it by computer
```python
for n in (100, 199, 200, 201):
    counts = range(n)                  # forced: 0, 1, ..., n-1
    print(n, 200 not in counts)        # False only for 201
```

### Sources
- [Lesson: Counting and recurrences](/lessons/counting-and-recurrences)
- [Pigeonhole principle](https://en.wikipedia.org/wiki/Pigeonhole_principle)

## A3 | mcq | Automata · closure and subsets of regular languages | a | m=3 part=A
Which statement about regular languages is incorrect?
- Every subset of a regular language is regular.
- For every regular language $L$, some subset of $L$ is regular.
- For every language $L$, some superset of $L$ is regular.
- The complement of every regular language is regular.

### Method 1: Shortcut, a non-regular language sits inside $\Sigma^*$
1. $\{a, b\}^*$ is regular, and its subset $\{a^n b^n \mid n \ge 0\}$ is not regular (pumping lemma). So (a) is false. **Answer (a).**
2. (b) is true: the empty set is a regular subset of every language.
3. (c) is true: $\Sigma^*$ is a regular superset of every language over $\Sigma$.
4. (d) is true: swap accepting and non-accepting states of a complete DFA.

### Sources
- [Lesson: Pumping lemma and closure properties](/lessons/pumping-lemma-and-closure)
- [Regular language, closure properties](https://en.wikipedia.org/wiki/Regular_language#Closure_properties)

## A4 | mcq | Automata · context-free languages | c | m=3 part=A
Over the alphabet $\{a, b, c, d\}$ let $L_1 = \{a^n b^n c^m d^m \mid n, m \ge 0\}$, $L_2 = \{a^n b^m c^n d^m \mid n, m \ge 0\}$ and $L_3 = \{a^n b^m c^m d^n \mid n, m \ge 0\}$. Which of them are context-free?
- None of them.
- Only $L_1$ and $L_2$.
- Only $L_1$ and $L_3$.
- All of them.

### Method 1: Shortcut, a stack can match nested or side-by-side pairs, not crossed ones
1. $L_1$ is two independent blocks side by side: $S \to XY$, $X \to aXb \mid \varepsilon$, $Y \to cYd \mid \varepsilon$. Context-free.
2. $L_3$ is nested: the $b$–$c$ block sits inside the $a$–$d$ pair. $S \to aSd \mid T$, $T \to bTc \mid \varepsilon$. Context-free.
3. $L_2$ needs $a$ matched with $c$ and $b$ matched with $d$, and these pairs cross. A stack would have to pop the $b$'s before it can reach the $a$'s. The pumping lemma confirms it is not context-free: for $w = a^p b^p c^p d^p$, any window of length at most $p$ touches at most two neighbouring letter blocks, so pumping changes, say, the number of $a$'s without the number of $c$'s.
4. So exactly $L_1$ and $L_3$ are context-free. **Answer (c).**

### Check it by computer
```python
import re
def L2(w):
    m = re.fullmatch(r"(a*)(b*)(c*)(d*)", w); return bool(m) and len(m[1]) == len(m[3]) and len(m[2]) == len(m[4])
p = 4; w = "a"*p + "b"*p + "c"*p + "d"*p
# every split w = uvxyz with |vxy| <= p, |vy| >= 1 fails to stay in L2 when pumped down (i = 0)
bad = all(not L2(w[:i] + w[i+len_v:j] + w[j+len_y:])
          for i in range(len(w)) for len_v in range(p + 1) for j in range(i + len_v, min(len(w), i + p) + 1)
          for len_y in range(p + 1) if 0 < len_v + len_y and j + len_y <= min(len(w), i + p))
print(bad)   # True: no split survives, as the pumping lemma argument says
```

### Sources
- [Lesson: Context-free grammars and PDAs](/lessons/context-free-grammars-pda)
- [Pumping lemma for context-free languages](https://en.wikipedia.org/wiki/Pumping_lemma_for_context-free_languages)

## A5 | mcq | Arithmetic · averages | b | m=3 part=A
A class of 50 students recorded their screen time on one day, and the class average was 4 hours. At most how many students could have had at least 16 hours of screen time?
- 11
- 12
- 13
- 14

### Method 1: Shortcut, the total is fixed at 200 hours
1. The total screen time is $50 \times 4 = 200$ hours, and nobody has negative time.
2. If $k$ students each have at least 16 hours, then $16k \le 200$, so $k \le 12.5$, that is $k \le 12$.
3. Twelve is possible: 12 students with 16 hours use 192 hours, and the other 38 share the remaining 8 hours. **Answer (b).**
4. Why the others fail: 13 students would already need $208 > 200$ hours (so 14 is out too); 11 is possible but not the maximum.

### Sources
- [Lesson: Ratios, mixtures and averages](/lessons/ratios-mixtures-averages)
- [Arithmetic mean](https://en.wikipedia.org/wiki/Arithmetic_mean)

## A6 | mcq | Probability · orderings of distinct digits | c | m=3 part=A
A phone company picks the digits in positions 3, 4, 5 and 6 of a 10-digit number uniformly at random without replacement from $\{0, 1, \dots, 9\}$, so these four digits are all different. What is the probability that these four digits are in increasing order from left to right?
- $\frac14$
- $\frac{1}{16}$
- $\frac{1}{24}$
- $\frac{1}{32}$

### Method 1: Shortcut, one ordering out of $4!$
1. Whatever set of four different digits is drawn, every one of its $4! = 24$ orders is equally likely, because the draw is uniform.
2. Exactly one of the 24 orders is increasing. So the probability is $\frac{1}{24}$. **Answer (c).**
3. Why the others fail: $\frac14$ would be the chance that one given digit is the smallest; $\frac{1}{16}$ and $\frac{1}{32}$ treat the comparisons as independent coin tosses, which they are not.

### Method 2: Count directly
1. Ordered draws: $10 \cdot 9 \cdot 8 \cdot 7 = 5040$.
2. Increasing draws: one for each 4-element set, $\binom{10}{4} = 210$.
3. $\frac{210}{5040} = \frac{1}{24}$.

### Check it by computer
```python
import itertools
from fractions import Fraction
draws = list(itertools.permutations(range(10), 4))
print(Fraction(sum(list(d) == sorted(d) for d in draws), len(draws)))   # 1/24
```

### Sources
- [Lesson: Random variables and distributions](/lessons/random-variables-and-distributions)
- [Permutation](https://en.wikipedia.org/wiki/Permutation)

## A7 | mcq | Probability · expected triangles in a random graph | a | m=3 part=A
In a random graph $G$ on $n$ vertices, each pair of vertices is joined by an edge independently with probability $p \in [0, 1]$. What is the expected number of cycles of length 3?
- $\binom{n}{3} \cdot p^3$
- $\dfrac{p^3}{\binom{n}{3}}$
- $n^3 p^3$
- None of the above

### Method 1: Shortcut, linearity of expectation over vertex triples
1. A 3-cycle is fixed by its set of three vertices, and there are $\binom{n}{3}$ such sets.
2. A given triple forms a triangle exactly when its three edges are all present, with probability $p \cdot p \cdot p = p^3$.
3. By linearity of expectation, the expected number is $\binom{n}{3} p^3$. **Answer (a).**
4. Why the others fail: (b) divides where it should multiply; (c) counts ordered triples with repeats, about 6 times too many for large $n$, and wrong for small $n$ (for $n = 2$ there can be no triangle, yet $n^3p^3 > 0$).

### Check it by computer
```python
import itertools
from fractions import Fraction
from math import comb
n, p = 5, Fraction(1, 3)
pairs = list(itertools.combinations(range(n), 2))
E = 0
for mask in range(1 << len(pairs)):                       # every graph on 5 vertices
    edges = {pairs[i] for i in range(len(pairs)) if mask >> i & 1}
    pr = p**len(edges) * (1 - p)**(len(pairs) - len(edges))
    tri = sum({(a, b), (a, c), (b, c)} <= edges for a, b, c in itertools.combinations(range(n), 3))
    E += pr * tri
print(E, comb(n, 3) * p**3)   # equal
```

### Sources
- [Lesson: Random variables and distributions](/lessons/random-variables-and-distributions)
- [Erdős–Rényi model](https://en.wikipedia.org/wiki/Erd%C5%91s%E2%80%93R%C3%A9nyi_model)

## A8 | mcq | Programming · tracing a loop | c | m=3 part=A
Questions A8 and A9 use two C functions. `f(m)` starts with `a = 0, b = 0, c = 0, d = 1`; while `a < m` it does `a = a + 1`, then `b = b + c`, then swaps `c` and `d` (through a temporary); finally it returns `b`. `g(m)` starts with `a = 1, i = 0`; while `i < m` it does `i = i + 1` and `a = 2*a`; it returns `a`. What is `f(100)`?
- 100
- 5050
- 50
- 1

### Method 1: Shortcut, c alternates 0, 1, 0, 1, ...
1. The loop runs once for each $a = 1, 2, \dots, m$, so 100 times.
2. In round 1, $c = 0$ is added, then $c, d$ swap so $c = 1$. In round 2, 1 is added and they swap back. So the rounds add $0, 1, 0, 1, \dots$
3. Over $m$ rounds the sum is $\lfloor m/2 \rfloor$, so `f(100)` $= 50$. **Answer (c).**
4. Why the others fail: 100 would add 1 every round; 5050 is $1 + 2 + \dots + 100$, as if $b$ added $a$; 1 ignores the loop.

### Check it by computer
```python
def f(m):
    a, b, c, d = 0, 0, 0, 1
    while a < m:
        a += 1; b += c; c, d = d, c
    return b
print(f(100))   # 50
```

### Sources
- [Lesson: C programming and recursion](/lessons/c-programming-and-recursion)
- [Loop invariant](https://en.wikipedia.org/wiki/Loop_invariant)

## A9 | mcq | Programming · composing functions | b | m=3 part=A
With the functions `f` and `g` of A8 (`f(m)` adds up an alternating 0, 1, 0, 1, ... for $m$ rounds; `g(m)` doubles 1 exactly $m$ times), if `g(f(n))` $= 32$, which of these is a possible value of `n`?
- 8
- 11
- 5
- 64

### Method 1: Shortcut, undo g, then undo f
1. `g(m)` $= 2^m$, so `g(f(n))` $= 32 = 2^5$ means `f(n)` $= 5$.
2. From A8, `f(n)` $= \lfloor n/2 \rfloor$, and $\lfloor n/2 \rfloor = 5$ for $n = 10$ or $n = 11$. Only 11 is offered. **Answer (b).**
3. Why the others fail: `f(8)` $= 4$ gives 16; `f(5)` $= 2$ gives 4; `f(64)` $= 32$ gives $2^{32}$. (5 is what `f(n)` must equal, not $n$.)

### Check it by computer
```python
def f(m):
    a, b, c, d = 0, 0, 0, 1
    while a < m:
        a += 1; b += c; c, d = d, c
    return b
g = lambda m: 2**m
print([n for n in (8, 11, 5, 64) if g(f(n)) == 32], [n for n in range(100) if g(f(n)) == 32])   # [11] [10, 11]
```

### Sources
- [Lesson: C programming and recursion](/lessons/c-programming-and-recursion)
- [Exponentiation by repeated multiplication](https://en.wikipedia.org/wiki/Exponentiation)

## A10 | mcq | Complexity · polynomial-time reductions | b | m=3 part=A
About two problems $A$ and $B$ we know: (I) $A$ has a polynomial-time algorithm; (II) $B$ has an exponential-time algorithm; (III) $B$ reduces to $A$ in polynomial time. What can you conclude?
- Not all three statements can be true at once.
- There is a polynomial-time algorithm for $B$.
- $A$ cannot be reduced to $B$ in polynomial time.
- There is no exponential-time algorithm for $A$.

### Method 1: Shortcut, a reduction carries an easy algorithm backwards
1. To solve $B$ on input $x$: turn $x$ into an instance $r(x)$ of $A$ in polynomial time (III), then solve it with $A$'s polynomial algorithm (I). The output $r(x)$ has polynomial size, so the whole thing is polynomial. **Answer (b).**
2. (a) fails: (II) is only an upper bound, and every polynomial-time algorithm also runs within exponential time, so all three can hold (take $A$ and $B$ both to be sorting).
3. (c) fails: nothing stops $A$ reducing to $B$; for example if both are the same problem.
4. (d) fails: $A$'s polynomial algorithm is itself an exponential-time algorithm (time $O(2^n)$ is an upper bound).

### Sources
- [Lesson: NP-completeness](/lessons/np-completeness)
- [Polynomial-time reduction](https://en.wikipedia.org/wiki/Polynomial-time_reduction)

## B1 | long | Automata · Muller automata on finite words | - | m=10 part=B hint="The paper's automaton figure is given here as a list of its moves."
A Muller automaton is $M = (Q, I, \Sigma, \to, T)$: a finite set of states $Q$, initial states $I \subseteq Q$, an alphabet $\Sigma$, a transition relation $\to \subseteq Q \times \Sigma \times Q$ and an accept table $T \subseteq 2^Q$. A run on $x = a_1 \dots a_n$ is $\rho = q_0 a_1 q_1 \dots a_n q_n$ with $q_0 \in I$ and $q_{i-1} \xrightarrow{a_i} q_i$ for each $i$; its visited set is $vs(\rho) = \{q_0, \dots, q_n\}$. $M$ accepts $x$ if some run $\rho$ on $x$ has $vs(\rho) \in T$. Here $Q = \{q_0, q_a, q_b\}$, the initial state is $q_0$, and the moves are: $q_0 \xrightarrow{a} q_a$, $q_0 \xrightarrow{b} q_b$, $q_a \xrightarrow{a} q_a$, $q_a \xrightarrow{b} q_b$, $q_b \xrightarrow{b} q_b$, $q_b \xrightarrow{a} q_a$. (a) For the run $\rho_1 = q_0\,a\,q_a\,a\,q_a\,b\,q_b$ on $aab$ and the run $\rho_2 = q_0\,b\,q_b\,b\,q_b$ on $bb$, find $vs(\rho_1)$ and $vs(\rho_2)$. (b) Which language is accepted when $T = \{\{q_0, q_a, q_b\}\}$? (c) Give an accept table for which $M$ accepts exactly $a^*$.

### Method 1: Shortcut, the state always remembers the last letter read
1. (a) Collect the states along each run: $vs(\rho_1) = \{q_0, q_a, q_b\}$ and $vs(\rho_2) = \{q_0, q_b\}$.
2. Key fact: every $a$-move goes to $q_a$ and every $b$-move goes to $q_b$, and the automaton is deterministic. So after reading a letter the state is $q_a$ if that letter was $a$ and $q_b$ if it was $b$.
3. Hence for every word $x$ the unique run has $vs = \{q_0\} \cup \{q_a : x \text{ contains an } a\} \cup \{q_b : x \text{ contains a } b\}$.
4. (b) With $T = \{\{q_0, q_a, q_b\}\}$, $x$ is accepted exactly when it contains at least one $a$ and at least one $b$: $L(M) = \Sigma^* a \Sigma^* b \Sigma^* + \Sigma^* b \Sigma^* a \Sigma^*$ with $\Sigma = \{a, b\}$.
5. (c) The words of $a^*$ are $\varepsilon$, with $vs = \{q_0\}$, and $a^k$ for $k \ge 1$, with $vs = \{q_0, q_a\}$. Any word with a $b$ visits $q_b$. So $T = \{\{q_0\}, \{q_0, q_a\}\}$ accepts exactly $a^*$.
6. Both $\{q_0\}$ and $\{q_0, q_a\}$ are needed: leaving out $\{q_0\}$ would reject the empty word, which is in $a^*$.

### Check it by computer
```python
import itertools
step = {("q0", "a"): "qa", ("q0", "b"): "qb", ("qa", "a"): "qa", ("qa", "b"): "qb", ("qb", "a"): "qa", ("qb", "b"): "qb"}
def vs(w):
    q, seen = "q0", {"q0"}
    for ch in w: q = step[q, ch]; seen.add(q)
    return frozenset(seen)
print(sorted(vs("aab")), sorted(vs("bb")))
words = ["".join(p) for n in range(9) for p in itertools.product("ab", repeat=n)]
Tb = {frozenset({"q0", "qa", "qb"})}
Tc = {frozenset({"q0"}), frozenset({"q0", "qa"})}
print(all((vs(w) in Tb) == ("a" in w and "b" in w) for w in words),
      all((vs(w) in Tc) == ("b" not in w) for w in words))   # True True
```

### Sources
- [Lesson: Finite automata](/lessons/finite-automata)
- [Muller automaton](https://en.wikipedia.org/wiki/Muller_automaton)
- [CMI's official solutions](https://www.cmi.ac.in/admissions/sample-qp/pgcs2022-solutions.pdf)

## B2 | long | Automata · a context-free grammar | - | m=10 part=B
Let $L$ be the set of words over $\{a, b\}$ with equally many $a$'s and $b$'s and no two adjacent $a$'s. For example $abba$ and $abab$ are in $L$, while $bab$ and $baab$ are not. (a) Prove that no word of $L$ starts and ends with $b$. (b) Give a context-free grammar for $L$.

### Method 1: Shortcut, count the gaps between the $a$'s
1. Write a word with $m \ge 1$ letters $a$ as $b^{k_0}\, a\, b^{k_1}\, a \cdots a\, b^{k_m}$. "No two adjacent $a$'s" means each inner gap has $k_1, \dots, k_{m-1} \ge 1$. "Equal counts" means $k_0 + k_1 + \dots + k_m = m$.
2. The inner gaps already use at least $m - 1$ of the $m$ letters $b$, so exactly one $b$ is spare: it goes into $k_0$, or into $k_m$, or makes one inner gap equal to 2.
3. (a) A word that starts and ends with $b$ has $k_0 \ge 1$ and $k_m \ge 1$, which needs at least $1 + (m-1) + 1 = m + 1$ letters $b$, one too many. (With $m = 0$ the only word of $L$ is the empty word, which does not start with $b$.) So no word of $L$ starts and ends with $b$.
4. Reading off the three cases of step 2: spare $b$ at the end gives $(ab)^m$; at the front gives $(ba)^m$; doubling the $i$-th inner gap gives $(ab)^i (ba)^{m-i}$. Together with the empty word, $L = \{(ab)^i (ba)^j \mid i, j \ge 0\}$.
5. (b) A grammar: $S \to XY$, $X \to abX \mid \varepsilon$, $Y \to baY \mid \varepsilon$. Here $X$ makes $(ab)^i$ and $Y$ makes $(ba)^j$. (In fact $L$ is even regular, with expression $(ab)^*(ba)^*$.)
6. Check the examples: $abba = (ab)(ba)$ and $abab = (ab)^2$ are generated; $bab$ has unequal counts and $baab$ has $aa$, and neither has the form $(ab)^i(ba)^j$.

### Method 2: The argument CMI uses for part (a)
1. If $w = b\,u\,b$ is in $L$, then $u$ has two more $a$'s than $b$'s: say $u$ has $k + 2$ letters $a$ and $k$ letters $b$.
2. To keep the $k+2$ letters $a$ of $u$ apart, at least $k + 1$ letters $b$ must sit between them, but $u$ has only $k$. So two $a$'s are adjacent, a contradiction.
3. CMI's solutions give a larger grammar with one non-terminal for words that start with $a$ and end with $b$ and another for the reverse; the grammar above generates the same language and is checked by computer below.

### Check it by computer
```python
import itertools
def in_L(w): return w.count("a") == w.count("b") and "aa" not in w
def gen(max_len):                       # words of S -> XY, X -> abX | e, Y -> baY | e
    return {"ab"*i + "ba"*j for i in range(max_len) for j in range(max_len) if 2*(i + j) <= max_len}
N = 14
words = {"".join(p) for n in range(N + 1) for p in itertools.product("ab", repeat=n)}
print({w for w in words if in_L(w)} == gen(N))                       # True
print(any(in_L(w) and w[:1] == "b" and w[-1:] == "b" for w in words))   # False
```

### Sources
- [Lesson: Context-free grammars and PDAs](/lessons/context-free-grammars-pda)
- [Context-free grammar](https://en.wikipedia.org/wiki/Context-free_grammar)

## B3 | long | Number theory · Euler's totient | - | m=10 part=B
Integers $a$ and $b$ are co-prime if $\gcd(a, b) = 1$. For an integer $n$, $\varphi(n)$ is the number of integers from 1 to $|n|$ that are co-prime to $n$. (a) Find $\varphi(5)$, $\varphi(10)$ and $\varphi(20)$. (b) Show that $\varphi(p) = p - 1$ for every prime $p$. (c) Prove that if $a$ is co-prime to $b$, then the remainder of $a$ on division by $b$ is also co-prime to $b$.

### Method 1: Shortcut, list the co-prime numbers, then use gcd(a, b) = gcd(a mod b, b)
1. (a) $\varphi(5)$: 1, 2, 3, 4 are all co-prime to 5, so $\varphi(5) = 4$. $\varphi(10)$: the odd numbers not divisible by 5 are 1, 3, 7, 9, so $\varphi(10) = 4$. $\varphi(20)$: 1, 3, 7, 9, 11, 13, 17, 19, so $\varphi(20) = 8$.
2. (b) The only positive divisors of a prime $p$ are 1 and $p$. For $1 \le k \le p - 1$, $\gcd(k, p)$ divides $p$ and is at most $k < p$, so it is 1. And $\gcd(p, p) = p \ne 1$. So exactly the $p - 1$ numbers $1, \dots, p-1$ count: $\varphi(p) = p - 1$.
3. (c) Let $b \ge 1$ and write $a = qb + r$ with $0 \le r < b$. Any common divisor $d$ of $r$ and $b$ divides $qb + r = a$, so $d$ is a common divisor of $a$ and $b$.
4. Since $\gcd(a, b) = 1$, the only positive common divisor of $a$ and $b$ is 1, so the only positive common divisor of $r$ and $b$ is 1: $\gcd(r, b) = 1$. (If $b = 1$, then $r = 0$ and $\gcd(0, 1) = 1$, which fits.)
5. A quick check of (a) by formula: $\varphi(mn) = \varphi(m)\varphi(n)$ when $m, n$ are co-prime, so $\varphi(10) = \varphi(2)\varphi(5) = 1 \cdot 4$ and $\varphi(20) = \varphi(4)\varphi(5) = 2 \cdot 4$.

### Check it by computer
```python
from math import gcd
phi = lambda n: sum(gcd(k, n) == 1 for k in range(1, abs(n) + 1))
print(phi(5), phi(10), phi(20))                                           # 4 4 8
print(all(phi(p) == p - 1 for p in (2, 3, 5, 7, 11, 13, 97)))             # True
print(all(gcd(a % b, b) == 1 for a in range(-60, 61) for b in range(1, 40) if gcd(a, b) == 1))   # True
```

### Sources
- [Lesson: Number theory and congruences](/lessons/number-theory-congruences)
- [Euler's totient function](https://en.wikipedia.org/wiki/Euler%27s_totient_function)

## B4 | long | Graph theory · Hamiltonian cycles (Dirac's theorem) | - | m=10 part=B note="The paper's hint speaks of a Hamiltonian path; a round table needs the path to close up, that is, a Hamiltonian cycle, and that is what CMI's solution and ours use."
A party has $2n$ diplomats, and every pair is either friends or enemies. Each guest has more friends than enemies among the other guests. Can they always be seated at a round table so that both neighbours of every guest are friends? (The paper hints: model this as a graph in which the seating is a Hamiltonian path.)

### Method 1: Shortcut, Dirac's theorem
1. Make a graph $G$ with one vertex per diplomat and an edge for each pair of friends. A good seating is a cycle through all $2n$ vertices, a Hamiltonian cycle.
2. Each guest has $2n - 1$ others, with more friends than enemies, so at least $n$ friends: every vertex has degree at least $n = \frac{2n}{2}$.
3. Dirac's theorem: a graph on $N \ge 3$ vertices in which every degree is at least $N/2$ has a Hamiltonian cycle. With $N = 2n$ (so $n \ge 2$) it applies. **Yes, they can always be seated.** (For $n = 1$ the two diplomats are friends and simply sit together.)

### Method 2: Proof of Dirac's theorem for this case
1. $G$ is connected: two non-adjacent vertices each have at least $n$ neighbours among the other $2n - 2$ vertices, so they share a neighbour.
2. Take a longest path $v_1 v_2 \dots v_k$. All neighbours of $v_1$ and of $v_k$ lie on the path, otherwise it could be extended.
3. Let $A = \{i : v_1 \sim v_{i+1}\}$ and $B = \{i : v_k \sim v_i\}$. Both are subsets of $\{1, \dots, k-1\}$, each of size at least $n$, and $k - 1 \le 2n - 1 < 2n$. So some $i$ lies in both.
4. Then $v_1 \to v_{i+1} \to v_{i+2} \to \dots \to v_k \to v_i \to v_{i-1} \to \dots \to v_1$ is a cycle through all $k$ path vertices.
5. If $k < 2n$, some vertex off the cycle is joined to a cycle vertex (connectivity); opening the cycle there gives a path with $k + 1$ vertices, contradicting maximality. So $k = 2n$ and the cycle is the seating.

### Check it by computer
```python
import itertools, random
def ham_cycle(n, adj):
    for perm in itertools.permutations(range(1, n)):
        order = (0,) + perm
        if all(order[(i + 1) % n] in adj[order[i]] for i in range(n)): return True
    return False
ok = True
for _ in range(300):
    N = 2 * random.randint(2, 4)                                  # 2n diplomats
    adj = {v: set() for v in range(N)}
    for u, v in itertools.combinations(range(N), 2):
        if random.random() < 0.6: adj[u].add(v); adj[v].add(u)
    if min(len(adj[v]) for v in range(N)) >= N // 2:              # more friends than enemies
        ok &= ham_cycle(N, adj)
print(ok)   # True
```

### Sources
- [Lesson: Graph theory](/lessons/graph-theory)
- [Hamiltonian path (Dirac's theorem)](https://en.wikipedia.org/wiki/Hamiltonian_path)

## B5 | long | Algorithms · divide and conquer for 2-spanners | - | m=10 part=B
For a set $S$ of natural numbers, $R \subseteq S \times S$ is a 2-spanner of $S$ if (i) $(i, j) \in R$ implies $i < j$, and (ii) for all $i < j$ in $S$, either $(i, j) \in R$ or there is a $k$ with $(i, k) \in R$ and $(k, j) \in R$. Its size is the number of pairs. For example, $R_1 = \{(1,2), (1,4), (2,3), (2,4), (3,4), (4,5), (4,6), (4,7), (5,6), (6,7)\}$ is a 2-spanner of $\{1, \dots, 7\}$ of size 10, while all 21 pairs $i < j$ also form one. (a) Given 2-spanners $R_1$ of $\{1, \dots, 7\}$ and $R_2$ of $\{9, \dots, 15\}$, each of size 10, build a 2-spanner of $\{1, \dots, 15\}$ of size 34. (b) Generalise: show that every set of size $2^k - 1$, with $k > 2$, has a 2-spanner of size $(k-2)2^k + 2$.

### Method 1: Shortcut, route every crossing pair through the middle element
1. (a) Take $R = R_1 \cup R_2 \cup \{(i, 8) : 1 \le i \le 7\} \cup \{(8, j) : 9 \le j \le 15\}$. It has $10 + 10 + 7 + 7 = 34$ pairs, and every pair $(i, j)$ in it has $i < j$.
2. Check condition (ii) for $i < j$: if both are in $\{1..7\}$, $R_1$ handles them; both in $\{9..15\}$, $R_2$ does; if one of them is 8, the pair is in $R$ directly; if $i < 8 < j$, then $(i, 8)$ and $(8, j)$ are in $R$, with $k = 8$.
3. (b) Let $T(k)$ be the size we can reach for $2^k - 1$ elements. Sort the set; its middle element $m$ has $2^{k-1} - 1$ elements below and $2^{k-1} - 1$ above. Build 2-spanners of the two halves, and add $(x, m)$ for every $x$ below and $(m, y)$ for every $y$ above: $2(2^{k-1} - 1) = 2^k - 2$ new pairs. The check of step 2 works word for word.
4. So $T(k) = 2T(k-1) + 2^k - 2$, with $T(3) = 10$ (relabel $R_1$: only the order of the elements matters).
5. Induction: if $T(k-1) = (k-3)2^{k-1} + 2$, then $T(k) = (k-3)2^k + 4 + 2^k - 2 = (k-2)2^k + 2$. The base $k = 3$ gives $1 \cdot 8 + 2 = 10$. Done.
6. For comparison, all pairs would need $\binom{2^k - 1}{2} \approx 2^{2k-1}$ pairs, so this is a big saving, about $k \cdot 2^k$.

### Check it by computer
```python
def spanner(xs):                         # xs sorted, len = 2^k - 1
    if len(xs) <= 1: return set()
    if len(xs) == 3: return {(xs[0], xs[1]), (xs[1], xs[2])}
    m = len(xs) // 2
    return spanner(xs[:m]) | spanner(xs[m+1:]) | {(x, xs[m]) for x in xs[:m]} | {(xs[m], y) for y in xs[m+1:]}
def is_2spanner(xs, R):
    return all(i < j for i, j in R) and all((i, j) in R or any((i, k) in R and (k, j) in R for k in xs)
                                             for a, i in enumerate(xs) for j in xs[a+1:])
R1 = {(1,2), (1,4), (2,3), (2,4), (3,4), (4,5), (4,6), (4,7), (5,6), (6,7)}
R2 = {(i + 8, j + 8) for i, j in R1}
R = R1 | R2 | {(i, 8) for i in range(1, 8)} | {(8, j) for j in range(9, 16)}
print(len(R), is_2spanner(list(range(1, 16)), R))                                        # 34 True
for k in range(3, 8):
    xs = list(range(1, 2**k)); S = spanner(xs)
    print(k, len(S), (k - 2) * 2**k + 2, is_2spanner(xs, S) if k <= 6 else "")
```

### Sources
- [Lesson: Greedy, divide and conquer, dynamic programming](/lessons/greedy-divide-dp)
- [Divide-and-conquer algorithm](https://en.wikipedia.org/wiki/Divide-and-conquer_algorithm)

## B6 | long | Algorithms · search over (set, position) states | - | m=10 part=B
Parts of a treasure are hidden on $n$ islands numbered 1 to $n$. You start on island 1 and want to collect every part by hopping between islands. Each island has a list of islands you can go to directly; the moves are one-way (a move from $i$ to $j$ does not give one from $j$ to $i$), and islands may be revisited. Given $n$ and the $n$ neighbour lists, design an algorithm that decides whether you can collect all the parts, in time $O(n^2 \cdot 2^n)$.

### Method 1: Shortcut, breadth-first search on states (islands seen so far, where you are now)
1. A state is a pair $(V, i)$: $V \subseteq \{1, \dots, n\}$ is the set of islands visited so far and $i \in V$ is the current island. There are at most $n \cdot 2^n$ states.
2. From $(V, i)$, for each $j$ on island $i$'s list there is a move to $(V \cup \{j\}, j)$. So each state has at most $n$ moves, and there are at most $n^2 \cdot 2^n$ moves in all.
3. Run breadth-first search from $(\{1\}, 1)$, keeping a visited mark for each state (an array indexed by the bitmask of $V$ and by $i$).
4. Answer yes exactly when some state $(\{1, \dots, n\}, j)$ is reached. A walk from island 1 that visits every island traces such a path of states, and any path of states to a full set is such a walk, so the search is correct.
5. Cost: BFS touches each state and each move once, with $O(1)$ work per move (the new bitmask is $V$ OR $2^{j}$), so the time is $O(n \cdot 2^n + n^2 \cdot 2^n) = O(n^2 \cdot 2^n)$.

### Method 2: A faster test with strongly connected components
1. Inside a strongly connected component you can reach every island from every other, so what matters is the order of components.
2. Find the components (Tarjan or Kosaraju, $O(n^2)$ with lists of total size at most $n^2$) and shrink each to one node; the result is a DAG.
3. All islands can be collected exactly when this DAG has a path through all its nodes that starts at the component of island 1. In a DAG this holds exactly when, in a topological order starting with island 1's component, each consecutive pair of components is joined by an edge.
4. This runs in $O(n^2)$ time, well within the required bound. CMI's solutions give both the state search and this component method.

### Check it by computer
```python
import random, itertools
from collections import deque
def bfs(n, adj):                              # Method 1, islands 0..n-1, start at 0
    full, seen = (1 << n) - 1, {(1, 0)}
    q = deque(seen)
    while q:
        V, i = q.popleft()
        if V == full: return True
        for j in adj[i]:
            s = (V | 1 << j, j)
            if s not in seen: seen.add(s); q.append(s)
    return False
def walk_exists(n, adj):                      # brute force: some walk of length <= n*n covers all islands
    frontier = {(0, 1)}
    for _ in range(n * n):
        frontier |= {(j, m | 1 << j) for i, m in frontier for j in adj[i]}
    return any(m == (1 << n) - 1 for _, m in frontier)
ok = True
for _ in range(300):
    n = random.randint(1, 6)
    adj = [[j for j in range(n) if j != i and random.random() < 0.3] for i in range(n)]
    ok &= bfs(n, adj) == walk_exists(n, adj)
print(ok)   # True
```

### Sources
- [Lesson: Graph traversals](/lessons/graph-traversals)
- [Strongly connected component](https://en.wikipedia.org/wiki/Strongly_connected_component)

## B7 | long | Algorithms · dynamic programming for inventory | - | m=10 part=B note="CMI's solution writes the last month as cost F when S is at least d_n and 0 otherwise; that is the wrong way round (no order and no fee are needed when the stock already covers the demand), so the corrected form is used here. Its recurrence for earlier months also charges F even when nothing is ordered; here the fee is paid only for a real order. The method is the same."
You sell lorries and know the expected sales $d_1, \dots, d_n$ for the next $n$ months; sales happen on the first day of each month. Unsold lorries are kept until the start of the next month; you can store at most $C$, at cost $R$ per lorry per month. Each shipment from the manufacturer costs a fee $F$, whatever its size. You start with no lorries. Choose orders $l_1, \dots, l_n$ ($l_i$ lorries ordered in month $i$) so that in each month the stock on hand ($l_i$ plus what was kept from the month before) covers $d_i$, and what is left after the sales is at most $C$, while the total of fees and storage costs is as small as possible. For example, with $n = 4$, demands 10, 11, 8, 12, $F = 50$, $R = 2$, $C = 10$: orders 10, 11, 8, 12 cost 200; orders 20, 11, 0, 10 cost 194; orders 10, 19, 0, 12 cost 166. Let $c_i(S)$ be the least cost of meeting the demands of months $i$ to $n$ when $S$ lorries are in stock at the start of month $i$. (a) Write an expression for $c_n(S)$. (b) Express $c_i(S)$ in terms of values $c_{i+1}(S')$. (c) Turn this into a dynamic programming algorithm that computes $c_1(0)$ in time polynomial in $n$ and $C$.

### Method 1: Shortcut, the state is the stock carried into the month
1. (a) In the last month, if $S \ge d_n$ nothing needs ordering; otherwise one shipment of $d_n - S$ lorries is needed, and ordering more only adds unsold stock. So $c_n(S) = 0$ if $S \ge d_n$, and $c_n(S) = F$ if $S < d_n$.
2. (b) For $i < n$, call $L$ the number left after month $i$'s sales. It satisfies $0 \le L \le C$ and, since $l_i = L + d_i - S \ge 0$, also $L \ge S - d_i$. The month costs $F$ if $l_i > 0$ (that is, $L > S - d_i$), plus $R \cdot L$ for storage, and then $c_{i+1}(L)$ for the rest.
3. So $c_i(S) = \min_{\max(0,\, S - d_i) \le L \le C} \big( F \cdot [L > S - d_i] + R L + c_{i+1}(L) \big)$, where $[\,\cdot\,]$ is 1 when true and 0 otherwise. In the paper's terms, ordering $j$ lorries gives $S' = j + S - d_i$.
4. (c) Keep a table $c[i][S]$ for $1 \le i \le n$ and $0 \le S \le C$. Fill row $n$ from step 1, then rows $n-1, n-2, \dots, 1$ from step 3; each entry needs only row $i + 1$. The answer is $c[1][0]$; recording the best $L$ in each entry recovers the orders.
5. Cost: $n(C + 1)$ entries, each a minimum over at most $C + 1$ values, so $O(n C^2)$ time and $O(nC)$ space, polynomial in $n$ and $C$.
6. On the example, the table gives $c_1(0) = 166$, so the third plan in the paper is in fact optimal.

### Check it by computer
```python
import itertools, random
def dp(d, F, R, C):
    n = len(d)
    c = [0 if S >= d[-1] else F for S in range(C + 1)]                        # row n
    for i in range(n - 2, -1, -1):
        c = [min(F * (L > S - d[i]) + R * L + c[L] for L in range(max(0, S - d[i]), C + 1)) for S in range(C + 1)]
    return c[0]
def brute(d, F, R, C):
    best = float("inf")
    for ls in itertools.product(range(sum(d) + 1), repeat=len(d)):
        s, cost = 0, 0
        for i, l in enumerate(ls):
            s += l
            if s < d[i]: break
            s -= d[i]
            if s > C or (i == len(d) - 1 and s > 0): break
            cost += F * (l > 0) + (R * s if i < len(d) - 1 else 0)
        else: best = min(best, cost)
    return best
print(dp([10, 11, 8, 12], 50, 2, 10))                                           # 166
print(all(dp(d, F, R, C) == brute(d, F, R, C) for _ in range(300)
          for d, F, R, C in [([random.randint(0, 4) for _ in range(random.randint(1, 3))],
                              random.randint(0, 9), random.randint(0, 4), random.randint(0, 5))]))   # True
```

### Sources
- [Lesson: Greedy, divide and conquer, dynamic programming](/lessons/greedy-divide-dp)
- [Dynamic programming](https://en.wikipedia.org/wiki/Dynamic_programming)
- [CMI's official solutions](https://www.cmi.ac.in/admissions/sample-qp/pgcs2022-solutions.pdf)
