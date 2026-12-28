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
notes: Exam held on 24 May 2025. Questions are restated in our own words; open the official paper for the exact wording and figures (the automaton of A1 is described in words). In this paper a "graph" is finite, undirected, with no self-loops and at most one edge between two vertices. The long answers here are model solutions written by us; CMI's own solutions are linked above.
---

## A1 | msq | Automata · reading a finite automaton | a;b;d | m=3 part=A
Figure 1 of the paper shows an automaton over $\{0, 1\}$ with states $q_0, \dots, q_5$, start state $q_0$ and final states $q_0, q_3, q_5$. Its edges: from $q_0$, on 1 to $q_4$ and to $q_1$, on 0 to $q_5$ and to $q_2$. $q_5$ and $q_4$ each loop on 0, and 1 moves between them ($q_4 \to q_5$ and $q_5 \to q_4$). $q_1$ loops on 1 and goes to $q_2$ on 0; $q_2$ loops on 1 and goes to $q_3$ on 0; $q_3$ loops on 1. There are no other edges. Which of these strings does it accept?
- 00111
- 00110110
- 011010
- the empty string $\varepsilon$

### Method 1: Shortcut, see the two branches
1. $q_0$ has two edges on 1 and two on 0, so this is an NFA: the first letter chooses a branch, and a string is accepted if either branch ends in a final state.
2. Left branch ($q_4$, $q_5$): 0 never changes the state and 1 switches between them. Entering on 1 lands in $q_4$, on 0 in $q_5$, so the run sits in $q_5$ exactly when the number of 1s read is even. $q_5$ is final: this branch accepts "even number of 1s".
3. Right branch ($q_1$, $q_2$, $q_3$): 1 never changes the state, 0 moves one step right, and nothing leaves $q_3$ on 0. Entering on 1 lands in $q_1$ (no 0s yet), on 0 in $q_2$ (one 0). So the run ends in $q_3$ exactly when the string has exactly two 0s. CMI's solutions describe the language the same way: even number of 1s, or exactly two 0s.
4. 00111: three 1s, but exactly two 0s, accepted. 00110110: four 1s, accepted. 011010: three 1s and three 0s, rejected. $\varepsilon$: the run stays in $q_0$, which is final, accepted. **Answer (a), (b) and (d).**

### Method 2: Trace two of them
1. 00111 on the right branch: $q_0 \xrightarrow{0} q_2 \xrightarrow{0} q_3 \xrightarrow{1} q_3 \xrightarrow{1} q_3 \xrightarrow{1} q_3$, ending in a final state.
2. 011010 on the left branch: $q_0 \xrightarrow{0} q_5 \xrightarrow{1} q_4 \xrightarrow{1} q_5 \xrightarrow{0} q_5 \xrightarrow{1} q_4 \xrightarrow{0} q_4$, not final. On the right branch: $q_0 \xrightarrow{0} q_2 \xrightarrow{1} q_2 \xrightarrow{1} q_2 \xrightarrow{0} q_3 \xrightarrow{1} q_3$, and the last 0 has no edge out of $q_3$, so this run dies. Rejected.
3. The trap is (c): it looks "balanced", but balance is not what either branch checks.

### Check it by computer
```python
d = {("q0","1"): {"q4","q1"}, ("q0","0"): {"q5","q2"},
     ("q5","0"): {"q5"}, ("q4","0"): {"q4"}, ("q4","1"): {"q5"}, ("q5","1"): {"q4"},
     ("q1","1"): {"q1"}, ("q1","0"): {"q2"}, ("q2","1"): {"q2"}, ("q2","0"): {"q3"}, ("q3","1"): {"q3"}}
def accepts(w):
    S = {"q0"}
    for c in w: S = set().union(*[d.get((q, c), set()) for q in S])
    return bool(S & {"q0", "q3", "q5"})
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
A coin shows heads with probability $p$ and tails with probability $1 - p$. It is tossed repeatedly. The paper asks for the expected number of tosses before a head is seen, and defines it as $\sum_{k \ge 1} k\, p_k$, where $p_k$ is the probability that the first head comes on toss $k$ (so the toss that shows the head is counted). What is it?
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

## A6 | mcq | Combinatorics · counting pairs of sets | b | m=3 part=A
$X$ is a set with $n$ elements. How many ordered pairs $(A, B)$ of subsets of $X$ satisfy $A \cap B = \emptyset$?
- $3^n - 2^n$
- $3^n$
- $4^n$
- $2^{n+1}$

### Method 1: Shortcut, each element makes one of three choices
1. For a disjoint pair, each element of $X$ is in $A$ only, in $B$ only, or in neither. It cannot be in both.
2. The choices for different elements are independent, so there are $3 \times 3 \times \dots \times 3 = 3^n$ pairs. **Answer (b).**

### Method 2: Check small cases and see why the others fail
1. $n = 1$, $X = \{x\}$: the pairs are $(\emptyset, \emptyset)$, $(\{x\}, \emptyset)$, $(\emptyset, \{x\})$, so 3. Only $3^n$ gives 3; (a) gives 1, (c) gives 4, (d) gives 4.
2. $4^n$ counts all ordered pairs, disjoint or not (four choices per element, the fourth being "in both"). $3^n - 2^n$ has no natural meaning here.

### Check it by computer
```python
from itertools import product
for n in range(6):
    count = sum(1 for a, b in product(range(2**n), repeat=2) if a & b == 0)
    print(n, count, 3**n)     # the two columns agree
```

### Sources
- [Lesson: Counting and recurrences](/lessons/counting-and-recurrences)
- [Lesson: Sets, relations and lattices](/lessons/sets-relations-lattices)

## A7 | mcq | Probability · Bayes' theorem | d | m=3 part=A
A bowler's deliveries to a batter are 40% good length, 40% short pitched and 20% overpitched. The batter hits a boundary off 40% of good length balls and off 80% of short pitched and of overpitched balls. Given that the last ball went for a boundary, what is the probability that it was short pitched?
- 1/4
- 1/3
- 1/5
- 1/2

### Method 1: Shortcut, think of 100 balls
1. Out of 100 balls, 40 are good length and give $0.4 \times 40 = 16$ boundaries; 40 are short and give $0.8 \times 40 = 32$; 20 are overpitched and give $0.8 \times 20 = 16$.
2. That is $16 + 32 + 16 = 64$ boundaries, of which 32 came off short balls. So the probability is $32/64 = 1/2$. **Answer (d).**

### Method 2: Bayes' theorem
1. $P(\text{boundary}) = 0.4 \cdot 0.4 + 0.4 \cdot 0.8 + 0.2 \cdot 0.8 = 0.64$.
2. $P(\text{short} \mid \text{boundary}) = \frac{0.4 \cdot 0.8}{0.64} = \frac12$.
3. Traps: 1/4 is the chance that the ball was good length (16 of 64), or overpitched (also 16 of 64), not short; 1/3 treats the three types as equally likely. The prior for short is 0.4, and a boundary raises it because short balls go to the boundary more often than the average ball.

### Check it by computer
```python
from fractions import Fraction as F
prior = {"good": F(4, 10), "short": F(4, 10), "over": F(2, 10)}
hit = {"good": F(4, 10), "short": F(8, 10), "over": F(8, 10)}
total = sum(prior[t] * hit[t] for t in prior)
print(total, prior["short"] * hit["short"] / total)   # 16/25 1/2
```

### Sources
- [Lesson: Conditional probability and Bayes](/lessons/conditional-probability-bayes)
- [Bayes' theorem](https://en.wikipedia.org/wiki/Bayes%27_theorem)

## A8 | mcq | Programming · tracing recursion | c | m=3 part=A
For a non-negative integer $n$, the function foo returns 0 if $n = 0$, returns 1 if $n = 1$, returns 3 if $n = 2$, and otherwise returns $n + \text{foo}(n-1) + \text{foo}(n-2)$. What does foo(5) return?
- 10
- 14
- 26
- 35

### Method 1: Shortcut, build the values from the bottom up
1. foo(0) = 0, foo(1) = 1, foo(2) = 3.
2. foo(3) = 3 + 3 + 1 = 7.
3. foo(4) = 4 + 7 + 3 = 14.
4. foo(5) = 5 + 14 + 7 = 26. **Answer (c).**

### Method 2: Where the wrong options come from
1. 14 is foo(4), what you get if you stop one level early.
2. 10 and 35 come from slips such as forgetting the "+ n" term or adding foo(3) twice. Writing the table of values, as above, avoids both.

### Check it by computer
```python
def foo(n):
    if n == 0: return 0
    if n == 1: return 1
    if n == 2: return 3
    return n + foo(n - 1) + foo(n - 2)
print([foo(n) for n in range(6)])   # [0, 1, 3, 7, 14, 26]
```

### Sources
- [Lesson: C programming and recursion](/lessons/c-programming-and-recursion)
- [Recursion (computer science)](https://en.wikipedia.org/wiki/Recursion_(computer_science))

## A9 | mcq | Algorithms · running time of recursion | d | m=3 part=A
For the same function foo, which best describes the running time of foo($m$) (counting the recursive calls as written, with no memoisation)?
- Linear in $m$
- Quadratic in $m$
- Cubic in $m$
- Exponential in $m$

### Method 1: Shortcut, it is the Fibonacci recursion in disguise
1. Each call with $n \ge 3$ makes two calls, on $n - 1$ and $n - 2$, and does constant extra work. So the time satisfies $T(n) = T(n-1) + T(n-2) + c$.
2. This grows like the Fibonacci numbers, about $\varphi^n$ with $\varphi = (1 + \sqrt5)/2 \approx 1.618$. **Answer (d): exponential in $m$.**

### Method 2: A lower bound you can see
1. $T(n) \ge 2\,T(n-2)$, because $T(n-1) \ge T(n-2)$. Unrolling, $T(n) \ge 2^{n/2}\,T(\text{small})$, which is exponential.
2. Linear time would need each value to be computed once (a loop or memoisation). The code as written recomputes foo($n-2$) inside foo($n-1$) again and again, so (a), (b), (c) are all too small.

### Check it by computer
```python
calls = 0
def foo(n):
    global calls; calls += 1
    if n <= 2: return [0, 1, 3][n]
    return n + foo(n - 1) + foo(n - 2)
for m in [10, 20, 25, 30]:
    calls = 0; foo(m); print(m, calls)
# 10 109, 20 13529, 25 150049, 30 1664079: about 1.618 times more per step
```

### Sources
- [Lesson: Greedy, divide and conquer, dynamic programming](/lessons/greedy-divide-dp)
- [Fibonacci number: computation](https://en.wikipedia.org/wiki/Fibonacci_sequence)

## A10 | msq | Concurrency · interleavings | b;c;d | m=3 part=A
A shared variable $x$ starts at 0. Two processes run in parallel, and any number of lines of one may run between two lines of the other. proc1 runs: temp1 = x; x = temp1 + 1; temp1 = x; x = temp1 + 1. proc2 runs: temp2 = x; x = temp2 + 1. Here temp1 and temp2 are local. Which values of $x$ are possible when both have finished?
- 0
- 1
- 2
- 3

### Method 1: Shortcut, find a schedule for each value
1. **3**: run proc1 fully ($x$ becomes 2), then proc2 ($x$ becomes 3). No updates are lost.
2. **2**: proc1 reads 0 and writes 1; proc2 reads 1; proc1 reads 1 and writes 2; proc2 writes $1 + 1 = 2$. One update is lost.
3. **1**: proc2 reads 0; proc1 runs fully, so $x = 2$; proc2 then writes $0 + 1 = 1$, wiping out both of proc1's increments.
4. **0** is impossible: the last write to $x$ is some "temp + 1" with temp $\ge 0$, so $x \ge 1$ at the end. **Answer (b), (c) and (d).**

### Method 2: Why 1 is the minimum
1. Every write stores (a value read earlier) + 1, and every value read is at least 0. So whichever write happens last leaves $x \ge 1$.
2. The value 1 is reached by the "stale read" of Method 1 step 3: proc2's read happens before everything else and its write after everything else.

### Check it by computer
```python
from itertools import combinations
p1 = ["r1", "w1", "r1", "w1"]; p2 = ["r2", "w2"]
out = set()
for pos in combinations(range(6), 2):        # where proc2's two lines go
    x = t1 = t2 = 0; i = j = 0
    for k in range(6):
        if k in pos: op = p2[j]; j += 1
        else: op = p1[i]; i += 1
        if op == "r1": t1 = x
        elif op == "w1": x = t1 + 1
        elif op == "r2": t2 = x
        else: x = t2 + 1
    out.add(x)
print(sorted(out))   # [1, 2, 3]
```

### Sources
- [Lesson: Synchronisation](/lessons/synchronisation)
- [Race condition](https://en.wikipedia.org/wiki/Race_condition)

## B1 | long | Automata · regularity (palindrome suffixes) | - | m=10 part=B
Over $\Sigma = \{a, b\}$, let $L$ be the set of strings that end with a palindrome of length at least 2. Is $L$ regular? Justify your answer with a finite automaton, or prove that $L$ is not regular.

### Method 1: Shortcut, the last letter decides
1. Claim: $x \in L$ exactly when the last letter of $x$ also appears somewhere earlier in $x$. So $L = \Sigma^* a b^* a \;\cup\; \Sigma^* b a^* b$, which is regular.
2. Why "earlier occurrence" is enough: say $x$ ends in $a$ and the closest earlier $a$ is followed only by $b$'s. Then $x$ ends with $a b^k a$ for some $k \ge 0$, and $a b^k a$ reads the same backwards. It has length $k + 2 \ge 2$, so $x \in L$. The same works with $a$ and $b$ swapped.
3. Why it is needed: a palindrome of length at least 2 starts and ends with the same letter. If $x$ ends with such a palindrome, its first letter is an earlier copy of the last letter of $x$.
4. So the question looks hard (palindromes usually need memory), but only the last letter and "have we seen it before" matter. **$L$ is regular.**

### Method 2: An explicit NFA
1. States $q_0, q_1, q_2, q_3, q_4$; start $q_0$; accepting $q_2$ and $q_4$.
2. $q_0$ loops on $a$ and $b$ (it skips any prefix). From $q_0$, $a$ also leads to $q_1$, and $b$ also leads to $q_3$.
3. $q_1$ loops on $b$ and goes to $q_2$ on $a$. $q_3$ loops on $a$ and goes to $q_4$ on $b$. $q_2$ and $q_4$ have no outgoing edges.
4. A run ends in $q_2$ exactly when the input ends in $a b^k a$, and in $q_4$ exactly when it ends in $b a^k b$. By Method 1 this is $L$.
5. A DFA also works: remember the set of letters seen before the last one, and the last letter (accept when the last letter is in that set). That is a finite amount of memory.

### Check it by computer
```python
import itertools, re
def in_L(x):              # some suffix of length >= 2 is a palindrome
    return any(x[i:] == x[i:][::-1] for i in range(len(x) - 1))
bad = [x for n in range(13) for x in map("".join, itertools.product("ab", repeat=n))
       if in_L(x) != bool(re.fullmatch(r"[ab]*(ab*a|ba*b)", x))]
print(bad)   # [] : the two descriptions agree on all strings up to length 12
```

### Sources
- [Lesson: Finite automata](/lessons/finite-automata)
- [CMI's official solutions](https://www.cmi.ac.in/admissions/sample-qp/pgcs2025-solutions.pdf)

## B2 | long | Automata · building DFAs and NFAs | - | m=10 part=B
(a) Over $\{0, 1\}$, let $L$ be the set of strings in which the substring 01 occurs as many times as the substring 10. Give a finite automaton for $L$.
(b) Let $L = \{1^x 0^y 1^z \mid x > 0,\ y \ge 0,\ z > 0\}$, where $1^x$ means $x$ ones in a row. Give an NFA with 3 states for $L$ and prove that it is correct.

### Method 1: Shortcut, for (a) the first and last letters decide
1. **(a)** Read the string as blocks of equal letters. Each change from 0 to 1 is one 01, and each change from 1 to 0 is one 10. The changes must alternate, so the two counts differ by at most 1.
2. They are equal exactly when the string starts and ends with the same letter (or is empty). For example 0110 has one 01 and one 10; 011 has one 01 and no 10.
3. So $L = \varepsilon + 0 + 1 + 0(0+1)^*0 + 1(0+1)^*1$. A DFA: start state $s$ (accepting, for $\varepsilon$); on 0 go to $A_0$, on 1 go to $A_1$.
4. $A_0$ means "started with 0, last letter 0" (accepting) and $B_0$ means "started with 0, last letter 1" (rejecting). $A_0$ goes to $A_0$ on 0 and to $B_0$ on 1; $B_0$ goes to $A_0$ on 0 and stays on 1. $A_1$, $B_1$ are the same with 0 and 1 swapped; $A_1$ is accepting. **Accepting states: $s$, $A_0$, $A_1$.**
5. Note: CMI's printed expression is $\varepsilon + 0(0+1)^*0 + 1(0+1)^*1$, which leaves out the one-letter strings 0 and 1. Both have zero 01s and zero 10s, so they belong to $L$, and our DFA accepts them.

### Method 2: The 3-state NFA for (b), with its proof
1. States $q_0$ (start), $q_1$, $q_2$ (the only accepting state). Edges: $q_0 \xrightarrow{1} q_0$, $q_0 \xrightarrow{1} q_1$, $q_1 \xrightarrow{0} q_1$, $q_1 \xrightarrow{1} q_2$, $q_2 \xrightarrow{1} q_2$. No other edges.
2. Claim, for every string $w$: (i) $q_0 \in \delta^*(q_0, w)$ iff $w \in 1^*$; (ii) $q_1 \in \delta^*(q_0, w)$ iff $w = 1^x 0^y$ with $x > 0$, $y \ge 0$; (iii) $q_2 \in \delta^*(q_0, w)$ iff $w = 1^x 0^y 1^z$ with $x, z > 0$, $y \ge 0$.
3. Base case $w = \varepsilon$: $\delta^*(q_0, \varepsilon) = \{q_0\}$, and $\varepsilon$ is in $1^*$ but in neither of the other two sets. All three claims hold.
4. Step from $w$ to $wc$. (i) $q_0$ is entered only from $q_0$ on 1, so $q_0 \in \delta^*(q_0, wc)$ iff $w \in 1^*$ and $c = 1$, i.e. $wc \in 1^*$ (and $wc \ne \varepsilon$).
5. (ii) $q_1$ is entered from $q_0$ on 1 or from $q_1$ on 0. So $wc$ reaches $q_1$ iff ($w \in 1^*$, $c = 1$) or ($w = 1^x0^y$ with $x>0$, $c = 0$), i.e. iff $wc = 1^{x'} 0^{y'}$ with $x' > 0$.
6. (iii) $q_2$ is entered from $q_1$ on 1 or from $q_2$ on 1. So $wc$ reaches $q_2$ iff $c = 1$ and $w$ is $1^x 0^y$ ($x > 0$) or $1^x 0^y 1^z$ ($x, z > 0$), i.e. iff $wc = 1^x 0^y 1^{z'}$ with $x, z' > 0$.
7. Since $q_2$ is the only accepting state, claim (iii) says the NFA accepts exactly $L$. **Done.**

### Check it by computer
```python
import itertools, re
cnt = lambda s, t: sum(s[i:i+2] == t for i in range(len(s) - 1))
def dfa_a(w):                     # the 5-state DFA of part (a)
    st = "s"
    for c in w:
        if st == "s": st = "A" + c
        else:
            first = st[1]
            st = ("A" if c == first else "B") + first
    return st in ("s", "A0", "A1")
def nfa_b(w):                     # the 3-state NFA of part (b)
    d = {("q0","1"): {"q0","q1"}, ("q1","0"): {"q1"}, ("q1","1"): {"q2"}, ("q2","1"): {"q2"}}
    S = {"q0"}
    for c in w: S = set().union(*[d.get((q, c), set()) for q in S])
    return "q2" in S
words = ["".join(p) for n in range(12) for p in itertools.product("01", repeat=n)]
print(all(dfa_a(w) == (cnt(w, "01") == cnt(w, "10")) for w in words),
      all(nfa_b(w) == bool(re.fullmatch("1+0*1+", w)) for w in words))   # True True
```

### Sources
- [Lesson: Finite automata](/lessons/finite-automata)
- [Nondeterministic finite automaton](https://en.wikipedia.org/wiki/Nondeterministic_finite_automaton)
- [CMI's official solutions](https://www.cmi.ac.in/admissions/sample-qp/pgcs2025-solutions.pdf)

## B3 | long | Sets and functions · bijections and fixed points | - | m=10 part=B
(a) $X$ and $Y$ are finite sets and $f : X \to Y$. Show that $f$ is a bijection if and only if $f(X \setminus A) = Y \setminus f(A)$ for every subset $A \subseteq X$.
(b) $S$ is a nonempty set and $\mathcal P$ is the set of all its subsets. $f : \mathcal P \to \mathcal P$ is monotone: $X \subseteq Y$ implies $f(X) \subseteq f(Y)$. Show that some $T \subseteq S$ has $f(T) = T$.

### Method 1: Shortcut, test (a) on the empty set and on single points; for (b) take the union of all "growing" sets
1. **(a), bijection implies the identity.** Injective means images of different points differ, so $f(X \setminus A)$ and $f(A)$ share nothing. Surjective means $f(X \setminus A) \cup f(A) = f(X) = Y$. Together, $f(X \setminus A) = Y \setminus f(A)$.
2. **(a), identity implies bijection.** Take $A = \emptyset$: $f(X) = Y \setminus \emptyset = Y$, so $f$ is onto.
3. For one-to-one, take $x \ne x'$ and $A = \{x\}$. Then $f(X \setminus \{x\}) = Y \setminus \{f(x)\}$. Since $x' \in X \setminus \{x\}$, $f(x')$ lies in $Y \setminus \{f(x)\}$, so $f(x') \ne f(x)$. **So $f$ is a bijection.**
4. **(b)** Let $T$ be the union of all sets $X$ with $X \subseteq f(X)$ (there is at least one, $X = \emptyset$).
5. $T \subseteq f(T)$: each such $X$ satisfies $X \subseteq T$, so $X \subseteq f(X) \subseteq f(T)$ by monotonicity. A union of subsets of $f(T)$ is a subset of $f(T)$.
6. $f(T) \subseteq T$: apply $f$ to $T \subseteq f(T)$ to get $f(T) \subseteq f(f(T))$. So $f(T)$ is itself one of the sets in the union, hence $f(T) \subseteq T$.
7. Both inclusions give **$f(T) = T$**. This is the Knaster–Tarski fixed point theorem for subsets.

### Method 2: For finite $S$, climb from the empty set
1. Put $X_0 = \emptyset$ and $X_{k+1} = f(X_k)$. Then $X_0 \subseteq X_1$ (anything contains $\emptyset$).
2. If $X_k \subseteq X_{k+1}$, monotonicity gives $f(X_k) \subseteq f(X_{k+1})$, i.e. $X_{k+1} \subseteq X_{k+2}$. So the chain only grows.
3. A growing chain of subsets of a finite set can grow at most $|S|$ times, so some $X_k = X_{k+1} = f(X_k)$. Take $T = X_k$.
4. Common mistake in (a): proving only "$\subseteq$" in one direction. The identity is an equality of sets, so both inclusions are needed, and each uses one half of "bijection".

### Check it by computer
```python
import itertools, random
S = range(4)
subsets = [frozenset(c) for r in range(5) for c in itertools.combinations(S, r)]
random.seed(1)
for trial in range(200):          # random monotone maps f(X) = C ∪ (union of g(x) for x in X)
    C = frozenset(x for x in S if random.random() < 0.2)
    g = {x: frozenset(y for y in S if random.random() < 0.3) for x in S}
    f = lambda X: C.union(*[g[x] for x in X])
    T = frozenset()
    while f(T) != T: T = f(T)
    assert f(T) == T
print("fixed point found in all 200 trials")
```

### Sources
- [Lesson: Sets, relations and lattices](/lessons/sets-relations-lattices)
- [Knaster–Tarski theorem](https://en.wikipedia.org/wiki/Knaster%E2%80%93Tarski_theorem)

## B4 | long | Combinatorics · Ramsey and pigeonhole | - | m=10 part=B
Seventeen students each play every other student exactly once. Each game is chess, Go or Hex. Prove that there are three students whose three games against one another are all of the same type.

### Method 1: Shortcut, pigeonhole twice
1. Fix a student $v$. They play 16 games, of three types, so by pigeonhole at least $\lceil 16/3 \rceil = 6$ games are of one type, say chess, against students $u_1, \dots, u_6$.
2. If any two of $u_1, \dots, u_6$ played chess against each other, those two and $v$ form an all-chess triple. Done.
3. Otherwise all 15 games among $u_1, \dots, u_6$ are Go or Hex. Fix $u_1$: it plays 5 of them, so at least 3 are of one type, say Go, against $w_1, w_2, w_3$.
4. If any two of the $w$'s played Go, they and $u_1$ form an all-Go triple. If not, all three games among $w_1, w_2, w_3$ are Hex, an all-Hex triple. **In every case a one-type triple exists.**

### Method 2: The idea in graph language
1. Colour the edges of the complete graph $K_{17}$ with three colours. Step 3 of Method 1 is the classic fact that any 2-colouring of $K_6$ has a one-coloured triangle ($R(3,3) = 6$).
2. Step 1 reduces 17 to 6 because $16 = 3 \times 5 + 1$ forces a colour class of size 6. In fact $R(3,3,3) = 17$ exactly: with 16 students there is a three-colouring with no one-type triple, so 17 is the smallest number that works.

### Check it by computer
```python
import itertools
E = list(itertools.combinations(range(6), 2))
T = list(itertools.combinations(range(6), 3))
def mono(col):                    # is there a one-colour triangle?
    c = dict(zip(E, col))
    return any(c[(a, b)] == c[(a, d)] == c[(b, d)] for a, b, d in T)
print(all(mono(col) for col in itertools.product([0, 1], repeat=15)))   # True: R(3,3) <= 6
```

### Sources
- [Lesson: Graph theory](/lessons/graph-theory)
- [Ramsey's theorem](https://en.wikipedia.org/wiki/Ramsey%27s_theorem)

## B5 | long | Graph theory · degrees along a shortest path | - | m=10 part=B
$G$ is a connected graph on $n$ vertices, $s$ and $t$ are two of its vertices, and $P$ is a shortest path from $s$ to $t$. Writing $\deg(v)$ for the degree of $v$ in $G$, prove that $\sum_{v \in P} \deg(v) \le 3n$.

### Method 1: Shortcut, vertices three apart on a shortest path share no neighbour
1. Number the path $v_1 = s, v_2, \dots, v_k = t$. Because $P$ is shortest, the distance from $v_i$ to $v_j$ in $G$ is exactly $|i - j|$.
2. Suppose $|i - j| \ge 3$ and some vertex $w$ is adjacent to both $v_i$ and $v_j$. Then $v_i, w, v_j$ is a walk of length 2 between them, so their distance is at most $2 < 3$. Contradiction. So $N(v_i) \cap N(v_j) = \emptyset$.
3. Split the path vertices by position modulo 3: $X = \{v_1, v_4, v_7, \dots\}$, $Y = \{v_2, v_5, \dots\}$, $Z = \{v_3, v_6, \dots\}$. Inside one class, any two vertices are at least 3 apart on the path.
4. So the neighbourhoods of the vertices in $X$ are pairwise disjoint subsets of the $n$ vertices, and $\sum_{v \in X} \deg(v) = \sum_{v \in X} |N(v)| \le n$. The same holds for $Y$ and for $Z$.
5. Adding the three classes: $\sum_{v \in P} \deg(v) \le n + n + n = 3n$. **Done.** (A class may have one vertex or none; the bound still holds, since one degree is at most $n - 1$.)

### Method 2: Why the classes must be three apart, not two
1. Two vertices two steps apart on $P$, like $v_1$ and $v_3$, do share a neighbour: $v_2$. So splitting into two classes (even and odd positions) does not give disjoint neighbourhoods, and the bound $2n$ would be false in general.
2. Example: take all edges among $n$ vertices except the edge $st$. A shortest path is $s, a, t$, with degree sum $(n-2) + (n-1) + (n-2) = 3n - 5$. That is more than $2n$ once $n > 5$, and it shows that $3n$ is close to the truth. Three classes are exactly what the "shortcut of length 2" argument allows.

### Check it by computer
```python
import random
from collections import deque
random.seed(7)
worst = 0
for trial in range(300):
    n = random.randint(4, 30); p = random.random() * 0.5
    adj = {v: set() for v in range(n)}
    for u in range(n):
        for v in range(u + 1, n):
            if random.random() < p: adj[u].add(v); adj[v].add(u)
    s, t = 0, n - 1
    par = {s: None}; q = deque([s])
    while q:
        u = q.popleft()
        for v in adj[u]:
            if v not in par: par[v] = u; q.append(v)
    if t not in par: continue
    path, v = [], t
    while v is not None: path.append(v); v = par[v]
    worst = max(worst, sum(len(adj[v]) for v in path) / (3 * n))
print(worst <= 1, round(worst, 3))   # the ratio never exceeds 1
```

### Sources
- [Lesson: Graph theory](/lessons/graph-theory)
- [Lesson: Graph traversals](/lessons/graph-traversals)
- [CMI's official solutions](https://www.cmi.ac.in/admissions/sample-qp/pgcs2025-solutions.pdf)

## B6 | long | Data structures · prefix-sum tree | - | m=10 part=B
An array $A$ of $n$ numbers ($n$ a power of 2) is stored in a full binary tree: the leaves, left to right, hold $A[1], \dots, A[n]$, and every internal node holds the sum of the leaves below it. Two operations are wanted: psum($i$) returns $A[1] + \dots + A[i]$, and add($y$, $i$) replaces $A[i]$ by $A[i] + y$.
(a) Draw the tree for $A = [-2, 1, 4, -3, 6, 7, 9, -5]$.
(b) How is the tree updated for add($y$, $i$), and how long does it take as a function of $n$, if arithmetic itself is free?
(c) Give an algorithm for psum($i$), $1 \le i \le n - 1$, with its running time. What is the running time of psum($n$)?

### Method 1: Shortcut, every operation walks one root-to-leaf path
1. **(a)** Leaves: $-2, 1, 4, -3, 6, 7, 9, -5$. Pair sums (level above): $-1, 1, 13, 4$. Next level: $-1 + 1 = 0$ and $13 + 4 = 17$. Root: $0 + 17 = 17$, the sum of the whole array.
2. **(b)** The leaf for $A[i]$ and exactly the nodes above it (its ancestors) contain $A[i]$ in their sums. So add $y$ to leaf $i$ and to each node on the path from it up to the root. The tree has height $\log_2 n$, so this touches $\log_2 n + 1$ nodes. Even with free arithmetic, walking the path costs **$O(\log n)$.**
3. **(c)** Start at the root, which covers positions $1..s$ with $s = n$. If $i = s$, return this node's value. If $i \le s/2$, the answer lies entirely in the left half: go left with the same $i$.
4. Otherwise the whole left half is included: return (value of the left child) $+$ psum of the first $i - s/2$ positions of the right half, found by recursing into the right child.
5. Each step reads at most one stored value and goes down one level, so psum($i$) takes **$O(\log n)$** time. psum($n$) is just the root's value: **$O(1)$**.
6. Example: psum(6) $=$ (left subtree of root, 0) $+$ (node over 6, 7, which is 13) $= 13$. Indeed $-2 + 1 + 4 - 3 + 6 + 7 = 13$.

### Method 2: About the bound in CMI's solution
1. CMI's solution describes the same recursion and states its time as $O(n)$ in general. That is a correct upper bound, but not tight.
2. In the recursion, the call on the left child with $i = s/2$ stops at once (it is the "$i = s$" case), so each level makes only one real recursive call: $T(s) = T(s/2) + O(1)$, which gives $O(\log s)$.
3. This structure is the idea behind segment trees and Fenwick (binary indexed) trees, which give both operations in $O(\log n)$.

### Check it by computer
```python
A = [-2, 1, 4, -3, 6, 7, 9, -5]; n = len(A)
tree = [0] * (2 * n)                       # node k has children 2k, 2k+1; leaves at n..2n-1
for i, a in enumerate(A): tree[n + i] = a
for k in range(n - 1, 0, -1): tree[k] = tree[2 * k] + tree[2 * k + 1]
print(tree[1:n])                           # [17, 0, 17, -1, 1, 13, 4]
steps = 0
def psum(k, s, i):                         # node k covers s leaves; sum of its first i leaves
    global steps; steps += 1
    if i == s: return tree[k]
    if i <= s // 2: return psum(2 * k, s // 2, i)
    return tree[2 * k] + psum(2 * k + 1, s // 2, i - s // 2)
print([psum(1, n, i) for i in range(1, n + 1)])   # [-2, -1, 3, 0, 6, 13, 22, 17]
steps = 0; psum(1, n, 7); print(steps)    # 4 calls = log2(8) + 1
```

### Sources
- [Lesson: Trees, BSTs and heaps](/lessons/trees-bst-heaps)
- [Segment tree](https://en.wikipedia.org/wiki/Segment_tree)
- [Fenwick tree](https://en.wikipedia.org/wiki/Fenwick_tree)

## B7 | long | Graph algorithms · shortest paths (snakes and ladders) | - | m=10 part=B
A board has squares 1 to 100. A ladder joins a square (its foot) to a higher square (its top); a snake joins a square (its head) to a lower square (its tail). No square holds both a snake head and a ladder foot. The token starts on square 1. In each round you choose a number from 1 to 10 (no dice) and move the token forward that many squares; if it lands on a snake head it slides to the tail, and if it lands on a ladder foot it climbs to the top. The goal is square 100.
(a) Can a board make square 100 unreachable?
(b) Model the board as a graph.
(c) Give an algorithm for the least number of rounds needed to get from square 1 to square 100.

### Method 1: Shortcut, one round is one edge, so use breadth-first search
1. **(a) Yes.** Put a snake head on each of the squares 90 to 99, each with its tail on some square below 90, and have no ladders. A token resting on square 89 or lower cannot reach 100 in one move (that needs at least 11), so it must first land on one of 90 to 99, and every such landing slides it back below 90. The token never rests above 89, so **100 is never reached**.
2. **(b)** Make one vertex per square. For a square $x$ where the token can rest and each choice $k = 1, \dots, 10$ with $x + k \le 100$ (we assume a move may not run past 100), add a directed edge from $x$ to the square where the token ends: $x + k$ itself, or the tail or top reached from it.
3. Now one round is exactly one edge, and the rounds needed are the number of edges on a path from 1 to 100.
4. **(c)** Run breadth-first search from vertex 1. BFS finds, for every vertex, the fewest edges needed to reach it. The BFS distance of 100 is the answer; if BFS never reaches 100, report that it is impossible (as in part (a)).
5. Time: at most 100 vertices and 10 edges out of each, so $O(100 \times 10)$; for a board with $N$ squares and moves up to $m$, it is $O(Nm)$. **Answer: BFS on the "one edge per round" graph.**

### Method 2: A weighted model, the idea of CMI's solution
1. Keep a vertex for every square, including snake heads and ladder feet. Give each forward move of a round weight 1, and give each snake edge (head to tail) and ladder edge (foot to top) weight 0, since sliding or climbing does not cost a round.
2. The least total weight of a path from 1 to 100 is the least number of rounds. Dijkstra's algorithm finds it, as CMI's solution does; with only weights 0 and 1, a "0-1 BFS" with a double-ended queue does it in linear time.
3. Plain BFS on this weighted graph would be wrong: it would count a slide or climb as a round. That is the trap the weight 0 avoids.

### Check it by computer
```python
from collections import deque
def rounds(jump):                 # jump: square -> where a snake/ladder sends you
    dist = {1: 0}; q = deque([1])
    while q:
        x = q.popleft()
        for k in range(1, 11):
            y = x + k
            if y > 100: break
            y = jump.get(y, y)
            if y not in dist: dist[y] = dist[x] + 1; q.append(y)
    return dist.get(100)
print(rounds({}))                                   # 10: plain board, 99 squares to cover, at most 10 per round
print(rounds({s: 50 for s in range(90, 100)}))      # None: the board of part (a)
print(rounds({2: 99}))                              # 2: move 1 to square 2, climb to 99, move 1
```

### Sources
- [Lesson: MST and shortest paths](/lessons/mst-and-shortest-paths)
- [Lesson: Graph traversals](/lessons/graph-traversals)
- [Breadth-first search](https://en.wikipedia.org/wiki/Breadth-first_search)
