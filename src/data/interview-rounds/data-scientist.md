name: Data scientist
icon: chart-scatter
role: data-scientist
prep: data-scientist
order: 1
line: Statistics, SQL, models and business cases, from the first online test to leading a team.

=== fresher
> They don't expect experience. They check clean basics, honest projects and whether you can think aloud.
- Online test | aptitude, SQL, Python, probability | /interview/aptitude
- Technical round | statistics, core machine learning, your project | /interview/ml-foundations
- Managerial and HR round | learning, teamwork, where you can work | /interview/hr-round
~ aptitude/apt-numbers, probability/bayes, sql/joins, ml-foundations/bias-variance, ml-foundations/classification-metrics, interview-craft/tell-your-project
## concepts
Q: We failed to reject the null hypothesis. Does that prove the null is true?
A: No. It means that the data didn't give enough evidence against it. Perhaps there is no effect, or the sample was too small to see it. A court says "not guilty", not "innocent". I'd look at the confidence interval: if it runs from −0.1% to +0.1%, any effect is tiny, which is useful. If it runs from −5% to +8%, we simply don't know yet.
Q: How would you pick a point at random, evenly, inside a circle?
A: Choosing the radius evenly is the trap: it crowds points near the centre, because small rings have less area. Area grows with the square of the radius, so take $r = R\sqrt{u}$ with $u$ even between 0 and 1, and an even angle. Or draw points in the square around the circle and keep those inside, which happens $\pi/4 \approx 79\%$ of the time.
Q: Why do we split data, and what goes wrong if you scale the features before splitting?
A: The test part stands for the future, so nothing about it may be known in training. If I compute the mean and spread on all the data, the training set already knows something about the test set. The damage is often small with scaling and large with target encoding or choosing features. The habit is the same: split first, learn every step on the training part only, ideally inside a pipeline.
## code
Q: In pandas, find the two highest salaries in each department.
A: Sort once, then take the first rows of each group. I say what should happen with equal salaries: `head` takes two rows, while a dense rank would keep all who share the second place.
```python
import pandas as pd
df = pd.DataFrame({"dept": list("AAABBB"), "name": list("pqrstu"), "pay": [50, 70, 60, 90, 90, 40]})
top = df.sort_values("pay", ascending=False).groupby("dept").head(2)
ranked = df[df.groupby("dept")["pay"].rank(method="dense", ascending=False) <= 2]
print(len(top), len(ranked))   # 4 5
```
Q: Write SQL for customers who ordered in both January and February.
A: Group by customer and count the different months.
```sql
SELECT customer_id
FROM orders
WHERE order_date >= '2026-01-01' AND order_date < '2026-03-01'
GROUP BY customer_id
HAVING COUNT(DISTINCT strftime('%m', order_date)) = 2;
```
The date function differs: `EXTRACT(MONTH FROM …)` in PostgreSQL, `MONTH()` in MySQL. I use `<` the first of March so that the last day is included, whatever its time.
Q: Write logistic regression's prediction and loss in plain Python.
A: The sigmoid turns a score into a probability, and the loss punishes confident mistakes.
```python
import math
def p(x, w, b): return 1 / (1 + math.exp(-(sum(a * c for a, c in zip(x, w)) + b)))
def loss(X, y, w, b):
    return -sum(t * math.log(p(x, w, b)) + (1 - t) * math.log(1 - p(x, w, b)) for x, t in zip(X, y)) / len(y)
print(round(loss([[1, 2], [2, 0]], [1, 0], [0.5, 0.5], -1), 3))   # 0.584
```
In practice I clip the probability away from 0 and 1, so the logarithm never meets zero.
## project
Q: Your project has 97% accuracy. Convince me that it's good.
A: I start with the baseline: what does always guessing the largest class give? Then the split, and why no row or person is in both parts. Then the measure that matters for the use, such as recall on the rare class. Then three mistakes the model makes, and what they have in common. If the baseline was already 95%, I say so first. Interviewers ask this to see whether I doubt my own result.
Q: What would you do differently in your project if you started today?
A: Name one thing that shows learning: "I spent three weeks on models and two days on data. A third of the errors were wrong labels. Today I'd read 200 examples by hand in the first week." Avoid "I'd use a bigger model".

=== mid
> Two to four years. Now they want proof that your work changed something, and that you can go deep on your own choices.
- Recruiter call | background, pay, notice | /interview/hr-round
- SQL and Python | windows, pandas, a small algorithm | /interview/lab
- Depth in machine learning | deriving, comparing, debugging | /interview/algorithms
- Case or design | a product problem from goal to launch | /interview/system-design
- Hiring manager | impact, conflicts, priorities | /interview/leading
~ algorithms/logistic-regression, algorithms/boosting, experiments/ab-testing, sql/window-functions, interview-craft/case-estimation
## concepts
Q: Derive the loss of logistic regression, and say where regularisation comes from.
A: Each label is a coin toss with probability $p_i = \sigma(w \cdot x_i)$. The likelihood is $\prod p_i^{y_i}(1-p_i)^{1-y_i}$. Taking the negative logarithm gives cross-entropy, $-\sum [y_i \log p_i + (1-y_i)\log(1-p_i)]$. The gradient is simply $\sum (p_i - y_i)x_i$. If I also believe beforehand that weights are small and normally distributed, Bayes' rule adds $\lambda \lVert w \rVert^2$: that is L2. A Laplace belief gives L1. [A Flipkart candidate reported](https://leetcode.com/discuss/post/6740402/) being asked for exactly this chain.
Q: How do you cluster customers when most columns are categories?
A: Ordinary k-means needs distances that mean something, and "Delhi minus Mumbai" doesn't. Options: k-modes, which counts mismatches; Gower distance with hierarchical or medoid clustering for mixed columns; or learn embeddings first. I'd start with Gower on a sample, check that the groups are stable on another sample, and ask the business whether it can name and use each group. If it can't, the clustering has failed, whatever its score.
Q: ROC-AUC is 0.92 and PR-AUC is 0.18. What is going on?
A: Positives are rare. ROC compares the share of false alarms among all negatives, which looks tiny when there are millions. Precision asks how many of the flagged cases are right, and there the false alarms outweigh the few hits. With 0.5% positives, 0.18 is still 36 times better than chance, which would be 0.005. I'd choose a threshold by what the team can check in a day and report precision and recall there.
Q: What is the population stability index (PSI), and how is it used?
A: It compares how a score or feature is spread now with how it was at training. Split into bins and add $(a_i - e_i)\ln(a_i/e_i)$, with actual and expected shares. Banks use rough marks: below 0.1 little change, 0.1 to 0.25 look closer, above 0.25 act. It tells me that something moved, not that the model is wrong, so I follow it with the real outcomes. A [bank candidate in Bengaluru reported](https://www.glassdoor.com/Interview/Wells-Fargo-Interview-E8876-RVW92193452.htm) this question for fraud monitoring.
## code
Q: Write SQL for the share of users who come back the day after they sign up.
A: Join each user to their own activity one day later, and use a left join so that those who never return still count.
```sql
SELECT u.signup_date,
       COUNT(DISTINCT u.user_id) AS signed_up,
       ROUND(1.0 * COUNT(DISTINCT a.user_id) / COUNT(DISTINCT u.user_id), 2) AS day1
FROM users u
LEFT JOIN activity a
  ON a.user_id = u.user_id AND a.active_date = date(u.signup_date, '+1 day')
GROUP BY u.signup_date;
```
The condition on the date must stand in the join. In a WHERE clause it would throw away the people who didn't return, and the answer would always be 100%.
Q: Given birth and death years, find the year with the most people alive.
A: Turn each life into two events, +1 at birth and −1 after death, and walk through the years in order. Time grows with the number of people, plus sorting. A similar question was [reported from a Meesho interview](https://leetcode.com/discuss/post/6746173/).
```python
from collections import Counter
def busiest(lives):
    change = Counter()
    for born, died in lives:
        change[born] += 1; change[died + 1] -= 1
    best = alive = 0; year = None
    for y in sorted(change):
        alive += change[y]
        if alive > best: best, year = alive, y
    return year, best
print(busiest([(1900, 1950), (1940, 1990), (1945, 1946)]))   # (1945, 3)
```
I ask first whether a person counts as alive in the year of death. Here they do.
## design
Q: We want to offer instalments to shoppers we know little about. How would you build the credit model?
A: **Goal:** approve as many as possible at an accepted loss rate. **Label:** missed payments within, say, 90 days, which takes months to arrive. **Start without data:** rules, small limits and a bureau score where available. **Features:** order history, returns, address stability, payment method, never anything that stands for caste, religion or gender. **Model:** logistic regression or boosted trees, calibrated, with reasons for each refusal. **Trap:** we only see outcomes for people we approved, so I'd approve a small random share at low limits to learn about the rest. **Watch:** loss by month of approval, approval by group, drift.
Q: How would you set discounts for shoe brands during a sale?
A: The aim must be named first: profit, revenue or clearing stock. Then I estimate how demand reacts to price for each brand, best from past price tests, because in old data discounts were given when sales were weak, which hides the effect. Then an optimisation: choose discounts that maximise profit within limits on stock, budget and brand agreements. I'd test the plan on some cities, watch whether one brand only takes sales from another, and compare with a control group.
## manager
Q: Tell me about an analysis that changed a decision.
A: Decision first, then the work. "The team planned to give everyone free delivery. I showed that 70% of the cost would go to people who already bought weekly. We tested it for occasional buyers only, orders rose 9% in that group, and it cost a third." Then say what you did when someone disagreed.
Q: Two teams define "active user" differently. What do you do?
A: I show the same month with both definitions, so that the size of the gap is clear, and ask what each team decides with its number. Often both are needed, with two names. I write the definitions in one place, with an owner, build one table that both use, and mark old reports. It sounds small, and it prevents months of argument.

=== senior
> Five to eight years. The question changes from "can you build it?" to "should we build it, and will it hold?"
- Depth round | one field of your choice, to the bottom | /interview/experiments
- Breadth round | many fields, quickly | /interview/test
- System or case design | open problem, you lead | /interview/system-design
- Leadership | influence, mentoring, hard calls | /interview/leading
~ experiments/causal-inference, experiments/metrics, system-design/design-framework, mlops/monitoring-drift, leading/tech-lead
## concepts
Q: Your users influence each other, such as drivers and riders in one city. How do you run an experiment?
A: If half the riders get a discount, they take drivers away from the other half, so the control group is harmed and the effect looks too large. I randomise larger units: whole cities, areas, or blocks of time in one city (a switchback test). The price is fewer units and less power, so I use pairs of similar cities, longer tests and covariates from before. I check carry-over between time blocks by leaving out the first minutes of each.
Q: How do you find out whether an email campaign caused sales, if nobody kept a control group?
A: People who got the email were chosen because they were likely to buy, so a plain comparison flatters it. I look for something close to chance: a cut-off in the selection score (compare people just above and below), a day when sending failed, or regions that started later (difference in differences, with a check that the earlier trends ran side by side). I report a range and the assumption it rests on. And I ask for 5% to be held back from now on, since that settles it cheaply.
Q: How would you choose between a slightly better black box and a simple model in a regulated setting?
A: I measure the real difference on the decision: how many more right approvals, in money. Then the costs: explanations for customers, checks by the regulator, time to find faults. Often a model with limits, such as boosted trees with monotonic constraints, or a scorecard with a few crossed features, closes most of the gap. If the black box still wins clearly, it can run beside the simple one and mark cases for people to look at.
## design
Q: Design a search where a shopper takes a photo and finds similar products.
A: **Goal:** the shopper opens or buys a similar item. **Index:** embed each catalogue photo with an image-text model fine-tuned on our products, and store vectors in an approximate nearest-neighbour index. **Query:** find the object in the photo, crop, embed, fetch 200, then re-rank with category, price, stock and quality. **Training pairs:** clicks and buys after searches, with hard negatives such as the same colour but the wrong type. **Offline:** recall at 20 on a set judged by people. **Online:** share of searches with a click, purchases, time. **Trouble:** several objects, poor light, items no longer sold, and a daily refresh of the index.
Q: A team asks you for a model to predict which employees will resign. What do you say?
A: I ask what they'd do with the answer. If it only marks people, it can harm them, and it may break privacy rules and trust. What they probably want is fewer resignations. I'd offer an analysis of groups instead: where do people leave, after which events, and what do exit talks say? That leads to actions, such as pay in one team or a manager who needs help, without scoring individuals. Choosing not to build is part of a senior's job.
## manager
Q: How do you raise the level of the data scientists around you?
A: I make quality visible and easy: a short template for experiment plans, a weekly hour where one person shows unfinished work, reviews that ask about the question before the code. I give away one visible project each quarter and support from behind. I measure it by what happens without me: fewer experiments thrown away, and people who explain their own work to leadership.
Q: You believe the company is measuring success wrongly. How do you change it?
A: I bring a case where the number went up and customers were worse off, such as more clicks on unclear buttons. Then a better measure, with two past decisions that it would have changed. I run both side by side for a quarter, so nobody has to jump. Metrics carry bonuses and pride, so I speak with their owner in private first.

=== lead
> Principal or lead scientist. You choose the problems and the standards, and others follow because it works.
- Strategy talk | where should data science be used here? | /interview/experiments/metrics
- Deep dive | your largest project, every decision | /interview/interview-craft/tell-your-project
- Design | a platform or a whole product area | /interview/system-design/design-llm-platform
- Peers and leadership | disagreement, influence, hiring | /interview/leading
~ leading/tech-lead, leading/planning-delivery, system-design/design-llm-platform, experiments/ab-testing
## design
Q: How would you set up experimentation for a company that runs three tests a year?
A: Ask why only three. Usually each test needs hand work and nobody trusts the results. First: one way to assign users, one table of exposures, five trusted metrics with guardrails. Second: automatic checks for a wrong split between groups and a calculator for sample size. Third: a one-page plan before each test and a shared archive of results, failures included. I'd aim at ten good tests in the first half year with two friendly teams, not a large platform that nobody asked for.
Q: Ten teams each build their own churn model. What do you do?
A: I don't centralise at once. I compare them: definitions, data, results, who acts on them. Then I offer the shared parts that save everyone time: one definition of churn, a feature table, monitoring. Teams keep the last step, which fits their action. I show the saving in weeks. Perhaps two models are enough, and the owners of the others will be glad to stop looking after them.
## manager
Q: How do you choose which problems the data science team works on?
A: I score by the value of the decision, whether a better prediction would change it, whether the data exists, and whether someone will act. Many ideas fail the last test. I keep a mix: about 60% improving what earns today, 30% new uses, 10% bets. I publish the list with what we said no to and why, and review it each quarter.
Q: An experiment that an important leader loves has failed. How do you tell them?
A: Before the meeting, alone, with the result in one sentence: "It didn't raise purchases, and we can rule out more than 1%." Then what we learned, such as that new users liked it, and a proposal for the next step. I don't search for a small group in which it "worked". If they ask me to, I explain that with 20 groups one will look good by luck.

=== manager
> Now your result is the work of others: whom you hire, what they build, and whether it is used.
- Recruiter and hiring manager | team size, scope, reasons | /interview/hr-round
- People round | growth, low performance, conflict | /interview/leading/people-manager
- Technical judgement | review a design, find the weak point | /interview/system-design
- Cross-functional | product, engineering, finance | /interview/leading/planning-delivery
~ leading/people-manager, leading/planning-delivery, leading/incidents-decisions, hr-round/hr-introduce-yourself
## manager
Q: How do you show the value of a data science team to finance?
A: In decisions changed and their money, with a control group where possible. "The reorder model cut waste by ₹2 crore against stores without it. The team costs ₹1.5 crore." I separate proven, likely and not yet known, and I count what we stopped, because a project that ended early saved money too. I avoid claiming a whole revenue number that marketing also claims.
Q: How do you interview and hire data scientists fairly?
A: I write down the three abilities the job needs, and each interviewer checks one, with the same questions and a written scale. A short practical task based on our real work tells more than puzzles. Each person writes their verdict before we talk, so that the loudest voice doesn't decide. I look at who drops out at which step, and change the step if it loses good people for no reason.
Q: Your best data scientist wants to become a manager, but you think they aren't ready. What do you do?
A: I say it honestly and kindly, with what is missing: "You give answers quickly, and a manager has to let others find them." Then a trial: guide an intern, run planning for a quarter, with monthly talks about how it went. I also show the expert path, which should carry equal pay and respect, since some want recognition and not the job itself.
## design
Q: Your team shows you a plan for a real-time recommender. Which questions do you ask?
A: What decision or screen changes, and how much is it worth? What does the simplest version give, such as popular items by city? How fresh must it really be: seconds, or daily? Where do labels come from, and how do we avoid learning only from what we already show? Who is called at night when it fails, and what does the page show then? How do we switch it off? Good questions find the risk without taking the design away from them.
