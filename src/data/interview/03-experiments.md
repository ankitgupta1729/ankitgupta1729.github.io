# Experiments and product sense
icon: flask-conical
color: #2b7d37
group: Maths and statistics
blurb: A/B tests, causal reasoning, metrics and the open-ended product questions that decide data science loops.
why: Data science loops test whether you can choose a metric, design a fair test and make a decision from messy evidence.

=== ab-testing | Designing an A/B test | 1
> An A/B test splits users at random, changes one thing for half of them, and compares. Random splitting is what turns "they differ" into "this caused it".
@ Two identical plants on the same window sill. You feed only one. If it grows taller, the food did it, because everything else was the same.
::flow Hypothesis: what changes, for whom, why > Metrics: one primary, a few guardrails > Unit: user, session or city? > Sample size: from the smallest effect that matters > Run: full weeks, no peeking > Decide: effect, interval, guardrails || Decide everything up to "Run" before you see any data.

## Pick metrics before you start

- **Primary metric**: one number that decides, such as conversion per user.
- **Guardrails**: things that must not get worse, such as crashes, page speed, refunds and unsubscribes.
- **Secondary**: they help explain the result, but don't decide it.

## The randomisation unit

Split by **user** for anything a person would notice changing. Splitting by page view is more sensitive, but one user may see both versions. Analyse at the same level you randomised.

## Check the split first

You planned 50/50 and got 50,000 against 48,500. Is that luck? A chi-squared test gives $p<0.00001$. This is a **sample ratio mismatch**: something is broken (a redirect, a bot filter, a slow page). Don't trust the result until you find it.

## Reading the result

| Primary metric | Guardrails | Do this |
|---|---|---|
| Up, significant | fine | launch |
| Up, significant | one is worse | weigh the trade-off; often fix and re-test |
| Flat, narrow interval | fine | little effect: choose the simpler version |
| Flat, wide interval | fine | under-powered: run longer or test a bolder change |
!! Run whole weeks. Monday shoppers aren't weekend shoppers.
!! Never change the primary metric after seeing the data. You will always find something that went up.
%% **H-M-U-S-R-D**: Hypothesis, Metric, Unit, Size, Run, Decide.
Q: Walk me through how you would test a new checkout button.
A: Hypothesis: a clearer label raises completed purchases among users who reach checkout. Primary metric: purchases per user reaching checkout. Guardrails: refund rate, page errors, average order value. Randomise by user, 50/50, only among those who reach checkout. Size the test for the smallest lift worth having, say 1 point, at 80% power. Run at least two full weeks. Check the split, then report the lift with its interval, and look at key segments as a sanity check, not a treasure hunt.
Q: The test shows +2% conversion with p = 0.04, but average order value fell 3%. Do you ship?
A: Look at revenue per user, which combines both. If conversion is +2% and order value −3%, revenue per user is about $1.02\times0.97=0.989$, a 1% fall. Check its interval, ask whether cheaper products are being pushed, and consider long-term value. I would not launch on conversion alone.
? Why must assignment be random?
- It makes the two groups exactly the same size every time
+ It balances both known and unknown differences between the groups
- It guarantees significance
- It removes the need for a control group
= Randomising makes the groups alike on average in everything, even the things you never measured.
? You planned a 50/50 split but see 50,000 vs 48,500 users. What should you do first?
- Launch the winner
- Reweight the smaller group so that it counts the same, then read the result
+ Investigate the assignment and logging, because this gap is very unlikely by chance
- Extend the test by a week
= A sample ratio mismatch signals a bug that may also bias the outcome.

=== sample-size | Sample size and power | 2
> The smaller the effect you want to catch, the more people you need, and it grows with the square: half the effect needs four times the users.
@ Spotting an elephant takes one glance. Spotting an ant takes patience and a magnifying glass. Sample size is how long you look.
Four numbers are tied together. Fix three and the fourth follows.

1. **α**: false alarm rate, usually 0.05.
2. **Power**: usually 0.8.
3. **MDE**, the minimum detectable effect: the smallest change you would act on.
4. **n** per group.

For two groups at α = 0.05 and 80% power:

$$n \approx \frac{16\,\sigma^2}{\delta^2}\ \text{per group}$$

For a rate $p$, use $\sigma^2=p(1-p)$. The 16 comes from $2(1.96+0.84)^2=15.7$.

**Worked example.** Baseline conversion is 10%, and you want to catch a rise to 11%. $\sigma^2=0.09$ and $\delta=0.01$. $n\approx16\times0.09/0.0001=14{,}400$ per group. With 4,000 visitors a day, that is about a week. For a half-point rise you'd need 57,600 per group.

::sim power

## Making a test cheaper

- Test bolder changes.
- Choose a less noisy metric: "bought or not" is easier than "revenue".
- Include only users who could be affected.
- **CUPED**: subtract the part of the outcome explained by each user's past behaviour. The variance falls by a factor of $1-\rho^2$. With $\rho=0.7$, it roughly halves.
!! MDE is a **business** choice, not the effect you expect. Ask "below what lift would we not bother?"
!! "Observed power", worked out from your result after the test, adds nothing beyond the p-value. Give the confidence interval instead.
%% **16 σ² over δ²**. *Half the effect, four times the people.*
Q: The product manager wants a result in two days, but your calculation says two weeks. What do you do?
A: Show the trade-off: in two days we could detect only a lift of about 2.6 times the target (since $\sqrt7\approx2.6$). Options: accept that larger MDE, use a more sensitive early metric, apply CUPED, send more traffic to the test, or treat it as a cautious rollout with guardrails and no claim of a measured lift.
Q: What is power, in plain words?
A: The chance that the test notices an effect that is really there. At 80% power, a true effect of the size you planned for is missed one time in five.
? If you halve the minimum effect you want to detect, the sample size needed becomes about
- half
- twice
+ four times
- the same
= n is proportional to 1/δ², so halving δ multiplies n by four.
? Which change raises the power of a test?
- Lowering α from 0.05 to 0.01
+ Reducing the variance of the metric
- Choosing a smaller minimum effect
- Using fewer users
= Less noise makes the same effect easier to see. A stricter α lowers power.

=== ab-pitfalls | What goes wrong in A/B tests | 2
> Most bad experiments fail in familiar ways: peeking, novelty, spillover between users, and slicing the data until something shines.
@ Taking a cake out every five minutes to check it. Sooner or later it looks done, but only because you kept looking.
## Peeking

Checking every day and stopping as soon as $p<0.05$ inflates false alarms. With no real effect, ten looks push the 5% error rate to about 19%.

::sim peeking

Fixes: wait for the planned sample, or use a **sequential** method designed for repeated looks.

## Novelty and learning effects

People click a new button because it's new (**novelty**), or do worse at first because they liked the old one (**primacy**). Plot the effect by days since first seen. If it fades, run longer or look only at new users.

## Interference

Your test assumes one person's treatment doesn't affect another's (**SUTVA**). That breaks in social networks, marketplaces and shared budgets. If drivers in group A take more rides, there are fewer left for group B.

Fixes: randomise by **cluster** (a city, a friend group), or use a **switchback**: turn the feature on and off by time slot.

## Many metrics, many segments

Twenty metrics give a 64% chance of at least one false alarm. Name one primary metric; treat the rest as clues, or correct for multiple tests.

## A/A tests

Give both groups the same thing. About 5% of A/A tests should come out "significant". If far more do, your pipeline or your variance estimate is wrong.

## Bandits

A multi-armed bandit moves traffic to the winner while it learns. Good for short-lived choices such as headlines. Less good when you need a clean measure of the effect.
!! A metric such as clicks per page view, tested per user, needs the **delta method** or a bootstrap, because rows from one user are not independent.
!! Never compare "users who used the feature" with those who didn't, even within a test. Compare everyone **as assigned**.
%% **P-N-I-M**: Peeking, Novelty, Interference, Multiple tests.
::play bandits
Q: How would you test a change to pricing in a ride-hailing app?
A: Riders and drivers share one market, so splitting users spills over: discounted riders take cars from the control group. Use a switchback (alternate the policy by city and time slot, chosen at random) or randomise whole cities. Analyse by slot, allow a short wash-out at the switches, and cluster the standard errors.
Q: When would you not run an A/B test?
A: When traffic is too low to detect a meaningful effect, when it would be unethical or illegal, when the change can't be undone or must reach everyone at once (a rebrand), or when the outcome takes years. Then use causal methods on observational data, or a staged rollout.
? You run an A/A test 1,000 times at α = 0.05. About how many should be "significant"?
- 0
+ 50
- 500
- 950
= With no real difference, 5% false alarms is precisely what α promises.
? Which design best handles spillover in a two-sided marketplace?
- Randomising by page view, not by user
- Making the test longer
+ Switchback or city-level randomisation
- Using a one-sided test
= Both keep interacting buyers and sellers in the same condition at the same time.

=== causal-inference | Cause and effect without an experiment | 3
> When you can't randomise, you imitate it: find a comparison group that shows what would have happened anyway.
@ You can't live your life twice, once with coffee and once without. Causal inference searches for your closest twin who made the other choice.
The effect we want is $E[Y(1)-Y(0)]$: the outcome with the treatment minus the outcome without. For each person we see only one of the two. That is the **fundamental problem of causal inference**.

## Three shapes to recognise

::fig dag || Control for a confounder. Never control for a collider. Don't control for a mediator if you want the total effect.

- **Confounder** (Z causes both X and Y): control for it.
- **Mediator** (X → Z → Y): part of the effect itself.
- **Collider** (X → Z ← Y): controlling for it *creates* a false link. Among film stars, looks and talent may seem opposed, because either one can make you a star.

## The toolkit

| Method | Idea | Leans on |
|---|---|---|
| Regression adjustment | control for confounders | you measured them all |
| Propensity score matching | compare people equally likely to be treated | the same, plus overlap |
| Difference-in-differences | compare *changes* in two groups | parallel trends without treatment |
| Regression discontinuity | compare people just above and below a cut-off | nobody can fine-tune their score |
| Instrumental variable | use a random nudge that affects Y only through X | the nudge has no other path |
| Synthetic control | build a "twin" from a mix of other places | a good fit before the change |

**Worked example: difference-in-differences.** City A gets an advert; city B doesn't. Sales in A go from 100 to 130, and in B from 80 to 95. A rose by 30, but 15 would have happened anyway. The estimated effect is $30-15=15$.
!! Propensity matching can't fix confounders you never measured. It isn't a substitute for randomising.
!! Always ask what *else* changed at the same time. A festival week can look like a brilliant campaign.
%% Fork: **block it**. Chain: **leave it**. Collider: **don't touch it**.
Q: Customers who contact support churn more. Should we discourage contacting support?
A: No. Having a problem causes both the contact and the churn: it is a confounder. Compare customers with similar problems who did and did not get help, or use a natural experiment, such as days when queues were longer for reasons unrelated to the customers. Good support may well *reduce* churn.
Q: How do you check the parallel trends assumption?
A: Plot both groups for many periods before the change. They should move together. Run placebo tests at fake dates, where the effect should be about zero, and try different control groups. You can't prove it, since it is about what would have happened, but these make it believable.
? Sales in the treated shop rose from 50 to 70. In the control shop they rose from 40 to 48. The difference-in-differences estimate is
- 20
- 22
+ 12
- 8
= (70 − 50) − (48 − 40) = 20 − 8 = 12.
? Z is caused by both X and Y. If you control for Z when studying X's effect on Y, you
- remove confounding
+ may create a false association
- increase power with no downside
- measure the direct effect
= Z is a collider. Conditioning on it links its causes even when they are unrelated.

=== metrics | Choosing metrics and answering product questions | 1
> A good metric moves when users are truly better off, moves fast enough to act on, and is hard to cheat.
@ A car dashboard. Speed tells you how you're doing. The fuel light and engine temperature stop you from ruining the car to go faster.
## The kinds of metric

- **North star**: captures the value users get, such as nights booked or messages sent.
- **Input metrics**: levers a team can pull, such as search success rate.
- **Guardrails**: what must not break.

**AARRR** walks through a user's life: **A**cquisition, **A**ctivation, **R**etention, **R**eferral, **R**evenue.

## Four steps for "how would you measure X?"

::flow Goal: what is it for? > User: whose life improves? > Metrics: one main, two supporting, one guardrail > Trade-offs: how could it mislead?

**Worked example.** *Measure the success of a "save for later" button.* Goal: help people come back to things they want. Main metric: share of users who save an item and later act on it within 14 days. Supporting: saves per user; return visits. Guardrail: immediate purchases, since saving might replace buying. Trap: raw saves can rise while nobody ever returns.

## "Metric X dropped 10%. Why?"

1. **Is it real?** Check logging, definitions, time zones, bots and missing data.
2. **When and how?** A sudden cliff suggests a release or an outage. A slow slide suggests competition or changing users.
3. **Where?** Cut by platform, country, version, channel, new or returning.
4. **Break the formula apart.** Revenue = visitors × conversion × order value. Which part moved?
5. **Outside causes**: holidays, weather, news, a competitor.
6. **Conclude**: the likeliest cause, how to confirm it, what to do now.
!! Averages hide things. "Average time on page" rises when half the users leave.
!! **Goodhart's law**: once a measure becomes a target, people game it, and it stops being a good measure.
%% **G-U-M-T**: Goal, User, Metric, Trade-off. For a drop: **Real? When? Where? Which part?**
Q: Daily active users fell 8% last Tuesday. What do you do?
A: First check it's real: did event logging or the app version change, and is Tuesday's data complete? Compare with previous Tuesdays and with this week last year. Then slice by platform, country and version. If the drop is only on Android 5.2, released on Monday, look at crashes and log-in failures. If it is everywhere, check outages, holidays and marketing changes. I'd finish with the likely cause, my confidence, and the next step, such as rolling back.
Q: What metric would you use for a search engine?
A: Success per session: did the user find what they needed quickly? For example, the share of searches with a click followed by a long stay and no repeat search. Guardrails: response time and complaints. "Number of searches" is a trap: bad results make people search more.
Q: How do you measure the quality of an AI assistant inside a product?
A: Combine task success (the user's goal was completed without a human), quality scores from sampled human review, retention of its users, and guardrails: harmful or wrong answers, response time and cost per conversation. Thumbs-up rates help, but few users give them, and they aren't typical users.
? Which is the best north star for a language-learning app?
- App downloads
- Notifications sent
+ Learners who complete lessons on several days each week
- Total number of registered accounts since the launch
= It reflects lasting value to the user. Downloads and notifications can grow while no one learns.
? Revenue per visitor fell. Conversion is unchanged. Where do you look next?
- Number of visitors
+ Average order value
- App store rating
- Page titles
= Revenue per visitor = conversion × average order value, so if conversion is flat, order value fell.

=== eda | Exploring data before modelling | 1
> Look before you model. Ten minutes with plots and counts will catch more errors than ten hours of tuning.
@ A doctor doesn't prescribe before taking your pulse. Exploratory analysis is taking the data's pulse.
## A checklist that works on any table

1. **Shape and grain**: how many rows, and what is one row? A user, an order, a day?
2. **Types**: numbers stored as text, dates as strings, IDs that look like numbers.
3. **Missing values**: how many, where, and is there a pattern?
4. **Duplicates**: exact ones, and repeated keys.
5. **One column at a time**: histograms for numbers, counts for categories.
6. **Two at a time**: scatter plots, box plots by group, correlations.
7. **The target**: balance, outliers, change over time.
8. **Leakage**: anything that wouldn't be known at prediction time.

## Which chart?

| Question | Chart |
|---|---|
| How is it spread? | histogram, box plot |
| How do groups differ? | bar chart, box plots side by side |
| Do two numbers move together? | scatter plot |
| How does it change over time? | line chart |
| Which pairs correlate? | heatmap |

**Univariate** analysis looks at one variable, **bivariate** at two, **multivariate** at several together.

## Long and wide tables

Wide: one row per person, a column per month. Long: one row per person *per month*. Long is easier to plot, filter and store; wide is easier to read. Pandas uses `melt` (wide to long) and `pivot` (long to wide).

```python
import pandas as pd
wide = pd.DataFrame({"name": ["Asha", "Ravi"], "jan": [10, 7], "feb": [12, 9]})
long = wide.melt(id_vars="name", var_name="month", value_name="sales")
print(long.shape)   # (4, 3)
```

**Anscombe's quartet** is the classic warning: four datasets with nearly the same mean, variance and correlation that look completely different when plotted.
!! Explore the **training** set only. Looking at the test set to choose features is a quiet form of leakage.
!! Look for codes that hide missing values: −999, 0, "N/A", 1 January 1970.
%% **Shape, Types, Gaps, Copies, Ones, Twos, Target, Leaks.**
Q: You are handed a new dataset. What are your first steps?
A: Find out what one row means and how it was collected. Check shape, types, missing values and duplicates. Plot the target and main features. Look at changes over time and across key groups. Note anything impossible, such as a negative age. Then write down questions for the data's owner before building anything.
Q: What are the steps of a data science project, end to end?
A: Understand the business question and the decision it feeds; gather and explore data; clean it and build features; set a simple baseline; model and validate; explain the results and their limits; deploy; then monitor and improve. It's a loop, not a line: findings often send you back.
? Which chart best shows how delivery time differs between five cities, including outliers?
- Pie chart
+ Box plots side by side
- Line chart
- Heatmap of city by month
= Box plots show the median, spread and outliers of each group on one scale.
? A table has one row per customer and twelve monthly columns. This is
- long format
+ wide format
- a star schema
- a time index
= Wide format spreads repeated measurements over columns.
