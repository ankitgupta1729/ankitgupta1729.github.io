---
name: Data scientist
icon: chart-scatter
order: 6
kinds: data-scientist
line: Use statistics and models to answer uncertain questions, and say honestly how sure you are.
titles: decision scientist, applied scientist, quantitative analyst, statistician and data science consultant
topics: data-science/statistics, machine-learning/supervised-learning, data-science/experiments, data-science/forecasting
tracks: probability, experiments, ml-foundations, algorithms, sql, python, time-series, interview-craft
lessons: conditional-probability-bayes, hypothesis-testing-and-confidence, linear-regression, central-limit-theorem, estimation-mle
role: data-scientist
videos:
refs:
  - An Introduction to Statistical Learning, the free book | https://www.statlearning.com/
  - Kaggle, practice data and competitions | https://www.kaggle.com/
  - scikit-learn user guide | https://scikit-learn.org/stable/user_guide.html
  - Trustworthy experiments, rules and papers by Ron Kohavi and others | https://exp-platform.com/
---
## What the work is like

A data scientist takes a vague question, such as "which customers are about to leave?", and turns it into something that can be measured, modelled and acted on. The model is often the short part. Framing the question, getting honest data and persuading people to use the result take longer.

The title covers several jobs, so find out which one is on offer:

| Kind | Looks like |
|---|---|
| Analysis and experiments | SQL, A/B tests, metrics, advice to product teams |
| Modelling | Churn, credit risk, demand, pricing, recommendations |
| Research or applied science | New methods, often with a master's or a Ph.D. |
| Consulting | Short projects for many clients, much explaining |

## What to learn, in order

1. **Probability and statistics.** Distributions, conditional probability, estimation, tests, confidence. Interviewers return to these at every level.
2. **SQL and pandas.** You can't model what you can't fetch.
3. **Linear and logistic regression, deeply.** What the coefficients mean, when they mislead, regularisation.
4. **Trees and boosting.** Random forests, XGBoost or LightGBM. On tables of business data, these are hard to beat.
5. **Judging a model.** Leakage, splitting by time, precision and recall, calibration, cost.
6. **Experiments.** Design, sample size, and the usual traps.
7. **Cause and effect.** Confounding, and what to do when you can't run an experiment.
8. **Explaining.** A decision maker should know what to do after one page.

## A worked case: a test that looks better than it is

A test for a rare fault finds 95% of faulty parts and wrongly flags 5% of good ones. One part in 100 is faulty. A part is flagged. How likely is it to be faulty?

Most people say 95%. Count instead. Of 10,000 parts, 100 are faulty and 95 of those are flagged. Of the 9,900 good ones, 495 are flagged too. So 95 of 590 flagged parts are really faulty, which is about **16%**.

```python
def chance_if_flagged(rate, catches, false_alarm):
    true = rate * catches
    false = (1 - rate) * false_alarm
    return true / (true + false)

for rate in (0.01, 0.10, 0.50):
    print(f"{rate:.0%} faulty: a flag means {chance_if_flagged(rate, 0.95, 0.05):.0%}")
```

Fraud, disease and churn models all meet this. When the thing you look for is rare, accuracy says almost nothing, and precision is hard to get.

## A path for freshers: 20 weeks, two hours a day

- **Weeks 1 to 4:** probability and statistics, with the lessons here.
- **Weeks 5 to 7:** SQL and pandas.
- **Weeks 8 to 12:** machine learning basics, regression, trees and how to judge a model.
- **Weeks 13 and 14:** experiments and A/B tests.
- **Weeks 15 to 18:** two projects from question to recommendation.
- **Weeks 19 and 20:** practice interviews and case questions.

**What to show:** two projects with a real question, a simple baseline, an honest test and a clear recommendation. "My model beat the simple rule by 3%, so I would keep the simple rule" impresses more than 99% accuracy on a famous data set.

**Do you need a master's degree?** Research posts often ask for one. Many business posts accept any numerate degree with proof of skill. Starting as a data analyst and moving across is a common and sound route.

## A path for experienced people

- **From analysis:** you have the business sense. Add modelling and experiments, and turn one analysis into a tool that people use.
- **From engineering:** you can ship. Strengthen statistics, because that is where your interviews will press.
- **Senior roles:** choosing what to work on, estimating its value first, stopping projects that won't pay, and teaching others.

## How hiring usually goes

1. SQL and Python, timed.
2. Statistics and probability, by talking.
3. Machine learning: one algorithm in depth, and how you judged a model.
4. A case: "how would you reduce cancelled rides?"
5. Your project, questioned closely. Know why you made every choice.
=== questions
## Statistics
Q: What is the central limit theorem, and why does it matter at work?
A: The averages of large enough random samples follow roughly a bell curve, whatever the shape of the data, if its spread is finite. So we can put a margin on an average order value even though orders themselves are very lopsided. With very heavy tails, or a small sample, it can take far more data than people expect.
Q: Explain a 95% confidence interval correctly.
A: If we repeated the whole study many times and built an interval each time in the same way, about 95% of those intervals would contain the true value. It isn't a 95% chance that the truth lies in this one interval, though people often say so. In practice it shows the range of values that fit the data reasonably well.
Q: What are type I and type II errors, and what is power?
A: Type I: seeing an effect that isn't there. Type II: missing one that is. Power is the chance of finding an effect of a given size if it exists, often planned at 80%. A test with low power that finds nothing has shown very little.
Q: Your A/B test has p = 0.04 after you looked at it every day for two weeks. Do you trust it?
A: Not as it stands. Every look is another chance to be fooled, so stopping at the first p below 0.05 gives far more than 5% false alarms. Either fix the length in advance and look once, or use a method made for repeated looks, such as sequential testing. I would also check that the groups have the sizes they should, and that the effect isn't just novelty.
Q: How do you choose the sample size for an A/B test?
A: From four things: the present rate, the smallest change worth acting on, the false alarm rate (often 5%) and the power (often 80%). Halving the change you want to detect needs about four times the people. Agree on that smallest useful change with the business first. It is the number that matters most.
## Modelling
Q: How does logistic regression work, and how do you read a coefficient?
A: It models the log of the odds as a weighted sum of the inputs, then turns it into a probability with the S-shaped curve. If a coefficient is 0.7, one more unit multiplies the odds by e^0.7, about 2, with the other inputs held fixed. Odds are not probability: doubling the odds from 1% gives about 2%, but from 50% it gives 67%.
Q: Explain bias and variance.
A: A model that is too simple misses the pattern and errs in the same way each time: high bias. A model that is too flexible follows the noise and changes with every sample: high variance. Compare training and validation error. Both high means bias. A big gap means variance, and then more data, regularisation or a simpler model helps.
Q: Random forest and gradient boosting: what is the difference?
A: A random forest grows many deep trees separately on random samples and averages them, which lowers variance. It is hard to spoil. Boosting adds small trees one after another, each correcting what is left, which lowers bias. It is often more accurate, but needs a careful learning rate and early stopping.
Q: Fraud is 0.1% of transactions. Your model has 99.9% accuracy. Is it good?
A: A model that never says fraud has the same accuracy and catches nothing. Look at precision and recall, at the precision-recall curve, and at the money: what a missed fraud costs and what a blocked honest customer costs. Then choose the threshold that makes the total cost smallest, within what the review team can handle.
Q: What is data leakage? Give an example.
A: The model sees something in training that it won't have when it is used. A hospital model that includes "was given antibiotics" predicts infection wonderfully, because the treatment came after the diagnosis. Others: scaling before the split, the same customer on both sides, random splits of data ordered in time. A result that looks too good is the first sign.
Q: When would you not use machine learning?
A: When a rule or a simple average does nearly as well, when there is little data, when mistakes can't be explained but must be, or when nobody will act on the answer. Always compare with the simplest baseline first.
## Cases
Q: How would you predict which customers will leave?
A: **Define** it: no order for 60 days? **Decide** what the company will do with the answer, such as a call or an offer, because that sets how early and how precisely we must know. **Build** features only from before the prediction date. **Split** by time. Begin with logistic regression or boosting. **Judge** by how many real leavers are in the top 5% that the team can call. **Prove** it with a test: contact a random half of them. A customer who would have stayed anyway is money wasted on the offer.
Q: We can't run an experiment. How would you estimate the effect of a price change?
A: Say first that it will be less certain. Then look for a fair comparison: cities where the price didn't change, before and after (difference in differences), checking that they moved alike beforehand. Or a cut-off that treated similar people differently (regression discontinuity), or careful matching. State the assumption that the answer rests on, and test how far the result moves if it is a little wrong.
Q: The model worked well in tests and badly after launch. What do you check?
A: Leakage in the tests. Features calculated differently in the two places. People or products that have changed. A random split where a split by time was needed. And feedback: the model's own actions changed the data. Compare the live inputs with the training data first, because that is quick.
## On the job
Q: A manager asks for a model by Friday. You think a simple report would do. What do you say?
A: I ask what will be decided on Friday. Then I offer the simple thing by Wednesday and say what it will and won't tell them, and what a model might add later, with a rough value. People usually want the decision, not the method.
Q: How do you explain a complex model to someone without a technical background?
A: Say what goes in, what comes out, how often it is right and how it fails, with one real example. "Of every ten customers it points to, about four really do leave, against one in ten if we picked at random." Leave the algorithm's name for those who ask.
=== quiz
? A disease affects 1 in 1,000. A test is 99% accurate for the ill and for the healthy. A random person tests positive. The chance they are ill is about:
- 99%
- 50%
+ 9%
- 0.1%
= Of 100,000 people, 99 of the 100 ill and 999 of the 99,900 healthy test positive: 99 out of 1,098.
? To detect half the effect with the same power, you need roughly how many people?
- The same number
- Twice as many
+ Four times as many
- Ten times as many
= Sample size grows with one over the square of the effect.
? Training error is low and validation error is high. What is this?
- High bias
+ High variance
- Data drift
- Perfect fit
= The model has learned the noise of its training data.
? Which feature probably leaks the answer when predicting loan default?
- Income at application
- Age of the account
+ Number of calls from the collections team
- City
= Collections call after payments have been missed.
? Your data is ordered in time. How should you split it?
- At random
+ Train on the past, test on what came later
- By customer name
- Odd and even rows
= That is how the model will be used: on the future.
? Which number suits a rare-event classifier least?
+ Accuracy
- Precision
- Recall
- Area under the precision-recall curve
= Saying "never" already scores high.
? What does random assignment in an A/B test give you?
- A larger sample
- A certain result
+ Groups that are alike on average, even in things you didn't measure
- A smaller p-value
= That is why the difference can be put down to the change.
? A coefficient of 0 in logistic regression multiplies the odds by:
- 0
+ 1
- 0.5
- e
= e to the power 0 is 1, so it changes nothing.
