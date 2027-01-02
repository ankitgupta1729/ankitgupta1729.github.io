---
id: cmi-2021-mcs
exam: cmi
year: 2021
subject: Computer Science (M.Sc./Ph.D.)
title: CMI 2021, M.Sc./Ph.D. Computer Science entrance
paper: https://www.cmi.ac.in/admissions/sample-qp/pgcs2021.pdf
source: official
status: verified
key: Checked against CMI's own solutions (https://www.cmi.ac.in/admissions/sample-qp/pgcs2021-solutions.pdf); every Part A answer and every final result in Part B agrees with them, with the points where the solutions are loose explained in the notes of those questions.
marking: 100 marks. Part A has 10 multiple-choice questions at 3 marks each, each with exactly one right option, answered on the computer; the paper states no negative marks. Part B has 7 long questions at 10 marks each, written in an answer booklet.
notes: Questions are restated in our own words; open the official paper for the exact wording. The graph figure of A5 is described in words in the question and redrawn in its solution. In one question the options printed in the paper and in CMI's solutions differ by a misprint; we follow the solutions, as that question's note explains. The long answers here are model solutions written by us; CMI's own solutions are linked above.
---

## A1 | mcq | Logic · contrapositive | c | m=3 part=A
Given: "If the milkman does not deliver milk or the geyser does not work, then Akash will be late for school and lunch will be cooked late." It turns out that lunch was cooked on time. Which of these is definitely true?
- Akash was late for school
- Akash reached school in time
- The geyser worked
- The milkman did not deliver milk

### Method 1: Shortcut, take the contrapositive
1. Write $M$ = "milk delivered", $G$ = "geyser works", $S$ = "Akash is late", $K$ = "lunch is late". The rule is $(\lnot M \lor \lnot G) \to (S \land K)$.
2. Its contrapositive is $\lnot(S \land K) \to (M \land G)$, that is, $(\lnot S \lor \lnot K) \to (M \land G)$.
3. Lunch was on time, so $\lnot K$ holds, hence $\lnot S \lor \lnot K$ holds, hence $M \land G$: the milk came **and the geyser worked**. **Answer (c).**
4. Why the others fail: (d) contradicts $M$. Once the milk came and the geyser worked, the rule says nothing at all about Akash, so neither (a) nor (b) is forced.

### Check it by computer
```python
import itertools
imp = lambda p, q: (not p) or q
worlds = [w for w in itertools.product([False, True], repeat=4)
          if imp((not w[0]) or (not w[1]), w[2] and w[3]) and not w[3]]   # w = (M, G, S, K), lunch on time
print(all(w[1] for w in worlds), {w[2] for w in worlds})   # True {False, True}: geyser worked, Akash undetermined
```

### Sources
- [Lesson: Propositional and first-order logic](/lessons/propositional-and-first-order-logic)
- [Contraposition](https://en.wikipedia.org/wiki/Contraposition)

## A2 | mcq | Automata · closure of regular languages | b | m=3 part=A
Let $L$ be the language over $\{a, b\}$ of all words with equally many $a$'s and $b$'s. Which of these languages is regular?
- $L \cap a^*b^*$
- $(L \cap a^*b^*) \cup a^*b^*$
- $L \cup a^*b^*$
- $(L \cap a^*b^*) \cup b^*a^*$

### Method 1: Shortcut, a union that swallows the hard part
1. $L \cap a^*b^* = \{a^n b^n : n \ge 0\}$, the standard non-regular language.
2. Every word $a^nb^n$ is already in $a^*b^*$, so $(L \cap a^*b^*) \cup a^*b^* = a^*b^*$, which is regular. **Answer (b).**
3. (a) is $\{a^nb^n\}$ itself, not regular.
4. (c): if $L \cup a^*b^*$ were regular, then so would be its intersection with the regular language $b^+a^+$, which is $\{b^na^n : n \ge 1\}$ (a word of $b^+a^+$ is never in $a^*b^*$). That language is not regular, so (c) is not.
5. (d): intersect with $a^+b^+$; the words of $b^*a^*$ that lie in $a^+b^+$ are none, so we get $\{a^nb^n : n \ge 1\}$, not regular. So (d) is not regular either.

### Sources
- [Lesson: Pumping lemma and closure properties](/lessons/pumping-lemma-and-closure)
- [CMI's official solutions](https://www.cmi.ac.in/admissions/sample-qp/pgcs2021-solutions.pdf)

## A3 | mcq | Automata · multiples of 3 in binary | d | m=3 part=A note="Strictly, option (d) describes only some multiples of 3: every word it matches is a multiple of 3, but it misses 33 = 100001 (the loop of state 2 should be (1 + 00)*, not 1*). A complete expression is (0 + 11 + 10(1 + 00)*01)*. CMI's key picks (d) as the only option left after the other three fail, and so do we."
Which regular expression describes the binary strings (most significant bit on the left) that are multiples of 3?
- $((11)0^*)^*$
- $(10^*)^*$
- $1(01^*)^*$
- $(11 + 101^*01 + 0)^*$

### Method 1: Shortcut, kill three options with one small number each
1. (a) misses $1001 = 9$: after $11$ only zeros may follow before the next $11$, and $1001$ has a lone 1 after zeros.
2. (b) contains $1$ itself (take one copy of $10^*$ with no zeros), and 1 is not a multiple of 3.
3. (c) contains $101 = 5$: the leading $1$ followed by one block $01$ with no extra 1s.
4. Only (d) is left. **Answer (d).**

### Method 2: Read (d) on the remainder automaton
1. Reading bits left to right, the value $v$ becomes $2v + b$. Track $v \bmod 3$: states $0, 1, 2$, with $0 \xrightarrow{0} 0$, $0 \xrightarrow{1} 1$, $1 \xrightarrow{0} 2$, $1 \xrightarrow{1} 0$, $2 \xrightarrow{0} 1$, $2 \xrightarrow{1} 2$.
2. Each block of (d) starts and ends at state 0: $0$ loops; $11$ goes $0 \to 1 \to 0$; $10\,1^k\,01$ goes $0 \to 1 \to 2$, stays at 2 on each 1, then $2 \to 1 \to 0$. So every word (d) matches is a multiple of 3.
3. The other direction is where (d) is loose: from state 2 you can also go $2 \xrightarrow{0} 1 \xrightarrow{0} 2$, which (d) forgets. So $100001 = 33$ is a multiple of 3 that (d) does not match. The full answer is $(0 + 11 + 10(1 + 00)^*01)^*$. Among the four given choices, (d) is still the only one that is not plainly wrong, which is why CMI's key chooses it.

### Check it by computer
```python
import re, itertools
opts = {"a": r"((11)0*)*", "b": r"(10*)*", "c": r"1(01*)*", "d": r"(11|101*01|0)*"}
words = ["".join(p) for n in range(1, 12) for p in itertools.product("01", repeat=n)]
for k, r in opts.items():
    wrong = [w for w in words if bool(re.fullmatch(r, w)) and int(w, 2) % 3]   # matched but not a multiple of 3
    print(k, "accepts a non-multiple:", wrong[:1])
print([v for v in range(0, 100, 3) if not re.fullmatch(opts["d"], bin(v)[2:])][:1])   # [33]: what (d) misses
full = r"(0|11|10(1|00)*01)*"
print(all(bool(re.fullmatch(full, w)) == (int(w, 2) % 3 == 0) for w in words))       # True
```

### Sources
- [Lesson: Finite automata](/lessons/finite-automata)
- [CMI's official solutions](https://www.cmi.ac.in/admissions/sample-qp/pgcs2021-solutions.pdf)

## A4 | mcq | Graph theory · forcing a cycle | c | m=3 part=A
For finite simple graphs $G$, consider: (i) if every vertex of $G$ has degree at least 2, then $G$ contains a cycle; (ii) if $G$ has at least as many edges as vertices, then $G$ contains a cycle. Which statements hold for all graphs?
- (i) only
- (ii) only
- both (i) and (ii)
- neither of them

### Method 1: Shortcut, forests are sparse
1. A graph with no cycle is a forest, and a forest on $n$ vertices with $c$ components has exactly $n - c \le n - 1$ edges.
2. (ii): $|E| \ge n > n - 1$, so $G$ cannot be a forest; it has a cycle. True.
3. (i): the sum of degrees is at least $2n$, so $|E| \ge n$, and (ii) applies. True. **Answer (c).**

### Method 2: A longest path for (i)
1. Take a path $v_1 v_2 \dots v_t$ that cannot be extended (a maximal path).
2. $v_t$ has a second neighbour $x$ besides $v_{t-1}$. If $x$ were off the path we could extend it, so $x = v_i$ with $i < t - 1$.
3. Then $v_i v_{i+1} \dots v_t v_i$ is a cycle.

### Sources
- [Lesson: Graph theory](/lessons/graph-theory)
- [Forest (graph theory)](https://en.wikipedia.org/wiki/Tree_(graph_theory)#Forest)

## A5 | mcq | Graph theory · edge and face colouring | b | m=3 part=A hint="The paper's figure is described in words here and redrawn in the solution."
Harry's map shows a plane graph: the flat drawing of a dodecahedron. It has an outer pentagon, an inner pentagon (the chamber), and a ring of ten corners between them; each outer corner is joined to one corner of the ring, and each inner corner to another. In all there are 20 corners, 30 walls (edges) and 12 regions, every region is a pentagon, and exactly three walls meet at every corner. Harry wants to colour every wall so that walls meeting at a corner get different colours, and every room (region) so that rooms sharing a wall get different colours. What is the least number of colours needed?
- 4 colours for the walls and 4 colours for the rooms
- 3 colours for the walls and 4 colours for the rooms
- 2 colours for the walls and 3 colours for the rooms
- 2 colours for the walls and 5 colours for the rooms

### Method 1: Shortcut, degree 3 at corners, an odd wheel of rooms
1. Walls: three walls meet at each corner, so at least 3 colours are needed. Three are enough: the dodecahedron has a cycle through all 20 corners (a Hamiltonian cycle); colour its 20 walls alternately blue and coral (possible since 20 is even), and the other 10 walls, one at each corner, green.
2. Rooms: the chamber is surrounded by 5 rooms, each touching the chamber and its two neighbours in the ring. The ring of 5 is an odd cycle, so it needs 3 colours, and the chamber touches all of them, so a fourth colour is needed.
3. Four colours are enough: the room map is planar, so the four colour theorem applies, and an explicit 4-colouring is found by the computer check below.
4. So 3 for the walls and 4 for the rooms. **Answer (b).** Options (c) and (d) fail since 2 colours cannot cover three walls at a corner; (a) wastes a wall colour.

```figure The map redrawn with the walls in three colours: at every corner the three walls have three different colours, so 3 colours suffice for the walls.
<svg viewBox="0 0 560 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="The map redrawn: an outer pentagon, a ring of ten corners and an inner pentagon, 20 corners and 30 walls in all. Each wall is drawn in one of three colours, blue, coral or green, and the three walls at every corner have three different colours.">
<rect width="560" height="300" fill="#f7f8fe"/>
<line x1="280.0" y1="20.0" x2="403.6" y2="109.8" stroke="#2a3bd1" stroke-width="3.5"/>
<line x1="280.0" y1="20.0" x2="156.4" y2="109.8" stroke="#e8553a" stroke-width="3.5"/>
<line x1="280.0" y1="20.0" x2="280.0" y2="62.0" stroke="#15803d" stroke-width="3.5"/>
<line x1="403.6" y1="109.8" x2="356.4" y2="255.2" stroke="#e8553a" stroke-width="3.5"/>
<line x1="403.6" y1="109.8" x2="363.7" y2="122.8" stroke="#15803d" stroke-width="3.5"/>
<line x1="356.4" y1="255.2" x2="203.6" y2="255.2" stroke="#2a3bd1" stroke-width="3.5"/>
<line x1="356.4" y1="255.2" x2="331.7" y2="221.2" stroke="#15803d" stroke-width="3.5"/>
<line x1="203.6" y1="255.2" x2="156.4" y2="109.8" stroke="#15803d" stroke-width="3.5"/>
<line x1="203.6" y1="255.2" x2="228.3" y2="221.2" stroke="#e8553a" stroke-width="3.5"/>
<line x1="156.4" y1="109.8" x2="196.3" y2="122.8" stroke="#2a3bd1" stroke-width="3.5"/>
<line x1="280.0" y1="62.0" x2="327.0" y2="85.3" stroke="#e8553a" stroke-width="3.5"/>
<line x1="280.0" y1="62.0" x2="233.0" y2="85.3" stroke="#2a3bd1" stroke-width="3.5"/>
<line x1="327.0" y1="85.3" x2="363.7" y2="122.8" stroke="#2a3bd1" stroke-width="3.5"/>
<line x1="327.0" y1="85.3" x2="304.7" y2="116.0" stroke="#15803d" stroke-width="3.5"/>
<line x1="363.7" y1="122.8" x2="356.1" y2="174.7" stroke="#e8553a" stroke-width="3.5"/>
<line x1="356.1" y1="174.7" x2="331.7" y2="221.2" stroke="#2a3bd1" stroke-width="3.5"/>
<line x1="356.1" y1="174.7" x2="319.9" y2="163.0" stroke="#15803d" stroke-width="3.5"/>
<line x1="331.7" y1="221.2" x2="280.0" y2="230.0" stroke="#e8553a" stroke-width="3.5"/>
<line x1="280.0" y1="230.0" x2="228.3" y2="221.2" stroke="#2a3bd1" stroke-width="3.5"/>
<line x1="280.0" y1="230.0" x2="280.0" y2="192.0" stroke="#15803d" stroke-width="3.5"/>
<line x1="228.3" y1="221.2" x2="203.9" y2="174.7" stroke="#15803d" stroke-width="3.5"/>
<line x1="203.9" y1="174.7" x2="196.3" y2="122.8" stroke="#e8553a" stroke-width="3.5"/>
<line x1="203.9" y1="174.7" x2="240.1" y2="163.0" stroke="#2a3bd1" stroke-width="3.5"/>
<line x1="196.3" y1="122.8" x2="233.0" y2="85.3" stroke="#15803d" stroke-width="3.5"/>
<line x1="233.0" y1="85.3" x2="255.3" y2="116.0" stroke="#e8553a" stroke-width="3.5"/>
<line x1="304.7" y1="116.0" x2="319.9" y2="163.0" stroke="#e8553a" stroke-width="3.5"/>
<line x1="304.7" y1="116.0" x2="255.3" y2="116.0" stroke="#2a3bd1" stroke-width="3.5"/>
<line x1="319.9" y1="163.0" x2="280.0" y2="192.0" stroke="#2a3bd1" stroke-width="3.5"/>
<line x1="280.0" y1="192.0" x2="240.1" y2="163.0" stroke="#e8553a" stroke-width="3.5"/>
<line x1="240.1" y1="163.0" x2="255.3" y2="116.0" stroke="#15803d" stroke-width="3.5"/>
<circle cx="280.0" cy="20.0" r="4" fill="#1b2160"/>
<circle cx="304.7" cy="116.0" r="4" fill="#1b2160"/>
<circle cx="403.6" cy="109.8" r="4" fill="#1b2160"/>
<circle cx="319.9" cy="163.0" r="4" fill="#1b2160"/>
<circle cx="356.4" cy="255.2" r="4" fill="#1b2160"/>
<circle cx="280.0" cy="192.0" r="4" fill="#1b2160"/>
<circle cx="203.6" cy="255.2" r="4" fill="#1b2160"/>
<circle cx="240.1" cy="163.0" r="4" fill="#1b2160"/>
<circle cx="156.4" cy="109.8" r="4" fill="#1b2160"/>
<circle cx="255.3" cy="116.0" r="4" fill="#1b2160"/>
<circle cx="280.0" cy="62.0" r="4" fill="#1b2160"/>
<circle cx="327.0" cy="85.3" r="4" fill="#1b2160"/>
<circle cx="363.7" cy="122.8" r="4" fill="#1b2160"/>
<circle cx="356.1" cy="174.7" r="4" fill="#1b2160"/>
<circle cx="331.7" cy="221.2" r="4" fill="#1b2160"/>
<circle cx="280.0" cy="230.0" r="4" fill="#1b2160"/>
<circle cx="228.3" cy="221.2" r="4" fill="#1b2160"/>
<circle cx="203.9" cy="174.7" r="4" fill="#1b2160"/>
<circle cx="196.3" cy="122.8" r="4" fill="#1b2160"/>
<circle cx="233.0" cy="85.3" r="4" fill="#1b2160"/>
<text x="280" y="155" font-size="13" fill="#1b2160" text-anchor="middle">chamber</text>
<text x="20" y="40" font-size="14" fill="#2a3bd1">blue walls</text>
<text x="20" y="62" font-size="14" fill="#e8553a">coral walls</text>
<text x="20" y="84" font-size="14" fill="#15803d">green walls</text>
</svg>
```

### Check it by computer
```python
import itertools
E = set()
def e(a, b): E.add(tuple(sorted((a, b))))
for i in range(5):
    e(f"u{i}", f"u{(i+1)%5}"); e(f"u{i}", f"v{2*i}"); e(f"w{i}", f"v{2*i+1}"); e(f"w{i}", f"w{(i+1)%5}")
for k in range(10): e(f"v{k}", f"v{(k+1)%10}")
F = {"chamber": [f"w{i}" for i in range(5)], "outside": [f"u{i}" for i in range(5)]}
for i in range(5):
    F[f"in{i}"] = [f"w{i}", f"w{(i+1)%5}", f"v{2*i+1}", f"v{(2*i+2)%10}", f"v{(2*i+3)%10}"]
    F[f"out{i}"] = [f"u{i}", f"u{(i+1)%5}", f"v{2*i}", f"v{2*i+1}", f"v{(2*i+2)%10}"]
walls = {f: {d for d in E if set(d) <= set(F[f])} for f in F}
def colourable(nodes, nbrs, k):            # simple backtracking
    col = {}
    def go(i):
        if i == len(nodes): return True
        for c in range(k):
            if all(col.get(m) != c for m in nbrs[nodes[i]]):
                col[nodes[i]] = c
                if go(i + 1): return True
                del col[nodes[i]]
        return False
    return go(0)
El = sorted(E); wn = {d: [f for f in El if f != d and set(f) & set(d)] for d in El}
rooms = sorted(F); rn = {f: [g for g in rooms if g != f and walls[f] & walls[g]] for f in rooms}
print([colourable(El, wn, k) for k in (2, 3)])       # [False, True]: walls need 3
print([colourable(rooms, rn, k) for k in (3, 4)])    # [False, True]: rooms need 4
```

### Sources
- [Lesson: Graph theory](/lessons/graph-theory)
- [Edge colouring](https://en.wikipedia.org/wiki/Edge_coloring)
- [Four colour theorem](https://en.wikipedia.org/wiki/Four_color_theorem)

## A6 | mcq | Probability · ordered draws without replacement | a | m=3 part=A
A deck has 5 cards numbered 1 to 5. Harry draws two cards one after the other (without putting the first back). What is the probability that the first card's number is exactly one more than the second card's?
- $1/5$
- $4/25$
- $1/4$
- $2/5$

### Method 1: Shortcut, count ordered pairs
1. There are $5 \times 4 = 20$ equally likely ordered pairs (first, second) of different cards.
2. The good ones are $(2,1), (3,2), (4,3), (5,4)$: 4 pairs.
3. Probability $4/20 = 1/5$. **Answer (a).**
4. Why the others fail: $4/25$ counts as if the first card were put back (25 pairs); $2/5$ counts both orders (difference 1 either way); $1/4$ would need 5 good pairs out of 20.

### Check it by computer
```python
from fractions import Fraction
pairs = [(a, b) for a in range(1, 6) for b in range(1, 6) if a != b]
print(Fraction(sum(a == b + 1 for a, b in pairs), len(pairs)))   # 1/5
```

### Sources
- [Lesson: Conditional probability and Bayes](/lessons/conditional-probability-bayes)
- [Sampling without replacement](https://en.wikipedia.org/wiki/Simple_random_sample)

## A7 | mcq | Algorithms · greedy construction | a | m=3 part=A
You read letters $x_1 x_2 \dots x_n$ (each from $\{a, \dots, h\}$) one at a time. Start with $x_1$; each next letter is put either at the left end or at the right end of the string built so far. (For example, from $dcbeb$ you can build $ecdbb$ via $d, cd, cdb, ecdb, ecdbb$.) For the input $becgdfg$, what is the lexicographically largest string you can build?
- $ggebcdf$
- $ggfedcb$
- $ggecbdf$
- $ggfebcd$

### Method 1: Shortcut, greedy: put a letter in front when that makes the string larger
1. Start $b$. Next $e$: $eb$ beats $be$. Next $c$: $ebc$ beats $ceb$. Next $g$: $gebc$. Next $d$: $gebcd$ beats $dgebc$. Next $f$: $gebcdf$ beats $fgebcd$. Last $g$: $ggebcdf$ beats $gebcdfg$.
2. So $ggebcdf$ can be built. **Answer (a).**
3. Why the others fail: undo the moves. The last letter placed always sits at one end, so peel letters off in reverse input order ($g, f, d, g, c, e$) and each must be at an end. For $ggfedcb$: remove $g$ to get $gfedcb$; now $f$ must be at an end, but the ends are $g$ and $b$. For $ggfebcd$: remove $g$, and $f$ is again stuck inside $gfebcd$. For $ggecbdf$: remove $g$, $f$, $d$, $g$ to reach $ecb$; now $c$ must be at an end, but the ends are $e$ and $b$.

### Method 2: Try all placements
1. Each of the 6 letters after the first goes left or right: $2^6 = 64$ strings. List them all and take the maximum (below). Of the four options only $ggebcdf$ can be built at all, and it is the maximum.

### Check it by computer
```python
s = "becgdfg"
built = {s[0]}
for ch in s[1:]:
    built = {ch + x for x in built} | {x + ch for x in built}
print(max(built), [o in built for o in ["ggebcdf", "ggfedcb", "ggecbdf", "ggfebcd"]])   # ggebcdf [True, False, False, False]
```

### Sources
- [Lesson: Greedy, divide and conquer, dynamic programming](/lessons/greedy-divide-dp)
- [Lexicographic order](https://en.wikipedia.org/wiki/Lexicographic_order)

## A8 | mcq | Combinatorics · multisets with a restriction | b | m=3 part=A note="The paper as printed shows 40 for option (b); CMI's solutions list the options as 14, 30, 28, 20 and mark (b) = 30. The count really is 30, so we show the options as the solutions list them."
A basket holds apples, oranges, mangoes, pears and pomegranates. You pick three fruits; you may pick several of the same kind, but if you pick a mango you may not pick an apple. In how many ways (which fruits, not their order) can you pick three fruits?
- 14
- 30
- 28
- 20

### Method 1: Shortcut, all multisets minus the forbidden ones
1. Multisets of size 3 from 5 kinds: $\binom{5+3-1}{3} = \binom{7}{3} = 35$.
2. Forbidden: those with at least one mango and at least one apple. The third fruit is then anything: mango, apple, orange, pear or pomegranate, giving $MMA, MAA, MAO, MAP, MAG$: 5 multisets.
3. $35 - 5 = 30$. **Answer (b).**
4. Why the others fail: 20 counts only the picks with no mango (see Method 2), and 14 and 28 match no correct way of counting.

### Method 2: Split on mango
1. No mango: multisets of 3 from the other 4 kinds, $\binom{6}{3} = 20$.
2. At least one mango, no apple: choose the other fruits from mango, orange, pear, pomegranate with at least one mango: $\binom{6}{3} - \binom{5}{3} = 20 - 10 = 10$.
3. Total $20 + 10 = 30$.

### Check it by computer
```python
import itertools
picks = list(itertools.combinations_with_replacement("AOMPG", 3))   # A apple, O orange, M mango, P pear, G pomegranate
print(len(picks), sum(not ("M" in p and "A" in p) for p in picks))    # 35 30
```

### Sources
- [Lesson: Counting and recurrences](/lessons/counting-and-recurrences)
- [Stars and bars](https://en.wikipedia.org/wiki/Stars_and_bars_(combinatorics))

## A9 | mcq | Programming · tracing loops on arrays | d | m=3 part=A
Arrays $A$, $B$, $C$ have indices 0 to 99 and hold integers. The procedure copies $A$ into $C$, sets $p = 99$, and then repeats 100 times: set $B[p] = C[0]$; decrease $p$ by 1; shift $C$ one place left by doing $C[j-1] = C[j]$ for $j = 1, \dots, 99$ (so $C[99]$ keeps its value). When it ends, what is true of $B$?
- All elements of $B$ equal $A[0]$
- $B$ holds the elements of $A$ sorted in descending order
- All values in $B$ are the same
- $B$ holds the elements of $A$ in reverse order

### Method 1: Shortcut, a queue read from the front, written from the back
1. Before pass $i$ ($i = 0, 1, \dots, 99$), $C$ has been shifted $i$ times, so $C[0] = A[i]$, and $p = 99 - i$.
2. So pass $i$ writes $B[99 - i] = A[i]$: $A[0]$ lands in $B[99]$, $A[1]$ in $B[98]$, ..., $A[99]$ in $B[0]$. **Answer (d).**
3. Why the others fail: nothing compares values, so no sorting happens (b); and $B$ gets 100 different positions of $A$, so it is constant only if $A$ is (a), (c).

### Check it by computer
```python
import random
A = [random.randint(0, 999) for _ in range(100)]; B = [0] * 100; C = A[:]; p = 99
for i in range(100):
    B[p] = C[0]; p -= 1
    for j in range(1, 100): C[j - 1] = C[j]
print(B == A[::-1])   # True
```

### Sources
- [Lesson: Arrays, stacks, queues and lists](/lessons/arrays-stacks-queues-lists)
- [CMI's official solutions](https://www.cmi.ac.in/admissions/sample-qp/pgcs2021-solutions.pdf)

## A10 | mcq | Programming · tracing loops on arrays | c | m=3 part=A
For the same procedure as in A9, what is true of $C$ when it ends?
- It holds the elements of $A$ sorted in ascending order
- It holds the elements of $A$ sorted in descending order
- All its values equal $A[99]$
- All its values equal $A[0]$

### Method 1: Shortcut, the last cell is copied into the gap every time
1. Each shift drops $C[0]$, moves everything left, and leaves $C[99]$ unchanged, so the last cell $C[99] = A[99]$ never changes and is copied one place further left on each pass.
2. After $i$ shifts, $C[k] = A[k+i]$ for $k \le 99 - i$ and $C[k] = A[99]$ for the rest. After 100 shifts every cell equals $A[99]$. **Answer (c).**
3. Why the others fail: $A[0]$ is gone after the first shift (d), and no comparisons are made, so nothing is sorted (a), (b).

### Check it by computer
```python
import random
A = [random.randint(0, 999) for _ in range(100)]; C = A[:]
for i in range(100):
    for j in range(1, 100): C[j - 1] = C[j]
print(all(c == A[99] for c in C))   # True
```

### Sources
- [Lesson: Arrays, stacks, queues and lists](/lessons/arrays-stacks-queues-lists)
- [CMI's official solutions](https://www.cmi.ac.in/admissions/sample-qp/pgcs2021-solutions.pdf)

## B1 | long | Number theory · conjugate surds | - | m=10 part=B
Let $A = (\sqrt3 + \sqrt2)^{1000}$ and $B = (\sqrt3 - \sqrt2)^{1000}$. Prove: (a) $A + B$ is an integer; (b) the first digit after the decimal point of $B$ is 0; (c) the first digit after the decimal point of $A$ is 9; (d) $A$ and $B$ are both irrational.

### Method 1: Shortcut, write both as $p \pm q\sqrt6$ and use $AB = 1$
1. Square first: $(\sqrt3 \pm \sqrt2)^2 = 5 \pm 2\sqrt6$. So $A = (5 + 2\sqrt6)^{500}$ and $B = (5 - 2\sqrt6)^{500}$.
2. (a) Expand by the binomial theorem: $(5 \pm 2\sqrt6)^{500} = \sum_k \binom{500}{k} 5^{500-k} (\pm 2\sqrt6)^k$. Even $k$ give integers; odd $k$ give integer multiples of $\sqrt6$. So $A = p + q\sqrt6$ and $B = p - q\sqrt6$ with the same positive integers $p, q$, and $A + B = 2p$ is an integer.
3. (b) $(\sqrt3 + \sqrt2)(\sqrt3 - \sqrt2) = 3 - 2 = 1$, so $AB = 1$. Since $\sqrt3 + \sqrt2 > 3$, $A > 3^{1000}$ and $0 < B < 3^{-1000} < 0.1$. So $B = 0.0\ldots$, and its first digit after the point is 0.
4. (c) $A = 2p - B = (2p - 1) + (1 - B)$, where $2p - 1$ is an integer and $0.9 < 1 - B < 1$. So the fractional part of $A$ is $1 - B$, which starts $0.9\ldots$; the first digit after the point is 9.
5. (d) $q \ge 1$ (the $k = 1$ term alone gives $500 \cdot 5^{499} \cdot 2 > 0$, and all odd terms have the same sign in $A$). If $A = p + q\sqrt6$ were rational, then $\sqrt6 = (A - p)/q$ would be rational, which it is not. The same argument works for $B = p - q\sqrt6$. So both are irrational.

### Check it by computer
```python
from decimal import Decimal, getcontext
getcontext().prec = 2500
p, q = 1, 0
for _ in range(500): p, q = 5*p + 12*q, 2*p + 5*q      # (5 + 2*sqrt6)^500 = p + q*sqrt6
s6 = Decimal(6).sqrt()
A, B = p + q*s6, p - q*s6
print(len(str(2*p)), f"{B:.3e}", str(A - int(A))[2])   # 498 1.602e-498 9 : A + B has 498 digits
```

### Sources
- [Lesson: Number systems](/lessons/number-systems)
- [Proof that the square root of a non-square integer is irrational](https://en.wikipedia.org/wiki/Square_root_of_2#Proofs_of_irrationality)

## B2 | long | Algorithms · invariants in a coin game | - | m=10 part=B
A game has coins of types $t_1$ and $t_2$. Spell $s_1$ uses one $t_1$ coin and makes two $t_2$ coins, written $(-1\,t_1, +2\,t_2)$; spell $s_2$ is $(-1\,t_2, +1\,t_1)$. A spell can be cast any number of times, but only when the coins it uses are present. (a) Start with $n$ coins of $t_1$ and none of $t_2$, and cast $s_1$ until you cannot. How many coins are there in all at the end? (b) From the same start, using both spells, give a sequence that reaches $4n$ coins in all. Can it be extended to more than $4n$? (c) Add a third type $t_3$ (start: $n$ of $t_1$, none of $t_2$ or $t_3$). Design a spell $s_3$ that adds or removes at most two coins of any type, such that $s_1$ and $s_3$ together can reach $4n$ coins, and no sequence of $s_1$ and $s_3$ ever gives more than $4n$.

### Method 1: Shortcut, watch what one block of spells does
1. (a) Each $s_1$ turns one $t_1$ into two $t_2$, so after $n$ casts we have $(0, 2n)$ and $s_1$ cannot be cast: **$2n$ coins**.
2. (b) The block $s_1, s_2, s_1, s_2, s_1$ takes $(i, j) \to (i-1, j+2) \to (i, j+1) \to (i-1, j+3) \to (i, j+2) \to (i-1, j+4)$: it uses one $t_1$ and gains four $t_2$. Repeating it $n$ times from $(n, 0)$ reaches $(0, 4n)$: **$4n$ coins**.
3. Yes, it can go beyond $4n$: from $(0, 4n)$ cast $s_2$ then $s_1$, giving $(1, 4n-1)$ then $(0, 4n+1)$. Each such pair adds one coin, so the total can be made as large as we like.
4. (c) Take **$s_3 = (-1\,t_2, +2\,t_3)$**; it changes only two types, each by at most 2. Reaching $4n$: the block $s_1, s_3, s_3$ takes $(i, j, k) \to (i-1, j+2, k) \to (i-1, j+1, k+2) \to (i-1, j, k+4)$, so $n$ blocks take $(n, 0, 0)$ to $(0, 0, 4n)$.
5. No more than $4n$: give each coin a weight, 4 for $t_1$, 2 for $t_2$, 1 for $t_3$. Spell $s_1$ removes weight 4 and adds $2 \cdot 2 = 4$; $s_3$ removes 2 and adds $2 \cdot 1 = 2$. So the total weight stays $4n$ forever. Every coin weighs at least 1, so the number of coins is at most the total weight, $4n$.

### Check it by computer
```python
from collections import deque
def reach(n, spells, start):                  # every state reachable, with a cap so the search ends
    seen = {start}; dq = deque([start])
    while dq:
        s = dq.popleft()
        for sp in spells:
            t = tuple(a + b for a, b in zip(s, sp))
            if min(t) >= 0 and t not in seen and sum(t) <= 6*n: seen.add(t); dq.append(t)
    return seen
for n in range(1, 6):
    two = reach(n, [(-1, 2), (1, -1)], (n, 0))
    three = reach(n, [(-1, 2, 0), (0, -1, 2)], (n, 0, 0))
    print(n, (0, 4*n) in two, max(map(sum, two)) > 4*n, max(map(sum, three)) == 4*n)   # True True True
```

### Sources
- [Lesson: Counting and recurrences](/lessons/counting-and-recurrences)
- [Invariant (mathematics)](https://en.wikipedia.org/wiki/Invariant_(mathematics))

## B3 | long | Graph theory · bridges and the handshake lemma | - | m=10 part=B
A cut edge of a connected graph $G$ is an edge $e = \{u, v\}$ whose removal (keeping $u$ and $v$) disconnects $G$; then $G - e$ has exactly two components. Let $G$ be a finite simple connected graph in which every vertex has odd degree, let $e$ be a cut edge, and let $H_1, H_2$ be the components of $G - e$. Prove or disprove: $H_1$ and $H_2$ each have an odd number of vertices.

### Method 1: Shortcut, count odd-degree vertices inside one component
1. **The statement is true.** Say $u \in H_1$ and $v \in H_2$.
2. Inside $H_1$, every vertex keeps its degree from $G$ except $u$, which loses the edge $e$. So in $H_1$ every vertex other than $u$ has odd degree, and $u$ has even degree.
3. By the handshake lemma, the sum of degrees in the graph $H_1$ is twice its number of edges, so $H_1$ has an even number of odd-degree vertices.
4. Those are exactly the vertices of $H_1$ other than $u$, so $|H_1| - 1$ is even and $|H_1|$ is odd. The same argument with $v$ shows $|H_2|$ is odd.

### Check it by computer
```python
import itertools
def comps(n, edges):
    adj = {v: set() for v in range(n)}
    for a, b in edges: adj[a].add(b); adj[b].add(a)
    seen, out = set(), []
    for s in range(n):
        if s in seen: continue
        st, c = [s], {s}
        while st:
            v = st.pop()
            for w in adj[v] - c: c.add(w); st.append(w)
        seen |= c; out.append(c)
    return out
tested, ok = 0, True
for n in (2, 4, 6):                         # all graphs on 2, 4, 6 vertices (odd degrees force n even)
    allE = list(itertools.combinations(range(n), 2))
    for mask in range(1 << len(allE)):
        E = [allE[i] for i in range(len(allE)) if mask >> i & 1]
        deg = [sum(v in e for e in E) for v in range(n)]
        if any(d % 2 == 0 for d in deg) or len(comps(n, E)) != 1: continue
        for e in E:
            cs = comps(n, [f for f in E if f != e])
            if len(cs) == 2: tested += 1; ok &= all(len(c) % 2 for c in cs)
print(tested, ok)   # every cut edge tested: both sides odd
```

### Sources
- [Lesson: Graph theory](/lessons/graph-theory)
- [Handshaking lemma](https://en.wikipedia.org/wiki/Handshaking_lemma)

## B4 | long | Automata · closure under a sandwich operation | - | m=10 part=B
For a language $L$ over $\Sigma$, let $SW(L) = \{y \in \Sigma^* : xyx \in L \text{ for some } x \in \Sigma^*\}$. Prove that if $L$ is regular, then $SW(L)$ is regular.

### Method 1: Shortcut, guess the two states where $y$ starts and ends
1. Let $D = (Q, \Sigma, \delta, s, F)$ be a DFA for $L$, and write $\delta(p, w)$ for the state reached from $p$ on the word $w$.
2. Reading $xyx$, the DFA goes $s \xrightarrow{x} p \xrightarrow{y} q \xrightarrow{x} r$. So $y \in SW(L)$ exactly when there are states $p, q$ and a word $x$ with $\delta(s, x) = p$, $\delta(p, y) = q$ and $\delta(q, x) \in F$.
3. The conditions on $x$ do not involve $y$. For each pair $(p, q)$ let $X_{p,q} = \{x : \delta(s, x) = p \text{ and } \delta(q, x) \in F\}$, and call the pair useful if $X_{p,q} \ne \emptyset$. This is a fixed property of the pair (decidable, too: run two copies of $D$ side by side from $(s, q)$ and ask whether a state $(p, f)$ with $f \in F$ is reachable).
4. Then $SW(L) = \bigcup_{(p,q) \text{ useful}} Y_{p,q}$ where $Y_{p,q} = \{y : \delta(p, y) = q\}$.
5. Each $Y_{p,q}$ is regular: it is accepted by $D$ with start state $p$ and the single final state $q$. There are at most $|Q|^2$ pairs, and a finite union of regular languages is regular. So $SW(L)$ is regular.

### Method 2: One NFA (the idea in CMI's solution)
1. Build an NFA whose states are pairs (current state of $D$, guessed end state $q$), plus a new start state.
2. From the new start state, $\varepsilon$-moves go to $(p, q)$ for every useful pair $(p, q)$ (usefulness is fixed in advance, as in Method 1).
3. On each letter, the first component moves by $\delta$ and the second stays. The NFA accepts in the states $(q, q)$. It accepts $y$ exactly when $\delta(p, y) = q$ for some useful pair, that is, when $y \in SW(L)$. It has finitely many states, so $SW(L)$ is regular.

### Check it by computer
```python
import itertools
Q = [(c, e) for c in range(3) for e in (0, 1)]          # DFA: (#a mod 3, last letter was b)
def d(s, ch): return ((s[0] + (ch == "a")) % 3, int(ch == "b"))
start, final = (0, 0), {(0, 1)}                          # L: number of a's divisible by 3, ending in b
def run(s, w):
    for ch in w: s = d(s, ch)
    return s
words = lambda m: ["".join(t) for k in range(m + 1) for t in itertools.product("ab", repeat=k)]
useful = {(run(start, x), q) for x in words(8) for q in Q if run(q, x) in final}
by_pairs = lambda y: any(run(p, y) == q for p, q in useful)
brute = lambda y: any(run(start, x + y + x) in final for x in words(8))
print(all(by_pairs(y) == brute(y) for y in words(7)))   # True
```

### Sources
- [Lesson: Pumping lemma and closure properties](/lessons/pumping-lemma-and-closure)
- [Lesson: Finite automata](/lessons/finite-automata)

## B5 | long | Algorithms · sliding-window minimum | - | m=10 part=B
Given a list $A$ of $N$ numbers and an integer $K$, output the $N - K + 1$ values $\min(A[i], \dots, A[i+K-1])$ for $1 \le i \le N - K + 1$. Give an algorithm that runs in time $O(N \log K)$.

### Method 1: Shortcut, minima of power-of-two windows (doubling)
1. Let $M_j[i] = \min(A[i], \dots, A[i + 2^j - 1])$, defined when the window fits. $M_0 = A$.
2. Doubling: a window of length $2^{j+1}$ is two windows of length $2^j$ side by side, so $M_{j+1}[i] = \min(M_j[i], M_j[i + 2^j])$. Each level takes $O(N)$ time from the one before.
3. Let $t = \lfloor \log_2 K \rfloor$, so $2^t \le K < 2^{t+1}$. Build $M_0, M_1, \dots, M_t$: $O(N \log K)$ time, and only the previous level needs to be kept.
4. The window $A[i..i+K-1]$ is covered by the two windows of length $2^t$ that start at $i$ and end at $i + K - 1$; they overlap, which is harmless for a minimum. So the answer for $i$ is $\min(M_t[i], M_t[i + K - 2^t])$, $O(1)$ each.
5. Total $O(N \log K)$. (CMI's solution does the same for $K$ a power of 2; step 4 removes that assumption.)

### Method 2: A monotone deque in $O(N)$
1. Scan left to right keeping a deque of indices whose values increase from front to back.
2. Before pushing index $i$, pop from the back every index with value $\ge A[i]$ (they can never be a minimum again); pop from the front the index that has left the window.
3. The front is the window minimum. Each index is pushed and popped at most once, so the total is $O(N)$, which is within $O(N \log K)$.

### Check it by computer
```python
import random
def window_min(A, K):
    N, t = len(A), K.bit_length() - 1          # 2**t <= K < 2**(t+1)
    M = A[:]                                   # level 0
    for j in range(t):
        M = [min(M[i], M[i + (1 << j)]) for i in range(len(M) - (1 << j))]
    return [min(M[i], M[i + K - (1 << t)]) for i in range(N - K + 1)]
ok = True
for _ in range(300):
    N = random.randint(1, 40); K = random.randint(1, N); A = [random.randint(-50, 50) for _ in range(N)]
    ok &= window_min(A, K) == [min(A[i:i + K]) for i in range(N - K + 1)]
print(ok)   # True
```

### Sources
- [Lesson: Greedy, divide and conquer, dynamic programming](/lessons/greedy-divide-dp)
- [Range minimum query (sparse table)](https://en.wikipedia.org/wiki/Range_minimum_query)

## B6 | long | Data structures · paths in a balanced search tree | - | m=10 part=B
Let $A[1..n]$ be an array with $n = 2^k - 1$, $k > 0$. Build a binary tree $T$: its root is the middle element of $A$, and its left and right subtrees are built the same way from the left and right halves that remain. For each index $i$, let $S_i$ be the set of indices on the path from the root to $A[i]$. Call $i$ good if $A[j_1] \le A[j_2]$ for all $j_1 < j_2$ in $S_i$. Prove that the elements at good indices, taken in index order, are sorted.

### Method 1: Shortcut, compare both good indices with their lowest common ancestor
1. Key fact: $T$ is a search tree on the indices. Every index in the left subtree of a node $k$ is smaller than $k$ and every index in the right subtree is larger, because the left half of a subarray lies before its middle.
2. Take good indices $i < j$; we show $A[i] \le A[j]$. Let $k$ be their lowest common ancestor in $T$. Then $k \in S_i$ and $k \in S_j$, and by step 1, $i \le k \le j$.
3. If $k = i$: then $i$ is on the path to $j$, so $i, j \in S_j$ with $i < j$, and goodness of $j$ gives $A[i] \le A[j]$.
4. If $k = j$: then $i, j \in S_i$ with $i < j$, and goodness of $i$ gives $A[i] \le A[j]$.
5. Otherwise $i$ is in the left subtree of $k$ and $j$ in the right, so $i < k < j$. Goodness of $i$ (with $i, k \in S_i$) gives $A[i] \le A[k]$; goodness of $j$ (with $k, j \in S_j$) gives $A[k] \le A[j]$. So $A[i] \le A[j]$.
6. Every pair of good indices is in order, so the subarray of good indices is sorted.

### Check it by computer
```python
import random
def good_indices(A):
    good = []
    def build(lo, hi, path):                   # subarray A[lo..hi]; path = indices from the root
        if lo > hi: return
        mid = (lo + hi) // 2; S = path + [mid]
        if all(A[a] <= A[b] for a in S for b in S if a < b): good.append(mid)
        build(lo, mid - 1, S); build(mid + 1, hi, S)
    build(0, len(A) - 1, [])
    return sorted(good)
ok = True
for _ in range(2000):
    A = [random.randint(0, 9) for _ in range(2**random.randint(1, 5) - 1)]
    g = good_indices(A); ok &= all(A[g[t]] <= A[g[t + 1]] for t in range(len(g) - 1))
print(ok)   # True
```

### Sources
- [Lesson: Trees, BSTs and heaps](/lessons/trees-bst-heaps)
- [Lowest common ancestor](https://en.wikipedia.org/wiki/Lowest_common_ancestor)

## B7 | long | Programming · recursion and fast exponentiation | - | m=10 part=B note="CMI's count of 14 includes the four calls that foo makes to bar; counting only the calls that bar makes to itself gives 1 + 2 + 3 + 4 = 10."
Two functions (// is integer division, % is remainder): `foo(n)` sets `i = 1`, and while `bar(i) < n` it doubles `i`; then it returns `i`. `bar(n)` returns 1 if `n == 0`; otherwise it sets `x = bar(n // 2)` and returns `x*x` if `n` is even and `2*x*x` if `n` is odd. (a) What does `bar(n)` compute? (b) If `foo(n)` returns `x`, how are `n` and `x` related? (c) How many calls to `bar` are made when computing `foo(100)`?

### Method 1: Shortcut, bar is fast exponentiation of 2
1. (a) **`bar(n)` $= 2^n$**, by strong induction. `bar(0)` $= 1 = 2^0$. For $n \ge 1$ let $m = \lfloor n/2 \rfloor$, so `x` $= 2^m$ by induction. If $n = 2m$, the result is $x^2 = 2^{2m} = 2^n$; if $n = 2m + 1$, it is $2x^2 = 2^{2m+1} = 2^n$.
2. (b) `foo` tries $i = 1, 2, 4, 8, \dots$ and stops at the first $i$ with $2^i \ge n$. So **$x$ is the smallest power of 2 with $2^x \ge n$**: $2^x \ge n$, and either $x = 1$ or $2^{x/2} < n$. For $n \ge 3$ this is $x = 2^{\lceil \log_2 \lceil \log_2 n \rceil \rceil}$.
3. (c) For $n = 100$: $2^1, 2^2, 2^4 = 16$ are below 100 and $2^8 = 256 \ge 100$, so `foo` calls `bar(1)`, `bar(2)`, `bar(4)`, `bar(8)` and returns 8.
4. `bar(m)` for $m = 2^j$ calls itself on $2^{j-1}, \dots, 1, 0$, so it runs $j + 2$ times in all: `bar(1)` 2 times, `bar(2)` 3, `bar(4)` 4, `bar(8)` 5. In total **14 calls to `bar`**, as CMI counts it; of these, $14 - 4 = 10$ are calls made by `bar` to itself.

### Check it by computer
```python
calls = 0
def bar(n):
    global calls; calls += 1
    if n == 0: return 1
    x = bar(n // 2)
    return x * x if n % 2 == 0 else 2 * x * x
def foo(n):
    i = 1
    while bar(i) < n: i *= 2
    return i
print(all(bar(n) == 2**n for n in range(20)))
calls = 0; print(foo(100), calls)   # 8 14
```

### Sources
- [Lesson: C programming and recursion](/lessons/c-programming-and-recursion)
- [Exponentiation by squaring](https://en.wikipedia.org/wiki/Exponentiation_by_squaring)
