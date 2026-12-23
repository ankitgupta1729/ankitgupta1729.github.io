# Probability and statistics
icon: dices
color: #08807c
group: Maths and statistics
blurb: From Bayes to bootstrap: the reasoning behind every test, interval and estimate.
why: This round tests clear thinking more than memory. Say what is random, state your assumptions, then calculate.

=== counting-conditional | Counting, independence and conditional probability | 1
> Conditional probability means shrinking the world to what you already know, then measuring again.
@ You lose your keys somewhere in the house. Then you remember you had them in the kitchen. You don't get new keys: you just search a smaller house.
$$P(A\mid B)=\frac{P(A\cap B)}{P(B)}$$

## The rules that solve most puzzles

| Rule | Formula | Use it when you hear |
|---|---|---|
| Complement | $P(\text{at least one})=1-P(\text{none})$ | "at least one" |
| Multiply | $P(A\cap B)=P(A)\,P(B\mid A)$ | "and", steps in a row |
| Add | $P(A\cup B)=P(A)+P(B)-P(A\cap B)$ | "or" |
| Total probability | $P(A)=\sum_i P(A\mid B_i)P(B_i)$ | "it depends which case" |

$A$ and $B$ are **independent** if knowing one tells you nothing about the other: $P(A\cap B)=P(A)P(B)$.

## Counting

- Order matters (a PIN, a race podium): permutations, $\frac{n!}{(n-k)!}$.
- Order doesn't matter (a committee, a hand of cards): combinations, $\binom nk=\frac{n!}{k!(n-k)!}$.

**Worked example.** In any 15 minutes you have a 20% chance of seeing a shooting star. What is the chance of at least one in an hour? The chance of none in four quarters is $0.8^4=0.4096$. So the answer is $1-0.4096\approx0.59$. It is not $4\times20\%=80\%$.
!! **Mutually exclusive** and **independent** are nearly opposites. If two events can't happen together, then knowing one happened tells you the other did not.
!! $P(A\mid B)$ and $P(B\mid A)$ are different. Most footballers have two legs; most people with two legs aren't footballers.
%% Hear "**at least one**"? Work out **none** and subtract from 1.
Q: A family has two children, and at least one is a girl. What is the probability that both are girls?
A: The equally likely families are GG, GB, BG and BB. "At least one girl" removes BB, leaving three. One of those is GG, so the answer is **1/3**. If instead you are told "the older one is a girl", the answer is 1/2, because only GG and GB remain.
Q: How many people do you need for a better-than-even chance that two share a birthday?
A: 23. Work out "no match": $\frac{365}{365}\cdot\frac{364}{365}\cdots\frac{343}{365}\approx0.493$, so the chance of a match is about 0.507. It feels low because 23 people make 253 pairs.
? You roll two fair dice. What is the probability that the sum is 7, given that the first die shows 3?
+ 1/6
- 1/36
- 7/36
- 1/12
= Given the first is 3, the second must be 4: one outcome in six.
? P(A) = 0.5, P(B) = 0.4 and P(A and B) = 0.2. A and B are
- mutually exclusive
+ independent
- neither independent nor exclusive
- impossible values
= 0.5 × 0.4 = 0.2, exactly the joint probability, so they are independent.

=== bayes | Bayes' theorem | 1
> Bayes' theorem updates a belief when evidence arrives: posterior is proportional to prior times likelihood.
@ A smoke alarm goes off. Is there a fire? If your alarm also shrieks at toast, and fires are rare, it is probably toast. The base rate matters as much as the alarm.
$$P(H\mid E)=\frac{P(E\mid H)\,P(H)}{P(E)}$$

- $P(H)$: the **prior**, your belief before the evidence.
- $P(E\mid H)$: the **likelihood**, how well the evidence fits.
- $P(H\mid E)$: the **posterior**, your updated belief.

## The method that never fails: count people

A disease affects 1% of people. A test catches 99% of cases and wrongly flags 5% of healthy people. You test positive. What is the chance you have it?

::flow 10,000 people > 100 sick: 99 test positive > 9,900 healthy: 495 test positive > 594 positives: 99 really sick || Swap percentages for head counts and the answer is easy to see.

$99/594 \approx 16.7\%$. The test is good, but healthy people are so common that their false alarms outnumber the true ones.

::sim bayes
!! Forgetting the prior is called **base-rate neglect**. It is the most common mistake in this question.
!! A second *independent* positive test multiplies the odds again: here from 16.7% to about 80%.
%% **Posterior ∝ Prior × Likelihood**. Stuck? Imagine 10,000 people and count.
Q: A jar has 1,000 coins: 999 are fair and one has two heads. You pick one at random and toss it 10 times, getting 10 heads. What is the chance that the next toss is a head?
A: A fair coin gives ten heads with probability $1/1024$. Weigh the two stories: fair $=0.999/1024\approx0.000976$; two-headed $=0.001$. The chance it is the two-headed coin is $0.001/(0.001+0.000976)\approx0.506$. Then $P(\text{head})=0.506\cdot1+0.494\cdot0.5\approx\mathbf{0.753}$.
Q: How does Bayes' theorem connect to machine learning?
A: Naive Bayes uses it directly to classify. MAP estimation adds a prior to maximum likelihood: a Gaussian prior on weights gives L2 regularisation, and a Laplace prior gives L1. Bayesian optimisation uses it to choose which hyperparameters to try next.
? A fraud model flags 2% of all transactions. 0.1% of transactions are fraud, and the model catches 90% of them. What fraction of flagged transactions is fraud?
- 90%
- 45%
+ 4.5%
- 0.1%
= P(fraud | flag) = 0.9 × 0.001 / 0.02 = 0.045.
? If the prior probability of a hypothesis is exactly 0, strong evidence will make the posterior
+ still 0
- close to 1
- equal to the likelihood
- 0.5
= Zero times anything is zero. That is why smoothing (a small non-zero prior) is used in Naive Bayes.

=== expectation-variance | Random variables, expectation and variance | 1
> The expectation is the long-run average. The variance is the average squared distance from it. The standard deviation puts that spread back into the original units.
@ Two bus routes both take 30 minutes on average. One always takes 29 to 31. The other takes anywhere from 10 to 60. Same mean, very different mornings: that is variance.
$$E[X]=\sum_x x\,P(x)\qquad \mathrm{Var}(X)=E[(X-\mu)^2]=E[X^2]-(E[X])^2$$

## Rules worth memorising

| Rule | Always true? |
|---|---|
| $E[aX+b]=aE[X]+b$ | yes |
| $E[X+Y]=E[X]+E[Y]$ | yes, even if they are dependent |
| $\mathrm{Var}(aX+b)=a^2\,\mathrm{Var}(X)$ | yes |
| $\mathrm{Var}(X+Y)=\mathrm{Var}(X)+\mathrm{Var}(Y)$ | only if uncorrelated |
| $E[XY]=E[X]E[Y]$ | only if uncorrelated |

**Worked example: indicators.** Ten people throw hats in a pile and each picks one at random. How many get their own hat, on average? Each person has a 1/10 chance. Add up ten expectations: $10\times\tfrac1{10}=1$. It is 1 for any number of people. Breaking a hard count into yes/no pieces is the most useful trick in this topic.

## Sample variance and n − 1

$$s^2=\frac{1}{n-1}\sum_i(x_i-\bar x)^2$$

The sample mean sits as close as possible to your sample, so distances from it come out slightly too small. Dividing by $n-1$ corrects for that (**Bessel's correction**).

## Shape

**Skewness** says which side has the long tail. In a right-skewed variable such as income, mean > median. **Kurtosis** says how heavy the tails are.
!! Constants shift the mean but not the spread: Var(X + 5) = Var(X).
!! For independent variables, variances add even when you subtract: Var(X − Y) = Var(X) + Var(Y).
%% **Expectations always add. Variances add only for strangers** (uncorrelated variables).
Q: How many times, on average, must you roll a die to see a six?
A: Six. The number of tries until the first success with probability $p$ is geometric, with mean $1/p$. By reasoning: $E=1+\tfrac56E$, so $E=6$.
Q: How many rolls on average to see all six faces?
A: The coupon collector problem: $6\left(1+\tfrac12+\tfrac13+\tfrac14+\tfrac15+\tfrac16\right)=14.7$ rolls. Each new face is harder to find than the last.
Q: When is the median better than the mean?
A: When the data has outliers or a long tail, such as salaries, house prices or response times. One billionaire moves the mean of a room but hardly touches the median.
? X has variance 4. What is the variance of 3X − 7?
- 5
- 12
- 29
+ 36
= The constant drops out and the multiplier is squared: 9 × 4 = 36.
? For a right-skewed variable such as income, usually
+ mean > median
- mean < median
- mean = median
- the median does not exist
= The long right tail pulls the mean up. The median stays with the crowd.

=== distributions | The distributions you must know | 1
> A distribution is a story about how data is made. Recognise the story and the formula follows.
@ Distributions are like cutlery. Counting successes? Use the binomial fork. Counting arrivals? The Poisson spoon. Waiting for something? The exponential knife.
| Name | The story | Mean | Variance |
|---|---|---|---|
| Bernoulli($p$) | one yes/no trial | $p$ | $p(1-p)$ |
| Binomial($n,p$) | successes in $n$ trials | $np$ | $np(1-p)$ |
| Geometric($p$) | tries until first success | $1/p$ | $(1-p)/p^2$ |
| Poisson($\lambda$) | events in a fixed time | $\lambda$ | $\lambda$ |
| Uniform($a,b$) | anything equally likely | $(a+b)/2$ | $(b-a)^2/12$ |
| Exponential($\lambda$) | wait until the next event | $1/\lambda$ | $1/\lambda^2$ |
| Normal($\mu,\sigma^2$) | sum of many small effects | $\mu$ | $\sigma^2$ |

Also know by name: **Beta** (a belief about a probability), **Student's t** (a normal with heavier tails, for small samples), **chi-squared** (a sum of squared normals), **log-normal** (a product of many effects, such as income) and **power law** (a few giants, many tiny ones, such as city sizes).

## The normal distribution

::plot x=-4..4 y=0..0.42 xl="standard deviations from the mean" | exp(-x*x/2)/sqrt(2*PI) "normal" | 0.3183/(1+x*x) "Student t, 1 degree of freedom" || The t distribution has heavier tails: extreme values are less surprising.

The **68–95–99.7 rule**: about 68% of values lie within 1 standard deviation, 95% within 2 and 99.7% within 3. Standardise with $z=\frac{x-\mu}{\sigma}$.

**Worked example.** A site gets on average 3 sign-ups an hour. The chance of none in the next hour is $e^{-3}\approx0.05$. The wait between sign-ups is exponential with a mean of 20 minutes.
!! For a Poisson variable the mean equals the variance. If your counts have far more variance than mean, they are **over-dispersed**: use a negative binomial.
!! The exponential is **memoryless**: having waited ten minutes tells you nothing about how much longer you'll wait.
%% **Binomial counts wins. Poisson counts arrivals. Exponential times the gap. Normal adds small things up.**
::play metrics
Q: What is the binomial probability formula, and what does each part mean?
A: $P(X=k)=\binom nk p^k(1-p)^{n-k}$. The first term counts the ways to arrange $k$ successes among $n$ trials, $p^k$ is the chance of those successes, and $(1-p)^{n-k}$ is the chance that all the others fail.
Q: When can you approximate a binomial with something simpler?
A: With large $n$ and small $p$, use Poisson with $\lambda=np$. When $np$ and $n(1-p)$ are both at least about 10, use a normal with mean $np$ and variance $np(1-p)$.
Q: Give an example of data that is not normal.
A: Income (log-normal, long right tail), the time between calls (exponential), the number of friends in a network (heavy-tailed), and star ratings (bounded, often piled up at 1 and 5).
? Support tickets arrive at a steady average of 4 an hour. Which distribution models the number in the next hour?
- Binomial
+ Poisson
- Exponential
- Uniform
= A count of independent arrivals in a fixed time is Poisson. The gap between them would be exponential.
? Heights are normal with mean 170 cm and standard deviation 8 cm. About what share of people is taller than 186 cm?
- 16%
- 5%
+ 2.5%
- 0.15%
= 186 is two standard deviations up. About 95% lie within two, so 5% lie outside, half of them above.

=== clt | The central limit theorem and the law of large numbers | 1
> Averages of many independent samples form a bell curve, whatever shape the original data had. More data makes that bell narrower.
@ One person's lunch bill could be anything. The average bill of 100 people is boringly predictable. Take many groups of 100 and those averages pile up in a bell.
## Two theorems, two promises

- **Law of large numbers**: as $n$ grows, the sample mean settles on the true mean. *Where* it goes.
- **Central limit theorem**: for large $n$, the sample mean is approximately normal around the true mean. *How* it scatters on the way.

$$\bar X \approx N\!\left(\mu,\ \frac{\sigma^2}{n}\right)$$

::sim clt

## Standard error

The scatter of the mean is the **standard error**: $SE=\sigma/\sqrt n$. Because of the square root, you need **four times** the data to halve the error.

**Worked example.** Order values have standard deviation 200 rupees. With $n=100$, $SE=20$. With $n=400$, $SE=10$.

## Why everyone asks about it

It is the reason confidence intervals, z-tests and A/B tests work on data that is not normal at all, such as clicks (0 or 1) or spending.

## When it struggles

- Heavy tails: with huge outliers, $n=30$ is nowhere near enough.
- Infinite variance (such as the Cauchy distribution): the theorem does not apply.
- Dependent samples: 1,000 readings from one person are not 1,000 independent people.
!! The theorem is about the **distribution of the mean**, not of the raw data. Collecting more data does not make incomes normal.
!! "n = 30 is enough" is a rule of thumb, not a law. Skewed data can need hundreds or thousands.
%% **LLN: the average gets it right. CLT: its mistakes form a bell.**
Q: Explain the central limit theorem to someone with no statistics.
A: "Take a random group of customers and work out their average spend. Do that many times with new groups. Even if individual spending is wildly uneven, those averages form a neat bell shape around the true average. That lets me say how far off one group's average is likely to be."
Q: What is the difference between standard deviation and standard error?
A: Standard deviation describes how spread out individual values are, and does not shrink as you collect more. Standard error describes how uncertain your *estimate of the mean* is, and shrinks as $1/\sqrt n$.
? To cut the standard error of a mean to one third, you need how many times as much data?
- 3
- 6
+ 9
- 27
= SE falls with the square root of n, so you need 3² = 9 times as much.
? You collect one million salaries. The histogram of the raw salaries will be
- normal, by the central limit theorem
+ still right-skewed
- uniform
- narrower than with 1,000 salaries
= The theorem is about averages of samples. The raw data keeps its own shape however much you collect.

=== estimation | Estimators, maximum likelihood and MAP | 2
> Maximum likelihood picks the parameters that make the data you saw least surprising. MAP does the same, but starts from a prior belief.
@ You find muddy paw prints on the sofa. Which pet did it? You pick the one whose paws best match the prints. That is maximum likelihood. If you also remember that the cat never goes out, you are using a prior: MAP.
## Maximum likelihood estimation

1. Write the probability of the data as a function of the parameter, $L(\theta)=\prod_i p(x_i\mid\theta)$.
2. Take the log, so the product becomes a sum.
3. Set the derivative to zero and solve.

**Worked example.** A coin gives $k$ heads in $n$ tosses. $\log L=k\log p+(n-k)\log(1-p)$. The derivative is $\frac kp-\frac{n-k}{1-p}=0$, so $\hat p=k/n$. The common-sense answer, now proven.

## MLE is behind the usual losses

| If you assume | Maximising likelihood means minimising |
|---|---|
| Gaussian noise | mean squared error |
| Laplace noise | mean absolute error |
| Bernoulli outcome | binary cross-entropy |
| Categorical outcome | categorical cross-entropy |

## MAP: add a prior

$$\hat\theta_{MAP}=\arg\max_\theta\ \log p(x\mid\theta)+\log p(\theta)$$

A Gaussian prior on the weights gives an L2 penalty (ridge); a Laplace prior gives L1 (lasso). As data grows, the prior matters less and MAP approaches MLE.

## Judging an estimator

- **Unbiased**: right on average.
- **Consistent**: gets closer to the truth as $n$ grows.
- **Efficient**: has the smallest variance among its rivals.

And the key identity: $\mathrm{MSE}=\mathrm{Bias}^2+\mathrm{Variance}$. A slightly biased estimator with much less variance can be the better one. That is the whole case for regularisation.
!! Likelihood is not probability. $L(\theta)$ is a function of the parameter with the data fixed, and need not add up to 1.
!! MLE can overfit small samples. Three heads in three tosses gives $\hat p=1$: "tails is impossible".
%% **MLE asks the data. MAP asks the data and your experience.**
Q: Why do we maximise the log-likelihood rather than the likelihood?
A: The log turns a product of thousands of tiny numbers into a sum, which avoids numerical underflow and is easier to differentiate. The log always increases, so the best parameter is the same.
Q: Why does least squares equal maximum likelihood under Gaussian noise?
A: The Gaussian log-density of a residual is $-\frac{(y-\hat y)^2}{2\sigma^2}$ plus a constant. Summing over rows and maximising is the same as minimising the sum of squared residuals.
Q: What is the MLE of the variance of a normal, and is it unbiased?
A: It is $\frac1n\sum(x_i-\bar x)^2$, and it is biased low by a factor of $\frac{n-1}{n}$. Dividing by $n-1$ instead removes the bias.
? A coin lands heads 7 times in 10. What is the maximum likelihood estimate of P(heads)?
- 0.5
+ 0.7
- 0.667
- 0.75
= The MLE for a proportion is k/n. (0.667 is what you'd get with a uniform prior's posterior mean, 8/12.)
? Adding an L2 penalty to linear regression is the same as assuming
- a uniform prior on the weights
- a Laplace prior on the weights
+ a Gaussian prior on the weights
- no prior
= The log of a Gaussian prior is a negative squared term, which is exactly the ridge penalty.

=== confidence-intervals | Confidence intervals | 1
> A 95% confidence interval comes from a recipe that catches the true value 95% of the time. It is a range of values that fit your data.
@ Throwing a hoop at a peg. The peg (the truth) never moves. Your hoops land in slightly different places, and 95 of every 100 go over the peg. One hoop either did or didn't.
For a mean:

$$\bar x \pm z^*\frac{s}{\sqrt n}\qquad (z^*=1.96 \text{ for } 95\%)$$

For small samples use the $t$ value in place of 1.96: about 2.09 for $n=20$.

For a proportion:

$$\hat p\pm1.96\sqrt{\frac{\hat p(1-\hat p)}{n}}$$

::sim ci

**Worked example.** 120 of 1,000 visitors clicked. $\hat p=0.12$, $SE=\sqrt{0.12\cdot0.88/1000}=0.0103$. The interval is $0.12\pm0.020$: from 10.0% to 14.0%.

## What changes the width?

- More data: narrower, by $1/\sqrt n$.
- More confidence (99% instead of 95%): wider.
- Noisier data: wider.

A **point estimate** is one number. An interval adds how sure you are. Always report both.
!! It is wrong to say "there is a 95% probability that the true mean is in *this* interval". The true mean is fixed; the *method* succeeds 95% of the time. (A Bayesian **credible interval** does allow that sentence.)
!! Two overlapping 95% intervals can still differ significantly. Test the difference itself.
%% The **truth stands still; the interval moves**.
Q: How would you explain a 95% confidence interval correctly?
A: "If we repeated this study many times and built an interval each time, about 95% of those intervals would contain the true value. For this study, values between 10% and 14% are compatible with what we saw."
Q: Your interval is too wide to be useful. What are your options?
A: Collect more data (four times as much halves the width), reduce noise (better measurement, stratifying, or adjusting for pre-experiment data), accept a lower confidence level, or choose a less variable metric.
? You move from 95% to 99% confidence with the same data. The interval
+ gets wider
- gets narrower
- stays the same
- moves to the right
= To be right more often with the same evidence, you must allow a larger range.
? A 95% interval for the change in conversion is (−0.2%, +1.4%). At the 5% level,
- the change is significant
+ the change is not significant, because 0 is inside
- there is certainly no effect, so the change is useless
- the test was run incorrectly
= Zero is among the plausible values, so you can't rule out no effect. That isn't proof of no effect.

=== hypothesis-testing | Hypothesis tests, p-values and errors | 1
> Assume nothing is going on. Ask how surprising your data would be in that dull world. If it's very surprising, doubt the dull world.
@ A court presumes innocence. The prosecution must show evidence that would be very unlikely if the person were innocent. "Not guilty" doesn't mean "proved innocent".
## The steps

::flow State H₀ and H₁: H₀ is "no effect" > Pick α: usually 0.05 > Collect data: compute a test statistic > Find the p-value: how rare is this under H₀? > Decide: reject H₀ if p < α

## What a p-value is

The probability of data **at least this extreme, if H₀ were true**.

**Worked example.** You toss a coin 10 times and get 9 heads. If it's fair, the chance of 9 or 10 heads is $11/1024\approx0.011$. Counting both tails (also 0 or 1 heads) gives $0.021$. That is below 0.05, so you doubt the coin.

## Two ways to be wrong

| | H₀ is true | H₀ is false |
|---|---|---|
| **Reject H₀** | Type I error (false alarm), rate α | correct, rate = **power** |
| **Don't reject** | correct | Type II error (miss), rate β |

**Power** $=1-\beta$: the chance of spotting a real effect. It rises with a bigger effect, more data, less noise, or a looser α. Aim for 80% or more.

## Statistical is not practical

With ten million users, a 0.01% lift can be "significant" and worthless. Always give the **effect size** and its interval.

## Many tests, many false alarms

Run 20 tests with no real effects at α = 0.05, and the chance of at least one false alarm is $1-0.95^{20}=64\%$. Remedies: **Bonferroni** (use $\alpha/m$: simple and strict) or **Benjamini–Hochberg** (controls the share of false discoveries).
!! The p-value is **not** the probability that H₀ is true, nor the probability the result was luck.
!! "Not significant" does not mean "no effect". The test may simply have been too small.
%% Type **I** = **I**nnocent convicted (false alarm). Type **II** = guilty walks free (miss).
Q: Explain a p-value to a product manager.
A: "Suppose the new page made no difference at all. A p-value of 0.03 means we'd still see a gap this big, or bigger, about 3 times in 100 just by luck. That is rare enough that we doubt 'no difference'. It doesn't tell us how big or valuable the change is, so look at the estimated lift and its range too."
Q: Which is worse, a Type I or a Type II error?
A: It depends on the cost. Launching a harmful drug (Type I) may be worse than missing a mildly useful one. In cancer screening, missing a case (Type II) may be worse than a needless follow-up. Set α and power to match those costs before you see the data.
Q: How do you raise the power of a test?
A: More samples, a larger true effect (test a bolder change), less variance (cleaner metric, matched pairs, CUPED), a one-sided test if that is honestly justified, or a higher α.
? A p-value of 0.04 means
- there is a 4% chance that the null hypothesis is true, given this data
- there is a 96% chance that the effect is real
+ if there were no effect, data this extreme would appear about 4% of the time
- the effect is 4% in size
= A p-value is about the data, assuming the null. It says nothing directly about the hypothesis.
? You run 100 independent tests where no effect exists, at α = 0.05. About how many will look significant?
- 0
+ 5
- 50
- 95
= Each true null has a 5% chance of a false alarm, so expect about 5.

=== choosing-a-test | Which statistical test should I use? | 2
> Ask three things: is the outcome a number or a category, how many groups are there, and are the samples paired?
@ A toolbox. You don't choose a spanner because you like it. You look at the bolt.
| You want to compare | Test | Needs |
|---|---|---|
| One mean with a known value | one-sample t | roughly normal, or large $n$ |
| Two independent group means | Welch's two-sample t | independent rows |
| The same people before and after | paired t | pairs |
| Three or more means | ANOVA (F test) | similar variances |
| Two proportions | two-proportion z | enough successes and failures |
| Two categorical variables | chi-squared | expected counts ≥ 5 |
| Tiny table of counts | Fisher's exact | nothing much |
| Two groups, ranks or heavy skew | Mann–Whitney U | independent rows |
| Paired, not normal | Wilcoxon signed-rank | pairs |
| Two whole distributions | Kolmogorov–Smirnov | continuous data |
| Is it normal? | Shapiro–Wilk, Q–Q plot | look at the plot too |

**Worked example.** Version A: 100 conversions in 1,000. Version B: 130 in 1,000. Pooled rate $=0.115$. $SE=\sqrt{0.115\cdot0.885\cdot\tfrac{2}{1000}}=0.01427$. So $z=0.03/0.01427=2.10$ and $p\approx0.035$: significant at 5%.

```python
from scipy import stats
import numpy as np
table = np.array([[100, 900], [130, 870]])
chi2, p, dof, _ = stats.chi2_contingency(table, correction=False)
print(round(chi2 ** 0.5, 2), round(p, 3))   # 2.1 0.035  (chi² = z² for a 2×2 table)
```

## ANOVA in one line

It compares the variation **between** groups with the variation **within** groups. A large ratio (F) means the groups differ. It says *some* group differs, not which; follow up with Tukey's test.
!! Prefer **Welch's** t-test by default. It doesn't assume equal variances and costs almost nothing when they are equal.
!! Users who appear in both groups, or many rows per user, break independence. Aggregate to one row per user first.
%% **Number → t or ANOVA. Category → chi-squared. Same people → paired.**
Q: What is the difference between a z-test and a t-test?
A: Both compare means. A z-test assumes the population variance is known, or $n$ is large. A t-test estimates the variance from the sample and uses the heavier-tailed t distribution to pay for that uncertainty. Beyond roughly 30 to 50 degrees of freedom they almost agree.
Q: Why not run several t-tests in place of ANOVA?
A: Each extra test adds another chance of a false alarm. With 4 groups there are 6 pairs, and the overall false-alarm rate climbs to about 26%. ANOVA asks one question at the chosen α, and corrected pairwise tests then find which groups differ.
? A site randomly shows visitors one of two coupons, or none, and records spend. Which method tests for a difference in average spend?
+ One-way ANOVA
- K-means clustering
- Chi-squared test
- Paired t-test
= Three independent groups with a numeric outcome call for one-way ANOVA.
? You measure the same 25 patients before and after treatment. Which test fits?
- Two-sample t-test
+ Paired t-test
- ANOVA
- Chi-squared test
= The measurements come in pairs. Working with each person's difference removes person-to-person variation.

=== correlation | Correlation, covariance and Simpson's paradox | 1
> Covariance says whether two things move together. Correlation puts that on a scale from −1 to 1. Neither tells you why.
@ Ice cream sales and sunburn rise together. Ice cream doesn't burn you. Hot weather causes both: it is the hidden third thing, the **confounder**.
$$\mathrm{Cov}(X,Y)=E[(X-\mu_X)(Y-\mu_Y)]\qquad \rho=\frac{\mathrm{Cov}(X,Y)}{\sigma_X\sigma_Y}$$

Covariance depends on units (rupees × years). Correlation has none.

::fig correlations || Pearson's r measures straight-line fit. A perfect curve can still score 0.

## Pearson, Spearman, Kendall

- **Pearson**: straight-line relationships; sensitive to outliers.
- **Spearman**: Pearson on the ranks; catches any steadily rising or falling curve.
- **Kendall's tau**: based on how many pairs agree in order; good for small samples and ties.

## Simpson's paradox

A trend can reverse when groups are mixed together.

| | Treatment A | Treatment B |
|---|---|---|
| Small stones | **93%** (81/87) | 87% (234/270) |
| Large stones | **73%** (192/263) | 69% (55/80) |
| Everyone | 78% (273/350) | **83%** (289/350) |

A is better for small stones *and* for large stones, yet looks worse overall. Doctors gave A to the hard cases. These are the classic kidney-stone study figures. The fix is to compare like with like.
!! Zero correlation does not mean independent. With $X$ symmetric around 0 and $Y=X^2$, correlation is 0 but $Y$ is fully determined by $X$.
!! Restricting the range hides correlation. Among professional basketball players, height barely predicts success, because everyone is tall.
%% Correlation is a **clue**, not a **cause**. Always ask: *what third thing could drive both?*
Q: Two variables are correlated. What are the possible explanations?
A: X causes Y; Y causes X (reverse causation); a third factor causes both (confounding); the way the data was selected created it (collider or selection bias); or it's chance, especially if many pairs were checked.
Q: How would you detect Simpson's paradox in practice?
A: Break the metric down by the obvious segments (device, country, new or returning users) and check the direction holds. Look for a segment whose share differs a lot between the groups. If it reverses, report a like-for-like comparison weighted to the same mix.
? X is uniform on −1 to 1 and Y = X². Their Pearson correlation is
- 1
- 0.5
+ 0
- −1
= The rise on the right cancels the fall on the left. The relationship is perfect, but not linear.
? If you convert height from metres to centimetres, its correlation with weight
+ stays the same
- grows 100 times
- shrinks 100 times
- changes sign
= Correlation has no units. Covariance, on the other hand, would grow 100 times.

=== sampling-bias | Sampling methods and bias | 1
> A sample is useful only if the way you chose it isn't linked to what you are measuring. A big biased sample is just a confident mistake.
@ You taste soup with one spoon. That works if you stir first. If the salt is at the bottom, a bucket from the top won't help.
## Ways to sample

| Method | How | Good when |
|---|---|---|
| Simple random | everyone has an equal chance | you have a full list |
| Stratified | split into groups, sample from each | small groups matter |
| Cluster | pick whole groups at random | travel or access is costly |
| Systematic | every $k$-th item | the list has no hidden rhythm |
| Convenience | whoever is nearby | almost never: high bias |

## Biases to name on sight

- **Selection bias**: how you picked the sample is linked to the outcome. A phone poll at noon misses people at work.
- **Survivorship bias**: you see only the winners. In the Second World War, returning bombers had holes in the wings. Abraham Wald advised armouring the places with *no* holes, because planes hit there never came back.
- **Non-response bias**: people who answer differ from those who don't.
- **Under-coverage**: some groups are missing from the list.
- **Attrition**: unhappy users leave before the final survey.
- **Confirmation bias**: you look harder for evidence you like.

::fig survivorship || Holes in the planes that came back mark where a plane can survive being hit.

**Worked example.** "Users who enabled notifications have 3× the retention." Keen users are the ones who turn notifications on. The feature may do nothing. Test it with a random experiment.
!! More data does not cure bias. In 1936 a magazine poll with over two million replies called the US election wrongly, while a far smaller, better-chosen sample got it right.
!! In ML, training on only the loans you approved teaches a model nothing about the people you turned down (**reject inference**).
%% Ask: **who is missing from this table, and why?**
Q: What is selection bias, and how do you reduce it?
A: It is error caused by a sample that doesn't represent the population, because selection depended on something related to the outcome. Reduce it with random sampling or random assignment, stratifying, tracking who dropped out, and reweighting the sample to known population totals.
Q: Your training set is 90% daytime photos, but the product runs at night too. What do you do?
A: Treat it as a coverage problem. Measure performance by segment, collect or buy night images, use brightness augmentation as a stopgap, consider reweighting, and don't promise night performance until a night test set confirms it.
? You study what makes start-ups succeed by interviewing founders of 50 successful ones. The main flaw is
- the sample is too small
+ survivorship bias
- non-response bias
- Simpson's paradox
= Failed start-ups may have done exactly the same things. Without them, you can't tell what matters.
? A company surveys 10% of customers in each of its 5 regions. This is
- cluster sampling
+ stratified sampling
- systematic sampling
- convenience sampling
= Every group is included and sampled from. In cluster sampling you'd pick a few regions and survey only those.

=== bootstrap-monte-carlo | Bootstrap and Monte Carlo simulation | 2
> The bootstrap measures uncertainty by resampling your own data with replacement. Monte Carlo answers hard probability questions by simulating them many times.
@ You have one bag of 100 marbles and can't get another. So you draw a marble, note it, put it back, and repeat 100 times to make a "new" bag. Do that thousands of times and you see how much the answer wobbles.
## Bootstrap in four lines

1. Draw $n$ rows from your $n$ rows, **with replacement**.
2. Compute the statistic (median, AUC, anything).
3. Repeat 1,000 to 10,000 times.
4. Take the 2.5th and 97.5th percentiles as a 95% interval.

```python
import numpy as np
rng = np.random.default_rng(0)
x = rng.exponential(100, size=200)
meds = [np.median(rng.choice(x, size=len(x), replace=True)) for _ in range(5000)]
lo, hi = np.percentile(meds, [2.5, 97.5])
print(f"median {np.median(x):.0f}, 95% interval {lo:.0f} to {hi:.0f}")
```

It needs no formula, so it works for medians, ratios and model metrics. Each resample contains about **63%** of the distinct rows, because $1-(1-\frac1n)^n\to1-\frac1e\approx0.632$. The other 37% are the **out-of-bag** rows that random forests use for free validation.

## Monte Carlo

Can't solve it on paper? Simulate it. The estimate's error shrinks as $1/\sqrt N$.

```python
import numpy as np
rng = np.random.default_rng(1)
p = rng.random((1_000_000, 2))
print(4 * np.mean((p ** 2).sum(axis=1) < 1))   # close to 3.14
```

Uses: pricing options, project risk ("what is the chance we finish by June?"), estimating power for an odd experiment design, and MCMC sampling in Bayesian statistics.

## Permutation test

To test whether two groups differ, shuffle the group labels many times and see how often the shuffled gap beats the real one. That share is a p-value, with no normality needed.
!! The bootstrap can't fix a bad sample. If the data is biased, you get a precise interval around the wrong number.
!! It does poorly for extremes such as the maximum, and with very small samples. For time series, resample blocks, not single points.
%% **Bootstrap: resample the data you have. Monte Carlo: simulate the world you imagine.**
Q: How would you put a confidence interval on the AUC of a model?
A: Bootstrap the test set: resample rows with replacement, recompute AUC each time, and take percentiles. To compare two models, resample the same rows for both and take the interval of the **difference**. The model is not retrained; this measures uncertainty from the test sample only.
Q: Where have you used a Monte Carlo simulation?
A: A good structure: the question ("chance of running out of stock"), the uncertain inputs and their distributions, how many runs, and the decision it drove. For example: simulate daily demand and delivery delays 100,000 times, then choose the smallest stock level with under 2% risk of running out.
? About what share of distinct rows appears in one bootstrap sample of a large dataset?
- 50%
+ 63%
- 90%
- 100%
= The chance a given row is never drawn tends to 1/e ≈ 37%, so about 63% appear at least once.
? A Monte Carlo estimate uses 10,000 runs. To cut its error by a factor of 10, you need about
- 20,000 runs
- 100,000 runs
+ 1,000,000 runs
- 10,000,000 runs
= Error falls as 1/√N, so ten times the precision needs a hundred times the runs.

=== classic-puzzles | Classic probability puzzles | 3
> Interview puzzles reward a method: name the states, draw a small tree, use symmetry or recursion, then sanity-check the answer.
@ A puzzle is a locked box with a familiar kind of lock. There are only about five kinds: complement, conditioning, symmetry, recursion and indicators.
## Monty Hall

Three doors, one car. You choose a door. The host, who knows, opens another door with a goat. Should you switch? **Yes**: you win with probability 2/3. Your first pick is right 1/3 of the time. In the other 2/3, the host has just shown you where the car isn't.

::sim monty

## A fair 1–7 from a six-sided die

Roll twice: 36 equal outcomes. Use 35 of them (5 for each number) and roll again if you get the 36th. This is **rejection sampling**.

## A fair result from a biased coin

Toss twice. HT means A, TH means B, otherwise toss again. Both have probability $p(1-p)$, so they are equal whatever $p$ is.

## Two heads in a row

How many tosses on average until HH? Let $E$ be the answer from scratch and $E_1$ after one head. $E=1+\tfrac12E_1+\tfrac12E$ and $E_1=1+\tfrac12\cdot0+\tfrac12E$. Solving gives $E=\mathbf6$. For HT it is only 4, because failing after a head still leaves you with a head.

## A broken stick

Break a stick at two random points. The chance the pieces make a triangle is **1/4**: no piece may be longer than half.

## The ants

Three ants sit on the corners of a triangle and each picks a direction at random. They avoid each other only if all go the same way: $2\times\left(\tfrac12\right)^3=\mathbf{1/4}$.

## Estimating how many

"How many tickets were issued?" You see serial numbers up to 60 in a sample of 4. The best simple estimate is $m+\frac mk-1=60+15-1=74$. This is the *German tank problem*.
!! State your assumptions aloud ("the host always opens a goat door"). Change the assumption and the answer changes.
!! Check with a tiny case or a quick simulation. Interviewers like candidates who test their own answer.
%% Five keys: **C**omplement, **C**ondition, **S**ymmetry, **R**ecursion, **I**ndicators.
Q: You toss a fair coin until you see a head. A friend pays you 2ⁿ rupees, where n is the number of tosses. What is a fair price to play?
A: The expected value is $\sum 2^n\cdot\frac{1}{2^n}=1+1+1+\dots=\infty$. Yet nobody would pay a fortune: this is the **St Petersburg paradox**. People value money by usefulness, which grows slower than the amount, and no friend can pay unlimited sums. If the friend has only about a million rupees ($2^{20}$), the fair price is roughly 21 rupees.
Q: 100 people board a plane in order. The first sits in a random seat. Everyone else takes their own seat if free, or a random one. What is the chance that the last person gets their own seat?
A: **1/2**. When the last person boards, the only seat left is either their own or the first person's. By symmetry, each displaced passenger was equally likely to take either of those two.
Q: You have two eggs and a 100-floor building. What is the fewest drops that always finds the breaking floor?
A: **14**. Drop the first egg from floor 14, then 27, 39 and so on, with gaps shrinking by 1. Each extra drop of egg one leaves one fewer for egg two. You need $k(k+1)/2\ge100$, so $k=14$.
? In Monty Hall, if you always stay with your first door, how often do you win?
- 1/2
+ 1/3
- 2/3
- 1/4
= The host's action never changes whether your first pick was right, and that was 1/3.
? You need a fair coin but only have one that lands heads 70% of the time. You toss twice and call "A" on HT, "B" on TH, and repeat otherwise. How likely is A when a decision is made?
- 70%
- 49%
- 30%
+ 50%
= HT and TH both have probability 0.7 × 0.3 = 0.21, so they are equally likely.

=== markov-chains | Markov chains and stochastic processes | 3
> In a Markov chain the next state depends only on where you are now, not on how you got there.
@ A board game. Where you land next depends on your square and the dice, never on the route you took to that square.
A **transition matrix** $P$ holds the chance of moving from each state (row) to each other state (column). Every row adds to 1.

::fig markov || A two-state weather chain. The arrows out of each state add to 1.

**Worked example.** Sunny stays sunny with 0.8 and turns rainy with 0.2. Rainy turns sunny with 0.4 and stays with 0.6. In the long run, the flow in must equal the flow out: $0.2\,\pi_S=0.4\,\pi_R$, and $\pi_S+\pi_R=1$. So $\pi_S=2/3$ and $\pi_R=1/3$. This is the **stationary distribution**.

After $k$ steps, the probabilities are given by $P^k$.

```python
import numpy as np
P = np.array([[.8, .2], [.4, .6]])
print(np.linalg.matrix_power(P, 50)[0].round(3))   # [0.667 0.333]
```

## Where it appears

- **PageRank**: a random surfer's stationary distribution.
- **Hidden Markov models**: speech and part-of-speech tagging.
- **Reinforcement learning**: Markov decision processes add actions and rewards.
- **MCMC**: build a chain whose stationary distribution is the one you want to sample from.
- **Customer journeys**: free → paid → churned.
!! A stationary distribution is unique only if you can reach every state from every other (**irreducible**). To converge to it, the chain must also not cycle in lockstep (**aperiodic**).
%% Markov = **no memory**. *Only today matters for tomorrow.*
Q: What is the Markov property, and when is it unreasonable?
A: The future depends on the past only through the present state. It fails when history matters: a customer who has complained three times is not like a new one. You can often repair it by putting the needed history into the state, for example "complaints so far".
Q: A random walk starts at 0 and moves +1 or −1 with equal chance. What are its expected position and typical distance after n steps?
A: The expected position is 0, by symmetry. The variance is $n$, so the typical distance is about $\sqrt n$. After 100 steps you are usually within about 10 of the start.
? Each row of a transition matrix must add up to
- 0
+ 1
- the number of states
- any positive number
= From any state, the chain must go somewhere, so the probabilities of all destinations add to 1.
? A machine is "up" and fails with probability 0.1 each day, or "down" and is repaired with probability 0.5 each day. In the long run, what fraction of days is it up?
- 0.9
- 0.5
+ 0.833
- 0.1
= Balance: 0.1·up = 0.5·down, and up + down = 1, so up = 5/6 ≈ 0.833.
