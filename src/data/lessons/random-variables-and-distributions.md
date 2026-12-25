---
slug: random-variables-and-distributions
title: Random variables and the distributions you must know
subject: Probability and statistics
unit: Probability and statistics
exams: gate, tifr, isi-cmi, iiith
level: Beginner to exam level
summary: Work with PMFs, PDFs and CDFs, compute expectations and variances quickly, recognise the binomial, geometric, Poisson, uniform, exponential and normal families from a word problem, and handle joint distributions, covariance and correlation.
refs:
  - MIT OpenCourseWare RES.6-012: Introduction to Probability | https://ocw.mit.edu/courses/res-6-012-introduction-to-probability-spring-2018/
  - OpenStax: Introductory Statistics (free textbook) | https://openstax.org/details/books/introductory-statistics
  - NPTEL: Probability and Statistics (IIT Kharagpur) | https://nptel.ac.in/courses/111105090
  - Wikipedia: Probability distribution | https://en.wikipedia.org/wiki/Probability_distribution
sims:
  - galton | Galton board: the bell curve from coin flips
---

## A number that depends on luck

Roll two dice and write down the larger of the two numbers. Before you roll, you cannot say what you will write, but you can say a great deal: it is never 0, it is 6 with probability $11/36$ (every outcome except the 25 where both dice show 1 to 5), and over many rolls it averages about 4.47.

A quantity like this, a number attached to each outcome of an experiment, is a **random variable**. Probability questions in GATE, ISI and TIFR are mostly about random variables: what values they take, how likely each is, their average and spread, and how two of them move together. A handful of standard families cover most of what you will meet, and the skill that earns marks is **recognising which family a story describes**.

## PMF, PDF and CDF

Formally a random variable $X$ is a function from the sample space to the real numbers. It is **discrete** if it takes a list of values (counts: heads, defects, arrivals) and **continuous** if it takes values in an interval (times, lengths).

- A discrete $X$ has a **probability mass function** $p(x) = P(X = x)$, with $p(x) \ge 0$ and $\sum_x p(x) = 1$.
- A continuous $X$ has a **probability density function** $f(x) \ge 0$ with $\int f = 1$, and $P(a \le X \le b) = \int_a^b f(x)\,dx$. For a continuous variable $P(X = a) = 0$ for every single $a$, so $<$ and $\le$ give the same probabilities. A density can exceed 1; it is probability per unit length, not a probability.
- Every random variable has a **cumulative distribution function** $F(x) = P(X \le x)$. It rises from 0 to 1, never decreases, and is right-continuous. For a continuous variable $f = F'$; for a discrete one $F$ is a staircase with a jump of $p(x)$ at each value.

```figure The binomial distribution with n = 10 and p = 0.3. The PMF (left) gives each probability as a bar; the CDF (right) adds them up, jumping by the height of each bar.
<svg viewBox="0 0 560 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Left: bar chart of the binomial distribution with n equal to 10 and p equal to 0.3, peaking at 3. Right: its CDF, a staircase rising from 0 to 1">
<rect width="560" height="280" fill="#f7f8fe"/>
<g font-family="sans-serif" font-size="14" fill="#1b2160">
<line x1="55" y1="220" x2="265" y2="220" stroke="#dfe3f3" stroke-width="1"/>
<text x="49" y="225" font-size="13" fill="#64748b" text-anchor="end">0.0</text>
<line x1="55" y1="156.7" x2="265" y2="156.7" stroke="#dfe3f3" stroke-width="1"/>
<text x="49" y="161.7" font-size="13" fill="#64748b" text-anchor="end">0.1</text>
<line x1="55" y1="93.3" x2="265" y2="93.3" stroke="#dfe3f3" stroke-width="1"/>
<text x="49" y="98.3" font-size="13" fill="#64748b" text-anchor="end">0.2</text>
<line x1="55" y1="30" x2="265" y2="30" stroke="#dfe3f3" stroke-width="1"/>
<text x="49" y="35" font-size="13" fill="#64748b" text-anchor="end">0.3</text>
<line x1="66.2" y1="220" x2="66.2" y2="225" stroke="#64748b" stroke-width="1"/>
<text x="66.2" y="240" font-size="13" fill="#64748b" text-anchor="middle">0</text>
<line x1="103.8" y1="220" x2="103.8" y2="225" stroke="#64748b" stroke-width="1"/>
<text x="103.8" y="240" font-size="13" fill="#64748b" text-anchor="middle">2</text>
<line x1="141.2" y1="220" x2="141.2" y2="225" stroke="#64748b" stroke-width="1"/>
<text x="141.2" y="240" font-size="13" fill="#64748b" text-anchor="middle">4</text>
<line x1="178.8" y1="220" x2="178.8" y2="225" stroke="#64748b" stroke-width="1"/>
<text x="178.8" y="240" font-size="13" fill="#64748b" text-anchor="middle">6</text>
<line x1="216.2" y1="220" x2="216.2" y2="225" stroke="#64748b" stroke-width="1"/>
<text x="216.2" y="240" font-size="13" fill="#64748b" text-anchor="middle">8</text>
<line x1="253.8" y1="220" x2="253.8" y2="225" stroke="#64748b" stroke-width="1"/>
<text x="253.8" y="240" font-size="13" fill="#64748b" text-anchor="middle">10</text>
<line x1="55" y1="220" x2="265" y2="220" stroke="#1b2160" stroke-width="1.5"/>
<line x1="55" y1="30" x2="55" y2="220" stroke="#1b2160" stroke-width="1.5"/>
<text x="160" y="260" font-size="14" fill="#1b2160" text-anchor="middle">k</text>
<text x="11" y="125" font-size="14" fill="#1b2160" text-anchor="middle" transform="rotate(-90 11 125)">P(X = k)</text>
<rect x="59.2" y="202.1" width="14" height="17.9" rx="0" fill="#c9d0f5" stroke="#2a3bd1" stroke-width="1"/>
<rect x="78" y="143.3" width="14" height="76.7" rx="0" fill="#c9d0f5" stroke="#2a3bd1" stroke-width="1"/>
<rect x="96.8" y="72.1" width="14" height="147.9" rx="0" fill="#c9d0f5" stroke="#2a3bd1" stroke-width="1"/>
<rect x="115.5" y="51" width="14" height="169" rx="0" fill="#2a3bd1" stroke="#2a3bd1" stroke-width="1"/>
<rect x="134.2" y="93.3" width="14" height="126.7" rx="0" fill="#c9d0f5" stroke="#2a3bd1" stroke-width="1"/>
<rect x="153" y="154.8" width="14" height="65.2" rx="0" fill="#c9d0f5" stroke="#2a3bd1" stroke-width="1"/>
<rect x="171.8" y="196.7" width="14" height="23.3" rx="0" fill="#c9d0f5" stroke="#2a3bd1" stroke-width="1"/>
<rect x="190.5" y="214.3" width="14" height="5.7" rx="0" fill="#c9d0f5" stroke="#2a3bd1" stroke-width="1"/>
<rect x="209.2" y="219.1" width="14" height="0.9" rx="0" fill="#c9d0f5" stroke="#2a3bd1" stroke-width="1"/>
<rect x="228" y="219.9" width="14" height="0.1" rx="0" fill="#c9d0f5" stroke="#2a3bd1" stroke-width="1"/>
<rect x="246.8" y="220" width="14" height="0" rx="0" fill="#c9d0f5" stroke="#2a3bd1" stroke-width="1"/>
<text x="122.5" y="43" font-size="13" fill="#2a3bd1" text-anchor="middle">0.267</text>
<line x1="335" y1="220" x2="545" y2="220" stroke="#dfe3f3" stroke-width="1"/>
<text x="329" y="225" font-size="13" fill="#64748b" text-anchor="end">0</text>
<line x1="335" y1="129.5" x2="545" y2="129.5" stroke="#dfe3f3" stroke-width="1"/>
<text x="329" y="134.5" font-size="13" fill="#64748b" text-anchor="end">0.5</text>
<line x1="335" y1="39" x2="545" y2="39" stroke="#dfe3f3" stroke-width="1"/>
<text x="329" y="44" font-size="13" fill="#64748b" text-anchor="end">1</text>
<line x1="346.2" y1="220" x2="346.2" y2="225" stroke="#64748b" stroke-width="1"/>
<text x="346.2" y="240" font-size="13" fill="#64748b" text-anchor="middle">0</text>
<line x1="383.8" y1="220" x2="383.8" y2="225" stroke="#64748b" stroke-width="1"/>
<text x="383.8" y="240" font-size="13" fill="#64748b" text-anchor="middle">2</text>
<line x1="421.2" y1="220" x2="421.2" y2="225" stroke="#64748b" stroke-width="1"/>
<text x="421.2" y="240" font-size="13" fill="#64748b" text-anchor="middle">4</text>
<line x1="458.8" y1="220" x2="458.8" y2="225" stroke="#64748b" stroke-width="1"/>
<text x="458.8" y="240" font-size="13" fill="#64748b" text-anchor="middle">6</text>
<line x1="496.2" y1="220" x2="496.2" y2="225" stroke="#64748b" stroke-width="1"/>
<text x="496.2" y="240" font-size="13" fill="#64748b" text-anchor="middle">8</text>
<line x1="533.8" y1="220" x2="533.8" y2="225" stroke="#64748b" stroke-width="1"/>
<text x="533.8" y="240" font-size="13" fill="#64748b" text-anchor="middle">10</text>
<line x1="335" y1="220" x2="545" y2="220" stroke="#1b2160" stroke-width="1.5"/>
<line x1="335" y1="30" x2="335" y2="220" stroke="#1b2160" stroke-width="1.5"/>
<text x="440" y="260" font-size="14" fill="#1b2160" text-anchor="middle">x</text>
<text x="291" y="125" font-size="14" fill="#1b2160" text-anchor="middle" transform="rotate(-90 291 125)">F(x) = P(X ≤ x)</text>
<line x1="346.2" y1="214.9" x2="365" y2="214.9" stroke="#e8553a" stroke-width="2.5"/>
<circle cx="346.2" cy="214.9" r="3" fill="#e8553a" stroke="#e8553a" stroke-width="1"/>
<line x1="365" y1="193" x2="383.8" y2="193" stroke="#e8553a" stroke-width="2.5"/>
<circle cx="365" cy="193" r="3" fill="#e8553a" stroke="#e8553a" stroke-width="1"/>
<line x1="383.8" y1="150.7" x2="402.5" y2="150.7" stroke="#e8553a" stroke-width="2.5"/>
<circle cx="383.8" cy="150.7" r="3" fill="#e8553a" stroke="#e8553a" stroke-width="1"/>
<line x1="402.5" y1="102.5" x2="421.2" y2="102.5" stroke="#e8553a" stroke-width="2.5"/>
<circle cx="402.5" cy="102.5" r="3" fill="#e8553a" stroke="#e8553a" stroke-width="1"/>
<line x1="421.2" y1="66.2" x2="440" y2="66.2" stroke="#e8553a" stroke-width="2.5"/>
<circle cx="421.2" cy="66.2" r="3" fill="#e8553a" stroke="#e8553a" stroke-width="1"/>
<line x1="440" y1="47.6" x2="458.8" y2="47.6" stroke="#e8553a" stroke-width="2.5"/>
<circle cx="440" cy="47.6" r="3" fill="#e8553a" stroke="#e8553a" stroke-width="1"/>
<line x1="458.8" y1="41" x2="477.5" y2="41" stroke="#e8553a" stroke-width="2.5"/>
<circle cx="458.8" cy="41" r="3" fill="#e8553a" stroke="#e8553a" stroke-width="1"/>
<line x1="477.5" y1="39.3" x2="496.2" y2="39.3" stroke="#e8553a" stroke-width="2.5"/>
<circle cx="477.5" cy="39.3" r="3" fill="#e8553a" stroke="#e8553a" stroke-width="1"/>
<line x1="496.2" y1="39.1" x2="515" y2="39.1" stroke="#e8553a" stroke-width="2.5"/>
<circle cx="496.2" cy="39.1" r="3" fill="#e8553a" stroke="#e8553a" stroke-width="1"/>
<line x1="515" y1="39" x2="533.8" y2="39" stroke="#e8553a" stroke-width="2.5"/>
<circle cx="515" cy="39" r="3" fill="#e8553a" stroke="#e8553a" stroke-width="1"/>
<line x1="533.8" y1="39" x2="545" y2="39" stroke="#e8553a" stroke-width="2.5"/>
<circle cx="533.8" cy="39" r="3" fill="#e8553a" stroke="#e8553a" stroke-width="1"/>
<line x1="335" y1="220" x2="346.2" y2="220" stroke="#e8553a" stroke-width="2.5"/>
</g>
</svg>
```

**Worked example 1.** $X$ is the larger of two fair dice. Find its PMF and mean.

$P(X \le k) = (k/6)^2$, since both dice must be at most $k$. So $P(X = k) = \dfrac{k^2 - (k-1)^2}{36} = \dfrac{2k-1}{36}$: $\tfrac{1}{36}, \tfrac{3}{36}, \dots, \tfrac{11}{36}$. Then $E[X] = \sum_k k \cdot \tfrac{2k-1}{36} = \tfrac{161}{36} \approx$ **4.47**. Notice the trick: getting the CDF first was easier than the PMF.

**Worked example 2.** $f(x) = kx^2$ on $[0, 2]$ and 0 elsewhere. Find $k$, $P(X > 1)$, $E[X]$ and $\operatorname{Var}(X)$.

$\int_0^2 kx^2\,dx = 8k/3 = 1$, so $k = 3/8$. $P(X > 1) = \tfrac38 \int_1^2 x^2\,dx = \tfrac38 \cdot \tfrac73 = \tfrac78$. $E[X] = \tfrac38\int_0^2 x^3\,dx = \tfrac38 \cdot 4 = 1.5$. $E[X^2] = \tfrac38 \cdot \tfrac{32}{5} = 2.4$, so **$\operatorname{Var}(X) = 2.4 - 2.25 = 0.15$**.

## Expectation and variance

The **expectation** is the probability-weighted average: $E[X] = \sum_x x\,p(x)$ or $\int x f(x)\,dx$. To average a function of $X$ you do not need the distribution of $g(X)$; just weight $g$:

$$E[g(X)] = \sum_x g(x)\,p(x) \quad\text{or}\quad \int g(x) f(x)\,dx.$$

**Linearity** is the most useful fact in the subject: $E[aX + bY + c] = aE[X] + bE[Y] + c$, for **any** $X$ and $Y$, independent or not.

The **variance** measures spread around the mean:

$$\operatorname{Var}(X) = E[(X - \mu)^2] = E[X^2] - (E[X])^2, \qquad \operatorname{Var}(aX + b) = a^2 \operatorname{Var}(X).$$

The standard deviation $\sigma$ is its square root, in the same units as $X$. Shifting by $b$ does not change spread; scaling by $a$ scales $\sigma$ by $|a|$.

### The indicator trick

To find the mean of a count, write it as a sum of **indicators** $I_j$ (1 if event $j$ happens, 0 if not). Since $E[I_j] = P(\text{event } j)$, linearity gives $E[\text{count}] = \sum_j P(\text{event } j)$, with no need for the distribution.

**Worked example 3 (ISI style).** $n$ letters are put into $n$ envelopes at random. Expected number in the right envelope?

Let $I_j = 1$ if letter $j$ is right; $P(I_j = 1) = 1/n$. So $E = n \cdot \tfrac1n =$ **1**, for every $n$. (The variance is also 1: $E[I_iI_j] = \tfrac{1}{n(n-1)}$ for $i \ne j$, so $E[N^2] = 1 + n(n-1)\cdot\tfrac{1}{n(n-1)} = 2$ and $\operatorname{Var} = 2 - 1 = 1$.)

## The discrete families

| Name | Story | PMF | Mean | Variance |
|---|---|---|---|---|
| Bernoulli$(p)$ | one trial, success 1 | $P(1) = p$ | $p$ | $p(1-p)$ |
| Binomial$(n, p)$ | successes in $n$ independent trials | $\binom{n}{k}p^k(1-p)^{n-k}$ | $np$ | $np(1-p)$ |
| Geometric$(p)$ | trials up to and including the first success | $(1-p)^{k-1}p$, $k \ge 1$ | $1/p$ | $(1-p)/p^2$ |
| Poisson$(\lambda)$ | rare events in a fixed window | $e^{-\lambda}\lambda^k/k!$ | $\lambda$ | $\lambda$ |

**Binomial.** A binomial count is a sum of $n$ independent Bernoulli indicators, so $E = np$ by linearity, and, because variances of independent variables add, $\operatorname{Var} = np(1-p)$.

**Worked example 4.** A student guesses all 10 questions of a test with 4 options each. Probability of at least 3 correct?

$X \sim \text{Bin}(10, 0.25)$. $P(X \ge 3) = 1 - P(0) - P(1) - P(2) = 1 - 0.0563 - 0.1877 - 0.2816 \approx$ **0.474**.

**Geometric.** Its mean comes from conditioning on the first trial: with probability $p$ you are done after 1 trial, otherwise you have used one trial and are back where you started. So $E = 1 + (1-p)E$, giving $E = 1/p$. Expected rolls of a die until the first six: 6. Some books count the failures before the first success instead; that version has mean $(1-p)/p$. Check which one a question means.

**Poisson.** If $n$ is large, $p$ small and $np = \lambda$ moderate, binomial probabilities are close to Poisson ones. Indeed

$$\binom{n}{k}\Big(\frac{\lambda}{n}\Big)^k\Big(1 - \frac{\lambda}{n}\Big)^{n-k} = \frac{\lambda^k}{k!}\cdot\frac{n(n-1)\cdots(n-k+1)}{n^k}\cdot\Big(1-\frac{\lambda}{n}\Big)^{n}\Big(1-\frac{\lambda}{n}\Big)^{-k}.$$

As $n \to \infty$ the middle fraction tends to 1, $(1 - \lambda/n)^n \to e^{-\lambda}$, and the last factor tends to 1, leaving $e^{-\lambda}\lambda^k/k!$. For Bin$(100, 0.03)$ and Poisson(3), $P(X = 2)$ is 0.2252 against 0.2240.

Two Poisson facts that save time: the sum of independent Poisson($\lambda_1$) and Poisson($\lambda_2$) is Poisson($\lambda_1 + \lambda_2$), and a rate scales with the window (3 per minute means 6 per two minutes).

**Worked example 5.** A server gets on average 3 requests a minute. Probability of no request in a given minute? Of at most 2 requests in two minutes?

$P(0) = e^{-3} \approx$ **0.0498**. In two minutes $\lambda = 6$: $e^{-6}(1 + 6 + 18) = 25e^{-6} \approx$ **0.062**.

## The continuous families

| Name | Density | Mean | Variance | CDF or key fact |
|---|---|---|---|---|
| Uniform$(a, b)$ | $\dfrac{1}{b-a}$ on $[a, b]$ | $\dfrac{a+b}{2}$ | $\dfrac{(b-a)^2}{12}$ | $F(x) = \dfrac{x-a}{b-a}$ |
| Exponential$(\lambda)$ | $\lambda e^{-\lambda x}$, $x \ge 0$ | $1/\lambda$ | $1/\lambda^2$ | $P(X > t) = e^{-\lambda t}$ |
| Normal$(\mu, \sigma^2)$ | $\dfrac{1}{\sigma\sqrt{2\pi}}e^{-(x-\mu)^2/2\sigma^2}$ | $\mu$ | $\sigma^2$ | $Z = (X - \mu)/\sigma$ is standard normal |

### Exponential and memorylessness

The exponential is the waiting time between events of a Poisson process with rate $\lambda$: no arrival in time $t$ means a Poisson($\lambda t$) count of zero, probability $e^{-\lambda t}$. It is **memoryless**:

$$P(X > s + t \mid X > s) = \frac{e^{-\lambda(s+t)}}{e^{-\lambda s}} = e^{-\lambda t} = P(X > t).$$

Having waited $s$ hours tells you nothing about the remaining wait. Among continuous distributions only the exponential has this property; among discrete ones, only the geometric.

**Worked example 6.** A bulb's life is exponential with mean 1000 hours. It has already lasted 500 hours. Probability it lasts beyond 1500 hours?

By memorylessness this is $P(X > 1000) = e^{-1000/1000} = e^{-1} \approx$ **0.368**.

Another frequent fact: if $X_1, \dots, X_n$ are independent exponentials with rates $\lambda_i$, then $\min X_i$ is exponential with rate $\sum \lambda_i$, because $P(\min > t) = \prod e^{-\lambda_i t}$.

### The normal distribution

The bell curve appears whenever many small independent effects add up (the [central limit theorem](/lessons/central-limit-theorem) makes this precise). To use tables, **standardise**: $Z = (X - \mu)/\sigma$ has mean 0 and variance 1, and $P(X \le x) = \Phi\big((x - \mu)/\sigma\big)$, where $\Phi$ is the standard normal CDF. By symmetry $\Phi(-z) = 1 - \Phi(z)$.

```figure The 68–95–99.7 rule: a normal variable falls within one, two and three standard deviations of its mean with probabilities about 0.683, 0.954 and 0.997.
<svg viewBox="0 0 560 270" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Standard normal bell curve with the regions within one, two and three standard deviations of the mean shaded, holding about 68, 95 and 99.7 percent of the probability">
<rect width="560" height="270" fill="#f7f8fe"/>
<g font-family="sans-serif" font-size="14" fill="#1b2160">
<polygon points="80,215 80,213 84,212.7 88,212.2 92,211.7 96,211.1 100,210.4 104,209.6 108,208.7 112,207.7 116,206.5 120,205.1 124,203.6 128,201.9 132,200 136,198 140,195.6 144,193.1 148,190.3 152,187.2 156,183.8 160,180.2 164,176.3 168,172.1 172,167.7 176,163 180,158 184,152.7 188,147.2 192,141.5 196,135.6 200,129.5 204,123.2 208,116.9 212,110.5 216,104.2 220,97.8 224,91.5 228,85.4 232,79.4 236,73.7 240,68.2 244,63.1 248,58.4 252,54.1 256,50.3 260,47 264,44.3 268,42.1 272,40.5 276,39.6 280,39.3 284,39.6 288,40.5 292,42.1 296,44.3 300,47 304,50.3 308,54.1 312,58.4 316,63.1 320,68.2 324,73.7 328,79.4 332,85.4 336,91.5 340,97.8 344,104.2 348,110.5 352,116.9 356,123.2 360,129.5 364,135.6 368,141.5 372,147.2 376,152.7 380,158 384,163 388,167.7 392,172.1 396,176.3 400,180.2 404,183.8 408,187.2 412,190.3 416,193.1 420,195.6 424,198 428,200 432,201.9 436,203.6 440,205.1 444,206.5 448,207.7 452,208.7 456,209.6 460,210.4 464,211.1 468,211.7 472,212.2 476,212.7 480,213 480,215" fill="#dfe3f3" stroke="none" stroke-width="1"/>
<polygon points="146.7,215 146.7,191.2 149.3,189.3 152,187.2 154.7,185 157.3,182.7 160,180.2 162.7,177.7 165.3,175 168,172.1 170.7,169.2 173.3,166.1 176,163 178.7,159.6 181.3,156.2 184,152.7 186.7,149 189.3,145.3 192,141.5 194.7,137.5 197.3,133.5 200,129.5 202.7,125.3 205.3,121.1 208,116.9 210.7,112.7 213.3,108.4 216,104.2 218.7,99.9 221.3,95.7 224,91.5 226.7,87.4 229.3,83.4 232,79.4 234.7,75.5 237.3,71.8 240,68.2 242.7,64.8 245.3,61.5 248,58.4 250.7,55.5 253.3,52.8 256,50.3 258.7,48 261.3,46 264,44.3 266.7,42.8 269.3,41.5 272,40.5 274.7,39.8 277.3,39.4 280,39.3 282.7,39.4 285.3,39.8 288,40.5 290.7,41.5 293.3,42.8 296,44.3 298.7,46 301.3,48 304,50.3 306.7,52.8 309.3,55.5 312,58.4 314.7,61.5 317.3,64.8 320,68.2 322.7,71.8 325.3,75.5 328,79.4 330.7,83.4 333.3,87.4 336,91.5 338.7,95.7 341.3,99.9 344,104.2 346.7,108.4 349.3,112.7 352,116.9 354.7,121.1 357.3,125.3 360,129.5 362.7,133.5 365.3,137.5 368,141.5 370.7,145.3 373.3,149 376,152.7 378.7,156.2 381.3,159.6 384,163 386.7,166.1 389.3,169.2 392,172.1 394.7,175 397.3,177.7 400,180.2 402.7,182.7 405.3,185 408,187.2 410.7,189.3 413.3,191.2 413.3,215" fill="#b9c3f2" stroke="none" stroke-width="1"/>
<polygon points="213.3,215 213.3,108.4 214.7,106.3 216,104.2 217.3,102 218.7,99.9 220,97.8 221.3,95.7 222.7,93.6 224,91.5 225.3,89.4 226.7,87.4 228,85.4 229.3,83.4 230.7,81.4 232,79.4 233.3,77.5 234.7,75.5 236,73.7 237.3,71.8 238.7,70 240,68.2 241.3,66.5 242.7,64.8 244,63.1 245.3,61.5 246.7,59.9 248,58.4 249.3,56.9 250.7,55.5 252,54.1 253.3,52.8 254.7,51.5 256,50.3 257.3,49.1 258.7,48 260,47 261.3,46 262.7,45.1 264,44.3 265.3,43.5 266.7,42.8 268,42.1 269.3,41.5 270.7,41 272,40.5 273.3,40.2 274.7,39.8 276,39.6 277.3,39.4 278.7,39.3 280,39.3 281.3,39.3 282.7,39.4 284,39.6 285.3,39.8 286.7,40.2 288,40.5 289.3,41 290.7,41.5 292,42.1 293.3,42.8 294.7,43.5 296,44.3 297.3,45.1 298.7,46 300,47 301.3,48 302.7,49.1 304,50.3 305.3,51.5 306.7,52.8 308,54.1 309.3,55.5 310.7,56.9 312,58.4 313.3,59.9 314.7,61.5 316,63.1 317.3,64.8 318.7,66.5 320,68.2 321.3,70 322.7,71.8 324,73.7 325.3,75.5 326.7,77.5 328,79.4 329.3,81.4 330.7,83.4 332,85.4 333.3,87.4 334.7,89.4 336,91.5 337.3,93.6 338.7,95.7 340,97.8 341.3,99.9 342.7,102 344,104.2 345.3,106.3 346.7,108.4 346.7,215" fill="#7f90e6" stroke="none" stroke-width="1"/>
<polyline points="40,214.7 42.4,214.7 44.8,214.7 47.2,214.6 49.6,214.6 52,214.5 54.4,214.4 56.8,214.4 59.2,214.3 61.6,214.2 64,214.1 66.4,214 68.8,213.8 71.2,213.7 73.6,213.5 76,213.4 78.4,213.2 80.8,213 83.2,212.7 85.6,212.5 88,212.2 90.4,211.9 92.8,211.6 95.2,211.2 97.6,210.8 100,210.4 102.4,209.9 104.8,209.4 107.2,208.9 109.6,208.3 112,207.7 114.4,207 116.8,206.2 119.2,205.4 121.6,204.6 124,203.6 126.4,202.6 128.8,201.6 131.2,200.4 133.6,199.2 136,198 138.4,196.6 140.8,195.1 143.2,193.6 145.6,192 148,190.3 150.4,188.4 152.8,186.5 155.2,184.5 157.6,182.4 160,180.2 162.4,177.9 164.8,175.5 167.2,173 169.6,170.4 172,167.7 174.4,164.9 176.8,162 179.2,159 181.6,155.9 184,152.7 186.4,149.4 188.8,146.1 191.2,142.6 193.6,139.1 196,135.6 198.4,131.9 200.8,128.2 203.2,124.5 205.6,120.7 208,116.9 210.4,113.1 212.8,109.3 215.2,105.4 217.6,101.6 220,97.8 222.4,94 224.8,90.3 227.2,86.6 229.6,83 232,79.4 234.4,75.9 236.8,72.6 239.2,69.3 241.6,66.1 244,63.1 246.4,60.2 248.8,57.5 251.2,54.9 253.6,52.5 256,50.3 258.4,48.3 260.8,46.4 263.2,44.8 265.6,43.3 268,42.1 270.4,41.1 272.8,40.3 275.2,39.7 277.6,39.4 280,39.3 282.4,39.4 284.8,39.7 287.2,40.3 289.6,41.1 292,42.1 294.4,43.3 296.8,44.8 299.2,46.4 301.6,48.3 304,50.3 306.4,52.5 308.8,54.9 311.2,57.5 313.6,60.2 316,63.1 318.4,66.1 320.8,69.3 323.2,72.6 325.6,75.9 328,79.4 330.4,83 332.8,86.6 335.2,90.3 337.6,94 340,97.8 342.4,101.6 344.8,105.4 347.2,109.3 349.6,113.1 352,116.9 354.4,120.7 356.8,124.5 359.2,128.2 361.6,131.9 364,135.6 366.4,139.1 368.8,142.6 371.2,146.1 373.6,149.4 376,152.7 378.4,155.9 380.8,159 383.2,162 385.6,164.9 388,167.7 390.4,170.4 392.8,173 395.2,175.5 397.6,177.9 400,180.2 402.4,182.4 404.8,184.5 407.2,186.5 409.6,188.4 412,190.3 414.4,192 416.8,193.6 419.2,195.1 421.6,196.6 424,198 426.4,199.2 428.8,200.4 431.2,201.6 433.6,202.6 436,203.6 438.4,204.6 440.8,205.4 443.2,206.2 445.6,207 448,207.7 450.4,208.3 452.8,208.9 455.2,209.4 457.6,209.9 460,210.4 462.4,210.8 464.8,211.2 467.2,211.6 469.6,211.9 472,212.2 474.4,212.5 476.8,212.7 479.2,213 481.6,213.2 484,213.4 486.4,213.5 488.8,213.7 491.2,213.8 493.6,214 496,214.1 498.4,214.2 500.8,214.3 503.2,214.4 505.6,214.4 508,214.5 510.4,214.6 512.8,214.6 515.2,214.7 517.6,214.7 520,214.7" fill="none" stroke="#1b2160" stroke-width="2.5"/>
<line x1="40" y1="215" x2="520" y2="215" stroke="#1b2160" stroke-width="1.5"/>
<line x1="80" y1="215" x2="80" y2="220" stroke="#64748b" stroke-width="1"/>
<text x="80" y="236" font-size="13" fill="#64748b" text-anchor="middle">μ−3σ</text>
<line x1="146.7" y1="215" x2="146.7" y2="220" stroke="#64748b" stroke-width="1"/>
<text x="146.7" y="236" font-size="13" fill="#64748b" text-anchor="middle">μ−2σ</text>
<line x1="213.3" y1="215" x2="213.3" y2="220" stroke="#64748b" stroke-width="1"/>
<text x="213.3" y="236" font-size="13" fill="#64748b" text-anchor="middle">μ−σ</text>
<line x1="280" y1="215" x2="280" y2="220" stroke="#64748b" stroke-width="1"/>
<text x="280" y="236" font-size="13" fill="#64748b" text-anchor="middle">μ</text>
<line x1="346.7" y1="215" x2="346.7" y2="220" stroke="#64748b" stroke-width="1"/>
<text x="346.7" y="236" font-size="13" fill="#64748b" text-anchor="middle">μ+σ</text>
<line x1="413.3" y1="215" x2="413.3" y2="220" stroke="#64748b" stroke-width="1"/>
<text x="413.3" y="236" font-size="13" fill="#64748b" text-anchor="middle">μ+2σ</text>
<line x1="480" y1="215" x2="480" y2="220" stroke="#64748b" stroke-width="1"/>
<text x="480" y="236" font-size="13" fill="#64748b" text-anchor="middle">μ+3σ</text>
<text x="280" y="140.1" font-size="14" fill="#fff" text-anchor="middle" font-weight="bold">68.3%</text>
<line x1="173.3" y1="126.9" x2="173.3" y2="181.6" stroke="#1b2160" stroke-width="1.5"/>
<polygon points="173.3,188.6 169.8,181.6 176.8,181.6" fill="#1b2160" stroke="none" stroke-width="1"/>
<text x="173.3" y="118.1" font-size="13" fill="#1b2160" text-anchor="end">95.4% in ±2σ</text>
<line x1="453.3" y1="157.7" x2="453.3" y2="199.2" stroke="#1b2160" stroke-width="1.5"/>
<polygon points="453.3,206.2 449.8,199.2 456.8,199.2" fill="#1b2160" stroke="none" stroke-width="1"/>
<text x="453.3" y="148.9" font-size="13" fill="#1b2160" text-anchor="start">99.7% in ±3σ</text>
<text x="280" y="262" font-size="13" fill="#64748b" text-anchor="middle">each tail beyond 1.96σ holds 2.5%</text>
</g>
</svg>
```

Values to remember: $\Phi(1) = 0.8413$, $\Phi(1.5) = 0.9332$, $\Phi(1.645) = 0.95$, $\Phi(1.96) = 0.975$, $\Phi(2.576) = 0.995$.

**Worked example 7.** Marks are normal with mean 60 and standard deviation 10. What fraction score above 75? Between 50 and 70?

$P(X > 75) = 1 - \Phi(1.5) = 1 - 0.9332 =$ **0.0668**. $P(50 < X < 70) = \Phi(1) - \Phi(-1) = 2(0.8413) - 1 =$ **0.6827**.

A linear combination of independent normals is normal: if $X \sim N(\mu_1, \sigma_1^2)$ and $Y \sim N(\mu_2, \sigma_2^2)$ are independent, $X - Y \sim N(\mu_1 - \mu_2, \sigma_1^2 + \sigma_2^2)$. The variances **add** even for a difference.

### Functions of a random variable

To find the distribution of $Y = g(X)$, work with the CDF. If $X \sim U(0, 1)$ and $Y = -\ln(X)/\lambda$, then for $y \ge 0$: $P(Y > y) = P(X < e^{-\lambda y}) = e^{-\lambda y}$, so **$Y$ is exponential($\lambda$)**. This is how computers turn uniform random numbers into exponential ones. For a strictly increasing $g$, the same steps give the density formula $f_Y(y) = f_X(g^{-1}(y))\,\big|\tfrac{d}{dy}g^{-1}(y)\big|$.

## Joint distributions, covariance and correlation

Two random variables on the same experiment have a **joint** distribution: a table $p(x, y) = P(X = x, Y = y)$ in the discrete case, a density $f(x, y)$ in the continuous case. Summing (or integrating) out one variable gives the **marginal** of the other.

```figure A joint PMF. Row sums give the distribution of X (gold) and column sums the distribution of Y (green). X and Y are not independent: P(X = 0, Y = 0) = 0.20, but P(X = 0)P(Y = 0) = 0.30 × 0.35 = 0.105.
<svg viewBox="0 0 560 250" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="A joint probability table for X taking 0, 1, 2 and Y taking 0, 1, with row sums giving the marginal of X and column sums the marginal of Y">
<rect width="560" height="250" fill="#f7f8fe"/>
<g font-family="sans-serif" font-size="14" fill="#1b2160">
<text x="260" y="26" font-size="15" fill="#1b2160" text-anchor="middle" font-weight="bold">Y</text>
<rect x="150" y="40" width="110" height="40" rx="0" fill="#e6e9fb" stroke="#1b2160" stroke-width="1"/>
<text x="205" y="66" font-size="14" fill="#1b2160" text-anchor="middle" font-weight="bold">Y = 0</text>
<rect x="260" y="40" width="110" height="40" rx="0" fill="#e6e9fb" stroke="#1b2160" stroke-width="1"/>
<text x="315" y="66" font-size="14" fill="#1b2160" text-anchor="middle" font-weight="bold">Y = 1</text>
<rect x="370" y="40" width="110" height="40" rx="0" fill="#fff4d6" stroke="#1b2160" stroke-width="1"/>
<text x="425" y="66" font-size="14" fill="#b7791f" text-anchor="middle" font-weight="bold">P(X = x)</text>
<text x="70" y="146" font-size="15" fill="#1b2160" text-anchor="middle" font-weight="bold">X</text>
<rect x="62" y="80" width="88" height="40" rx="0" fill="#e6e9fb" stroke="#1b2160" stroke-width="1"/>
<text x="106" y="106" font-size="14" fill="#1b2160" text-anchor="middle" font-weight="bold">X = 0</text>
<rect x="150" y="80" width="110" height="40" rx="0" fill="#fff" stroke="#1b2160" stroke-width="1"/>
<text x="205" y="106" font-size="15" fill="#1b2160" text-anchor="middle">0.20</text>
<rect x="260" y="80" width="110" height="40" rx="0" fill="#fff" stroke="#1b2160" stroke-width="1"/>
<text x="315" y="106" font-size="15" fill="#1b2160" text-anchor="middle">0.10</text>
<rect x="370" y="80" width="110" height="40" rx="0" fill="#fff4d6" stroke="#1b2160" stroke-width="1"/>
<text x="425" y="106" font-size="15" fill="#b7791f" text-anchor="middle" font-weight="bold">0.30</text>
<rect x="62" y="120" width="88" height="40" rx="0" fill="#e6e9fb" stroke="#1b2160" stroke-width="1"/>
<text x="106" y="146" font-size="14" fill="#1b2160" text-anchor="middle" font-weight="bold">X = 1</text>
<rect x="150" y="120" width="110" height="40" rx="0" fill="#fff" stroke="#1b2160" stroke-width="1"/>
<text x="205" y="146" font-size="15" fill="#1b2160" text-anchor="middle">0.10</text>
<rect x="260" y="120" width="110" height="40" rx="0" fill="#fff" stroke="#1b2160" stroke-width="1"/>
<text x="315" y="146" font-size="15" fill="#1b2160" text-anchor="middle">0.20</text>
<rect x="370" y="120" width="110" height="40" rx="0" fill="#fff4d6" stroke="#1b2160" stroke-width="1"/>
<text x="425" y="146" font-size="15" fill="#b7791f" text-anchor="middle" font-weight="bold">0.30</text>
<rect x="62" y="160" width="88" height="40" rx="0" fill="#e6e9fb" stroke="#1b2160" stroke-width="1"/>
<text x="106" y="186" font-size="14" fill="#1b2160" text-anchor="middle" font-weight="bold">X = 2</text>
<rect x="150" y="160" width="110" height="40" rx="0" fill="#fff" stroke="#1b2160" stroke-width="1"/>
<text x="205" y="186" font-size="15" fill="#1b2160" text-anchor="middle">0.05</text>
<rect x="260" y="160" width="110" height="40" rx="0" fill="#fff" stroke="#1b2160" stroke-width="1"/>
<text x="315" y="186" font-size="15" fill="#1b2160" text-anchor="middle">0.35</text>
<rect x="370" y="160" width="110" height="40" rx="0" fill="#fff4d6" stroke="#1b2160" stroke-width="1"/>
<text x="425" y="186" font-size="15" fill="#b7791f" text-anchor="middle" font-weight="bold">0.40</text>
<rect x="62" y="200" width="88" height="40" rx="0" fill="#dcf2e3" stroke="#1b2160" stroke-width="1"/>
<text x="106" y="226" font-size="14" fill="#15803d" text-anchor="middle" font-weight="bold">P(Y = y)</text>
<rect x="150" y="200" width="110" height="40" rx="0" fill="#dcf2e3" stroke="#1b2160" stroke-width="1"/>
<text x="205" y="226" font-size="15" fill="#15803d" text-anchor="middle" font-weight="bold">0.35</text>
<rect x="260" y="200" width="110" height="40" rx="0" fill="#dcf2e3" stroke="#1b2160" stroke-width="1"/>
<text x="315" y="226" font-size="15" fill="#15803d" text-anchor="middle" font-weight="bold">0.65</text>
<rect x="370" y="200" width="110" height="40" rx="0" fill="#fff" stroke="#1b2160" stroke-width="1"/>
<text x="425" y="226" font-size="15" fill="#1b2160" text-anchor="middle" font-weight="bold">1</text>
</g>
</svg>
```

$X$ and $Y$ are **independent** if $p(x, y) = p_X(x)\,p_Y(y)$ for **every** pair (or $f(x, y) = f_X(x)f_Y(y)$). One failing cell is enough to show dependence.

The **covariance** measures how they move together:

$$\operatorname{Cov}(X, Y) = E[(X - \mu_X)(Y - \mu_Y)] = E[XY] - E[X]E[Y].$$

The **correlation** $\rho = \dfrac{\operatorname{Cov}(X, Y)}{\sigma_X \sigma_Y}$ lies in $[-1, 1]$ (by the Cauchy–Schwarz inequality) and is $\pm 1$ only when $Y$ is an exact linear function of $X$. And for sums:

$$\operatorname{Var}(X + Y) = \operatorname{Var}(X) + \operatorname{Var}(Y) + 2\operatorname{Cov}(X, Y).$$

**Worked example 8.** For the table in the figure, find $\operatorname{Cov}(X, Y)$ and $\rho$.

$E[X] = 0(0.3) + 1(0.3) + 2(0.4) = 1.1$. $E[Y] = 0.65$. $E[XY]$ sums $xy\,p(x, y)$ over cells with $xy \ne 0$: $1 \cdot 0.20 + 2 \cdot 0.35 = 0.9$. So **$\operatorname{Cov} = 0.9 - 1.1 \times 0.65 = 0.185$**. $E[X^2] = 0.3 + 1.6 = 1.9$, $\operatorname{Var}(X) = 1.9 - 1.21 = 0.69$; $\operatorname{Var}(Y) = 0.65 \times 0.35 = 0.2275$. $\rho = 0.185/\sqrt{0.69 \times 0.2275} \approx$ **0.467**.

> Independent implies uncorrelated. Uncorrelated does not imply independent.

Take $X$ uniform on $\{-1, 0, 1\}$ and $Y = X^2$. Then $E[XY] = E[X^3] = 0 = E[X]E[Y]$, so $\operatorname{Cov} = 0$, yet $Y$ is completely determined by $X$. (For jointly normal variables, and only in such special cases, zero correlation does imply independence.)

**Worked example 9 (GATE pattern).** $X$ and $Y$ are independent and uniform on $(0, 1)$. Find $E[\min(X, Y)]$.

$P(\min > t) = P(X > t)P(Y > t) = (1 - t)^2$ for $0 \le t \le 1$. For a non-negative variable $E[W] = \int_0^\infty P(W > t)\,dt$, so $E[\min] = \int_0^1 (1-t)^2\,dt =$ **1/3**. Similarly $E[\max] = 2/3$; the two must add to $E[X + Y] = 1$.

The numbers in this lesson, checked:

```python
from math import comb, exp
from statistics import NormalDist
from fractions import Fraction

print(sum(Fraction(2 * k - 1, 36) * k for k in range(1, 7)))
p = 0.25
print(round(1 - sum(comb(10, k) * p**k * (1 - p)**(10 - k) for k in range(3)), 4))
print(round(exp(-3), 4), round(25 * exp(-6), 4), round(exp(-1), 4))
N = NormalDist(60, 10)
print(round(1 - N.cdf(75), 4), round(N.cdf(70) - N.cdf(50), 4))
```

Output: `161/36`, `0.4744`, `0.0498 0.062 0.3679`, `0.0668 0.6827`.

## Shortcuts and traps

- **Name the family from the story.** Fixed number of trials: binomial. Trials until a first success: geometric. Count of rare events in a window: Poisson. Waiting time with no memory: exponential. Sum of many small effects: normal.
- **Mean = variance is the Poisson fingerprint.**
- **Linearity of expectation needs no independence; additivity of variance does** (or at least zero covariance).
- **$\operatorname{Var}(X - Y) = \operatorname{Var}(X) + \operatorname{Var}(Y)$** for independent $X, Y$. Students subtract; never subtract.
- **$E[g(X)] \ne g(E[X])$** in general. $E[X^2] \ge (E[X])^2$, the difference being the variance.
- **For a continuous variable, $P(X = a) = 0$** and a density value is not a probability.
- **CDF first** for maxima, minima and transformations.
- **Two geometric conventions** (trials versus failures) give means $1/p$ and $(1-p)/p$.
- **Zero covariance does not mean independent.**
- **Tail formula:** $E[W] = \int_0^\infty P(W > t)\,dt$ for $W \ge 0$, or $\sum_{k \ge 1} P(W \ge k)$ for counts.

## Test yourself

<details><summary>1. A fair coin is tossed until the first head. What are the mean and variance of the number of tosses?</summary>

Geometric with $p = 1/2$: mean $1/p = 2$, variance $(1-p)/p^2 = 0.5/0.25 = 2$.
</details>

<details><summary>2. X is uniform on the interval from 0 to 1. Find P(X squared is less than 1/4) and E of X squared.</summary>

$X^2 < 1/4$ exactly when $X < 1/2$: probability $1/2$. $E[X^2] = \int_0^1 x^2\,dx = 1/3$.
</details>

<details><summary>3. Calls arrive at a rate of 2 per hour. What is the probability that the gap between two calls exceeds 1 hour?</summary>

Gaps are exponential with $\lambda = 2$: $P(T > 1) = e^{-2} \approx 0.135$.
</details>

<details><summary>4. If Var(X) = 4, Var(Y) = 9 and Cov(X, Y) = -3, find Var(2X - Y).</summary>

$\operatorname{Var}(2X - Y) = 4\operatorname{Var}(X) + \operatorname{Var}(Y) - 4\operatorname{Cov}(X, Y) = 16 + 9 + 12 = 37$.
</details>

<details><summary>5. Heights are normal with mean 165 cm and standard deviation 8 cm. Above what height is the tallest 5 percent?</summary>

$\Phi(1.645) = 0.95$, so the cut-off is $165 + 1.645 \times 8 \approx 178.2$ cm.
</details>

<details><summary>6. The joint density of X and Y is f(x, y) = x + y on the unit square. Are X and Y independent? Find E of X.</summary>

Marginal $f_X(x) = \int_0^1 (x + y)\,dy = x + \tfrac12$, and by symmetry $f_Y(y) = y + \tfrac12$. Their product is not $x + y$ (try $x = y = 0$: $\tfrac14 \ne 0$), so **not independent**. $E[X] = \int_0^1 x(x + \tfrac12)\,dx = \tfrac13 + \tfrac14 = \tfrac{7}{12}$.
</details>

<details><summary>7. A die is rolled 12 times. Using linearity, find the expected number of distinct faces that appear.</summary>

Face $j$ appears with probability $1 - (5/6)^{12}$. By indicators, $E = 6\big(1 - (5/6)^{12}\big) \approx 6(1 - 0.1122) \approx 5.33$.
</details>
