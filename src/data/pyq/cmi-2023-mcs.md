---
id: cmi-2023-mcs
exam: cmi
year: 2023
subject: Computer Science (M.Sc./Ph.D.)
title: CMI 2023, M.Sc./Ph.D. Computer Science entrance
paper: https://www.cmi.ac.in/admissions/sample-qp/pgcs2023.pdf
source: official
status: verified
key: Checked against CMI's own solutions (https://www.cmi.ac.in/admissions/sample-qp/pgcs2023-solutions.pdf); every Part A answer and every final result in Part B agrees with them, apart from one slip in a regular expression in B1 that is explained there.
marking: 100 marks. Part A has 10 multiple-choice questions at 3 marks each, each with exactly one right option, answered on the computer; the paper states no negative marks. Part B has 7 long questions at 10 marks each.
notes: Questions are restated in our own words; open the official paper for the exact wording and the automaton figure of A6, which is given here by the language it accepts, as CMI's solutions describe it. In this paper a "graph" is undirected with no self-loops. The long answers here are model solutions written by us; CMI's own solutions are linked above.
---

## A1 | mcq | Combinatorics · counting orderings | b | m=3 part=A
A candy factory uses 5 flavours, A, B, C, D and E. Every candy uses one or more of the flavours, and each non-empty set of flavours gives a different candy. Each kid ranks all the possible candies in a strict order of preference (a total order). No two kids at a party may have the same preference order. What is the largest number of kids who can come to the party?
- $2^{5!} - 1$
- $(2^5 - 1)!$
- $\frac{5 \cdot 4}{2} - 1$
- $5 \cdot 5$

### Method 1: Shortcut, count the candies, then count their orderings
1. A candy is a non-empty subset of the 5 flavours, so there are $2^5 - 1 = 31$ different candies.
2. A preference order is a ranking of all 31 candies, and the number of rankings of 31 things is $31!$.
3. If more than $31!$ kids came, two would share an order (pigeonhole), and $31!$ kids with all different orders is possible. So the maximum is $(2^5-1)! = 31!$. **Answer (b).**
4. Why the others fail: $2^{5!}-1$ mixes up where the factorial goes; $\frac{5\cdot 4}{2}-1 = 9$ and $5 \cdot 5 = 25$ count pairs or grid cells, not orderings of candies.

### Check it by computer
```python
import math, itertools
candies = [c for r in range(1, 6) for c in itertools.combinations("ABCDE", r)]
print(len(candies), math.factorial(len(candies)) == math.factorial(2**5 - 1))   # 31 True
```

### Sources
- [Lesson: Counting and recurrences](/lessons/counting-and-recurrences)
- [Permutation](https://en.wikipedia.org/wiki/Permutation)

## A2 | mcq | Combinatorics · counting nested subsets | b | m=3 part=A
How many pairs $(A, B)$ are there with $A \subseteq B \subseteq \{1, 2, \dots, n\}$?
- $2^{n-1}$
- $3^n$
- $2^{n+1}$
- $2^{2n}$

### Method 1: Shortcut, each element makes a three-way choice
1. For each element $i$ there are exactly three possibilities: $i$ is in both $A$ and $B$; $i$ is in $B$ but not in $A$; or $i$ is in neither. ($i \in A$ but not in $B$ is ruled out by $A \subseteq B$.)
2. The choices for different elements are independent, and every combination of choices gives one valid pair. So there are $3^n$ pairs. **Answer (b).**
3. Why the others fail: $2^{2n} = 4^n$ counts all pairs of subsets with no nesting; $2^{n+1}$ and $2^{n-1}$ are far too small (for $n = 1$ the pairs are $(\emptyset,\emptyset), (\emptyset,\{1\}), (\{1\},\{1\})$, which is 3).

### Method 2: Sum over $B$
1. If $|B| = k$, then $A$ can be any of the $2^k$ subsets of $B$.
2. Summing over all $B$: $\sum_{k=0}^{n} \binom{n}{k} 2^k = (1+2)^n = 3^n$ by the binomial theorem.

### Check it by computer
```python
import itertools
for n in range(1, 7):
    count = sum(2**sum(B) for B in itertools.product([0, 1], repeat=n))
    print(n, count, 3**n)      # the two columns agree
```

### Sources
- [Lesson: Sets, relations and lattices](/lessons/sets-relations-lattices)
- [Binomial theorem](https://en.wikipedia.org/wiki/Binomial_theorem)

## A3 | mcq | Probability · linearity of expectation | c | m=3 part=A
2024 kids sit in a circle. Each kid, independently and with probability $\frac12$ each, pokes either the kid on their left or the kid on their right. What is the expected number of kids who are not poked by anyone?
- 1
- 253
- 506
- 1012

### Method 1: Shortcut, linearity of expectation
1. A kid can be poked only by their two neighbours. The kid is unpoked exactly when the left neighbour pokes away (to their own left) and the right neighbour pokes away (to their own right).
2. These two choices are independent, each with probability $\frac12$, so a given kid is unpoked with probability $\frac14$.
3. By linearity of expectation (which needs no independence between kids), the expected number of unpoked kids is $2024 \cdot \frac14 = 506$. **Answer (c).**
4. Why the others fail: 1012 uses probability $\frac12$ (only one neighbour counted); 253 uses $\frac18$; 1 is a guess that ignores the size of the circle.

### Check it by computer
```python
import itertools
from fractions import Fraction
def expected_unpoked(n):            # exact, by trying every choice
    total = 0
    for ch in itertools.product([-1, 1], repeat=n):
        poked = {(i + ch[i]) % n for i in range(n)}
        total += n - len(poked)
    return Fraction(total, 2**n)
print([(n, expected_unpoked(n)) for n in (4, 8, 12)], 2024 // 4)   # always n/4, so 506
```

### Sources
- [Lesson: Random variables and distributions](/lessons/random-variables-and-distributions)
- [Linearity of expectation](https://en.wikipedia.org/wiki/Expected_value#Properties)

## A4 | mcq | Graph theory · triangle-free regular graphs | c | m=3 part=A
A graph is $k$-regular if every vertex has degree exactly $k$. What is the smallest number of vertices a $k$-regular graph with no cycle of length 3 can have?
- $k$
- $k+1$
- $2k$
- $2k+1$

### Method 1: Shortcut, the two ends of an edge need disjoint neighbourhoods
1. Take any edge $uv$. Apart from each other, $u$ has $k-1$ more neighbours and $v$ has $k-1$ more.
2. If $u$ and $v$ shared a neighbour $w$, then $u, v, w$ would be a triangle. So these $2(k-1)$ neighbours are all different, and with $u$ and $v$ the graph has at least $2k$ vertices.
3. The complete bipartite graph $K_{k,k}$ has $2k$ vertices, is $k$-regular and has no odd cycles, so no triangle. The minimum is $2k$. **Answer (c).**
4. Why the others fail: fewer than $k+1$ vertices cannot give degree $k$ at all, and on $k+1$ vertices the only $k$-regular graph is the complete graph, full of triangles (for $k \ge 2$); $2k+1$ is more than needed.

### Check it by computer
```python
import itertools
def exists(n, k):                    # is there a triangle-free k-regular graph on n vertices?
    E = list(itertools.combinations(range(n), 2))
    if n * k % 2: return False
    def rec(i, deg, ch):
        if len(ch) == n * k // 2: return all(d == k for d in deg)
        if i == len(E): return False
        u, v = E[i]
        if deg[u] < k and deg[v] < k and not any({(min(u,w),max(u,w)), (min(v,w),max(v,w))} <= ch for w in range(n)):
            deg[u] += 1; deg[v] += 1; ch.add((u, v))
            if rec(i + 1, deg, ch): return True
            deg[u] -= 1; deg[v] -= 1; ch.discard((u, v))
        return rec(i + 1, deg, ch)
    return rec(0, [0] * n, set())
print([min(n for n in range(k + 1, 3 * k + 2) if exists(n, k)) for k in (1, 2, 3)])   # [2, 4, 6] = 2k
```

### Sources
- [Lesson: Graph theory](/lessons/graph-theory)
- [Complete bipartite graph](https://en.wikipedia.org/wiki/Complete_bipartite_graph)

## A5 | mcq | Graph theory · longest paths | a | m=3 part=A
In a connected graph, take any two paths of maximum length (paths repeat no vertex). Which statement is always true?
- They share at least one vertex, but need not share an edge.
- They share at least one edge.
- They share at least two vertices, but need not share an edge.
- They share at least two edges.

### Method 1: Shortcut, two disjoint longest paths could be joined into a longer one
1. Suppose two longest paths $P$ and $Q$, each with $L$ edges, had no vertex in common. Since the graph is connected, there is a path $R$ from some vertex $x$ of $P$ to some vertex $y$ of $Q$ that meets $P$ and $Q$ only at its ends, with at least one edge.
2. Split $P$ at $x$ and keep the longer piece, of at least $L/2$ edges; do the same for $Q$ at $y$. Joining "longer piece of $P$, then $R$, then longer piece of $Q$" gives a path with at least $L/2 + 1 + L/2 = L + 1$ edges, a contradiction. So any two longest paths share a vertex.
3. They need not share an edge or a second vertex: in a star with centre $c$ and four leaves, the longest paths have 2 edges, and $\ell_1 - c - \ell_2$ and $\ell_3 - c - \ell_4$ share only the vertex $c$. **Answer (a).**
4. The star rules out (b), (c) and (d) in one go, since those two paths share exactly one vertex and no edge.

### Check it by computer
```python
import itertools
def longest_paths(n, adj):
    best, L = [], -1
    def dfs(p):
        nonlocal best, L
        if len(p) - 1 > L: L, best = len(p) - 1, []
        if len(p) - 1 == L: best.append(p)
        for w in adj[p[-1]]:
            if w not in p: dfs(p + [w])
    for s in range(n): dfs([s])
    return best
disjoint = False
for n in range(2, 7):                                  # every connected graph on up to 6 vertices
    E = list(itertools.combinations(range(n), 2))
    for mask in range(1, 1 << len(E)):
        adj = [set() for _ in range(n)]
        for j, (u, v) in enumerate(E):
            if mask >> j & 1: adj[u].add(v); adj[v].add(u)
        seen, st = {0}, [0]
        while st:
            for w in adj[st.pop()]:
                if w not in seen: seen.add(w); st.append(w)
        if len(seen) < n: continue
        P = longest_paths(n, adj)
        disjoint |= any(not set(p) & set(q) for p, q in itertools.combinations(P, 2))
print(disjoint)   # False: longest paths always meet
```

### Sources
- [Lesson: Graph theory](/lessons/graph-theory)
- [Longest path problem](https://en.wikipedia.org/wiki/Longest_path_problem)

## A6 | mcq | Automata · complement of a language | d | m=3 part=A hint="The paper's automaton figure is given here by the language it accepts."
An automaton over the alphabet $\{a, b, c\}$ is drawn in the paper (its edges carry the letter pairs "a, b", "b, c" and "c, a"). It accepts exactly the non-empty words that use at most two different letters, for example $a$, $abba$, $cacc$, but not $abc$ or the empty word. What is the complement of the language it accepts?
- $\{\}$ (the empty set)
- $c^* + a^* + b^*$
- $(a+b)^* + (b+c)^* + (c+a)^*$
- None of the above

### Method 1: Shortcut, list what is left over
1. Every word over $\{a, b, c\}$ uses 0, 1, 2 or 3 different letters. The automaton accepts the words that use 1 or 2 letters.
2. So the complement is the empty word $\varepsilon$ together with all words that use all three letters, such as $abc$ or $ccab$.
3. Option (a) is wrong because $abc$ is in the complement. Option (b) contains $aa$, which is accepted, and misses $abc$. Option (c) is, apart from $\varepsilon$, the accepted language itself, not its complement, and it too misses $abc$. **Answer (d).**

### Method 2: What such an automaton looks like
1. One automaton with this language has a start state that is not accepting and three accepting states, one for each pair of letters. From the start, a letter of the pair $\{a, b\}$ leads to the "$a, b$" state, which loops on $a$ and $b$; likewise for $\{b, c\}$ and $\{c, a\}$. That uses each letter pair on two edges, as in the paper's figure.
2. A word is accepted if some run stays inside one pair's state all the way, which is exactly "non-empty and uses at most two letters".
3. Its complement contains $\varepsilon$ (the start is not accepting) and every word with all three letters, which none of the listed expressions describes.

### Check it by computer
```python
import itertools, re
acc = lambda w: len(w) > 0 and len(set(w)) <= 2
opts = {"b": r"c*|a*|b*", "c": r"[ab]*|[bc]*|[ca]*"}
words = ["".join(p) for n in range(5) for p in itertools.product("abc", repeat=n)]
comp = {w for w in words if not acc(w)}
print(bool(comp))                                           # not empty: (a) fails
for k, rx in opts.items():
    print(k, {w for w in words if re.fullmatch(rx, w)} == comp)   # both False, so (d)
```

### Sources
- [Lesson: Finite automata](/lessons/finite-automata)
- [CMI's official solutions](https://www.cmi.ac.in/admissions/sample-qp/pgcs2023-solutions.pdf)

## A7 | mcq | Automata · closure of regular languages | a | m=3 part=A
Let $L$ be a regular language over $\{a, b\}$ and let $n = 10$. Which statement is true of $L \cup \{a^n b^n\}$?
- It is regular.
- It is context-free, but not regular.
- It is regular, but not context-free.
- It is not context-free.

### Method 1: Shortcut, with $n$ fixed this is a single word
1. Because $n = 10$ is fixed, $\{a^n b^n\}$ is the one-word language $\{a^{10} b^{10}\}$, a finite language, and every finite language is regular.
2. Regular languages are closed under union, so $L \cup \{a^{10}b^{10}\}$ is regular. **Answer (a).**
3. Why the others fail: the trap is to read $\{a^n b^n \mid n \ge 0\}$, which is context-free but not regular; here $n$ is a constant. Option (c) is impossible for any language, since every regular language is context-free; (d) fails for the same reason.

### Sources
- [Lesson: Pumping lemma and closure properties](/lessons/pumping-lemma-and-closure)
- [Regular language: closure properties](https://en.wikipedia.org/wiki/Regular_language#Closure_properties)

## A8 | mcq | Algorithms · asymptotic notation | c | m=3 part=A
Say $f(n) = O(g(n))$ if there are natural numbers $c$ and $x_0$ with $f(n) \le c \cdot g(n)$ for all $n \ge x_0$, and $f(n) = 2^{O(g(n))}$ if there are natural numbers $c$ and $x_0$ with $f(n) \le 2^{c \cdot g(n)}$ for all $n \ge x_0$. Consider (I) $3^n = O(2^n)$ and (II) $3^n = 2^{O(n)}$.
- Both (I) and (II) are true.
- (I) is true and (II) is false.
- (I) is false and (II) is true.
- Both (I) and (II) are false.

### Method 1: Shortcut, a constant factor versus a constant in the exponent
1. (I): $3^n \le c \cdot 2^n$ would mean $(3/2)^n \le c$ for all large $n$, but $(3/2)^n$ grows without bound. So (I) is false.
2. (II): take $c = 2$ and $x_0 = 1$. Then $3^n \le 4^n = 2^{2n}$ for every $n \ge 1$. So (II) is true. **Answer (c).**
3. Why the others fail: a constant factor in front cannot absorb a larger base, which kills (a) and (b); a constant in the exponent can, which kills (d).

### Check it by computer
```python
print((3/2)**60)                                   # about 3.7e10: no constant c bounds 3^n / 2^n
print(all(3**n <= 2**(2*n) for n in range(1, 500)))   # True: c = 2 works for (II)
```

### Sources
- [Lesson: Searching and sorting](/lessons/searching-and-sorting)
- [Big O notation](https://en.wikipedia.org/wiki/Big_O_notation)

## A9 | mcq | Programming · tracing recursion | c | m=3 part=A
All arguments are non-negative integers, and `x div 2` is integer division by 2 (the fraction is dropped).
```
int f(int x, int i) {
  if (i == 0) {
    if (x is even) return 0; else return 1;
  } else {
    return f(x div 2, i-1);
  }
}
```
For how many values of $i$ does `f(1000, i)` return 1?
- 2
- 5
- 6
- 10

### Method 1: Shortcut, f reads one binary digit
1. Each recursive call halves $x$ (dropping the last binary digit) and lowers $i$ by one. At $i = 0$ the function returns the last binary digit of what is left. So `f(x, i)` is bit $i$ of $x$, counting from bit 0 at the right.
2. $1000 = 512 + 256 + 128 + 64 + 32 + 8$, so in binary $1000 = 1111101000_2$, which has six 1s.
3. For $i \ge 10$ the number has shrunk to 0 and the answer is 0. So exactly 6 values of $i$ give 1. **Answer (c).**
4. Why the others fail: 10 is the number of binary digits, not the number of 1s; 5 misses one of the six bits; 2 might come from counting the 1s in the decimal digits.

### Check it by computer
```python
def f(x, i): return x % 2 if i == 0 else f(x // 2, i - 1)
print(bin(1000), sum(f(1000, i) for i in range(64)))   # 0b1111101000 6
```

### Sources
- [Lesson: C programming and recursion](/lessons/c-programming-and-recursion)
- [Binary number](https://en.wikipedia.org/wiki/Binary_number)

## A10 | mcq | Programming · tracing recursion | b | m=3 part=A
All arguments are non-negative integers, and `x div 3` is integer division by 3.
```
int g(int x) {
  if (x <= 2) return 1;
  else return 1 + g(x div 3);
}
```
What is `g(10000)`?
- 3
- 9
- 12
- 15

### Method 1: Shortcut, g counts base-3 digits
1. A number $x \le 2$ has one base-3 digit, and `x div 3` drops the last base-3 digit. So `g(x)` is the number of digits of $x$ in base 3.
2. $3^8 = 6561 \le 10000 < 19683 = 3^9$, so 10000 has 9 digits in base 3 (it is $111201101_3$). **Answer (b).**
3. Why the others fail: 3 is far too few (only numbers below $27$ give 3), and 12 or 15 are too many: those would need $x \ge 3^{11}$ or $x \ge 3^{14}$, far above 10000.

### Method 2: Trace the calls
1. $10000 \to 3333 \to 1111 \to 370 \to 123 \to 41 \to 13 \to 4 \to 1$.
2. That is 8 divisions before reaching a value at most 2, so $g(10000) = 8 + 1 = 9$.

### Check it by computer
```python
def g(x): return 1 if x <= 2 else 1 + g(x // 3)
print(g(10000))   # 9
```

### Sources
- [Lesson: Number representation](/lessons/number-representation)
- [Ternary numeral system](https://en.wikipedia.org/wiki/Ternary_numeral_system)

## B1 | long | Automata · words with a palindrome prefix | - | m=10 part=B note="CMI's solution, as its text reads, gives the complement as ε + a(ε + bΣ*) + b(ε + aΣ*), which would leave out words such as abba that are in L; the complement worked out and checked here is ε + ab* + ba*. The conclusion that L is regular is the same."
Let $\Sigma = \{a, b\}$. A palindrome reads the same forwards and backwards (like $abba$, $aba$, $aa$; but not $aabb$ or $ab$); call it non-trivial if its length is at least 2. Let $L$ be the set of words $w \in \{a,b\}^*$ that can be written as $w = uv$ with $u$ a non-trivial palindrome and $v$ any word, that is, the words with a non-trivial palindrome as a prefix. (a) Give a word in $L$ that is not a palindrome. (b) Give three words not in $L$. (c) If $ax \notin L$ for a word $x \in \Sigma^*$, what can you say about $x$? (d) Show that $L$ is regular.

### Method 1: Shortcut, a word escapes $L$ only while its second letter keeps repeating
1. (a) $aab$: its prefix $aa$ is a non-trivial palindrome, and $aab$ reversed is $baa \ne aab$.
2. (b) $ab$, $abb$, $abbb$ are not in $L$: their prefixes of length at least 2 are $ab, abb, abbb$, all of the form $ab^k$ with $k \ge 1$, and none of these is a palindrome (it starts with $a$ and ends with $b$). The empty word and $a$ are not in $L$ either.
3. (c) Look at the letters of $x$. If $x$ starts with $a$, then $ax$ starts with $aa$, so $ax \in L$. If $x = b^k a y$ for some $k \ge 1$, then $ax$ starts with $a b^k a$, which is a palindrome of length at least 3, so again $ax \in L$. Hence $ax \notin L$ forces $x$ to contain no $a$ at all: $x = b^k$ for some $k \ge 0$. Conversely every $a b^k$ is outside $L$, by step 2. So **$ax \notin L$ exactly when $x \in b^*$** (in particular $x$ is empty or starts with $b$).
4. (d) By the same argument with $a$ and $b$ swapped, $bx \notin L$ exactly when $x \in a^*$. The empty word is not in $L$. So the complement of $L$ is $\overline{L} = \varepsilon + ab^* + ba^*$, a regular expression.
5. Regular languages are closed under complement, so $L = \overline{\overline{L}}$ is regular. Equivalently, $L = aa\Sigma^* + bb\Sigma^* + ab^+a\Sigma^* + ba^+b\Sigma^*$.

### Method 2: A small DFA for $L$
1. States: start $s$; $p_a$ ("read $a$ so far"); $q_a$ ("read $ab^k$, $k \ge 1$"); the mirror states $p_b$ and $q_b$; and an accepting sink $t$.
2. Moves: $s \xrightarrow{a} p_a$, $s \xrightarrow{b} p_b$; $p_a \xrightarrow{a} t$, $p_a \xrightarrow{b} q_a$; $q_a \xrightarrow{b} q_a$, $q_a \xrightarrow{a} t$; mirror for $p_b, q_b$; $t$ loops on both letters.
3. Only $t$ accepts. Reaching $t$ means a prefix $aa$, $ab^ka$, $bb$ or $ba^kb$ was read, each a non-trivial palindrome; the other states are exactly $\varepsilon$, $a$, $ab^+$, $b$, $ba^+$, the words outside $L$. A finite automaton recognises $L$, so $L$ is regular.
4. Note on CMI's solution: it reaches the same conclusion by giving a regular expression for the complement. As its text reads, that expression also contains words like $abba$, which are in $L$, so we use $\varepsilon + ab^* + ba^*$ here, checked by computer below.

### Check it by computer
```python
import itertools, re
def in_L(w): return any(len(u) >= 2 and u == u[::-1] for u in (w[:i] for i in range(2, len(w) + 1)))
words = ["".join(p) for n in range(13) for p in itertools.product("ab", repeat=n)]
print(all((not in_L(w)) == bool(re.fullmatch(r"|ab*|ba*", w)) for w in words))   # True
print(in_L("aab"), in_L("ab"), in_L("abb"), in_L("abbb"), in_L("abba"))           # True False False False True
```

### Sources
- [Lesson: Finite automata](/lessons/finite-automata)
- [Lesson: Pumping lemma and closure properties](/lessons/pumping-lemma-and-closure)
- [CMI's official solutions](https://www.cmi.ac.in/admissions/sample-qp/pgcs2023-solutions.pdf)

## B2 | long | Sets · antichains and complements | - | m=10 part=B
A non-empty collection $S$ of subsets of a set $U$ is called a scattering of $U$ if no member of $S$ is a proper subset of another member: for all $A, B \in S$, $A \not\subsetneq B$. (a) Give an example of a scattering of $U = \{1, 2, 3, 4, 5\}$. (b) True or false, with proof or counterexample: $F$ is a scattering of $U$ if and only if $\{U \setminus A \mid A \in F\}$ is a scattering of $U$.

### Method 1: Shortcut, complementing reverses every inclusion
1. (a) The singletons $\{\{1\}, \{2\}, \{3\}, \{4\}, \{5\}\}$ form a scattering: no singleton is a proper subset of a different singleton. Another: $\{\{1,2,3,4\}, \{2,5\}\}$. Even a single set, such as $\{U\}$, works, since a set is not a proper subset of itself.
2. (b) Key fact: for $A, B \subseteq U$, $A \subsetneq B$ holds exactly when $U \setminus B \subsetneq U \setminus A$. Indeed $A \subseteq B$ iff every element outside $B$ is outside $A$, iff $U \setminus B \subseteq U \setminus A$; and $A \ne B$ iff their complements differ.
3. Write $F^c = \{U \setminus A \mid A \in F\}$. It is non-empty when $F$ is. If $F^c$ had two members with $U \setminus B \subsetneq U \setminus A$, then by step 2 $A \subsetneq B$ with $A, B \in F$; so if $F$ is a scattering, so is $F^c$.
4. Complementing twice gives back $F$, since $(F^c)^c = F$. Applying step 3 to $F^c$ shows that if $F^c$ is a scattering, so is $F$. **The statement is true.**

### Check it by computer
```python
import itertools
U = frozenset(range(1, 5))
subsets = [frozenset(c) for r in range(5) for c in itertools.combinations(U, r)]
def scattering(F): return len(F) > 0 and not any(A < B for A in F for B in F)
ok = all(scattering(F) == scattering({U - A for A in F})
         for r in range(1, 5) for F in map(set, itertools.combinations(subsets, r)))
print(ok)   # True for every family of up to 4 subsets of {1,2,3,4}
```

### Sources
- [Lesson: Sets, relations and lattices](/lessons/sets-relations-lattices)
- [Antichain (Sperner family)](https://en.wikipedia.org/wiki/Antichain)

## B3 | long | Number theory · pigeonhole on prefix sums | - | m=10 part=B
Let $a_1, \dots, a_n$ be integers. Show that there are $k$ and $m$ with $1 \le k \le m \le n$ such that $a_k + a_{k+1} + \dots + a_m$ is divisible by $n$.

### Method 1: Shortcut, pigeonhole on the $n$ prefix sums mod $n$
1. Let $S_i = a_1 + \dots + a_i$ for $i = 1, \dots, n$, and let $r_i$ be the remainder of $S_i$ on division by $n$, so $r_i \in \{0, 1, \dots, n-1\}$.
2. If some $r_i = 0$, then $n$ divides $S_i = a_1 + \dots + a_i$: take $k = 1$, $m = i$.
3. Otherwise the $n$ remainders $r_1, \dots, r_n$ all lie in the $n - 1$ values $\{1, \dots, n-1\}$. By the pigeonhole principle two are equal: $r_i = r_j$ with $i < j$.
4. Then $S_j - S_i = a_{i+1} + \dots + a_j$ has remainder 0, so it is divisible by $n$: take $k = i + 1$, $m = j$, and $1 \le k \le m \le n$ holds. This proves the claim.

### Check it by computer
```python
import random
def block(a):
    n, seen, s = len(a), {0: 0}, 0          # seen[r] = index of the prefix with remainder r
    for j, x in enumerate(a, 1):
        s += x
        if s % n in seen: return seen[s % n] + 1, j
        seen[s % n] = j
ok = True
for _ in range(5000):
    a = [random.randint(-99, 99) for _ in range(random.randint(1, 15))]
    k, m = block(a); ok &= sum(a[k-1:m]) % len(a) == 0
print(ok)   # True
```

### Sources
- [Lesson: Number theory and congruences](/lessons/number-theory-congruences)
- [Pigeonhole principle](https://en.wikipedia.org/wiki/Pigeonhole_principle)

## B4 | long | Logical reasoning · knights and normals | - | m=10 part=B
On an island, Knights always tell the truth, Knaves always lie, and Normals sometimes tell the truth and sometimes lie. Professor Raymond meets two islanders, A and B, and knows that one is a Knight and the other a Normal, but not which is which. He asks A whether B is a Normal and gets a Yes or No answer, and from that answer he can tell who the Knight is. Who is the Knight?

### Method 1: Shortcut, only one of the two answers settles the matter
1. If A is the Knight, then B is the Normal, and A truthfully answers **Yes**.
2. If A is the Normal, then B is the Knight, and A may answer either Yes or No, since a Normal may lie or tell the truth.
3. So the answer Yes fits both cases and would not let Raymond decide. Since he could decide, A must have said **No**.
4. A Knight would never say No here (it would be a lie), so A is the Normal. **B is the Knight.**

### Check it by computer
```python
cases = {"A knight": {"Yes"}, "A normal": {"Yes", "No"}}    # answers A could give to "Is B a Normal?"
for ans in ("Yes", "No"):
    fits = [c for c, a in cases.items() if ans in a]
    print(ans, fits)    # only "No" leaves one case: A is the Normal, so B is the Knight
```

### Sources
- [Lesson: Propositional and first-order logic](/lessons/propositional-and-first-order-logic)
- [Knights and knaves puzzles](https://en.wikipedia.org/wiki/Knights_and_Knaves)

## B5 | long | Graph algorithms · bipartite matching | - | m=10 part=B
A bus company is hiring $n$ drivers and $m$ conductors, and each applicant's CV lists the languages they speak. A driver and a conductor can run a bus together only if they share a language. (a) Given all the CVs, show how to find the largest number of buses that can run using graph matching (you need not explain how to solve the matching problem itself). (b) Now applications arrive one at a time. When a driver (or conductor) applies, the company pairs them with any free conductor (or driver) who shares a language, if there is one, and puts them on a bus; otherwise the newcomer joins the free list. Give an example where this does not give the largest number of buses.

### Method 1: Shortcut, buses are edges of a matching
1. (a) Build a bipartite graph: one vertex per driver on the left, one per conductor on the right, and an edge between a driver and a conductor whenever their CVs share a language.
2. A set of buses is a set of driver–conductor pairs, each pair joined by an edge, with nobody in two pairs: exactly a matching. So the largest number of buses is the size of a maximum matching in this graph, which can be found by a standard method such as augmenting paths (Hopcroft–Karp).
3. (b) Let driver $D_1$ speak Hindi and Tamil, conductor $C_1$ Tamil, driver $D_2$ Tamil, conductor $C_2$ Hindi, and let them apply in the order $D_1, C_1, D_2, C_2$.
4. The procedure pairs $D_1$ with $C_1$ (Tamil). Then $D_2$ finds no free conductor and waits. Then $C_2$ speaks only Hindi and the only free driver, $D_2$, speaks only Tamil, so $C_2$ waits too. Result: 1 bus.
5. But $D_1$–$C_2$ (Hindi) and $D_2$–$C_1$ (Tamil) run 2 buses. So the greedy procedure is not optimal: it finds a maximal matching, not a maximum one. (CMI's solution gives a similar example with three of each.)

### Check it by computer
```python
D = {"D1": {"Hindi", "Tamil"}, "D2": {"Tamil"}}
C = {"C1": {"Tamil"}, "C2": {"Hindi"}}
free_d, free_c, buses = [], [], []
for x in ["D1", "C1", "D2", "C2"]:
    mine, other, pool = (D, C, free_c) if x in D else (C, D, free_d)
    match = next((y for y in pool if mine[x] & other[y]), None)
    if match: pool.remove(match); buses.append((x, match))
    else: (free_d if x in D else free_c).append(x)
import itertools
best = max(sum(1 for d, c in zip(D, p) if D[d] & C[c]) for p in itertools.permutations(C))
print(len(buses), best)   # 1 2
```

### Sources
- [Lesson: Graph theory](/lessons/graph-theory)
- [Maximum matching in bipartite graphs](https://en.wikipedia.org/wiki/Matching_(graph_theory)#In_unweighted_bipartite_graphs)

## B6 | long | Algorithms · dynamic programming (subset sum) | - | m=10 part=B
You are given an array $A[1..n]$ of positive integers and a positive integer $T$, with at least one element at most $T$. Describe an algorithm running in $O(nT)$ time that outputs the largest number $T' \le T$ that is the sum of some non-empty sub-collection of the elements of $A$. (It need not say which elements make up $T'$.)

### Method 1: Shortcut, a reachability table of sums up to $T$
1. Let $p(i, t)$ be true when some sub-collection of $A[1..i]$ (possibly empty) has sum exactly $t$, for $0 \le i \le n$ and $0 \le t \le T$.
2. Base: $p(0, 0)$ is true and $p(0, t)$ is false for $t \ge 1$.
3. Step: $p(i, t)$ is true iff $p(i-1, t)$ is true (leave $A[i]$ out) or $t \ge A[i]$ and $p(i-1, t - A[i])$ is true (use $A[i]$).
4. Fill the table row by row. It has $(n+1)(T+1)$ entries and each takes $O(1)$ time, so the total is $O(nT)$. Sums above $T$ are never needed, because all elements are positive: a collection with sum at most $T$ has every partial sum at most $T$.
5. Output the largest $t$ with $1 \le t \le T$ and $p(n, t)$ true. It exists because some single element is at most $T$, and requiring $t \ge 1$ rules out the empty collection (all elements are positive, so only the empty collection sums to 0).
6. Space can be cut to $O(T)$ with one array updated for $t$ from $T$ down to $A[i]$, as in the code below.

### Check it by computer
```python
import itertools, random
def best(A, T):
    p = [True] + [False] * T               # p[t]: some sub-collection sums to t
    for a in A:
        for t in range(T, a - 1, -1):      # downwards, so each element is used once
            if p[t - a]: p[t] = True
    return max(t for t in range(1, T + 1) if p[t])
ok = True
for _ in range(3000):
    A = [random.randint(1, 20) for _ in range(random.randint(1, 8))]; T = random.randint(min(A), 60)
    brute = max(s for r in range(1, len(A) + 1) for c in itertools.combinations(A, r) if (s := sum(c)) <= T)
    ok &= brute == best(A, T)
print(ok, best([5, 9, 13], 20))   # True 18
```

### Sources
- [Lesson: Greedy, divide and conquer, dynamic programming](/lessons/greedy-divide-dp)
- [Subset sum problem: dynamic programming](https://en.wikipedia.org/wiki/Subset_sum_problem#Pseudo-polynomial_time_dynamic_programming_solutions)

## B7 | long | Programming · loop invariants (base 3) | - | m=10 part=B
An array $A[1..m]$ holds a number $N$ in base 3, most significant digit first, with $A[1] \ne 0$; for example $[1,2,0]$ stands for $1 \cdot 3^2 + 2 \cdot 3 + 0 = 15$ and $[1,0,0,0]$ for 27. With `pow(x, y)` returning $x^y$, consider
```
int f(A[1..m]) {
  x = 1;
  for j = 1 to m {
    x = pow(x, 3);
    y = pow(3, A[j]);
    x = x * y;
  }
  return x;
}
```
(a) Find `f([1,2])`, `f([1,2,0])` and `f([1,2,2])`. (b) If $A$ stands for $N$, write `f(A)` in terms of $N$.

### Method 1: Shortcut, the exponent of 3 follows Horner's rule
1. $x$ is always a power of 3; write $x = 3^{v}$. Cubing gives $3^{3v}$, and multiplying by $3^{A[j]}$ gives $3^{3v + A[j]}$. So each pass does $v \leftarrow 3v + A[j]$, starting from $v = 0$.
2. That is Horner's rule for reading a base-3 number: after pass $j$, $v$ is the number written by the first $j$ digits. By induction, after all $m$ passes $v = N$, so **$f(A) = 3^N$**. This answers (b).
3. (a) $[1,2]$ stands for $1 \cdot 3 + 2 = 5$, so $f([1,2]) = 3^5 = 243$. $[1,2,0]$ stands for 15, so $f([1,2,0]) = 3^{15} = 14348907$. $[1,2,2]$ stands for 17, so $f([1,2,2]) = 3^{17} = 129140163$.

### Method 2: Trace $[1,2,2]$ by hand
1. Start $x = 1 = 3^0$. Pass 1: $x = 1^3 \cdot 3^1 = 3$.
2. Pass 2: $x = 3^3 \cdot 3^2 = 3^5 = 243$ (this is already $f([1,2])$).
3. Pass 3: $x = (3^5)^3 \cdot 3^2 = 3^{17} = 129140163$.

### Check it by computer
```python
def f(A):
    x = 1
    for a in A: x = x**3 * 3**a
    return x
def to3(N):
    d = []
    while N: d.append(N % 3); N //= 3
    return d[::-1]
print(f([1, 2]), f([1, 2, 0]), f([1, 2, 2]))            # 243 14348907 129140163
print(all(f(to3(N)) == 3**N for N in range(1, 400)))    # True
```

### Sources
- [Lesson: Number representation](/lessons/number-representation)
- [Horner's method](https://en.wikipedia.org/wiki/Horner%27s_method)
- [CMI's official solutions](https://www.cmi.ac.in/admissions/sample-qp/pgcs2023-solutions.pdf)
