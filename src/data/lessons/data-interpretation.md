---
slug: data-interpretation
title: Data interpretation: tables, charts, caselets and fast approximation
subject: Quantitative aptitude
unit: DILR
exams: cat, upsc, iiith, gate
level: Beginner to exam level
summary: How to read a table, bar chart, line chart, pie chart or paragraph of data quickly and correctly, compute growth, shares and averages in your head, and avoid the traps (percentage points, shifting bases, cut-off axes) that DI sets catch people with.
refs:
  - NCERT Mathematics, Class 8, Chapter 5: Data handling, and Class 8 Chapter 8: Comparing quantities | https://ncert.nic.in/textbook.php
  - OpenStax Introductory Statistics, Chapter 2: Descriptive statistics | https://openstax.org/books/introductory-statistics-2e/pages/2-introduction
  - Wikipedia: Compound annual growth rate | https://en.wikipedia.org/wiki/Compound_annual_growth_rate
  - Wikipedia: Percentage point | https://en.wikipedia.org/wiki/Percentage_point
---

## What a DI set really tests

A data-interpretation set gives you a table or a chart and four or five questions. The arithmetic is almost never hard: shares, growth rates, ratios, averages. What makes DI hard is the clock. In CAT you get about 40 minutes for the whole DILR section, and in GATE and the CSAT paper DI sits beside other questions competing for the same minutes. So DI rewards three habits:

1. **Read the data's frame before any number:** units, what each axis measures, what the totals are, whether figures are values or percentages.
2. **Decide what is being compared** before calculating: a share, a change, or a rate of change.
3. **Calculate only as precisely as the options demand.** If the options are 12%, 15% and 20%, a rough estimate is a full answer.

We will use one small data set throughout, so you can watch the same numbers answer very different questions. A bookshop chain sells four kinds of goods. Its sales in Rs lakh were:

| Year | Fiction | Exam guides | Children | Stationery | Total |
|---|---|---|---|---|---|
| 2021 | 120 | 80 | 60 | 40 | 300 |
| 2022 | 135 | 96 | 63 | 46 | 340 |
| 2023 | 150 | 120 | 70 | 50 | 390 |
| 2024 | 162 | 138 | 84 | 56 | 440 |
| 2025 | 180 | 150 | 90 | 60 | 480 |

## Tables and bar charts: shares and changes

The same table drawn as a stacked bar chart shows the totals at a glance and the parts roughly:

```figure The bookshop's sales as stacked bars. The heights give each year's total exactly; the segments let you compare parts only roughly, because each segment starts at a different height.
<svg viewBox="0 0 560 340" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Stacked bar chart of a bookshop chain's sales in four categories from 2021 to 2025, with totals 300, 340, 390, 440 and 480 lakh rupees">
<rect width="560" height="340" fill="#f7f8fe"/>
<g font-family="sans-serif">
<line x1="70" y1="290" x2="400" y2="290" stroke="#d5d9ee" stroke-width="1"/>
<text x="62" y="294" font-size="13" fill="#64748b" text-anchor="end">0</text>
<line x1="70" y1="242" x2="400" y2="242" stroke="#d5d9ee" stroke-width="1"/>
<text x="62" y="246" font-size="13" fill="#64748b" text-anchor="end">100</text>
<line x1="70" y1="194" x2="400" y2="194" stroke="#d5d9ee" stroke-width="1"/>
<text x="62" y="198" font-size="13" fill="#64748b" text-anchor="end">200</text>
<line x1="70" y1="146" x2="400" y2="146" stroke="#d5d9ee" stroke-width="1"/>
<text x="62" y="150" font-size="13" fill="#64748b" text-anchor="end">300</text>
<line x1="70" y1="98" x2="400" y2="98" stroke="#d5d9ee" stroke-width="1"/>
<text x="62" y="102" font-size="13" fill="#64748b" text-anchor="end">400</text>
<line x1="70" y1="50" x2="400" y2="50" stroke="#d5d9ee" stroke-width="1"/>
<text x="62" y="54" font-size="13" fill="#64748b" text-anchor="end">500</text>
<text x="30" y="30" font-size="13" fill="#64748b" text-anchor="start">Rs lakh</text>
<rect x="88" y="232.4" width="40" height="57.6" rx="0" fill="#2a3bd1" fill-opacity="0.85" stroke="#ffffff" stroke-width="1"/>
<rect x="88" y="194" width="40" height="38.4" rx="0" fill="#e8553a" fill-opacity="0.85" stroke="#ffffff" stroke-width="1"/>
<rect x="88" y="165.2" width="40" height="28.8" rx="0" fill="#15803d" fill-opacity="0.85" stroke="#ffffff" stroke-width="1"/>
<rect x="88" y="146" width="40" height="19.2" rx="0" fill="#b7791f" fill-opacity="0.85" stroke="#ffffff" stroke-width="1"/>
<text x="108" y="140" font-size="13" fill="#1b2160" text-anchor="middle" font-weight="bold">300</text>
<text x="108" y="308" font-size="13" fill="#1b2160" text-anchor="middle">2021</text>
<rect x="152" y="225.2" width="40" height="64.8" rx="0" fill="#2a3bd1" fill-opacity="0.85" stroke="#ffffff" stroke-width="1"/>
<rect x="152" y="179.1" width="40" height="46.1" rx="0" fill="#e8553a" fill-opacity="0.85" stroke="#ffffff" stroke-width="1"/>
<rect x="152" y="148.9" width="40" height="30.2" rx="0" fill="#15803d" fill-opacity="0.85" stroke="#ffffff" stroke-width="1"/>
<rect x="152" y="126.8" width="40" height="22.1" rx="0" fill="#b7791f" fill-opacity="0.85" stroke="#ffffff" stroke-width="1"/>
<text x="172" y="120.8" font-size="13" fill="#1b2160" text-anchor="middle" font-weight="bold">340</text>
<text x="172" y="308" font-size="13" fill="#1b2160" text-anchor="middle">2022</text>
<rect x="216" y="218" width="40" height="72" rx="0" fill="#2a3bd1" fill-opacity="0.85" stroke="#ffffff" stroke-width="1"/>
<rect x="216" y="160.4" width="40" height="57.6" rx="0" fill="#e8553a" fill-opacity="0.85" stroke="#ffffff" stroke-width="1"/>
<rect x="216" y="126.8" width="40" height="33.6" rx="0" fill="#15803d" fill-opacity="0.85" stroke="#ffffff" stroke-width="1"/>
<rect x="216" y="102.8" width="40" height="24" rx="0" fill="#b7791f" fill-opacity="0.85" stroke="#ffffff" stroke-width="1"/>
<text x="236" y="96.8" font-size="13" fill="#1b2160" text-anchor="middle" font-weight="bold">390</text>
<text x="236" y="308" font-size="13" fill="#1b2160" text-anchor="middle">2023</text>
<rect x="280" y="212.2" width="40" height="77.8" rx="0" fill="#2a3bd1" fill-opacity="0.85" stroke="#ffffff" stroke-width="1"/>
<rect x="280" y="146" width="40" height="66.2" rx="0" fill="#e8553a" fill-opacity="0.85" stroke="#ffffff" stroke-width="1"/>
<rect x="280" y="105.7" width="40" height="40.3" rx="0" fill="#15803d" fill-opacity="0.85" stroke="#ffffff" stroke-width="1"/>
<rect x="280" y="78.8" width="40" height="26.9" rx="0" fill="#b7791f" fill-opacity="0.85" stroke="#ffffff" stroke-width="1"/>
<text x="300" y="72.8" font-size="13" fill="#1b2160" text-anchor="middle" font-weight="bold">440</text>
<text x="300" y="308" font-size="13" fill="#1b2160" text-anchor="middle">2024</text>
<rect x="344" y="203.6" width="40" height="86.4" rx="0" fill="#2a3bd1" fill-opacity="0.85" stroke="#ffffff" stroke-width="1"/>
<rect x="344" y="131.6" width="40" height="72" rx="0" fill="#e8553a" fill-opacity="0.85" stroke="#ffffff" stroke-width="1"/>
<rect x="344" y="88.4" width="40" height="43.2" rx="0" fill="#15803d" fill-opacity="0.85" stroke="#ffffff" stroke-width="1"/>
<rect x="344" y="59.6" width="40" height="28.8" rx="0" fill="#b7791f" fill-opacity="0.85" stroke="#ffffff" stroke-width="1"/>
<text x="364" y="53.6" font-size="13" fill="#1b2160" text-anchor="middle" font-weight="bold">480</text>
<text x="364" y="308" font-size="13" fill="#1b2160" text-anchor="middle">2025</text>
<line x1="70" y1="290" x2="400" y2="290" stroke="#1b2160" stroke-width="1.5"/>
<rect x="420" y="58" width="16" height="16" rx="0" fill="#b7791f" fill-opacity="0.85" stroke="#b7791f" stroke-width="1"/>
<text x="444" y="71" font-size="14" fill="#1b2160" text-anchor="start">Stationery</text>
<rect x="420" y="88" width="16" height="16" rx="0" fill="#15803d" fill-opacity="0.85" stroke="#15803d" stroke-width="1"/>
<text x="444" y="101" font-size="14" fill="#1b2160" text-anchor="start">Children</text>
<rect x="420" y="118" width="16" height="16" rx="0" fill="#e8553a" fill-opacity="0.85" stroke="#e8553a" stroke-width="1"/>
<text x="444" y="131" font-size="14" fill="#1b2160" text-anchor="start">Exam guides</text>
<rect x="420" y="148" width="16" height="16" rx="0" fill="#2a3bd1" fill-opacity="0.85" stroke="#2a3bd1" stroke-width="1"/>
<text x="444" y="161" font-size="14" fill="#1b2160" text-anchor="start">Fiction</text>
<text x="420" y="220" font-size="13" fill="#64748b" text-anchor="start">number on top</text>
<text x="420" y="238" font-size="13" fill="#64748b" text-anchor="start">= year total</text>
</g></svg>
```

A stacked bar is good for totals and poor for parts: comparing the green segments across years is guesswork because they float at different heights. If a question needs a precise part, go back to the numbers (in an exam the chart usually prints them).

Three quantities cover most questions:

- **Share** $= \frac{\text{part}}{\text{whole}} \times 100$.
- **Percentage change** $= \frac{\text{new} - \text{old}}{\text{old}} \times 100$. Always divide by the **old** value.
- **Ratio** of two series, or the change in that ratio.

**Example 1 (easy).** What share of 2025 sales came from exam guides? $\frac{150}{480} = \frac{5}{16} = $ **31.25%**.

**Example 2.** In which year did total sales grow fastest? Don't compute four percentages to two decimals. The increases are 40, 50, 50, 40 on bases 300, 340, 390, 440. 2023's increase of 50 is as large as any and sits on a smaller base than 2024's, while 2022's increase is smaller and its base only a little smaller. Rough fractions settle it: $\frac{40}{300} \approx 13.3\%$, $\frac{50}{340} \approx 14.7\%$, $\frac{50}{390} \approx 12.8\%$, $\frac{40}{440} \approx 9.1\%$. **2023.**

## Line charts: levels against rates

A line chart shows how something moves over time. The most common DI misreading is to confuse **a level** with **its rate of change**.

```figure The same sales, two ways. Left: the total rises every year (note that the axis starts at 250, which makes the climb look steeper). Right: the growth rate peaks in 2023 and then falls, yet sales still rose.
<svg viewBox="0 0 560 290" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Left: total sales rise every year from 300 to 480. Right: the yearly growth rate of the same sales rises to 14.7 percent in 2023 and then falls to 9.1 percent">
<rect width="560" height="290" fill="#f7f8fe"/>
<g font-family="sans-serif">
<line x1="60" y1="220" x2="260" y2="220" stroke="#d5d9ee" stroke-width="1"/>
<text x="54" y="224" font-size="12" fill="#64748b" text-anchor="end">250</text>
<line x1="60" y1="186" x2="260" y2="186" stroke="#d5d9ee" stroke-width="1"/>
<text x="54" y="190" font-size="12" fill="#64748b" text-anchor="end">300</text>
<line x1="60" y1="152" x2="260" y2="152" stroke="#d5d9ee" stroke-width="1"/>
<text x="54" y="156" font-size="12" fill="#64748b" text-anchor="end">350</text>
<line x1="60" y1="118" x2="260" y2="118" stroke="#d5d9ee" stroke-width="1"/>
<text x="54" y="122" font-size="12" fill="#64748b" text-anchor="end">400</text>
<line x1="60" y1="84" x2="260" y2="84" stroke="#d5d9ee" stroke-width="1"/>
<text x="54" y="88" font-size="12" fill="#64748b" text-anchor="end">450</text>
<line x1="60" y1="50" x2="260" y2="50" stroke="#d5d9ee" stroke-width="1"/>
<text x="54" y="54" font-size="12" fill="#64748b" text-anchor="end">500</text>
<polyline points="75,186 117.5,158.8 160,124.8 202.5,90.8 245,63.6" fill="none" stroke="#2a3bd1" stroke-width="2.5"/>
<circle cx="75" cy="186" r="4" fill="#2a3bd1"/>
<text x="75" y="176" font-size="12" fill="#2a3bd1" text-anchor="middle" font-weight="bold">300</text>
<text x="75" y="238" font-size="12" fill="#1b2160" text-anchor="middle">'21</text>
<circle cx="117.5" cy="158.8" r="4" fill="#2a3bd1"/>
<text x="117.5" y="148.8" font-size="12" fill="#2a3bd1" text-anchor="middle" font-weight="bold">340</text>
<text x="117.5" y="238" font-size="12" fill="#1b2160" text-anchor="middle">'22</text>
<circle cx="160" cy="124.8" r="4" fill="#2a3bd1"/>
<text x="160" y="114.8" font-size="12" fill="#2a3bd1" text-anchor="middle" font-weight="bold">390</text>
<text x="160" y="238" font-size="12" fill="#1b2160" text-anchor="middle">'23</text>
<circle cx="202.5" cy="90.8" r="4" fill="#2a3bd1"/>
<text x="202.5" y="80.8" font-size="12" fill="#2a3bd1" text-anchor="middle" font-weight="bold">440</text>
<text x="202.5" y="238" font-size="12" fill="#1b2160" text-anchor="middle">'24</text>
<circle cx="245" cy="63.6" r="4" fill="#2a3bd1"/>
<text x="245" y="53.6" font-size="12" fill="#2a3bd1" text-anchor="middle" font-weight="bold">480</text>
<text x="245" y="238" font-size="12" fill="#1b2160" text-anchor="middle">'25</text>
<text x="160" y="30" font-size="14" fill="#1b2160" text-anchor="middle" font-weight="bold">Total sales (Rs lakh)</text>
<line x1="330" y1="220" x2="530" y2="220" stroke="#d5d9ee" stroke-width="1"/>
<text x="324" y="224" font-size="12" fill="#64748b" text-anchor="end">0</text>
<line x1="330" y1="177.5" x2="530" y2="177.5" stroke="#d5d9ee" stroke-width="1"/>
<text x="324" y="181.5" font-size="12" fill="#64748b" text-anchor="end">5</text>
<line x1="330" y1="135" x2="530" y2="135" stroke="#d5d9ee" stroke-width="1"/>
<text x="324" y="139" font-size="12" fill="#64748b" text-anchor="end">10</text>
<line x1="330" y1="92.5" x2="530" y2="92.5" stroke="#d5d9ee" stroke-width="1"/>
<text x="324" y="96.5" font-size="12" fill="#64748b" text-anchor="end">15</text>
<line x1="330" y1="50" x2="530" y2="50" stroke="#d5d9ee" stroke-width="1"/>
<text x="324" y="54" font-size="12" fill="#64748b" text-anchor="end">20</text>
<polyline points="345,106.9 401.7,95 458.3,111.2 515,142.7" fill="none" stroke="#e8553a" stroke-width="2.5"/>
<circle cx="345" cy="106.9" r="4" fill="#e8553a"/>
<text x="345" y="96.9" font-size="12" fill="#e8553a" text-anchor="middle" font-weight="bold">13.3</text>
<text x="345" y="238" font-size="12" fill="#1b2160" text-anchor="middle">'22</text>
<circle cx="401.7" cy="95" r="4" fill="#e8553a"/>
<text x="401.7" y="85" font-size="12" fill="#e8553a" text-anchor="middle" font-weight="bold">14.7</text>
<text x="401.7" y="238" font-size="12" fill="#1b2160" text-anchor="middle">'23</text>
<circle cx="458.3" cy="111.2" r="4" fill="#e8553a"/>
<text x="458.3" y="101.2" font-size="12" fill="#e8553a" text-anchor="middle" font-weight="bold">12.8</text>
<text x="458.3" y="238" font-size="12" fill="#1b2160" text-anchor="middle">'24</text>
<circle cx="515" cy="142.7" r="4" fill="#e8553a"/>
<text x="515" y="132.7" font-size="12" fill="#e8553a" text-anchor="middle" font-weight="bold">9.1</text>
<text x="515" y="238" font-size="12" fill="#1b2160" text-anchor="middle">'25</text>
<text x="430" y="30" font-size="14" fill="#1b2160" text-anchor="middle" font-weight="bold">Growth over previous year (%)</text>
<text x="280" y="275" font-size="13" fill="#1b2160" text-anchor="middle">A falling growth rate is still growth: sales never dropped.</text>
</g></svg>
```

When the growth-rate line goes down, the quantity is still growing, just more slowly. Only a growth rate **below zero** means a fall. Watch the axes too: the left panel starts at 250, so the 2025 point (480) sits more than four times as high above the axis as the 2021 point (300), though sales rose by only 60%.

### Growth over several years: CAGR

From 2021 to 2025 exam-guide sales went from 80 to 150, a factor of 1.875 over **four** yearly steps (count the gaps, not the years). The **compound annual growth rate** is the steady rate that gives the same factor:

$$\text{CAGR} = \left(\frac{\text{end}}{\text{start}}\right)^{1/n} - 1.$$

**Example 3.** $(1.875)^{1/4} - 1 \approx 0.170$, so **about 17% a year**. Without a calculator, test options: $1.17^2 \approx 1.369$ and $1.369^2 \approx 1.874$, which is close to 1.875. The total grew from 300 to 480, a factor of 1.6, which is a CAGR of about 12.5%.

Notice that fiction, children's books and stationery each grew by exactly 50% over the period (120 to 180, 60 to 90, 40 to 60), so they share the same CAGR of about 10.7%, even though their year-by-year paths differ. A question asking "which grew fastest over the period" depends only on the endpoints.

## Pie charts: shares as angles

A pie chart shows the parts of **one** whole. Each slice's angle is its share times 360°.

```figure The 2025 sales as a pie. Every 1% of the total is 3.6°, so the 37.5% fiction share is a 135° slice.
<svg viewBox="0 0 560 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Pie chart of 2025 sales: fiction 37.5 percent, exam guides 31.25 percent, children 18.75 percent, stationery 12.5 percent">
<rect width="560" height="300" fill="#f7f8fe"/>
<g font-family="sans-serif">
<path d="M170,150 L170,35 A115,115 0 0 1 251.3,231.3 Z" fill="#2a3bd1" fill-opacity="0.85" stroke="#ffffff" stroke-width="2"/>
<text x="235.9" y="127.7" font-size="14" fill="#ffffff" text-anchor="middle" font-weight="bold">135°</text>
<path d="M170,150 L251.3,231.3 A115,115 0 0 1 63.8,194 Z" fill="#e8553a" fill-opacity="0.85" stroke="#ffffff" stroke-width="2"/>
<text x="156.1" y="224.9" font-size="14" fill="#ffffff" text-anchor="middle" font-weight="bold">112.5°</text>
<path d="M170,150 L63.8,194 A115,115 0 0 1 88.7,68.7 Z" fill="#15803d" fill-opacity="0.85" stroke="#ffffff" stroke-width="2"/>
<text x="100.1" y="141.1" font-size="14" fill="#ffffff" text-anchor="middle" font-weight="bold">67.5°</text>
<path d="M170,150 L88.7,68.7 A115,115 0 0 1 170,35 Z" fill="#b7791f" fill-opacity="0.85" stroke="#ffffff" stroke-width="2"/>
<text x="142.7" y="89.1" font-size="14" fill="#ffffff" text-anchor="middle" font-weight="bold">45°</text>
<rect x="330" y="57" width="16" height="16" rx="0" fill="#2a3bd1" fill-opacity="0.85" stroke="#2a3bd1" stroke-width="1"/>
<text x="354" y="70" font-size="14" fill="#1b2160" text-anchor="start" font-weight="bold">Fiction</text>
<text x="354" y="88" font-size="13" fill="#1b2160" text-anchor="start">180 of 480 = 37.5%</text>
<rect x="330" y="101" width="16" height="16" rx="0" fill="#e8553a" fill-opacity="0.85" stroke="#e8553a" stroke-width="1"/>
<text x="354" y="114" font-size="14" fill="#1b2160" text-anchor="start" font-weight="bold">Exam guides</text>
<text x="354" y="132" font-size="13" fill="#1b2160" text-anchor="start">150 of 480 = 31.25%</text>
<rect x="330" y="145" width="16" height="16" rx="0" fill="#15803d" fill-opacity="0.85" stroke="#15803d" stroke-width="1"/>
<text x="354" y="158" font-size="14" fill="#1b2160" text-anchor="start" font-weight="bold">Children</text>
<text x="354" y="176" font-size="13" fill="#1b2160" text-anchor="start">90 of 480 = 18.75%</text>
<rect x="330" y="189" width="16" height="16" rx="0" fill="#b7791f" fill-opacity="0.85" stroke="#b7791f" stroke-width="1"/>
<text x="354" y="202" font-size="14" fill="#1b2160" text-anchor="start" font-weight="bold">Stationery</text>
<text x="354" y="220" font-size="13" fill="#1b2160" text-anchor="start">60 of 480 = 12.5%</text>
<text x="420" y="262" font-size="13" fill="#64748b" text-anchor="middle">angle = share × 360°</text>
</g></svg>
```

Two things follow. A pie alone never tells you values; you need the total (here Rs 480 lakh, so each degree is worth $\frac{480}{360} \approx 1.33$ lakh). And two pies for different years can't be compared slice by slice unless you know both totals: a smaller slice of a bigger pie can be more money.

### Percentage points against percent

Exam guides' share rose from $\frac{80}{300} = 26.67\%$ in 2021 to 31.25% in 2025.

**Example 4.** By how much did the share rise? **4.58 percentage points.** As a relative change it is $\frac{31.25}{26.67} - 1 \approx$ **17.2%**. Both are correct answers to different questions; options often include both to see which one you meant. "Percentage points" is the difference of two percentages; "percent" is a change relative to the old value.

## Caselets: data hidden in a paragraph

A caselet gives data in words. Turn it into a table straight away; most errors come from holding numbers in your head.

**Example 5.** A coaching centre's 240 students are in morning, afternoon and evening batches in the ratio 5 : 4 : 3. In a mock test, 35% of the morning batch, 40% of the afternoon batch and some fraction of the evening batch cleared the cut-off; overall, 37.5% did. What percentage of the evening batch cleared?

Batches: 100, 80, 60. Cleared overall: $0.375 \times 240 = 90$. Morning 35, afternoon 32, so evening $90 - 67 = 23$, which is $\frac{23}{60} \approx$ **38.3%**.

**Example 6 (CAT level: a table with holes).** Three shops A, B, C report sales (in units) for three quarters. You are told: A sold 150 in all, B 120, and all three together 370. In Q1 the three shops sold 110 together, and in Q3 they sold 140. A sold 50 in Q1 and 40 in Q2. B sold the same in Q2 as in Q3; C sold the same in Q2 as in Q3; and C's Q1 sales equalled B's Q1 sales. How much did C sell in Q3?

Fill the grid one forced cell at a time:

1. A's Q3 $= 150 - 50 - 40 = 60$; C's total $= 370 - 150 - 120 = 100$.
2. Q1: $50 + B_1 + C_1 = 110$ with $B_1 = C_1$, so both are 30.
3. B's Q2 and Q3 are equal and add to $120 - 30 = 90$: 45 each.
4. C's Q2 and Q3 add to $100 - 30 = 70$: 35 each. **C sold 35 in Q3.**
5. Check against the one clue not used: Q3 total $= 60 + 45 + 35 = 140$. It fits. A linear solver confirms this is the only solution.

The habit to copy is step 5: an unused clue is a free check.

## Fast approximation

Most DI arithmetic is division. Learn these as reflexes:

| Fraction | % | Fraction | % | Fraction | % |
|---|---|---|---|---|---|
| 1/3 | 33.33 | 1/7 | 14.29 | 1/12 | 8.33 |
| 1/6 | 16.67 | 1/8 | 12.5 | 1/13 | 7.69 |
| 1/16 | 6.25 | 1/9 | 11.11 | 1/14 | 7.14 |
| 3/8 | 37.5 | 1/11 | 9.09 | 1/15 | 6.67 |

Then a fraction like $\frac{50}{340}$ becomes "$\frac{5}{34}$, a little under $\frac{5}{33} = 15.2\%$": about 14.7%.

**Comparing two close fractions.** Which is bigger, $\frac{317}{541}$ or $\frac{289}{497}$? Look at the differences: going from the second to the first adds 28 to the top and 44 to the bottom. Since $\frac{28}{44} \approx 0.64$ is bigger than $\frac{289}{497} \approx 0.58$, adding it pulls the fraction **up**, so $\frac{317}{541}$ is larger. Cross-multiplication confirms: $317 \times 497 = 157549 > 289 \times 541 = 156349$.

**Successive changes.** A rise of $a\%$ followed by $b\%$ is a total change of $a + b + \frac{ab}{100}$ percent (use negative numbers for falls). So +20% then −20% is −4%, and +25% then −20% is exactly 0.

**The rule of 72.** At $r\%$ a year, a quantity doubles in roughly $\frac{72}{r}$ years. At 12%, about 6 years.

**Round in opposite directions** when you divide: if you round the top up, round the bottom up too, so the errors cancel.

## Shortcuts and traps

> Before you compute anything, say in words what is being compared with what.

- **Base of a percentage change.** "A is 25% more than B" means B is 20% less than A, not 25%.
- **Share up does not mean value up, and value up does not mean share up.** Children's books earned more in 2022 than in 2021 (63 against 60), but their share fell from 20% to 18.5%.
- **Years versus intervals.** 2021 to 2025 is four years of growth.
- **Average of growth rates is not CAGR**, though for small, steady rates the two are close.
- **Cut-off axes** exaggerate changes. Read the numbers, not the heights.
- **Units and scale.** Rs lakh against Rs crore (1 crore = 100 lakh), thousands against millions, and "per cent of" against "per cent".
- **"Cannot be determined"** is a real option. If a question asks about a part and the chart only gives the whole (or a pie gives shares without a total), the answer may be exactly that.
- **Do the questions in the order of the work they need**, not the order printed. Questions that reuse a number you have already computed come first.

Percentage and growth ideas connect to [Simple and compound interest](/lessons/simple-and-compound-interest) (CAGR is compound interest run backwards) and to [Ratios, mixtures and averages](/lessons/ratios-mixtures-averages) (weighted averages are what caselets are made of).

## Test yourself

<details><summary>1. Using the bookshop table, which category grew fastest in 2024 over 2023?</summary>

Fiction $\frac{12}{150} = 8\%$, exam guides $\frac{18}{120} = 15\%$, children $\frac{14}{70} = 20\%$, stationery $\frac{6}{50} = 12\%$. **Children's books, 20%.**
</details>

<details><summary>2. What percentage of total sales in 2022 came from stationery?</summary>

$\frac{46}{340} \approx$ **13.5%**. (Just over $\frac{1}{8} = 12.5\%$, which is a good sanity check.)
</details>

<details><summary>3. By what percentage did the ratio of fiction sales to exam-guide sales change from 2021 to 2025?</summary>

The ratio went from $\frac{120}{80} = 1.5$ to $\frac{180}{150} = 1.2$, a change of $\frac{1.2 - 1.5}{1.5} = $ **a 20% fall**.
</details>

<details><summary>4. A price rises by 25 percent and then falls by 20 percent. What is the overall change?</summary>

$25 - 20 + \frac{25 \times (-20)}{100} = 25 - 20 - 5 = $ **0%**. Check: $1.25 \times 0.8 = 1$.
</details>

<details><summary>5. A city's population grows at 10 percent a year. In roughly how many years does it double?</summary>

Rule of 72: about $\frac{72}{10} \approx 7.2$ years. Exactly, $1.1^7 \approx 1.95$ and $1.1^8 \approx 2.14$, so it doubles during the eighth year (precisely $\frac{\ln 2}{\ln 1.1} \approx 7.27$ years).
</details>

<details><summary>6. In a pie chart, one slice has an angle of 72 degrees and the whole pie represents Rs 15 crore. What is the slice worth?</summary>

$\frac{72}{360} = 20\%$ of Rs 15 crore $= $ **Rs 3 crore**.
</details>

<details><summary>7. A share rose from 20 percent to 25 percent. Give the rise in percentage points and in percent.</summary>

**5 percentage points**, which is a relative rise of $\frac{5}{20} = $ **25%**.
</details>
