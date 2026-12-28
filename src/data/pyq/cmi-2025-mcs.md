---
id: cmi-2025-mcs
exam: cmi
year: 2025
subject: Computer Science (M.Sc./Ph.D.)
title: CMI 2025, M.Sc./Ph.D. Computer Science entrance
paper: https://www.cmi.ac.in/admissions/sample-qp/pgcs2025.pdf
source: official
status: verified
key: Checked against CMI's own solutions (https://www.cmi.ac.in/admissions/sample-qp/pgcs2025-solutions.pdf); every Part A answer and every final result in Part B agrees with them.
marking: 100 marks. Part A has 10 multiple-choice questions at 3 marks each (some have more than one right option; you must mark all the right ones and no wrong one; no partial credit and no negative marks). Part B has 7 long questions at 10 marks each.
notes: Questions are restated in our own words; open the official paper for the exact wording and figures. In this paper a "graph" is finite, undirected, with no self-loops and at most one edge between two vertices. The automaton of A1 is given only as a figure in the paper; we describe it by the language it accepts, as CMI's solutions do. The long answers here are model solutions written by us; CMI's own solutions are linked above.
---

## A1 | msq | Automata · reading a finite automaton | a;b;d | m=3 part=A
Figure 1 of the paper shows a six-state automaton over $\{0, 1\}$ with states $q_0, \dots, q_5$, start state $q_0$ and final states $q_0, q_3, q_5$. As CMI's solutions point out, it accepts exactly the strings that have an even number of 1s or exactly two 0s. Which of these strings does it accept?
- 00111
- 00110110
- 011010
- the empty string $\varepsilon$

### Method 1: Shortcut, count the 1s and the 0s
1. The automaton has two jobs side by side: one part tracks whether the number of 1s so far is even, the other counts 0s up to "more than two". A string is accepted if either test passes.
2. 00111 has three 1s (odd) but exactly two 0s, so it is accepted.
3. 00110110 has four 1s (even), so it is accepted, even though it has four 0s.
4. 011010 has three 1s (odd) and three 0s (not two), so both tests fail: rejected.
5. The empty string has zero 1s, and zero is even. Also $q_0$ is both the start state and a final state, so the automaton accepts before reading anything. **Answer (a), (b) and (d).**

### Method 2: Why (c) is the trap
1. 011010 looks "balanced", but balance is not what the automaton checks. It fails the parity test (three 1s) and fails the zero test (three 0s), so no run ends in $q_0$, $q_3$ or $q_5$.
2. When you trace the figure in the hall, follow the 1-edges between the parity states and the 0-edges between the counting states, and stop to check the final state only at the end of the string.

### Check it by computer
```python
def accepts(w):
    return w.count("1") % 2 == 0 or w.count("0") == 2
for w in ["00111", "00110110", "011010", ""]:
    print(repr(w), accepts(w))
# '00111' True, '00110110' True, '011010' False, '' True
```

### Sources
- [Lesson: Finite automata](/lessons/finite-automata)
- [CMI's official solutions](https://www.cmi.ac.in/admissions/sample-qp/pgcs2025-solutions.pdf)

## A2 | msq | Automata · DFAs with one accepting state | b;d | m=3 part=A
Over the alphabet $\{a, b\}$, which of these languages can be recognised by a DFA that has exactly one accepting state?
- $a^* + b^*$
- $ab + ba$
- $(a+b)^*(ab + ba)$
- $(a+b)^*ab$

### Method 1: Shortcut, two strings that reach the one accepting state behave the same afterwards
1. With a single accepting state $f$, every accepted string ends in $f$. So if $u$ and $v$ are both accepted, then for every suffix $z$, $uz$ is accepted exactly when $vz$ is. Find two accepted strings that a suffix separates, and the language is ruled out.
2. (a): $\varepsilon$ is accepted, so the start state is $f$. Then $a$ accepted means $\delta(f, a) = f$, and $b$ accepted means $\delta(f, b) = f$. Now $ab$ also ends in $f$, but $ab \notin a^* + b^*$. Impossible.
3. (c): $ab$ and $ba$ both end in $f$. Add the suffix $a$: $aba$ ends in "ba" and is in the language, while $baa$ ends in "aa" and is not. Both runs end in $\delta(f, a)$, a contradiction. Impossible.
4. (b): states start, "read a", "read b", $f$ and a dead state. From start, $a$ goes to "read a" and $b$ to "read b"; "read a" goes to $f$ on $b$, "read b" goes to $f$ on $a$; everything else goes to the dead state. Only $f$ accepts. Possible.
5. (d): the usual three-state DFA for "ends in $ab$" (states: no progress, last letter $a$, last two letters $ab$) has only the third state accepting. Possible. **Answer (b) and (d).**

### Method 2: The DFA for (d), written out
1. States $s_0$ (no progress), $s_1$ (last letter $a$), $s_2$ (last two letters $ab$), accepting only $s_2$.
2. $\delta(s_0, a) = s_1$, $\delta(s_0, b) = s_0$; $\delta(s_1, a) = s_1$, $\delta(s_1, b) = s_2$; $\delta(s_2, a) = s_1$, $\delta(s_2, b) = s_0$.
3. A string ends in $s_2$ exactly when its last two letters are $ab$, so one accepting state is enough.

### Check it by computer
```python
import itertools, re
words = ["".join(p) for n in range(6) for p in itertools.product("ab", repeat=n)]
def sep(rx):          # is there a pair u, v in L and z with uz in L, vz not in L?
    L = [w for w in words if re.fullmatch(rx, w)]
    for u in L:
        for v in L:
            for z in ["a", "b", "aa", "ab", "ba", "bb"]:
                if bool(re.fullmatch(rx, u + z)) != bool(re.fullmatch(rx, v + z)):
                    return True
    return False
for name, rx in [("a", "a*|b*"), ("b", "ab|ba"), ("c", "[ab]*(ab|ba)"), ("d", "[ab]*ab")]:
    print(name, "impossible" if sep(rx) else "possible")
# a impossible, b possible, c impossible, d possible
```

### Sources
- [Lesson: Finite automata](/lessons/finite-automata)
- [Lesson: Pumping lemma and closure properties](/lessons/pumping-lemma-and-closure)
- [Myhill–Nerode theorem](https://en.wikipedia.org/wiki/Myhill%E2%80%93Nerode_theorem)

## A3 | msq | Logical reasoning · consistency of statements | a;b;c;d | m=3 part=A note="CMI marks all four options, reading each one as something that could be true."
Aruna always eats paranthas or curd rice (or both) at lunch when pizza is not available. She eats curd rice only if pickles are available. Yesterday fresh pickles were ready at lunch time and pizza delivery was banned at home, so pizza was not available. What can you say about Aruna's lunch yesterday?
- She ate curd rice.
- She did not eat curd rice.
- She ate paranthas.
- She ate both curd rice and paranthas.

### Method 1: Shortcut, write the rules as formulas and test each option for consistency
1. Let $P$ = ate paranthas, $C$ = ate curd rice, $Z$ = pizza available, $K$ = pickles available. The rules are $\lnot Z \to (P \lor C)$ and $C \to K$. Yesterday $K$ is true and $Z$ is false.
2. So $P \lor C$ must hold, and $C \to K$ is automatically satisfied because $K$ is true. Nothing else is forced.
3. Each of the three cases "$P$ only", "$C$ only", "both" fits all the facts. So curd rice may or may not have been eaten, paranthas may have been eaten, and both may have been eaten.
4. CMI reads each option as something that could have happened yesterday, so all four are marked. **Answer (a), (b), (c) and (d).**

### Method 2: What is certain, and the trap
1. The only certain conclusion is "she ate paranthas or curd rice". None of the four options is forced on its own: for example "$C$ only" makes (b) and (c) false, and "$P$ only" makes (a) and (d) false.
2. The trap is to treat "only if pickles" as "if pickles": pickles being available does not force curd rice. $C \to K$ says nothing when $K$ is true.

### Check it by computer
```python
import itertools
models = [(P, C) for P, C in itertools.product([0, 1], repeat=2)
          if (P or C)]                     # pizza unavailable forces P or C; C -> K holds since K = 1
opts = {"a": lambda P, C: C, "b": lambda P, C: not C, "c": lambda P, C: P, "d": lambda P, C: P and C}
print({k: any(f(P, C) for P, C in models) for k, f in opts.items()})   # all True: every option is possible
print({k: all(f(P, C) for P, C in models) for k, f in opts.items()})   # all False: none is forced
```

### Sources
- [Lesson: Propositional and first-order logic](/lessons/propositional-and-first-order-logic)
- [Necessity and sufficiency](https://en.wikipedia.org/wiki/Necessity_and_sufficiency)

## A4 | mcq | Probability · geometric distribution | c | m=3 part=A
A coin shows heads with probability $p$ and tails with probability $1 - p$. It is tossed repeatedly until the first head. With $p_k$ the probability that the first head comes on toss $k$, the expected number of tosses is $\sum_{k \ge 1} k\, p_k$. What is it?
- $1/p^2$
- $1/(1-p)^2$
- $1/p$
- $1/(1-p)$

### Method 1: Shortcut, one toss and then start again
1. Let $E$ be the expected number of tosses. The first toss is always made. With probability $p$ it is a head and we stop; with probability $1 - p$ we are back where we started.
2. So $E = 1 + (1 - p)E$, which gives $pE = 1$ and $E = 1/p$. **Answer (c).**

### Method 2: Sum the series
1. $p_k = (1-p)^{k-1}p$, so $E = p \sum_{k \ge 1} k q^{k-1}$ with $q = 1 - p$.
2. $\sum_{k \ge 1} k q^{k-1} = \frac{1}{(1-q)^2} = \frac{1}{p^2}$, so $E = p \cdot \frac{1}{p^2} = \frac1p$.
3. Option (a) is the value of the series before multiplying by $p$; (b) and (d) mix up heads and tails. A quick test: a fair coin needs 2 tosses on average, and only $1/p$ gives 2 at $p = 1/2$.

### Check it by computer
```python
from fractions import Fraction as F
for p in [F(1, 2), F(1, 3), F(1, 10)]:
    E = sum(k * (1 - p)**(k - 1) * p for k in range(1, 2000))
    print(p, float(E), 1 / p)          # the sum matches 1/p: 2, 3, 10
```

### Sources
- [Lesson: Random variables and distributions](/lessons/random-variables-and-distributions)
- [Geometric distribution](https://en.wikipedia.org/wiki/Geometric_distribution)

## A5 | mcq | Graph theory · in-degree and out-degree | a | m=3 part=A
In a finite directed graph every vertex has exactly three incoming edges. Which statement must be true?
- Some vertex has at least three outgoing edges.
- Every vertex has exactly three outgoing edges.
- Some vertex has exactly three outgoing edges.
- None of the above.

### Method 1: Shortcut, total in-degree equals total out-degree
1. Every edge has one head and one tail, so the sum of in-degrees equals the sum of out-degrees. With $n$ vertices both sums are $3n$.
2. If every vertex had at most two outgoing edges, the out-degree sum would be at most $2n < 3n$. So some vertex has out-degree at least 3. **Answer (a).**

### Method 2: A counterexample for (b) and (c)
1. Take vertices $a, b, c, d$ and edges (self-loops allowed in a directed graph here) $a{\to}a, a{\to}b, a{\to}c, a{\to}d$, $b{\to}a, b{\to}b, b{\to}c, b{\to}d$, $c{\to}a, c{\to}d$, $d{\to}b, d{\to}c$.
2. Each vertex receives exactly three edges, but the out-degrees are 4, 4, 2, 2. No vertex has out-degree exactly 3, so (b) and (c) can fail, and (d) is wrong because (a) always holds.

### Check it by computer
```python
E = ["aa","ab","ac","ad","ba","bb","bc","bd","ca","cd","db","dc"]
print({v: sum(e[1] == v for e in E) for v in "abcd"})   # in-degrees: all 3
print({v: sum(e[0] == v for e in E) for v in "abcd"})   # out-degrees: 4, 4, 2, 2
```

### Sources
- [Lesson: Graph theory](/lessons/graph-theory)
- [Degree (graph theory): directed graphs](https://en.wikipedia.org/wiki/Degree_(graph_theory))
