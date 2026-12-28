---
id: upsc-2025-csat
exam: upsc
year: 2025
subject: General Studies Paper II (CSAT)
title: UPSC Civil Services (Preliminary) 2025, General Studies Paper II (CSAT)
paper: https://www.insightsonindia.com/wp-content/uploads/2025/05/UPSC-Prelims-2025-CSAT-QP-set-A-compressed.pdf
source: official
status: verified
key: Every answer was checked against UPSC's final answer key for Series A of GS Paper II (80 questions, none dropped), released in May 2026 after the 2025 examination cycle ended; all 80 answers agree with it.
marking: 80 multiple-choice questions with four options, 2.5 marks each; one-third of the marks (0.83) is deducted for each wrong answer and a blank costs nothing. The paper is qualifying: a candidate needs 33% (66 of 200 marks).
notes: Numbering follows Series A of the question booklet (exam held on 25 May 2025). Questions are restated in our own words; reading passages are summarised, keeping only the facts the questions need. UPSC's own file links for 2025 no longer open after its website redesign, so the wording was read from a scanned candidate's copy of the official Series A booklet hosted by InsightsIAS (the link above), with the examday.ai question pages as a second transcription. The final key was read from a scan of UPSC's official key PDF (CS(P)-2025, Paper Two, Series A) hosted by InsightsIAS: https://www.insightsonindia.com/wp-content/uploads/2026/05/UPSC-CSE-2025-CSAT-Official-Answer-Key.pdf
---

## Q1 | mcq | Comprehension · main idea | c | m=2.5 neg=0.83
**Passage (Q1 and Q2), summarised.** Keeping an ecosystem only to conserve biodiversity costs both its commercial value and the livelihoods that depend on it. So there is a three-way tension: using an ecosystem only for livelihoods, exploiting it commercially, or conserving it strictly. Commercial deforestation causes indirect harm (floods, silting, unstable local climate) and also hurts people who live off forests. These conflicts are sharpest in developing countries, where many people depend on ecosystems and commercial use could raise national income.

Which statement best reflects the passage's critical message?
- Conserving biodiversity need not worry us when people depend on ecosystems for their livelihood.
- Commercial exploitation of forests violates the fundamental rights of forest people to food and shelter.
- Meeting livelihood needs and degrading ecosystems feed on each other, leading to conflict and imbalance.
- Commercial exploitation of ecosystems should be stopped completely.

### Method 1: Shortcut, look for the option that names the conflict
1. The passage is built around a conflict: livelihood use, commercial use and conservation pull against each other, and degradation in turn hurts livelihoods.
2. Option (c) states exactly this two-way pressure and its result, conflict and imbalance.
3. (a) contradicts the passage, which treats conservation as a real concern. (b) brings in "fundamental rights", which the passage never mentions. (d) is an extreme remedy the author does not propose. **Answer (c).**

### Sources
- [Lesson: Reading comprehension](/lessons/reading-comprehension)
- [Lesson: Environment and ecology](/lessons/environment-and-ecology)

## Q2 | mcq | Comprehension · assumptions | d | m=2.5 neg=0.83
Same passage as Q1 (ecosystems, livelihoods and conservation). Which assumptions are valid? I. No country needs to depend on its ecosystems to raise national income. II. Resource-rich countries must share their resources with resource-poor countries to prevent ecosystem degradation.
- I only
- II only
- Both I and II
- Neither I nor II

### Method 1: Shortcut, test each against what the author takes for granted
1. I contradicts the passage, which says commercial use of ecosystems can boost national income in developing countries.
2. II brings in sharing between countries, which the passage never discusses; its argument is about conflicts inside a country.
3. Neither is assumed. **Answer (d).**

### Sources
- [Lesson: Reading comprehension](/lessons/reading-comprehension)

## Q3 | mcq | Comprehension · main idea | d | m=2.5 neg=0.83
**Passage (Q3 and Q4), summarised.** Renewable energy has followed a steep learning curve: the more is produced, the faster costs fall, through economies of scale and learning by doing. A firm's green innovation is path-dependent, since the more it does, the more it is likely to do. The best evidence is solar power, which became about 90% cheaper during the 2010s and kept beating forecasts. Moving early and gradually gives an economy more time to adjust and to reap path-dependent green investment without much disruption; a late, chaotic transition costs more.

Which statement best reflects the central idea?
- Economies of scale are essential for the transition to green growth.
- Modern technological progress is closely tied to path-dependent innovation.
- Countries with large economies are better placed to adopt green technologies.
- Timing plays a crucial role in the development of green technology.

### Method 1: Shortcut, find where the passage lands
1. The learning curve and path dependence are the reasons; the conclusion is "move early and gradually, because late is costlier".
2. That conclusion is about timing, which is option (d).
3. (a) and (b) restate supporting facts, not the point. (c) is about large economies, which the passage never mentions. **Answer (d).**

### Sources
- [Lesson: Reading comprehension](/lessons/reading-comprehension)
- [Wikipedia: Experience curve effects](https://en.wikipedia.org/wiki/Experience_curve_effects)

## Q4 | mcq | Comprehension · assumptions | c | m=2.5 neg=0.83
Same passage as Q3 (learning curve of renewable energy). Which assumptions are valid? I. Path-dependent green investment will most likely benefit both growth and public finances in a country like India. II. If other green technologies follow solar's pattern, the green transition will most likely be easy.
- I only
- II only
- Both I and II
- Neither I nor II

### Method 1: Shortcut, ask what the advice to "move early" relies on
1. The author says early movers "reap the benefits" of path-dependent green investment; that advice only makes sense if those benefits (growth, lower costs, which help public finances) are real for an economy such as India's. I is assumed.
2. The author uses solar as the strongest evidence for falling costs, so the argument relies on other green technologies following a similar curve, which would make the transition easier. II is assumed.
3. UPSC's key accepts both. **Answer (c).**

### Sources
- [Lesson: Reading comprehension](/lessons/reading-comprehension)

## Q5 | mcq | Quantitative aptitude · factors | c | m=2.5 neg=0.83
A natural number $N$ can be written as $N = p + q + r$, where $p, q, r$ are distinct factors of $N$. How many numbers below 50 have this property?
- 6
- 7
- 8
- 9

### Method 1: Shortcut, the halves, thirds and sixths
1. If $N$ is a multiple of 6, then $N/2 + N/3 + N/6 = N$, and these are three distinct factors.
2. Conversely, three distinct factors $N/a + N/b + N/c$ with $a < b < c$ sum to $N$ only when $1/a + 1/b + 1/c = 1$ with distinct $a, b, c$, whose only solution is $2, 3, 6$. So $N$ must be a multiple of 6.
3. Multiples of 6 below 50: 6, 12, 18, 24, 30, 36, 42, 48. That is 8. **Answer (c).**

### Check it by computer
```python
from itertools import combinations
good = [N for N in range(1, 50) if any(sum(c) == N for c in combinations([d for d in range(1, N + 1) if N % d == 0], 3))]
print(good, len(good))  # 8 numbers
```

### Sources
- [Lesson: Number systems](/lessons/number-systems)

## Q6 | mcq | Quantitative aptitude · primes | d | m=2.5 neg=0.83
Three prime numbers $p, q, r$, each less than 20, satisfy $p - q = q - r$. How many distinct values can $p + q + r$ take?
- 4
- 5
- 6
- More than 6

### Method 1: Shortcut, the sum is $3q$, and $p = q = r$ is allowed
1. $p - q = q - r$ means $p + r = 2q$, so $p + q + r = 3q$. The number of sums equals the number of possible middle primes $q$.
2. The primes need not be distinct, so $p = q = r$ works for every prime below 20: $q$ can be 2, 3, 5, 7, 11, 13, 17 or 19.
3. That gives 8 sums (6, 9, 15, 21, 33, 39, 51, 57), more than 6. **Answer (d).**
4. Trap: if you insist on three different primes, only $q = 5, 7, 11, 13$ work (for example 3, 5, 7 and 7, 13, 19), giving 4 sums, option (a). The question does not say "distinct", and UPSC's key counts the equal case.

### Check it by computer
```python
P = [p for p in range(2, 20) if all(p % d for d in range(2, p))]
print(sorted({p + q + r for p in P for q in P for r in P if p - q == q - r}))  # 8 values
```

### Sources
- [Lesson: Number theory and congruences](/lessons/number-theory-congruences)

## Q7 | mcq | Quantitative aptitude · unit fractions | c | m=2.5 neg=0.83
$p, q, r$ are natural numbers, not necessarily distinct, with $\frac1p + \frac1q + \frac1r = 1$. How many possible values does $p + q + r$ have?
- None
- One
- Three
- More than three

### Method 1: Shortcut, the smallest of the three is 2 or 3
1. Let $p \le q \le r$. Then $1 \le 3/p$, so $p \le 3$; and $p = 1$ is impossible, so $p = 2$ or $3$.
2. $p = 3$: then $1/q + 1/r = 2/3$ with $q \ge 3$, giving $q = r = 3$. Sum 9.
3. $p = 2$: $1/q + 1/r = 1/2$ gives $(q, r) = (3, 6)$ or $(4, 4)$. Sums 11 and 10.
4. Three triples, three different sums: 9, 10, 11. **Answer (c).**

### Check it by computer
```python
from fractions import Fraction as F
s = {tuple(sorted((p, q, r))) for p in range(1, 13) for q in range(1, 13) for r in range(1, 13) if F(1, p) + F(1, q) + F(1, r) == 1}
print(s, {sum(t) for t in s})
```

### Sources
- [Lesson: Number systems](/lessons/number-systems)

## Q8 | mcq | Reasoning · sequences | b | m=2.5 neg=0.83
What comes at X and Y in the sequence: January, January, December, October, X, March, October, Y, September?
- July, May
- July, April
- June, May
- June, April

### Method 1: Shortcut, count the months jumped
1. January to January is a jump of 12 months, January to December 11, December to October 10. The jumps fall by one each time.
2. Next jump 9: October + 9 months = July (X). Check: July + 8 = March, March + 7 = October.
3. October + 6 = April (Y), and April + 5 = September, which matches. **Answer (b).**

### Sources
- [Lesson: Sequences and series](/lessons/sequences-and-series)

## Q9 | mcq | Quantitative aptitude · speed and rate | d | m=2.5 neg=0.83
Team X scored $N$ runs in 20 overs. Team Y tied the score in 10% fewer overs. Had Y's average run rate been 50% higher, the scores would have been tied in 12 overs. How many runs did X score?
- 72
- 144
- 216
- Cannot be determined

### Method 1: Shortcut, the extra fact is automatically true
1. Y took 18 overs, so its rate was $N/18$ runs per over.
2. A rate 50% higher is $1.5N/18 = N/12$, which reaches $N$ in exactly 12 overs, whatever $N$ is.
3. The third sentence adds no information, so $N$ is not fixed. **Answer (d).**
4. Trap: 144 and 216 are multiples of 18 and 12 that look tidy, but any $N$ fits.

### Sources
- [Lesson: Time, speed and distance](/lessons/time-speed-distance)

## Q10 | mcq | Quantitative aptitude · percentages | a | m=2.5 neg=0.83
The price $p$ of a commodity is raised by $k\%$, then cut by $k\%$, raised again by $k\%$ and cut again by $k\%$, giving the new price $q$. Which relation holds?
- $p(10^4 - k^2)^2 = q \times 10^8$
- $p(10^4 - k^2)^2 = q \times 10^4$
- $p(10^4 - k^2) = q \times 10^4$
- $p(10^4 - k^2) = q \times 10^8$

### Method 1: Shortcut, pair each rise with a fall
1. One rise and one fall multiply the price by $\left(1 + \frac{k}{100}\right)\left(1 - \frac{k}{100}\right) = \frac{10^4 - k^2}{10^4}$.
2. Two such pairs: $q = p\left(\frac{10^4 - k^2}{10^4}\right)^2 = \frac{p(10^4 - k^2)^2}{10^8}$.
3. So $p(10^4 - k^2)^2 = q \times 10^8$. **Answer (a).**
4. (b) forgets to square the $10^4$; (c) and (d) use only one pair.

### Check it by computer
```python
p, k = 1000, 20
q = p * 1.2 * 0.8 * 1.2 * 0.8
print(abs(p * (10**4 - k**2)**2 - q * 10**8) < 1e-3)  # True
```

### Sources
- [Lesson: Ratios, mixtures and averages](/lessons/ratios-mixtures-averages)

## Q11 | mcq | Comprehension · main idea | d | m=2.5 neg=0.83
**Passage (Q11 and Q12), summarised.** Each Indian State faces its own mix of warming impacts and has its own chances to cut emissions, depending on its natural resources. Coastal States must protect their shores from sea-level rise; drier districts must prepare for erratic monsoon rain; Himalayan regions have their own problems; parts of peninsular India and offshore areas are good for wind power. Clear, sustainable goals must take these differences into account.

Which statement best reflects the most logical, rational and practical message?
- Climate mitigation and adaptation are essentially the responsibility of each State.
- India is too diverse to implement any effective climate strategy.
- It is basically the Union Government's job to implement climate plans and ensure net-zero emissions.
- India needs effective climate mitigation and adaptation strategies drawn up at the State or regional level.

### Method 1: Shortcut, diversity of needs implies local plans
1. The passage lists region-by-region differences and ends by saying goals must account for them: plans must be tailored by region.
2. (d) says exactly that.
3. (a) shifts the whole burden to States ("essentially"), which the passage does not say; (b) is defeatist; (c) is the opposite of the passage's local focus. **Answer (d).**

### Sources
- [Lesson: Reading comprehension](/lessons/reading-comprehension)
- [Lesson: Environment and ecology](/lessons/environment-and-ecology)

## Q12 | mcq | Comprehension · assumptions | a | m=2.5 neg=0.83
Same passage as Q11 (State-level climate challenges). Which assumptions are valid? I. Green energy production can be linked with climate mitigation and adaptation strategies. II. Climate change hits coastal and mountain regions much more severely than other regions.
- I only
- II only
- Both I and II
- Neither I nor II

### Method 1: Shortcut, separate "different" from "more severe"
1. The passage treats wind-power potential as one of a State's opportunities within its climate goals, so it takes for granted that green energy fits into climate strategy. I is assumed.
2. The passage says regions face different problems, not that coasts and mountains suffer more; drier districts are listed too. II compares severity, which the passage never does.
3. **Answer (a).**

### Sources
- [Lesson: Reading comprehension](/lessons/reading-comprehension)

## Q13 | mcq | Comprehension · main idea | d | m=2.5 neg=0.83
**Passage (Q13 and Q14), summarised.** If social inequality is India's most acutely felt social problem, then insecurity, more than poverty, is its most acutely felt economic problem. Not only those below the official poverty line but also those just above it face many insecurities: risks to wealth or health, market swings, uncertain jobs. Many government policies are meant to reduce these insecurities.

Which statement best reflects the critical message?
- India's political executive should know that poverty, social inequality and the resulting insecurity form the main social problem.
- In India, poverty is the main reason for social inequality and insecurity.
- Poverty and social inequality are so closely linked that they pose an unmanageable crisis.
- Insecurity, more than poverty, is the main economic issue that government policy must address.

### Method 1: Shortcut, the passage's own key sentence
1. The core claim is "insecurity, more than poverty", and the passage then shows why it reaches people above the poverty line and how policy targets it.
2. (d) restates that claim and adds the policy angle the passage ends on.
3. (a) merges insecurity into the "social problem", which the passage keeps separate; (b) gives poverty as the cause, which the passage does not say; (c) is alarmist. **Answer (d).**

### Sources
- [Lesson: Reading comprehension](/lessons/reading-comprehension)
- [Lesson: Indian economy](/lessons/indian-economy)

## Q14 | mcq | Comprehension · assumptions | a | m=2.5 neg=0.83
Same passage as Q13 (economic insecurity). Which assumptions are valid? I. People above the poverty line can also suffer anxiety about economic insecurity. II. Eradicating poverty can bring peace and social equality to the country.
- I only
- II only
- Both I and II
- Neither I nor II

### Method 1: Shortcut, I is in the text, II is not
1. The passage says those just above the poverty line face many insecurities; feeling those insecurities is what makes insecurity "acutely felt". I is assumed.
2. The passage never claims that ending poverty would bring peace or equality; it actually stresses that insecurity goes beyond poverty. II fails. **Answer (a).**

### Sources
- [Lesson: Reading comprehension](/lessons/reading-comprehension)

## Q15 | mcq | Reasoning · cube cutting | c | m=2.5 neg=0.83
A solid cube is painted yellow on all faces and then cut into 60 equal smaller pieces using the fewest possible cuts. I. The fewest cuts is 9. II. The number of small pieces with no painted face is 6. Which is/are correct?
- I only
- II only
- Both I and II
- Neither I nor II

### Method 1: Shortcut, split 60 as evenly as possible
1. $a$ pieces along one edge need $a - 1$ cuts. With $a \times b \times c = 60$, the cut count $a + b + c - 3$ is least when $a, b, c$ are close: $3 \times 4 \times 5$, giving $2 + 3 + 4 = 9$ cuts. I is correct.
2. Unpainted pieces form the inner block $(3-2)(4-2)(5-2) = 1 \times 2 \times 3 = 6$. II is correct. **Answer (c).**

### Check it by computer
```python
best = min((a + b + 60 // (a * b) - 3, a, b, 60 // (a * b)) for a in range(1, 61) for b in range(1, 61) if 60 % (a * b) == 0)
cuts, a, b, c = best
print(cuts, (a - 2) * (b - 2) * (c - 2))  # 9 6
```

### Sources
- [Lesson: Spatial reasoning](/lessons/spatial-reasoning)

## Q16 | mcq | Reasoning · number analogy | c | m=2.5 neg=0.83
If $7 * 24 = 25$ and $12 * 16 = 20$, what is $16 * 63$?
- 70
- 66
- 65
- 64

### Method 1: Shortcut, Pythagorean triples
1. $7^2 + 24^2 = 625 = 25^2$ and $12^2 + 16^2 = 400 = 20^2$: the rule is $a * b = \sqrt{a^2 + b^2}$.
2. $16^2 + 63^2 = 256 + 3969 = 4225 = 65^2$. **Answer (c).**

### Sources
- [Lesson: Geometry and mensuration](/lessons/geometry-and-mensuration)

## Q17 | mcq | Quantitative aptitude · percentages | b | m=2.5 neg=0.83
The petrol price rises by 10% from Rs 90 per litre. A person drives 2200 km a month in a car that gives 16 km per litre. By how many km must the monthly travel be cut to keep spending the same?
- 180 km
- 200 km
- 220 km
- 240 km

### Method 1: Shortcut, distance falls by the factor 1/1.1
1. Same spending at a price 1.1 times higher buys $1/1.1$ of the fuel, so distance becomes $2200/1.1 = 2000$ km.
2. Cut $= 2200 - 2000 = 200$ km. **Answer (b).**
3. Trap: cutting 10% of 2200 (220 km) is wrong, because a 10% price rise means a $1/11 \approx 9.1\%$ cut in fuel.

### Method 2: In rupees
1. Old spend: $2200/16 = 137.5$ litres $\times$ Rs 90 $=$ Rs 12,375.
2. New price Rs 99: $12375/99 = 125$ litres, so $125 \times 16 = 2000$ km. Cut 200 km.

### Sources
- [Lesson: Ratios, mixtures and averages](/lessons/ratios-mixtures-averages)

## Q18 | mcq | Quantitative aptitude · remainders | c | m=2.5 neg=0.83
A 4-digit number $N$ leaves remainders 1, 3, 4, 7 when divided by 3, 5, 6, 9 respectively. What is the smallest such $N$?
- 1068
- 1072
- 1078
- 1082

### Method 1: Shortcut, each remainder is 2 short of the divisor
1. $3 - 1 = 5 - 3 = 6 - 4 = 9 - 7 = 2$, so $N + 2$ is divisible by 3, 5, 6 and 9, that is by their LCM 90.
2. $N = 90k - 2$. The smallest 4-digit value: $90 \times 12 - 2 = 1078$. **Answer (c).**

### Check it by computer
```python
print(min(n for n in range(1000, 10000) if (n % 3, n % 5, n % 6, n % 9) == (1, 3, 4, 7)))  # 1078
```

### Sources
- [Lesson: Number theory and congruences](/lessons/number-theory-congruences)

## Q19 | mcq | Reasoning · inequalities | d | m=2.5 neg=0.83
I. If $A \le B > C < D > E > F \ge G = H$, then $B$ is always greater than $E$. II. If $P > Q = R \ge S = T \le U = V > W$, then $S$ is always less than $V$. Which is/are correct?
- I only
- II only
- Both I and II
- Neither I nor II

### Method 1: Shortcut, look for a sign that points the wrong way or allows equality
1. I: between $B$ and $E$ the chain reads $B > C < D > E$. The sign flips at $C$, so $B$ and $E$ cannot be compared: $B = 3, C = 1, D = 9, E = 5$ fits with $B < E$. Not always true.
2. II: $S = T \le U = V$ gives $S \le V$. Equality is allowed, so "always less than" fails.
3. **Answer (d).**

### Sources
- [Lesson: Arrangements and puzzles](/lessons/arrangements-and-puzzles)

## Q20 | mcq | Quantitative aptitude · unit digits | c | m=2.5 neg=0.83
What is the unit digit of $1 \times 3 \times 5 \times 7 \times 9 \times \cdots \times 999$?
- 1
- 3
- 5
- 9

### Method 1: Shortcut, an odd multiple of 5 ends in 5
1. The product contains the factor 5 and no factor 2, so it is an odd multiple of 5.
2. Every odd multiple of 5 ends in 5. **Answer (c).**

### Check it by computer
```python
p = 1
for k in range(1, 1000, 2):
    p = p * k % 10
print(p)  # 5
```

### Sources
- [Lesson: Number systems](/lessons/number-systems)

## Q21 | mcq | Comprehension · inference | a | m=2.5 neg=0.83
**Passage (Q21 and Q22), summarised.** Since independence, Indian agriculture has never had a sustained phase of high growth, unlike the rest of the economy. Its best decadal growth rate (compound annual) was 3.5%, in the 1980s; after that spurt it slipped into relative stagnation. Non-agricultural growth, by contrast, rose steadily from the 1980s through the 2000s.

Which statement best reflects a corollary of the passage?
- The benefits of economic reforms reach agriculture more slowly than other sectors.
- The Green Revolution was less useful to India than expected.
- India lagged behind other countries in adopting mechanised, modern farming.
- Rural-to-urban migration caused agriculture to stagnate.

### Method 1: Shortcut, line up the dates
1. Non-farm growth kept rising in the 1990s and 2000s, the reform years, while farming stagnated after the 1980s.
2. A natural corollary is that reform-era gains reached agriculture more slowly than other sectors: option (a).
3. (b), (c) and (d) each name a cause (Green Revolution, mechanisation, migration) that the passage never mentions. **Answer (a).**

### Sources
- [Lesson: Reading comprehension](/lessons/reading-comprehension)
- [Lesson: Indian economy](/lessons/indian-economy)

## Q22 | mcq | Comprehension · assumptions | d | m=2.5 neg=0.83
Same passage as Q21 (farm and non-farm growth). The widening gap between farm and non-farm fortunes could have been contained by: I. large-scale cultivation of commercial crops and viable corporate farming; II. free insurance for all crops and heavy subsidies on seeds, fertiliser, electricity and machinery, on a par with developed countries. Which assumptions are valid?
- I only
- II only
- Both I and II
- Neither I nor II

### Method 1: Shortcut, the passage reports, it does not prescribe
1. The passage only describes growth rates; it offers no cause and no remedy.
2. Both I and II are policy prescriptions that nothing in the passage depends on. **Answer (d).**

### Sources
- [Lesson: Reading comprehension](/lessons/reading-comprehension)

## Q23 | mcq | Comprehension · main idea | a | m=2.5 neg=0.83
**Passage (Q23 and Q24), summarised.** In India handlooms are tied to a culture that keeps tradition alive, and this link gave the State its reason to support the sector. But the idea of tradition as one single, linear thing is now strongly contested: the dominant accounts of culture are seen as the histories of particular groups, and identities that were sidelined, sometimes by force, now claim their place. So when handloom is promoted as a "traditional" industry, it is no surprise that many people turn away from it.

Which statement best reflects the most logical and rational message?
- The handloom industry should be freed from a narrow narrative tied only to preserving cultural heritage.
- Continued State support for handlooms preserves some of India's celebrated art forms and older traditions.
- Household handloom units should be modernised into an economically viable, organised industry.
- Handloom products should give way to machine-made designer products to become popular.

### Method 1: Shortcut, follow the "so" at the end
1. The passage's last step: the "tradition" label makes many people ignore handloom. The fix the author points to is a different framing.
2. (a) says the sector must be freed from the narrow heritage narrative.
3. (b) defends the very framing the author questions; (c) and (d) are about production methods, which the passage never discusses. **Answer (a).**

### Sources
- [Lesson: Reading comprehension](/lessons/reading-comprehension)

## Q24 | mcq | Comprehension · assumptions | d | m=2.5 neg=0.83
Same passage as Q23 (handlooms and tradition). Which assumptions are valid? I. The State should have no involvement at all in the handloom sector. II. Handloom products have lost their appeal in a fast-changing modern world.
- I only
- II only
- Both I and II
- Neither I nor II

### Method 1: Shortcut, the passage questions the reason, not the product or the State
1. The author questions the basis of State support (tradition), not State involvement as such. I is too strong.
2. The passage blames people's indifference on the contested "tradition" framing, not on the products losing appeal. II fails. **Answer (d).**

### Sources
- [Lesson: Reading comprehension](/lessons/reading-comprehension)

## Q25 | mcq | Quantitative aptitude · divisibility | c | m=2.5 neg=0.83
Among the first 100 natural numbers, how many are divisible by none of 2, 3, 5, 7 and 9?
- 20
- 21
- 22
- 23

### Method 1: Shortcut, 1 plus the primes from 11 to 97
1. Divisibility by 9 implies divisibility by 3, so only 2, 3, 5, 7 matter.
2. A number up to 100 with no prime factor up to 7 is either 1 or a prime above 7 (any composite would need a factor at most $\sqrt{100} = 10$).
3. There are 25 primes up to 100; removing 2, 3, 5, 7 leaves 21. Adding the number 1 gives 22. **Answer (c).**

### Method 2: Inclusion and exclusion
1. Numbers up to 100 divisible by at least one of 2, 3, 5, 7: $50 + 33 + 20 + 14 - 16 - 10 - 7 - 6 - 4 - 2 + 3 + 2 + 1 + 0 - 0 = 78$.
2. $100 - 78 = 22$.

### Check it by computer
```python
print(sum(1 for n in range(1, 101) if all(n % d for d in (2, 3, 5, 7, 9))))  # 22
```

### Sources
- [Lesson: Number theory and congruences](/lessons/number-theory-congruences)

## Q26 | mcq | Quantitative aptitude · inequalities | d | m=2.5 neg=0.83
Given $4 \le x \le 8$ and $2 \le y \le 7$, what is the ratio of the maximum of $(x + y)$ to the minimum of $(x - y)$?
- 6
- $\frac{15}{2}$
- $-\frac{15}{2}$
- None of the above

### Method 1: Shortcut, push each variable to the right end
1. Maximum of $x + y$: both largest, $8 + 7 = 15$.
2. Minimum of $x - y$: $x$ smallest and $y$ largest, $4 - 7 = -3$.
3. Ratio $15 / (-3) = -5$, which is not listed. **Answer (d).**
4. Trap: using $4 - 2 = 2$ as the "minimum" of $x - y$ gives $15/2$.

### Sources
- [Lesson: Equations, inequalities and functions](/lessons/equations-inequalities-functions)

## Q27 | mcq | Quantitative aptitude · primes | b | m=2.5 neg=0.83
$p$ and $k$ are primes and $p^2 + k$ is a prime less than 30. How many values can $k$ take?
- 4
- 5
- 6
- 7

### Method 1: Shortcut, parity forces one of them to be 2
1. If $p$ and $k$ are both odd, $p^2 + k$ is even and above 2, so not prime. One of them is 2.
2. $p = 2$: $4 + k$ prime and below 30 gives $k = 3, 7, 13, 19$ (sums 7, 11, 17, 23).
3. $k = 2$: $p^2 + 2$ prime and below 30 gives $p = 3$ (sum 11); $p = 5$ gives 27, not prime.
4. Possible $k$: 2, 3, 7, 13, 19, five values. **Answer (b).**

### Check it by computer
```python
isp = lambda n: n > 1 and all(n % d for d in range(2, int(n**0.5) + 1))
print(sorted({k for p in range(2, 30) for k in range(2, 30) if isp(p) and isp(k) and isp(p*p + k) and p*p + k < 30}))
```

### Sources
- [Lesson: Number theory and congruences](/lessons/number-theory-congruences)

## Q28 | mcq | Quantitative aptitude · HCF and LCM | d | m=2.5 neg=0.83
There are $n$ sets, each of exactly three positive integers, whose LCM is 1001 and whose HCF is 1. What is $n$?
- 6
- 7
- 8
- More than 8

### Method 1: Shortcut, a few sets already pass 8
1. $1001 = 7 \times 11 \times 13$, so every number is a divisor of 1001; each prime must appear in at least one number (LCM) but not in all three (HCF 1).
2. Easy sets: $\{1, 7, 143\}$, $\{1, 11, 91\}$, $\{1, 13, 77\}$, $\{7, 11, 13\}$, $\{1, 1, 1001\}$, $\{1, 7, 1001\}$, $\{7, 11, 1001\}$, $\{77, 91, 143\}$, $\{1, 77, 91\}$, ... already more than 8.
3. A full count gives 32 sets of three different numbers (40 if a number may repeat). Either way, more than 8. **Answer (d).**

### Check it by computer
```python
from math import gcd, lcm
from itertools import combinations_with_replacement as cwr
D = [d for d in range(1, 1002) if 1001 % d == 0]
t = [c for c in cwr(D, 3) if lcm(*c) == 1001 and gcd(*c) == 1]
print(len(t), len([c for c in t if len(set(c)) == 3]))  # 40 32
```

### Sources
- [Lesson: Number theory and congruences](/lessons/number-theory-congruences)

## Q29 | mcq | Quantitative aptitude · digit puzzles | b | m=2.5 neg=0.83
PQR and PPT are 3-digit numbers and PS is a 2-digit number, where P, Q, R, S, T are distinct non-zero digits, and $PQR - PS = PPT$. If $Q = 3$ and $T < 6$, how many values of the pair $(R, S)$ are possible?
- 2
- 3
- 4
- More than 4

### Method 1: Shortcut, write in place values
1. $(100P + 30 + R) - (10P + S) = 110P + T$ simplifies to $30 + R - S = 20P + T$.
2. $R - S$ lies between $-8$ and $8$, so $20P + T$ lies between 22 and 38: $P = 1$, and then $S - R = 10 - T$.
3. $T < 6$, non-zero, not 1 or 3: $T = 2, 4, 5$. $T = 2$: $S - R = 8$ needs $(1, 9)$, but 1 is $P$. $T = 4$: $(R, S) = (2, 8)$ (the pair $(3, 9)$ uses $Q$). $T = 5$: $(2, 7)$ and $(4, 9)$ (the others clash with 1 or 3).
4. Three pairs. **Answer (b).**

### Check it by computer
```python
from itertools import permutations
print([(R, S) for P, R, S, T in permutations([1, 2, 4, 5, 6, 7, 8, 9], 4) if 100*P + 30 + R - (10*P + S) == 110*P + T and T < 6])
```

### Sources
- [Lesson: Number systems](/lessons/number-systems)

## Q30 | mcq | Reasoning · letter series | c | m=2.5 neg=0.83
The sequence AB_CC_A_BCCC_BBC_C follows a pattern. Which letters, in order, fill the five blanks?
- B, C, B, C, A
- A, C, B, C, A
- B, C, B, A, C
- C, B, B, A, C

### Method 1: Shortcut, find the repeating block
1. The sequence has 18 places; try a block of 6 that starts AB and repeats three times.
2. Filling B, C, B, A, C gives ABBCCC ABBCCC ABBCCC, a clean repeat.
3. (a) gives ABBCCC ABBCCC CBBCAC, which breaks the block in the last third; (b) and (d) break it in the first third. **Answer (c).**

### Check it by computer
```python
s = "AB_CC_A_BCCC_BBC_C"
for opt in ["BCBCA", "ACBCA", "BCBAC", "CBBAC"]:
    it = iter(opt); f = "".join(next(it) if ch == "_" else ch for ch in s)
    print(opt, f, f == f[:6] * 3)
```

### Sources
- [Lesson: Sequences and series](/lessons/sequences-and-series)

## Q31 | mcq | Comprehension · main idea | d | m=2.5 neg=0.83
**Passage (Q31 and Q32), summarised.** Regrettably, teaching and learning in India have long been geared to examinations. The new demands of society and of future work need critical and independent thinking, learning by doing, looking at one issue from several disciplines, building arguments on evidence, and reflection and clear expression. Higher education should be neither a servant of government policy nor a passive follower of public mood; it is about how to think, not what to think. Teaching has to be reinvented.

Which statement best reflects the central idea?
- India lacks the resources to promote quality education in its universities.
- Institutions of higher learning should not be under government control.
- The classroom approach to higher education should be done away with.
- The classroom needs to be reimagined and teaching reinvented.

### Method 1: Shortcut, the last line is the thesis
1. Everything builds to "teaching has to be reinvented"; (d) restates it.
2. (a) brings in money, never mentioned. (b) overreads "not a servant of government policy" as a demand to end government control. (c) is an extreme the passage never suggests. **Answer (d).**

### Sources
- [Lesson: Reading comprehension](/lessons/reading-comprehension)

## Q32 | mcq | Comprehension · assumptions | a | m=2.5 neg=0.83
Same passage as Q31 (reinventing teaching). Which assumptions are valid? I. Higher education keeps changing and must keep pace with developments in every sphere of society. II. Not enough money is allotted to higher education in India.
- I only
- II only
- Both I and II
- Neither I nor II

### Method 1: Shortcut, the "new demands" line carries I
1. The call to reinvent teaching because society and work now demand new skills assumes that higher education must change with society. I is valid.
2. Funding is never discussed, so II is not assumed. **Answer (a).**

### Sources
- [Lesson: Reading comprehension](/lessons/reading-comprehension)

## Q33 | mcq | Comprehension · main idea | b | m=2.5 neg=0.83
**Passage (Q33 and Q34), summarised.** Where population growth is unequal, food production and use are even more unequal. Richer societies eat more animal products, so a growing share of staples such as grains and pulses, which could feed people directly, is fed to poultry and large farm animals. This conversion is very inefficient: only 16% of the calories fed to chickens come back as food, and only 5 to 7% for large animals fattened on grain before slaughter.

Which statement best reflects the crux of the passage?
- Public policy must urgently encourage cereal-based diets in richer societies.
- Animal-based food is far less efficient than plant-based food in production and use.
- Plant protein should replace animal protein in daily diets.
- Unequal food production and consumption is unavoidable in any fast-changing society.

### Method 1: Shortcut, the numbers make the point
1. The passage's evidence (16%, 5 to 7%) is all about how wasteful the plant-to-animal conversion is: option (b).
2. (a) and (c) are policy or diet prescriptions the author does not make. (d) misreads the opening sentence as a claim of inevitability. **Answer (b).**

### Sources
- [Lesson: Reading comprehension](/lessons/reading-comprehension)
- [Lesson: Ecology](/lessons/ecology)

## Q34 | mcq | Comprehension · assumptions | b | m=2.5 neg=0.83
Same passage as Q33 (feeding grain to animals). Which assumptions are valid? I. Food manufacturing and processing industries in every country should align their aims and processes with changing social needs. II. Richer societies tend to lose a large number of food calories because they use their farm produce indirectly.
- I only
- II only
- Both I and II
- Neither I nor II

### Method 1: Shortcut, II is the passage in other words
1. Richer societies route grain through animals, and most calories are lost in the process: that is II.
2. Food industries are never mentioned, and I is a recommendation, not something the argument rests on. **Answer (b).**

### Sources
- [Lesson: Reading comprehension](/lessons/reading-comprehension)

## Q35 | mcq | Quantitative aptitude · prime factors | b | m=2.5 neg=0.83
What is the largest $n$ for which $7 \times 343 \times 385 \times 1000 \times 2401 \times 77777$ is divisible by $35^n$?
- 3
- 4
- 5
- 7

### Method 1: Shortcut, count the scarcer prime
1. $35 = 5 \times 7$. Count 5s: only $385 = 5 \times 7 \times 11$ (one) and $1000 = 2^3 5^3$ (three). Total four.
2. Count 7s: $7$ (1), $343 = 7^3$ (3), $385$ (1), $2401 = 7^4$ (4), $77777 = 7 \times 11111$ (1). Total ten.
3. $n$ is limited by the 5s: $n = 4$. **Answer (b).**

### Check it by computer
```python
N = 7 * 343 * 385 * 1000 * 2401 * 77777
n = 0
while N % 35**(n + 1) == 0:
    n += 1
print(n)  # 4
```

### Sources
- [Lesson: Number theory and congruences](/lessons/number-theory-congruences)

## Q36 | mcq | Reasoning · number series | b | m=2.5 neg=0.83
Find X in the series 24, X, 12, 18, 36, 90.
- 18
- 12
- 9
- 6

### Method 1: Shortcut, the multiplier grows by 0.5
1. From the right: $90/36 = 2.5$, $36/18 = 2$, $18/12 = 1.5$. The multipliers rise by 0.5.
2. So the earlier multipliers are 1 and 0.5: $X \times 1 = 12$ and $24 \times 0.5 = 12 = X$. Both agree. **Answer (b).**

### Sources
- [Lesson: Sequences and series](/lessons/sequences-and-series)

## Q37 | mcq | Quantitative aptitude · circular motion | b | m=2.5 neg=0.83
P and Q start walking at 5:00 a.m. from the same point on a circular track in opposite directions, P at 5 rounds per hour and Q at 3 rounds per hour. How many times do they cross each other between 5:20 a.m. and 7:00 a.m.?
- 12
- 13
- 14
- 15

### Method 1: Shortcut, together they cover 8 rounds an hour
1. Walking in opposite directions, they meet each time their combined distance grows by one round: every $60/8 = 7.5$ minutes, at 5:07.5, 5:15, 5:22.5, and so on.
2. Meetings fall at $7.5k$ minutes after 5:00. Between 20 and 120 minutes: $k = 3$ (22.5 min) up to $k = 15$ (112.5 min), which is 13 meetings.
3. The 16th meeting is at exactly 7:00; "between" leaves it out, and UPSC's key agrees. **Answer (b).**

### Check it by computer
```python
print(sum(1 for k in range(1, 40) if 20 < 7.5 * k < 120))  # 13
```

### Sources
- [Lesson: Time, speed and distance](/lessons/time-speed-distance)

## Q38 | mcq | Reasoning · symbol substitution | b | m=2.5 neg=0.83
P means +, Q means −, R means × and S means ÷. Which order of symbols makes $60 \_ 15 \_ 3 \_ 20 \_ 4 = 20$ true?
- SPRQ
- QRPS
- QRSP
- SPQR

### Method 1: Shortcut, try the option that uses × early
1. QRPS gives $60 - 15 \times 3 + 20 \div 4 = 60 - 45 + 5 = 20$. True.
2. Check the rest: SPRQ gives $4 + 60 - 4 = 60$; QRSP gives $60 - 2.25 + 4 = 61.75$; SPQR gives $4 + 3 - 80 = -73$. **Answer (b).**

### Check it by computer
```python
for code in ["SPRQ", "QRPS", "QRSP", "SPQR"]:
    ops = [{"P": "+", "Q": "-", "R": "*", "S": "/"}[c] for c in code]
    print(code, eval("60{}15{}3{}20{}4".format(*ops)))
```

### Sources
- [Lesson: Arrangements and puzzles](/lessons/arrangements-and-puzzles)

## Q39 | mcq | Quantitative aptitude · relative speed | c | m=2.5 neg=0.83
A tram overtakes X and Y, who walk in its direction at 3 km/h and 4 km/h. It passes X completely in 8 seconds and Y in 9 seconds. How long is the tram?
- 15 m
- 18 m
- 20 m
- 24 m

### Method 1: Shortcut, equal lengths from two relative speeds
1. Let the tram's speed be $v$ km/h. Length $= (v - 3) \times 8 = (v - 4) \times 9$ (in km/h times seconds).
2. $8v - 24 = 9v - 36$, so $v = 12$ km/h.
3. Length $= 9 \text{ km/h} \times 8 \text{ s} = 9 \times \frac{5}{18} \times 8 = 20$ m. **Answer (c).**

### Sources
- [Lesson: Time, speed and distance](/lessons/time-speed-distance)

## Q40 | mcq | Quantitative aptitude · squares | b | m=2.5 neg=0.83
If $N^2 = 12345678987654321$, how many digits does $N$ have?
- 8
- 9
- 10
- 11

### Method 1: Shortcut, repunit squares
1. $11^2 = 121$, $111^2 = 12321$, and in general a number of $k$ ones squares to $123\ldots k \ldots 321$ (for $k \le 9$).
2. The square climbs to 9, so $N = 111111111$, which has 9 digits. **Answer (b).**

### Method 2: Count digits of the square
1. $N^2$ has 17 digits, so $10^{16} \le N^2 < 10^{17}$ and $10^8 \le N < 10^{8.5}$: $N$ has 9 digits.

### Check it by computer
```python
from math import isqrt
n = isqrt(12345678987654321)
print(n, n * n == 12345678987654321, len(str(n)))
```

### Sources
- [Lesson: Number systems](/lessons/number-systems)

## Q41 | mcq | Comprehension · main idea | b | m=2.5 neg=0.83
**Passage (Q41 and Q42), summarised.** Many countries have pledged to reach net-zero carbon emissions within about 30 years, which means household emissions must fall almost to zero. A leading climate scientist estimates that at best half of that cut can come from the demand side, that is, from changes in how individuals and households behave. Even that half needs companies and governments to offer more incentives, through supply-side investment that makes low-carbon choices cheaper and easier to get.

Which statement best reflects the central idea?
- Net-zero carbon can be reached only by cutting household emissions.
- People can be led to low-carbon behaviour by giving them incentives.
- Low-carbon technologies can make goods and services cheaper for people.
- Manufacturers using low-carbon technology should get subsidies.

### Method 1: Shortcut, behaviour plus incentives
1. The passage's chain: household behaviour must change, and it will change only with incentives from firms and governments. That is (b).
2. (a) is too absolute ("only"); the passage says at best half comes from households. (c) is a supporting detail, not the point. (d) is a specific policy the passage never proposes. **Answer (b).**

### Sources
- [Lesson: Reading comprehension](/lessons/reading-comprehension)
- [Lesson: Environment and ecology](/lessons/environment-and-ecology)

## Q42 | mcq | Comprehension · assumptions | a | m=2.5 neg=0.83
Same passage as Q41 (net zero and household behaviour). Which assumptions are valid? I. Supply-side investment by companies can lead people to low-carbon behaviour. II. People cannot adopt low-carbon behaviour at all without the involvement of governments and companies.
- I only
- II only
- Both I and II
- Neither I nor II

### Method 1: Shortcut, I is the mechanism, II is an overstatement
1. The passage expects supply-side investment (cheaper, more available options) to drive the demand-side change. I is assumed.
2. II says people cannot change at all without help. The passage only says incentives are needed to reach even half the target; it does not rule out any change without them. **Answer (a).**

### Sources
- [Lesson: Reading comprehension](/lessons/reading-comprehension)

## Q43 | mcq | Comprehension · main idea | c | m=2.5 neg=0.83
**Passage (Q43 and Q44), summarised.** In 50 years world use of raw materials has nearly quadrupled, to over 100 billion tonnes a year, yet less than 9% is reused. Old vehicle batteries hold lithium, cobalt, manganese and nickel, which are costly and hard to source; their supply chains are long and complex, and buyers carry extra risk because suppliers often have poor environmental and labour standards. Reuse makes sense: spent batteries should go back to factories where their parts are recovered to make new batteries.

Which statement best reflects the most logical, rational and practical message?
- A green economy cannot be achieved without reusing critical minerals.
- Every sector of the economy should immediately adopt reuse of materials.
- A circular economy can benefit sustainable growth.
- Circular use of materials is the only way some industries can survive.

### Method 1: Shortcut, reject the absolute words
1. The passage argues that reusing battery materials is sensible: a case for a circular economy, put modestly.
2. (a) "cannot be achieved without", (b) "every sector ... immediately" and (d) "only way" all go beyond the passage.
3. (c) states the message without overreaching. **Answer (c).**

### Sources
- [Lesson: Reading comprehension](/lessons/reading-comprehension)
- [Wikipedia: Circular economy](https://en.wikipedia.org/wiki/Circular_economy)

## Q44 | mcq | Comprehension · assumptions | b | m=2.5 neg=0.83
Same passage as Q43 (reusing battery materials). Which assumptions are valid? I. Automobile factories are examples of the circular economy. II. Economic growth is compatible with circular use of mineral resources.
- I only
- II only
- Both I and II
- Neither I nor II

### Method 1: Shortcut, recommendation versus description
1. The passage recommends that spent batteries go back to factories; it does not say automobile factories already work circularly. I is not assumed.
2. The author wants material use (which has grown with the economy) to continue through reuse, which takes for granted that growth and circular use can go together. II is assumed. **Answer (b).**

### Sources
- [Lesson: Reading comprehension](/lessons/reading-comprehension)

## Q45 | mcq | Quantitative aptitude · pipes and cisterns | d | m=2.5 neg=0.83
Group X (20 pipes) fills 70% of a tank in 14 minutes; group Y (10 pipes) fills $\frac38$ of it in 6 minutes; group Z (16 pipes) empties 50% of it in 20 minutes. With half of X's pipes shut, half of Y's pipes open and all of Z's pipes open, how long does it take to fill 50% of the tank?
- 8 minutes
- 10 minutes
- 12 minutes
- 16 minutes

### Method 1: Shortcut, rate per pipe in percent per minute
1. One X pipe: $70 / (14 \times 20) = 0.25\%$ per minute. One Y pipe: $37.5 / (6 \times 10) = 0.625\%$. One Z pipe empties $50 / (20 \times 16) = 0.15625\%$.
2. Open now: 10 X pipes give $2.5\%$, 5 Y pipes give $3.125\%$, 16 Z pipes remove $2.5\%$. Net $3.125\%$ per minute.
3. $50 / 3.125 = 16$ minutes. **Answer (d).**

### Check it by computer
```python
x, y, z = 70 / (14 * 20), 37.5 / (6 * 10), 50 / (20 * 16)
print(50 / (10 * x + 5 * y - 16 * z))  # 16.0
```

### Sources
- [Lesson: Time and work](/lessons/time-and-work)

## Q46 | mcq | Quantitative aptitude · remainders | c | m=2.5 neg=0.83
For a natural number $n$, how many different remainders can $1^n + 2^n$ leave on division by 4?
- 0
- 1
- 2
- 3

### Method 1: Shortcut, $n = 1$ is the odd one out
1. $n = 1$: $1 + 2 = 3$, remainder 3.
2. $n \ge 2$: $2^n$ is a multiple of 4, so $1 + 2^n$ leaves remainder 1.
3. Two remainders, 1 and 3. **Answer (c).**

### Check it by computer
```python
print({(1 + 2**n) % 4 for n in range(1, 60)})  # {1, 3}
```

### Sources
- [Lesson: Number theory and congruences](/lessons/number-theory-congruences)

## Q47 | mcq | Quantitative aptitude · HCF | c | m=2.5 neg=0.83
P is a three-digit number QQQ (one digit repeated). What is the HCF of P and 481?
- 1
- 13
- 37
- 481

### Method 1: Shortcut, factor both
1. $QQQ = 111 \times Q = 3 \times 37 \times Q$, with $Q$ from 1 to 9; $481 = 13 \times 37$.
2. 37 is always shared, and 13 never divides a single digit. HCF $= 37$. **Answer (c).**

### Check it by computer
```python
from math import gcd
print({gcd(111 * q, 481) for q in range(1, 10)})  # {37}
```

### Sources
- [Lesson: Number theory and congruences](/lessons/number-theory-congruences)

## Q48 | mcq | Quantitative aptitude · digit counting | d | m=2.5 neg=0.83
Writing the natural numbers one after another gives 123456789101112... What is the 489th digit?
- 0
- 3
- 6
- 9

### Method 1: Shortcut, count digits by block
1. 1 to 9 use 9 digits; 10 to 99 use 180 digits. Total 189.
2. $489 - 189 = 300$ digits remain, which is exactly 100 three-digit numbers: 100 to 199.
3. The 489th digit is the last digit of 199, which is 9. **Answer (d).**

### Check it by computer
```python
print("".join(map(str, range(1, 300)))[488])  # 9
```

### Sources
- [Lesson: Number systems](/lessons/number-systems)

## Q49 | mcq | Reasoning · truth and lies | d | m=2.5 neg=0.83
A phone is stolen; exactly one of P, Q and R did it. P: "I did not steal it; Q did." Q: "R did not steal it; I did not steal it." R: "I did not steal it; I do not know who did." Who stole the phone?
- P
- Q
- R
- Cannot be concluded

### Method 1: Shortcut, nothing says who tells the truth
1. The puzzle gives no rule about who is truthful, so the thief, whoever it is, may simply be lying. Each of P, Q, R fits some pattern of true and false statements.
2. Even assuming the two innocent people tell the truth: if P is the thief, Q's and R's words hold; if Q is the thief, P's and R's words hold. Two suspects remain.
3. The thief cannot be fixed. **Answer (d).**

### Sources
- [Lesson: Propositional and first-order logic](/lessons/propositional-and-first-order-logic)

## Q50 | mcq | Reasoning · tournaments | c | m=2.5 neg=0.83
Teams P, Q and R each play the other two once (win 2 points, draw 1 each, loss 0). Each team scores exactly one goal in the whole tournament. Final points: P 3, Q 2, R 1. I. P and Q drew 0-0. II. R scored its goal against Q. Which is/are correct?
- I only
- II only
- Both I and II
- Neither I nor II

### Method 1: Shortcut, read the results from the points
1. P has 3 = a win and a draw; R has 1 = a draw and a loss. Q's 2 is either two draws or a win and a loss.
2. If Q won one and lost one, the draw would be P against R, P would beat Q and Q would beat R. P's single goal wins against Q, so P and R drew 0-0; then R's goal comes against Q and Q needs two goals to beat R. Impossible.
3. So Q drew both: P beat R, and P's only goal came there (1-0). P and Q drew 0-0, and Q and R drew 1-1, with R's goal against Q. Both statements hold. **Answer (c).**

### Check it by computer
```python
from itertools import product
ok = set()
for a, b, c, d, e, f in product(range(3), repeat=6):   # P-Q a:b, P-R c:d, Q-R e:f
    if a + c != 1 or b + e != 1 or d + f != 1: continue
    pts = lambda x, y: 2 if x > y else (1 if x == y else 0)
    if (pts(a, b) + pts(c, d), pts(b, a) + pts(e, f), pts(d, c) + pts(f, e)) == (3, 2, 1):
        ok.add(((a, b), (c, d), (e, f)))
print(ok)  # only P-Q 0:0, P-R 1:0, Q-R 1:1
```

### Sources
- [Lesson: Games and tournaments](/lessons/games-and-tournaments)

## Q51 | mcq | Comprehension · main idea | b | m=2.5 neg=0.83
**Passage (Q51 and Q52), summarised.** It is hard to predict how changes in climate and atmospheric chemistry will affect how common and how severe crop diseases become; some infections may spread more in every climatic zone, possibly with disastrous effects. A key reason is that centuries of selective breeding have honed the genomes of most valuable crops: they do well in today's conditions, but traits not of immediate use were bred out. This raises yields but lowers their ability to adapt, so a minor or even unknown disease could sweep through such a crop.

Which statement best reflects the central idea?
- Global climate change hurts crop productivity.
- Complete dependence on genetically honed crops risks food insecurity.
- Food security should not depend only on farm productivity.
- Genetically honed crops should be replaced by wild varieties in farming.

### Method 1: Shortcut, find the danger the passage warns about
1. The warning is that uniform, high-yield crops can be wiped out by a new disease: depending on them alone threatens food supply. That is (b).
2. (a) is too general; the passage is about disease risk, not productivity loss. (c) drifts from the passage's specific warning. (d) is a drastic remedy never proposed. **Answer (b).**

### Sources
- [Lesson: Reading comprehension](/lessons/reading-comprehension)
- [Lesson: Evolution](/lessons/evolution)

## Q52 | mcq | Comprehension · assumptions | c | m=2.5 neg=0.83
Same passage as Q51 (honed crops and disease). Which assumptions are valid? I. Global climate change can make several plant diseases move into new areas. II. Scientific knowledge of the wild relatives of today's crops would help us strengthen food security.
- I only
- II only
- Both I and II
- Neither I nor II

### Method 1: Shortcut, link each to a sentence of the passage
1. The passage fears infections becoming more common "in all climatic zones", which presumes that changing climate can carry diseases to places they did not reach before. I is assumed.
2. The problem named is that breeding removed useful traits. Wild relatives still carry such traits, so the passage's reasoning implies that knowing them would help restore adaptability and protect the food supply. UPSC's key accepts II.
3. **Answer (c).**

### Sources
- [Lesson: Reading comprehension](/lessons/reading-comprehension)

## Q53 | mcq | Comprehension · main idea | d | m=2.5 neg=0.83
**Passage (Q53 and Q54), summarised.** A good statesman, like any sensible person, learns more from opponents than from eager supporters, who may push him into disaster unless opponents point out the dangers. So a wise statesman may pray to be saved from his friends, and, though it hurts, should pray never to be without opponents, because they keep him reasonable. The unity of a free people depends on a fairly even balance of political power, which keeps the government from being arbitrary and the opposition from being revolutionary and irreconcilable.

Which statement best reflects the critical message?
- Without opposition parties, a democratic administration becomes more responsible.
- Democracy needs revolutionaries in opposition to keep the government alert.
- Rulers in a democracy need the opposition's support to survive politically.
- In a democracy the opposition is indispensable for a balance of political power and good governance.

### Method 1: Shortcut, the two halves of the passage
1. First half: opponents keep the leader sensible (good governance). Second half: balanced power keeps both sides moderate. (d) joins both.
2. (a) reverses the passage. (b) contradicts it: the passage wants the opposition not to become revolutionary. (c) confuses criticism with support. **Answer (d).**

### Sources
- [Lesson: Reading comprehension](/lessons/reading-comprehension)

## Q54 | mcq | Comprehension · assumptions | d | m=2.5 neg=0.83
Same passage as Q53 (value of opponents). Which assumptions are valid? I. A strong opposition is needed only when the head of government is indifferent. II. The more aggressive the opposition, the better the governance.
- I only
- II only
- Both I and II
- Neither I nor II

### Method 1: Shortcut, both contradict the passage
1. The passage says even a wise statesman needs opponents, so I's "only when indifferent" is wrong.
2. The passage wants a balance that stops the opposition from becoming revolutionary and irreconcilable; "more aggressive is better" is the opposite. **Answer (d).**

### Sources
- [Lesson: Reading comprehension](/lessons/reading-comprehension)

## Q55 | mcq | Reasoning · blood relations | c | m=2.5 neg=0.83
P is the brother of Q and R. S is R's mother. T is P's father. How many of these are definitely true? I. S and T are a couple. II. Q is T's son. III. T is Q's father. IV. S is P's mother. V. R is T's daughter. VI. P is S's son.
- Only two
- Only three
- Only four
- Only five

### Method 1: Shortcut, siblings share parents; genders are unknown except P's
1. P, Q, R are siblings, so S (R's mother) is mother of all three and T (P's father) is father of all three. I, III and IV follow.
2. P is a "brother", so P is male: VI is true.
3. Q's and R's genders are not given, so II (son) and V (daughter) are not certain. Four statements are definite. **Answer (c).**

### Sources
- [Lesson: Arrangements and puzzles](/lessons/arrangements-and-puzzles)

## Q56 | mcq | Reasoning · coding | a | m=2.5 neg=0.83
NO is coded 210, NOT is coded 4200 and NOTE is coded 21000. What is the code for NOTES?
- 399000
- 420000
- 440000
- 630000

### Method 1: Shortcut, multiply the alphabet positions
1. N = 14, O = 15: $14 \times 15 = 210$. Times T = 20 gives 4200; times E = 5 gives 21000.
2. NOTES adds S = 19: $21000 \times 19 = 399000$. **Answer (a).**

### Sources
- [Lesson: Arrangements and puzzles](/lessons/arrangements-and-puzzles)

## Q57 | mcq | Reasoning · coding | d | m=2.5 neg=0.83
FRANCE is coded 654321 and GERMANY is coded 9158437. What is the code for YEMEN?
- 54321
- 81913
- 71913
- 71813

### Method 1: Shortcut, letter by letter
1. From FRANCE: F6, R5, A4, N3, C2, E1. From GERMANY: G9, E1, R5, M8, A4, N3, Y7 (E, R, A, N agree with the first word).
2. YEMEN: Y7, E1, M8, E1, N3 = 71813. **Answer (d).**
3. Trap: (c) 71913 uses 9 (G) for M.

### Sources
- [Lesson: Arrangements and puzzles](/lessons/arrangements-and-puzzles)

## Q58 | mcq | Reasoning · digit puzzles | b | m=2.5 neg=0.83
PQRST is a 5-digit number with all digits distinct and $T \ne 0$. P is three times T, S is 4 more than Q, and Q is 3 more than R. How many such numbers are there?
- 3
- 4
- 5
- 6

### Method 1: Shortcut, two short chains
1. $P = 3T$ with $T \ne 0$: $(T, P) = (1, 3), (2, 6), (3, 9)$.
2. $S = Q + 4 = R + 7$, so $R \in \{0, 1, 2\}$, giving $(R, Q, S) = (0, 3, 7), (1, 4, 8), (2, 5, 9)$.
3. Combine and drop clashes: with $(1, 3)$ only $(2, 5, 9)$ works (the others reuse 3 or 1); with $(2, 6)$ both $(0, 3, 7)$ and $(1, 4, 8)$ work, $(2, 5, 9)$ reuses 2; with $(3, 9)$ only $(1, 4, 8)$ works.
4. Total 4: 35291, 63072, 64182, 94183. **Answer (b).**

### Check it by computer
```python
from itertools import permutations
print([d for d in permutations(range(10), 5) if d[0] and d[4] and d[0] == 3*d[4] and d[3] == d[1] + 4 and d[1] == d[2] + 3])
```

### Sources
- [Lesson: Number systems](/lessons/number-systems)

## Q59 | mcq | Quantitative aptitude · time and work | b | m=2.5 neg=0.83
X does one-third of a job in 6 days, Y does one-third of it in 8 days and Z does three-fourths of it in 12 days. All three work together for $n$ days; then X and Z leave and Y alone finishes the rest in $8\frac23$ days. What is $n$?
- 3
- 4
- 5
- 6

### Method 1: Shortcut, use 144 units of work
1. Whole job: X 18 days, Y 24 days, Z 16 days. Take 144 units: X 8, Y 6, Z 9 units a day, together 23.
2. Y's last $8\frac23$ days: $6 \times \frac{26}{3} = 52$ units. The rest, $144 - 52 = 92$, was done together.
3. $n = 92 / 23 = 4$. **Answer (b).**
4. Trap: misreading the last spell as 8 days gives $96/23$, not a whole number.

### Check it by computer
```python
from fractions import Fraction as F
together = F(1, 18) + F(1, 24) + F(1, 16)
print((1 - F(26, 3) / 24) / together)  # 4
```

### Sources
- [Lesson: Time and work](/lessons/time-and-work)

## Q60 | mcq | Reasoning · number series | c | m=2.5 neg=0.83
Find X in the series 1, 3, 6, 11, 18, X, 42.
- 26
- 27
- 29
- 30

### Method 1: Shortcut, the gaps are primes
1. Gaps: 2, 3, 5, 7, consecutive primes. Next gaps 11 and 13.
2. $X = 18 + 11 = 29$, and $29 + 13 = 42$ checks. **Answer (c).**

### Sources
- [Lesson: Sequences and series](/lessons/sequences-and-series)

## Q61 | mcq | Comprehension · main idea | a | m=2.5 neg=0.83
**Passage (Q61 and Q62), summarised.** No democracy has grown economically without corporate capitalism. It modernises the economy and drives the move from village to city and from farming to industry and services, which comes with growth. It creates jobs; the author holds that a country's unemployment cannot be fixed without more push to private business. Big companies can work at scale and compete at home and abroad. A strong corporate base also brings the State more revenue, which can pay for welfare of the marginalised and a more level playing field of opportunity.

Which statement best reflects the critical message?
- Corporate capitalism is important for a State's economic growth and also for democracy.
- Corporate capitalism is essential for a modern State to achieve its political goals.
- No State can ensure its economic survival for long without corporate capitalism.
- Corporate capitalism and democracy depend on each other for their continued existence.

### Method 1: Shortcut, match the opening claim and the payoff
1. The passage opens by tying democracy's growth to corporate capitalism and then lists its economic benefits, including welfare that widens opportunity. (a) covers both growth and democracy.
2. (b) shifts to "political goals"; (c) talks of any State's "survival", broader than democracies' growth; (d) adds that capitalism depends on democracy, which the passage never says. **Answer (a).**

### Sources
- [Lesson: Reading comprehension](/lessons/reading-comprehension)
- [Lesson: Indian economy](/lessons/indian-economy)

## Q62 | mcq | Comprehension · assumptions | c | m=2.5 neg=0.83
Same passage as Q61 (corporate capitalism). Which assumptions are valid? I. Corporate capitalism promotes growth of the labour force and creates more jobs. II. Poor and marginalised people benefit from corporate capitalism through a trickle-down effect.
- I only
- II only
- Both I and II
- Neither I nor II

### Method 1: Shortcut, both are links in the author's chain
1. The passage says corporate capitalism "generates jobs" and is the only fix for unemployment: I is assumed.
2. It says corporate growth raises State revenue, which is spent on the marginalised: the benefit reaches the poor indirectly, which is the trickle-down idea. II is assumed. **Answer (c).**

### Sources
- [Lesson: Reading comprehension](/lessons/reading-comprehension)

## Q63 | mcq | Comprehension · inference | c | m=2.5 neg=0.83
**Passage (one sentence), summarised.** A network of voluntary associations works as a "buffer" between the relatively powerless individual and the potentially powerful State.

Which statement best explains it?
- It stresses that the State cannot enforce its will against the opposition of certain groups within it.
- It is a cooperative body that promotes the welfare and personal growth of its members.
- It takes individuals out of isolation and gives them a chance to take part in a shared effort.
- It allows citizens to hold a variety of loyalties and allegiances.

### Method 1: Shortcut, what makes a weak individual less weak
1. A buffer protects the individual by putting something between him and the State. Associations do this by joining isolated individuals into groups that can act together: option (c).
2. (a) overstates the State's weakness; (b) describes an association's internal purpose, not the buffer role; (d) is about loyalties, not protection. **Answer (c).**

### Sources
- [Lesson: Reading comprehension](/lessons/reading-comprehension)
- [Wikipedia: Civil society](https://en.wikipedia.org/wiki/Civil_society)

## Q64 | mcq | Quantitative aptitude · number of factors | c | m=2.5 neg=0.83
I. Some natural number, when increased by 50%, keeps the same number of factors. II. Some natural number, when increased by 150%, keeps the same number of factors. Which is/are correct?
- I only
- II only
- Both I and II
- Neither I nor II

### Method 1: Shortcut, one example each
1. I: 12 increased by 50% is 18. $12 = 2^2 \cdot 3$ and $18 = 2 \cdot 3^2$ both have 6 factors. True.
2. II: 2 increased by 150% is 5. Both are prime, with 2 factors. True. **Answer (c).**

### Check it by computer
```python
nd = lambda n: sum(1 for d in range(1, n + 1) if n % d == 0)
print([n for n in range(2, 60, 2) if nd(n) == nd(3 * n // 2)][:3], [n for n in range(2, 60, 2) if nd(n) == nd(5 * n // 2)][:3])
```

### Sources
- [Lesson: Number theory and congruences](/lessons/number-theory-congruences)

## Q65 | mcq | Reasoning · directions | c | m=2.5 neg=0.83
Seven places A to G are joined by roads AB, AC, CD, DE, BF, EG and FG. A is 6 km south of B; A is 10 km west of C; D is 5 km east of E; C is 6 km north of D; F is 9 km west of B; F is 12 km north of G. How far does a person travel going from D to F along these roads?
- 20 km
- 25 km
- 31 km
- 37 km

### Method 1: Shortcut, put the places on a grid
1. Take A at (0, 0), east as $x$ and north as $y$. Then B (0, 6), C (10, 0), D (10, −6), E (5, −6), F (−9, 6), G (−9, −6).
2. Route D, C, A, B, F: $6 + 10 + 6 + 9 = 31$ km.
3. Route D, E, G, F: $5 + 14 + 12 = 31$ km. Both possible routes give 31. **Answer (c).**

```figure The seven places on a grid. Both routes from D to F (through C, A, B or through E, G) measure 31 km.
<svg viewBox="0 0 560 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Map of places A to G with road lengths: the route D C A B F and the route D E G F are both 31 kilometres">
<rect width="560" height="300" fill="#f7f8fe"/>
<g stroke="#2a3bd1" stroke-width="3" fill="none">
<line x1="250" y1="150" x2="250" y2="60"/>
<line x1="250" y1="150" x2="400" y2="150"/>
<line x1="400" y1="150" x2="400" y2="240"/>
<line x1="400" y1="240" x2="325" y2="240"/>
<line x1="250" y1="60" x2="115" y2="60"/>
<line x1="325" y1="240" x2="115" y2="240"/>
<line x1="115" y1="60" x2="115" y2="240"/>
</g>
<g fill="#e8553a"><circle cx="250" cy="150" r="6"/><circle cx="250" cy="60" r="6"/><circle cx="400" cy="150" r="6"/><circle cx="400" cy="240" r="6"/><circle cx="325" cy="240" r="6"/><circle cx="115" cy="60" r="6"/><circle cx="115" cy="240" r="6"/></g>
<g font-family="sans-serif" font-size="15" fill="#1b2160" font-weight="bold">
<text x="232" y="170">A</text><text x="258" y="52">B</text><text x="410" y="145">C</text><text x="410" y="258">D</text><text x="318" y="262">E</text><text x="95" y="52">F</text><text x="95" y="262">G</text>
</g>
<g font-family="sans-serif" font-size="13" fill="#64748b">
<text x="258" y="110">6</text><text x="318" y="143">10</text><text x="408" y="200">6</text><text x="356" y="232">5</text><text x="175" y="52">9</text><text x="210" y="232">14</text><text x="122" y="155">12</text>
</g>
<text x="440" y="60" font-family="sans-serif" font-size="13" fill="#1b2160">N up, E right</text>
</svg>
```

### Sources
- [Lesson: Spatial reasoning](/lessons/spatial-reasoning)

## Q66 | mcq | Reasoning · coding | b | m=2.5 neg=0.83
In a code, 64 is written as 343 and 216 as 729. How is 512 written?
- 1000
- 1331
- 1728
- 2197

### Method 1: Shortcut, cubes with the base raised by 3
1. $64 = 4^3 \to 7^3 = 343$ and $216 = 6^3 \to 9^3 = 729$: the cube root goes up by 3.
2. $512 = 8^3 \to 11^3 = 1331$. **Answer (b).**

### Sources
- [Lesson: Number systems](/lessons/number-systems)

## Q67 | mcq | Quantitative aptitude · remainders | a | m=2.5 neg=0.83
What is the remainder when $9^3 + 9^4 + 9^5 + \cdots + 9^{100}$ is divided by 6?
- 0
- 1
- 2
- 3

### Method 1: Shortcut, every term leaves 3
1. Any power $9^k$ is odd and a multiple of 3, so it leaves remainder 3 on division by 6.
2. There are $100 - 3 + 1 = 98$ terms: total remainder $98 \times 3 = 294$, a multiple of 6. **Answer (a).**

### Check it by computer
```python
print(sum(pow(9, k, 6) for k in range(3, 101)) % 6)  # 0
```

### Sources
- [Lesson: Number theory and congruences](/lessons/number-theory-congruences)

## Q68 | mcq | Reasoning · data sufficiency | d | m=2.5 neg=0.83
**Data sufficiency (Q68 to Q70, Q73, Q74).** Each item has a question and two statements. Options: (a) one statement alone answers it but the other alone does not; (b) either statement alone answers it; (c) both together answer it but neither alone does; (d) as stated in each item (here: it can be answered even without the statements).

Question: what is the smallest 1-digit number with exactly 4 distinct factors? I: 2 is one of its factors. II: 3 is one of its factors.
- (a)
- (b)
- (c)
- (d) answerable even without the statements

### Method 1: Shortcut, just check 1 to 9
1. Numbers with exactly 4 factors up to 9: 6 (1, 2, 3, 6) and 8 (1, 2, 4, 8). The smallest is 6.
2. The question answers itself; neither statement is needed. **Answer (d).**

### Sources
- [Lesson: Number theory and congruences](/lessons/number-theory-congruences)

## Q69 | mcq | Reasoning · data sufficiency | d | m=2.5 neg=0.83
Data sufficiency (options as in Q68; (d) means answerable even without the statements). P, Q, R, S are distinct non-zero digits with $PP \times PQ = RRSS$, $P \le 3$ and $Q \le 4$. What is $Q$? I: $R = 1$. II: $S = 2$.
- (a)
- (b)
- (c)
- (d) answerable even without the statements

### Method 1: Shortcut, only $P = 3$ makes four digits
1. $P = 1$: $11 \times 14 = 154$ at most; $P = 2$: $22 \times 24 = 528$ at most. Neither is a 4-digit number, so $P = 3$.
2. $33 \times 31 = 1023$, $33 \times 32 = 1056$, $33 \times 34 = 1122$ ($Q = 3$ is barred). Only 1122 has the form RRSS.
3. $Q = 4$ without using either statement. **Answer (d).**

### Check it by computer
```python
print([(p, q, (11*p) * (10*p + q)) for p in range(1, 4) for q in range(1, 5) if p != q and len(set(str((11*p) * (10*p + q)))) == 2 and str((11*p) * (10*p + q))[::2] == str((11*p) * (10*p + q))[1::2]])
```

### Sources
- [Lesson: Number systems](/lessons/number-systems)

## Q70 | mcq | Reasoning · data sufficiency | d | m=2.5 neg=0.83
Data sufficiency (options (a) to (c) as in Q68; here (d) means it cannot be answered even with both statements). How is Q related to P? I: P has two sisters, R and S. II: R's father is Q's brother.
- (a)
- (b)
- (c)
- (d) cannot be answered even with both statements

### Method 1: Shortcut, the gender of Q is missing
1. I alone does not mention Q; II alone does not mention P.
2. Together: R's father is also P's father, and he is Q's brother, so Q is P's father's sibling, an uncle or an aunt.
3. Q's gender is never given, so the relation cannot be named. **Answer (d).**

### Sources
- [Lesson: Arrangements and puzzles](/lessons/arrangements-and-puzzles)

## Q71 | mcq | Comprehension · main idea | b | m=2.5 neg=0.83
**Passage (Q71), summarised.** One inflation number is an aggregate over many goods and services whose prices rise by different amounts. It is built by giving each item a weight: production weights for the Wholesale Price Index (WPI), the consumption basket for the Consumer Price Index (CPI). But people differ: the poor, the middle classes and the rich buy very different baskets, so the CPI differs for each class, and a single composite index has to average the baskets.

Which statement best reflects the most logical, rational and crucial message?
- WPI alone should be used to measure price rise and CPI should be dropped.
- The present way of calculating inflation does not correctly measure the price rise of individual items.
- Inflation data under-represent services in the consumption basket.
- Knowing the inflation rate is of no real use to anyone in the country.

### Method 1: Shortcut, an average hides the parts
1. The passage's point is that one averaged number cannot show how prices of particular items, or prices faced by particular groups, actually moved. (b) says this.
2. (a) is a drastic step the passage never suggests; (c) brings in services as a special case, never discussed; (d) is an extreme dismissal. **Answer (b).**

### Sources
- [Lesson: Reading comprehension](/lessons/reading-comprehension)
- [Lesson: Indian economy](/lessons/indian-economy)

## Q72 | mcq | Comprehension · main idea | d | m=2.5 neg=0.83
**Passage (Q72), summarised.** Trust is commonly understood as being open to harm from others. Entrepreneurship means trusting others and being willing to risk betrayal. Trust in expert systems lies at the heart of global behaviour; trust has become a prized "commodity" in social markets and shapes how goods and services are judged in a global market. Trusting someone also means thinking well of them and expecting them to be, or become, competent in some ways.

Which statement best reflects the crux?
- Trustworthiness cannot be expected in entrepreneurship.
- Trustworthy people are the most vulnerable people.
- No economic activity is possible without exposure to betrayal.
- Trust is important though it carries risk.

### Method 1: Shortcut, keep both sides of the passage
1. The passage says trust exposes us to harm and also that it is central to enterprise and global markets. (d) holds both ideas.
2. (a) inverts the passage; (b) confuses being trusting with being trustworthy; (c) generalises to "no economic activity", which is too broad. **Answer (d).**

### Sources
- [Lesson: Reading comprehension](/lessons/reading-comprehension)

## Q73 | mcq | Reasoning · data sufficiency | d | m=2.5 neg=0.83
Data sufficiency (options (a) to (c) as in Q68; here (d) means it cannot be answered even with both statements). In a football match, team P was 3 goals behind team Q with 10 minutes left. Does P win? I: P scored 4 goals in the last 10 minutes. II: Q scored 4 goals in the whole match.
- (a)
- (b)
- (c)
- (d) cannot be answered even with both statements

### Method 1: Shortcut, Q may also have scored late
1. I alone: P gains 4 goals, but Q may have scored in those 10 minutes too.
2. II alone says nothing about P.
3. Together: if Q had all 4 goals already (P on 1), P ends on 5 and wins. If Q had 3 then and scored once more (P on 0), P ends on 4 against 4, a draw. Both fit. **Answer (d).**

### Sources
- [Lesson: Arrangements and puzzles](/lessons/arrangements-and-puzzles)

## Q74 | mcq | Reasoning · data sufficiency | b | m=2.5 neg=0.83
Data sufficiency (options as in Q68; (d) means answerable even without the statements). Is $(p + q)^2 - 4pq$ positive, where $p, q$ are natural numbers? I: $p < q$. II: $p > q$.
- (a)
- (b)
- (c)
- (d) answerable even without the statements

### Method 1: Shortcut, it is a perfect square
1. $(p + q)^2 - 4pq = (p - q)^2$, which is positive exactly when $p \ne q$.
2. Without statements, $p = q$ is possible (value 0), so we cannot answer; (d) fails.
3. I alone gives $p \ne q$: yes. II alone gives $p \ne q$: yes. Either alone suffices. **Answer (b).**

### Sources
- [Lesson: Polynomials and inequalities](/lessons/polynomials-inequalities)

## Q75 | mcq | Quantitative aptitude · ratios | d | m=2.5 neg=0.83
In a T20 match, X, Y and Z scored 37 runs in all, and X's runs : Y's runs = Y's runs : Z's runs. Value-I, Value-II and Value-III are the runs of X, Y and Z. Which is correct?
- Value-I < Value-II < Value-III
- Value-III < Value-II < Value-I
- Value-I < Value-III < Value-II
- Cannot be determined due to insufficient data

### Method 1: Shortcut, the order can be reversed
1. $X : Y = Y : Z$ means $Y^2 = XZ$: the runs form a geometric progression.
2. With a total of 37 in whole numbers, 9, 12, 16 works ($12^2 = 144 = 9 \times 16$), and so does 16, 12, 9.
3. The first gives (a), the second (b); the data cannot choose. **Answer (d).**

### Check it by computer
```python
print([(x, y, 37 - x - y) for x in range(1, 37) for y in range(1, 37) if 37 - x - y > 0 and y * y == x * (37 - x - y)])
```

### Sources
- [Lesson: Ratios, mixtures and averages](/lessons/ratios-mixtures-averages)

## Q76 | mcq | Quantitative aptitude · maxima | c | m=2.5 neg=0.83
$p + q = 10$ with $p, q$ integers. Value-I is the maximum of $pq$ when $p, q$ are positive integers. Value-II is the maximum of $pq$ when $p \ge -6$ and $q \ge -4$. Which is correct?
- Value-I < Value-II
- Value-II < Value-I
- Value-I = Value-II
- Cannot be determined due to insufficient data

### Method 1: Shortcut, the peak is at 5 and 5 either way
1. $pq = p(10 - p)$ is largest at $p = 5$, giving 25, and falls as $p$ moves away from 5.
2. $p = q = 5$ is allowed under both sets of conditions; allowing negatives only adds smaller (even negative) products.
3. Both maxima are 25. **Answer (c).**

### Check it by computer
```python
print(max(p * (10 - p) for p in range(1, 10)), max(p * (10 - p) for p in range(-6, 15)))  # 25 25
```

### Sources
- [Lesson: Maxima and minima](/lessons/maxima-and-minima)

## Q77 | mcq | Quantitative aptitude · averages | c | m=2.5 neg=0.83
Take a set of 11 numbers. Value-I is the least possible average when they are consecutive integers each at least $-5$. Value-II is the least possible product when they are consecutive non-negative integers. Which is correct?
- Value-I < Value-II
- Value-II < Value-I
- Value-I = Value-II
- Cannot be determined due to insufficient data

### Method 1: Shortcut, both are zero
1. The average of 11 consecutive integers is the middle one. Starting as low as allowed, at $-5$, the set is $-5$ to $5$ with average 0.
2. Any 11 consecutive non-negative integers have a product of at least 0, and starting at 0 makes it exactly 0.
3. $0 = 0$. **Answer (c).**

### Sources
- [Lesson: Ratios, mixtures and averages](/lessons/ratios-mixtures-averages)

## Q78 | mcq | Quantitative aptitude · averages | a | m=2.5 neg=0.83
Three numbers $p, q, r$ have average $k$. $p$ is as much above the average as $q$ is below it. What is $r$?
- $k$
- $k - 1$
- $k + 1$
- $\frac{k}{2}$

### Method 1: Shortcut, deviations from the mean add to zero
1. Deviations from the average always sum to zero. $p$'s and $q$'s cancel, so $r$'s deviation is 0.
2. $r = k$. **Answer (a).**

### Method 2: Algebra
1. $p = k + d$, $q = k - d$, and $p + q + r = 3k$, so $r = 3k - 2k = k$.

### Sources
- [Lesson: Ratios, mixtures and averages](/lessons/ratios-mixtures-averages)

## Q79 | mcq | Quantitative aptitude · inequalities | a | m=2.5 neg=0.83
Let $x$ be a real number between 0 and 1. Which is/are correct? I. $x^2 > x^3$. II. $x > \sqrt{x}$.
- I only
- II only
- Both I and II
- Neither I nor II

### Method 1: Shortcut, test $x = \frac14$
1. Between 0 and 1, higher powers are smaller: $x^2 > x^3$ (divide by $x^2 > 0$: $1 > x$). I is true.
2. $x = \frac14$: $\sqrt{x} = \frac12 > \frac14$, so II is false. **Answer (a).**

### Sources
- [Lesson: Polynomials and inequalities](/lessons/polynomials-inequalities)

## Q80 | mcq | Quantitative aptitude · divisibility | c | m=2.5 neg=0.83
Two natural numbers differ by 10. What can be said about the natural numbers divisible by 5 that lie between them?
- There is only one such number.
- There are only two such numbers.
- There can be more than one such number.
- No such number exists.

### Method 1: Shortcut, try one pair on multiples of 5 and one off them
1. 5 and 15: only 10 lies strictly between. 4 and 14: both 5 and 10 lie between.
2. So the count is not always one or always two, but it can be more than one. (d) is false since 10 lies between 5 and 15. **Answer (c).**

### Check it by computer
```python
print({sum(1 for m in range(a + 1, a + 10) if m % 5 == 0) for a in range(1, 50)})  # {1, 2}
```

### Sources
- [Lesson: Number systems](/lessons/number-systems)
