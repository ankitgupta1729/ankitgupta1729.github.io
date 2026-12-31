---
id: gate-2023-cs
exam: gate
year: 2023
subject: Computer Science and Information Technology
title: GATE 2023, Computer Science and Information Technology
paper: https://gate2026.iitg.ac.in/doc/download/2023/cs_2023.pdf
source: official
status: verified
key: Every answer was checked against the CS answer key of GATE 2023 (organised by IIT Kanpur), kept on the official GATE downloads page (https://gate2026.iitg.ac.in/doc/download/Answer_keys2023/CS_ANS_GATE2023.pdf, listed on https://gate2026.iitg.ac.in/download.html); this key carries the post-challenge decisions (one marks-to-all question and three questions with two accepted answers), so it is the final key.
marking: 65 questions for 100 marks in 3 hours (GATE 2023 had a single CS paper). General Aptitude (Q1 to Q10) carries 15 marks and the CS part (Q11 to Q65) 85 marks. A wrong MCQ loses 1/3 of a mark (1-mark questions) or 2/3 (2-mark questions, shown here as 0.66); MSQ and numerical-answer questions have no negative marks and no partial credit.
notes: Questions are restated in our own words; open the official paper for the exact wording and the figures. Options are listed in the paper's order, so (a) here is the paper's (A). Figures are described in words or redrawn.
---

## Q1 | mcq | General aptitude · word usage | b | m=1 neg=0.33 part=GA
Fill the blank: "We got to the station late, and ___ missed the train."
- near
- nearly
- utterly
- mostly

### Method 1: Shortcut, which adverb means "almost"
1. Getting there late but (by implication) still catching the train calls for a word meaning "almost": **nearly**. **Answer (b).**
2. "Near" is an adjective or preposition, not the adverb needed before a verb. "Utterly" (completely) and "mostly" (for the most part) do not fit missing a single train.

### Sources
- [Lesson: Verbal ability and grammar](/lessons/verbal-ability-grammar)
- [Cambridge Dictionary: nearly](https://dictionary.cambridge.org/dictionary/english/nearly)

## Q2 | mcq | General aptitude · analogies | b | m=1 neg=0.33 part=GA note="Marks to all (MTA): IIT Kanpur gave every candidate this mark, so any choice scored. Our reading is (b)."
Complete the analogy by word meaning: Kind : ___ :: Often : Frequently.
- Mean
- Type
- Cruel
- Kindly

### Method 1: Shortcut, the pair is a pair of synonyms
1. "Often" and "frequently" mean the same thing, so the blank needs a word with the same meaning as "kind".
2. As a noun, "kind" means a sort or category, which is exactly "type". **Answer (b).**
3. "Mean" and "cruel" are opposites of the adjective "kind", and "kindly" is a related form, not a synonym pair like often and frequently. Because "kind" can be read as a noun or an adjective, the question was judged ambiguous and the marks were given to all.

### Sources
- [Lesson: Verbal ability and grammar](/lessons/verbal-ability-grammar)

## Q3 | mcq | General aptitude · recurrences | a | m=1 neg=0.33 part=GA
Natural numbers $F_1, F_2, F_3, \dots$ satisfy $F_{n+1} = F_n + F_{n-1}$ for all $n \ge 2$. If $F_6 = 37$ and $F_7 = 60$, find $F_1$.
- 4
- 5
- 8
- 9

### Method 1: Shortcut, run the recurrence backwards
1. $F_{n-1} = F_{n+1} - F_n$, so $F_5 = 60 - 37 = 23$.
2. Then $F_4 = 37 - 23 = 14$, $F_3 = 23 - 14 = 9$, $F_2 = 14 - 9 = 5$, $F_1 = 9 - 5 = 4$. **Answer (a).**
3. 5 is $F_2$ and 9 is $F_3$; picking them means stopping one or two steps early.

### Check it by computer
```python
a, b = 37, 60          # F6, F7
for _ in range(5):     # step back to F1, F2
    a, b = b - a, a
print(a)
```

### Sources
- [Lesson: Counting and recurrences](/lessons/counting-and-recurrences)

## Q4 | mcq | General aptitude · inference from percentages | a | m=1 neg=0.33 part=GA
In a survey for a certain year, 90% of pregnant women received medical care at least once before giving birth. Of these women, 60% received the care from doctors and 40% from other healthcare providers. Which conclusion is certain?
- More than half of all pregnant women received medical care at least once from a doctor.
- Less than half of all pregnant women received medical care at least once from a doctor.
- More than half of all pregnant women received medical care at most once from a doctor.
- Less than half of all pregnant women received medical care at most once from a doctor.

### Method 1: Shortcut, multiply the two percentages
1. The share of all pregnant women who saw a doctor at least once is $0.90 \times 0.60 = 0.54$, which is 54%.
2. 54% is more than half. **Answer (a).**
3. Options (c) and (d) talk about "at most once", but the survey says nothing about how many visits each woman made, so neither can be concluded.

### Sources
- [Lesson: Data interpretation](/lessons/data-interpretation)

## Q5 | mcq | General aptitude · shapes of surfaces | c | m=1 neg=0.33 part=GA
Look at the outer surface of a smooth three-dimensional object. Which statement is true?
- The surface must be concave everywhere.
- The surface must be convex everywhere.
- The surface may be concave in some places and convex in others.
- The object may have edges but no corners.

### Method 1: Shortcut, think of one example
1. A smooth object such as a peanut shell or a doughnut bulges outwards in some places and curves inwards in others, so neither "concave everywhere" nor "convex everywhere" is forced. **Answer (c).**
2. A closed surface cannot be concave everywhere (it would have to enclose nothing), and a sphere shows convexity is possible but not required.
3. "Smooth" means no sharp creases at all, so it can have neither edges nor corners; option (d) contradicts smoothness.

### Sources
- [Lesson: Spatial reasoning](/lessons/spatial-reasoning)

## Q6 | mcq | General aptitude · logical inference | d | m=2 neg=0.66 part=GA
In a country called Zombieland, over 75% of working people have serious health problems. Experts found that a total lack of physical exercise is one of the main causes. So the government decides to pay people who cycle to work. Using only this information, which statement follows with certainty?
- From now on, all of Zombieland's working population will cycle to work.
- Cycling will make sure that all working people are free of health problems.
- The health experts advised the government to make cycling compulsory.
- The government thinks that cycling is a form of physical exercise.

### Method 1: Shortcut, ask why the government acted
1. The government's step answers a problem caused by lack of exercise. Rewarding cycling only makes sense as a fix if the government regards cycling as exercise. That belief is the hidden assumption, so it follows. **Answer (d).**
2. (a) Paying people does not force everyone to cycle. (b) Lack of exercise is only one cause, so cycling cannot cure everything. (c) Nothing says what the experts recommended about cycling.

### Sources
- [Lesson: Verbal ability and grammar](/lessons/verbal-ability-grammar)

## Q7 | mcq | General aptitude · growth of functions | c | m=2 neg=0.66 part=GA
For $0 < t < \infty$, let $f(t) = 0.01\,t^2$ and $g(t) = 4t$. Statement (i): for some $t > 0$, $g(t) > f(t)$. Statement (ii): there is a $T$ such that $f(t) > g(t)$ for every $t > T$. Which is correct?
- Only (i)
- Only (ii)
- Both (i) and (ii)
- Neither (i) nor (ii)

### Method 1: Shortcut, find where the curves cross
1. $f(t) = g(t)$ when $0.01t^2 = 4t$, that is at $t = 400$.
2. For $0 < t < 400$, $g$ is bigger (try $t = 1$: $4 > 0.01$), so (i) holds.
3. For $t > 400$, $f$ is bigger, so $T = 400$ works and (ii) holds. **Answer (c).**

### Check it by computer
```python
f = lambda t: 0.01 * t * t
g = lambda t: 4 * t
print(g(1) > f(1), all(f(t) > g(t) for t in range(401, 5000)))
```

### Plot
{"x":[0,600],"y":[0,3600],"fns":[{"f":"0.01*x*x","label":"f(t) = 0.01 t^2"},{"f":"4*x","label":"g(t) = 4t"}],"note":"The line is above the parabola until t = 400, then the parabola overtakes it for good."}

### Sources
- [Lesson: Equations, inequalities and functions](/lessons/equations-inequalities-functions)

## Q8 | mcq | General aptitude · sentence ordering | d | m=2 neg=0.66 part=GA
Arrange four sentences into a sensible story. (i) After reaching the terrace on her way to her small corner room, she sees the man straight away. (ii) By the time she has climbed all the stairs, she is breathing hard. (iii) Mina has bought vegetables and rice at the market, so her bags are heavy. (iv) He was leaning on the low wall at the edge of the roof, looking at the traffic below.
- (i), (ii), (iv), (iii)
- (ii), (iii), (i), (iv)
- (iv), (ii), (i), (iii)
- (iii), (ii), (i), (iv)

### Method 1: Shortcut, find the opener and the pronoun links
1. Only (iii) names Mina, so it must come first; "she" in the others refers back to her.
2. Heavy bags explain the hard breathing on the stairs, so (ii) follows.
3. After the stairs she reaches the terrace and sees "the man" (i), and only then can "he" in (iv) be described. Order: (iii), (ii), (i), (iv). **Answer (d).**

### Sources
- [Lesson: Paragraph summaries and jumbles](/lessons/para-summary-jumbles)

## Q9 | mcq | General aptitude · functions | b | m=2 neg=0.66 part=GA
$f$ is a function of $x$ and $g$ a function of $y$, and $f(x) = g(y)$ for all real $x$ and $y$. Which statement must hold for all $x$ and $y$?
- $f(x) = 0$ and $g(y) = 0$
- $f(x) = g(y) = $ a constant
- $f(x)$ is not constant and $g(y)$ is not constant
- $f(x) + g(y) = f(x) - g(y)$

### Method 1: Shortcut, fix one variable
1. Fix $y = 0$. Then $f(x) = g(0)$ for every $x$, so $f$ is constant. In the same way $g(y) = f(0)$ for every $y$.
2. So both equal one constant $c$. **Answer (b).**
3. (a) and (d) both force $c = 0$, which is not required ($f = g = 5$ works). (c) is the opposite of what we proved.

### Sources
- [Lesson: Equations, inequalities and functions](/lessons/equations-inequalities-functions)

## Q10 | mcq | General aptitude · rotations and reflections | a | m=2 neg=0.66 part=GA hint="The figure is described in words; open the official paper for the picture."
A five-pointed star has one arm much longer than the other four. In figure P the long arm points to the upper right. Operation 1 turns P into Q, where the long arm points to the lower right. Operation 2 turns Q into R, where the long arm points to the upper right again but the star is now the mirror image of P. Which pair of operations fits?
- Operation 1: rotate 90° clockwise about an axis perpendicular to the page; Operation 2: reflect in a horizontal line
- Operation 1: rotate 90° anticlockwise about an axis perpendicular to the page; Operation 2: reflect in a horizontal line
- Operation 1: rotate 90° clockwise about an axis perpendicular to the page; Operation 2: reflect in a vertical line
- Operation 1: rotate 180° anticlockwise about an axis perpendicular to the page; Operation 2: reflect in a vertical line

### Method 1: Shortcut, track the long arm
1. Upper right to lower right is a quarter turn clockwise, so Operation 1 is a 90° clockwise rotation. That rules out (b) and (d).
2. From lower right back to upper right, with the shape flipped, means up and down swap but left and right stay: a reflection in a horizontal line. **Answer (a).**
3. A reflection in a vertical line, as in (c), would send the long arm to the lower left.

### Sources
- [Lesson: Spatial reasoning](/lessons/spatial-reasoning)

## Q11 | mcq | Compiler design · phases | b | m=1 neg=0.33 part=CS
Three claims about a compiler. S1: the front end contains phases that do not depend on the target machine. S2: the back end contains phases that depend on the target machine. S3: the back end contains phases that depend on the source programming language. Which is correct?
- Only S1 is true
- Only S1 and S2 are true
- S1, S2 and S3 are all true
- Only S1 and S3 are true

### Method 1: Shortcut, the front end knows the language, the back end knows the machine
1. The front end (lexing, parsing, semantic checks, intermediate code) works from the source language and never looks at the target hardware, so S1 is true.
2. The back end (instruction selection, register allocation, machine-specific optimisation) is written for one target machine, so S2 is true.
3. The point of an intermediate representation is that the back end does not care which language produced it, so S3 is false. **Answer (b).**

### Sources
- [Lesson: Lexing and parsing](/lessons/lexing-and-parsing)
- [Wikipedia: Compiler, three-stage structure](https://en.wikipedia.org/wiki/Compiler#Three-stage_compiler_structure)

## Q12 | mcq | Data structures · heaps | b | m=1 neg=0.33 part=CS
Which sequence, stored in $A[1], \dots, A[10]$, is a max-heap? (Children of $A[i]$ are $A[2i]$ and $A[2i+1]$.)
- 23, 17, 10, 6, 13, 14, 1, 5, 7, 12
- 23, 17, 14, 7, 13, 10, 1, 5, 6, 12
- 23, 17, 14, 6, 13, 10, 1, 5, 7, 15
- 23, 14, 17, 1, 10, 13, 16, 12, 7, 5

### Method 1: Shortcut, hunt for one bad parent
1. (a): $A[3] = 10$ has child $A[6] = 14 > 10$. Not a heap.
2. (c): $A[5] = 13$ has child $A[10] = 15 > 13$. Not a heap.
3. (d): $A[4] = 1$ has children 12 and 7. Not a heap.
4. (b): parents 23, 17, 14, 7, 13 have children (17, 14), (7, 13), (10, 1), (5, 6), (12); every parent is at least as big. **Answer (b).**

### Check it by computer
```python
opts = {"a": [23,17,10,6,13,14,1,5,7,12], "b": [23,17,14,7,13,10,1,5,6,12],
        "c": [23,17,14,6,13,10,1,5,7,15], "d": [23,14,17,1,10,13,16,12,7,5]}
for k, a in opts.items():
    ok = all(a[i] >= a[c] for i in range(10) for c in (2*i+1, 2*i+2) if c < 10)
    print(k, ok)
```

### Sources
- [Lesson: Trees, BSTs and heaps](/lessons/trees-bst-heaps)

## Q13 | mcq | Data structures · linked lists | d | m=1 neg=0.33 part=CS
SLLdel deletes a node from a singly linked list, given a pointer to that node and a pointer to the head. DLLdel does the same for a doubly linked list. Each list has $n$ nodes. What are their worst-case times?
- SLLdel is $O(1)$ and DLLdel is $O(n)$
- Both are $O(\log n)$
- Both are $O(1)$
- SLLdel is $O(n)$ and DLLdel is $O(1)$

### Method 1: Shortcut, who knows the node before?
1. To unlink a node you must change the "next" pointer of the node before it.
2. In a doubly linked list the node's own "prev" pointer gives that node at once, so DLLdel takes $O(1)$.
3. In a singly linked list you have to walk from the head to find the predecessor, which can take $n - 1$ steps. **Answer (d).**
4. The trick of copying the next node's data into this node and deleting the next node fails when the node is the last one, so it does not make SLLdel $O(1)$ in the worst case.

### Sources
- [Lesson: Arrays, stacks, queues and lists](/lessons/arrays-stacks-queues-lists)

## Q14 | mcq | Theory of computation · DFA to regular expression | c | m=1 neg=0.33 part=CS hint="The automaton is given as a list of transitions."
A DFA over $\{0, 1\}$ has states $s$ (start), $p$ (the only final state), $q$ and $r$. Transitions: $s \xrightarrow{1} p$, $s \xrightarrow{0} r$; $p \xrightarrow{0} p$, $p \xrightarrow{1} q$; $q \xrightarrow{1} p$, $q \xrightarrow{0} r$; $r \xrightarrow{0,1} r$. Which regular expression gives its language?
- $1(0^*11)^*$
- $0(0+1)^*$
- $1(0+11)^*$
- $1(110^*)^*$

### Method 1: Shortcut, read the loops at the final state
1. $r$ is a dead state, so every accepted string starts with 1 (to reach $p$).
2. From $p$ the ways to come back to $p$ are "0" (self-loop) and "11" (via $q$). So after the first 1 we may repeat 0 or 11 any number of times: $1(0+11)^*$. **Answer (c).**
3. (a) fails on "10", which is accepted (1 then the loop 0) but cannot end in 0 under $1(0^*11)^*$. (d) also fails on "10". (b) starts with 0, which leads to the dead state.

### Sources
- [Lesson: Finite automata](/lessons/finite-automata)

## Q15 | mcq | Discrete mathematics · recurrences | a | m=1 neg=0.33 part=CS
The Lucas sequence satisfies $L_n = L_{n-1} + L_{n-2}$ for $n \ge 3$, with $L_1 = 1$ and $L_2 = 3$. Which formula is right?
- $L_n = \left(\frac{1+\sqrt5}{2}\right)^n + \left(\frac{1-\sqrt5}{2}\right)^n$
- $L_n = \left(\frac{1+\sqrt5}{2}\right)^n - \left(\frac{1-\sqrt5}{3}\right)^n$
- $L_n = \left(\frac{1+\sqrt5}{2}\right)^n + \left(\frac{1-\sqrt5}{3}\right)^n$
- $L_n = \left(\frac{1+\sqrt5}{2}\right)^n - \left(\frac{1-\sqrt5}{2}\right)^n$

### Method 1: Shortcut, test n = 1 and n = 2
1. Write $\varphi = \frac{1+\sqrt5}{2}$ and $\psi = \frac{1-\sqrt5}{2}$. Then $\varphi + \psi = 1 = L_1$.
2. $\varphi^2 + \psi^2 = (\varphi+\psi)^2 - 2\varphi\psi = 1 + 2 = 3 = L_2$, because $\varphi\psi = -1$.
3. Both $\varphi$ and $\psi$ are roots of $x^2 = x + 1$, so $\varphi^n + \psi^n$ obeys the same recurrence, and matching two starting values fixes the sequence. **Answer (a).**
4. (d) gives $\sqrt5$ at $n = 1$. In (b) and (c) the base $\frac{1-\sqrt5}{3}$ is not a root of $x^2 = x + 1$, so they do not even satisfy the recurrence.

### Check it by computer
```python
from math import sqrt
phi, psi = (1 + sqrt(5)) / 2, (1 - sqrt(5)) / 2
L = [None, 1, 3]
for n in range(3, 12): L.append(L[-1] + L[-2])
print(all(abs(phi**n + psi**n - L[n]) < 1e-9 for n in range(1, 12)))
```

### Sources
- [Lesson: Counting and recurrences](/lessons/counting-and-recurrences)
- [Wikipedia: Lucas number](https://en.wikipedia.org/wiki/Lucas_number)

## Q16 | mcq | Databases · relational model | a | m=1 neg=0.33 part=CS
What is the degree (arity) of a relation in a relational database?
- The number of attributes in its relation schema
- The number of tuples stored in the relation
- The number of entries in the relation
- The number of distinct domains in its relation schema

### Method 1: Shortcut, degree counts columns, cardinality counts rows
1. The degree is how many attributes (columns) the schema has. **Answer (a).**
2. The number of tuples (rows) is the cardinality, so (b) and (c) describe the wrong thing. Two attributes can share a domain, so counting distinct domains (d) can undercount.

### Sources
- [Lesson: Relational algebra and SQL](/lessons/relational-algebra-and-sql)

## Q17 | mcq | Computer networks · stop-and-wait | b | m=1 neg=0.33 part=CS
Two hosts on a point-to-point link use stop-and-wait for reliable transfer. In which case is link utilisation lowest?
- Longer link and lower transmission rate
- Longer link and higher transmission rate
- Shorter link and lower transmission rate
- Shorter link and higher transmission rate

### Method 1: Shortcut, utilisation is 1/(1 + 2a)
1. Stop-and-wait sends one frame and waits a round trip. Utilisation $= \dfrac{T_t}{T_t + 2T_p} = \dfrac{1}{1 + 2a}$ with $a = T_p / T_t$.
2. Utilisation is lowest when $a$ is largest: long propagation delay $T_p$ (a long link) and short transmission time $T_t$ (a high rate). **Answer (b).**
3. (c) is the opposite extreme and gives the highest utilisation; (a) and (d) are in between.

### Sources
- [Lesson: Data link layer](/lessons/data-link-layer)

## Q18 | mcq | Linear algebra · determinants | b | m=1 neg=0.33 part=CS
$A$ has rows (1, 2, 3, 4), (4, 1, 2, 3), (3, 4, 1, 2), (2, 3, 4, 1). $B$ has rows (3, 4, 1, 2), (4, 1, 2, 3), (1, 2, 3, 4), (2, 3, 4, 1). Which is true?
- $\det A = \det B$
- $\det B = -\det A$
- $\det A = 0$
- $\det(AB) = \det A + \det B$

### Method 1: Shortcut, B is A with two rows swapped
1. Row 1 of $B$ is row 3 of $A$, and row 3 of $B$ is row 1 of $A$; rows 2 and 4 are the same.
2. One row swap flips the sign of the determinant: $\det B = -\det A$. **Answer (b).**
3. $\det A = -160 \ne 0$, so (a) and (c) fail, and $\det(AB) = \det A \cdot \det B$, not a sum.

### Check it by computer
```python
import numpy as np
A = np.array([[1,2,3,4],[4,1,2,3],[3,4,1,2],[2,3,4,1]])
B = np.array([[3,4,1,2],[4,1,2,3],[1,2,3,4],[2,3,4,1]])
print(round(np.linalg.det(A)), round(np.linalg.det(B)))
```

### Sources
- [Lesson: Systems of equations and determinants](/lessons/systems-of-equations-and-determinants)

## Q19 | mcq | Compiler design · regular expressions to NFA | c | m=1 neg=0.33 part=CS hint="The four automata are described in words."
Identifiers are defined by letter → [A-Za-z], digit → [0-9], id → letter (letter | digit)*. Which ε-NFA accepts exactly the identifiers? (State F is the only final state in each.)
- Start goes to F on a letter and also on ε; F loops on letter and on digit.
- Start goes to F on a letter; from F, ε-moves lead to two final states, one looping on letters only and the other on digits only.
- Start goes to F on a letter; from F, ε-moves lead into two branches (one reads a letter, the other a digit) that meet at a join state, and an ε-move goes from the join state back to F.
- Start goes to F on a letter; from F a letter leads to state 2, a digit leads from state 2 to state 3, and an ε-move goes from state 3 back to F.

### Method 1: Shortcut, Thompson's construction for letter (letter | digit)*
1. After the first letter we must be able to read any mix of letters and digits and still accept. In (c), each trip round the loop (F, one branch, join, back to F) reads exactly one letter or one digit, and F is final, so it accepts letter (letter | digit)*. **Answer (c).**
2. (a) The ε-move lets a string start with a digit (or be empty), which is not an identifier.
3. (b) After the split you are stuck with only letters or only digits, so "a1b" is rejected.
4. (d) Forces letters and digits to alternate in pairs, so "ab" is rejected.

### Sources
- [Lesson: Lexing and parsing](/lessons/lexing-and-parsing)
- [Wikipedia: Thompson's construction](https://en.wikipedia.org/wiki/Thompson%27s_construction)

## Q20 | mcq | Data structures · hashing | c | m=1 neg=0.33 part=CS
A malicious adversary chooses $k$ keys to put into a hash table with $m$ slots ($k > m$) and tries to cause as many collisions as possible. Which strategy counters this best?
- Division method, $h(k) = k \bmod m$
- Multiplication method, $h(k) = \lfloor m(kA - \lfloor kA \rfloor) \rfloor$ for a carefully chosen constant $A$
- Universal hashing
- Use the division method if $k$ is prime, otherwise the multiplication method

### Method 1: Shortcut, a fixed function can always be attacked
1. Any single fixed hash function is known in advance, so the adversary can pick keys that all land in one slot. That defeats (a), (b) and (d).
2. Universal hashing picks the function at random from a family at run time, so for any keys the adversary picks, the expected number of collisions stays small. **Answer (c).**

### Sources
- [Lesson: Hashing](/lessons/hashing)
- [Wikipedia: Universal hashing](https://en.wikipedia.org/wiki/Universal_hashing)

## Q21 | mcq | Digital logic · latches | b | m=1 neg=0.33 part=CS hint="The circuit is described in words."
A 2-to-1 multiplexer has select line S, data inputs 0 and 1, and output Q. The output Q is wired back to data input 0; data input 1 and S come from outside. What does the circuit behave like?
- D flip-flop
- D latch
- Half-adder
- Demultiplexer

### Method 1: Shortcut, write the output equation
1. $Q_{next} = \bar S\,Q + S\,D$, where $D$ is the outside signal on input 1.
2. While $S = 1$, $Q$ follows $D$ (transparent). While $S = 0$, $Q$ keeps its old value (hold). That is a level-sensitive D latch with enable S. **Answer (b).**
3. A D flip-flop changes only on a clock edge; this circuit follows $D$ for the whole time $S = 1$. A half-adder and a demultiplexer have no feedback and no memory.

### Sources
- [Lesson: Sequential circuits](/lessons/sequential-circuits)

## Q22 | msq | Operating systems · threads and context switches | b;c;d | m=1 neg=0 part=CS
On a context switch from thread T1 to thread T2 of the same process, which must be saved?
- Page table base register
- Stack pointer
- Program counter
- General-purpose registers

### Method 1: Shortcut, what do threads of one process not share?
1. Threads of one process share the address space, so the page table (and its base register) stays the same and need not be saved.
2. Each thread has its own stack, its own place in the code and its own register values, so the stack pointer, program counter and general-purpose registers must be saved. **Answer (b), (c), (d).**

### Sources
- [Lesson: Processes and threads](/lessons/processes-and-threads)

## Q23 | msq | Operating systems · user and kernel mode | c;d | m=1 neg=0 part=CS
Which of these always causes a switch from user mode to kernel mode?
- A function call
- A call to malloc
- A page fault
- A system call

### Method 1: Shortcut, only traps and interrupts enter the kernel
1. A page fault is an exception raised by the hardware, and its handler runs in the kernel. A system call is a deliberate trap into the kernel. Both always switch modes. **Answer (c), (d).**
2. An ordinary function call stays in user mode. malloc is a library routine that usually hands out memory from the heap it already has; it calls the kernel (brk or mmap) only sometimes, so a switch is not guaranteed.

### Sources
- [Lesson: Processes and threads](/lessons/processes-and-threads)
- [Lesson: I/O, interrupts and DMA](/lessons/io-interrupts-dma)

## Q24 | msq | Theory of computation · closure under intersection | a;c;d | m=1 neg=0 part=CS
Which statements are true?
- The intersection of two regular languages is regular.
- The intersection of two context-free languages is context-free.
- The intersection of two recursive languages is recursive.
- The intersection of two recursively enumerable languages is recursively enumerable.

### Method 1: Shortcut, run two machines together
1. Regular: the product of two DFAs accepts the intersection. True.
2. Recursive: run both deciders, both always halt, accept if both accept. True.
3. Recursively enumerable: run both recognisers (one after the other is fine, since we wait for both to accept). True. **Answer (a), (c), (d).**
4. Context-free: $\{a^n b^n c^m\} \cap \{a^m b^n c^n\} = \{a^n b^n c^n\}$, which is not context-free, so (b) is false.

### Sources
- [Lesson: Pumping lemma and closure properties](/lessons/pumping-lemma-and-closure)

## Q25 | msq | Computer networks · OSPF | a;c | m=1 neg=0 part=CS
Which statements about OSPF are incorrect?
- OSPF uses the Bellman-Ford algorithm to find shortest paths.
- OSPF uses Dijkstra's shortest path algorithm for least-cost routing.
- OSPF is an inter-domain routing protocol.
- OSPF supports hierarchical routing.

### Method 1: Shortcut, OSPF is link state inside one domain
1. OSPF is a link-state protocol: each router learns the whole topology and runs Dijkstra. So (b) is correct and (a), which describes distance-vector protocols like RIP, is incorrect.
2. OSPF is an interior gateway protocol used within one autonomous system; the inter-domain protocol is BGP. So (c) is incorrect.
3. OSPF divides a domain into areas with a backbone, which is hierarchical routing, so (d) is correct. The incorrect ones are **(a), (c).**

### Sources
- [Lesson: Computer networks](/lessons/computer-networks)
- [RFC 2328: OSPF Version 2](https://www.rfc-editor.org/rfc/rfc2328)

## Q26 | msq | Logic · quantifiers | b;c | m=1 neg=0 part=CS
A conjecture has the form $\forall x\,[P(x) \Rightarrow \exists y\, Q(x, y)]$, where $P$ is about integers and $Q$ about pairs of integers. Which statements imply the conjecture?
- $\exists x\,[P(x) \wedge \forall y\, Q(x, y)]$
- $\forall x\, \forall y\, Q(x, y)$
- $\exists y\, \forall x\,[P(x) \Rightarrow Q(x, y)]$
- $\exists x\,[P(x) \wedge \exists y\, Q(x, y)]$

### Method 1: Shortcut, does it cover every x?
1. The conjecture is about every $x$, so a statement about just one $x$, as in (a) and (d), cannot imply it.
2. (b): if $Q(x, y)$ holds for all pairs, then for any $x$ we can pick any $y$, so $\exists y\, Q(x, y)$ holds. It implies the conjecture.
3. (c): one fixed $y_0$ works for every $x$ with $P(x)$; then that same $y_0$ is a witness for each such $x$. It implies the conjecture. **Answer (b), (c).**

### Sources
- [Lesson: Propositional and first-order logic](/lessons/propositional-and-first-order-logic)

## Q27 | msq | Operating systems · CPU scheduling | c;d | m=1 neg=0 part=CS note="IIT Kanpur's key accepts either (c), (d) or (a), (c), (d): FIFO can be said to starve later jobs if one job runs forever."
Which CPU scheduling algorithms can cause starvation?
- First-in first-out
- Round robin
- Priority scheduling
- Shortest job first

### Method 1: Shortcut, can a job be overtaken forever?
1. Priority scheduling: a stream of higher-priority jobs can keep a low-priority job waiting forever.
2. Shortest job first: a stream of short jobs can keep a long job waiting forever. **Answer (c), (d).**
3. Round robin gives every job a slice each cycle, so no starvation. In FIFO nobody overtakes you; you wait only for jobs that arrived earlier (unless one of them never ends, which is why the key also accepts (a)).

### Sources
- [Lesson: CPU and disk scheduling](/lessons/cpu-and-disk-scheduling)

## Q28 | msq | Calculus · maxima and minima | b;d | m=1 neg=0 part=CS
For $f(x) = x^3 + 15x^2 - 33x - 36$ on the real line, which statements are true?
- $f$ has no local maximum
- $f$ has a local maximum
- $f$ has no local minimum
- $f$ has a local minimum

### Method 1: Shortcut, a cubic with two critical points
1. $f'(x) = 3x^2 + 30x - 33 = 3(x + 11)(x - 1)$, zero at $x = -11$ and $x = 1$.
2. $f''(x) = 6x + 30$: at $x = -11$ it is $-36 < 0$ (local maximum); at $x = 1$ it is $36 > 0$ (local minimum). **Answer (b), (d).**

### Check it by computer
```python
import sympy as sp
x = sp.symbols('x')
f = x**3 + 15*x**2 - 33*x - 36
for c in sp.solve(sp.diff(f, x), x):
    print(c, sp.diff(f, x, 2).subs(x, c))
```

### Sources
- [Lesson: Maxima and minima](/lessons/maxima-and-minima)

## Q29 | msq | Algorithms · asymptotic notation | a;c | m=1 neg=0 part=CS
For $f(n) = n$ and $g(n) = n^2$ on the natural numbers, which are true?
- $f \in O(g)$
- $f \in \Omega(g)$
- $f \in o(g)$
- $f \in \Theta(g)$

### Method 1: Shortcut, look at the ratio
1. $f(n)/g(n) = 1/n \to 0$.
2. A ratio tending to 0 means $f \in o(g)$, which also gives $f \in O(g)$. **Answer (a), (c).**
3. $\Omega$ would need the ratio to stay above a positive constant, and $\Theta$ needs both bounds, so (b) and (d) are false.

### Sources
- [Lesson: Searching and sorting](/lessons/searching-and-sorting)
- [Wikipedia: Big O notation](https://en.wikipedia.org/wiki/Big_O_notation)

## Q30 | num | Linear algebra · eigenvalues and trace | 2 | m=1 neg=0 part=CS hint="The graph is given as an edge list." note="IIT Kanpur's key accepts 2 or 4: 4 comes from counting each self-loop as 2 on the diagonal."
A graph on vertices 1 to 5 has edges 1-2, 2-3, 2-4, 3-5, 4-5, and a self-loop at vertex 3 and at vertex 4. $A$ is its adjacency matrix with eigenvalues $\lambda_1, \dots, \lambda_5$ (not necessarily distinct). Find $\lambda_1 + \lambda_2 + \lambda_3 + \lambda_4 + \lambda_5$.

### Method 1: Shortcut, sum of eigenvalues is the trace
1. For any square matrix, the sum of eigenvalues equals the trace (sum of diagonal entries).
2. Diagonal entry $A_{ii}$ is nonzero only where vertex $i$ has a self-loop: vertices 3 and 4, each with entry 1.
3. Trace $= 2$. **Answer 2.**
4. Some books put 2 on the diagonal for a self-loop (since a loop adds 2 to the degree); with that convention the trace is 4, which the key also accepted.

### Check it by computer
```python
import numpy as np
A = np.zeros((5, 5))
for u, v in [(1,2),(2,3),(2,4),(3,5),(4,5)]:
    A[u-1][v-1] = A[v-1][u-1] = 1
A[2][2] = A[3][3] = 1
print(round(sum(np.linalg.eigvals(A)).real, 6))
```

### Sources
- [Lesson: Eigenvalues and eigenvectors](/lessons/eigenvalues-eigenvectors)

## Q31 | num | Calculus · multiple integrals | 0 | m=1 neg=0 part=CS hint="Round off to the nearest integer."
Evaluate $\displaystyle\int_{-3}^{3}\int_{-2}^{2}\int_{-1}^{1} (4x^2 y - z^3)\,dz\,dy\,dx$.

### Method 1: Shortcut, odd functions on symmetric intervals
1. $4x^2 y$ is odd in $y$, and $y$ runs over $[-2, 2]$, so that part integrates to 0.
2. $z^3$ is odd in $z$, and $z$ runs over $[-1, 1]$, so that part is 0 too. **Answer 0.**

### Check it by computer
```python
import sympy as sp
x, y, z = sp.symbols('x y z')
print(sp.integrate(4*x**2*y - z**3, (z, -1, 1), (y, -2, 2), (x, -3, 3)))
```

### Sources
- [Lesson: Integration techniques](/lessons/integration-techniques)

## Q32 | num | Digital logic · number bases | 110 | m=1 neg=0 part=CS
A number is $132$ in base 4. Write it in base 5.

### Method 1: Shortcut, go through decimal
1. $132_4 = 1 \cdot 16 + 3 \cdot 4 + 2 = 30$.
2. $30 = 1 \cdot 25 + 1 \cdot 5 + 0$, so it is $110_5$. **Answer 110.**

### Check it by computer
```python
n = int("132", 4)
d = []
while n: d.append(str(n % 5)); n //= 5
print("".join(reversed(d)))
```

### Sources
- [Lesson: Number representation](/lessons/number-representation)

## Q33 | num | Computer organisation · pipelining | 2040 | m=1 neg=0 part=CS
A 3-stage pipeline has stage delays 10 ns, 20 ns and 14 ns. There are no other delays and no hazards, and one instruction is fetched every cycle. How long (in ns) does it take to run 100 instructions?

### Method 1: Shortcut, (k + n − 1) cycles of the slowest stage
1. The clock must fit the slowest stage, so a cycle is 20 ns.
2. With $k = 3$ stages and $n = 100$ instructions, the last one finishes after $k + n - 1 = 102$ cycles.
3. $102 \times 20 = 2040$ ns. **Answer 2040.**

### Sources
- [Lesson: Pipelining and hazards](/lessons/pipelining-hazards)

## Q34 | num | Computer organisation · polling and interrupts | 10.2 | m=1 neg=0 part=CS hint="Round off to one decimal place."
A keyboard produces one keystroke per second. With polling, the system polls every 10 ms, each poll takes 100 µs, and handling a found keystroke takes another 200 µs; $T_1$ is the fraction of a second spent on polling and processing. With interrupts, each keystroke raises an interrupt and servicing plus processing takes 1 ms in total; $T_2$ is the fraction of a second spent on that. Find $T_1 / T_2$.

### Method 1: Shortcut, count the time per second
1. Polling: 100 polls per second × 100 µs = 10 ms, plus 200 µs for the one keystroke, so 10.2 ms each second.
2. Interrupts: one keystroke per second × 1 ms = 1 ms each second.
3. $T_1 / T_2 = 10.2 / 1 = 10.2$. **Answer 10.2.**

### Sources
- [Lesson: I/O, interrupts and DMA](/lessons/io-interrupts-dma)

## Q35 | num | Programming in C · static variables | 7 | m=1 neg=0 part=CS
What does this ANSI C program print?

```c
#include <stdio.h>
int funcp() {
    static int x = 1;
    x++;
    return x;
}
int main() {
    int x, y;
    x = funcp();
    y = funcp() + x;
    printf("%d\n", (x + y));
    return 0;
}
```

### Method 1: Shortcut, a static local keeps its value between calls
1. First call: the static $x$ goes from 1 to 2 and returns 2, so main's $x = 2$.
2. Second call: the static $x$ goes to 3 and returns 3, so $y = 3 + 2 = 5$.
3. $x + y = 2 + 5 = 7$. **Answer 7.**
4. The trap is to think the static restarts at 1 each call, which would give 2 + 4 = 6.

### Check it by computer
```python
state = {"x": 1}
def funcp():
    state["x"] += 1
    return state["x"]
x = funcp(); y = funcp() + x
print(x + y)
```

### Sources
- [Lesson: C programming and recursion](/lessons/c-programming-and-recursion)

## Q36 | mcq | Compiler design · activation trees | a | m=2 neg=0.66 part=CS hint="The four trees are written as nested lists: a node followed by its children in brackets."
A C program: `main` calls `f1()`, then `f2(2)`, then `f3()`, then returns 0. `f1()` returns 1. `f3()` returns 5. `f2(int X)` first calls `f3()`; then if `X == 1` it returns `f1()`, otherwise it returns `X * f2(X - 1)`. Which is the activation tree of `main`?
- main [f1, f2 [f3, f2 [f3, f1]], f3]
- main [f1, f2 [f3, f1], f3]
- main [f1 [f2 [f3, f1]]]
- main [f1, f2 [f3, f2, f1], f3]

### Method 1: Shortcut, trace the calls in order
1. `main` makes three calls in order: `f1`, `f2(2)`, `f3`. These are its three children.
2. `f2(2)` calls `f3`, then (since 2 ≠ 1) calls `f2(1)`. So `f2(2)` has children `f3` and `f2(1)`.
3. `f2(1)` calls `f3`, then (since X = 1) calls `f1`. So `f2(1)` has children `f3` and `f1`. **Answer (a).**
4. (b) leaves out the recursive call `f2(1)`. (c) makes `f2` a child of `f1`, but `f1` calls nothing. (d) hangs `f1` under `f2(2)` instead of under `f2(1)`.

### Sources
- [Lesson: Runtime environments](/lessons/runtime-environments)

## Q37 | mcq | Compiler design · live variable analysis | d | m=2 neg=0.66 part=CS hint="The control flow graph is given as a list of blocks and edges."
A control flow graph: B1 is `i = m - 1; j = n; a = 10`. B2 is `i = i + 1; j = j - 1`. B3 is `a = 20`. B4 is `i = a + 1`. Edges: ENTRY → B1 → B2; B2 → B3; B2 → B4; B3 → B4; B4 → B2; B4 → EXIT. Which lists the live variables at the exit of each block?
- B1: {}, B2: {a}, B3: {a}, B4: {a}
- B1: {i, j}, B2: {a}, B3: {a}, B4: {i}
- B1: {a, i, j}, B2: {a, i, j}, B3: {a, i}, B4: {a}
- B1: {a, i, j}, B2: {a, j}, B3: {a, j}, B4: {a, i, j}

### Method 1: Shortcut, use and def of each block
1. $IN(B) = USE(B) \cup (OUT(B) - DEF(B))$, and $OUT(B)$ is the union of $IN$ of its successors. USE/DEF: B2 uses $i, j$ before defining them; B3 defines $a$; B4 uses $a$ and defines $i$.
2. B2 always needs $i$ and $j$, so $IN(B2) \supseteq \{i, j\}$. $OUT(B4) = IN(B2)$ (EXIT needs nothing).
3. $IN(B4) = \{a\} \cup (OUT(B4) - \{i\})$, which contains $a$ and $j$ but not $i$ (B4 overwrites $i$). $IN(B3) = IN(B4) - \{a\} = \{j\}$.
4. So $OUT(B2) = IN(B3) \cup IN(B4) = \{a, j\}$, $IN(B2) = \{i, j\} \cup \{a, j\} = \{a, i, j\}$, $OUT(B4) = \{a, i, j\}$, $OUT(B3) = IN(B4) = \{a, j\}$, $OUT(B1) = IN(B2) = \{a, i, j\}$. **Answer (d).**
5. The trap in (c) is to keep $i$ live after B2; but every path from B2 reaches B4, which redefines $i$ before using it.

### Check it by computer
```python
succ = {'B1': ['B2'], 'B2': ['B3', 'B4'], 'B3': ['B4'], 'B4': ['B2', 'EXIT']}
use = {'B1': {'m', 'n'}, 'B2': {'i', 'j'}, 'B3': set(), 'B4': {'a'}}
dfn = {'B1': {'i', 'j', 'a'}, 'B2': {'i', 'j'}, 'B3': {'a'}, 'B4': {'i'}}
IN = {b: set() for b in succ}; IN['EXIT'] = set()
for _ in range(10):
    for b in succ:
        IN[b] = use[b] | (set().union(*[IN[s] for s in succ[b]]) - dfn[b])
print({b: sorted(set().union(*[IN[s] for s in succ[b]])) for b in succ})
```

### Sources
- [Lesson: Code optimisation and data flow](/lessons/code-optimisation-data-flow)

## Q38 | mcq | Operating systems · semaphores | c | m=2 neg=0.66 part=CS
`incr()` does wait(s); X = X + 1; signal(s). `decr()` does wait(s); X = X − 1; signal(s). Five threads call `incr` once each and three threads call `decr` once each, all on a shared X that starts at 10. I-1: s is a binary semaphore starting at 1. I-2: s is a counting semaphore starting at 2. V1 and V2 are the final values of X under I-1 and I-2. What are the smallest possible V1 and V2?
- 15, 7
- 7, 7
- 12, 7
- 12, 8

### Method 1: Shortcut, I-1 is safe, I-2 lets two threads race
1. With a binary semaphore only one thread is in the critical section at a time, so every update counts: $V1 = 10 + 5 - 3 = 12$.
2. With the count at 2, two threads can be inside together, and X = X ± 1 is a read, a change and a write, so updates can be lost.
3. Worst case: one decr thread reads X = 10 and pauses. Meanwhile the five incr threads pass one by one through the other slot and push X to 15. The paused decr now writes 9, wiping out all five increments. The two remaining decr threads take X to 7.
4. Losing decrements would only raise X, so 7 is the minimum. **Answer (c).**

### Sources
- [Lesson: Synchronisation](/lessons/synchronisation)

## Q39 | mcq | Theory of computation · context-free grammars | b | m=2 neg=0.66 part=CS
Grammar G with start symbol S: $S \to aSb \mid X$, $X \to aX \mid Xb \mid a \mid b$. Which is correct?
- $L(G) = (a+b)^*$
- $L(G) = a^*(a+b)b^*$
- $L(G) = a^*b^*(a+b)$
- $L(G)$ is not regular

### Method 1: Shortcut, find what X makes, then wrap
1. $X$ adds $a$'s on the left and $b$'s on the right around a single $a$ or $b$: $L(X) = a^*(a+b)b^*$.
2. $S$ wraps $X$ in $a^n \dots b^n$, giving $a^n a^* (a+b) b^* b^n$, which is still $a^*(a+b)b^*$, because the extra $a$'s and $b$'s are already allowed. **Answer (b).**
3. (a) includes "ba", which G cannot make (every $a$ comes before every $b$ except possibly the middle letter). (c) includes "ba" too. (d) fails because the matching $a^n b^n$ is swallowed by the free $a^*$ and $b^*$.

### Sources
- [Lesson: Context-free grammars and PDA](/lessons/context-free-grammars-pda)

## Q40 | mcq | Theory of computation · pushdown automata | a | m=2 neg=0.66 part=CS hint="Transitions are written as input / pop / push."
A PDA over $\{a, b\}$ with stack symbols $\{\bot, A\}$, states $s$ (start), $p$, $q$, accepting by empty stack (the stack starts as $\bot$). Transitions: at $s$, loops $a/\bot/A\bot$ and $a/A/AA$; $s \to p$ on $b/A/\varepsilon$; at $p$, loop $b/A/\varepsilon$; $s \to q$ on $\varepsilon/A/\varepsilon$; $p \to q$ on $\varepsilon/A/\varepsilon$; at $q$, loops $\varepsilon/A/\varepsilon$ and $\varepsilon/\bot/\varepsilon$. Which language does it accept?
- $\{a^m b^n \mid 1 \le m \text{ and } n < m\}$
- $\{a^m b^n \mid 0 \le n \le m\}$
- $\{a^m b^n \mid 0 \le m,\ 0 \le n\}$
- $\{a^m \mid 0 \le m\} \cup \{b^n \mid 0 \le n\}$

### Method 1: Shortcut, follow the stack
1. Each $a$ pushes one $A$, so after $a^m$ the stack is $A^m\bot$. Each $b$ pops one $A$.
2. The only way to empty the stack is in $q$, and both entries into $q$ need an $A$ on top. So at least one $A$ must remain after the $b$'s: $n < m$, which also forces $m \ge 1$.
3. Then $q$ pops the rest, $\bot$ included, and the stack is empty. **Answer (a).**
4. (b) allows $n = m$ (for example "ab"), but then the top is $\bot$ and $q$ cannot be entered. (b), (c) and (d) also include the empty string, which is rejected because $s$ cannot move without reading an $a$ first.

### Sources
- [Lesson: Context-free grammars and PDA](/lessons/context-free-grammars-pda)

## Q41 | mcq | Computer organisation · assembly for array loops | b | m=2 neg=0.66 part=CS
C code: `int a[10], b[10], i;` (int is 32 bits) and `for (i = 0; i < 10; i++) a[i] = b[i] * 8;`. Memory is byte-addressable. The assembly starts with r1 = 0, r2 = 10, r3 = base of a, r4 = base of b, and runs: L01 `jeq r1, r2, end`; L02 `lw r5, 0(r4)`; L03 `shl r5, r5, U1`; L04 `sw r5, 0(r3)`; L05 `add r3, r3, U2`; L06 `add r4, r4, U3`; L07 `add r1, r1, 1`; L08 `jmp U4`; L09 `end`. What are (U1, U2, U3, U4)?
- (8, 4, 1, L02)
- (3, 4, 4, L01)
- (8, 1, 1, L02)
- (3, 1, 1, L01)

### Method 1: Shortcut, multiply by 8, step by 4 bytes, recheck the test
1. Multiplying by 8 is a left shift by 3, so U1 = 3.
2. Each int is 4 bytes, so both pointers move by 4: U2 = U3 = 4.
3. The loop must test `r1 == r2` again each time, so it jumps back to L01. **Answer (b).**
4. Shifting by 8 multiplies by 256; steps of 1 byte land inside an int; jumping to L02 skips the exit test, so the loop never ends.

### Sources
- [Lesson: Instructions and addressing modes](/lessons/instructions-and-addressing-modes)

## Q42 | mcq | Computer organisation · memory interfacing | c | m=2 neg=0.66 part=CS hint="The wiring is described in words."
A 4 KB byte-addressable memory uses four 1 KB blocks X1 to X4. Address lines IA4 and IA3 drive a 2-to-4 decoder (IA4 to input A1, IA3 to input A0), whose outputs Q0, Q1, Q2, Q3 drive the active-high chip selects of X1, X2, X3, X4. The other ten lines (IA11 to IA5 and IA2 to IA0) go to each block's address port. What are the input addresses (IA11 to IA0, in decimal) of location 0 of X1, X2, X3, X4?
- (0, 1, 2, 3)
- (0, 1024, 2048, 3072)
- (0, 8, 16, 24)
- (0, 0, 0, 0)

### Method 1: Shortcut, only bits 4 and 3 choose the block
1. Location 0 of a block means all ten address-port lines are 0; only IA4 and IA3 can be 1.
2. X1: IA4 IA3 = 00, address 0. X2: 01, so only bit 3 is set, address 8. X3: 10, address 16. X4: 11, address 24. **Answer (c).**
3. (b) is what you would get if the top two lines IA11 and IA10 drove the decoder, which is the usual design but not this one.

### Sources
- [Lesson: Cache memory](/lessons/cache-memory)
- [Lesson: Combinational circuits](/lessons/combinational-circuits)

## Q43 | mcq | Digital logic · counters | a | m=2 neg=0.66 part=CS hint="The circuit is described in words."
Three flip-flops share the clock CLKIN. Flip-flop 1 is a T flip-flop whose input is the complement of Q3. Flip-flop 2 is a D flip-flop whose input is Q1. Flip-flop 3 is a T flip-flop whose input is Q2. Initially (Q1, Q2, Q3) = (0, 1, 1). Which state can never occur?
- (0, 0, 1)
- (1, 0, 0)
- (1, 0, 1)
- (1, 1, 1)

### Method 1: Shortcut, step the state table
1. Next state: $Q_1^+ = Q_1 \oplus \overline{Q_3}$, $Q_2^+ = Q_1$, $Q_3^+ = Q_3 \oplus Q_2$.
2. From 011: 000, then 100, 010, 101, 111, 110, and back to 011.
3. The cycle has seven states; 001 is the one missing. **Answer (a).**

### Check it by computer
```python
s, seen = (0, 1, 1), set()
while s not in seen:
    seen.add(s)
    q1, q2, q3 = s
    s = (q1 ^ (1 - q3), q1, q3 ^ q2)
print(sorted(set((a, b, c) for a in (0, 1) for b in (0, 1) for c in (0, 1)) - seen))
```

### Sources
- [Lesson: Sequential circuits](/lessons/sequential-circuits)

## Q44 | mcq | Digital logic · multiplexers | c | m=2 neg=0.66 part=CS hint="The circuit is described in words."
M1 and M2 are 4-to-1 multiplexers with select lines S1 = A and S0 = C; M1 has data inputs X0 to X3 and M2 has X4 to X7, each tied to 0 or 1. Their outputs go to inputs 0 and 1 of a 2-to-1 multiplexer M3 whose select is B. Which $(X_0, \dots, X_7)$ makes the output equal $\bar A + \bar A\bar C + A\bar B C$?
- (1, 1, 0, 0, 1, 1, 1, 0)
- (1, 1, 0, 0, 1, 1, 0, 1)
- (1, 1, 0, 1, 1, 1, 0, 0)
- (0, 0, 1, 1, 0, 1, 1, 1)

### Method 1: Shortcut, split on B, then read off (A, C)
1. Simplify: $\bar A\bar C$ is already inside $\bar A$, so $F = \bar A + A\bar B C$.
2. B = 0 (M1 is chosen): $F = \bar A + AC$. Index $2A + C$: 00 gives 1, 01 gives 1, 10 gives 0, 11 gives 1. So $X_0..X_3 = 1, 1, 0, 1$.
3. B = 1 (M2 is chosen): $F = \bar A$. So $X_4..X_7 = 1, 1, 0, 0$. **Answer (c).**

### Check it by computer
```python
X = (1, 1, 0, 1, 1, 1, 0, 0)
ok = True
for A in (0, 1):
    for B in (0, 1):
        for C in (0, 1):
            out = X[4*B + 2*A + C]
            F = (1-A) | ((1-A) & (1-C)) | (A & (1-B) & C)
            ok &= out == F
print(ok)
```

### Sources
- [Lesson: Combinational circuits](/lessons/combinational-circuits)

## Q45 | mcq | Digital logic · IEEE 754 floating point | c | m=2 neg=0.66 part=CS
$P$ = 0xC1800000 and $Q$ = 0x3F5C2EF4 are IEEE 754 single-precision numbers. What is $P \times Q$ in the same format?
- 0x404C2EF4
- 0x405C2EF4
- 0xC15C2EF4
- 0xC14C2EF4

### Method 1: Shortcut, P is a power of two
1. 0xC1800000: sign 1, exponent bits 1000 0011 = 131, so $2^{131-127} = 16$, mantissa 0. So $P = -16$.
2. Multiplying by $-16 = -2^4$ flips the sign and adds 4 to the exponent; the mantissa bits stay the same.
3. $Q$'s exponent bits are 0111 1110 = 126; adding 4 gives 130 = 1000 0010. With sign 1 the top bits become 1 1000 0010 101 1100..., which is 0xC15C2EF4. **Answer (c).**
4. (a) and (b) have the wrong sign; (d) changes the mantissa, which a power-of-two factor never does.

### Check it by computer
```python
import struct
f = lambda h: struct.unpack('>f', bytes.fromhex(h))[0]
print(struct.pack('>f', f('C1800000') * f('3F5C2EF4')).hex().upper())
```

### Sources
- [Lesson: Number representation](/lessons/number-representation)

## Q46 | mcq | Data structures · priority queues | b | m=2 neg=0.66 part=CS
A priority queue A with $n$ elements is kept as a max-heap. Extract-Max(A) removes and returns the largest element, and Insert(A, key) adds an element; both restore the heap property. What are their worst-case times?
- Both $O(1)$
- Both $O(\log n)$
- Extract-Max $O(1)$ and Insert $O(n)$
- Extract-Max $O(1)$ and Insert $O(\log n)$

### Method 1: Shortcut, each repair walks one root-to-leaf path
1. Extract-Max takes the root in $O(1)$, but then moves the last element to the root and sifts it down, up to the height $\lfloor \log_2 n \rfloor$: $O(\log n)$.
2. Insert puts the key at the next leaf and sifts it up, again at most the height: $O(\log n)$. **Answer (b).**
3. The options with Extract-Max in $O(1)$ forget the sift-down; $O(n)$ for Insert would be a sorted array, not a heap.

### Sources
- [Lesson: Trees, BSTs and heaps](/lessons/trees-bst-heaps)

## Q47 | mcq | Programming in C · recursion on trees | c | m=2 neg=0.66 part=CS hint="The tree is described in words."
`foo(p)` returns 0 for a NULL pointer; otherwise it computes `retval = p->val + foo(p->left) + foo(p->right)`, prints `retval` followed by a space, and returns it. The binary tree has root 10; the root's left child is 5 (with children 3 and 8) and its right child is 11 (with only a right child, 13). What does `foo(root)` print?
- 3 8 5 13 11 10
- 3 5 8 10 11 13
- 3 8 16 13 24 50
- 3 16 8 50 24 13

### Method 1: Shortcut, postorder printing of subtree sums
1. A node prints after both its subtrees finish, so the order is postorder: 3, 8, 5, 13, 11, 10. What is printed is each node's subtree sum.
2. Sums: leaf 3 gives 3; leaf 8 gives 8; node 5 gives $5 + 3 + 8 = 16$; leaf 13 gives 13; node 11 gives $11 + 0 + 13 = 24$; root gives $10 + 16 + 24 = 50$. **Answer (c).**
3. (a) prints node values instead of sums; (b) is the sorted (inorder) order of values; (d) mixes the order up.

### Check it by computer
```python
tree = (10, (5, (3, None, None), (8, None, None)), (11, None, (13, None, None)))
out = []
def foo(t):
    if t is None: return 0
    v, l, r = t
    s = v + foo(l) + foo(r)
    out.append(s)
    return s
foo(tree); print(*out)
```

### Sources
- [Lesson: C programming and recursion](/lessons/c-programming-and-recursion)
- [Lesson: Trees, BSTs and heaps](/lessons/trees-bst-heaps)

## Q48 | mcq | Combinatorics · permutations | d | m=2 neg=0.66 part=CS
$U = \{1, \dots, n\}$ with $n > 1000$, and $k < n$ is a positive integer. $A, B \subseteq U$ with $|A| = |B| = k$ and $A \cap B = \emptyset$. A permutation of $U$ separates $A$ from $B$ if all of $A$ comes before all of $B$, or all of $B$ before all of $A$. How many permutations separate $A$ from $B$?
- $n!$
- $\binom{n}{2k}(n-2k)!$
- $\binom{n}{2k}(n-2k)!\,(k!)^2$
- $2\binom{n}{2k}(n-2k)!\,(k!)^2$

### Method 1: Shortcut, choose places, then fill them
1. Choose which $2k$ of the $n$ positions hold the members of $A \cup B$: $\binom{n}{2k}$ ways. Arrange the other $n - 2k$ elements in the rest: $(n-2k)!$.
2. Within the chosen positions, the first $k$ go to one set and the last $k$ to the other: 2 choices of which set comes first.
3. Order $A$'s members among their $k$ places and $B$'s among theirs: $(k!)^2$. Total $2\binom{n}{2k}(n-2k)!(k!)^2$. **Answer (d).**
4. (c) counts only "A before B"; the factor 2 for "B before A" is the step most people drop.

### Check it by computer
```python
import itertools
from math import comb, factorial
n, k, A, B = 7, 2, {0, 1}, {2, 3}
cnt = 0
for p in itertools.permutations(range(n)):
    pos = {v: i for i, v in enumerate(p)}
    a = [pos[x] for x in A]; b = [pos[x] for x in B]
    cnt += max(a) < min(b) or max(b) < min(a)
print(cnt, 2 * comb(n, 2*k) * factorial(n - 2*k) * factorial(k)**2)
```

### Sources
- [Lesson: Counting and recurrences](/lessons/counting-and-recurrences)

## Q49 | msq | Discrete mathematics · equivalence relations | b;c;d | m=2 neg=0 part=CS
$f: A \to B$ is onto, with $A, B$ nonempty. Define $a_1 \sim a_2$ when $f(a_1) = f(a_2)$. Let $E = \{[x] : x \in A\}$ be the set of equivalence classes and $F: E \to B$ be $F([x]) = f(x)$. Which statements are true?
- $F$ is not well-defined
- $F$ is onto
- $F$ is one-to-one
- $F$ is a bijection

### Method 1: Shortcut, the classes are exactly the fibres of f
1. Well-defined: if $[x] = [y]$ then $x \sim y$, so $f(x) = f(y)$. $F$ does not depend on the representative, so (a) is false.
2. Onto: every $b \in B$ equals $f(x)$ for some $x$ (since $f$ is onto), and then $F([x]) = b$.
3. One-to-one: $F([x]) = F([y])$ means $f(x) = f(y)$, which is $x \sim y$, so $[x] = [y]$.
4. Onto and one-to-one together make $F$ a bijection. **Answer (b), (c), (d).**

### Sources
- [Lesson: Sets, relations and lattices](/lessons/sets-relations-lattices)

## Q50 | msq | Computer networks · sequence number wrap-around | b;c;d | m=2 neg=0 part=CS
A reliable byte-stream protocol, myTCP, runs on a 100 Mbps network with a round-trip time of 150 ms and a maximum segment lifetime (MSL) of 2 minutes. Each byte gets a sequence number. Which lengths of the sequence-number field are valid?
- 30 bits
- 32 bits
- 34 bits
- 36 bits

### Method 1: Shortcut, no wrap-around within one MSL
1. A sequence number must not be reused while an old segment carrying it may still be alive, that is within one MSL.
2. Bytes sent in 120 s at 100 Mbps: $\dfrac{100 \times 10^6}{8} \times 120 = 1.5 \times 10^9$.
3. Need $2^b \ge 1.5 \times 10^9$. $2^{30} \approx 1.07 \times 10^9$ is too small; $2^{31} \approx 2.15 \times 10^9$ is enough, so at least 31 bits. **Answer (b), (c), (d).**
4. The RTT is a distractor here; it matters for the window size, not for wrap-around.

### Check it by computer
```python
import math
print(math.ceil(math.log2(100e6 / 8 * 120)))
```

### Sources
- [Lesson: Computer networks](/lessons/computer-networks)
- [RFC 9293: Transmission Control Protocol](https://www.rfc-editor.org/rfc/rfc9293)

## Q51 | msq | Group theory · symmetric difference | a;d | m=2 neg=0 part=CS
For a set $X$ with power set $2^X$, define $A \,\Delta\, B = (A - B) \cup (B - A)$ and $H = (2^X, \Delta)$. Which are correct?
- $H$ is a group
- Every element of $H$ has an inverse, but $H$ is not a group
- The inverse of every $A$ is its complement
- The inverse of every $A$ is $A$ itself

### Method 1: Shortcut, Δ is XOR on membership
1. Think of each subset as a bit vector; $\Delta$ is bitwise XOR. XOR is closed and associative.
2. Identity: $A \,\Delta\, \emptyset = A$, so $\emptyset$ is the identity.
3. $A \,\Delta\, A = \emptyset$, so each element is its own inverse. With closure, associativity, identity and inverses, $H$ is a group. **Answer (a), (d).**
4. (c): $A \,\Delta\, A^c = X$, not the identity $\emptyset$ (unless $X$ is empty). (b) contradicts the group proof.

### Sources
- [Lesson: Groups and Lagrange's theorem](/lessons/groups-lagrange)

## Q52 | msq | Computer networks · DNS and HTTP timing | c;d | m=2 neg=0 part=CS
You open www.gate-2023.in with an empty browser cache. DNS resolution uses a 3-tier hierarchy in iterative mode with nothing cached. The RTT to each DNS server equals the RTT to the web server. The HTML file is small and refers to 10 equally small objects on the same server. Which statements about the minimum time until everything is loaded are correct?
- 7 RTTs with non-persistent HTTP and 5 parallel TCP connections
- 5 RTTs with persistent HTTP with pipelining
- 9 RTTs with non-persistent HTTP and 5 parallel TCP connections
- 6 RTTs with persistent HTTP with pipelining

### Method 1: Shortcut, add DNS, base page and objects
1. Iterative DNS through three tiers (root, top-level domain, authoritative): 3 RTTs.
2. Base HTML: 1 RTT for the TCP handshake and 1 for the request: 2 RTTs.
3. Non-persistent, 5 parallel connections: the 10 objects go in 2 rounds, each round needing a new handshake and a request, so $2 \times 2 = 4$ RTTs. Total $3 + 2 + 4 = 9$.
4. Persistent with pipelining: the connection stays open and all 10 requests go out together: 1 RTT. Total $3 + 2 + 1 = 6$. **Answer (c), (d).**

### Sources
- [Lesson: Application layer](/lessons/application-layer)

## Q53 | msq | Probability · independence | c;d | m=2 neg=0 part=CS
Two fair coins are tossed. A: both are heads. B: the first is heads. C: the second is heads. Which are true?
- A and B are independent
- A and C are independent
- B and C are independent
- $P(B \mid C) = P(B)$

### Method 1: Shortcut, compare P(X ∩ Y) with P(X)P(Y)
1. $P(A) = 1/4$, $P(B) = P(C) = 1/2$.
2. $A \subset B$, so $P(A \cap B) = 1/4 \ne 1/8 = P(A)P(B)$: not independent. The same holds for A and C.
3. $P(B \cap C) = 1/4 = P(B)P(C)$, so B and C are independent, which is the same as saying $P(B \mid C) = P(B)$. **Answer (c), (d).**

### Sources
- [Lesson: Conditional probability and Bayes](/lessons/conditional-probability-bayes)

## Q54 | msq | Algorithms · counting loop iterations | a;d | m=2 neg=0 part=CS
Function 1: while $n > 1$, run `x = x + 1` $n$ times, then halve $n$. Function 2: run `x = x + 1` $100n$ times. Let $f_1(n)$ and $f_2(n)$ count how often `x = x + 1` runs. Which are true?
- $f_1(n) \in \Theta(f_2(n))$
- $f_1(n) \in o(f_2(n))$
- $f_1(n) \in \omega(f_2(n))$
- $f_1(n) \in O(n)$

### Method 1: Shortcut, a halving geometric series
1. $f_1(n) = n + n/2 + n/4 + \dots < 2n$, and at least $n$, so $f_1(n) = \Theta(n)$.
2. $f_2(n) = 100n = \Theta(n)$. The two differ only by a constant factor, so $f_1 \in \Theta(f_2)$ and $f_1 \in O(n)$. **Answer (a), (d).**
3. Little-o and little-omega need the ratio to go to 0 or infinity; here it settles near $2/100$.

### Check it by computer
```python
def f1(n):
    c = 0
    while n > 1:
        c += n; n //= 2
    return c
print([round(f1(2**i) / (100 * 2**i), 4) for i in (10, 15, 20)])
```

### Sources
- [Lesson: Searching and sorting](/lessons/searching-and-sorting)

## Q55 | msq | Graph theory · greedy colouring | a;b | m=2 neg=0 part=CS
$G$ is a simple finite undirected graph on $v_1, \dots, v_n$ with maximum degree $\Delta(G)$. Colours are $1, 2, 3, \dots$. Greedy colouring: for $i = 1$ to $n$, give $v_i$ the smallest colour not used by any already coloured neighbour. Which are true?
- It produces a proper vertex colouring of $G$
- It uses at most $\Delta(G) + 1$ colours
- It uses at most $\Delta(G)$ colours
- It uses exactly the chromatic number of colours

### Method 1: Shortcut, a vertex has at most Δ neighbours to avoid
1. Each vertex avoids every colour already on its neighbours, so no edge gets the same colour at both ends: proper.
2. A vertex has at most $\Delta$ neighbours, so among the colours $1, \dots, \Delta + 1$ at least one is free. Never more than $\Delta + 1$ colours. **Answer (a), (b).**
3. (c) fails for a triangle: $\Delta = 2$ but 3 colours are needed. (d) fails because the result depends on the order: on a path $v_1 - v_3 - v_4 - v_2$, colouring in the order $v_1, v_2, v_3, v_4$ gives $v_1 = 1$, $v_2 = 1$, $v_3 = 2$, $v_4 = 3$, while 2 colours suffice.

### Sources
- [Lesson: Graph theory](/lessons/graph-theory)

## Q56 | num | Graph theory · breadth-first search | 5040 | m=2 neg=0 part=CS
Let $U = \{1, 2, 3\}$. Graph $G$ has the 8 subsets of $U$ as vertices, and $A$, $B$ are joined by an edge exactly when $A \ne B$ and one is a proper subset of the other. $\mathcal{B}(A)$ is the set of all orders in which a BFS starting at $A$ can visit the vertices. Find $|\mathcal{B}(\emptyset)|$.

### Method 1: Shortcut, the empty set is next to everyone
1. $\emptyset$ is a proper subset of each of the other 7 subsets, so it is joined to all of them.
2. A BFS from $\emptyset$ visits $\emptyset$ first and then puts all 7 neighbours in the queue in whatever order it scans them; every vertex is then already discovered.
3. Any order of the 7 is possible, so there are $7! = 5040$ BFS orders. **Answer 5040.**
4. The trap is to draw only the Hasse diagram (edges between sets that differ by one element); the question joins every comparable pair.

### Check it by computer
```python
from math import factorial
from itertools import combinations
subsets = [frozenset(c) for r in range(4) for c in combinations({1, 2, 3}, r)]
nbrs = [s for s in subsets if s and frozenset() < s]
print(len(nbrs), factorial(len(nbrs)))
```

### Sources
- [Lesson: Graph traversals](/lessons/graph-traversals)

## Q57 | num | Operating systems · page faults with LRU | 4096 | m=2 neg=0 part=CS
`int D[128][128]` is stored row-major. Each page frame holds 512 elements of D, replacement is LRU, and the process has 30 frames. It runs `for (i = 0; i < 128; i++) for (j = 0; j < 128; j++) D[j][i] *= 10;`. How many page faults occur?

### Method 1: Shortcut, column walk over 32 pages with 30 frames
1. A row has 128 elements, so one page holds 4 rows, and D spans $128 / 4 = 32$ pages.
2. The inner loop walks down column $i$: rows 0 to 127, touching pages 0, 1, ..., 31 in turn (4 accesses each).
3. With only 30 frames and LRU, a cyclic sweep over 32 pages evicts each page just before it is needed again, so every new page in the sweep faults: 32 faults per column.
4. 128 columns × 32 = 4096. **Answer 4096.**

### Check it by computer
```python
from collections import OrderedDict
frames, faults = OrderedDict(), 0
for i in range(128):
    for j in range(128):
        p = (j * 128 + i) // 512
        if p in frames: frames.move_to_end(p)
        else:
            faults += 1
            if len(frames) == 30: frames.popitem(last=False)
            frames[p] = True
print(faults)
```

### Sources
- [Lesson: Processes and threads](/lessons/processes-and-threads)
- [Wikipedia: Page replacement algorithm](https://en.wikipedia.org/wiki/Page_replacement_algorithm)

## Q58 | num | Operating systems · multi-level paging | 5 | m=2 neg=0 part=CS
A system has 57-bit virtual addresses and $L$-level tree-structured page tables. Pages are 4 KB and every page-table entry is 8 bytes. Find $L$.

### Method 1: Shortcut, each level eats 9 bits
1. 4 KB pages give a 12-bit offset, leaving $57 - 12 = 45$ bits for the page number.
2. Each page-table page holds $4096 / 8 = 512 = 2^9$ entries, so each level resolves 9 bits.
3. $L = 45 / 9 = 5$. **Answer 5.** (This is the 5-level paging scheme of recent x86-64 processors.)

### Sources
- [Wikipedia: Intel 5-level paging](https://en.wikipedia.org/wiki/Intel_5-level_paging)

## Q59 | num | Data structures · stacks and queues | 8 | m=2 neg=0 part=CS
Elements $a_0, \dots, a_5$ are 1, 5, 7, 8, 9, 2. Stack S and queue Q start empty. I: push $a_0$ to $a_5$ onto S in order. II: enqueue $a_0$ to $a_5$ into Q in order. III: pop S. IV: dequeue Q. V: pop S. VI: dequeue Q. VII: dequeue Q and push that element onto S. VIII: repeat VII three times. IX: pop S. X: pop S. What is on top of S at the end?

### Method 1: Shortcut, track both lists
1. After I and II: S = [1, 5, 7, 8, 9, 2] (top at the right), Q = [1, 5, 7, 8, 9, 2] (front at the left).
2. III pops 2; IV removes 1; V pops 9; VI removes 5. Now S = [1, 5, 7, 8], Q = [7, 8, 9, 2].
3. VII moves 7; VIII moves 8, 9, 2. S = [1, 5, 7, 8, 7, 8, 9, 2], Q is empty.
4. IX pops 2, X pops 9. The top is 8. **Answer 8.**

### Check it by computer
```python
from collections import deque
a = [1, 5, 7, 8, 9, 2]
S, Q = list(a), deque(a)
S.pop(); Q.popleft(); S.pop(); Q.popleft()
for _ in range(4): S.append(Q.popleft())
S.pop(); S.pop()
print(S[-1])
```

### Sources
- [Lesson: Arrays, stacks, queues and lists](/lessons/arrays-stacks-queues-lists)

## Q60 | num | Compiler design · syntax-directed translation | 2.374..2.376 | m=2 neg=0 part=CS hint="Round off to three decimal places." note="IIT Kanpur's key accepts any value from 2.374 to 2.376."
A translation scheme with start symbol N and tokens #, 0, 1 (with 0.val = 0 and 1.val = 1):
N → I # F with N.val = I.val + F.val;
I → I₁ B with I.val = 2·I₁.val + B.val; I → B with I.val = B.val;
F → B F₁ with F.val = ½(B.val + F₁.val); F → B with F.val = ½·B.val;
B → 0 with B.val = 0; B → 1 with B.val = 1.
What value does it compute for the input `10#011`?

### Method 1: Shortcut, it reads a binary fraction
1. I builds the binary integer: "10" gives $2 \cdot 1 + 0 = 2$.
2. F builds a binary fraction from the right: "1" gives $0.5$; "11" gives $\tfrac12(1 + 0.5) = 0.75$; "011" gives $\tfrac12(0 + 0.75) = 0.375$. That is $0.011_2$.
3. N.val $= 2 + 0.375 = 2.375$. **Answer 2.375.**

### Check it by computer
```python
def F(s):
    return 0.5 * int(s[0]) if len(s) == 1 else 0.5 * (int(s[0]) + F(s[1:]))
print(int("10", 2) + F("011"))
```

### Sources
- [Lesson: Intermediate code generation](/lessons/intermediate-code-generation)

## Q61 | num | Databases · SQL selection | 2 | m=2 neg=0 part=CS
Table Student (primary key rollNum) has rows (1, Naman, M, 62), (2, Aliya, F, 70), (3, Aliya, F, 80), (4, James, M, 82), (5, Swati, F, 65), with columns rollNum, name, gender, marks. How many rows does `SELECT * FROM Student WHERE gender = 'F' AND marks > 65;` return?

### Method 1: Shortcut, filter row by row
1. Rows with gender F: rollNum 2 (70), 3 (80), 5 (65).
2. marks > 65 is strict, so Swati's 65 fails. Rows 2 and 3 remain. **Answer 2.**
3. The two Aliya rows are different tuples (different rollNum), and SELECT * without DISTINCT keeps both.

### Sources
- [Lesson: Relational algebra and SQL](/lessons/relational-algebra-and-sql)

## Q62 | num | Databases · primary indexing | 6 | m=2 neg=0 part=CS
An ordered file has 25,000 fixed-length records of 100 bytes each (the primary key is 15 bytes). Records do not span blocks. A primary index, also block-aligned and ordered, has one entry per data block: a block-anchor key and a block pointer. Blocks are 1024 bytes and a block pointer is 5 bytes. Binary search on an index of $b$ blocks takes $\lceil \log_2 b \rceil$ block accesses in the worst case. How many block accesses does it take, in the worst case, to identify the data block that may hold a given key?

### Method 1: Shortcut, data blocks, then index blocks, then log
1. Records per block: $\lfloor 1024 / 100 \rfloor = 10$, so the data file has $25000 / 10 = 2500$ blocks, and the index has 2500 entries.
2. An index entry is $15 + 5 = 20$ bytes, so a block holds $\lfloor 1024 / 20 \rfloor = 51$ entries, and the index needs $\lceil 2500 / 51 \rceil = 50$ blocks.
3. Binary search: $\lceil \log_2 50 \rceil = 6$ accesses. **Answer 6.**
4. The question asks only for identifying the block, so the final read of the data block itself (which would make 7) is not counted.

### Check it by computer
```python
import math
data_blocks = math.ceil(25000 / (1024 // 100))
index_blocks = math.ceil(data_blocks / (1024 // 20))
print(data_blocks, index_blocks, math.ceil(math.log2(index_blocks)))
```

### Sources
- [Lesson: Indexing and B+ trees](/lessons/indexing-b-plus-trees)

## Q63 | num | Theory of computation · minimal DFA | 4 | m=2 neg=0 part=CS
$L$ is the set of strings over $\{0, 1\}$ that do not contain three or more consecutive 1s. What is the minimum number of states of a DFA for $L$?

### Method 1: Shortcut, remember the current run of 1s
1. Track how many 1s end the input so far: 0, 1 or 2 (all accepting). A 0 sends you back to the "0" state; a 1 moves you up one.
2. A third 1 in a row sends you to a dead state that loops on both symbols. That is 4 states.
3. They are all distinguishable: from the states for 0, 1 and 2 trailing 1s, the suffixes "11", "1" and "" respectively separate them (for example "11" is fine after 0 trailing 1s but not after 1), and the dead state rejects everything. **Answer 4.**

### Check it by computer
```python
from itertools import product
def inL(w): return "111" not in w
states = ["", "1", "11", "111"]
tests = ["".join(p) for n in range(5) for p in product("01", repeat=n)]
sig = {s: tuple(inL(s + t) for t in tests) for s in states}
print(len(set(sig.values())))
```

### Sources
- [Lesson: Finite automata](/lessons/finite-automata)

## Q64 | num | Computer organisation · set-associative caches | 19 | m=2 neg=0 part=CS
An 8-way set-associative cache of 64 KB is used with 32-bit addresses, split into tag, index and block offset. How many tag bits are there?

### Method 1: Shortcut, one way's size fixes index + offset
1. Each of the 8 ways holds $64\text{ KB} / 8 = 8\text{ KB} = 2^{13}$ bytes.
2. Index and offset together address one way, so they take 13 bits, whatever the block size.
3. Tag $= 32 - 13 = 19$ bits. **Answer 19.**

### Sources
- [Lesson: Cache memory](/lessons/cache-memory)

## Q65 | num | Computer networks · longest prefix match | 3 | m=2 neg=0 part=CS
A router's table: 200.150.0.0 mask 255.255.0.0 → interface 1; 200.150.64.0 mask 255.255.224.0 → 2; 200.150.68.0 mask 255.255.255.0 → 3; 200.150.68.64 mask 255.255.255.224 → 4; default → 0. A packet for 200.150.68.118 arrives. Which interface does it leave on?

### Method 1: Shortcut, test from the longest mask down
1. /27 entry 200.150.68.64: it covers last octets 64 to 95. 118 is outside, so no match.
2. /24 entry 200.150.68.0: it covers 200.150.68.x, so it matches. This is the longest match. **Answer 3.**
3. The /19 (third octet 64 to 95) and /16 entries also match, but they are shorter prefixes and lose.

### Check it by computer
```python
import ipaddress
table = [("200.150.0.0/16", 1), ("200.150.64.0/19", 2), ("200.150.68.0/24", 3), ("200.150.68.64/27", 4)]
a = ipaddress.ip_address("200.150.68.118")
print(max((ipaddress.ip_network(n).prefixlen, i) for n, i in table if a in ipaddress.ip_network(n))[1])
```

### Sources
- [Lesson: IP subnetting](/lessons/ip-subnetting)
