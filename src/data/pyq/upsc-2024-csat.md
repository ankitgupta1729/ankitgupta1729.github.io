---
id: upsc-2024-csat
exam: upsc
year: 2024
subject: General Studies Paper II (CSAT)
title: UPSC Civil Services (Preliminary) 2024, General Studies Paper II (CSAT)
paper: https://upsc.gov.in/examinations/Civil%20Services%20(Preliminary)%20Examination,%202024
source: official
status: verified
key: Every answer was checked against UPSC's final answer key for Series A of GS Paper II (80 questions, none dropped), published on 21 May 2025 after the 2024 examination cycle ended.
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
