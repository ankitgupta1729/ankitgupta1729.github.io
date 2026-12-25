---
slug: central-limit-theorem
title: The central limit theorem, by experiment
subject: Probability and statistics
unit: Sampling distributions
exams: gate, isi-cmi, iiith
level: Exam level
summary: Why averages of almost anything end up shaped like a bell curve, what the standard error is, and how to use the normal approximation in exam problems, with a simulator that draws thousands of samples for you.
refs:
  - MIT OpenCourseWare RES.6-012: Introduction to Probability (John Tsitsiklis), unit 8 | https://ocw.mit.edu/courses/res-6-012-introduction-to-probability-spring-2018/
  - OpenStax Introductory Statistics, chapter 7: The Central Limit Theorem | https://openstax.org/books/introductory-statistics-2e/pages/7-introduction
  - NIST/SEMATECH e-Handbook of Statistical Methods | https://www.itl.nist.gov/div898/handbook/
  - Wikipedia: Central limit theorem | https://en.wikipedia.org/wiki/Central_limit_theorem
---

## A surprising pattern

Roll one die: each number from 1 to 6 is equally likely, so a bar chart of the results is flat. Now roll **two** dice and take their average: averages near 3.5 become common and averages of 1 or 6 rare. The chart has a peak. Average **ten** dice and the chart becomes a smooth, symmetric hill: a **bell curve**.

This happens no matter where you start. Flat, lopsided, or just 0s and 1s: average enough independent values and the shape of the average is approximately **normal**. That is the central limit theorem (CLT), and it is the reason the normal distribution appears everywhere, from exam marks to measurement errors.

See it happen. Start with $n = 1$ (the population itself), then drag $n$ up slowly:

```widget clt
{}
```

## The statement

Let $X_1, X_2, \dots, X_n$ be **independent** and **identically distributed**, each with mean $\mu$ and finite variance $\sigma^2$. Let $\bar{X}_n = \frac{1}{n}(X_1 + \dots + X_n)$ be their average. Then, as $n$ grows,

$$\frac{\bar{X}_n - \mu}{\sigma / \sqrt{n}} \;\longrightarrow\; N(0, 1) \text{ in distribution.}$$

In words: for large $n$, the sample mean is approximately normal, with mean $\mu$ and standard deviation $\sigma / \sqrt{n}$. Equivalently, the **sum** $S_n = X_1 + \dots + X_n$ is approximately $N(n\mu, \, n\sigma^2)$.

Three things to notice:

1. **The centre doesn't move:** $E[\bar{X}_n] = \mu$ exactly, for every $n$.
2. **The spread shrinks like $1/\sqrt{n}$:** to halve the uncertainty, you need four times the data. The quantity $\sigma/\sqrt{n}$ is called the **standard error**.
3. **The shape becomes normal,** whatever the original shape, as long as the variance is finite.

## Why $\sqrt{n}$?

For independent variables, variances add: $\operatorname{Var}(S_n) = n\sigma^2$. Dividing by $n$ to get the mean divides the variance by $n^2$:

$$\operatorname{Var}(\bar{X}_n) = \frac{n\sigma^2}{n^2} = \frac{\sigma^2}{n}, \qquad \operatorname{SD}(\bar{X}_n) = \frac{\sigma}{\sqrt{n}}.$$

This part is exact and needs no CLT. The CLT adds the shape.

## Using it: the recipe

1. Identify $\mu$ and $\sigma$ for a **single** observation.
2. For a mean: $\bar{X} \approx N(\mu, \sigma^2/n)$. For a sum: $S \approx N(n\mu, n\sigma^2)$.
3. Standardise: $Z = \dfrac{\text{value} - \text{mean}}{\text{SD}}$.
4. Read the probability from the standard normal table: $\Phi(1) \approx 0.8413$, $\Phi(1.645) \approx 0.95$, $\Phi(1.96) \approx 0.975$, $\Phi(2) \approx 0.9772$, $\Phi(3) \approx 0.99865$.

### Worked example 1: dice

Roll 100 dice. What is the probability that the total is more than 380?

- One die: $\mu = 3.5$, $\sigma^2 = \frac{35}{12} \approx 2.917$.
- Total: mean $350$, variance $100 \times 2.917 = 291.7$, SD $\approx 17.08$.
- $Z = (380 - 350)/17.08 \approx 1.76$.
- $P(Z > 1.76) \approx 1 - 0.9608 = $ **0.039**, about 4%.

### Worked example 2: normal approximation to the binomial

A fair coin is tossed 400 times. Estimate $P(\text{heads} \ge 220)$.

- Heads $\sim \text{Bin}(400, 0.5)$: mean $np = 200$, variance $np(1-p) = 100$, SD $= 10$.
- With the **continuity correction** (the count is a whole number, so "≥ 220" starts at 219.5): $Z = (219.5 - 200)/10 = 1.95$.
- $P(Z \ge 1.95) \approx 1 - 0.9744 = $ **0.026**.

A common rule of thumb: the normal approximation to the binomial is good when $np \ge 10$ and $n(1-p) \ge 10$ (some books use 5).

## Confidence intervals, in one line

Since $\bar{X}$ is within $1.96$ standard errors of $\mu$ about 95% of the time, the interval

$$\bar{x} \pm 1.96 \, \frac{\sigma}{\sqrt{n}}$$

is an approximate **95% confidence interval** for $\mu$. If $\sigma$ is unknown, use the sample standard deviation $s$ (and, for small samples from a normal population, the $t$ distribution instead of 1.96).

## When the CLT does not apply

- **Infinite variance.** The average of independent **Cauchy** variables is again Cauchy, however large $n$ is: it never settles down.
- **Strong dependence.** If the observations are strongly linked, averaging doesn't cancel the randomness in the same way.
- **Small $n$ with a very skewed population.** "Large enough" depends on the shape: $n = 30$ is a common rule of thumb, but heavily skewed data may need more. Try the "Waiting times" population in the simulator at $n = 5$, 15 and 40.

Don't confuse the CLT with the **law of large numbers**, which only says $\bar{X}_n \to \mu$. The CLT says *how* it approaches: in a bell shape of width $\sigma / \sqrt{n}$.

## Test yourself

<details><summary>1. A population has mean 50 and standard deviation 12. What is the standard error of the mean of a sample of 36?</summary>

$12 / \sqrt{36} = $ **2**.
</details>

<details><summary>2. To halve the width of a confidence interval, by what factor must the sample size grow?</summary>

**4**, since the width is proportional to $1/\sqrt{n}$.
</details>

<details><summary>3. Each of 50 parcels weighs on average 2 kg with SD 0.5 kg, independently. Estimate P(total > 105 kg).</summary>

Total: mean 100, SD $0.5\sqrt{50} \approx 3.54$. $Z = 5/3.54 \approx 1.41$, so $P \approx 1 - 0.9207 = $ **0.079**.
</details>

<details><summary>4. True or false: the CLT says the population becomes normal as n grows.</summary>

**False.** The population never changes. It's the distribution of the **sample mean** that becomes approximately normal.
</details>
