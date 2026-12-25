---
slug: estimation-mle
title: Estimation: unbiasedness, MLE, sufficiency and the Cramér–Rao bound
subject: Probability and statistics
unit: Statistics (M.Stat PSB)
exams: isi-cmi, gate
level: Exam level (ISI M.Stat, GATE statistics)
summary: Judge estimators by bias, variance, mean squared error and consistency; find estimators by the method of moments and maximum likelihood; spot sufficient statistics with the factorisation theorem; improve estimators with Rao–Blackwell; and test efficiency against the Cramér–Rao bound.
refs:
  - MIT OpenCourseWare 18.650: Statistics for Applications | https://ocw.mit.edu/courses/18-650-statistics-for-applications-fall-2016/
  - NPTEL: Statistical Inference (IIT Kanpur) | https://nptel.ac.in/courses/111104073
  - Wikipedia: Maximum likelihood estimation | https://en.wikipedia.org/wiki/Maximum_likelihood_estimation
  - Wikipedia: Cramér–Rao bound | https://en.wikipedia.org/wiki/Cram%C3%A9r%E2%80%93Rao_bound
---

## Guess the number of buses

A city numbers its buses 1, 2, ..., $\theta$. You spot five buses: 23, 61, 8, 47, 70. How many buses does the city have?

One guess: the average of a uniform list from 1 to $\theta$ is about $\theta/2$, and your average is 41.8, so guess $\theta \approx 84$. Another: you have seen bus 70, so $\theta \ge 70$; the biggest of five random numbers usually falls a little short of the top, so guess a bit more than 70, say $70 \times 6/5 = 84$. Both give 84 here, but over many cities the second guess is far more reliable, and on some samples the first is even impossible (it can come out below the largest bus you saw).

How to produce guesses like these, and how to decide which one is better, is the theory of **point estimation**. It is a core part of the ISI M.Stat PSB paper and appears in GATE statistics.

## Estimators and how to judge them

We observe $X_1, \dots, X_n$, independent with a distribution that depends on an unknown parameter $\theta$. An **estimator** $T = T(X_1, \dots, X_n)$ is any function of the data used to guess $\theta$. Since the data are random, $T$ is a random variable with its own distribution, the **sampling distribution**.

- **Bias**: $b(\theta) = E_\theta[T] - \theta$. $T$ is **unbiased** if $b(\theta) = 0$ for every $\theta$.
- **Mean squared error**: $\text{MSE}(T) = E[(T - \theta)^2] = \operatorname{Var}(T) + b(\theta)^2$.
- **Consistency**: $T_n \to \theta$ in probability as $n \to \infty$. A handy sufficient condition: bias and variance both tend to 0 (by Chebyshev's inequality applied to the MSE).
- **Efficiency**: between two unbiased estimators, the one with smaller variance is more efficient.

```figure Bias is how far the cloud's centre sits from the bullseye; variance is how wide the cloud is. MSE adds the variance and the squared bias, so a slightly biased but tight estimator can beat an unbiased scattered one.
<svg viewBox="0 0 560 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Four targets showing estimates scattered around the bullseye: unbiased with low variance, unbiased with high variance, biased with low variance, biased with high variance">
<rect width="560" height="260" fill="#f7f8fe"/>
<g font-family="sans-serif" font-size="14" fill="#1b2160">
<circle cx="72" cy="115" r="55" fill="#fff" stroke="#64748b" stroke-width="1"/>
<circle cx="72" cy="115" r="38" fill="#e6e9fb" stroke="#64748b" stroke-width="1"/>
<circle cx="72" cy="115" r="21" fill="#c9d0f5" stroke="#64748b" stroke-width="1"/>
<circle cx="72" cy="115" r="6" fill="#2a3bd1" stroke="#64748b" stroke-width="1"/>
<circle cx="72" cy="117.1" r="3.5" fill="#e8553a" stroke="#fff" stroke-width="1"/>
<circle cx="70.1" cy="108.8" r="3.5" fill="#e8553a" stroke="#fff" stroke-width="1"/>
<circle cx="68.8" cy="108.1" r="3.5" fill="#e8553a" stroke="#fff" stroke-width="1"/>
<circle cx="72.4" cy="124.4" r="3.5" fill="#e8553a" stroke="#fff" stroke-width="1"/>
<circle cx="68.6" cy="110.7" r="3.5" fill="#e8553a" stroke="#fff" stroke-width="1"/>
<circle cx="75.4" cy="117.5" r="3.5" fill="#e8553a" stroke="#fff" stroke-width="1"/>
<circle cx="72.7" cy="108.5" r="3.5" fill="#e8553a" stroke="#fff" stroke-width="1"/>
<circle cx="71.8" cy="119.9" r="3.5" fill="#e8553a" stroke="#fff" stroke-width="1"/>
<circle cx="62.6" cy="111.8" r="3.5" fill="#e8553a" stroke="#fff" stroke-width="1"/>
<circle cx="58.7" cy="106" r="3.5" fill="#e8553a" stroke="#fff" stroke-width="1"/>
<circle cx="59.1" cy="113.4" r="3.5" fill="#e8553a" stroke="#fff" stroke-width="1"/>
<circle cx="63.1" cy="116.9" r="3.5" fill="#e8553a" stroke="#fff" stroke-width="1"/>
<text x="72" y="200" font-size="14" fill="#1b2160" text-anchor="middle" font-weight="bold">unbiased</text>
<text x="72" y="220" font-size="13" fill="#64748b" text-anchor="middle">low variance</text>
<circle cx="211" cy="115" r="55" fill="#fff" stroke="#64748b" stroke-width="1"/>
<circle cx="211" cy="115" r="38" fill="#e6e9fb" stroke="#64748b" stroke-width="1"/>
<circle cx="211" cy="115" r="21" fill="#c9d0f5" stroke="#64748b" stroke-width="1"/>
<circle cx="211" cy="115" r="6" fill="#2a3bd1" stroke="#64748b" stroke-width="1"/>
<circle cx="214.4" cy="110.9" r="3.5" fill="#e8553a" stroke="#fff" stroke-width="1"/>
<circle cx="155.6" cy="103.1" r="3.5" fill="#e8553a" stroke="#fff" stroke-width="1"/>
<circle cx="209.9" cy="117.5" r="3.5" fill="#e8553a" stroke="#fff" stroke-width="1"/>
<circle cx="177.3" cy="104.5" r="3.5" fill="#e8553a" stroke="#fff" stroke-width="1"/>
<circle cx="189.5" cy="97.2" r="3.5" fill="#e8553a" stroke="#fff" stroke-width="1"/>
<circle cx="234.3" cy="97.2" r="3.5" fill="#e8553a" stroke="#fff" stroke-width="1"/>
<circle cx="210.3" cy="134.5" r="3.5" fill="#e8553a" stroke="#fff" stroke-width="1"/>
<circle cx="198.2" cy="112.5" r="3.5" fill="#e8553a" stroke="#fff" stroke-width="1"/>
<circle cx="213.4" cy="116.4" r="3.5" fill="#e8553a" stroke="#fff" stroke-width="1"/>
<circle cx="184" cy="116.7" r="3.5" fill="#e8553a" stroke="#fff" stroke-width="1"/>
<circle cx="240.9" cy="81" r="3.5" fill="#e8553a" stroke="#fff" stroke-width="1"/>
<circle cx="229.9" cy="117.6" r="3.5" fill="#e8553a" stroke="#fff" stroke-width="1"/>
<text x="211" y="200" font-size="14" fill="#1b2160" text-anchor="middle" font-weight="bold">unbiased</text>
<text x="211" y="220" font-size="13" fill="#64748b" text-anchor="middle">high variance</text>
<circle cx="350" cy="115" r="55" fill="#fff" stroke="#64748b" stroke-width="1"/>
<circle cx="350" cy="115" r="38" fill="#e6e9fb" stroke="#64748b" stroke-width="1"/>
<circle cx="350" cy="115" r="21" fill="#c9d0f5" stroke="#64748b" stroke-width="1"/>
<circle cx="350" cy="115" r="6" fill="#2a3bd1" stroke="#64748b" stroke-width="1"/>
<circle cx="367.5" cy="115" r="3.5" fill="#e8553a" stroke="#fff" stroke-width="1"/>
<circle cx="377.3" cy="92.6" r="3.5" fill="#e8553a" stroke="#fff" stroke-width="1"/>
<circle cx="372.5" cy="105" r="3.5" fill="#e8553a" stroke="#fff" stroke-width="1"/>
<circle cx="370.7" cy="105.8" r="3.5" fill="#e8553a" stroke="#fff" stroke-width="1"/>
<circle cx="371.5" cy="105.7" r="3.5" fill="#e8553a" stroke="#fff" stroke-width="1"/>
<circle cx="382.1" cy="96.3" r="3.5" fill="#e8553a" stroke="#fff" stroke-width="1"/>
<circle cx="373.4" cy="97.8" r="3.5" fill="#e8553a" stroke="#fff" stroke-width="1"/>
<circle cx="372.9" cy="92.7" r="3.5" fill="#e8553a" stroke="#fff" stroke-width="1"/>
<circle cx="367.9" cy="99.6" r="3.5" fill="#e8553a" stroke="#fff" stroke-width="1"/>
<circle cx="378.3" cy="109" r="3.5" fill="#e8553a" stroke="#fff" stroke-width="1"/>
<circle cx="362.7" cy="95.4" r="3.5" fill="#e8553a" stroke="#fff" stroke-width="1"/>
<circle cx="376.5" cy="87.1" r="3.5" fill="#e8553a" stroke="#fff" stroke-width="1"/>
<text x="350" y="200" font-size="14" fill="#1b2160" text-anchor="middle" font-weight="bold">biased</text>
<text x="350" y="220" font-size="13" fill="#64748b" text-anchor="middle">low variance</text>
<circle cx="489" cy="115" r="55" fill="#fff" stroke="#64748b" stroke-width="1"/>
<circle cx="489" cy="115" r="38" fill="#e6e9fb" stroke="#64748b" stroke-width="1"/>
<circle cx="489" cy="115" r="21" fill="#c9d0f5" stroke="#64748b" stroke-width="1"/>
<circle cx="489" cy="115" r="6" fill="#2a3bd1" stroke="#64748b" stroke-width="1"/>
<circle cx="500.8" cy="98.9" r="3.5" fill="#e8553a" stroke="#fff" stroke-width="1"/>
<circle cx="538.7" cy="116.2" r="3.5" fill="#e8553a" stroke="#fff" stroke-width="1"/>
<circle cx="503.8" cy="92.9" r="3.5" fill="#e8553a" stroke="#fff" stroke-width="1"/>
<circle cx="505.5" cy="134.5" r="3.5" fill="#e8553a" stroke="#fff" stroke-width="1"/>
<circle cx="501.6" cy="94.3" r="3.5" fill="#e8553a" stroke="#fff" stroke-width="1"/>
<circle cx="518.8" cy="98.3" r="3.5" fill="#e8553a" stroke="#fff" stroke-width="1"/>
<circle cx="506.7" cy="76.5" r="3.5" fill="#e8553a" stroke="#fff" stroke-width="1"/>
<circle cx="510.7" cy="91.2" r="3.5" fill="#e8553a" stroke="#fff" stroke-width="1"/>
<circle cx="536.7" cy="115.4" r="3.5" fill="#e8553a" stroke="#fff" stroke-width="1"/>
<circle cx="510.5" cy="115.7" r="3.5" fill="#e8553a" stroke="#fff" stroke-width="1"/>
<circle cx="503.5" cy="124.1" r="3.5" fill="#e8553a" stroke="#fff" stroke-width="1"/>
<circle cx="510.9" cy="113.8" r="3.5" fill="#e8553a" stroke="#fff" stroke-width="1"/>
<text x="489" y="200" font-size="14" fill="#1b2160" text-anchor="middle" font-weight="bold">biased</text>
<text x="489" y="220" font-size="13" fill="#64748b" text-anchor="middle">high variance</text>
<text x="280" y="250" font-size="13" fill="#64748b" text-anchor="middle">bullseye = true θ, dots = estimates from repeated samples</text>
</g>
</svg>
```

**Why MSE splits that way.** Write $T - \theta = (T - E T) + (E T - \theta)$, square, and take expectations. The cross term is $2(ET - \theta)E[T - ET] = 0$. ∎

**Worked example 1 (the n − 1).** Show that $S^2 = \dfrac{1}{n-1}\sum (X_i - \bar{X})^2$ is unbiased for $\sigma^2$.

Expand: $\sum (X_i - \bar{X})^2 = \sum X_i^2 - n\bar{X}^2$. Now $E[X_i^2] = \sigma^2 + \mu^2$ and $E[\bar{X}^2] = \operatorname{Var}(\bar{X}) + \mu^2 = \sigma^2/n + \mu^2$. So

$$E\Big[\sum (X_i - \bar{X})^2\Big] = n(\sigma^2 + \mu^2) - n(\sigma^2/n + \mu^2) = (n-1)\sigma^2.$$

Dividing by $n - 1$ gives an **unbiased** estimator; dividing by $n$ gives one with bias $-\sigma^2/n$. The loss of one "degree of freedom" happens because the deviations are measured from $\bar{X}$, which is itself fitted to the data. Note that $S$ is **not** unbiased for $\sigma$: $E[S] < \sigma$ by Jensen's inequality, since the square root is concave.

## The method of moments

The simplest recipe: set sample moments equal to population moments and solve. With one parameter use the mean; with two use the mean and the second moment (or variance).

**Worked example 2.** $X_i \sim \text{Uniform}(0, \theta)$. Since $E[X] = \theta/2$, set $\bar{x} = \hat\theta/2$: **$\hat\theta_{MM} = 2\bar{X}$**. It is unbiased with variance $4 \cdot \dfrac{\theta^2}{12n} = \dfrac{\theta^2}{3n}$.

**Worked example 3.** $X_i \sim \text{Gamma}(\alpha, \beta)$ with mean $\alpha\beta$ and variance $\alpha\beta^2$. Set $\bar{x} = \alpha\beta$ and $s^2 = \alpha\beta^2$. Dividing, **$\hat\beta = s^2/\bar{x}$** and **$\hat\alpha = \bar{x}^2/s^2$**.

Moment estimators are easy and usually consistent (sample moments converge to true ones), but they can be inefficient, and as the bus example shows they can produce impossible values.

## Maximum likelihood

The **likelihood** is the joint density or mass of the observed data, viewed as a function of $\theta$:

$$L(\theta) = \prod_{i=1}^n f(x_i; \theta).$$

The **maximum likelihood estimator** (MLE) is the $\theta$ that makes the observed data most probable. Because products are awkward and $\log$ is increasing, we usually maximise the **log-likelihood** $\ell(\theta) = \sum \log f(x_i; \theta)$ by solving $\ell'(\theta) = 0$, and check it is a maximum.

**Worked example 4.** 10 coin tosses give 7 heads. MLE of $p$?

$\ell(p) = 7\log p + 3\log(1-p)$. $\ell'(p) = 7/p - 3/(1-p) = 0$ gives **$\hat p = 0.7$**. In general $\hat p = \bar{X}$ for Bernoulli data.

**Worked example 5.** $X_i \sim N(\mu, \sigma^2)$, both unknown.

$\ell = -\tfrac{n}{2}\log(2\pi\sigma^2) - \tfrac{1}{2\sigma^2}\sum (x_i - \mu)^2$. Setting $\partial\ell/\partial\mu = 0$ gives $\hat\mu = \bar{x}$. Setting $\partial\ell/\partial\sigma^2 = -\tfrac{n}{2\sigma^2} + \tfrac{1}{2\sigma^4}\sum(x_i - \mu)^2 = 0$ gives **$\hat\sigma^2 = \tfrac1n\sum (x_i - \bar{x})^2$**, the biased version with divisor $n$. MLEs are not always unbiased.

**Worked example 6.** $X_i$ exponential with rate $\lambda$, $f = \lambda e^{-\lambda x}$. $\ell = n\log\lambda - \lambda\sum x_i$, so $\hat\lambda = 1/\bar{X}$. Since $\sum X_i \sim \text{Gamma}(n, \lambda)$, one can show $E[1/\bar{X}] = \tfrac{n}{n-1}\lambda$: biased upwards, though consistent.

### When calculus does not work

**Worked example 7 (the bus problem).** $X_i \sim \text{Uniform}(0, \theta)$. Then

$$L(\theta) = \begin{cases} \theta^{-n} & \theta \ge \max x_i \\ 0 & \theta < \max x_i \end{cases}$$

because any $\theta$ smaller than an observation makes that observation impossible. $\theta^{-n}$ decreases, so $L$ is largest at the smallest allowed value: **$\hat\theta_{MLE} = X_{(n)} = \max X_i$**. The derivative is never zero; you must look at the shape.

```figure Left: a smooth likelihood, maximised where its derivative is zero. Right: the uniform likelihood is zero until the largest observation and falls after it, so the MLE is the sample maximum, a corner, not a stationary point.
<svg viewBox="0 0 560 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Left: likelihood of p after 7 heads in 10 tosses, peaking at 0.7. Right: likelihood of theta for a uniform sample with largest value 8.3, zero below 8.3 and falling after it, so the peak is at the sample maximum">
<rect width="560" height="280" fill="#f7f8fe"/>
<g font-family="sans-serif" font-size="14" fill="#1b2160">
<line x1="50" y1="215" x2="50" y2="220" stroke="#64748b" stroke-width="1"/>
<text x="50" y="235" font-size="13" fill="#64748b" text-anchor="middle">0</text>
<line x1="155" y1="215" x2="155" y2="220" stroke="#64748b" stroke-width="1"/>
<text x="155" y="235" font-size="13" fill="#64748b" text-anchor="middle">0.5</text>
<line x1="260" y1="215" x2="260" y2="220" stroke="#64748b" stroke-width="1"/>
<text x="260" y="235" font-size="13" fill="#64748b" text-anchor="middle">1</text>
<line x1="50" y1="215" x2="260" y2="215" stroke="#1b2160" stroke-width="1.5"/>
<line x1="50" y1="40" x2="50" y2="215" stroke="#1b2160" stroke-width="1.5"/>
<text x="155" y="255" font-size="14" fill="#1b2160" text-anchor="middle">p</text>
<polyline points="50,215 51,215 52.1,215 53.1,215 54.2,215 55.2,215 56.3,215 57.4,215 58.4,215 59.5,215 60.5,215 61.5,215 62.6,215 63.6,215 64.7,215 65.8,215 66.8,215 67.8,215 68.9,215 70,215 71,215 72,215 73.1,215 74.2,215 75.2,215 76.2,215 77.3,215 78.3,215 79.4,215 80.5,214.9 81.5,214.9 82.5,214.9 83.6,214.9 84.7,214.9 85.7,214.8 86.8,214.8 87.8,214.8 88.8,214.7 89.9,214.7 91,214.6 92,214.5 93,214.5 94.1,214.4 95.2,214.3 96.2,214.2 97.2,214 98.3,213.9 99.3,213.8 100.4,213.6 101.4,213.4 102.5,213.2 103.6,213 104.6,212.7 105.7,212.4 106.7,212.2 107.8,211.8 108.8,211.5 109.8,211.1 110.9,210.7 111.9,210.2 113,209.7 114,209.2 115.1,208.7 116.2,208.1 117.2,207.4 118.2,206.8 119.3,206 120.4,205.3 121.4,204.4 122.4,203.6 123.5,202.6 124.5,201.7 125.6,200.6 126.6,199.5 127.7,198.4 128.8,197.2 129.8,195.9 130.9,194.6 131.9,193.2 132.9,191.7 134,190.2 135.1,188.6 136.1,187 137.1,185.3 138.2,183.5 139.2,181.7 140.3,179.8 141.3,177.8 142.4,175.8 143.4,173.6 144.5,171.5 145.6,169.3 146.6,167 147.7,164.6 148.7,162.2 149.8,159.7 150.8,157.2 151.8,154.6 152.9,152 153.9,149.4 155,146.6 156.1,143.9 157.1,141.1 158.2,138.3 159.2,135.4 160.2,132.5 161.3,129.6 162.4,126.7 163.4,123.8 164.4,120.8 165.5,117.9 166.6,114.9 167.6,112 168.6,109.1 169.7,106.2 170.8,103.3 171.8,100.5 172.8,97.7 173.9,94.9 174.9,92.2 176,89.6 177.1,87 178.1,84.5 179.2,82.1 180.2,79.7 181.2,77.5 182.3,75.3 183.3,73.3 184.4,71.4 185.5,69.6 186.5,67.9 187.6,66.3 188.6,64.9 189.7,63.6 190.7,62.5 191.8,61.6 192.8,60.8 193.9,60.2 194.9,59.7 195.9,59.4 197,59.4 198,59.4 199.1,59.7 200.2,60.2 201.2,60.9 202.2,61.7 203.3,62.8 204.3,64 205.4,65.5 206.4,67.2 207.5,69 208.6,71 209.6,73.3 210.7,75.7 211.7,78.3 212.8,81.1 213.8,84.1 214.8,87.2 215.9,90.5 217,94 218,97.6 219.1,101.3 220.1,105.2 221.1,109.1 222.2,113.2 223.2,117.4 224.3,121.7 225.3,126 226.4,130.4 227.4,134.8 228.5,139.3 229.5,143.7 230.6,148.2 231.7,152.6 232.7,157 233.8,161.3 234.8,165.6 235.8,169.7 236.9,173.8 238,177.7 239,181.5 240.1,185.2 241.1,188.6 242.2,191.9 243.2,195 244.2,197.9 245.3,200.6 246.4,203 247.4,205.2 248.4,207.2 249.5,208.9 250.5,210.4 251.6,211.6 252.7,212.7 253.7,213.5 254.8,214.1 255.8,214.5 256.9,214.8 257.9,214.9 258.9,215 260,215" fill="none" stroke="#2a3bd1" stroke-width="2.5"/>
<line x1="197" y1="215" x2="197" y2="59.4" stroke="#e8553a" stroke-width="2" stroke-dasharray="4 3"/>
<text x="197" y="51.4" font-size="14" fill="#e8553a" text-anchor="middle" font-weight="bold">p̂ = 0.7</text>
<text x="155" y="24" font-size="14" fill="#2a3bd1" text-anchor="middle">L(p) = p⁷(1 − p)³</text>
<line x1="330" y1="215" x2="330" y2="220" stroke="#64748b" stroke-width="1"/>
<text x="330" y="235" font-size="13" fill="#64748b" text-anchor="middle">0</text>
<line x1="382.5" y1="215" x2="382.5" y2="220" stroke="#64748b" stroke-width="1"/>
<text x="382.5" y="235" font-size="13" fill="#64748b" text-anchor="middle">5</text>
<line x1="435" y1="215" x2="435" y2="220" stroke="#64748b" stroke-width="1"/>
<text x="435" y="235" font-size="13" fill="#64748b" text-anchor="middle">10</text>
<line x1="487.5" y1="215" x2="487.5" y2="220" stroke="#64748b" stroke-width="1"/>
<text x="487.5" y="235" font-size="13" fill="#64748b" text-anchor="middle">15</text>
<line x1="540" y1="215" x2="540" y2="220" stroke="#64748b" stroke-width="1"/>
<text x="540" y="235" font-size="13" fill="#64748b" text-anchor="middle">20</text>
<line x1="330" y1="215" x2="540" y2="215" stroke="#1b2160" stroke-width="1.5"/>
<line x1="330" y1="40" x2="330" y2="215" stroke="#1b2160" stroke-width="1.5"/>
<text x="435" y="255" font-size="14" fill="#1b2160" text-anchor="middle">θ</text>
<line x1="330" y1="215" x2="417.1" y2="215" stroke="#2a3bd1" stroke-width="3"/>
<polyline points="417.1,40 418.2,50 419.2,59.3 420.2,68 421.3,76.2 422.3,83.8 423.3,90.9 424.4,97.5 425.4,103.7 426.4,109.5 427.5,115 428.5,120.1 429.5,125 430.6,129.5 431.6,133.7 432.6,137.8 433.7,141.5 434.7,145.1 435.7,148.4 436.8,151.6 437.8,154.6 438.8,157.4 439.9,160 440.9,162.5 441.9,164.9 443,167.2 444,169.3 445,171.3 446.1,173.2 447.1,175 448.1,176.7 449.2,178.4 450.2,179.9 451.2,181.4 452.2,182.8 453.3,184.1 454.3,185.4 455.3,186.6 456.4,187.7 457.4,188.8 458.4,189.8 459.5,190.8 460.5,191.8 461.5,192.7 462.6,193.5 463.6,194.3 464.6,195.1 465.7,195.9 466.7,196.6 467.7,197.3 468.8,197.9 469.8,198.5 470.8,199.1 471.9,199.7 472.9,200.2 473.9,200.8 475,201.3 476,201.7 477,202.2 478.1,202.6 479.1,203.1 480.1,203.5 481.2,203.9 482.2,204.2 483.2,204.6 484.3,204.9 485.3,205.3 486.3,205.6 487.4,205.9 488.4,206.2 489.4,206.5 490.4,206.7 491.5,207 492.5,207.2 493.5,207.5 494.6,207.7 495.6,207.9 496.6,208.2 497.7,208.4 498.7,208.6 499.7,208.8 500.8,208.9 501.8,209.1 502.8,209.3 503.9,209.5 504.9,209.6 505.9,209.8 507,209.9 508,210.1 509,210.2 510.1,210.4 511.1,210.5 512.1,210.6 513.2,210.7 514.2,210.9 515.2,211 516.3,211.1 517.3,211.2 518.3,211.3 519.4,211.4 520.4,211.5 521.4,211.6 522.5,211.7 523.5,211.8 524.5,211.8 525.5,211.9 526.6,212 527.6,212.1 528.6,212.2 529.7,212.2 530.7,212.3 531.7,212.4 532.8,212.4 533.8,212.5 534.8,212.6 535.9,212.6 536.9,212.7 537.9,212.7 539,212.8 540,212.8" fill="none" stroke="#2a3bd1" stroke-width="2.5"/>
<line x1="417.1" y1="215" x2="417.1" y2="40" stroke="#2a3bd1" stroke-width="1.5" stroke-dasharray="3 3"/>
<circle cx="417.1" cy="40" r="4" fill="#e8553a" stroke="#e8553a" stroke-width="1"/>
<text x="440.2" y="110" font-size="14" fill="#e8553a" text-anchor="start" font-weight="bold">θ̂ = max xᵢ = 8.3</text>
<text x="435" y="24" font-size="14" fill="#2a3bd1" text-anchor="middle">L(θ) = θ⁻⁵ for θ ≥ 8.3</text>
<text x="372" y="194" font-size="13" fill="#64748b" text-anchor="middle">L = 0</text>
</g>
</svg>
```

The maximum always falls short of $\theta$: $P(X_{(n)} \le t) = (t/\theta)^n$, so $E[X_{(n)}] = \tfrac{n}{n+1}\theta$. Correcting the bias gives $T = \tfrac{n+1}{n}X_{(n)}$, with

$$\operatorname{Var}(T) = \frac{\theta^2}{n(n+2)}, \quad\text{against}\quad \operatorname{Var}(2\bar X) = \frac{\theta^2}{3n}.$$

For $n = 5$ and $\theta = 10$: 2.86 against 6.67.

```figure 100,000 simulated samples of size 5 from Uniform(0, 10). Both estimators are centred on 10, but the scaled maximum is far tighter than twice the mean, and it can never fall below the largest observation.
<svg viewBox="0 0 560 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Histograms of two unbiased estimators of theta equal to 10 from samples of size 5: twice the sample mean is spread widely, while the scaled maximum is tightly concentrated near 10">
<rect width="560" height="280" fill="#f7f8fe"/>
<g font-family="sans-serif" font-size="14" fill="#1b2160">
<line x1="75" y1="220" x2="530" y2="220" stroke="#dfe3f3" stroke-width="1"/>
<text x="69" y="225" font-size="13" fill="#64748b" text-anchor="end">0.0</text>
<line x1="75" y1="137.4" x2="530" y2="137.4" stroke="#dfe3f3" stroke-width="1"/>
<text x="69" y="142.4" font-size="13" fill="#64748b" text-anchor="end">0.2</text>
<line x1="75" y1="54.8" x2="530" y2="54.8" stroke="#dfe3f3" stroke-width="1"/>
<text x="69" y="59.8" font-size="13" fill="#64748b" text-anchor="end">0.4</text>
<line x1="75" y1="220" x2="75" y2="225" stroke="#64748b" stroke-width="1"/>
<text x="75" y="240" font-size="13" fill="#64748b" text-anchor="middle">2</text>
<line x1="188.8" y1="220" x2="188.8" y2="225" stroke="#64748b" stroke-width="1"/>
<text x="188.8" y="240" font-size="13" fill="#64748b" text-anchor="middle">6</text>
<line x1="302.5" y1="220" x2="302.5" y2="225" stroke="#64748b" stroke-width="1"/>
<text x="302.5" y="240" font-size="13" fill="#64748b" text-anchor="middle">10</text>
<line x1="416.2" y1="220" x2="416.2" y2="225" stroke="#64748b" stroke-width="1"/>
<text x="416.2" y="240" font-size="13" fill="#64748b" text-anchor="middle">14</text>
<line x1="530" y1="220" x2="530" y2="225" stroke="#64748b" stroke-width="1"/>
<text x="530" y="240" font-size="13" fill="#64748b" text-anchor="middle">18</text>
<line x1="75" y1="220" x2="530" y2="220" stroke="#1b2160" stroke-width="1.5"/>
<line x1="75" y1="30" x2="75" y2="220" stroke="#1b2160" stroke-width="1.5"/>
<text x="302.5" y="260" font-size="14" fill="#1b2160" text-anchor="middle">value of the estimate</text>
<text x="31" y="125" font-size="14" fill="#1b2160" text-anchor="middle" transform="rotate(-90 31 125)">density</text>
<polyline points="75,219.6 86.4,219.6 86.4,219.2 97.8,219.2 97.8,218.7 109.1,218.7 109.1,217.6 120.5,217.6 120.5,216.1 131.9,216.1 131.9,214.5 143.2,214.5 143.2,212.3 154.6,212.3 154.6,209.8 166,209.8 166,206.7 177.4,206.7 177.4,201.4 188.8,201.4 188.8,196.1 200.1,196.1 200.1,191.7 211.5,191.7 211.5,186.1 222.9,186.1 222.9,181.5 234.3,181.5 234.3,174.4 245.6,174.4 245.6,170 257,170 257,165.4 268.4,165.4 268.4,161.8 279.8,161.8 279.8,159.9 291.1,159.9 291.1,159.7 302.5,159.7 302.5,159 313.9,159 313.9,161.3 325.2,161.3 325.2,162.2 336.6,162.2 336.6,166.2 348,166.2 348,170.1 359.4,170.1 359.4,175.1 370.8,175.1 370.8,180.5 382.1,180.5 382.1,185.9 393.5,185.9 393.5,191.5 404.9,191.5 404.9,197 416.2,197 416.2,201.9 427.6,201.9 427.6,205.9 439,205.9 439,209.1 450.4,209.1 450.4,212.9 461.8,212.9 461.8,215.1 473.1,215.1 473.1,216.4 484.5,216.4 484.5,217.4 495.9,217.4 495.9,218.7 507.3,218.7 507.3,219.3 518.6,219.3 518.6,219.5 530,219.5" fill="none" stroke="#2a3bd1" stroke-width="2.5"/>
<polyline points="75,219.8 86.4,219.8 86.4,219.6 97.8,219.6 97.8,219.4 109.1,219.4 109.1,218.9 120.5,218.9 120.5,218.2 131.9,218.2 131.9,217.3 143.2,217.3 143.2,216.3 154.6,216.3 154.6,214.8 166,214.8 166,213 177.4,213 177.4,210.6 188.8,210.6 188.8,206.9 200.1,206.9 200.1,204.8 211.5,204.8 211.5,199.4 222.9,199.4 222.9,194.9 234.3,194.9 234.3,189.7 245.6,189.7 245.6,182.3 257,182.3 257,174.3 268.4,174.3 268.4,166.3 279.8,166.3 279.8,154.1 291.1,154.1 291.1,143.8 302.5,143.8 302.5,131.1 313.9,131.1 313.9,114 325.2,114 325.2,99.4 336.6,99.4 336.6,78.7 348,78.7 348,60 359.4,60 359.4,220 370.8,220 370.8,220 382.1,220 382.1,220 393.5,220 393.5,220 404.9,220 404.9,220 416.2,220 416.2,220 427.6,220 427.6,220 439,220 439,220 450.4,220 450.4,220 461.8,220 461.8,220 473.1,220 473.1,220 484.5,220 484.5,220 495.9,220 495.9,220 507.3,220 507.3,220 518.6,220 518.6,220 530,220" fill="none" stroke="#e8553a" stroke-width="2.5"/>
<line x1="302.5" y1="30" x2="302.5" y2="220" stroke="#1b2160" stroke-width="1.5" stroke-dasharray="5 4"/>
<text x="137.6" y="170.4" font-size="15" fill="#2a3bd1" text-anchor="middle" font-weight="bold">2x̄</text>
<text x="137.6" y="188.4" font-size="13" fill="#2a3bd1" text-anchor="middle">variance 6.67</text>
<text x="396.3" y="71.3" font-size="15" fill="#e8553a" text-anchor="start" font-weight="bold">(6/5)·max</text>
<text x="396.3" y="89.3" font-size="13" fill="#e8553a" text-anchor="start">variance 2.86</text>
</g>
</svg>
```

### Properties of the MLE

- **Invariance**: if $\hat\theta$ is the MLE of $\theta$, then $g(\hat\theta)$ is the MLE of $g(\theta)$. The MLE of $\sigma$ is $\sqrt{\hat\sigma^2}$; for Poisson data the MLE of $P(X = 0) = e^{-\lambda}$ is $e^{-\bar{X}}$.
- **Consistency and asymptotic normality** (under regularity conditions): $\hat\theta$ is approximately $N\big(\theta, 1/(nI(\theta))\big)$ for large $n$, so it attains the Cramér–Rao bound in the limit.
- It depends on the data only through a sufficient statistic (next section).

## Sufficiency

A statistic $T$ is **sufficient** for $\theta$ if, once you know $T$, the rest of the data tells you nothing more about $\theta$: the conditional distribution of the sample given $T$ does not depend on $\theta$.

> **Factorisation theorem.** T is sufficient for θ exactly when the likelihood factors as L(θ) = g(T(x), θ) · h(x), with h free of θ.

| Model | Sufficient statistic |
|---|---|
| Bernoulli($p$), Poisson($\lambda$), exponential | $\sum X_i$ |
| Normal($\mu$, $\sigma^2$ known) | $\sum X_i$ |
| Normal($\mu$, $\sigma^2$), both unknown | $\big(\sum X_i, \sum X_i^2\big)$ |
| Uniform($0, \theta$) | $X_{(n)}$ |
| Uniform($\theta, \theta + 1$) | $\big(X_{(1)}, X_{(n)}\big)$ |

**Worked example 8.** Poisson: $L(\lambda) = \prod \dfrac{e^{-\lambda}\lambda^{x_i}}{x_i!} = \underbrace{e^{-n\lambda}\lambda^{\sum x_i}}_{g(\sum x_i,\ \lambda)} \cdot \underbrace{\prod \tfrac{1}{x_i!}}_{h(x)}$. So **$\sum X_i$ is sufficient**. For the uniform, $L(\theta) = \theta^{-n}\,\mathbf{1}[\max x_i \le \theta]$, a function of $\max x_i$ and $\theta$ alone (times $h = 1$ on non-negative data), so **$X_{(n)}$ is sufficient**.

**Rao–Blackwell theorem.** If $U$ is unbiased for $\theta$ and $T$ is sufficient, then $\tilde U = E[U \mid T]$ is also unbiased and $\operatorname{Var}(\tilde U) \le \operatorname{Var}(U)$. (It is free of $\theta$ because $T$ is sufficient, unbiased by the tower rule, and the variance drops by $E[\operatorname{Var}(U \mid T)] \ge 0$.) If in addition $T$ is **complete**, the improved estimator is the unique unbiased estimator with smallest variance (the **Lehmann–Scheffé** theorem), the UMVUE.

**Worked example 9 (ISI style).** $X_1, \dots, X_n$ are Poisson($\lambda$). Find a better unbiased estimator of $e^{-\lambda} = P(X = 0)$ than the indicator $U = \mathbf{1}[X_1 = 0]$.

$U$ is unbiased since $E[U] = P(X_1 = 0) = e^{-\lambda}$. Condition on the sufficient $T = \sum X_i$. Given $T = t$, the $t$ events are spread over the $n$ observations equally at random, so $X_1 \sim \text{Bin}(t, 1/n)$ and

$$E[U \mid T = t] = P(X_1 = 0 \mid T = t) = \Big(1 - \frac1n\Big)^t.$$

**$\tilde U = (1 - 1/n)^{T}$** is unbiased with smaller variance (and, since $T$ is complete for the Poisson family, it is the UMVUE). Compare the MLE $e^{-\bar X}$, which is biased but nearly the same for large $n$.

## The Cramér–Rao lower bound

How small can the variance of an unbiased estimator be? The **Fisher information** in one observation is

$$I(\theta) = E\Big[\Big(\frac{\partial}{\partial\theta}\log f(X; \theta)\Big)^2\Big] = -E\Big[\frac{\partial^2}{\partial\theta^2}\log f(X; \theta)\Big],$$

and a sample of $n$ independent observations carries $nI(\theta)$.

> **Cramér–Rao.** Under regularity conditions, any unbiased estimator T of ψ(θ) satisfies Var(T) ≥ ψ′(θ)² / (n I(θ)). For ψ(θ) = θ the bound is 1/(n I(θ)).

**Proof.** Let $U = \frac{\partial}{\partial\theta}\log L(\theta)$, the **score**. Since $\int L = 1$, differentiating under the integral sign gives $E[U] = \int \frac{\partial L}{\partial\theta} = 0$, and for independent observations $\operatorname{Var}(U) = nI(\theta)$. Differentiating $\psi(\theta) = E[T] = \int T L$ gives $\psi'(\theta) = \int T \frac{\partial L}{\partial \theta} = E[TU] = \operatorname{Cov}(T, U)$, using $E[U] = 0$. By the Cauchy–Schwarz inequality, $\operatorname{Cov}(T, U)^2 \le \operatorname{Var}(T)\operatorname{Var}(U)$, which rearranges to the bound. ∎

The regularity conditions are what allow differentiating under the integral; the key one is that the **support of $f$ does not depend on $\theta$**. An unbiased estimator whose variance equals the bound is called **efficient**.

**Worked example 10.** Poisson($\lambda$): $\log f = -\lambda + x\log\lambda - \log x!$, $\frac{\partial^2}{\partial\lambda^2}\log f = -x/\lambda^2$, so $I(\lambda) = E[X]/\lambda^2 = 1/\lambda$. Bound: $\lambda/n$. And $\operatorname{Var}(\bar{X}) = \lambda/n$. **$\bar X$ is efficient.** The same calculation shows $\bar X$ is efficient for a normal mean ($I = 1/\sigma^2$, bound $\sigma^2/n$) and for Bernoulli $p$ ($I = \tfrac{1}{p(1-p)}$, bound $p(1-p)/n$).

**Worked example 11 (a trap).** For Uniform($0, \theta$), the estimator $\tfrac{n+1}{n}X_{(n)}$ has variance $\theta^2/(n(n+2))$, which shrinks like $1/n^2$, faster than any "$1/n$" bound. There is no contradiction: the support $[0, \theta]$ depends on $\theta$, so Cramér–Rao does not apply.

## Shortcuts and traps

- **MSE = variance + bias².** Unbiased is not automatically better.
- **Divisor n − 1 makes $S^2$ unbiased for $\sigma^2$, but $S$ is still biased for $\sigma$.**
- **Look at the support before differentiating.** If the range of $X$ depends on $\theta$, the MLE is usually an order statistic, and Cramér–Rao does not apply.
- **MLEs are invariant; unbiasedness is not.** If $T$ is unbiased for $\theta$, $T^2$ is generally biased for $\theta^2$ (its bias is $\operatorname{Var}(T)$).
- **Factorisation**: write the likelihood, collect everything involving $\theta$, and see which function of the data it uses.
- **Rao–Blackwell recipe**: start from any crude unbiased estimator (often an indicator based on $X_1$), condition on the sufficient statistic.
- **Fisher information adds over independent observations**: $n$ observations carry $nI(\theta)$.
- **Consistency check**: bias → 0 and variance → 0 is enough.

## Test yourself

<details><summary>1. X1, ..., Xn are uniform on (0, theta). Is the maximum consistent for theta?</summary>

Yes. $P(|X_{(n)} - \theta| > \varepsilon) = P(X_{(n)} < \theta - \varepsilon) = (1 - \varepsilon/\theta)^n \to 0$.
</details>

<details><summary>2. Find the MLE of theta when X1, ..., Xn have density theta times x to the power theta minus 1 on (0, 1).</summary>

$\ell = n\log\theta + (\theta - 1)\sum \log x_i$. $\ell' = n/\theta + \sum\log x_i = 0$, so $\hat\theta = -n/\sum \log X_i$. (Each $\log x_i < 0$, so this is positive.)
</details>

<details><summary>3. T1 and T2 are independent unbiased estimators of theta with variances 1 and 4. Which combination a T1 + (1 - a) T2 has the smallest variance?</summary>

Variance $a^2 + 4(1-a)^2$; derivative $2a - 8(1 - a) = 0$ gives $a = 4/5$. Weights are proportional to the inverse variances; the minimum variance is $0.64 + 0.16 = 0.8$.
</details>

<details><summary>4. For a normal sample with known mean mu, find a sufficient statistic for sigma squared and its MLE.</summary>

$L \propto \sigma^{-n}\exp\big(-\sum(x_i - \mu)^2/2\sigma^2\big)$, so $\sum (X_i - \mu)^2$ is sufficient, and the MLE is $\tfrac1n\sum (X_i - \mu)^2$, which is unbiased here because $\mu$ is known.
</details>

<details><summary>5. Compute the Cramér–Rao bound for unbiased estimators of p from n Bernoulli trials, and say whether the sample proportion attains it.</summary>

$\log f = x\log p + (1-x)\log(1-p)$; $-E[\partial^2/\partial p^2] = \tfrac{E X}{p^2} + \tfrac{1 - EX}{(1-p)^2} = \tfrac1p + \tfrac1{1-p} = \tfrac{1}{p(1-p)}$. Bound $p(1-p)/n$, which equals $\operatorname{Var}(\bar X)$: the sample proportion is efficient.
</details>

<details><summary>6. Is the sample mean sufficient for theta when the observations are uniform on (theta, theta + 1)?</summary>

No. The likelihood is $\mathbf{1}[\theta \le X_{(1)}]\,\mathbf{1}[X_{(n)} \le \theta + 1]$, which depends on the data through $(X_{(1)}, X_{(n)})$. Two samples with the same mean can have different minima and maxima, and so carry different information about $\theta$.
</details>

<details><summary>7. A single observation X is Poisson with mean lambda. Show that the only unbiased estimator of e to the minus 2 lambda is (-1) to the power X, and comment.</summary>

We need $\sum_x T(x)e^{-\lambda}\lambda^x/x! = e^{-2\lambda}$, i.e. $\sum T(x)\lambda^x/x! = e^{-\lambda} = \sum (-1)^x\lambda^x/x!$ for all $\lambda$. Matching power-series coefficients forces $T(x) = (-1)^x$. It estimates a number in $(0, 1)$ by $\pm 1$: unbiased but absurd. Unbiasedness alone is not a guarantee of a sensible estimator.
</details>
