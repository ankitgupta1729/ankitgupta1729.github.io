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
A graph on vertices 1 to 5 has edges 1–2, 2–3, 2–4, 3–5, 4–5, and a self-loop at vertex 3 and at vertex 4. $A$ is its adjacency matrix with eigenvalues $\lambda_1, \dots, \lambda_5$ (not necessarily distinct). Find $\lambda_1 + \lambda_2 + \lambda_3 + \lambda_4 + \lambda_5$.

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
