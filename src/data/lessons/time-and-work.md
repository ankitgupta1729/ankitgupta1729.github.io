---
slug: time-and-work
title: Time and work, pipes and cisterns
subject: Quantitative aptitude
unit: Arithmetic
exams: cat, upsc, gate
level: Beginner to exam level
summary: Measure every job in "units", turn each worker or pipe into a rate, and add the rates: that one habit solves group work, people leaving midway, alternate days, wages, man-days and filling or leaking tanks.
refs:
  - NCERT Mathematics, Class 8, Direct and Inverse Proportions | https://ncert.nic.in/textbook.php
  - Wikipedia: Rate (mathematics) | https://en.wikipedia.org/wiki/Rate_(mathematics)
  - Wikipedia: Man-hour | https://en.wikipedia.org/wiki/Man-hour
---

## Painting a fence

Asha can paint a fence in 6 hours. Ben can paint the same fence in 3 hours. If they work together, how long will it take?

The tempting answer is to average the times, or add them, and both are wrong: two people together must finish **faster** than the faster one alone, so the answer is under 3 hours. The right move is to stop thinking about *times* and think about **how much each does in an hour**.

Asha does $\frac{1}{6}$ of the fence an hour and Ben does $\frac{1}{3}$. Together they do $\frac{1}{6} + \frac{1}{3} = \frac{1}{2}$ of the fence an hour, so they need **2 hours**.

Fractions get messy with three or four workers, so here is a cleaner habit. Pretend the fence has a number of units that every time divides evenly: the LCM of 6 and 3 is 6, so call it **6 units**. Asha paints 1 unit an hour, Ben paints 2, together 3, and 6 units take 2 hours.

```figure Make the job a whole number of units (the LCM of the times). Each hour, Asha adds 1 unit and Ben adds 2; after 2 hours all 6 are done.
<svg viewBox="0 0 560 230" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="A fence drawn as 6 equal units; each hour Asha paints 1 unit and Ben paints 2, so the fence is done after 2 hours">
<rect width="560" height="230" fill="#f7f8fe"/>
<g font-family="sans-serif" font-size="13" fill="#1b2160" text-anchor="middle">
<text x="280" y="28" font-size="14">fence = LCM(6, 3) = 6 units; Asha 1 unit an hour, Ben 2 units an hour</text>
<text x="75" y="90" text-anchor="middle">after hour 1</text>
<rect x="140" y="60" width="54" height="46" rx="4" fill="#2a3bd1" stroke="#64748b"/>
<rect x="198" y="60" width="54" height="46" rx="4" fill="#e8553a" stroke="#64748b"/>
<rect x="256" y="60" width="54" height="46" rx="4" fill="#e8553a" stroke="#64748b"/>
<rect x="314" y="60" width="54" height="46" rx="4" fill="#fff" stroke="#64748b"/>
<rect x="372" y="60" width="54" height="46" rx="4" fill="#fff" stroke="#64748b"/>
<rect x="430" y="60" width="54" height="46" rx="4" fill="#fff" stroke="#64748b"/>
<text x="500" y="90" text-anchor="start">3 of 6</text>
<text x="75" y="160" text-anchor="middle">after hour 2</text>
<rect x="140" y="130" width="54" height="46" rx="4" fill="#2a3bd1" stroke="#64748b"/>
<rect x="198" y="130" width="54" height="46" rx="4" fill="#e8553a" stroke="#64748b"/>
<rect x="256" y="130" width="54" height="46" rx="4" fill="#e8553a" stroke="#64748b"/>
<rect x="314" y="130" width="54" height="46" rx="4" fill="#2a3bd1" stroke="#64748b"/>
<rect x="372" y="130" width="54" height="46" rx="4" fill="#e8553a" stroke="#64748b"/>
<rect x="430" y="130" width="54" height="46" rx="4" fill="#e8553a" stroke="#64748b"/>
<text x="500" y="160" text-anchor="start">6 of 6</text>
<rect x="160" y="200" width="16" height="16" fill="#2a3bd1"/><text x="182" y="213" text-anchor="start">Asha</text>
<rect x="260" y="200" width="16" height="16" fill="#e8553a"/><text x="282" y="213" text-anchor="start">Ben</text>
<text x="440" y="213">together: 3 units an hour</text>
</g></svg>
```

> Times don't add. Rates do.

## The one relationship

Every question in this topic rests on

$$\text{work} = \text{rate} \times \text{time}.$$

If a person finishes a whole job in $t$ days, their rate is $\frac{1}{t}$ of the job per day. Rates of people working at the same time **add**; the time for a job is the work divided by the combined rate. In formula form, for two people who take $a$ and $b$ days alone,

$$\text{time together} = \frac{1}{\frac{1}{a} + \frac{1}{b}} = \frac{ab}{a + b}.$$

This is half the harmonic mean, the same structure as average speed in [Time, speed and distance](/lessons/time-speed-distance): when the *amount* is fixed, time and rate are inversely proportional.

**Efficiency** is just rate under another name. "A is twice as efficient as B" means A's rate is double B's, so A takes **half** the time. "A is 25% more efficient than B" means rates $5 : 4$, so times $4 : 5$. Flipping the ratio when you move between rates and times is the most common step in these questions.

### The LCM method, step by step

1. Take the LCM of all the times given; call that the total work in units.
2. Divide to get each worker's units per day (or hour).
3. Add or subtract rates for whoever is working in each stretch of time.
4. Divide the remaining units by the current rate.

Because everything stays a whole number, you make fewer slips under time pressure.

## Man-days: when the workforce changes

If 10 workers finish a wall in 6 days, the wall "costs" 60 **man-days** (or worker-days). Any team that puts in 60 worker-days finishes it, assuming everyone works at the same rate. Adding hours per day and the size of the job gives the general rule:

$$\frac{M_1 D_1 H_1}{W_1} = \frac{M_2 D_2 H_2}{W_2},$$

where $M$ is the number of workers, $D$ days, $H$ hours a day and $W$ the amount of work. Read it as: effort per unit of work is the same in both situations. More workers, more days or more hours mean more work done, so they sit on top; more work needs more of them.

The same idea handles people **joining or leaving midway**: count the worker-days already spent, subtract from the total, and share what is left among the new team.

## Pipes and cisterns

A tank is a job; a pipe that fills it is a worker. The only twist is that an **outlet or a leak does negative work**: subtract its rate.

Suppose pipe A fills a tank in 10 hours and pipe B in 15 hours, while outlet C empties a full tank in 30 hours. Take the LCM, 30 units. Then A fills 3 units an hour, B fills 2, and C removes 1.

```figure The tank level when A and B start together and the outlet C is opened after 4 hours. The slope drops from 5 to 4 units an hour, so the tank is full at 6.5 hours instead of 6.
<svg viewBox="0 0 560 290" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Graph of tank level against time: rising steeply for 4 hours with two inlets, then more slowly after the outlet opens, full at 6.5 hours">
<rect width="560" height="290" fill="#f7f8fe"/>
<g font-family="sans-serif" font-size="13" fill="#1b2160" text-anchor="middle">
<line x1="70" y1="245.0" x2="520" y2="245.0" stroke="#d6daf0"/><text x="62" y="249.0" text-anchor="end" fill="#64748b">0</text>
<line x1="70" y1="185.0" x2="520" y2="185.0" stroke="#d6daf0"/><text x="62" y="189.0" text-anchor="end" fill="#64748b">1/3</text>
<line x1="70" y1="125.0" x2="520" y2="125.0" stroke="#d6daf0"/><text x="62" y="129.0" text-anchor="end" fill="#64748b">2/3</text>
<line x1="70" y1="65.0" x2="520" y2="65.0" stroke="#d6daf0"/><text x="62" y="69.0" text-anchor="end" fill="#64748b">full</text>
<text x="70.0" y="260" fill="#64748b">0</text>
<text x="132.0" y="260" fill="#64748b">1</text>
<text x="194.0" y="260" fill="#64748b">2</text>
<text x="256.0" y="260" fill="#64748b">3</text>
<text x="318.0" y="260" fill="#64748b">4</text>
<text x="380.0" y="260" fill="#64748b">5</text>
<text x="442.0" y="260" fill="#64748b">6</text>
<text x="504.0" y="260" fill="#64748b">7</text>
<text x="300" y="282">hours</text>
<line x1="318.0" y1="125.0" x2="442.0" y2="65.0" stroke="#64748b" stroke-width="2" stroke-dasharray="6 5"/>
<polyline points="70,245 318.0,125.0 473.0,65.0" fill="none" stroke="#2a3bd1" stroke-width="3"/>
<circle cx="318.0" cy="125.0" r="5" fill="#e8553a"/>
<text x="328.0" y="147.0" text-anchor="start" fill="#e8553a">outlet C opens at 4 h</text>
<text x="188.0" y="171.0" text-anchor="end" fill="#2a3bd1">A + B: 5 units/h</text>
<text x="473.0" y="55.0" fill="#2a3bd1">full at 6.5 h</text>
<text x="372.0" y="55.0" text-anchor="end" fill="#64748b">without C: 6 h</text>
<text x="290" y="24">tank = 30 units; A fills 3/h, B fills 2/h, C empties 1/h</text>
</g></svg>
```

**Leaks** are found by difference. If a pipe alone fills a tank in 6 hours but takes 8 hours because of a leak, then the leak's rate is $\frac{1}{6} - \frac{1}{8} = \frac{1}{24}$ of the tank an hour, so the leak alone would empty a full tank in **24 hours**.

## Alternate days and shared wages

### Working on alternate days

When workers take turns, group the days into **cycles**. A can do a job in 12 days and B in 18. They work on alternate days, A first. With 36 units, A does 3 and B does 2, so every two-day cycle does 5 units.

Seven cycles (14 days) do 35 units, leaving 1. Day 15 is A's day; A needs $\frac{1}{3}$ of a day for 1 unit. Total: **$14\frac{1}{3}$ days**.

```figure Work done day by day when A (3 units) and B (2 units) alternate. After 14 days 35 of the 36 units are done, and A finishes the last unit in a third of day 15.
<svg viewBox="0 0 560 290" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Cumulative work over days when A and B work on alternate days: steps of 3 and 2 units, reaching 36 units in 14 and one third days">
<rect width="560" height="290" fill="#f7f8fe"/>
<g font-family="sans-serif" font-size="13" fill="#1b2160" text-anchor="middle">
<line x1="70" y1="240.0" x2="530" y2="240.0" stroke="#d6daf0"/><text x="62" y="244.0" text-anchor="end" fill="#64748b">0</text>
<line x1="70" y1="208.8" x2="530" y2="208.8" stroke="#d6daf0"/><text x="62" y="212.8" text-anchor="end" fill="#64748b">6</text>
<line x1="70" y1="177.6" x2="530" y2="177.6" stroke="#d6daf0"/><text x="62" y="181.6" text-anchor="end" fill="#64748b">12</text>
<line x1="70" y1="146.4" x2="530" y2="146.4" stroke="#d6daf0"/><text x="62" y="150.4" text-anchor="end" fill="#64748b">18</text>
<line x1="70" y1="115.2" x2="530" y2="115.2" stroke="#d6daf0"/><text x="62" y="119.2" text-anchor="end" fill="#64748b">24</text>
<line x1="70" y1="84.0" x2="530" y2="84.0" stroke="#d6daf0"/><text x="62" y="88.0" text-anchor="end" fill="#64748b">30</text>
<line x1="70" y1="52.8" x2="530" y2="52.8" stroke="#d6daf0"/><text x="62" y="56.8" text-anchor="end" fill="#64748b">36</text>
<rect x="71.0" y="224.4" width="28.0" height="15.6" fill="#2a3bd1"/>
<text x="85.0" y="258" fill="#64748b">1</text>
<rect x="101.0" y="214.0" width="28.0" height="10.4" fill="#15803d"/>
<rect x="131.0" y="198.4" width="28.0" height="15.6" fill="#2a3bd1"/>
<text x="145.0" y="258" fill="#64748b">3</text>
<rect x="161.0" y="188.0" width="28.0" height="10.4" fill="#15803d"/>
<rect x="191.0" y="172.4" width="28.0" height="15.6" fill="#2a3bd1"/>
<text x="205.0" y="258" fill="#64748b">5</text>
<rect x="221.0" y="162.0" width="28.0" height="10.4" fill="#15803d"/>
<rect x="251.0" y="146.4" width="28.0" height="15.6" fill="#2a3bd1"/>
<text x="265.0" y="258" fill="#64748b">7</text>
<rect x="281.0" y="136.0" width="28.0" height="10.4" fill="#15803d"/>
<rect x="311.0" y="120.4" width="28.0" height="15.6" fill="#2a3bd1"/>
<text x="325.0" y="258" fill="#64748b">9</text>
<rect x="341.0" y="110.0" width="28.0" height="10.4" fill="#15803d"/>
<rect x="371.0" y="94.4" width="28.0" height="15.6" fill="#2a3bd1"/>
<text x="385.0" y="258" fill="#64748b">11</text>
<rect x="401.0" y="84.0" width="28.0" height="10.4" fill="#15803d"/>
<rect x="431.0" y="68.4" width="28.0" height="15.6" fill="#2a3bd1"/>
<text x="445.0" y="258" fill="#64748b">13</text>
<rect x="461.0" y="58.0" width="28.0" height="10.4" fill="#15803d"/>
<text x="475.0" y="258" fill="#64748b">14</text>
<rect x="491.0" y="52.8" width="8.0" height="5.2" fill="#2a3bd1"/>
<text x="505.0" y="258" fill="#64748b">15</text>
<line x1="70" y1="52.8" x2="530" y2="52.8" stroke="#e8553a" stroke-width="2"/>
<text x="120" y="44.8" text-anchor="start" fill="#e8553a">job = 36 units, done during day 15</text>
<rect x="120" y="70" width="14" height="14" fill="#2a3bd1"/><text x="140" y="82" text-anchor="start">A day (3 units)</text>
<rect x="120" y="94" width="14" height="14" fill="#15803d"/><text x="140" y="106" text-anchor="start">B day (2 units)</text>
<text x="300" y="282">day number</text>
</g></svg>
```

The trap is to divide 36 by 5 and say 7.2 cycles, or 14.4 days. That assumes the last part is shared at the average rate, but the work ends on A's day at A's rate. Always finish the last cycle **by hand**.

### Wages

Pay is shared in proportion to the **work done**, not the days present. If three people work together for the same number of days, that means in the ratio of their rates. If they work for different numbers of days, use rate × days for each.

## Worked examples, easy to exam level

**Example 1.** A and B together finish a job in 12 days; A alone takes 20. How long does B take alone?

Units: LCM(12, 20) $= 60$. Together 5 units a day, A alone 3, so B does 2. B alone takes $\frac{60}{2} = $ **30 days**.

**Example 2.** A is twice as efficient as B, and together they finish a job in 14 days. How long would A take alone?

Rates $2 : 1$, so together 3 units a day and the job is $3 \times 14 = 42$ units. A alone takes $\frac{42}{2} = $ **21 days**.

**Example 3 (man-days).** 12 workers working 8 hours a day build a wall in 10 days. How many days will 16 workers working 6 hours a day take to build a wall twice as long?

$$\frac{12 \times 10 \times 8}{1} = \frac{16 \times D \times 6}{2} \;\Rightarrow\; 960 = 48D \;\Rightarrow\; D = \mathbf{20}.$$

**Example 4 (pipes, from the figure).** In the tank above, how long until it is full?

For 4 hours A and B add 5 units an hour: 20 of 30 units. Then C opens and the net rate is $3 + 2 - 1 = 4$ units an hour, so the last 10 units take 2.5 hours. **Full after 6.5 hours.**

**Example 5 (someone leaves).** A can do a job in 20 days and B in 30. They start together, but A leaves 5 days before the job is finished. How long does the job take?

Units: 60; A does 3 a day, B 2. Let the job take $T$ days. B works all $T$ days, A works $T - 5$:

$$2T + 3(T - 5) = 60 \;\Rightarrow\; 5T = 75 \;\Rightarrow\; T = \mathbf{15 \text{ days}}.$$

The trick is to anchor on the person who works **the whole time**.

**Example 6 (wages).** A can do a job in 6 days and B in 8. With C's help they finish it in 3 days and are paid Rs 4,800. How should it be shared?

Units: 24. A does 4 a day, B 3, and all three together do $\frac{24}{3} = 8$, so C does 1. In 3 days A does 12 units, B 9 and C 3. Shares are $12 : 9 : 3 = 4 : 3 : 1$: **A Rs 2,400, B Rs 1,800, C Rs 600**.

**Example 7 (two kinds of worker, CAT level).** 3 men and 2 women can finish a job in 7 days; 2 men and 3 women can finish it in 8 days. How long would one man take alone?

Let a man's daily rate be $m$ and a woman's $w$ (fractions of the job):

$$3m + 2w = \tfrac{1}{7}, \qquad 2m + 3w = \tfrac{1}{8}.$$

Subtracting gives $m - w = \frac{1}{56}$; adding gives $5(m + w) = \frac{15}{56}$, so $m + w = \frac{3}{56}$. Then $m = \frac{2}{56} = \frac{1}{28}$: **one man takes 28 days** (and one woman 56).

```python
from fractions import Fraction as F
w, day = F(0), 0            # Alternate days: A (12 days) and B (18 days), A first
while True:
    rate = F(1, 12) if day % 2 == 0 else F(1, 18)
    if w + rate >= 1:
        print(day + (1 - w) / rate)        # 43/3, that is 14 and 1/3 days
        break
    w, day = w + rate, day + 1
print([T for T in range(1, 60) if 3*(T - 5) + 2*T == 60])   # Example 5: [15]
```

## Shortcuts and traps

- **Never add times.** Convert to rates, add, convert back. Two people always finish faster than the faster one alone.
- **Flip the ratio.** Efficiency $3 : 2$ means time $2 : 3$, and the other way round.
- **For two workers,** $\frac{ab}{a + b}$ is quick: 10 and 15 days give $\frac{150}{25} = 6$.
- **Outlets are negative workers.** If the net rate is negative, the tank never fills; check the sign before dividing.
- **Alternate days: finish the last cycle by hand.** Don't divide the total by the cycle's average rate.
- **Someone leaves early or joins late:** write each person's working days in terms of the total $T$, anchored on whoever worked throughout.
- **Wages follow work, not attendance.** A helper who joins for one day is paid for one day's units.
- **Man-days assume equal workers.** If men and women work at different rates, find each rate first (Example 7) before using man-days.
- **"Can finish in $n$ days" means the whole job.** If a question says "half the job in 5 days", the full-job time is 10.

## Test yourself

<details><summary>1. A can do a job in 10 days and B in 15. How long do they take together?</summary>

$\frac{10 \times 15}{10 + 15} = $ **6 days**. (Units: 30; A 3 and B 2 a day.)
</details>

<details><summary>2. A pipe can fill a tank in 6 hours, but a leak means it takes 8 hours. How long would the leak take to empty a full tank?</summary>

Leak rate $= \frac{1}{6} - \frac{1}{8} = \frac{1}{24}$ of the tank per hour, so **24 hours**.
</details>

<details><summary>3. 15 workers can finish a job in 20 days. After 8 days, 5 more workers join. How many more days are needed?</summary>

The job is 300 worker-days; 120 are done. The remaining 180 are shared by 20 workers: **9 days**.
</details>

<details><summary>4. A is 50 percent more efficient than B. B alone takes 30 days. How long do A alone and both together take?</summary>

Rates $3 : 2$, so times $2 : 3$: A takes **20 days**. Together: $\frac{20 \times 30}{50} = $ **12 days**.
</details>

<details><summary>5. Taps A and B fill a cistern in 20 and 30 minutes; tap C empties it in 15 minutes. With all three open, how long does it take to fill?</summary>

Units: 60. A $+3$, B $+2$, C $-4$ a minute, net $+1$. **60 minutes.**
</details>

<details><summary>6. A can do a job in 8 days and B in 12. They work on alternate days, starting with B. How long does the job take?</summary>

Units: 24; A does 3, B does 2, so a two-day cycle does 5. Four cycles (8 days) do 20, leaving 4. Day 9 is B's: 2 units, leaving 2. Day 10 is A's: $\frac{2}{3}$ of a day. Total **$9\frac{2}{3}$ days**. (Starting with A instead gives $9\frac{1}{2}$ days: who starts matters.)
</details>
