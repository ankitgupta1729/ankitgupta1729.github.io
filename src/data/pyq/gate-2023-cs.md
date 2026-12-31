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
