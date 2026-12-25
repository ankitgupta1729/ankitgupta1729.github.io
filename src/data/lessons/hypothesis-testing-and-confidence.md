---
slug: hypothesis-testing-and-confidence
title: Hypothesis tests and confidence intervals
subject: Probability and statistics
unit: Probability and statistics
exams: gate, isi-cmi, iiith
level: Beginner to exam level
summary: Set up a test, choose between z, t and chi-square statistics, read a p-value correctly, compute the power of a test, derive most powerful tests with the Neyman–Pearson lemma, and build and interpret confidence intervals.
refs:
  - MIT OpenCourseWare 18.650: Statistics for Applications | https://ocw.mit.edu/courses/18-650-statistics-for-applications-fall-2016/
  - OpenStax: Introductory Statistics (free textbook), Chapters 8 to 11 | https://openstax.org/details/books/introductory-statistics
  - NIST/SEMATECH e-Handbook of Statistical Methods | https://www.itl.nist.gov/div898/handbook/
  - Wikipedia: Neyman–Pearson lemma | https://en.wikipedia.org/wiki/Neyman%E2%80%93Pearson_lemma
---

## Is the packet short?

A biscuit company prints "500 g" on its packets. The weighing machine has a standard deviation of 10 g. An inspector weighs 25 packets and finds an average of 496 g. Is the company cheating, or is this just the ordinary wobble of the machine?

If the true mean really were 500 g, the average of 25 packets would vary with standard deviation $10/\sqrt{25} = 2$ g. An average of 496 is 2 standard deviations below 500. That happens by chance only about 4.6% of the time in either direction. So either the company is unlucky, or the mean is below 500.

That reasoning, "assume nothing is going on, and ask how surprising the data would be", is a **hypothesis test**. Its companion, the **confidence interval**, turns the same arithmetic into a range of believable values for the mean. Both rest on knowing how a statistic varies from sample to sample, which is why the [central limit theorem](/lessons/central-limit-theorem) sits underneath this whole lesson.

## The logic of a test

Think of a courtroom. The **null hypothesis** $H_0$ is "innocent" (no effect, nothing changed, $\mu = 500$). The **alternative** $H_1$ is what we would conclude if the evidence is strong (here $\mu < 500$, or $\mu \ne 500$). We never "prove" $H_0$; we either **reject** it or **fail to reject** it, just as a court finds "not guilty" rather than "innocent".

The recipe:

1. State $H_0$ and $H_1$. Decide one-sided ($\mu < 500$) or two-sided ($\mu \ne 500$) **before** looking at the data.
2. Choose a **significance level** $\alpha$, usually 0.05.
3. Compute a **test statistic** whose distribution under $H_0$ is known.
4. Reject $H_0$ if the statistic falls in the **rejection region** (the most extreme $\alpha$ of its null distribution), or equivalently if the **p-value** is at most $\alpha$.

Two ways to be wrong:

| | $H_0$ true | $H_0$ false |
|---|---|---|
| Reject $H_0$ | **Type I error**, probability $\alpha$ | correct, probability = **power** $1 - \beta$ |
| Do not reject | correct | **Type II error**, probability $\beta$ |

> The p-value is the probability, computed assuming H₀ is true, of getting a statistic at least as extreme as the one observed. It is not the probability that H₀ is true.

## The z-test: when σ is known

For a sample of size $n$ from a population with known $\sigma$ (or a large sample, using $s$ for $\sigma$),

$$Z = \frac{\bar{X} - \mu_0}{\sigma / \sqrt{n}} \sim N(0, 1) \text{ under } H_0.$$

Critical values: two-sided 1.96 at 5% and 2.576 at 1%; one-sided 1.645 at 5% and 2.326 at 1%.

**Worked example 1.** The packets: $\mu_0 = 500$, $\sigma = 10$, $n = 25$, $\bar{x} = 496$. Test $H_0: \mu = 500$ against $H_1: \mu \ne 500$.

$z = (496 - 500)/2 = -2$. Two-sided p-value $= 2(1 - \Phi(2)) = 2(0.02275) = 0.0455$. **Reject at 5%, but not at 1%.** With the one-sided alternative $\mu < 500$ the p-value would be 0.0228.

**Proportions.** For $H_0: p = p_0$ with $n$ large, $Z = \dfrac{\hat{p} - p_0}{\sqrt{p_0(1 - p_0)/n}}$. Note that the null value $p_0$ goes into the standard error.

**Two means.** With independent samples and known variances, $Z = \dfrac{\bar{X}_1 - \bar{X}_2}{\sqrt{\sigma_1^2/n_1 + \sigma_2^2/n_2}}$. The variances add, as they always do for a difference of independent quantities.

## Errors and power

The level $\alpha$ controls false alarms. The **power** is the chance of catching a real effect, and it depends on how big the effect is, on $\sigma$ and on $n$.

**Worked example 2.** Packets again, testing $H_0: \mu = 500$ against $H_1: \mu < 500$ at $\alpha = 0.05$. What is the power if the true mean is 495?

Reject when $z < -1.645$, i.e. when $\bar{x} < 500 - 1.645 \times 2 = 496.71$. If $\mu = 495$, $\bar{X} \sim N(495, 2^2)$, so

$$\text{power} = P(\bar{X} < 496.71) = \Phi\Big(\frac{496.71 - 495}{2}\Big) = \Phi(0.855) \approx 0.80.$$

**Power ≈ 0.80, $\beta \approx 0.20$.**

```figure The same critical value cuts both curves. Under H₀ the area beyond it is α (coral). Under H₁ the area on the rejecting side is the power (green) and the rest is β (gold). Moving the line left lowers α but raises β.
<svg viewBox="0 0 560 290" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Two bell curves for the sample mean: under the null hypothesis centred at 500 and under the alternative centred at 495. The critical value 496.7 splits them into the type I error alpha, the type II error beta and the power">
<rect width="560" height="290" fill="#f7f8fe"/>
<g font-family="sans-serif" font-size="14" fill="#1b2160">
<polygon points="30,225 30,224.6 32.9,224.5 35.8,224.5 38.7,224.3 41.6,224.2 44.5,224.1 47.4,223.9 50.3,223.7 53.2,223.4 56.1,223.1 59,222.8 61.9,222.4 64.8,221.9 67.7,221.4 70.6,220.8 73.5,220.2 76.4,219.4 79.3,218.6 82.2,217.6 85.1,216.5 88,215.3 90.9,214 93.8,212.5 96.7,210.8 99.6,208.9 102.5,206.9 105.4,204.7 108.3,202.3 111.2,199.7 114.1,196.8 117,193.8 119.9,190.5 122.8,187 125.7,183.2 128.6,179.2 131.5,175 134.5,170.6 137.4,165.9 140.3,161 143.2,156 146.1,150.8 149,145.4 151.9,139.9 154.8,134.3 157.7,128.6 160.6,122.9 163.5,117.2 166.4,111.5 169.3,105.8 172.2,100.2 175.1,94.8 178,89.6 180.9,84.6 183.8,79.8 186.7,75.3 189.6,71.2 192.5,67.4 195.4,64 198.3,61 201.2,58.5 204.1,56.5 207,55 209.9,53.9 212.8,53.4 215.7,53.4 218.6,54 221.5,55 224.4,56.5 227.3,58.6 230.2,61.1 233.1,64.1 236,67.5 238.9,71.2 241.8,75.4 244.7,79.9 247.6,84.7 250.5,89.7 253.4,94.9 256.3,100.4 259.2,105.9 259.2,225" fill="#15803d" stroke="none" stroke-width="1" fill-opacity="0.25"/>
<polygon points="259.2,225 259.2,105.9 262.6,112.6 266.1,119.4 269.5,126.1 272.9,132.9 276.3,139.5 279.8,146 283.2,152.3 286.6,158.4 290.1,164.2 293.5,169.8 296.9,175.1 300.3,180 303.8,184.7 307.2,189 310.6,192.9 314.1,196.6 317.5,200 320.9,203 324.3,205.8 327.8,208.3 331.2,210.5 334.6,212.5 338,214.2 341.5,215.8 344.9,217.1 348.3,218.3 351.8,219.4 355.2,220.3 358.6,221 362,221.7 365.5,222.2 368.9,222.7 372.3,223.1 375.8,223.5 379.2,223.7 382.6,224 386,224.2 389.5,224.3 392.9,224.5 396.3,224.6 399.7,224.7 403.2,224.7 406.6,224.8 410,224.8 413.5,224.9 416.9,224.9 420.3,224.9 423.7,224.9 427.2,225 430.6,225 434,225 437.5,225 440.9,225 444.3,225 447.7,225 451.2,225 454.6,225 458,225 461.4,225 464.9,225 468.3,225 471.7,225 475.2,225 478.6,225 482,225 485.4,225 488.9,225 492.3,225 495.7,225 499.2,225 502.6,225 506,225 509.4,225 512.9,225 516.3,225 519.7,225 523.1,225 526.6,225 530,225 530,225" fill="#b7791f" stroke="none" stroke-width="1" fill-opacity="0.35"/>
<polygon points="30,225 30,225 32.9,225 35.8,225 38.7,225 41.6,225 44.5,225 47.4,225 50.3,225 53.2,225 56.1,225 59,225 61.9,225 64.8,225 67.7,225 70.6,225 73.5,225 76.4,225 79.3,225 82.2,225 85.1,225 88,225 90.9,225 93.8,225 96.7,225 99.6,225 102.5,225 105.4,225 108.3,225 111.2,225 114.1,225 117,225 119.9,225 122.8,225 125.7,225 128.6,225 131.5,225 134.5,224.9 137.4,224.9 140.3,224.9 143.2,224.9 146.1,224.9 149,224.8 151.9,224.8 154.8,224.8 157.7,224.7 160.6,224.6 163.5,224.6 166.4,224.5 169.3,224.4 172.2,224.3 175.1,224.1 178,223.9 180.9,223.7 183.8,223.5 186.7,223.2 189.6,222.9 192.5,222.5 195.4,222.1 198.3,221.6 201.2,221.1 204.1,220.4 207,219.7 209.9,218.9 212.8,218 215.7,216.9 218.6,215.7 221.5,214.4 224.4,213 227.3,211.4 230.2,209.6 233.1,207.7 236,205.5 238.9,203.2 241.8,200.6 244.7,197.9 247.6,194.9 250.5,191.7 253.4,188.2 256.3,184.5 259.2,180.6 259.2,225" fill="#e8553a" stroke="none" stroke-width="1" fill-opacity="0.7"/>
<polyline points="30,225 32.5,225 35,225 37.5,225 40,225 42.5,225 45,225 47.5,225 50,225 52.5,225 55,225 57.5,225 60,225 62.5,225 65,225 67.5,225 70,225 72.5,225 75,225 77.5,225 80,225 82.5,225 85,225 87.5,225 90,225 92.5,225 95,225 97.5,225 100,225 102.5,225 105,225 107.5,225 110,225 112.5,225 115,225 117.5,225 120,225 122.5,225 125,225 127.5,225 130,225 132.5,225 135,224.9 137.5,224.9 140,224.9 142.5,224.9 145,224.9 147.5,224.9 150,224.8 152.5,224.8 155,224.8 157.5,224.7 160,224.7 162.5,224.6 165,224.5 167.5,224.4 170,224.4 172.5,224.2 175,224.1 177.5,224 180,223.8 182.5,223.6 185,223.4 187.5,223.1 190,222.9 192.5,222.5 195,222.2 197.5,221.8 200,221.3 202.5,220.8 205,220.2 207.5,219.6 210,218.8 212.5,218.1 215,217.2 217.5,216.2 220,215.1 222.5,214 225,212.7 227.5,211.3 230,209.7 232.5,208.1 235,206.3 237.5,204.3 240,202.2 242.5,200 245,197.6 247.5,195 250,192.2 252.5,189.3 255,186.2 257.5,183 260,179.5 262.5,175.9 265,172.2 267.5,168.2 270,164.1 272.5,159.9 275,155.5 277.5,151 280,146.4 282.5,141.7 285,136.9 287.5,132 290,127.1 292.5,122.2 295,117.3 297.5,112.3 300,107.4 302.5,102.6 305,97.9 307.5,93.3 310,88.8 312.5,84.5 315,80.4 317.5,76.4 320,72.8 322.5,69.4 325,66.2 327.5,63.4 330,60.9 332.5,58.7 335,56.9 337.5,55.5 340,54.4 342.5,53.7 345,53.4 347.5,53.5 350,53.9 352.5,54.8 355,56 357.5,57.6 360,59.5 362.5,61.8 365,64.4 367.5,67.4 370,70.6 372.5,74.1 375,77.9 377.5,81.9 380,86 382.5,90.4 385,95 387.5,99.6 390,104.4 392.5,109.2 395,114.1 397.5,119.1 400,124 402.5,128.9 405,133.8 407.5,138.7 410,143.5 412.5,148.1 415,152.7 417.5,157.2 420,161.5 422.5,165.7 425,169.7 427.5,173.6 430,177.3 432.5,180.8 435,184.2 437.5,187.4 440,190.4 442.5,193.3 445,196 447.5,198.5 450,200.8 452.5,203 455,205.1 457.5,207 460,208.7 462.5,210.3 465,211.8 467.5,213.2 470,214.4 472.5,215.5 475,216.6 477.5,217.5 480,218.4 482.5,219.1 485,219.8 487.5,220.4 490,221 492.5,221.5 495,221.9 497.5,222.3 500,222.7 502.5,223 505,223.2 507.5,223.5 510,223.7 512.5,223.9 515,224 517.5,224.2 520,224.3 522.5,224.4 525,224.5 527.5,224.6 530,224.6" fill="none" stroke="#2a3bd1" stroke-width="2.5"/>
<polyline points="30,224.6 32.5,224.6 35,224.5 37.5,224.4 40,224.3 42.5,224.2 45,224 47.5,223.9 50,223.7 52.5,223.5 55,223.2 57.5,223 60,222.7 62.5,222.3 65,221.9 67.5,221.5 70,221 72.5,220.4 75,219.8 77.5,219.1 80,218.4 82.5,217.5 85,216.6 87.5,215.5 90,214.4 92.5,213.2 95,211.8 97.5,210.3 100,208.7 102.5,207 105,205.1 107.5,203 110,200.8 112.5,198.5 115,196 117.5,193.3 120,190.4 122.5,187.4 125,184.2 127.5,180.8 130,177.3 132.5,173.6 135,169.7 137.5,165.7 140,161.5 142.5,157.2 145,152.7 147.5,148.1 150,143.5 152.5,138.7 155,133.8 157.5,128.9 160,124 162.5,119.1 165,114.1 167.5,109.2 170,104.4 172.5,99.6 175,95 177.5,90.4 180,86 182.5,81.9 185,77.9 187.5,74.1 190,70.6 192.5,67.4 195,64.4 197.5,61.8 200,59.5 202.5,57.6 205,56 207.5,54.8 210,53.9 212.5,53.5 215,53.4 217.5,53.7 220,54.4 222.5,55.5 225,56.9 227.5,58.7 230,60.9 232.5,63.4 235,66.2 237.5,69.4 240,72.8 242.5,76.4 245,80.4 247.5,84.5 250,88.8 252.5,93.3 255,97.9 257.5,102.6 260,107.4 262.5,112.3 265,117.3 267.5,122.2 270,127.1 272.5,132 275,136.9 277.5,141.7 280,146.4 282.5,151 285,155.5 287.5,159.9 290,164.1 292.5,168.2 295,172.2 297.5,175.9 300,179.5 302.5,183 305,186.2 307.5,189.3 310,192.2 312.5,195 315,197.6 317.5,200 320,202.2 322.5,204.3 325,206.3 327.5,208.1 330,209.7 332.5,211.3 335,212.7 337.5,214 340,215.1 342.5,216.2 345,217.2 347.5,218.1 350,218.8 352.5,219.6 355,220.2 357.5,220.8 360,221.3 362.5,221.8 365,222.2 367.5,222.5 370,222.9 372.5,223.1 375,223.4 377.5,223.6 380,223.8 382.5,224 385,224.1 387.5,224.2 390,224.4 392.5,224.4 395,224.5 397.5,224.6 400,224.7 402.5,224.7 405,224.8 407.5,224.8 410,224.8 412.5,224.9 415,224.9 417.5,224.9 420,224.9 422.5,224.9 425,224.9 427.5,225 430,225 432.5,225 435,225 437.5,225 440,225 442.5,225 445,225 447.5,225 450,225 452.5,225 455,225 457.5,225 460,225 462.5,225 465,225 467.5,225 470,225 472.5,225 475,225 477.5,225 480,225 482.5,225 485,225 487.5,225 490,225 492.5,225 495,225 497.5,225 500,225 502.5,225 505,225 507.5,225 510,225 512.5,225 515,225 517.5,225 520,225 522.5,225 525,225 527.5,225 530,225" fill="none" stroke="#1b2160" stroke-width="2.5" stroke-dasharray="6 4"/>
<line x1="30" y1="225" x2="530" y2="225" stroke="#1b2160" stroke-width="1.5"/>
<line x1="82.6" y1="225" x2="82.6" y2="230" stroke="#64748b" stroke-width="1"/>
<text x="82.6" y="246" font-size="13" fill="#64748b" text-anchor="middle">490</text>
<line x1="214.2" y1="225" x2="214.2" y2="230" stroke="#64748b" stroke-width="1"/>
<text x="214.2" y="246" font-size="13" fill="#64748b" text-anchor="middle">495</text>
<line x1="345.8" y1="225" x2="345.8" y2="230" stroke="#64748b" stroke-width="1"/>
<text x="345.8" y="246" font-size="13" fill="#64748b" text-anchor="middle">500</text>
<line x1="477.4" y1="225" x2="477.4" y2="230" stroke="#64748b" stroke-width="1"/>
<text x="477.4" y="246" font-size="13" fill="#64748b" text-anchor="middle">505</text>
<line x1="259.2" y1="40" x2="259.2" y2="225" stroke="#e8553a" stroke-width="2" stroke-dasharray="4 3"/>
<text x="259.2" y="34" font-size="13" fill="#e8553a" text-anchor="middle">critical value 496.7</text>
<text x="355.8" y="48.6" font-size="14" fill="#2a3bd1" text-anchor="start">H₀: μ = 500</text>
<text x="204.2" y="48.6" font-size="14" fill="#1b2160" text-anchor="end">H₁: μ = 495</text>
<text x="151.1" y="186.3" font-size="13" fill="#15803d" text-anchor="middle" font-weight="bold">power 0.80</text>
<text x="330" y="199.2" font-size="13" fill="#b7791f" text-anchor="middle" font-weight="bold">β 0.20</text>
<line x1="182.6" y1="224.9" x2="230.9" y2="219" stroke="#e8553a" stroke-width="1.5"/>
<polygon points="237.9,218.1 231.4,222.4 230.5,215.5" fill="#e8553a" stroke="none" stroke-width="1"/>
<text x="174.7" y="238.9" font-size="13" fill="#e8553a" text-anchor="end" font-weight="bold">α 0.05</text>
<text x="280" y="275" font-size="13" fill="#64748b" text-anchor="middle">reject H₀ when the sample mean falls left of the dashed line</text>
</g>
</svg>
```

What the picture shows, in rules:

- For fixed $n$, lowering $\alpha$ raises $\beta$. You cannot shrink both without more data.
- Larger $n$ narrows both curves ($\sigma/\sqrt{n}$ shrinks), so both errors can fall together.
- A bigger true effect (curves further apart) means more power.

## The t-test: when σ is unknown

With a small sample from a normal population and $\sigma$ unknown, replace $\sigma$ by the sample standard deviation $s = \sqrt{\tfrac{1}{n-1}\sum (x_i - \bar{x})^2}$. The extra uncertainty in $s$ makes the statistic

$$T = \frac{\bar{X} - \mu_0}{s/\sqrt{n}}$$

follow **Student's t-distribution with $n - 1$ degrees of freedom**. It is bell-shaped and centred at 0 but has heavier tails, so its critical values are larger than the normal ones; as $n$ grows it approaches $N(0, 1)$.

| df | 5 | 9 | 15 | 24 | ∞ |
|---|---|---|---|---|---|
| two-sided 5% cut-off | 2.571 | 2.262 | 2.131 | 2.064 | 1.960 |

**Worked example 3.** A battery maker claims a mean life of 50 hours. Ten batteries give $\bar{x} = 48.2$ and $s = 3.0$. Test at 5%, first against $\mu \ne 50$, then against $\mu < 50$.

$t = \dfrac{48.2 - 50}{3/\sqrt{10}} = \dfrac{-1.8}{0.9487} = -1.897$, with 9 df.

- Two-sided: cut-off 2.262. $|t| < 2.262$: **do not reject** (p ≈ 0.090).
- One-sided: cut-off 1.833. $t < -1.833$: **reject** (p ≈ 0.045).

The same data, two verdicts. That is why the alternative must be fixed before looking at the data; choosing the one-sided test after seeing which way the mean fell doubles the real false-alarm rate.

**Paired data** (before and after on the same people): take differences and run a one-sample t-test on them. **Two independent small samples** with a common variance use the pooled variance $s_p^2 = \dfrac{(n_1 - 1)s_1^2 + (n_2 - 1)s_2^2}{n_1 + n_2 - 2}$ and $n_1 + n_2 - 2$ degrees of freedom.

## Chi-square tests

The **chi-square distribution** with $k$ degrees of freedom is the distribution of $Z_1^2 + \dots + Z_k^2$ for independent standard normals. It is skewed right, has mean $k$ and variance $2k$. It answers three kinds of question.

**Goodness of fit.** Do observed counts $O_i$ match expected counts $E_i$?

$$\chi^2 = \sum_i \frac{(O_i - E_i)^2}{E_i}, \qquad \text{df} = (\text{number of categories}) - 1 - (\text{parameters estimated}).$$

The approximation needs every $E_i$ to be reasonably large (a common rule: at least 5).

**Worked example 4.** A die is rolled 60 times, giving counts 5, 8, 9, 8, 10, 20 for faces 1 to 6. Is it fair?

Each $E_i = 10$. $\chi^2 = \dfrac{25 + 4 + 1 + 4 + 0 + 100}{10} = 13.4$ with 5 df. The 5% cut-off is 11.07, so **reject fairness** (p ≈ 0.020). The six is coming up too often.

```figure Left: t-densities have heavier tails than the normal, more so with fewer degrees of freedom. Right: the χ² density with 5 df; the coral tail is the 5% rejection region and the observed 13.4 from worked example 4 lies inside it.
<svg viewBox="0 0 560 270" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Left: t densities with 2 and 9 degrees of freedom compared with the standard normal, showing heavier tails. Right: chi-square density with 5 degrees of freedom, with the 5 percent rejection region beyond 11.07 and the observed value 13.4">
<rect width="560" height="270" fill="#f7f8fe"/>
<g font-family="sans-serif" font-size="14" fill="#1b2160">
<line x1="52.2" y1="215" x2="52.2" y2="220" stroke="#64748b" stroke-width="1"/>
<text x="52.2" y="235" font-size="13" fill="#64748b" text-anchor="middle">-4</text>
<line x1="101.1" y1="215" x2="101.1" y2="220" stroke="#64748b" stroke-width="1"/>
<text x="101.1" y="235" font-size="13" fill="#64748b" text-anchor="middle">-2</text>
<line x1="150" y1="215" x2="150" y2="220" stroke="#64748b" stroke-width="1"/>
<text x="150" y="235" font-size="13" fill="#64748b" text-anchor="middle">0</text>
<line x1="198.9" y1="215" x2="198.9" y2="220" stroke="#64748b" stroke-width="1"/>
<text x="198.9" y="235" font-size="13" fill="#64748b" text-anchor="middle">2</text>
<line x1="247.8" y1="215" x2="247.8" y2="220" stroke="#64748b" stroke-width="1"/>
<text x="247.8" y="235" font-size="13" fill="#64748b" text-anchor="middle">4</text>
<line x1="40" y1="215" x2="260" y2="215" stroke="#1b2160" stroke-width="1.5"/>
<line x1="40" y1="30" x2="40" y2="215" stroke="#1b2160" stroke-width="1.5"/>
<polyline points="40,215 41.1,215 42.2,215 43.3,215 44.4,215 45.5,215 46.6,215 47.7,215 48.8,215 49.9,215 51,215 52.1,214.9 53.2,214.9 54.3,214.9 55.4,214.9 56.5,214.9 57.6,214.9 58.7,214.8 59.8,214.8 60.9,214.8 62,214.7 63.1,214.7 64.2,214.6 65.3,214.6 66.4,214.5 67.5,214.4 68.6,214.3 69.7,214.2 70.8,214.1 71.9,213.9 73,213.8 74.1,213.6 75.2,213.4 76.3,213.1 77.4,212.9 78.5,212.6 79.6,212.2 80.7,211.8 81.8,211.4 82.9,210.9 84,210.4 85.1,209.8 86.2,209.2 87.3,208.5 88.4,207.7 89.5,206.8 90.6,205.8 91.7,204.8 92.8,203.6 93.9,202.4 95,201 96.1,199.5 97.2,198 98.3,196.2 99.4,194.4 100.5,192.4 101.6,190.3 102.7,188 103.8,185.5 104.9,183 106,180.2 107.1,177.3 108.2,174.3 109.3,171.1 110.4,167.7 111.5,164.2 112.6,160.5 113.7,156.7 114.8,152.7 115.9,148.6 117,144.4 118.1,140 119.2,135.6 120.3,131 121.4,126.4 122.5,121.7 123.6,116.9 124.7,112.1 125.8,107.4 126.9,102.6 128,97.8 129.1,93.1 130.2,88.4 131.3,83.9 132.4,79.4 133.5,75.1 134.6,70.9 135.7,66.9 136.8,63.1 137.9,59.5 139,56.2 140.1,53.1 141.2,50.3 142.3,47.8 143.4,45.6 144.5,43.7 145.6,42.1 146.7,40.9 147.8,40 148.9,39.5 150,39.3 151.1,39.5 152.2,40 153.3,40.9 154.4,42.1 155.5,43.7 156.6,45.6 157.7,47.8 158.8,50.3 159.9,53.1 161,56.2 162.1,59.5 163.2,63.1 164.3,66.9 165.4,70.9 166.5,75.1 167.6,79.4 168.7,83.9 169.8,88.4 170.9,93.1 172,97.8 173.1,102.6 174.2,107.4 175.3,112.1 176.4,116.9 177.5,121.7 178.6,126.4 179.7,131 180.8,135.6 181.9,140 183,144.4 184.1,148.6 185.2,152.7 186.3,156.7 187.4,160.5 188.5,164.2 189.6,167.7 190.7,171.1 191.8,174.3 192.9,177.3 194,180.2 195.1,183 196.2,185.5 197.3,188 198.4,190.3 199.5,192.4 200.6,194.4 201.7,196.2 202.8,198 203.9,199.5 205,201 206.1,202.4 207.2,203.6 208.3,204.8 209.4,205.8 210.5,206.8 211.6,207.7 212.7,208.5 213.8,209.2 214.9,209.8 216,210.4 217.1,210.9 218.2,211.4 219.3,211.8 220.4,212.2 221.5,212.6 222.6,212.9 223.7,213.1 224.8,213.4 225.9,213.6 227,213.8 228.1,213.9 229.2,214.1 230.3,214.2 231.4,214.3 232.5,214.4 233.6,214.5 234.7,214.6 235.8,214.6 236.9,214.7 238,214.7 239.1,214.8 240.2,214.8 241.3,214.8 242.4,214.9 243.5,214.9 244.6,214.9 245.7,214.9 246.8,214.9 247.9,214.9 249,215 250.1,215 251.2,215 252.3,215 253.4,215 254.5,215 255.6,215 256.7,215 257.8,215 258.9,215 260,215" fill="none" stroke="#2a3bd1" stroke-width="2.5"/>
<polyline points="40,214.5 41.1,214.5 42.2,214.5 43.3,214.4 44.4,214.4 45.5,214.3 46.6,214.3 47.7,214.2 48.8,214.2 49.9,214.1 51,214 52.1,214 53.2,213.9 54.3,213.8 55.4,213.7 56.5,213.6 57.6,213.5 58.7,213.4 59.8,213.3 60.9,213.2 62,213 63.1,212.9 64.2,212.7 65.3,212.5 66.4,212.3 67.5,212.1 68.6,211.9 69.7,211.7 70.8,211.4 71.9,211.1 73,210.8 74.1,210.5 75.2,210.2 76.3,209.8 77.4,209.4 78.5,208.9 79.6,208.5 80.7,208 81.8,207.4 82.9,206.8 84,206.2 85.1,205.5 86.2,204.8 87.3,204 88.4,203.2 89.5,202.3 90.6,201.3 91.7,200.2 92.8,199.1 93.9,197.9 95,196.6 96.1,195.3 97.2,193.8 98.3,192.3 99.4,190.6 100.5,188.8 101.6,187 102.7,185 103.8,182.9 104.9,180.6 106,178.3 107.1,175.8 108.2,173.1 109.3,170.4 110.4,167.4 111.5,164.4 112.6,161.2 113.7,157.9 114.8,154.4 115.9,150.8 117,147 118.1,143.1 119.2,139.1 120.3,135 121.4,130.8 122.5,126.5 123.6,122.1 124.7,117.6 125.8,113.1 126.9,108.5 128,103.9 129.1,99.3 130.2,94.8 131.3,90.3 132.4,85.8 133.5,81.5 134.6,77.3 135.7,73.2 136.8,69.3 137.9,65.6 139,62.1 140.1,58.8 141.2,55.9 142.3,53.2 143.4,50.8 144.5,48.8 145.6,47.1 146.7,45.8 147.8,44.8 148.9,44.3 150,44.1 151.1,44.3 152.2,44.8 153.3,45.8 154.4,47.1 155.5,48.8 156.6,50.8 157.7,53.2 158.8,55.9 159.9,58.8 161,62.1 162.1,65.6 163.2,69.3 164.3,73.2 165.4,77.3 166.5,81.5 167.6,85.8 168.7,90.3 169.8,94.8 170.9,99.3 172,103.9 173.1,108.5 174.2,113.1 175.3,117.6 176.4,122.1 177.5,126.5 178.6,130.8 179.7,135 180.8,139.1 181.9,143.1 183,147 184.1,150.8 185.2,154.4 186.3,157.9 187.4,161.2 188.5,164.4 189.6,167.4 190.7,170.4 191.8,173.1 192.9,175.8 194,178.3 195.1,180.6 196.2,182.9 197.3,185 198.4,187 199.5,188.8 200.6,190.6 201.7,192.3 202.8,193.8 203.9,195.3 205,196.6 206.1,197.9 207.2,199.1 208.3,200.2 209.4,201.3 210.5,202.3 211.6,203.2 212.7,204 213.8,204.8 214.9,205.5 216,206.2 217.1,206.8 218.2,207.4 219.3,208 220.4,208.5 221.5,208.9 222.6,209.4 223.7,209.8 224.8,210.2 225.9,210.5 227,210.8 228.1,211.1 229.2,211.4 230.3,211.7 231.4,211.9 232.5,212.1 233.6,212.3 234.7,212.5 235.8,212.7 236.9,212.9 238,213 239.1,213.2 240.2,213.3 241.3,213.4 242.4,213.5 243.5,213.6 244.6,213.7 245.7,213.8 246.8,213.9 247.9,214 249,214 250.1,214.1 251.2,214.2 252.3,214.2 253.4,214.3 254.5,214.3 255.6,214.4 256.7,214.4 257.8,214.5 258.9,214.5 260,214.5" fill="none" stroke="#7c3aed" stroke-width="2"/>
<polyline points="40,210.8 41.1,210.7 42.2,210.6 43.3,210.4 44.4,210.3 45.5,210.2 46.6,210 47.7,209.9 48.8,209.7 49.9,209.6 51,209.4 52.1,209.3 53.2,209.1 54.3,208.9 55.4,208.7 56.5,208.5 57.6,208.3 58.7,208.1 59.8,207.9 60.9,207.6 62,207.4 63.1,207.1 64.2,206.9 65.3,206.6 66.4,206.3 67.5,206 68.6,205.7 69.7,205.4 70.8,205 71.9,204.7 73,204.3 74.1,203.9 75.2,203.5 76.3,203.1 77.4,202.6 78.5,202.2 79.6,201.7 80.7,201.1 81.8,200.6 82.9,200 84,199.4 85.1,198.8 86.2,198.2 87.3,197.5 88.4,196.7 89.5,196 90.6,195.2 91.7,194.3 92.8,193.4 93.9,192.5 95,191.5 96.1,190.5 97.2,189.4 98.3,188.3 99.4,187 100.5,185.8 101.6,184.4 102.7,183 103.8,181.5 104.9,179.9 106,178.3 107.1,176.5 108.2,174.7 109.3,172.7 110.4,170.7 111.5,168.6 112.6,166.3 113.7,163.9 114.8,161.4 115.9,158.8 117,156.1 118.1,153.2 119.2,150.2 120.3,147 121.4,143.8 122.5,140.4 123.6,136.8 124.7,133.2 125.8,129.4 126.9,125.5 128,121.5 129.1,117.4 130.2,113.2 131.3,109 132.4,104.8 133.5,100.5 134.6,96.3 135.7,92.1 136.8,88 137.9,84.1 139,80.2 140.1,76.6 141.2,73.3 142.3,70.2 143.4,67.4 144.5,65 145.6,63 146.7,61.4 147.8,60.2 148.9,59.5 150,59.3 151.1,59.5 152.2,60.2 153.3,61.4 154.4,63 155.5,65 156.6,67.4 157.7,70.2 158.8,73.3 159.9,76.6 161,80.2 162.1,84.1 163.2,88 164.3,92.1 165.4,96.3 166.5,100.5 167.6,104.8 168.7,109 169.8,113.2 170.9,117.4 172,121.5 173.1,125.5 174.2,129.4 175.3,133.2 176.4,136.8 177.5,140.4 178.6,143.8 179.7,147 180.8,150.2 181.9,153.2 183,156.1 184.1,158.8 185.2,161.4 186.3,163.9 187.4,166.3 188.5,168.6 189.6,170.7 190.7,172.7 191.8,174.7 192.9,176.5 194,178.3 195.1,179.9 196.2,181.5 197.3,183 198.4,184.4 199.5,185.8 200.6,187 201.7,188.3 202.8,189.4 203.9,190.5 205,191.5 206.1,192.5 207.2,193.4 208.3,194.3 209.4,195.2 210.5,196 211.6,196.7 212.7,197.5 213.8,198.2 214.9,198.8 216,199.4 217.1,200 218.2,200.6 219.3,201.1 220.4,201.7 221.5,202.2 222.6,202.6 223.7,203.1 224.8,203.5 225.9,203.9 227,204.3 228.1,204.7 229.2,205 230.3,205.4 231.4,205.7 232.5,206 233.6,206.3 234.7,206.6 235.8,206.9 236.9,207.1 238,207.4 239.1,207.6 240.2,207.9 241.3,208.1 242.4,208.3 243.5,208.5 244.6,208.7 245.7,208.9 246.8,209.1 247.9,209.3 249,209.4 250.1,209.6 251.2,209.7 252.3,209.9 253.4,210 254.5,210.2 255.6,210.3 256.7,210.4 257.8,210.6 258.9,210.7 260,210.8" fill="none" stroke="#e8553a" stroke-width="2"/>
<text x="225" y="52" font-size="13" fill="#2a3bd1" text-anchor="start">normal</text>
<text x="225" y="70" font-size="13" fill="#7c3aed" text-anchor="start">t, 9 df</text>
<text x="225" y="88" font-size="13" fill="#e8553a" text-anchor="start">t, 2 df</text>
<line x1="213" y1="47" x2="221" y2="47" stroke="#2a3bd1" stroke-width="3"/>
<line x1="213" y1="65" x2="221" y2="65" stroke="#7c3aed" stroke-width="3"/>
<line x1="213" y1="83" x2="221" y2="83" stroke="#e8553a" stroke-width="3"/>
<text x="150" y="250" font-size="13" fill="#64748b" text-anchor="middle">t has fatter tails, so its cut-offs are wider</text>
<line x1="320" y1="215" x2="320" y2="220" stroke="#64748b" stroke-width="1"/>
<text x="320" y="235" font-size="13" fill="#64748b" text-anchor="middle">0</text>
<line x1="375" y1="215" x2="375" y2="220" stroke="#64748b" stroke-width="1"/>
<text x="375" y="235" font-size="13" fill="#64748b" text-anchor="middle">5</text>
<line x1="430" y1="215" x2="430" y2="220" stroke="#64748b" stroke-width="1"/>
<text x="430" y="235" font-size="13" fill="#64748b" text-anchor="middle">10</text>
<line x1="485" y1="215" x2="485" y2="220" stroke="#64748b" stroke-width="1"/>
<text x="485" y="235" font-size="13" fill="#64748b" text-anchor="middle">15</text>
<line x1="540" y1="215" x2="540" y2="220" stroke="#64748b" stroke-width="1"/>
<text x="540" y="235" font-size="13" fill="#64748b" text-anchor="middle">20</text>
<line x1="320" y1="215" x2="540" y2="215" stroke="#1b2160" stroke-width="1.5"/>
<line x1="320" y1="30" x2="320" y2="215" stroke="#1b2160" stroke-width="1.5"/>
<polygon points="441.8,215 441.8,194 443.4,195.1 445.1,196.2 446.8,197.2 448.4,198.2 450.1,199.1 451.8,200 453.4,200.8 455.1,201.6 456.8,202.3 458.4,203 460.1,203.7 461.7,204.3 463.4,204.9 465.1,205.5 466.7,206.1 468.4,206.6 470.1,207.1 471.7,207.5 473.4,207.9 475.1,208.3 476.7,208.7 478.4,209.1 480.1,209.4 481.7,209.8 483.4,210.1 485.1,210.4 486.7,210.6 488.4,210.9 490.1,211.1 491.7,211.4 493.4,211.6 495,211.8 496.7,212 498.4,212.2 500,212.3 501.7,212.5 503.4,212.6 505,212.8 506.7,212.9 508.4,213 510,213.2 511.7,213.3 513.4,213.4 515,213.5 516.7,213.6 518.4,213.7 520,213.7 521.7,213.8 523.4,213.9 525,214 526.7,214 528.3,214.1 530,214.1 531.7,214.2 533.3,214.2 535,214.3 536.7,214.3 538.3,214.4 540,214.4 540,215" fill="#e8553a" stroke="none" stroke-width="1" fill-opacity="0.6"/>
<polyline points="320.1,214.9 321.2,210 322.3,202.5 323.4,193.6 324.5,184.1 325.6,174.2 326.7,164.2 327.8,154.3 328.9,144.7 330,135.3 331.1,126.4 332.2,117.9 333.3,109.9 334.4,102.3 335.5,95.3 336.6,88.8 337.7,82.9 338.8,77.4 339.9,72.5 341,68 342.1,64.1 343.2,60.6 344.3,57.6 345.4,55 346.5,52.8 347.6,51 348.7,49.5 349.8,48.5 350.9,47.7 352,47.3 353.1,47.2 354.2,47.4 355.3,47.8 356.4,48.5 357.5,49.3 358.6,50.4 359.7,51.7 360.8,53.2 361.9,54.8 363,56.6 364.1,58.5 365.2,60.5 366.3,62.6 367.4,64.9 368.5,67.2 369.6,69.6 370.7,72 371.8,74.6 372.9,77.1 374,79.7 375.1,82.4 376.2,85.1 377.3,87.7 378.4,90.4 379.5,93.2 380.6,95.9 381.7,98.6 382.8,101.3 383.9,104 385,106.6 386.1,109.3 387.2,111.9 388.3,114.5 389.4,117.1 390.5,119.7 391.6,122.2 392.7,124.7 393.8,127.1 394.9,129.5 396,131.9 397.1,134.2 398.2,136.5 399.3,138.8 400.4,141 401.5,143.1 402.6,145.2 403.7,147.3 404.8,149.3 405.9,151.3 407,153.2 408.1,155.1 409.2,157 410.3,158.8 411.4,160.6 412.5,162.3 413.6,163.9 414.7,165.6 415.8,167.2 416.9,168.7 418,170.2 419.1,171.7 420.2,173.1 421.3,174.5 422.4,175.8 423.5,177.1 424.6,178.4 425.7,179.6 426.8,180.8 427.9,182 429,183.1 430.1,184.2 431.2,185.3 432.3,186.3 433.4,187.3 434.5,188.3 435.6,189.2 436.7,190.1 437.8,191 438.9,191.8 440,192.7 441,193.5 442.1,194.2 443.2,195 444.3,195.7 445.4,196.4 446.5,197.1 447.6,197.7 448.7,198.3 449.8,199 450.9,199.5 452,200.1 453.1,200.7 454.2,201.2 455.3,201.7 456.4,202.2 457.5,202.7 458.6,203.1 459.7,203.6 460.8,204 461.9,204.4 463,204.8 464.1,205.2 465.2,205.6 466.3,205.9 467.4,206.3 468.5,206.6 469.6,206.9 470.7,207.2 471.8,207.5 472.9,207.8 474,208.1 475.1,208.4 476.2,208.6 477.3,208.9 478.4,209.1 479.5,209.3 480.6,209.6 481.7,209.8 482.8,210 483.9,210.2 485,210.4 486.1,210.5 487.2,210.7 488.3,210.9 489.4,211 490.5,211.2 491.6,211.3 492.7,211.5 493.8,211.6 494.9,211.8 496,211.9 497.1,212 498.2,212.1 499.3,212.3 500.4,212.4 501.5,212.5 502.6,212.6 503.7,212.7 504.8,212.8 505.9,212.9 507,212.9 508.1,213 509.2,213.1 510.3,213.2 511.4,213.3 512.5,213.3 513.6,213.4 514.7,213.5 515.8,213.5 516.9,213.6 518,213.6 519.1,213.7 520.2,213.7 521.3,213.8 522.4,213.8 523.5,213.9 524.6,213.9 525.7,214 526.8,214 527.9,214.1 529,214.1 530.1,214.1 531.2,214.2 532.3,214.2 533.4,214.2 534.5,214.3 535.6,214.3 536.7,214.3 537.8,214.4 538.9,214.4 540,214.4" fill="none" stroke="#1b2160" stroke-width="2.5"/>
<line x1="467.4" y1="215" x2="467.4" y2="106.2" stroke="#15803d" stroke-width="2.5"/>
<text x="467.4" y="100.7" font-size="13" fill="#15803d" text-anchor="middle">observed 13.4</text>
<text x="501.5" y="171.5" font-size="13" fill="#e8553a" text-anchor="middle">5% beyond 11.07</text>
<text x="430" y="250" font-size="13" fill="#64748b" text-anchor="middle">χ² with 5 df</text>
</g>
</svg>
```

**Independence in a contingency table.** For an $r \times c$ table, $E_{ij} = \dfrac{(\text{row } i \text{ total})(\text{column } j \text{ total})}{\text{grand total}}$ and df $= (r - 1)(c - 1)$.

**Worked example 5.** 100 students: of 50 who attend coaching, 30 pass; of 50 who do not, 20 pass. Is passing independent of coaching?

All four expected counts are $50 \times 50 / 100 = 25$. $\chi^2 = 4 \times \dfrac{(30 - 25)^2}{25} = 4$, df $= 1$. Cut-off 3.841, so **reject independence** at 5% (p ≈ 0.046). That says the two are associated, not that coaching causes passing.

**A variance.** For a normal sample, $(n - 1)s^2/\sigma^2 \sim \chi^2_{n-1}$, which tests $H_0: \sigma = \sigma_0$ and gives intervals for $\sigma^2$ (below).

## The Neyman–Pearson lemma

Which test is best? Fix the level $\alpha$ and ask for the most power. For a **simple** null against a **simple** alternative ($H_0: \theta = \theta_0$ versus $H_1: \theta = \theta_1$, both fully specified), the answer is exact.

> **Neyman–Pearson lemma.** Reject H₀ when the likelihood ratio L(θ₁)/L(θ₀) exceeds a constant k, with k chosen so the size is α. No other test of size at most α has greater power.

**Proof.** Write $f_0, f_1$ for the joint densities of the data under the two hypotheses, $\phi^*$ for the likelihood ratio test (1 = reject when $f_1 > k f_0$, 0 when $f_1 < k f_0$), and $\phi$ for any other test with size $\int \phi f_0 \le \alpha = \int \phi^* f_0$. At every data point,

$$(\phi^* - \phi)(f_1 - k f_0) \ge 0,$$

because where $f_1 > k f_0$ we have $\phi^* = 1 \ge \phi$, and where $f_1 < k f_0$ we have $\phi^* = 0 \le \phi$. Integrating,

$$\int \phi^* f_1 - \int \phi f_1 \;\ge\; k\Big(\int \phi^* f_0 - \int \phi f_0\Big) \;\ge\; 0.$$

The left side is the power of $\phi^*$ minus the power of $\phi$. ∎

In practice you simplify the ratio until it is a monotone function of a simple statistic, and reject for large (or small) values of that statistic.

**Worked example 6 (normal mean).** $X_1, \dots, X_n \sim N(\mu, \sigma^2)$, $\sigma$ known, $H_0: \mu = \mu_0$ versus $H_1: \mu = \mu_1 < \mu_0$.

$$\frac{L(\mu_1)}{L(\mu_0)} = \exp\Big(\frac{(\mu_1 - \mu_0)}{\sigma^2}\sum x_i - \frac{n(\mu_1^2 - \mu_0^2)}{2\sigma^2}\Big).$$

Since $\mu_1 - \mu_0 < 0$, the ratio is large exactly when $\bar{x}$ is small. **The most powerful test rejects when $\bar{x} < c$**: the one-sided z-test. The region does not depend on which $\mu_1 < \mu_0$ we picked, so this test is **uniformly most powerful** against all $\mu < \mu_0$.

**Worked example 7 (ISI style, exponential).** $X_1, \dots, X_5$ are exponential with mean $\theta$. Find the most powerful 5% test of $\theta = 1$ against $\theta = 2$, and its power.

$L(\theta) = \theta^{-5} e^{-\sum x_i/\theta}$, so $\dfrac{L(2)}{L(1)} = 2^{-5} e^{\sum x_i / 2}$, increasing in $S = \sum x_i$. Reject when $S > c$. For exponentials with mean $\theta$, $2S/\theta \sim \chi^2_{10}$. Under $H_0$, $P(2S > 18.307) = 0.05$, so **reject when $S > 9.15$**. Under $H_1$, $2S/2 = S \sim \chi^2_{10}$, and $P(\chi^2_{10} > 9.15) \approx$ **0.52**: the power.

For composite hypotheses the natural extension is the **likelihood ratio test**, which rejects when $\sup_{H_0} L / \sup L$ is small; for large samples $-2 \log$ of that ratio is approximately chi-square.

## Confidence intervals

A 95% **confidence interval** is a range computed from the data by a method that captures the true parameter in 95% of samples. Inverting the z-statistic, $P(-1.96 \le \frac{\bar{X} - \mu}{\sigma/\sqrt{n}} \le 1.96) = 0.95$ rearranges to

$$\bar{X} \pm 1.96\,\frac{\sigma}{\sqrt{n}}.$$

| Parameter | Interval |
|---|---|
| mean, $\sigma$ known | $\bar{x} \pm z_{\alpha/2}\,\sigma/\sqrt{n}$ |
| mean, $\sigma$ unknown (normal data) | $\bar{x} \pm t_{\alpha/2, n-1}\,s/\sqrt{n}$ |
| proportion (large $n$) | $\hat{p} \pm z_{\alpha/2}\sqrt{\hat{p}(1 - \hat{p})/n}$ |
| variance (normal data) | $\Big(\dfrac{(n-1)s^2}{\chi^2_{\alpha/2, n-1}},\ \dfrac{(n-1)s^2}{\chi^2_{1-\alpha/2, n-1}}\Big)$ |

Here $\chi^2_{a, k}$ is the point with area $a$ to its **right**.

```figure Twenty samples of size 25 from a population with mean 50 and σ = 10, each giving the interval x̄ ± 3.92. The method succeeds about 95% of the time; in this simulated run, 19 intervals cover 50 and one (coral) misses.
<svg viewBox="0 0 560 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Twenty 95 percent confidence intervals from twenty samples. Nineteen cover the true mean 50 and one misses">
<rect width="560" height="300" fill="#f7f8fe"/>
<g font-family="sans-serif" font-size="14" fill="#1b2160">
<line x1="62.3" y1="30" x2="62.3" y2="250" stroke="#dfe3f3" stroke-width="1"/>
<text x="62.3" y="270" font-size="13" fill="#64748b" text-anchor="middle">40</text>
<line x1="151.4" y1="30" x2="151.4" y2="250" stroke="#dfe3f3" stroke-width="1"/>
<text x="151.4" y="270" font-size="13" fill="#64748b" text-anchor="middle">44</text>
<line x1="240.5" y1="30" x2="240.5" y2="250" stroke="#dfe3f3" stroke-width="1"/>
<text x="240.5" y="270" font-size="13" fill="#64748b" text-anchor="middle">48</text>
<line x1="329.5" y1="30" x2="329.5" y2="250" stroke="#dfe3f3" stroke-width="1"/>
<text x="329.5" y="270" font-size="13" fill="#64748b" text-anchor="middle">52</text>
<line x1="418.6" y1="30" x2="418.6" y2="250" stroke="#dfe3f3" stroke-width="1"/>
<text x="418.6" y="270" font-size="13" fill="#64748b" text-anchor="middle">56</text>
<line x1="507.7" y1="30" x2="507.7" y2="250" stroke="#dfe3f3" stroke-width="1"/>
<text x="507.7" y="270" font-size="13" fill="#64748b" text-anchor="middle">60</text>
<line x1="285" y1="24" x2="285" y2="252" stroke="#1b2160" stroke-width="2" stroke-dasharray="6 4"/>
<text x="285" y="20" font-size="13" fill="#1b2160" text-anchor="middle">true mean 50</text>
<line x1="196" y1="239.5" x2="370.6" y2="239.5" stroke="#2a3bd1" stroke-width="2.2"/>
<circle cx="283.3" cy="239.5" r="3.5" fill="#2a3bd1" stroke="#2a3bd1" stroke-width="1"/>
<line x1="158" y1="229" x2="332.6" y2="229" stroke="#2a3bd1" stroke-width="2.2"/>
<circle cx="245.3" cy="229" r="3.5" fill="#2a3bd1" stroke="#2a3bd1" stroke-width="1"/>
<line x1="224.3" y1="218.6" x2="399" y2="218.6" stroke="#2a3bd1" stroke-width="2.2"/>
<circle cx="311.7" cy="218.6" r="3.5" fill="#2a3bd1" stroke="#2a3bd1" stroke-width="1"/>
<line x1="156" y1="208.1" x2="330.7" y2="208.1" stroke="#2a3bd1" stroke-width="2.2"/>
<circle cx="243.4" cy="208.1" r="3.5" fill="#2a3bd1" stroke="#2a3bd1" stroke-width="1"/>
<line x1="272.4" y1="197.6" x2="447" y2="197.6" stroke="#2a3bd1" stroke-width="2.2"/>
<circle cx="359.7" cy="197.6" r="3.5" fill="#2a3bd1" stroke="#2a3bd1" stroke-width="1"/>
<line x1="227.9" y1="187.1" x2="402.5" y2="187.1" stroke="#2a3bd1" stroke-width="2.2"/>
<circle cx="315.2" cy="187.1" r="3.5" fill="#2a3bd1" stroke="#2a3bd1" stroke-width="1"/>
<line x1="214.9" y1="176.7" x2="389.5" y2="176.7" stroke="#2a3bd1" stroke-width="2.2"/>
<circle cx="302.2" cy="176.7" r="3.5" fill="#2a3bd1" stroke="#2a3bd1" stroke-width="1"/>
<line x1="217.4" y1="166.2" x2="392" y2="166.2" stroke="#2a3bd1" stroke-width="2.2"/>
<circle cx="304.7" cy="166.2" r="3.5" fill="#2a3bd1" stroke="#2a3bd1" stroke-width="1"/>
<line x1="228.5" y1="155.7" x2="403.1" y2="155.7" stroke="#2a3bd1" stroke-width="2.2"/>
<circle cx="315.8" cy="155.7" r="3.5" fill="#2a3bd1" stroke="#2a3bd1" stroke-width="1"/>
<line x1="207.2" y1="145.2" x2="381.8" y2="145.2" stroke="#2a3bd1" stroke-width="2.2"/>
<circle cx="294.5" cy="145.2" r="3.5" fill="#2a3bd1" stroke="#2a3bd1" stroke-width="1"/>
<line x1="271.1" y1="134.8" x2="445.8" y2="134.8" stroke="#2a3bd1" stroke-width="2.2"/>
<circle cx="358.5" cy="134.8" r="3.5" fill="#2a3bd1" stroke="#2a3bd1" stroke-width="1"/>
<line x1="271.1" y1="124.3" x2="445.7" y2="124.3" stroke="#2a3bd1" stroke-width="2.2"/>
<circle cx="358.4" cy="124.3" r="3.5" fill="#2a3bd1" stroke="#2a3bd1" stroke-width="1"/>
<line x1="164.8" y1="113.8" x2="339.5" y2="113.8" stroke="#2a3bd1" stroke-width="2.2"/>
<circle cx="252.2" cy="113.8" r="3.5" fill="#2a3bd1" stroke="#2a3bd1" stroke-width="1"/>
<line x1="247.1" y1="103.3" x2="421.7" y2="103.3" stroke="#2a3bd1" stroke-width="2.2"/>
<circle cx="334.4" cy="103.3" r="3.5" fill="#2a3bd1" stroke="#2a3bd1" stroke-width="1"/>
<line x1="153.4" y1="92.9" x2="328" y2="92.9" stroke="#2a3bd1" stroke-width="2.2"/>
<circle cx="240.7" cy="92.9" r="3.5" fill="#2a3bd1" stroke="#2a3bd1" stroke-width="1"/>
<line x1="74.4" y1="82.4" x2="249.1" y2="82.4" stroke="#e8553a" stroke-width="3"/>
<circle cx="161.7" cy="82.4" r="3.5" fill="#e8553a" stroke="#e8553a" stroke-width="1"/>
<line x1="169.1" y1="71.9" x2="343.7" y2="71.9" stroke="#2a3bd1" stroke-width="2.2"/>
<circle cx="256.4" cy="71.9" r="3.5" fill="#2a3bd1" stroke="#2a3bd1" stroke-width="1"/>
<line x1="134.7" y1="61.4" x2="309.3" y2="61.4" stroke="#2a3bd1" stroke-width="2.2"/>
<circle cx="222" cy="61.4" r="3.5" fill="#2a3bd1" stroke="#2a3bd1" stroke-width="1"/>
<line x1="178.5" y1="51" x2="353.1" y2="51" stroke="#2a3bd1" stroke-width="2.2"/>
<circle cx="265.8" cy="51" r="3.5" fill="#2a3bd1" stroke="#2a3bd1" stroke-width="1"/>
<line x1="203.3" y1="40.5" x2="377.9" y2="40.5" stroke="#2a3bd1" stroke-width="2.2"/>
<circle cx="290.6" cy="40.5" r="3.5" fill="#2a3bd1" stroke="#2a3bd1" stroke-width="1"/>
<text x="290" y="292" font-size="13" fill="#e8553a" text-anchor="middle">this run: 1 of 20 intervals miss (coral)</text>
</g>
</svg>
```

> The 95% is a property of the method, not of one interval. A computed interval either contains μ or it does not.

**Worked example 8.** $n = 36$, $\bar{x} = 72$, $\sigma = 12$. The 95% interval is $72 \pm 1.96 \times 2 = $ **(68.08, 75.92)**. For the batteries of worked example 3, $48.2 \pm 2.262 \times 0.9487 =$ **(46.05, 50.35)**, which contains 50, matching the two-sided test's failure to reject.

> **Duality.** A two-sided level-α test rejects μ = μ₀ exactly when μ₀ lies outside the 100(1 − α)% confidence interval.

**Worked example 9.** In a poll, 520 of 1000 voters back a candidate. 95% interval: $0.52 \pm 1.96\sqrt{0.52 \times 0.48 / 1000} = 0.52 \pm 0.031$, **(0.489, 0.551)**. It includes 0.5, so the poll cannot call the race at this level.

**Sample size.** To get a margin of error $E$ for a mean: $n = (z_{\alpha/2}\,\sigma/E)^2$, rounded **up**. With $\sigma = 12$ and $E = 2$ at 95%: $(1.96 \times 12/2)^2 = 138.3$, so $n =$ **139**. Halving the margin needs four times the sample.

**Worked example 10.** Ten readings from a normal population give $s^2 = 9$. A 95% interval for $\sigma^2$ uses $\chi^2_{0.025, 9} = 19.02$ and $\chi^2_{0.975, 9} = 2.70$: $(81/19.02,\ 81/2.70) =$ **(4.26, 30.0)**. It is not symmetric about 9, because the chi-square distribution is skewed.

The statistics in this lesson, recomputed (the cut-offs from tables are quoted above):

```python
from math import sqrt
from statistics import NormalDist

Z = NormalDist()
print("packets: z = -2, two-sided p =", round(2 * (1 - Z.cdf(2)), 4))
c = 500 - Z.inv_cdf(0.95) * 2
print("power at mu = 495:", round(Z.cdf((c - 495) / 2), 3))
print("battery t =", round((48.2 - 50) / (3 / sqrt(10)), 3))
print("die chi-square =", sum((o - 10) ** 2 / 10 for o in [5, 8, 9, 8, 10, 20]))
print("poll margin =", round(1.96 * sqrt(0.52 * 0.48 / 1000), 4))
print("sample size =", (1.96 * 12 / 2) ** 2)
```

Output: p = 0.0455, power 0.804, t = −1.897, chi-square 13.4, margin 0.031, sample size 138.3.

## Shortcuts and traps

- **Which statistic?** σ known or $n$ large: z. σ unknown, small normal sample: t with $n - 1$ df. Counts in categories: chi-square. A variance: chi-square with $n - 1$ df.
- **Fix one- or two-sided first.** A one-sided p-value is half the two-sided one for symmetric statistics.
- **"Fail to reject" is not "accept".** A small sample may simply lack power.
- **The p-value is not P(H₀ is true)**, and $1 - p$ is not the probability that $H_1$ is true.
- **Statistical significance is not practical importance.** With a huge $n$, a 0.1 g shortfall becomes "significant".
- **α and β trade off for fixed n**; only more data (or a bigger effect) lowers both.
- **Chi-square df**: categories − 1 − estimated parameters; contingency tables $(r - 1)(c - 1)$.
- **Neyman–Pearson**: write the likelihood ratio, simplify to a statistic, read off the direction. The result is the familiar test.
- **A confidence interval is about the method's long-run success**, not a 95% chance for this particular interval.
- **Margin of error scales as $1/\sqrt{n}$.**

## Test yourself

<details><summary>1. A test has alpha = 0.05 and power 0.9 against a particular alternative. What is the probability of a type II error there?</summary>

$\beta = 1 - 0.9 = 0.1$.
</details>

<details><summary>2. A coin gives 60 heads in 100 tosses. Test fairness at the 5 percent level with a two-sided test.</summary>

$z = \dfrac{0.60 - 0.5}{\sqrt{0.25/100}} = \dfrac{0.1}{0.05} = 2$. $|z| > 1.96$, so reject (p ≈ 0.046).
</details>

<details><summary>3. Why is the t cut-off for 5 degrees of freedom (2.571) bigger than 1.96?</summary>

Using $s$ instead of $\sigma$ adds uncertainty, especially for small samples. The t-distribution's heavier tails account for that, so you need a more extreme statistic before rejecting.
</details>

<details><summary>4. A 95 percent interval for a mean is (12.1, 15.9). Would a two-sided 5 percent test reject mu = 15? mu = 16?</summary>

By duality: 15 lies inside the interval, so not rejected; 16 lies outside, so rejected.
</details>

<details><summary>5. X is a single observation from a Poisson distribution. Find the form of the most powerful test of lambda = 1 against lambda = 3.</summary>

$\dfrac{L(3)}{L(1)} = \dfrac{e^{-3}3^x/x!}{e^{-1}/x!} = e^{-2}3^x$, increasing in $x$. Reject for $x \ge c$, with $c$ chosen so that $P(X \ge c \mid \lambda = 1) \le \alpha$. (For a discrete statistic the exact level may need randomisation or a slightly smaller α.)
</details>

<details><summary>6. How large a sample is needed to estimate a proportion within 0.03 at 95 percent confidence, with no prior guess?</summary>

Use the worst case $p = 0.5$: $n = (1.96/0.03)^2 \times 0.25 = 1067.1$, so 1068.
</details>

<details><summary>7. A 3 by 4 contingency table is tested for independence. How many degrees of freedom does the chi-square statistic have?</summary>

$(3 - 1)(4 - 1) = 6$.
</details>
