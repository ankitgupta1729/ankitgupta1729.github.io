---
slug: simple-and-compound-interest
title: Simple and compound interest, and the interest on interest
subject: Quantitative aptitude
unit: Arithmetic
exams: cat, upsc
level: Beginner to exam level
summary: See exactly where compound interest's extra money comes from, then use that picture to solve interest, growth, depreciation and equal-instalment questions quickly, including the CI minus SI shortcuts.
refs:
  - NCERT Mathematics, Class 8, Comparing Quantities (compound interest) | https://ncert.nic.in/textbook.php
  - Wikipedia: Compound interest | https://en.wikipedia.org/wiki/Compound_interest
  - Wikipedia: Rule of 72 | https://en.wikipedia.org/wiki/Rule_of_72
  - Reserve Bank of India: financial education | https://www.rbi.org.in/FinancialEducation/
---

## Two deposits, one difference

Riya and Kabir each put Rs 10,000 away for three years at 10% a year. Riya's scheme pays **simple interest**: every year she earns 10% of the original Rs 10,000, so Rs 1,000 a year and Rs 3,000 in all. Kabir's scheme pays **compound interest**: each year's interest is added to the balance, and next year's 10% is worked out on the bigger balance.

| Year | Kabir's balance at the start | Interest that year | Balance at the end |
|---|---|---|---|
| 1 | 10,000 | 1,000 | 11,000 |
| 2 | 11,000 | 1,100 | 12,100 |
| 3 | 12,100 | 1,210 | 13,310 |

Kabir ends with Rs 310 more. Where did it come from? Split each year's interest into the part earned on the Rs 10,000 and the part earned on interest from earlier years:

```figure Each year Kabir earns Rs 1,000 on the original deposit, exactly like Riya, plus interest on the interest already credited: Rs 100 in year 2 and Rs 210 in year 3. The coral pieces add to the Rs 310 difference.
<svg viewBox="0 0 560 290" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Stacked bars of the interest earned in years 1, 2 and 3 on Rs 10,000 at 10 percent compound interest, split into interest on principal and interest on earlier interest">
<rect width="560" height="290" fill="#f7f8fe"/>
<g font-family="sans-serif" font-size="13" fill="#1b2160" text-anchor="middle">
<rect x="110" y="110.0" width="70" height="120.0" fill="#2a3bd1"/>
<text x="145" y="175.0" fill="#fff">1000</text>
<text x="145" y="104.0" fill="#64748b">+0</text>
<text x="145" y="250">year 1</text>
<text x="145" y="268" fill="#64748b">Rs 1000</text>
<rect x="240" y="110.0" width="70" height="120.0" fill="#2a3bd1"/>
<text x="275" y="175.0" fill="#fff">1000</text>
<rect x="240" y="98.0" width="70" height="12.0" fill="#e8553a"/>
<text x="275" y="92.0" fill="#e8553a">+100</text>
<text x="275" y="250">year 2</text>
<text x="275" y="268" fill="#64748b">Rs 1100</text>
<rect x="370" y="110.0" width="70" height="120.0" fill="#2a3bd1"/>
<text x="405" y="175.0" fill="#fff">1000</text>
<rect x="370" y="84.8" width="70" height="25.2" fill="#e8553a"/>
<text x="405" y="78.8" fill="#e8553a">+210</text>
<text x="405" y="250">year 3</text>
<text x="405" y="268" fill="#64748b">Rs 1210</text>
<line x1="90" y1="230" x2="420" y2="230" stroke="#1b2160"/>
<rect x="462" y="80" width="16" height="16" fill="#2a3bd1"/><text x="484" y="93" text-anchor="start">on the</text><text x="484" y="110" text-anchor="start">Rs 10,000</text>
<rect x="462" y="130" width="16" height="16" fill="#e8553a"/><text x="484" y="143" text-anchor="start">on earlier</text><text x="484" y="160" text-anchor="start">interest</text>
<text x="265" y="30" font-size="14">simple interest is the blue alone; compound adds the coral</text>
</g></svg>
```

- Year 2: 10% of the Rs 1,000 credited in year 1 is Rs 100.
- Year 3: 10% of the Rs 2,100 credited so far is Rs 210 (that is Rs 200 on the two years of simple interest, plus Rs 10 on the Rs 100).

So compound interest is simple interest **plus interest on interest**. Keep this picture: it gives you the CI minus SI shortcuts for free.

## Simple interest

Interest is the price of using someone's money. Under simple interest it is charged only on the **principal** $P$ (the amount borrowed or deposited), at a rate of $R$ per cent per year for $T$ years:

$$\text{SI} = \frac{P \times R \times T}{100}, \qquad \text{amount } A = P + \text{SI}.$$

Simple interest grows in a straight line: the same amount every year. Two facts follow:

- A sum **doubles** when the interest equals the principal, $RT = 100$. At 12.5% that takes 8 years.
- It becomes $k$ times itself when $RT = 100(k - 1)$. Tripling at 12.5% takes 16 years, not 24.

Time must be in years when $R$ is a yearly rate: 9 months is $\frac{3}{4}$ year, 73 days is $\frac{73}{365} = \frac{1}{5}$ year.

## Compound interest

Under compound interest the interest is added to the principal at the end of each **period**, and the next period's interest is charged on the total. After $n$ years at $R\%$ a year,

$$A = P\left(1 + \frac{R}{100}\right)^{n}, \qquad \text{CI} = A - P.$$

Each year multiplies the balance by the same factor, here 1.1 for 10%. That makes compound interest a chain of **successive percentage increases**, which you can often do in your head: 10% then 10% is $1.1 \times 1.1 = 1.21$, a 21% rise; three years is 33.1%.

```figure Rs 10,000 at 10%: simple interest climbs in a straight line, compound interest bends upwards. Compound doubles the money in about 7.3 years, simple takes 10, and after 20 years the gap is more than Rs 37,000.
<svg viewBox="0 0 560 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Graph of the amount on Rs 10,000 at 10 percent over 20 years: a straight line for simple interest and a curve bending upward for compound interest">
<rect width="560" height="300" fill="#f7f8fe"/>
<g font-family="sans-serif" font-size="13" fill="#1b2160" text-anchor="middle">
<line x1="70" y1="250.0" x2="510" y2="250.0" stroke="#d6daf0"/>
<text x="62" y="254.0" text-anchor="end" fill="#64748b">0k</text>
<line x1="70" y1="220.0" x2="510" y2="220.0" stroke="#d6daf0"/>
<text x="62" y="224.0" text-anchor="end" fill="#64748b">10k</text>
<line x1="70" y1="190.0" x2="510" y2="190.0" stroke="#d6daf0"/>
<text x="62" y="194.0" text-anchor="end" fill="#64748b">20k</text>
<line x1="70" y1="160.0" x2="510" y2="160.0" stroke="#d6daf0"/>
<text x="62" y="164.0" text-anchor="end" fill="#64748b">30k</text>
<line x1="70" y1="130.0" x2="510" y2="130.0" stroke="#d6daf0"/>
<text x="62" y="134.0" text-anchor="end" fill="#64748b">40k</text>
<line x1="70" y1="100.0" x2="510" y2="100.0" stroke="#d6daf0"/>
<text x="62" y="104.0" text-anchor="end" fill="#64748b">50k</text>
<line x1="70" y1="70.0" x2="510" y2="70.0" stroke="#d6daf0"/>
<text x="62" y="74.0" text-anchor="end" fill="#64748b">60k</text>
<line x1="70" y1="40.0" x2="510" y2="40.0" stroke="#d6daf0"/>
<text x="62" y="44.0" text-anchor="end" fill="#64748b">70k</text>
<text x="70.0" y="270" fill="#64748b">0</text>
<text x="180.0" y="270" fill="#64748b">5</text>
<text x="290.0" y="270" fill="#64748b">10</text>
<text x="400.0" y="270" fill="#64748b">15</text>
<text x="510.0" y="270" fill="#64748b">20</text>
<text x="290" y="292">years</text>
<polyline points="70.0,220.0 75.5,219.3 81.0,218.5 86.5,217.8 92.0,217.0 97.5,216.2 103.0,215.4 108.5,214.6 114.0,213.7 119.5,212.8 125.0,211.9 130.5,211.0 136.0,210.1 141.5,209.1 147.0,208.1 152.5,207.1 158.0,206.1 163.5,205.0 169.0,203.9 174.5,202.8 180.0,201.7 185.5,200.5 191.0,199.3 196.5,198.1 202.0,196.9 207.5,195.6 213.0,194.3 218.5,192.9 224.0,191.5 229.5,190.1 235.0,188.7 240.5,187.2 246.0,185.7 251.5,184.1 257.0,182.6 262.5,180.9 268.0,179.3 273.5,177.6 279.0,175.8 284.5,174.0 290.0,172.2 295.5,170.3 301.0,168.4 306.5,166.4 312.0,164.4 317.5,162.3 323.0,160.2 328.5,158.1 334.0,155.8 339.5,153.6 345.0,151.3 350.5,148.9 356.0,146.4 361.5,143.9 367.0,141.4 372.5,138.8 378.0,136.1 383.5,133.3 389.0,130.5 394.5,127.6 400.0,124.7 405.5,121.7 411.0,118.6 416.5,115.4 422.0,112.2 427.5,108.8 433.0,105.4 438.5,101.9 444.0,98.4 449.5,94.7 455.0,91.0 460.5,87.1 466.0,83.2 471.5,79.2 477.0,75.1 482.5,70.8 488.0,66.5 493.5,62.1 499.0,57.6 504.5,52.9 510.0,48.2" fill="none" stroke="#e8553a" stroke-width="3"/>
<line x1="70" y1="220.0" x2="510" y2="160.0" stroke="#2a3bd1" stroke-width="3"/>
<text x="504.0" y="40.2" text-anchor="end" fill="#e8553a">compound: Rs 67,275</text>
<text x="504.0" y="150.0" text-anchor="end" fill="#2a3bd1">simple: Rs 30,000</text>
<circle cx="290.0" cy="190.0" r="5" fill="#2a3bd1"/>
<circle cx="229.9" cy="190.0" r="5" fill="#e8553a"/>
<line x1="70" y1="190.0" x2="290.0" y2="190.0" stroke="#64748b" stroke-dasharray="4 4"/>
<text x="221.9" y="178.0" text-anchor="end" fill="#e8553a">CI doubles: 7.3 y</text>
<text x="298.0" y="208.0" text-anchor="start" fill="#2a3bd1">SI doubles: 10 y</text>
<text x="80" y="28" text-anchor="start">amount (Rs)</text>
</g></svg>
```

### Compounding more often

If interest is added $k$ times a year, the rate per period is $\frac{R}{k}$ and the number of periods is $kn$:

$$A = P\left(1 + \frac{R}{100k}\right)^{kn}.$$

At 10% a year compounded half-yearly, you get 5% every six months. Over one year that is $1.05^2 = 1.1025$, so the **effective annual rate** is 10.25%, a little more than the 10% printed. At 8% compounded quarterly the effective rate is $1.02^4 - 1 \approx 8.24\%$.

### Different rates in different years

Multiply the factors: 10% then 20% then 5% gives $P \times 1.1 \times 1.2 \times 1.05$. Order does not matter. The same formula handles a **fall**: a machine losing 20% of its value each year is worth $P \times 0.8^n$ after $n$ years. This is **depreciation**, and population questions ("grows 4% a year") work the same way.

### The CI minus SI shortcuts

From the picture in the first section, the extra money is pure interest on interest. With $r = \frac{R}{100}$:

$$\text{2 years:}\quad \text{CI} - \text{SI} = P r^2, \qquad \text{3 years:}\quad \text{CI} - \text{SI} = P r^2 (3 + r).$$

For Rs 10,000 at 10%: $10{,}000 \times 0.01 = 100$ for two years, and $10{,}000 \times 0.01 \times 3.1 = 310$ for three, matching the coral blocks.

### How long to double

At compound interest, money doubles in about $\frac{72}{R}$ years (the **rule of 72**). At 8% that predicts 9 years; the exact answer, $\frac{\ln 2}{\ln 1.08}$, is 9.006 years. The rule is an approximation that works best for rates between about 6% and 10%. Exactly, a sum that doubles in $t$ years becomes 4 times in $2t$ and 8 times in $3t$, because each doubling multiplies by the same factor.

## Equal instalments: bringing money back to today

A loan repaid in equal yearly instalments is the hardest standard type, and it becomes easy once you see one idea: **a rupee paid later is worth less than a rupee today**. At 10%, Rs 1.10 paid a year from now is worth Rs 1 now. So to compare payments made at different times, divide each by $(1 + r)$ for every year it lies in the future. This is its **present value**.

The rule for an instalment loan is then simple: the present values of all the instalments add up to the loan.

$$P = \frac{x}{1 + r} + \frac{x}{(1 + r)^2} + \dots + \frac{x}{(1 + r)^n}.$$

```figure A loan of Rs 2,10,000 at 10% repaid in two equal yearly instalments of Rs 1,21,000. Bring each payment back to today: the first is worth Rs 1,10,000 now, the second Rs 1,00,000, and together they repay the loan exactly.
<svg viewBox="0 0 560 270" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Timeline: a loan of Rs 2,10,000 now equals two instalments of Rs 1,21,000 at the ends of years 1 and 2, each discounted back to today">
<rect width="560" height="270" fill="#f7f8fe"/>
<g font-family="sans-serif" font-size="13" fill="#1b2160" text-anchor="middle">
<line x1="50" y1="140" x2="520" y2="140" stroke="#1b2160" stroke-width="2"/>
<line x1="90" y1="133" x2="90" y2="147" stroke="#1b2160" stroke-width="2"/><text x="90" y="166">today</text>
<line x1="290" y1="133" x2="290" y2="147" stroke="#1b2160" stroke-width="2"/><text x="290" y="166">end of year 1</text>
<line x1="480" y1="133" x2="480" y2="147" stroke="#1b2160" stroke-width="2"/><text x="480" y="166">end of year 2</text>
<text x="290" y="124" fill="#15803d" font-weight="bold">pay 1,21,000</text><text x="480" y="124" fill="#15803d" font-weight="bold">pay 1,21,000</text>
<text x="90" y="124" fill="#2a3bd1" font-weight="bold">borrow 2,10,000</text>
<path d="M290 176 Q190 240 100 180" fill="none" stroke="#e8553a" stroke-width="2"/><polygon points="100,180 104,194 113,186" fill="#e8553a"/>
<text x="195" y="236" fill="#e8553a">÷ 1.1, worth 1,10,000 today</text>
<path d="M480 106 Q285 20 100 104" fill="none" stroke="#e8553a" stroke-width="2" stroke-dasharray="6 4"/><polygon points="100,104 106,91 113,101" fill="#e8553a"/>
<text x="290" y="52" fill="#e8553a">÷ 1.21, worth 1,00,000 today</text>
<text x="280" y="262">1,10,000 + 1,00,000 = 2,10,000, exactly the loan</text>
</g></svg>
```

## Worked examples, easy to exam level

**Example 1.** Find the simple interest on Rs 8,000 at 7.5% a year for 4 years.

$\text{SI} = \frac{8000 \times 7.5 \times 4}{100} = $ **Rs 2,400**.

**Example 2.** At simple interest a sum doubles in 8 years. In how many years will it become four times itself?

Doubling means the interest equals $P$ in 8 years, so $R = 12.5\%$. Four times means interest of $3P$, which takes $3 \times 8 = $ **24 years**. (The trap answer, 16, is the compound-interest pattern.)

**Example 3.** Find the compound interest on Rs 16,000 for $1\frac{1}{2}$ years at 10% a year, compounded half-yearly.

Three half-years at 5% each: $A = 16{,}000 \times 1.05^3 = 18{,}522$. **CI = Rs 2,522.**

**Example 4.** The difference between the compound and simple interest on a sum for 2 years at 5% is Rs 25. Find the sum.

$P r^2 = 25$ with $r = 0.05$: $P \times 0.0025 = 25$, so **$P = $ Rs 10,000**.

**Example 5.** A sum at compound interest amounts to Rs 2,420 in 2 years and Rs 2,662 in 3 years. Find the rate and the sum.

The third year's interest is $2662 - 2420 = 242$, earned on 2,420, so the rate is $\frac{242}{2420} = $ **10%**. Then $P = \frac{2420}{1.21} = $ **Rs 2,000**.

**Example 6 (population).** A town's population rose 10% in one year, fell 10% the next and rose 20% the year after. It is now 47,520. What was it three years ago?

The factors multiply: $1.1 \times 0.9 \times 1.2 = 1.188$. So the population was $\frac{47{,}520}{1.188} = $ **40,000**. Note that a 10% rise followed by a 10% fall is a 1% *fall* overall, not zero.

**Example 7 (instalments).** A loan of Rs 2,10,000 at 10% compound interest is repaid in two equal yearly instalments. Find each instalment.

$$\frac{x}{1.1} + \frac{x}{1.21} = 2{,}10{,}000 \;\Rightarrow\; x\cdot\frac{1.1 + 1}{1.21} = 2{,}10{,}000 \;\Rightarrow\; x = \frac{1.21 \times 2{,}10{,}000}{2.1}.$$

**Each instalment is Rs 1,21,000.** Check by following the balance: after year 1 the debt is Rs 2,31,000; paying 1,21,000 leaves 1,10,000; with interest that becomes 1,21,000, which the second payment clears.

**Example 8 (CAT level).** Rs 8,410 is split between A and B and invested at 5% compound interest. A's share after 3 years equals B's share after 5 years. Find the shares.

$A \times 1.05^3 = B \times 1.05^5$, so $\frac{A}{B} = 1.05^2 = 1.1025 = \frac{441}{400}$. That is 841 parts of Rs 10 each: **A gets Rs 4,410 and B gets Rs 4,000**.

```python
from fractions import Fraction as F
x = F(210000) / (F(10, 11) + F(100, 121))   # Example 7: x/1.1 + x/1.21 = 210000
print(x)                                   # 121000
print(  # Example 8: try every whole-rupee split of 8410
      [(8410 - b, b) for b in range(1, 8410)
       if (8410 - b) * F(21, 20)**3 == b * F(21, 20)**5])   # [(4410, 4000)]
```

## Shortcuts and traps

> Simple interest adds the same amount each year; compound interest multiplies by the same factor each year.

- **Read the question for "amount" or "interest".** Many wrong answers are the right amount given as the interest, or the other way round.
- **Half-yearly or quarterly: halve or quarter the rate, double or quadruple the periods.** Never apply the yearly rate to a half-year.
- **Successive changes multiply.** $+10\%$ then $-10\%$ is $0.99$, a 1% loss. $+20\%$ then $+20\%$ is $1.44$, a 44% gain.
- **Under CI, consecutive years' interest grows by the rate.** If year 2's interest is Rs 1,100 and year 3's is Rs 1,210, the rate is $\frac{110}{1100} = 10\%$. Under SI the yearly interest never changes.
- **Know the powers.** $1.1^2 = 1.21$, $1.1^3 = 1.331$, $1.05^2 = 1.1025$, $1.2^2 = 1.44$, $1.2^3 = 1.728$, $1.25^2 = 1.5625$. Exam numbers are chosen to use them.
- **Doubling is different under SI and CI.** Under CI, doubling time $t$ means quadrupling at $2t$; under SI, quadrupling takes $3t$.
- **Instalment questions: discount every payment to today** (or push everything to the final date, if that is easier); never just add the instalments and compare with the loan.
- **The rule of 72 is approximate.** Use it to estimate or to eliminate options, not for an exact type-in answer.

## Test yourself

<details><summary>1. At what rate of simple interest does Rs 5,000 earn Rs 1,200 in 3 years?</summary>

$R = \frac{100 \times 1200}{5000 \times 3} = $ **8%** a year.
</details>

<details><summary>2. Find the compound interest on Rs 12,000 for 2 years at 15 percent a year.</summary>

$12{,}000 \times 1.15^2 = 15{,}870$, so **CI = Rs 3,870**.
</details>

<details><summary>3. The difference between compound and simple interest for 2 years at 20 percent is Rs 144. Find the principal.</summary>

$P \times 0.2^2 = 144$, so $P = \frac{144}{0.04} = $ **Rs 3,600**.
</details>

<details><summary>4. A machine bought for Rs 5,00,000 loses 20 percent of its value each year. What is it worth after 3 years?</summary>

$5{,}00{,}000 \times 0.8^3 = $ **Rs 2,56,000**.
</details>

<details><summary>5. A sum triples in 5 years at compound interest. In how many years will it become 27 times itself?</summary>

$27 = 3^3$, so three tripling periods: **15 years**.
</details>

<details><summary>6. A loan of Rs 33,000 at 20 percent compound interest is repaid in two equal yearly instalments. Find each instalment.</summary>

$\frac{x}{1.2} + \frac{x}{1.44} = 33{,}000$. Multiply by 1.44: $1.2x + x = 47{,}520$, so $x = $ **Rs 21,600**. (Present values: 18,000 + 15,000 = 33,000.)
</details>

<details><summary>7. What is the effective annual rate of 10 percent a year compounded half-yearly?</summary>

$1.05^2 = 1.1025$, so **10.25%**.
</details>
