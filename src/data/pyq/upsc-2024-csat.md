---
id: upsc-2024-csat
exam: upsc
year: 2024
subject: General Studies Paper II (CSAT)
title: UPSC Civil Services (Preliminary) 2024, General Studies Paper II (CSAT)
paper: https://upsc.gov.in/examinations/Civil%20Services%20(Preliminary)%20Examination,%202024
source: official
status: verified
key: Every answer was checked against UPSC's final answer key for Series A of GS Paper II (80 questions, none dropped), published on 21 May 2025 after the 2024 examination cycle ended; all 80 answers agree with it.
marking: 80 multiple-choice questions with four options, 2.5 marks each; one-third of the marks (0.83) is deducted for each wrong answer and a blank costs nothing. The paper is qualifying: a candidate needs 33% (66 of 200 marks).
notes: Numbering follows Series A of the question booklet (exam held on 16 June 2024). Questions are restated in our own words; reading passages are summarised, keeping only the facts the questions need. UPSC's old file links stopped opening after its website redesign, so the wording was taken from ForumIAS's typed copy of the Series A paper (its numbering matches UPSC's Series A key throughout). The final key was read from a scan of UPSC's key PDF (CS(P)-2024, Paper II, Series A) hosted by InsightsIAS: https://www.insightsonindia.com/wp-content/uploads/2025/05/AnsKey-CivilServicesPExam-2024-GeneralStudies-II-210525-1.pdf. Where a coaching answer differs from UPSC's final key, the final key is kept and the difference is explained in the solution.
---

## Q1 | mcq | Comprehension · inference | b | m=2.5 neg=0.83
**Passage (Q1 and Q2), summarised.** Citing the FAO, the passage says about one-third of food grown for people is lost or wasted, at every stage from the farm to the household. This waste is linked to land degradation of about 45% (through deforestation, unsustainable farming and over-use of groundwater), about 3.5 billion tonnes of carbon dioxide a year from the energy spent on food that is wasted, and other harmful gases released as food rots. Tackling food loss and waste is called essential for food security and sustainability.

Which of these are logical inferences? 1. Today's methods of food distribution alone cause the loss and waste. 2. Food loss and waste hurt the productivity of land. 3. Cutting food loss and waste lowers the carbon footprint. 4. No post-harvest technologies exist to prevent or reduce the loss.
- 1, 2 and 3
- 2 and 3 only
- 1, 3 and 4
- 1, 2 and 4

### Method 1: Shortcut, strike out the extreme words
1. Statement 1 says "alone", but the passage places loss along the whole chain, from farm to home. Out.
2. Statement 4 claims no technology exists; the passage says nothing about technology at all. Out.
3. Statement 2 follows from the link to land degradation, and statement 3 from the carbon dioxide produced by wasted food. **Answer (b).**

### Sources
- [Lesson: Reading comprehension](/lessons/reading-comprehension)
- [FAO: Food loss and waste](https://www.fao.org/platform-food-loss-waste/en/)

## Q2 | mcq | Comprehension · assumptions | c | m=2.5 neg=0.83
Same passage as Q1 (food loss and waste). Which assumptions are valid? 1. The way food is distributed needs to be rethought and made effective to cut loss and waste. 2. Cutting food loss and waste is a social and moral duty of every citizen.
- 1 only
- 2 only
- Both 1 and 2
- Neither 1 nor 2

### Method 1: Shortcut, what must the author believe to call the fix "critical"?
1. Loss happens along the supply chain, and the author says tackling it is essential; that only makes sense if the chain (including distribution) can and should be improved. 1 is assumed.
2. Waste also happens in households, at the consumer's end, so the call to act reaches ordinary citizens too. UPSC's key accepts 2 as well.
3. Both. **Answer (c).**

### Sources
- [Lesson: Reading comprehension](/lessons/reading-comprehension)

## Q3 | mcq | Comprehension · inference | c | m=2.5 neg=0.83
**Passage (Q3 and Q4), summarised.** As inflation rises, even governments that used to be careful with budgets spend freely to help households. Higher interest rates set by central banks are meant to force some fiscal restraint, since a government that pays more to borrow must cut spending or raise taxes to keep its debt stable. Without that fiscal support, monetary policy loses its grip: higher rates can even raise inflation, because governments simply borrow more to pay the higher interest. The danger grows as public debt grows, since interest then weighs more on the deficit.

Which are logical inferences? 1. Central banks cannot bring inflation down without support from the budget. 2. What monetary policy achieves depends on the government's fiscal policy.
- 1 only
- 2 only
- Both 1 and 2
- Neither 1 nor 2

### Method 1: Shortcut, restate the passage's key sentence
1. "Without the fiscal backup, monetary policy loses traction" is statement 1 in other words.
2. The whole passage shows interest rates working or backfiring depending on what the government does with its budget, which is statement 2.
3. Both follow. **Answer (c).**

### Sources
- [Lesson: Indian economy](/lessons/indian-economy)
- [Lesson: Reading comprehension](/lessons/reading-comprehension)

## Q4 | mcq | Comprehension · assumptions | d | m=2.5 neg=0.83
Same passage as Q3 (monetary and fiscal policy). Which assumptions are valid? 1. Government fiscal policy is solely responsible for higher prices. 2. Higher prices do not affect long-term government bonds.
- 1 only
- 2 only
- Both 1 and 2
- Neither 1 nor 2

### Method 1: Shortcut, both are too strong or off-topic
1. "Solely" is too strong: the passage describes monetary and fiscal policy acting together.
2. The passage says nothing to suggest prices leave government bonds untouched; if anything, rising rates and debt costs point the other way.
3. Neither is assumed. **Answer (d).**

### Sources
- [Lesson: Reading comprehension](/lessons/reading-comprehension)

## Q5 | mcq | Reasoning · cubes | b | m=2.5 neg=0.83
What is the least number of straight cuts needed to cut a cube into 64 identical pieces (without moving pieces between cuts)?
- 8
- 9
- 12
- 16

### Method 1: Shortcut, 64 = 4 × 4 × 4
1. 64 identical cubes means 4 slices along each of the three directions.
2. Four slices in one direction need 3 cuts, so the total is $3 + 3 + 3 = 9$. **Answer (b).**
3. 8 cuts cannot do it: with $a + b + c = 8$ cuts in the three directions you get $(a+1)(b+1)(c+1)$ pieces, at most $4 \cdot 4 \cdot 3 = 48$ when the cuts are as even as possible.

### Check it by computer
```python
best = min(a + b + c for a in range(20) for b in range(20) for c in range(20) if (a + 1) * (b + 1) * (c + 1) == 64 and a == b == c)
most8 = max((a + 1) * (b + 1) * (c + 1) for a in range(9) for b in range(9) for c in range(9) if a + b + c == 8)
print(best, most8)  # 9 48
```

### Sources
- [Lesson: Spatial reasoning](/lessons/spatial-reasoning)

## Q6 | mcq | Quantitative aptitude · operations | d | m=2.5 neg=0.83
In $5 * 4 * 3 * 2 * 1$, each $*$ is replaced by one of $+$, $-$, $\times$, and each sign may be used at most twice. What is the smallest non-negative value the expression can take (usual order of operations)?
- 3
- 2
- 1
- 0

### Method 1: Shortcut, aim for zero directly
1. Try $5 - 4 - 3 + 2 \times 1 = 5 - 7 + 2 = 0$. It uses $-$ twice, $+$ once and $\times$ once, which is allowed.
2. Nothing non-negative is smaller than 0. **Answer (d).**

### Check it by computer
```python
from itertools import product
vals = set()
for ops in product('+-*', repeat=4):
    if all(ops.count(o) <= 2 for o in '+-*'):
        v = eval('5' + ops[0] + '4' + ops[1] + '3' + ops[2] + '2' + ops[3] + '1')
        if v >= 0:
            vals.add(v)
print(min(vals))  # 0
```

### Sources
- [Lesson: Number systems](/lessons/number-systems)

## Q7 | mcq | Quantitative aptitude · time and work | c | m=2.5 neg=0.83
A group of men can finish a job in $6k$ days ($k$ a natural number). By what percentage must the number of men be increased so that the job is finished in $5k$ days?
- 10%
- (50/3)%
- 20%
- 25%

### Method 1: Shortcut, men and days are inversely proportional
1. Men × days is fixed, so the number of men must be multiplied by $6k / 5k = 6/5$.
2. That is an increase of $1/5 = 20\%$. **Answer (c).**
3. Trap: $(50/3)\% = 16.67\%$ is the fall in days ($1/6$), not the rise in men.

### Sources
- [Lesson: Time and work](/lessons/time-and-work)

## Q8 | mcq | Quantitative aptitude · time and work | c | m=2.5 neg=0.83
X, Y and Z alone can finish a job in 6, 8 and 8 hours. Only one person works in any hour, and nobody may work two hours in a row. All three take part. What is the least time to finish the job?
- 6 hours 15 minutes
- 6 hours 30 minutes
- 6 hours 45 minutes
- 7 hours

### Method 1: Shortcut, give X every other hour
1. Take the job as 24 units: X does 4 an hour, Y and Z do 3 each.
2. X is fastest but can work at most every other hour, so use X in hours 1, 3, 5, 7 and Y and Z in turn in hours 2, 4, 6.
3. After 6 hours: $3 \times 4 + 3 \times 3 = 21$ units. X does the last 3 units in $3/4$ hour.
4. Total 6 hours 45 minutes. It cannot be faster: in any 6 hours X works at most 3 of them, so at most 21 units are done. **Answer (c).**

### Check it by computer
```python
from fractions import Fraction as F
done, t, rates = F(0), 0, [4, 3, 4, 3, 4, 3, 4]
for r in rates:
    if done + r >= 24:
        print(t + F(24 - done, r)); break
    done += r; t += 1   # 27/4 hours
```

### Sources
- [Lesson: Time and work](/lessons/time-and-work)

## Q9 | mcq | Quantitative aptitude · trailing zeros | d | m=2.5 neg=0.83
How many zeros are there at the end of the product $1^2 \times 2^4 \times 3^6 \times 4^8 \times \cdots \times 25^{50}$ (the $n$th factor is $n^{2n}$)?
- 50
- 55
- 100
- 200

### Method 1: Shortcut, count the fives
1. Trailing zeros come from pairs $2 \times 5$, and there are far more 2s than 5s, so count the 5s.
2. Factors with a 5: $5^{10}, 10^{20}, 15^{30}, 20^{40}$ give $10 + 20 + 30 + 40 = 100$ fives.
3. $25^{50} = 5^{100}$ gives 100 more. Total 200. **Answer (d).**
4. Trap: forgetting that 25 holds two fives gives 150 (not an option) or 100 if you skip 25 entirely.

### Check it by computer
```python
from math import prod
s = str(prod(n ** (2 * n) for n in range(1, 26)))
print(len(s) - len(s.rstrip('0')))  # 200
```

### Sources
- [Lesson: Number systems](/lessons/number-systems)

## Q10 | mcq | Quantitative aptitude · sequences | b | m=2.5 neg=0.83
A person saves Rs 1 on 1 January 2023 and, on each later day, Rs 2 more than the day before. At the end of which date is the total saved first both a perfect square and a perfect cube?
- 7 January 2023
- 8 January 2023
- 9 January 2023
- Not possible

### Method 1: Shortcut, sums of odd numbers are squares
1. Daily savings are 1, 3, 5, 7, … so after $n$ days the total is $n^2$, always a square.
2. $n^2$ is also a cube when it is a sixth power; the first above 1 is $64 = 8^2 = 4^3$, reached after 8 days.
3. (Day 1's total of 1 is trivially both, but the options look for the first real case.) **Answer (b).**

### Check it by computer
```python
for n in range(2, 30):
    t = n * n
    if round(t ** (1 / 3)) ** 3 == t:
        print(n, t); break   # 8 64
```

### Sources
- [Lesson: Sequences and series](/lessons/sequences-and-series)

## Q11 | mcq | Comprehension · inference | a | m=2.5 neg=0.83
**Passage (Q11 and Q12), summarised.** Cities like New York, London and Paris are called iconic because strongly systems-based plans were applied to them. Systems theory turns social, spatial and cultural goals into mathematical models, using computing, statistics, optimisation and algorithms. Early Western planning schools produced brilliant planners because these subjects had been absorbed into the social sciences, geography and architecture. The passage ends by noting that planning and planning education in India differ from the West.

Which is the most logical inference?
- Urban planning courses should have a diverse, interdisciplinary curriculum.
- In India, city administration is run by a bureaucracy with no formal training in urban planning and management.
- In India, managing urban areas is a local matter with a chronic shortage of funds.
- High population density and widespread poverty make planned development of our cities very difficult.

### Method 1: Shortcut, follow the passage's own reasoning
1. The West's planners were good because many subjects (maths, computing, social science, geography, architecture) were combined in their training. The lesson drawn is an interdisciplinary curriculum, option (a).
2. Bureaucracy, funds, density and poverty are never mentioned, so (b), (c) and (d) bring in outside ideas. **Answer (a).**

### Sources
- [Lesson: Reading comprehension](/lessons/reading-comprehension)

## Q12 | mcq | Comprehension · assumptions | a | m=2.5 neg=0.83 note="UPSC's final key gives (a); some coaching keys gave (d)."
Same passage as Q11 (systems approach in urban planning). Which assumptions are valid? 1. India needs a new generation of urban professionals with knowledge suited to modern urban practice. 2. Indian universities today have neither the capacity nor the potential to train people in the systems approach.
- 1 only
- 2 only
- Both 1 and 2
- Neither 1 nor 2

### Method 1: Shortcut, mild statements survive, absolute ones fall
1. The author praises the systems-trained planners of the West and then points out that Indian planning education is different. The unstated premise is that India would benefit from planners trained in that modern way, which is statement 1.
2. Statement 2 says Indian universities have "no capacity or potential". The passage only says the education differs; it never says it cannot change. Too extreme.
3. UPSC's final key accepts 1 only. **Answer (a).**
4. Some coaching keys chose (d), arguing that the passage states no need for India at all. UPSC's final key keeps (a), and the answer here follows it.

### Sources
- [Lesson: Reading comprehension](/lessons/reading-comprehension)

## Q13 | mcq | Comprehension · main idea | b | m=2.5 neg=0.83
**Passage (Q13 and Q14), summarised.** Online, not every voice counts equally: unnamed private players with deep pockets can pay to amplify their messages and so buy a louder voice. When political debate online turns into a race to drown out rivals, the quality of politics falls. Social media platforms push whatever draws the most engagement, even when it is inflammatory, so commercial incentives, not civic value, decide what is seen.

Which statement best captures the central idea?
- Social media, as a marketplace of views, gives instant access to information.
- Social media are profit-driven products of companies, not ideal or moral institutions.
- Social media were created to strengthen democracies.
- Social media are indispensable for a well-informed social life.

### Method 1: Shortcut, what drives the platforms in the passage?
1. The passage keeps returning to money: paid reach and engagement-driven promotion. That is option (b).
2. (a) and (d) praise social media, the opposite of the passage's tone. (c) is about why they were created, which the passage never discusses. **Answer (b).**

### Sources
- [Lesson: Reading comprehension](/lessons/reading-comprehension)

## Q14 | mcq | Comprehension · assumptions | c | m=2.5 neg=0.83
Same passage as Q13 (money and engagement on social media). Which assumptions are valid? 1. The internet is not inclusive enough. 2. The internet can harm the quality of politics.
- 1 only
- 2 only
- Both 1 and 2
- Neither 1 nor 2

### Method 1: Shortcut, match each to a line of the passage
1. "Not every voice counts equally" because money buys reach: the internet does not give everyone an equal place, so it is not inclusive enough. 1 is assumed.
2. The passage says online one-upmanship lowers the quality of politics. 2 is assumed.
3. Both. **Answer (c).**

### Sources
- [Lesson: Reading comprehension](/lessons/reading-comprehension)

## Q15 | mcq | Quantitative aptitude · divisibility | b | m=2.5 neg=0.83
The number $222^{333} + 333^{222}$ is divisible by which of 2, 3 and 37?
- 2 and 3, but not 37
- 3 and 37, but not 2
- 2 and 37, but not 3
- 2, 3 and 37

### Method 1: Shortcut, factor the bases
1. $222 = 2 \times 3 \times 37$ and $333 = 3^2 \times 37$. Both bases contain 3 and 37, so both terms, and hence the sum, are divisible by 3 and by 37.
2. Parity: $222^{333}$ is even and $333^{222}$ is odd, so the sum is odd and not divisible by 2. **Answer (b).**

### Check it by computer
```python
n = 222**333 + 333**222
print(n % 2, n % 3, n % 37)  # 1 0 0
```

### Sources
- [Lesson: Number theory and congruences](/lessons/number-theory-congruences)

## Q16 | mcq | Quantitative aptitude · mixtures | a | m=2.5 neg=0.83
Honey is mixed with water (which costs nothing), and the mixture is sold at the cost price of honey for a 20% gain. How much water must be added, as a percentage of the honey?
- 20%
- 10%
- 5%
- 4%

### Method 1: Shortcut, the water is the profit
1. Let 100 ml of honey cost Rs 100. Selling each ml of mixture at Re 1, the cost stays Rs 100 whatever water is added.
2. A 20% gain needs revenue Rs 120, so 120 ml of mixture: 20 ml of water for 100 ml of honey, that is 20% of the honey. **Answer (a).**
3. As a share of the mixture this would be $20/120 \approx 16.7\%$, which is not an option; the question measures water against honey.

### Sources
- [Lesson: Ratios, mixtures and averages](/lessons/ratios-mixtures-averages)

## Q17 | mcq | Quantitative aptitude · unit digits | d | m=2.5 neg=0.83
In $30^{30}$, what is the last non-zero digit (the digit just before the trailing zeros)?
- 1
- 3
- 7
- 9

### Method 1: Shortcut, split off the tens
1. $30^{30} = 3^{30} \times 10^{30}$, so the digit before the zeros is the last digit of $3^{30}$.
2. Last digits of powers of 3 repeat 3, 9, 7, 1 with period 4. $30 = 4 \times 7 + 2$, so the digit is the second, 9. **Answer (d).**

### Check it by computer
```python
print(str(30**30).rstrip('0')[-1])  # 9
```

### Sources
- [Lesson: Number theory and congruences](/lessons/number-theory-congruences)

## Q18 | mcq | Quantitative aptitude · remainders | c | m=2.5 neg=0.83
How many natural numbers divide both 421 and 427 leaving the same remainder 1 in each case?
- 1
- 2
- 3
- 4

### Method 1: Shortcut, subtract the remainder
1. Remainder 1 means the divisor $d$ divides $420$ and $426$, so $d$ divides $\gcd(420, 426) = 6$.
2. Divisors of 6 are 1, 2, 3, 6. Dividing by 1 leaves remainder 0, not 1, so only 2, 3 and 6 work: three numbers. **Answer (c).**
3. Trap: counting all four divisors of 6 gives (d).

### Check it by computer
```python
print([d for d in range(2, 428) if 421 % d == 1 and 427 % d == 1])  # [2, 3, 6]
```

### Sources
- [Lesson: Number theory and congruences](/lessons/number-theory-congruences)

## Q19 | mcq | Quantitative aptitude · HCF | b | m=2.5 neg=0.83
Can X holds 399 litres of petrol and can Y holds 532 litres of diesel. Each is to be emptied completely into bottles of one common size (a whole number of litres), filling every bottle, with petrol and diesel never mixed. How many bottle sizes are possible?
- 3
- 4
- 5
- 6

### Method 1: Shortcut, count the common factors
1. The size must divide both 399 and 532, so it divides $\gcd(399, 532) = 133 = 7 \times 19$.
2. The divisors of 133 are 1, 7, 19 and 133: four sizes. **Answer (b).**

### Check it by computer
```python
from math import gcd
g = gcd(399, 532)
print(g, [d for d in range(1, g + 1) if g % d == 0])  # 133 [1, 7, 19, 133]
```

### Sources
- [Lesson: Number systems](/lessons/number-systems)

## Q20 | mcq | Quantitative aptitude · primes | c | m=2.5 neg=0.83
$x, y, z$ are three different primes, each less than 10, and $S = x + y + z$. Which are correct? 1. $S$ can end in 0. 2. $S$ can end in 9. 3. $S$ can end in 5.
- 1 and 2 only
- 2 and 3 only
- 1 and 3 only
- 1, 2 and 3

### Method 1: Shortcut, only four primes to choose from
1. The primes below 10 are 2, 3, 5, 7. Any three different ones: $2+3+5 = 10$, $2+3+7 = 12$, $2+5+7 = 14$, $3+5+7 = 15$.
2. Last digits are 0, 2, 4, 5. So 1 and 3 are possible, 2 is not. **Answer (c).**

### Check it by computer
```python
from itertools import combinations
print(sorted(sum(c) for c in combinations([2, 3, 5, 7], 3)))  # [10, 12, 14, 15]
```

### Sources
- [Lesson: Number systems](/lessons/number-systems)

## Q21 | mcq | Comprehension · assumptions | d | m=2.5 neg=0.83
**Passage (Q21 and Q22), summarised.** By class 8, about a quarter of Indian pupils cannot read simple text fluently and more than half cannot do simple division. About 25 million children a year finish elementary school. Many are first-generation learners whose families expect them to go on to high school and college rather than back to farming, yet their skills are far below what class 8 expects, and they cannot join the organised workforce until 18. The passage highlights a gap between what these young people can do and what they and their families hope for.

Which assumptions are valid? 1. Parents play a bigger part than governments in effective schooling. 2. A uniform, up-to-date national curriculum could solve the problems described.
- 1 only
- 2 only
- Both 1 and 2
- Neither 1 nor 2

### Method 1: Shortcut, neither is in the passage
1. The passage never compares the roles of parents and governments. 1 is not assumed.
2. It describes a learning gap but proposes no remedy, least of all a uniform curriculum. 2 is not assumed. **Answer (d).**

### Sources
- [Lesson: Reading comprehension](/lessons/reading-comprehension)

## Q22 | mcq | Comprehension · main idea | c | m=2.5 neg=0.83
Same passage as Q21 (learning gap in Indian schools). Which statement best captures its central idea?
- Ending poverty completely will cure children's under-performance at school.
- Money incentives for parents and teachers will raise academic performance.
- Public policy should bring young people's skills and achievements in line with their hopes.
- India cannot reap its demographic dividend unless some school leavers go back to farming.

### Method 1: Shortcut, name the gap the passage describes
1. The passage sets weak skills against high hopes of further study and better jobs. The central idea is closing that gap, option (c).
2. Poverty and money incentives are never mentioned, so (a) and (b) are outside ideas. (d) reverses the passage, which notes families want children to leave farming. **Answer (c).**

### Sources
- [Lesson: Reading comprehension](/lessons/reading-comprehension)

## Q23 | mcq | Comprehension · author's view | d | m=2.5 neg=0.83
**Passage, summarised.** The idea that science has a social responsibility is new. Early scientists like Newton and Galileo saw science as describing the world as it is, with only one duty: to tell the truth. Science as a social enterprise arrived with the industrial revolution. A romantic belief in a golden age before industry misleads us into thinking older science had a social conscience too.

Which statement best reflects the author's view of science?
- Science must value the commitment of scientists.
- Science is a product of civilised society and should be used to spread scientific awareness.
- The industrial revolution was made possible by advances in science.
- Science must pursue the truth but must also take responsibility for social welfare.

### Method 1: Shortcut, combine the two duties the passage names
1. The passage gives science two duties in history: telling the truth (from the start) and social responsibility (since industry). Option (d) holds both.
2. (a) and (b) are about scientists' commitment and awareness campaigns, neither discussed. (c) reverses the passage's causal link, which is that industry made science social. **Answer (d).**

### Sources
- [Lesson: Reading comprehension](/lessons/reading-comprehension)

## Q24 | mcq | Reasoning · letter series | c | m=2.5 neg=0.83
Fill the four blanks in the letter series A _ B C D _ B B C D A B C _ D A B C _ D, in order.
- B, A, D, C
- B, A, C, D
- A, A, C, D
- A, A, D, C

### Method 1: Shortcut, split into blocks of five
1. The series has 20 places; read it in blocks of five: A?BCD, ?BBCD, ABC?D, ABC?D.
2. Each block is ABCD with one letter doubled, moving along: AABCD, ABBCD, ABCCD, ABCDD.
3. So the blanks are A, A, C, D. **Answer (c).**

### Sources
- [Lesson: Arrangements and puzzles](/lessons/arrangements-and-puzzles)

## Q25 | mcq | Quantitative aptitude · partnership | a | m=2.5 neg=0.83
P invests Rs 14,000 more than Q. P's money stays in for 8 months and Q's for 10 months. Of a total profit of Rs 2,000, P gets Rs 400 more than Q. How much did P invest?
- Rs 30,000
- Rs 26,000
- Rs 24,000
- Rs 20,000

### Method 1: Shortcut, shares from sum and difference
1. P's share is $(2000 + 400)/2 = 1200$ and Q's is 800, a ratio of $3 : 2$.
2. Profit is shared in the ratio of capital × time: $8P : 10Q = 3 : 2$, so $16P = 30Q$, $Q = 8P/15$.
3. $P - 8P/15 = 14000$ gives $7P/15 = 14000$, $P = 30000$. **Answer (a).**

### Method 2: Test the options
1. With $P = 30000$, $Q = 16000$: $8 \times 30000 : 10 \times 16000 = 240000 : 160000 = 3 : 2$, matching Rs 1200 and Rs 800.

### Sources
- [Lesson: Ratios, mixtures and averages](/lessons/ratios-mixtures-averages)

## Q26 | mcq | Quantitative aptitude · percentages | b | m=2.5 neg=0.83
P's salary is 20% less than Q's, and Q's is 20% less than R's. By what percentage is R's salary more than P's?
- 48.75%
- 56.25%
- 60.50%
- 62.25%

### Method 1: Shortcut, multiply the factors
1. Take $R = 100$. Then $Q = 80$ and $P = 64$.
2. R exceeds P by $36/64 = 56.25\%$. **Answer (b).**
3. Trap: 36% is R's excess as a share of R, not of P.

### Check it by computer
```python
R = 100; Q = 0.8 * R; P = 0.8 * Q
print((R - P) / P * 100)  # 56.25
```

### Sources
- [Lesson: Ratios, mixtures and averages](/lessons/ratios-mixtures-averages)

## Q27 | mcq | Quantitative aptitude · percentages | d | m=2.5 neg=0.83
By mistake, a number is divided by 4 when it should have been multiplied by 4. By what percentage does the result change because of the mistake?
- 25%
- 50%
- 72.75%
- 93.75%

### Method 1: Shortcut, compare $x/4$ with $4x$
1. The correct result is $4x$; the wrong one is $x/4 = 4x/16$.
2. The result falls by $4x - 4x/16 = (15/16) \times 4x$, that is $15/16 = 93.75\%$ (a decrease). **Answer (d).**

### Check it by computer
```python
x = 64
print((4 * x - x / 4) / (4 * x) * 100)  # 93.75
```

### Sources
- [Lesson: Ratios, mixtures and averages](/lessons/ratios-mixtures-averages)

## Q28 | mcq | Reasoning · sets | b | m=2.5 neg=0.83
In an examination, 80% of students passed in English, 70% passed in Hindi, and 15% failed in both. What percentage failed in exactly one subject?
- 15%
- 20%
- 25%
- 35%

### Method 1: Shortcut, failures overlap
1. Failed English: 20%. Failed Hindi: 30%. Failed both: 15%.
2. Failed exactly one $= 20 + 30 - 2 \times 15 = 20\%$. **Answer (b).**

### Method 2: Count passes
1. Passed at least one: $100 - 15 = 85\%$. Passed both: $80 + 70 - 85 = 65\%$.
2. Passed exactly one (that is, failed exactly one): $85 - 65 = 20\%$.

### Sources
- [Lesson: Venn diagrams](/lessons/venn-diagrams)

## Q29 | mcq | Quantitative aptitude · ages | a | m=2.5 neg=0.83
A father tells his son: "$n$ years ago I was as old as you are now, and my present age is four times what your age was $n$ years ago." Their present ages add up to 130. What is the difference of their ages?
- 30 years
- 32 years
- 34 years
- 36 years

### Method 1: Shortcut, the gap is $n$
1. Let the father be $F$ and the son $S$. The first statement says $F - n = S$, so $n = F - S$, the age gap.
2. Then $S - n = 2S - F$, and $F = 4(2S - F)$ gives $5F = 8S$.
3. With $F + S = 130$: $S = 50$, $F = 80$, gap 30 years. **Answer (a).**

### Check it by computer
```python
print([(F, 130 - F, 2 * F - 130) for F in range(66, 130) if F == 4 * ((130 - F) - (F - (130 - F)))])  # [(80, 50, 30)]
```

### Sources
- [Lesson: Equations, inequalities and functions](/lessons/equations-inequalities-functions)

## Q30 | mcq | Quantitative aptitude · units | d | m=2.5 neg=0.83
Which are correct? 1. 1000 litres make 1 cubic metre. 2. 1 metric tonne is 1000 kg. 3. 1 hectare is 10,000 square metres.
- 1 and 2 only
- 2 and 3 only
- 1 and 3 only
- 1, 2 and 3

### Method 1: Shortcut, recall the SI definitions
1. A litre is a cubic decimetre, and $1\,\text{m}^3 = 10^3\,\text{dm}^3 = 1000$ litres. Correct.
2. A tonne is 1000 kg by definition. Correct.
3. A hectare is a square 100 m on each side: $100 \times 100 = 10{,}000\,\text{m}^2$. Correct. **Answer (d).**

### Sources
- [Lesson: Geometry and mensuration](/lessons/geometry-and-mensuration)
- [BIPM: Non-SI units accepted for use with the SI](https://www.bipm.org/en/measurement-units/si-units)

## Q31 | mcq | Comprehension · inference | d | m=2.5 neg=0.83
**Passage (Q31 and Q32), summarised.** The author recalls a nineteenth-century remark that the history of science is the history of mankind. People tend to treat science as something outside humanity, crediting it with benefits and blaming it for wars, yet the two cannot be separated. The first decades of our age, despite great chances for progress, were marked by conflict between nations. The author asks whether this is an inevitable result of science or whether the fault lies elsewhere, implying that science is what people make of it.

Which of these does the author convey firmly? 1. Without science, mankind could not have survived until today. 2. Science alone will finally decide the destiny of mankind.
- 1 only
- 2 only
- Both 1 and 2
- Neither 1 nor 2

### Method 1: Shortcut, the author asks, but does not assert
1. The passage never claims mankind would have died out without science. 1 is not conveyed.
2. Far from saying science decides our fate, the author suggests the fault may lie with people, not science. 2 is not conveyed. **Answer (d).**

### Sources
- [Lesson: Reading comprehension](/lessons/reading-comprehension)

## Q32 | mcq | Comprehension · assumptions | b | m=2.5 neg=0.83
Same passage as Q31 (science and mankind). Which assumptions are correct? 1. The horrors of modern life are an unavoidable result of scientific progress. 2. A truth people tend to overlook is that science is what man has made of it.
- 1 only
- 2 only
- Both 1 and 2
- Neither 1 nor 2

### Method 1: Shortcut, the author's question hints at the answer
1. The author doubts that conflict is an inevitable result of science, so 1 is the view being questioned, not assumed.
2. Saying that science and mankind cannot be separated, and that the fault may lie elsewhere, rests on the idea that science is what people make of it. 2 is assumed. **Answer (b).**

### Sources
- [Lesson: Reading comprehension](/lessons/reading-comprehension)

## Q33 | mcq | Comprehension · detail | c | m=2.5 neg=0.83
**Passage (Q33 and Q34), summarised.** A trader learns the true worth of his goods only after long experience of selling where his language is not spoken; in the same way, a traveller learns which of his values are only local and which are universal. Justice, love, honour and courtesy hold everywhere, but each society shapes and practises them differently, so they can be hard to recognise abroad. Learning these shared basic values is one of travel's great rewards, above all for those who want to live at ease with other people.

According to the passage, meeting people while travelling teaches us to tell apart
- imagination and understanding
- communities and nationalities
- local values and universal values
- friends and foes

### Method 1: Shortcut, find the pair the passage itself names
1. The passage says travel shows which values are local and which are universal. **Answer (c).**
2. The other pairs are never contrasted in the passage.

### Sources
- [Lesson: Reading comprehension](/lessons/reading-comprehension)

## Q34 | mcq | Comprehension · assumptions | a | m=2.5 neg=0.83
Same passage as Q33 (travel and values). Which assumptions are valid? 1. Travel leads to an understanding of people. 2. Travel helps those who want to learn basic shared values. 3. Someone with long experience of travel can settle differences between people.
- 1 and 2 only
- 2 and 3 only
- 1 and 3 only
- 1, 2 and 3

### Method 1: Shortcut, drop the claim the passage never makes
1. Learning how others practise justice, love and courtesy is learning to understand people: 1 holds.
2. The passage calls learning the common values a great gain of travel: 2 holds.
3. Nothing says a traveller can resolve disputes between others; living at ease with people is not the same as settling their quarrels. 3 fails. **Answer (a).**

### Sources
- [Lesson: Reading comprehension](/lessons/reading-comprehension)

## Q35 | mcq | Quantitative aptitude · digits | d | m=2.5 neg=0.83 note="X = 90 is excluded because swapping its digits gives 09, which is not a two-digit number."
$X$ is a two-digit number and $Y$ is the two-digit number formed by swapping its digits. If $X + Y$ is the largest two-digit number, how many values can $X$ take?
- 2
- 4
- 6
- 8

### Method 1: Shortcut, $X + Y = 11 \times$ (digit sum)
1. If $X = 10a + b$ then $Y = 10b + a$ and $X + Y = 11(a + b) = 99$, so $a + b = 9$.
2. Both digits must be non-zero for $Y$ to be a two-digit number: $X$ = 18, 27, 36, 45, 54, 63, 72, 81. That is 8 values. **Answer (d).**

### Check it by computer
```python
print([x for x in range(10, 100) if x % 10 and x + int(str(x)[::-1]) == 99])  # 8 numbers
```

### Sources
- [Lesson: Number systems](/lessons/number-systems)

## Q36 | mcq | Quantitative aptitude · averages | b | m=2.5 neg=0.83
6 boys weigh as much as 7 girls, as much as 3 men and as much as 4 women. The average weight of a woman is 63 kg. What is the average weight of a boy?
- 40 kg
- 42 kg
- 45 kg
- 63 kg

### Method 1: Shortcut, go through the women directly
1. 4 women weigh $4 \times 63 = 252$ kg, which equals the weight of 6 boys.
2. One boy: $252 / 6 = 42$ kg. **Answer (b).** (The girls and men are not needed.)

### Sources
- [Lesson: Ratios, mixtures and averages](/lessons/ratios-mixtures-averages)

## Q37 | mcq | Reasoning · clocks | a | m=2.5 neg=0.83
How many times do the hour and minute hands of a clock coincide between 10 a.m. and 2 p.m. on the same day?
- 3 times
- 4 times
- 5 times
- 6 times

### Method 1: Shortcut, the hands meet every $12/11$ hours
1. Starting from 12:00, the hands coincide at multiples of $12/11 \approx 1.09$ hours: about 9:49, 10:54, 12:00, 1:05, 2:11, …
2. Between 10:00 and 2:00 these are 10:54, 12:00 and 1:05: three times. **Answer (a).**
3. Trap: four hours times "about once an hour" suggests 4, but the 11:00 to 12:00 hour has no meeting before 12:00 itself.

### Check it by computer
```python
from fractions import Fraction as F
meet = [F(12, 11) * k for k in range(0, 22)]          # hours after 12:00 midnight
print([float(t) for t in meet if 10 <= t <= 14])       # 3 times
```

### Sources
- [Lesson: Arrangements and puzzles](/lessons/arrangements-and-puzzles)

## Q38 | mcq | Reasoning · calendars | c | m=2.5 neg=0.83
The calendar of 2025 will be the same as the calendar of which year?
- 2029
- 2030
- 2031
- 2033

### Method 1: Shortcut, add up the odd days
1. A normal year shifts the weekday by 1 and a leap year by 2. 2025 is a normal year, so we need the same type of year with a total shift that is a multiple of 7.
2. Shifts from 2025: 2025 (+1), 2026 (+1), 2027 (+1), 2028 leap (+2), 2029 (+1), 2030 (+1). The running total reaches 7 at 1 January 2031.
3. 2031 is also a normal year, so its calendar matches 2025. **Answer (c).**

### Check it by computer
```python
import calendar
print([y for y in range(2026, 2040) if calendar.weekday(y, 1, 1) == calendar.weekday(2025, 1, 1) and calendar.isleap(y) == calendar.isleap(2025)][0])  # 2031
```

### Sources
- [Lesson: Arrangements and puzzles](/lessons/arrangements-and-puzzles)

## Q39 | mcq | Quantitative aptitude · parity | d | m=2.5 neg=0.83
$p, q, r, s$ are different positive integers; $p$ and $q$ are odd, $r$ and $s$ are even. Which are correct? 1. $(p - r)^2 \, qs$ is even. 2. $(q - s)\, q^2 s$ is even. 3. $(q + r)^2 (p + s)$ is odd.
- 1 and 2 only
- 2 and 3 only
- 1 and 3 only
- 1, 2 and 3

### Method 1: Shortcut, any even factor makes the product even
1. Statement 1 contains the factor $s$ (even), so it is even. Correct.
2. Statement 2 also contains $s$, so it is even. Correct.
3. $q + r$ is odd + even = odd and $p + s$ is odd + even = odd, so the product of odd numbers is odd. Correct. **Answer (d).**

### Check it by computer
```python
p, q, r, s = 3, 5, 2, 4
print(((p - r)**2 * q * s) % 2, ((q - s) * q**2 * s) % 2, ((q + r)**2 * (p + s)) % 2)  # 0 0 1
```

### Sources
- [Lesson: Number systems](/lessons/number-systems)

## Q40 | mcq | Reasoning · clocks | c | m=2.5 neg=0.83
What is the angle between the hour and minute hands at 4:25?
- 12.5°
- 15°
- 17.5°
- 20°

### Method 1: Shortcut, $|30H - 5.5M|$
1. Angle $= |30 \times 4 - 5.5 \times 25| = |120 - 137.5| = 17.5°$. **Answer (c).**

### Method 2: Place each hand
1. Minute hand at 25 minutes: $25 \times 6 = 150°$ from 12.
2. Hour hand: $4 \times 30 + 25 \times 0.5 = 132.5°$. Difference $17.5°$.

### Sources
- [Lesson: Arrangements and puzzles](/lessons/arrangements-and-puzzles)

## Q41 | mcq | Comprehension · inference | c | m=2.5 neg=0.83
**Passage (Q41 and Q42), summarised.** Ordinary classrooms fix how long teaching lasts, not whether pupils actually become competent. Everyone gets the same lectures, in the same way, for the same time. A few shine, some cope and many fall behind, and the system moves on regardless. The passage links this to only about 10% of graduates being employable after some fifteen years of schooling and college, and warns that copying the same model in skills training will give the same result.

Which inferences follow? 1. In ordinary classrooms the main goal is the length of teaching rather than reaching competence. 2. Ordinary classrooms push a one-size-fits-all approach and leave no room for differences between learners.
- 1 only
- 2 only
- Both 1 and 2
- Neither 1 nor 2

### Method 1: Shortcut, both restate the passage
1. Fixed duration rather than competence is statement 1.
2. Same lectures, same way, same time for everyone is statement 2. **Answer (c).**

### Sources
- [Lesson: Reading comprehension](/lessons/reading-comprehension)

## Q42 | mcq | Comprehension · assumptions | d | m=2.5 neg=0.83
Same passage as Q41 (classrooms and competence). Which assumptions are valid? 1. Since many workers are in the unorganised sector, India need not change its classroom system. 2. Even with today's system, India produces enough skilled workers to reap its demographic dividend in full.
- 1 only
- 2 only
- Both 1 and 2
- Neither 1 nor 2

### Method 1: Shortcut, both contradict the passage
1. The passage criticises the classroom model and warns against repeating it; 1 says the opposite.
2. With about 10% of graduates employable, the passage implies a shortage of skills; 2 says the opposite. **Answer (d).**

### Sources
- [Lesson: Reading comprehension](/lessons/reading-comprehension)

## Q43 | mcq | Comprehension · assumptions | a | m=2.5 neg=0.83
**Passage (Q43 and Q44), summarised.** Tension builds when an adolescent who feels able to run his own life meets parents who stay highly protective, a protectiveness that may hide a wish to control. Parents assume the teenager's moral questions are theirs to settle, but the views they offer are rigid and absolute. So young people rarely confide in them and instead act on their own, often in secret.

Which assumptions are valid? 1. The adolescent is uneasy with parents because they are dominating and assertive. 2. Today's adolescents have little respect for their parents.
- 1 only
- 2 only
- Both 1 and 2
- Neither 1 nor 2

### Method 1: Shortcut, whose behaviour does the passage blame?
1. The friction is traced to the parents' controlling, dogmatic attitude, which is what statement 1 says.
2. Nothing in the passage says teenagers lack respect; they avoid confiding because of the parents' rigidity. **Answer (a).**

### Sources
- [Lesson: Reading comprehension](/lessons/reading-comprehension)

## Q44 | mcq | Comprehension · main idea | a | m=2.5 neg=0.83
Same passage as Q43 (adolescents and protective parents). Which statement best captures its central idea?
- Parents may not be of much help as their children grow into adults.
- Parents need not be involved at all during adolescence.
- Modern nuclear families cannot bring up children properly.
- Adolescents in modern societies are stubborn, disobedient and careless.

### Method 1: Shortcut, the passage's end result
1. Because parents' advice is rigid, teenagers stop turning to them: parents end up being of little help at this stage, option (a).
2. (b) is too extreme ("at all"), (c) brings in nuclear families, never mentioned, and (d) blames the teenagers, which the passage does not. **Answer (a).**

### Sources
- [Lesson: Reading comprehension](/lessons/reading-comprehension)

## Q45 | mcq | Quantitative aptitude · counting digits | b | m=2.5 neg=0.83
The pages of a 260-page book are numbered 1 to 260. How many times is the digit 5 printed?
- 55
- 56
- 57
- 60

### Method 1: Shortcut, count units and tens places separately
1. Units place: 5, 15, 25, …, 255, that is 26 numbers.
2. Tens place: 50 to 59, 150 to 159 and 250 to 259, that is 30 numbers.
3. Hundreds place: none (pages stop at 260). Total $26 + 30 = 56$. **Answer (b).**

### Check it by computer
```python
print(sum(str(n).count('5') for n in range(1, 261)))  # 56
```

### Sources
- [Lesson: Counting and recurrences](/lessons/counting-and-recurrences)

## Q46 | mcq | Quantitative aptitude · sequences | b | m=2.5 neg=0.83
The sequence 1, 1, 2, 1, 3, 2, 1, 4, 3, 2, 1, 5, 4, 3, 2, … continues in the same pattern. What is the sum of its first 28 terms?
- 83
- 84
- 85
- 86

### Method 1: Shortcut, sum block by block
1. After the opening 1, the terms come in falling blocks: (1), (2, 1), (3, 2, 1), (4, 3, 2, 1), … Block $n$ has $n$ terms and adds up to $n(n+1)/2$.
2. The opening 1 plus blocks 1 to 6 use $1 + 21 = 22$ terms and add up to $1 + (1 + 3 + 6 + 10 + 15 + 21) = 57$.
3. Terms 23 to 28 are the first six of block 7: $7 + 6 + 5 + 4 + 3 + 2 = 27$.
4. Total $57 + 27 = 84$. **Answer (b).**

### Check it by computer
```python
seq = [1]
n = 1
while len(seq) < 28:
    seq += list(range(n, 0, -1)); n += 1
print(sum(seq[:28]))  # 84
```

### Sources
- [Lesson: Sequences and series](/lessons/sequences-and-series)

## Q47 | mcq | Quantitative aptitude · percentages | d | m=2.5 neg=0.83
Articles P, Q and R together cost Rs 3,330. P costs 25% more than R, and R costs 20% more than Q. What does P cost?
- Rs 1,000
- Rs 1,200
- Rs 1,250
- Rs 1,350

### Method 1: Shortcut, write everything in terms of Q
1. $R = 1.2Q$ and $P = 1.25 \times 1.2Q = 1.5Q$.
2. $Q + 1.2Q + 1.5Q = 3.7Q = 3330$, so $Q = 900$ and $P = 1350$. **Answer (d).**

### Check it by computer
```python
Q = 3330 / 3.7
print(Q, 1.2 * Q, 1.5 * Q)  # 900 1080 1350
```

### Sources
- [Lesson: Ratios, mixtures and averages](/lessons/ratios-mixtures-averages)

## Q48 | mcq | Reasoning · cryptarithm | a | m=2.5 neg=0.83
In the sum $AB + CD = 1CE$, the letters stand for different digits (AB and CD are two-digit numbers, 1CE a three-digit number). What is $A$?
- 9
- 8
- 7
- Cannot be determined

### Method 1: Shortcut, look at the tens column
1. The tens column reads $A + C + (\text{carry from } B + D) = 10 + C$, because the answer's tens digit is again $C$ and the hundreds digit is 1.
2. So $A + \text{carry} = 10$. The carry is 0 or 1 and $A$ is a single digit, so the carry is 1 and $A = 9$. **Answer (a).**
3. An example exists: $98 + 26 = 124$ (A = 9, B = 8, C = 2, D = 6, E = 4).

### Check it by computer
```python
sols = {A for A in range(1, 10) for B in range(10) for C in range(1, 10) for D in range(10) for E in range(10)
        if len({A, B, C, D, E}) == 5 and 10*A + B + 10*C + D == 100 + 10*C + E}
print(sols)  # {9}
```

### Sources
- [Lesson: Arrangements and puzzles](/lessons/arrangements-and-puzzles)

## Q49 | mcq | Quantitative aptitude · counting | d | m=2.5 neg=0.83
$x, y, z$ are three different numbers from 1 to 7 with $x > 2y > 3z$. How many triples $(x, y, z)$ are there?
- One
- Two
- Three
- Four

### Method 1: Shortcut, fix $z$ first
1. $x \le 7$ forces $2y \le 6$, so $y \le 3$, and $3z < 2y \le 6$ forces $z = 1$.
2. $z = 1$: $2y > 3$ gives $y = 2$ or 3. For $y = 2$, $x > 4$: $x = 5, 6, 7$. For $y = 3$, $x > 6$: $x = 7$.
3. Four triples: (5, 2, 1), (6, 2, 1), (7, 2, 1), (7, 3, 1). **Answer (d).**

### Check it by computer
```python
print([(x, y, z) for x in range(1, 8) for y in range(1, 8) for z in range(1, 8) if len({x, y, z}) == 3 and x > 2*y > 3*z])
```

### Sources
- [Lesson: Polynomials and inequalities](/lessons/polynomials-inequalities)

## Q50 | mcq | Quantitative aptitude · linear equations | c | m=2.5 neg=0.83
4 oranges, 6 mangoes and 8 apples cost twice as much as 1 orange, 2 mangoes and 5 apples. Which are correct? 1. 3 oranges, 5 mangoes and 9 apples cost the same as 4 oranges, 6 mangoes and 8 apples. 2. One orange and one mango together cost the same as one apple.
- 1 only
- 2 only
- Both 1 and 2
- Neither 1 nor 2

### Method 1: Shortcut, simplify the given relation
1. $4O + 6M + 8A = 2O + 4M + 10A$ gives $2O + 2M = 2A$, so $O + M = A$. Statement 2 is correct.
2. Statement 1: $(4O + 6M + 8A) - (3O + 5M + 9A) = O + M - A = 0$. Correct too. **Answer (c).**

### Sources
- [Lesson: Systems of equations and determinants](/lessons/systems-of-equations-and-determinants)

## Q51 | mcq | Comprehension · implication | b | m=2.5 neg=0.83
**Passage, summarised.** Scientists pumped carbon dioxide dissolved in water into basalt rock underground. The acidic water drew calcium and magnesium out of the rock, and these combined with the carbon to form limestone, so the carbon ended up locked in solid stone.

Which is the most logical and practical suggestion implied?
- It is a cheap, practical way to make limestone commercially for building.
- It can be used as one way of sequestering carbon.
- It can turn basalt into a good source of calcium and magnesium minerals.
- A good rock-dissolving acid can be made by mixing carbon dioxide and water.

### Method 1: Shortcut, what is the experiment for?
1. The point of the experiment is that carbon dioxide ends up locked away in stone, which is carbon sequestration, option (b).
2. (a) and (c) treat by-products as goals, and nothing is said about cost or mining. (d) describes a step, not the practical use. **Answer (b).**

### Sources
- [Lesson: Environment and ecology](/lessons/environment-and-ecology)
- [Wikipedia: Carbon sequestration](https://en.wikipedia.org/wiki/Carbon_sequestration)

## Q52 | mcq | Comprehension · assumptions | c | m=2.5 neg=0.83
**Passage, summarised.** Researchers studied 175 satellite images of ocean colour, a sign of how active plankton are near the surface. They found that giant icebergs account for up to 20% of the carbon stored in the Southern Ocean: their meltwater carries iron and other nutrients that set off unexpectedly strong plankton growth.

Which assumptions are valid? 1. Giant icebergs influence primary productivity and food chains in the Southern Ocean. 2. Melting giant icebergs can have climate effects and affect world fisheries.
- 1 only
- 2 only
- Both 1 and 2
- Neither 1 nor 2

### Method 1: Shortcut, follow the chain from iceberg to carbon
1. More plankton is more primary productivity, the base of the ocean food chain: 1 holds.
2. Carbon taken up by that plankton links icebergs to climate, and plankton feeds the fish stocks; UPSC's key accepts 2 as well. **Answer (c).**

### Sources
- [Lesson: Ecology](/lessons/ecology)
- [Lesson: Reading comprehension](/lessons/reading-comprehension)

## Q53 | mcq | Comprehension · implication | c | m=2.5 neg=0.83
**Passage, summarised.** Caterpillars eating maize (corn) make the plant switch off its defences against insects, so the caterpillars can eat more and grow faster. The trigger is their droppings (frass). The finding may also help explain how plants respond to fungal and bacterial pathogens.

Which is the most logical and practical message?
- Farmers can use caterpillars to eat the weeds in their fields.
- The finding can help develop clinically useful antimicrobial medicines.
- The finding can help develop organic, ecologically sustainable pesticides.
- Caterpillars can be genetically modified to prey on other crop pests.

### Method 1: Shortcut, the finding is about plant defences against pests
1. Knowing how a pest switches off a plant's defences points to ways of protecting crops naturally, option (c).
2. (a) and (d) put caterpillars to new uses the passage never suggests. (b) is about human medicine, while the passage speaks of plant pathogens. **Answer (c).**

### Sources
- [Lesson: Reading comprehension](/lessons/reading-comprehension)

## Q54 | mcq | Quantitative aptitude · divisibility | c | m=2.5 neg=0.83
The number $32^5 + 2^{27}$ is divisible by which of these?
- 3
- 7
- 10
- 11

### Method 1: Shortcut, write both as powers of 2
1. $32^5 = (2^5)^5 = 2^{25}$, so the number is $2^{25} + 2^{27} = 2^{25}(1 + 4) = 5 \times 2^{25} = 10 \times 2^{24}$.
2. It is divisible by 10, and its only prime factors are 2 and 5, so not by 3, 7 or 11. **Answer (c).**

### Check it by computer
```python
n = 32**5 + 2**27
print([d for d in (3, 7, 10, 11) if n % d == 0])  # [10]
```

### Sources
- [Lesson: Number theory and congruences](/lessons/number-theory-congruences)

## Q55 | mcq | Quantitative aptitude · counting | c | m=2.5 neg=0.83
$p$ and $q$ are positive integers with $p < q$ and $p + q = k$. What is the smallest $k$ for which $p$ and $q$ are not fixed uniquely?
- 3
- 4
- 5
- 6

### Method 1: Shortcut, list the pairs
1. $k = 3$: (1, 2) only. $k = 4$: (1, 3) only, since (2, 2) breaks $p < q$.
2. $k = 5$: (1, 4) and (2, 3), two pairs. **Answer (c).**

### Sources
- [Lesson: Number systems](/lessons/number-systems)

## Q56 | mcq | Reasoning · directions | c | m=2.5 neg=0.83
From his house a man walks 100 m, turns left and walks 100 m, turns left again and walks 300 m, then turns right and walks 100 m to reach his office, which is exactly north-east of his house. In which direction did he start?
- North-West
- West
- South
- South-West

### Method 1: Shortcut, try the options and track the net move
1. Start facing south: 100 m south, left (east) 100 m, left (north) 300 m, right (east) 100 m.
2. Net move: 200 m east and 200 m north, exactly north-east. **Answer (c).**
3. Starting west instead ends 200 m east and 200 m south (south-east), so (b) fails; the diagonal starts (a) and (d) end due south and due east, so they fail too.

### Check it by computer
```python
import cmath
for name, d in [('NW', cmath.rect(1, 2.356)), ('W', -1), ('S', -1j), ('SW', cmath.rect(1, -2.356))]:
    pos = 100*d + 100*d*1j + 300*d*(1j)**2 + 100*d*(1j)**2*(-1j)   # left = ×i, right = ×(−i)
    print(name, round(pos.real), round(pos.imag))   # S gives 200 200
```

### Sources
- [Lesson: Spatial reasoning](/lessons/spatial-reasoning)

## Q57 | mcq | Reasoning · directions | d | m=2.5 neg=0.83
A person walks 100 m west, turns left and walks 100 m, and then turns 225° clockwise. Which way is the person facing now?
- South-West
- South-East
- North-West
- North-East

### Method 1: Shortcut, use compass bearings
1. Turning left from west means facing south, bearing 180°.
2. Turning 225° clockwise: $180° + 225° = 405° = 45°$, which is north-east. **Answer (d).**

### Sources
- [Lesson: Spatial reasoning](/lessons/spatial-reasoning)

## Q58 | mcq | Reasoning · statement and conclusions | d | m=2.5 neg=0.83
Statement: India is the world's largest producer of milk. Conclusions: I. India is the largest exporter of milk. II. India does not import milk. Which conclusion follows?
- Only I
- Only II
- Both I and II
- Neither I nor II

### Method 1: Shortcut, producing is not trading
1. Being the largest producer says nothing about exports; a big producer can consume most of its milk at home. I does not follow.
2. Nor does it say the country never imports. II does not follow. **Answer (d).**

### Sources
- [Lesson: Propositional and first-order logic](/lessons/propositional-and-first-order-logic)

## Q59 | mcq | Reasoning · data sufficiency | c | m=2.5 neg=0.83
$m$ and $n$ are natural numbers. Question: what are $m$ and $n$? Statement I: $m + n > mn$ and $m > n$. Statement II: $mn = 24$. Options: (a) one statement alone answers it but the other alone does not; (b) either statement alone answers it; (c) both together answer it but neither alone does; (d) both together still cannot answer it.
- (a) One statement alone suffices, the other alone does not
- (b) Either statement alone suffices
- (c) Both together suffice, neither alone does
- (d) Even both together do not suffice

### Method 1: Shortcut, rewrite statement I
1. $m + n > mn$ is the same as $(m - 1)(n - 1) < 1$, so for natural numbers one of them is 1; with $m > n$, $n = 1$. But $m$ is unknown, so I alone fails.
2. II alone allows (24, 1), (12, 2), (8, 3), (6, 4) and so on.
3. Together: $n = 1$ and $m = 24$. **Answer (c).**

### Sources
- [Lesson: Polynomials and inequalities](/lessons/polynomials-inequalities)

## Q60 | mcq | Reasoning · data sufficiency | c | m=2.5 neg=0.83 note="ForumIAS's typed copy prints the rate as 2-4; UPSC writes decimals with a raised dot (2·4), and the key fits a single rate of 2.4 kB/s."
How long does it take to download a piece of software? Statement I: the software is 12 megabytes. Statement II: the transfer rate is 2.4 kilobytes per second.
- (a) One statement alone suffices, the other alone does not
- (b) Either statement alone suffices
- (c) Both together suffice, neither alone does
- (d) Even both together do not suffice

### Method 1: Shortcut, time = size ÷ rate
1. Time needs both the size (I) and the rate (II); neither alone is enough.
2. Together: $12\,000\ \text{kB} / 2.4\ \text{kB/s} = 5000$ s (about 1 hour 23 minutes, taking 1 MB = 1000 kB). **Answer (c).**

### Sources
- [Lesson: Time, speed and distance](/lessons/time-speed-distance)

## Q61 | mcq | Comprehension · main idea | a | m=2.5 neg=0.83
**Passage, summarised.** In a healthy democracy, uncomfortable facts must come out into the open, whether raised by political leaders or in public debate. For reality to be seen, it has to pass through the media and be argued over in public forums. A responsible press therefore has a duty to pass on the real state of affairs without distorting it, so that citizens can reason about it together.

Which statement best captures the crux of the passage?
- In an ideal democracy, responsible media should not distort reality.
- Fake news seems to be part and parcel of an ideal democracy.
- In an ideal democracy there should be no restriction at all on free expression.
- In an ideal democracy, irresponsible media and politicians cannot be effectively controlled.

### Method 1: Shortcut, the duty the passage assigns
1. The passage's key demand is that the media convey reality faithfully, option (a).
2. (b) contradicts it, (c) is an extreme claim about restrictions the passage never discusses, and (d) is about controlling media, also not discussed. **Answer (a).**

### Sources
- [Lesson: Reading comprehension](/lessons/reading-comprehension)

## Q62 | mcq | Comprehension · implication | d | m=2.5 neg=0.83
**Passage, summarised.** Homes are filling up with internet-connected devices. Makers and service providers, working on thin margins, may try to gather more personal data from users, sometimes without clear consent, turning the home into a place where things are sold to people. Marketers have strong reasons to watch how owners use these devices to learn what they want to buy.

Which is the most logical and practical message?
- Knowing consumer behaviour leads to more capital spending in manufacturing.
- Knowing consumer behaviour boosts commerce and trade and so helps overall economic growth.
- Connected devices make home life comfortable and improve quality of life.
- Connected devices can be a security risk, and home users may face privacy risks.

### Method 1: Shortcut, the passage's worry
1. The passage is about companies collecting personal data and watching users, a privacy and security concern, option (d).
2. (a) and (b) are about economic gains, which the passage never weighs. (c) praises the devices, which the passage does not do. **Answer (d).**

### Sources
- [Lesson: Science and technology for UPSC](/lessons/science-and-technology-upsc)

## Q63 | mcq | Comprehension · main idea | c | m=2.5 neg=0.83
**Passage, summarised.** Green growth means rethinking development so that it respects environmental limits and protects the natural resources poor and vulnerable people depend on. Resource-hungry, energy-heavy methods should give way to leaner, more efficient ones. Otherwise the world may hit an economic dead end, or a rich minority may prosper while most people are deprived.

Which statement best captures the crux?
- Protecting the environment works against our aim of fast GDP growth.
- Poverty cannot be removed without rapid growth and the environmental damage that comes with it.
- High environmental standards are now a precondition for steady, sufficient and inclusive growth.
- With today's large populations, poverty and limited resources, environmental damage cannot be avoided.

### Method 1: Shortcut, growth and environment together, not against each other
1. The passage argues that growth must respect the environment or it will stall or exclude the poor. That is option (c).
2. (a), (b) and (d) all treat environmental damage as the price of growth, the view the passage rejects. **Answer (c).**

### Sources
- [Lesson: Environment and ecology](/lessons/environment-and-ecology)
- [Lesson: Indian economy](/lessons/indian-economy)

## Q64 | mcq | Reasoning · data sufficiency | c | m=2.5 neg=0.83
$x$ and $y$ are different natural numbers. Question: what are $x$ and $y$? Statement I: $x/y$ is odd. Statement II: $xy = 12$.
- (a) One statement alone suffices, the other alone does not
- (b) Either statement alone suffices
- (c) Both together suffice, neither alone does
- (d) Even both together do not suffice

### Method 1: Shortcut, list the factor pairs of 12
1. I alone allows endless pairs such as (3, 1), (5, 1), (6, 2). II alone allows (1, 12), (12, 1), (2, 6), (6, 2), (3, 4), (4, 3).
2. Of those six, only $(6, 2)$ gives an odd whole number, $6/2 = 3$. Together they fix $x = 6$, $y = 2$. **Answer (c).**

### Check it by computer
```python
print([(x, 12 // x) for x in range(1, 13) if 12 % x == 0 and x != 12 // x and x % (12 // x) == 0 and (x // (12 // x)) % 2 == 1])  # [(6, 2)]
```

### Sources
- [Lesson: Number systems](/lessons/number-systems)

## Q65 | mcq | Reasoning · data sufficiency | c | m=2.5 neg=0.83
An amount is shared among X, Y and Z. Question: who got the least? Statement I: X got 4/5 of what Y and Z together got. Statement II: Y got 2/7 of what X and Z together got.
- (a) One statement alone suffices, the other alone does not
- (b) Either statement alone suffices
- (c) Both together suffice, neither alone does
- (d) Even both together do not suffice

### Method 1: Shortcut, turn each into a share of the total
1. I: $X = \tfrac45 (T - X)$, so $X = \tfrac49 T$. Alone it says nothing about how Y and Z compare.
2. II: $Y = \tfrac27 (T - Y)$, so $Y = \tfrac29 T$. Alone it says nothing about X against Z.
3. Together $Z = T - \tfrac49 T - \tfrac29 T = \tfrac39 T$, so the shares are $4 : 2 : 3$ and Y got the least. **Answer (c).**

### Sources
- [Lesson: Ratios, mixtures and averages](/lessons/ratios-mixtures-averages)

## Q66 | mcq | Reasoning · data sufficiency | d | m=2.5 neg=0.83
The average mark in a class is 60. Question: how many students are in the class? Statement I: the highest mark is 70 and the lowest is 50. Statement II: leaving out the highest and lowest marks does not change the average.
- (a) One statement alone suffices, the other alone does not
- (b) Either statement alone suffices
- (c) Both together suffice, neither alone does
- (d) Even both together do not suffice

### Method 1: Shortcut, find two classes that fit both
1. Statement II just says the two extreme marks average 60, which $70 + 50 = 120$ already does.
2. A class of 3 with marks 50, 60, 70 fits both statements; so does a class of 4 with 50, 60, 60, 70. The size is not fixed. **Answer (d).**

### Sources
- [Lesson: Ratios, mixtures and averages](/lessons/ratios-mixtures-averages)

## Q67 | mcq | Reasoning · data sufficiency | a | m=2.5 neg=0.83
Three different primes add up to a prime. Question: which three primes are they? Statement I: their sum is less than 23. Statement II: one of them is 5.
- (a) One statement alone suffices, the other alone does not
- (b) Either statement alone suffices
- (c) Both together suffice, neither alone does
- (d) Even both together do not suffice

### Method 1: Shortcut, 2 cannot be one of them
1. If 2 were included, the sum would be 2 plus two odd primes, an even number above 2, so not prime. All three are odd.
2. Odd triples with sum below 23: $3+5+7 = 15$, $3+5+11 = 19$, $3+5+13 = 21$, $3+7+11 = 21$. Only 19 is prime, so I alone gives 3, 5, 11.
3. II alone allows 3, 5, 11 (sum 19) and 5, 7, 11 (sum 23), so it fails. **Answer (a).**

### Check it by computer
```python
from itertools import combinations
P = [p for p in range(2, 60) if all(p % d for d in range(2, p))]
ok = [c for c in combinations(P, 3) if sum(c) in P]
print([c for c in ok if sum(c) < 23], [c for c in ok if 5 in c][:3])
```

### Sources
- [Lesson: Number theory and congruences](/lessons/number-theory-congruences)

## Q68 | mcq | Reasoning · data sufficiency | d | m=2.5 neg=0.83
Question: is $x + y$ an integer? Statement I: $2x + y$ is an integer. Statement II: $x + 2y$ is an integer.
- (a) One statement alone suffices, the other alone does not
- (b) Either statement alone suffices
- (c) Both together suffice, neither alone does
- (d) Even both together do not suffice

### Method 1: Shortcut, adding gives only $3(x + y)$
1. Together the statements give $3x + 3y$ an integer, so $x + y$ is a whole number divided by 3, not necessarily whole.
2. $x = y = 1/3$: $2x + y = 1$ and $x + 2y = 1$ are integers, but $x + y = 2/3$ is not. $x = y = 1$ satisfies both and gives an integer. So no definite answer. **Answer (d).**

### Sources
- [Lesson: Number systems](/lessons/number-systems)

## Q69 | mcq | Reasoning · data sufficiency | c | m=2.5 neg=0.83
Three articles p, q and r cost Rs 50 in all. Article q costs Rs 16 and is the cheapest. Question: what is the price of p? Statement I: p costs no more than r. Statement II: r costs no more than p.
- (a) One statement alone suffices, the other alone does not
- (b) Either statement alone suffices
- (c) Both together suffice, neither alone does
- (d) Even both together do not suffice

### Method 1: Shortcut, together they force equality
1. $p + r = 50 - 16 = 34$. Prices need not be whole rupees, so either statement alone leaves a range ($p \le 17$ or $p \ge 17$).
2. Both together give $p = r = 17$. **Answer (c).**

### Sources
- [Lesson: Equations, inequalities and functions](/lessons/equations-inequalities-functions)

## Q70 | mcq | Reasoning · data sufficiency | d | m=2.5 neg=0.83
P, Q, R and S sat a test. Question: did P score more than Q? Statement I: $P + Q = R + S$. Statement II: $P + S > Q + R$.
- (a) One statement alone suffices, the other alone does not
- (b) Either statement alone suffices
- (c) Both together suffice, neither alone does
- (d) Even both together do not suffice

### Method 1: Shortcut, combine and see what comes out
1. Adding the two: $2P + Q + S > Q + S + 2R$, so $P > R$. Subtracting: $S > Q$. Neither compares P with Q.
2. Examples: $(P, Q, R, S) = (5, 1, 2, 4)$ fits both and has $P > Q$; $(3, 4, 1, 6)$ fits both and has $P < Q$. **Answer (d).**

### Check it by computer
```python
for P, Q, R, S in [(5, 1, 2, 4), (3, 4, 1, 6)]:
    print(P + Q == R + S, P + S > Q + R, P > Q)
```

### Sources
- [Lesson: Polynomials and inequalities](/lessons/polynomials-inequalities)

## Q71 | mcq | Comprehension · main idea | d | m=2.5 neg=0.83
**Passage, summarised.** Unlike religion and science as the passage presents them, poetry claims no absolute truths. Absolute truths are single-minded and cannot bear contradiction, and those who hold them can turn dictatorial. Poetry accepts that life and reality are plural, out of step with time and full of contradictions; it sides with this democratic reality against the tyranny of truth, and offers humility and defiance against the arrogance of power, wealth and hierarchy.

Which is the most logical message of the passage?
- Poetry, not science or religion, recognises and accepts human imperfection.
- Truth is revealed by science or religion, and poetry is opposed to truth.
- Poetry is romantic and about feeling, while science and religion are about truth.
- In a world of violence, tyranny and bigotry, poetry is a form of active resistance.

### Method 1: Shortcut, follow the passage's strongest words
1. The passage ends on poetry's defiance of tyranny and of the arrogance of power: poetry as resistance, option (d).
2. (a) shifts the focus to human imperfection, which the passage does not discuss. (b) and (c) set poetry against truth or reduce it to feeling, both misreadings of a passage that only rejects absolute truth. **Answer (d).**

### Sources
- [Lesson: Reading comprehension](/lessons/reading-comprehension)

## Q72 | mcq | Comprehension · assumptions | d | m=2.5 neg=0.83
**Passage, summarised.** Flowers did not evolve to please us. A flower's petals and scent attract insects, which carry its pollen to other flowers so that it is not wasted on the wind. The beauty we see is a by-product and a human invention; the scent pleases us only because it is there and we are used to it.

Which assumptions are valid? 1. The author thinks flowers are Nature's luxuries. 2. The author sees no use in flowers except as things of beauty.
- 1 only
- 2 only
- Both 1 and 2
- Neither 1 nor 2

### Method 1: Shortcut, both clash with the passage
1. The author explains flowers by a practical purpose, pollination, not as luxuries. 1 fails.
2. The author says the opposite of 2: flowers are useful for reproduction, and beauty is only a by-product. **Answer (d).**

### Sources
- [Lesson: Reading comprehension](/lessons/reading-comprehension)
- [Lesson: Evolution](/lessons/evolution)

## Q73 | mcq | Reasoning · data sufficiency | a | m=2.5 neg=0.83
The ages of P and Q are each more than 10 and less than 100, and Q's age is P's age with its digits swapped. Question: what is the difference of their ages? Statement I: P is older than Q. Statement II: the sum of their ages is 11/6 times their difference.
- (a) One statement alone suffices, the other alone does not
- (b) Either statement alone suffices
- (c) Both together suffice, neither alone does
- (d) Even both together do not suffice

### Method 1: Shortcut, sum is $11(a+b)$, difference is $9|a-b|$
1. With digits $a$ and $b$, the sum is $11(a + b)$ and the difference $9|a - b|$.
2. II: $11(a + b) = \tfrac{11}{6} \times 9|a - b|$ gives $2(a + b) = 3|a - b|$; with the larger digit called $a$, $a = 5b$, so the digits are 5 and 1 and the ages are 51 and 15. The difference is 36 whichever is older: II alone suffices.
3. I alone leaves many possibilities (for example 21 and 12, or 41 and 14). **Answer (a).**

### Check it by computer
```python
print({abs((10*a + b) - (10*b + a)) for a in range(1, 10) for b in range(1, 10) if a != b and 6 * 11 * (a + b) == 11 * 9 * abs(a - b)})  # {36}
```

### Sources
- [Lesson: Number systems](/lessons/number-systems)

## Q74 | mcq | Reasoning · logic | c | m=2.5 neg=0.83
Main statement: Pradeep becomes either a director or a producer. P: Pradeep is a director. Q: Pradeep is a producer. R: Pradeep is not a director. S: Pradeep is not a producer. Which ordered pairs are such that, given the main statement, the first statement implies the second?
- SP only
- RQ only
- Both SP and RQ
- Neither SP nor RQ

### Method 1: Shortcut, "either A or B" with one ruled out
1. If one of two options must happen and one is ruled out, the other follows.
2. S (not a producer) gives P (a director), and R (not a director) gives Q (a producer). Both pairs work. **Answer (c).**

### Sources
- [Lesson: Propositional and first-order logic](/lessons/propositional-and-first-order-logic)

## Q75 | mcq | Quantitative aptitude · operations | d | m=2.5 neg=0.83
In a code, $+$ means $-$, $-$ means $\times$, $\times$ means $\div$ and $\div$ means $+$. Using the usual order of operations after replacing every sign, find $10 + 30 - 100 \times 50 \div 25$.
- 15
- 0
- −15
- −25

### Method 1: Shortcut, rewrite, then BODMAS
1. Replacing each sign: $10 - 30 \times 100 \div 50 + 25$.
2. $30 \times 100 \div 50 = 60$, so the value is $10 - 60 + 25 = -25$. **Answer (d).**

### Check it by computer
```python
print(10 - 30 * 100 / 50 + 25)  # -25.0
```

### Sources
- [Lesson: Number systems](/lessons/number-systems)

## Q76 | mcq | Reasoning · inequalities | d | m=2.5 neg=0.83
Let P mean "greater than", Q "less than", R "not greater than", S "not less than" and T "equal to". Which are correct? 1. If $2x$ S $3y$ and $3x$ T $4z$, then $9y$ P $8z$. 2. If $x$ Q $2y$ and $y$ R $z$, then $x$ R $z$.
- 1 only
- 2 only
- Both 1 and 2
- Neither 1 nor 2

### Method 1: Shortcut, translate and test
1. Statement 1: $2x \ge 3y$ and $3x = 4z$, so $x = 4z/3$ and $8z/3 \ge 3y$, that is $9y \le 8z$. The claim $9y > 8z$ is false.
2. Statement 2: $x < 2y$ and $y \le z$. Take $x = 3$, $y = z = 2$: both conditions hold, but $x \le z$ fails. False. **Answer (d).**

### Sources
- [Lesson: Polynomials and inequalities](/lessons/polynomials-inequalities)

## Q77 | mcq | Reasoning · coding | a | m=2.5 neg=0.83
In a code, ABCD is written as 24 and EFGH as 1680. How is IJKL written?
- 11880
- 11240
- 7920
- 5940

### Method 1: Shortcut, multiply the letters' positions
1. ABCD: $1 \times 2 \times 3 \times 4 = 24$. EFGH: $5 \times 6 \times 7 \times 8 = 1680$.
2. IJKL: $9 \times 10 \times 11 \times 12 = 11880$. **Answer (a).**

### Sources
- [Lesson: Arrangements and puzzles](/lessons/arrangements-and-puzzles)

## Q78 | mcq | Reasoning · coding | d | m=2.5 neg=0.83
In a code, POT is written ATOP and TRAP is written APART. How is ARENA written?
- AARENA
- AANREA
- AANEAR
- AANERA

### Method 1: Shortcut, reverse and put A in front
1. POT reversed is TOP; with A in front, ATOP. TRAP reversed is PART; with A in front, APART.
2. ARENA reversed is ANERA; with A in front, AANERA. **Answer (d).**

### Sources
- [Lesson: Arrangements and puzzles](/lessons/arrangements-and-puzzles)

## Q79 | mcq | Quantitative aptitude · number series | b | m=2.5 neg=0.83
Which number replaces * in 3, 14, 39, 84, *, 258?
- 150
- 155
- 160
- 176

### Method 1: Shortcut, $n^3 + n^2 + n$
1. $1 + 1 + 1 = 3$, $8 + 4 + 2 = 14$, $27 + 9 + 3 = 39$, $64 + 16 + 4 = 84$.
2. $n = 5$: $125 + 25 + 5 = 155$; check $n = 6$: $216 + 36 + 6 = 258$. **Answer (b).**

### Method 2: Differences
1. First differences 11, 25, 45; second differences 14, 20, growing by 6.
2. Next second difference 26 gives first difference 71, so $84 + 71 = 155$, and then $155 + 103 = 258$ checks.

### Check it by computer
```python
print([n**3 + n**2 + n for n in range(1, 7)])  # [3, 14, 39, 84, 155, 258]
```

### Sources
- [Lesson: Sequences and series](/lessons/sequences-and-series)

## Q80 | mcq | Quantitative aptitude · equations | b | m=2.5 neg=0.83
P, Q, R, S and T stand for 4, 5, 10, 12 and 15 in some order. $Q - S = 2S$ and $T = R + S + 3$. What is $P + R - T$?
- 1
- 2
- 3
- Cannot be determined from the data

### Method 1: Shortcut, $Q = 3S$ narrows things fast
1. $Q = 3S$ allows only $(S, Q) = (4, 12)$ or $(5, 15)$.
2. If $S = 4$: $T = R + 7$ with R from 5, 10, 15 gives 12 (already used), 17 or 22. Impossible.
3. If $S = 5$: $T = R + 8$ with R from 4, 10, 12 gives $R = 4$, $T = 12$. Then $P = 10$.
4. $P + R - T = 10 + 4 - 12 = 2$. **Answer (b).**

### Check it by computer
```python
from itertools import permutations
for P, Q, R, S, T in permutations([4, 5, 10, 12, 15]):
    if Q - S == 2 * S and T == R + S + 3:
        print(P, Q, R, S, T, P + R - T)   # 10 15 4 5 12 2
```

### Sources
- [Lesson: Equations, inequalities and functions](/lessons/equations-inequalities-functions)
