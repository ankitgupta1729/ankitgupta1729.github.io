---
slug: ratios-mixtures-averages
title: Ratios, mixtures and averages: one idea in three costumes
subject: Quantitative aptitude
unit: Arithmetic
exams: cat, upsc, gate
level: Beginner to exam level
summary: Think in "parts" instead of variables, see an average as a balance point, and you can solve ratio, partnership, average, alligation and repeated-dilution questions in a few lines each.
refs:
  - NCERT Mathematics, Class 8, Comparing Quantities | https://ncert.nic.in/textbook.php
  - Wikipedia: Weighted arithmetic mean | https://en.wikipedia.org/wiki/Weighted_arithmetic_mean
  - Wikipedia: Alligation | https://en.wikipedia.org/wiki/Alligation
  - Wikipedia: Ratio | https://en.wikipedia.org/wiki/Ratio
---

## A grocer's question

A grocer has rice at Rs 60 a kilo and better rice at Rs 85 a kilo. She wants a blend that costs her exactly Rs 70 a kilo. How much of each should she mix?

You could call the amounts $x$ and $y$ and write $60x + 85y = 70(x + y)$. That works, but notice what it says when you tidy it up: $10x = 15y$. Each kilo of cheap rice sits 10 rupees *below* the target, each kilo of good rice sits 15 rupees *above* it, and the shortfalls must cancel the excesses. So $x : y = 15 : 10 = 3 : 2$.

That one observation is the whole of this lesson. Ratios, averages and mixtures are the same idea dressed three ways:

- a **ratio** tells you how many *parts* each thing gets;
- an **average** is the point where the parts *balance*;
- a **mixture** is an average of two or more ingredients, weighted by how much of each you pour.

Learn to think in parts and balance points and most of these questions shrink to one or two lines.

## Ratios: thinking in parts

A ratio $a : b = 2 : 3$ does not say $a = 2$. It says $a$ is 2 parts and $b$ is 3 parts of the same size $k$: $a = 2k$, $b = 3k$. Almost every ratio question is "find $k$".

**Splitting a total.** Rs 1,500 shared in the ratio $2 : 3$ means 5 parts, each Rs 300, so the shares are Rs 600 and Rs 900.

**Chaining ratios.** If $a : b = 2 : 3$ and $b : c = 4 : 5$, make the shared term $b$ equal in both. The LCM of 3 and 4 is 12, so scale the first by 4 and the second by 3:

$$a : b : c = 8 : 12 : 15.$$

**Comparing ratios.** Which is larger, $\frac{7}{9}$ or $\frac{11}{14}$? Cross-multiply: $7 \times 14 = 98$ and $11 \times 9 = 99$, so $\frac{11}{14}$ is larger. No decimals needed.

**Adding the same amount to both terms** pulls a ratio towards 1. Start with $3 : 5$, add 10 to each and you get $13 : 15$, much closer to equal. If a question says "after adding the same number, the ratio became…", this is why the number is often large.

### Proportion and variation

Four numbers are in **proportion** when $a : b = c : d$, which means $ad = bc$ (product of extremes equals product of means). Two quantities vary:

- **directly** if $y = kx$ (double one, double the other), like cost and quantity at a fixed price;
- **inversely** if $xy = k$, like workers and days for a fixed job (see [Time and work](/lessons/time-and-work)) or speed and time over a fixed distance (see [Time, speed and distance](/lessons/time-speed-distance)).

### Partnerships

When people invest in a business, profit is shared in the ratio of **capital × time**. Rs 1 lakh for 6 months earns the same share as Rs 50,000 for 12 months, because both are "6 lakh-months" of money put to work.

## Averages: the balance point

The average (arithmetic mean) of $n$ numbers is their total divided by $n$:

$$\bar x = \frac{x_1 + x_2 + \dots + x_n}{n}, \qquad \text{so} \qquad \text{total} = n \times \bar x.$$

The second form is the one you use in exams. Most average questions are really about **totals**: work out the old total and the new total, and the difference tells you what came in or went out.

Picture the numbers as weights on a ruler. The average is where the ruler balances: the deviations below it exactly cancel the deviations above it,

$$\sum_{i} (x_i - \bar x) = 0.$$

```figure Three kilos at Rs 60 and two kilos at Rs 85 balance at Rs 70: the heavier side must sit closer to the pivot, which is why the amounts come out in the ratio 15 : 10, the distances swapped.
<svg viewBox="0 0 560 250" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="A beam on a pivot at 70 with three blocks at 60 and two blocks at 85, balanced">
<rect width="560" height="250" fill="#f7f8fe"/>
<g font-family="sans-serif" font-size="14" fill="#1b2160" text-anchor="middle">
<line x1="60.0" y1="150" x2="500.0" y2="150" stroke="#1b2160" stroke-width="4"/>
<polygon points="248.6,152 232.6,182 264.6,182" fill="#e8553a"/>
<rect x="104.9" y="122.0" width="36" height="24" fill="#2a3bd1" rx="3"/>
<rect x="104.9" y="96.0" width="36" height="24" fill="#2a3bd1" rx="3"/>
<rect x="104.9" y="70.0" width="36" height="24" fill="#2a3bd1" rx="3"/>
<rect x="419.1" y="122.0" width="36" height="24" fill="#15803d" rx="3"/>
<rect x="419.1" y="96.0" width="36" height="24" fill="#15803d" rx="3"/>
<text x="122.9" y="60">3 kg at Rs 60</text>
<text x="437.1" y="86">2 kg at Rs 85</text>
<line x1="60" y1="205" x2="500" y2="205" stroke="#64748b" stroke-width="1.5"/>
<line x1="60.0" y1="200" x2="60.0" y2="210" stroke="#64748b"/>
<text x="60.0" y="228" font-size="13" fill="#64748b">55</text>
<line x1="122.9" y1="200" x2="122.9" y2="210" stroke="#64748b"/>
<text x="122.9" y="228" font-size="13" fill="#64748b">60</text>
<line x1="185.7" y1="200" x2="185.7" y2="210" stroke="#64748b"/>
<text x="185.7" y="228" font-size="13" fill="#64748b">65</text>
<line x1="248.6" y1="200" x2="248.6" y2="210" stroke="#64748b"/>
<text x="248.6" y="228" font-size="13" fill="#64748b">70</text>
<line x1="311.4" y1="200" x2="311.4" y2="210" stroke="#64748b"/>
<text x="311.4" y="228" font-size="13" fill="#64748b">75</text>
<line x1="374.3" y1="200" x2="374.3" y2="210" stroke="#64748b"/>
<text x="374.3" y="228" font-size="13" fill="#64748b">80</text>
<line x1="437.1" y1="200" x2="437.1" y2="210" stroke="#64748b"/>
<text x="437.1" y="228" font-size="13" fill="#64748b">85</text>
<line x1="500.0" y1="200" x2="500.0" y2="210" stroke="#64748b"/>
<text x="500.0" y="228" font-size="13" fill="#64748b">90</text>
<text x="185.7" y="172" font-size="13" fill="#2a3bd1">10 away</text>
<text x="342.9" y="172" font-size="13" fill="#15803d">15 away</text>
<text x="280" y="30" font-size="15">3 × 10 = 2 × 15, so it balances at 70</text>
</g></svg>
```

This gives a fast way to average awkward numbers, the **assumed mean**: pick a round number near the middle, average the deviations from it, and add that back. For 47, 52, 55, 49, 58, assume 50: deviations $-3, 2, 5, -1, 8$ add to 11, so the mean is $50 + \frac{11}{5} = 52.2$.

### When someone joins, leaves or is replaced

These three patterns cover a large share of exam questions.

- **Joining.** A newcomer who raises the average of $n$ people (now $n + 1$) by $d$ must bring the old average plus $d$ for each of the $n + 1$ people: newcomer $= \bar x + (n + 1)d$.
- **Leaving.** If one person leaves a group of $n$ and the average of the remaining $n - 1$ is $\bar y$, the person who left had $n\bar x - (n-1)\bar y$.
- **Replacement.** If a newcomer replaces someone and the average of $n$ people goes up by $d$, then new person $=$ old person $+ nd$. The size of the group does not change, so only the total moves.

### Weighted averages

When groups of different sizes are combined, you weight each group's average by its size:

$$\bar x = \frac{n_1 \bar x_1 + n_2 \bar x_2}{n_1 + n_2}.$$

The combined average always lies **between** the two group averages, closer to the bigger group. Average speed is a weighted average too, weighted by *time*, which is why it is not the plain average of the speeds.

## Mixtures and the rule of alligation

Turn the weighted average round. If you know the two prices (or concentrations) and the target, the balance picture tells you the ratio of quantities immediately:

$$\frac{\text{quantity of cheaper}}{\text{quantity of dearer}} = \frac{\text{dearer} - \text{mean}}{\text{mean} - \text{cheaper}}.$$

This is the **rule of alligation**. People draw it as a cross:

```figure The alligation cross: write the two prices on top and the target in the middle, subtract along each diagonal, and read the ratio along the bottom. Each number lands under the ingredient on the opposite side.
<svg viewBox="0 0 560 270" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Alligation cross with 60 and 85 on top, 70 in the middle, 15 and 10 at the bottom">
<rect width="560" height="270" fill="#f7f8fe"/>
<g font-family="sans-serif" font-size="15" fill="#1b2160" text-anchor="middle">
<line x1="160" y1="72" x2="400" y2="190" stroke="#64748b" stroke-width="2.5"/>
<line x1="400" y1="72" x2="160" y2="190" stroke="#64748b" stroke-width="2.5"/>
<rect x="55" y="30" width="130" height="44" rx="8" fill="#fff" stroke="#2a3bd1" stroke-width="2"/>
<text x="120" y="50" fill="#2a3bd1">cheaper</text><text x="120" y="68" font-weight="bold">Rs 60</text>
<rect x="375" y="30" width="130" height="44" rx="8" fill="#fff" stroke="#15803d" stroke-width="2"/>
<text x="440" y="50" fill="#15803d">dearer</text><text x="440" y="68" font-weight="bold">Rs 85</text>
<rect x="225" y="110" width="110" height="44" rx="8" fill="#fff" stroke="#e8553a" stroke-width="2"/>
<text x="280" y="129" fill="#e8553a">mean</text><text x="280" y="147" font-weight="bold">Rs 70</text>
<rect x="55" y="188" width="130" height="40" rx="8" fill="#fff" stroke="#2a3bd1" stroke-width="2"/>
<text x="120" y="213">85 − 70 = 15</text>
<rect x="375" y="188" width="130" height="40" rx="8" fill="#fff" stroke="#15803d" stroke-width="2"/>
<text x="440" y="213">70 − 60 = 10</text>
<text x="280" y="258">cheaper : dearer = 15 : 10 = 3 : 2</text>
</g></svg>
```

The cross works for anything that averages linearly: prices per kilo, percentages of acid, fractions of milk, marks per student, even speeds per hour of travel. It does **not** work on quantities that do not add, such as a ratio of milk to water. Convert a ratio like $3 : 1$ into a fraction of the whole ($\frac{3}{4}$ milk) before you allige.

### Taking out and topping up

A can holds $V$ litres of pure milk. You remove $x$ litres and pour in $x$ litres of water, and repeat. Each round keeps a fraction $1 - \frac{x}{V}$ of whatever milk was there, because you remove a sample of the current mixture. After $n$ rounds,

$$\text{milk left} = V\left(1 - \frac{x}{V}\right)^{n}.$$

The amount falls by a fixed *fraction* each time, not a fixed amount, so the losses shrink as the milk thins out.

```figure Milk left in an 80 litre can after each round of removing 8 litres and adding 8 litres of water. Each bar is 0.9 times the one before; the third round leaves 58.32 litres.
<svg viewBox="0 0 560 270" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Bar chart of milk left in an 80 litre can after 0 to 6 rounds of removing 8 litres and adding water">
<rect width="560" height="270" fill="#f7f8fe"/>
<g font-family="sans-serif" font-size="13" fill="#1b2160" text-anchor="middle">
<line x1="60" y1="220.0" x2="530" y2="220.0" stroke="#d6daf0"/>
<text x="48" y="224.0" text-anchor="end" fill="#64748b">0</text>
<line x1="60" y1="177.5" x2="530" y2="177.5" stroke="#d6daf0"/>
<text x="48" y="181.5" text-anchor="end" fill="#64748b">20</text>
<line x1="60" y1="135.0" x2="530" y2="135.0" stroke="#d6daf0"/>
<text x="48" y="139.0" text-anchor="end" fill="#64748b">40</text>
<line x1="60" y1="92.5" x2="530" y2="92.5" stroke="#d6daf0"/>
<text x="48" y="96.5" text-anchor="end" fill="#64748b">60</text>
<line x1="60" y1="50.0" x2="530" y2="50.0" stroke="#d6daf0"/>
<text x="48" y="54.0" text-anchor="end" fill="#64748b">80</text>
<rect x="80" y="50.0" width="44" height="170.0" fill="#2a3bd1"/>
<text x="102" y="44.0">80.0</text>
<text x="102" y="238">0</text>
<rect x="145" y="67.0" width="44" height="153.0" fill="#2a3bd1"/>
<text x="167" y="61.0">72.0</text>
<text x="167" y="238">1</text>
<rect x="210" y="82.3" width="44" height="137.7" fill="#2a3bd1"/>
<text x="232" y="76.3">64.8</text>
<text x="232" y="238">2</text>
<rect x="275" y="96.1" width="44" height="123.9" fill="#e8553a"/>
<text x="297" y="90.1">58.3</text>
<text x="297" y="238">3</text>
<rect x="340" y="108.5" width="44" height="111.5" fill="#2a3bd1"/>
<text x="362" y="102.5">52.5</text>
<text x="362" y="238">4</text>
<rect x="405" y="119.6" width="44" height="100.4" fill="#2a3bd1"/>
<text x="427" y="113.6">47.2</text>
<text x="427" y="238">5</text>
<rect x="470" y="129.7" width="44" height="90.3" fill="#2a3bd1"/>
<text x="492" y="123.7">42.5</text>
<text x="492" y="238">6</text>
<text x="300" y="260">rounds of "take out 8 L, pour in 8 L of water"</text>
<text x="22" y="30" text-anchor="start">litres of milk</text>
</g></svg>
```

## Worked examples, easy to exam level

**Example 1 (chaining).** $a : b = 2 : 3$, $b : c = 4 : 5$ and $a + b + c = 175$. Find each.

From above, $a : b : c = 8 : 12 : 15$, which is 35 parts. One part is $175 / 35 = 5$, so **$a = 40$, $b = 60$, $c = 75$**.

**Example 2 (a ratio that changes).** Boys and girls in a class are in the ratio $5 : 3$. Sixteen girls join and the ratio becomes $5 : 4$. How many boys are there?

The boys did not change, and they are 5 parts both times. So the girls went from 3 parts to 4 parts, and that one extra part is 16 students. Boys $= 5 \times 16 = $ **80**. (Check: girls go from 48 to 64, and $80 : 64 = 5 : 4$.)

**Example 3 (joining).** The average weight of 30 students is 42 kg. When the teacher's weight is included, the average rises by 1 kg. What does the teacher weigh?

Teacher $= 42 + 31 \times 1 = $ **73 kg**. (Totals: $31 \times 43 - 30 \times 42 = 1333 - 1260 = 73$.)

**Example 4 (replacement).** In a group of 10, one person weighing 58 kg leaves and a new person takes their place. The average rises by 1.5 kg. What does the newcomer weigh?

The group still has 10 people, so the total rose by $10 \times 1.5 = 15$ kg. Newcomer $= 58 + 15 = $ **73 kg**.

**Example 5 (alligation with ratios).** Vessel A has milk and water in the ratio $3 : 1$; vessel B has them in the ratio $3 : 5$. In what ratio should you pour from A and B to get a half-and-half mix?

Convert to milk fractions: A is $\frac{3}{4}$, B is $\frac{3}{8}$, target $\frac{1}{2}$. Alligation:

$$A : B = \left(\tfrac{1}{2} - \tfrac{3}{8}\right) : \left(\tfrac{3}{4} - \tfrac{1}{2}\right) = \tfrac{1}{8} : \tfrac{1}{4} = \mathbf{1 : 2}.$$

**Example 6 (incomes and expenses).** The incomes of A and B are in the ratio $5 : 4$ and their expenses in the ratio $3 : 2$. Each saves Rs 1,600. Find their incomes.

Here there are two different "part sizes": incomes $5x, 4x$ and expenses $3y, 2y$. Savings are equal: $5x - 3y = 1600$ and $4x - 2y = 1600$. From the second, $y = 2x - 800$. Substitute: $5x - 6x + 2400 = 1600$, so $x = 800$. **Incomes are Rs 4,000 and Rs 3,200.** (Expenses Rs 2,400 and Rs 1,600; savings Rs 1,600 each.)

**Example 7 (partnership).** A starts a business with Rs 60,000. Five months later B joins with Rs 80,000. The year's profit is Rs 32,000. Split it.

Capital × months: A $= 60{,}000 \times 12 = 7{,}20{,}000$; B $= 80{,}000 \times 7 = 5{,}60{,}000$. The ratio is $72 : 56 = 9 : 7$, 16 parts of Rs 2,000. **A gets Rs 18,000 and B gets Rs 14,000.**

**Example 8 (a family over time).** Four years ago the average age of a family of 5 was 24. A baby has been born since, and today the average age of the 6 members is 23.5. How old is the baby?

Four years ago the 5 totalled $5 \times 24 = 120$; today those same 5 total $120 + 5 \times 4 = 140$. All 6 today total $6 \times 23.5 = 141$. The baby is **1 year old**.

**Example 9 (repeated dilution, run backwards, CAT level).** A jar holds 60 litres of pure milk. Some amount $x$ is taken out and replaced with water; this is done twice, and 48.6 litres of milk remain. Find $x$.

$$60\left(1 - \frac{x}{60}\right)^2 = 48.6 \;\Rightarrow\; \left(1 - \frac{x}{60}\right)^2 = 0.81 \;\Rightarrow\; 1 - \frac{x}{60} = 0.9,$$

so **$x = 6$ litres**. Spotting $0.81 = 0.9^2$ is the whole trick; exam setters choose numbers that make the root clean.

```python
from fractions import Fraction as F
print(  # Example 2: boys 5k, girls 3k+16 give 5:4
      [5*k for k in range(1, 100) if F(5*k, 3*k + 16) == F(5, 4)])   # [80]
print(  # Example 5: whole-number amounts of A and B giving half milk
      [(a, b) for a in range(1, 6) for b in range(1, 6)
       if F(3, 4)*a + F(3, 8)*b == F(1, 2)*(a + b)])                    # [(1, 2), (2, 4)]
print(  # Example 9: try every whole number of litres
      [x for x in range(1, 60) if abs(60*(1 - x/60)**2 - 48.6) < 1e-9])  # [6]
```

## Shortcuts and traps

> Averages are about totals. Ratios are about parts. Mixtures are about distances from the mean.

- **Find what stays fixed.** In Example 2 the boys did not change, so their "5 parts" anchored everything. Look for the unchanged quantity first.
- **Replacement versus joining.** When someone *replaces* a member, multiply the change in average by the old group size $n$. When someone *joins*, multiply by the new size $n + 1$. Mixing these up is the most common slip.
- **Alligation needs a linear quantity.** Allige percentages or fractions of the whole, never a ratio like $3 : 1$ directly. And the target must lie between the two ingredients, or no mix is possible.
- **Water is an ingredient at price 0.** "How much water to add to milk at Rs 40 to bring the cost to Rs 32?" is alligation with 40 and 0: milk : water $= 32 : 8 = 4 : 1$.
- **Repeated removal is a percentage chain.** It behaves like compound interest in reverse; see [Simple and compound interest](/lessons/simple-and-compound-interest). Never subtract $x$ litres of milk each round.
- **Watch what the ratio is of.** "Milk : water $= 4 : 1$" and "milk is 4 parts of the mixture" differ: in the first, the mixture is 5 parts.
- **Mean of an arithmetic progression** is the average of the first and last terms, so the average of 1 to 99 is 50 without adding anything.
- **Use the options.** In a CAT multiple-choice question, the true ratio often has to make a count a whole number; test the options against that before calculating.

## Test yourself

<details><summary>1. If a to b is 3 to 4 and b to c is 6 to 7, what is a to b to c?</summary>

Make $b$ the same: LCM of 4 and 6 is 12. Scale the first by 3 and the second by 2: $a : b : c = $ **9 : 12 : 14**.
</details>

<details><summary>2. The average of five numbers is 18. One is removed and the average of the other four is 16. What was removed?</summary>

Totals: $5 \times 18 - 4 \times 16 = 90 - 64 = $ **26**.
</details>

<details><summary>3. Tea at Rs 120 per kg and tea at Rs 180 per kg are mixed in the ratio 2 to 3. What is the cost per kg of the blend?</summary>

$\frac{2 \times 120 + 3 \times 180}{5} = \frac{780}{5} = $ **Rs 156**. (It lies nearer 180, since there is more of that tea.)
</details>

<details><summary>4. A 50 litre mixture has milk and water in the ratio 4 to 1. How much water must be added to make the ratio 2 to 1?</summary>

Milk stays at 40 litres. For $2 : 1$ you need 20 litres of water; there are 10, so add **10 litres**.
</details>

<details><summary>5. From 40 litres of juice, 4 litres are drawn and replaced by water, three times over. How much juice is left?</summary>

$40 \times 0.9^3 = $ **29.16 litres**.
</details>

<details><summary>6. A batter averages 32 runs over 10 innings. How many runs in the 11th innings would raise the average by 4?</summary>

New total $= 11 \times 36 = 396$; old total $= 320$. They need **76 runs**. (Shortcut: $32 + 11 \times 4 = 76$.)
</details>

<details><summary>7. In what ratio must a 20 percent acid solution be mixed with a 50 percent one to get 30 percent acid?</summary>

Alligation: $(50 - 30) : (30 - 20) = 20 : 10 = $ **2 : 1** (weak : strong).
</details>
