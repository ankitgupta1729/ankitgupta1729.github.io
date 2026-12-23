# Machine learning foundations
icon: compass
color: #0b74b8
group: Machine learning
blurb: The ideas every model shares: generalising, validating, scoring, preparing data and explaining.
why: These questions open almost every ML interview. A clear answer on bias and variance, leakage or precision and recall sets the tone for the rest.

=== what-is-ml | What machine learning is, and its main types | 1
> In ordinary programming you write the rules. In machine learning you give examples, and the computer finds the rules.
@ You don't teach a child what a dog is with a list of rules. You point at dogs. After enough of them, the child recognises a breed they have never seen. That last part, handling the *new* case, is the whole point.
::fig ml-vs-programming || The same three ingredients, arranged differently.

| Type | Learns from | Examples |
|---|---|---|
| Supervised | inputs with known answers | spam filter, price prediction |
| Unsupervised | inputs only | customer groups, anomaly detection |
| Semi-supervised | a few labels, many without | medical images |
| Self-supervised | makes labels from the data itself | language models predicting the next word |
| Reinforcement | rewards from acting | games, robotics, tuning chatbots |

**Regression** predicts a number. **Classification** predicts a category.

## Where the words fit

**AI** is the broad aim of machines doing clever things. **Machine learning** is one way to get there. **Deep learning** is machine learning with many-layered neural networks. **Generative AI** is deep learning that creates new text, images or sound.

## Other splits interviewers ask about

- **Parametric** models have a fixed number of parameters (linear regression). **Non-parametric** ones grow with the data (KNN, trees).
- **Generative** models learn how each class looks, $P(x,y)$: Naive Bayes, LDA. **Discriminative** models learn only the boundary, $P(y\mid x)$: logistic regression, SVM.
- **Online** learning updates row by row. **Batch** learning retrains on everything.
- A **parameter** is learned (a weight). A **hyperparameter** is chosen by you (tree depth, learning rate).

## No free lunch

Averaged over every possible problem, no algorithm beats another. So try a simple baseline, then compare.
!! Don't reach for ML if a rule works. "Refunds under 100 rupees are automatic" needs no model.
!! Self-supervised is not the same as unsupervised in the old sense: it does have targets, but makes them from the data.
%% Programming: **rules + data → answers**. ML: **answers + data → rules**.
Q: What is the difference between supervised and unsupervised learning?
A: Supervised learning has labelled examples and learns to predict the label; you can score it directly. Unsupervised learning has no labels and looks for structure, such as groups or main directions, so judging it is harder and depends on its use. Example: predicting churn is supervised; discovering customer types is unsupervised.
Q: When should you not use machine learning?
A: When simple rules are enough, when there is little or poor data, when mistakes are unacceptable and can't be checked, when you must fully explain every decision and a rule could do it, or when the cost of maintaining a model is more than it brings in.
? Grouping news articles by topic, with no labels, is
- supervised learning
+ unsupervised learning
- reinforcement learning
- regression
= With no answers supplied, the algorithm finds the groups itself. That is clustering.
? Which of these is a hyperparameter?
- The weights of a neural network
- The coefficients of a regression
+ The maximum depth of a decision tree
- The split threshold a tree chooses at a node
= Depth is set before training. The others are learned from data.

=== bias-variance | Bias, variance, overfitting and underfitting | 1
> Bias is error from being too simple. Variance is error from being too jumpy. Good models balance the two so that they work on data they have never seen.
@ Three students. One knows a single rule and applies it to everything: high bias. One memorised last year's answers word for word: high variance. The third understood the ideas, and passes the new exam.
$$\text{Expected error}=\text{Bias}^2+\text{Variance}+\text{Irreducible noise}$$

::fig bullseye || Bias is how far off-centre you aim. Variance is how much your shots scatter.

::plot x=0..10 y=0..6 xl="Model complexity" yl="Error" | 5*exp(-0.45*x)+0.25 "training error" | 5*exp(-0.45*x)+0.6+0.032*x*x "validation error" || Training error keeps falling. Validation error falls, then rises: that is where overfitting begins.

## Diagnose with two numbers

| Training error | Validation error | Problem | Try |
|---|---|---|---|
| High | High | underfitting (bias) | bigger model, better features, less regularisation |
| Low | High | overfitting (variance) | more data, simpler model, regularisation, dropout, early stopping |
| Low | Low | none | ship it, and watch it |

"High" compared with what? Compare with human performance or a sensible baseline. If people get 10% wrong, a 11% training error is not a bias problem.

**Learning curves** help too. If both curves have flattened close together at a high error, more data won't help. If there is a gap that is still closing, more data will.

## Where models sit

High bias, low variance: linear models, shallow trees, KNN with large $k$. Low bias, high variance: deep trees, KNN with $k=1$. **Bagging** cuts variance. **Boosting** mainly cuts bias.

## A modern twist

Very large networks can fit the training data perfectly and still generalise well: test error falls, rises and then falls again as models grow. This is **double descent**. The classic U-shape is still the right first answer.
!! Adding data does not fix high bias. A straight line stays a poor fit to a curve, however many points you give it.
!! KNN with small k has *low* bias and *high* variance. Raising k moves it the other way. People often mix this up.
%% **B**ias = too **b**asic. **V**ariance = too **v**ariable.
::play bias-variance
Q: Explain the bias–variance trade-off.
A: Total error on new data has three parts: bias (wrong assumptions, too simple), variance (sensitivity to the particular training sample) and noise nobody can remove. Making a model more flexible lowers bias but raises variance. We look for the point where their sum is lowest, using validation data, and we shift it with regularisation, more data or ensembles.
Q: Your model has 99% training accuracy and 75% validation accuracy. What do you do?
A: That is overfitting, so first rule out something worse: are the two sets from the same distribution, and is there leakage in training? Then add data or augmentation, simplify or regularise, stop early, remove noisy features, or use bagging. I'd check with cross-validation that the gap really shrinks.
Q: Why does averaging many models reduce variance?
A: If $B$ models each have variance $\sigma^2$ and pairwise correlation $\rho$, their average has variance $\rho\sigma^2+\frac{1-\rho}{B}\sigma^2$. More models shrink the second term. Making them less alike shrinks the first, which is why random forests also pick random features.
? Training error 15%, validation error 16%, human error 1%. The main problem is
+ high bias
- high variance
- data leakage
- nothing
= Both errors are far from human level and close to each other: the model is too simple.
? Which change is most likely to reduce overfitting?
- Training for more epochs
- Adding more layers and more neurons
+ Increasing the regularisation strength
- Removing training data
= Regularisation limits how closely the model can follow noise. The others tend to make overfitting worse.

=== validation | Train, validation, test and cross-validation | 1
> Train on one part, choose on another, and judge once on a third. If you look at the test set while choosing, it stops being a test.
@ Homework, mock exam, final exam. If you see the final paper beforehand, your mark proves nothing.
- **Training set**: fits the parameters.
- **Validation set**: compares models and picks hyperparameters.
- **Test set**: one honest estimate at the end.

Typical splits are 60/20/20 or 80/10/10. With ten million rows, 98/1/1 is plenty.

## K-fold cross-validation

::fig kfold || Five folds: every row is used for validation exactly once. Average the five scores.

Use it when data is limited. $k=5$ or $10$ is standard. Leave-one-out ($k=n$) has low bias but is slow, and its folds are nearly identical.

## Choose the split that matches real use

| Situation | Split |
|---|---|
| Rare classes | **stratified**: keep the class ratio in each fold |
| Many rows per person | **grouped**: a person is never in both parts |
| Time matters | **forward chaining**: train on the past, validate on the future |
| Tuning *and* reporting on little data | **nested** cross-validation |

```python
from sklearn.datasets import load_breast_cancer
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler
from sklearn.linear_model import LogisticRegression
from sklearn.model_selection import cross_val_score, StratifiedKFold
X, y = load_breast_cancer(return_X_y=True)
model = make_pipeline(StandardScaler(), LogisticRegression(max_iter=1000))
cv = StratifiedKFold(5, shuffle=True, random_state=0)
print(cross_val_score(model, X, y, cv=cv, scoring="roc_auc").mean().round(3))
```

The scaler sits **inside** the pipeline, so each fold is scaled using only its own training part.
!! Randomly splitting time series lets the model see the future. Its score will look wonderful and mean nothing.
!! After cross-validation, retrain on all the training data with the chosen settings. The five models were only for measuring.
%% **Train** to learn, **validate** to choose, **test** to confess.
Q: What is the difference between a validation set and a test set?
A: You use the validation set again and again to choose between models, so its score becomes slightly optimistic. The test set is used once, after every choice is fixed, for an unbiased estimate. If you go back and change the model because of the test score, you need a new test set.
Q: How do you cross-validate a time series?
A: With forward chaining: train on months 1–6 and validate on 7; train on 1–7 and validate on 8; and so on. If features use a look-back window or labels arrive late, leave a gap between the two parts so nothing leaks across.
Q: Your cross-validation score is much better than production. Why?
A: Likely causes: leakage (future information, or the same person in both parts), a random split where time matters, a training sample unlike live traffic, features computed differently in production (training–serving skew), or drift since training. I'd compare the live feature values with the training ones first.
? A dataset has 20 scans from each of 100 patients. How should you split it?
- Randomly by scan, so each part gets the same class balance
+ By patient, so all of one patient's scans stay together
- By scan date only
- It doesn't matter
= Otherwise the model can recognise a patient rather than the disease, and the score is inflated.
? In 5-fold cross-validation, how many times is each row used for training?
- 1
- 5
+ 4
- 2
= Each row is held out once and used for training in the other four rounds.

=== regularisation | Regularisation: ridge, lasso and friends | 1
> Regularisation charges the model a fee for complexity. Ridge shrinks all weights; lasso can shrink some to exactly zero.
@ Packing for a flight. With no limit, you take everything, just in case. With a baggage fee, you take what really matters. Ridge makes everything lighter. Lasso leaves items at home.
$$\text{Loss}=\text{error}+\lambda\sum_j\beta_j^2\ \ (\text{ridge, L2})\qquad \text{error}+\lambda\sum_j\lvert\beta_j\rvert\ \ (\text{lasso, L1})$$

$\lambda$ is the size of the fee. At $\lambda=0$ there is no fee; as $\lambda\to\infty$, weights go to zero.

::fig ridge-lasso || The best point inside each budget. The lasso diamond has corners on the axes, so the answer often lands where one weight is exactly 0.

::sim ridge

| | Ridge (L2) | Lasso (L1) | Elastic net |
|---|---|---|---|
| Weights | small, rarely zero | some exactly zero | both |
| Selects features? | no | yes | yes |
| Correlated features | shares weight | picks one, somewhat at random | keeps groups together |
| Closed-form answer | yes: $(X^\top X+\lambda I)^{-1}X^\top y$ | no | no |

## Other forms of regularisation

Early stopping, dropout, data augmentation, limiting tree depth, pruning, and simply having more data. In neural networks, L2 is often called **weight decay**.
!! Scale features first. The penalty looks only at the size of weights, and those depend on units.
!! Don't penalise the intercept. It only sets the overall level.
!! In scikit-learn, `Ridge(alpha=...)` grows the penalty, but `LogisticRegression(C=...)` is the **inverse**: a small `C` means strong regularisation.
%% L**1** leaves **1** and drops the rest (sparse). L**2** keeps them all, but **2** small.
Q: Why does lasso give exact zeros while ridge does not?
A: Look at the pull towards zero. For L2 the pull is proportional to the weight, so it fades as the weight shrinks and never quite finishes. For L1 the pull is constant ($\lambda$), so a weight whose benefit is smaller than $\lambda$ is pushed all the way to zero. In the picture, the L1 budget is a diamond with corners on the axes.
Q: When would you choose ridge over lasso?
A: When most features carry some signal, when features are strongly correlated, or when I want stable coefficients. Lasso suits a sparse truth, or when a short list of features is wanted. If unsure, elastic net, with both settings chosen by cross-validation.
Q: How does regularisation relate to bias and variance?
A: It adds bias to remove variance. The best $\lambda$ is where the variance removed outweighs the bias added, which we find by cross-validation.
? You fit lasso and most coefficients are exactly 0. You want more features kept. You should
- increase λ
+ decrease λ
- remove the scaling
- add more rows of zeros
= A smaller penalty lets more features earn a place.
? Which penalty can shrink coefficients exactly to zero?
- L2 only
+ L1
- Neither
- Dropout
= The L1 pull is constant, so weak features are pushed right to zero.

=== classification-metrics | Accuracy, precision, recall and F1 | 1
> Precision asks "when I raise the alarm, am I right?" Recall asks "of all the real cases, how many did I catch?"
@ Fishing with a net. Precision: how much of your catch is fish rather than boots? Recall: how many of the lake's fish did you catch? A huge net catches every fish and many boots.
| | Predicted positive | Predicted negative |
|---|---|---|
| **Actually positive** | TP: hit | FN: miss |
| **Actually negative** | FP: false alarm | TN: correct pass |

$$\text{Precision}=\frac{TP}{TP+FP}\quad \text{Recall}=\frac{TP}{TP+FN}\quad F_1=\frac{2PR}{P+R}\quad \text{Specificity}=\frac{TN}{TN+FP}$$

**Worked example.** 1,000 people, 50 sick. The model flags 60, and 40 of those are really sick. TP = 40, FP = 20, FN = 10, TN = 930. Accuracy = 97%. Precision = 40/60 = 67%. Recall = 40/50 = 80%. F1 = 73%. A lazy model that says "healthy" to everyone scores 95% accuracy with zero recall.

::sim threshold

## Which one matters?

| If this mistake is worse | Focus on | Example |
|---|---|---|
| Missing a real case | recall | cancer screening, airport security |
| A false alarm | precision | spam filter hiding a job offer, blocking a good customer |
| Both | F1, or a cost you define | loans: lost customers against bad debts |

$F_\beta$ lets you tilt the balance: $\beta=2$ favours recall, $\beta=0.5$ favours precision.

## Several classes

- **Macro average**: score each class, then average. Small classes count as much as large ones.
- **Micro average**: pool all decisions. For single-label problems it equals accuracy.
- **Weighted**: macro, weighted by class size.
!! With 1% positives, 99% accuracy can mean the model does nothing. Always compare with "predict the majority".
!! F1 ignores true negatives, and treats both errors as equal. Real costs are rarely equal.
%% **P**recision: of my **p**redictions. **R**ecall: of the **r**eal ones.
::play metrics
Q: Explain precision and recall without formulas, and say which matters more in fraud detection.
A: "Of the payments we stopped, how many were really fraud?" is precision. "Of all the fraud that happened, how much did we stop?" is recall. In fraud, missing a case costs real money, so recall usually leads. But blocking good customers also hurts, so I would fix a minimum precision (or a daily number of cases the review team can handle) and maximise recall within it. Best of all, put a cost on each error and choose the threshold with the lowest total cost.
Q: A cancer model has 96% accuracy. Why might you be unhappy, and what would you do?
A: If only 4% of patients have cancer, "no one has cancer" also gets 96%. Accuracy hides the misses. I'd look at recall on the sick group, precision, and the precision–recall curve, then lower the threshold, use class weights or gather more positive cases, and confirm the choice with doctors.
Q: Why is F1 the harmonic mean, not the ordinary average?
A: The harmonic mean is dragged down by the smaller number. With precision 1.0 and recall 0.01, the ordinary average is about 0.5, which looks passable. F1 is about 0.02, which tells the truth.
? A model has TP = 30, FP = 10, FN = 20, TN = 940. What is its recall?
- 75%
+ 60%
- 97%
- 3%
= Recall = 30 / (30 + 20) = 60%. The 75% is precision.
? You raise the decision threshold from 0.5 to 0.8. Usually
+ precision rises and recall falls
- recall rises and precision falls
- both rise
- neither changes
= You flag only the surest cases: fewer false alarms, more misses. Recall can never rise when the threshold goes up.

=== roc-pr | ROC curves, AUC, thresholds and calibration | 2
> AUC is the chance that a random positive gets a higher score than a random negative. It judges the ranking, not any one threshold.
@ Line everyone up by the model's score. A perfect model puts all the sick people at the front. AUC measures how well the queue is sorted. Where you cut the queue is a separate decision.
## ROC

Slide the threshold from high to low and plot the **true positive rate** (recall) against the **false positive rate**, $FP/(FP+TN)$. The diagonal is guessing (AUC 0.5). The top-left corner is perfect (AUC 1.0).

::fig roc || A curve that bulges towards the top left ranks well.

## Precision–recall curve

When positives are rare, ROC can flatter you. Suppose 100 positives and 100,000 negatives. A false positive rate of only 1% is 1,000 false alarms. ROC barely shows it; precision collapses to about 9%. The PR curve makes that visible. Its baseline is the share of positives.

## Choosing the threshold

0.5 is just a default. Choose by cost. If a missed fraud costs 5,000 and a false alarm costs 100, flag whenever $p>\frac{100}{100+5000}\approx0.02$.

## Calibration

A model is **calibrated** if, among cases it scores 0.7, about 70% turn out positive. AUC doesn't test this. Check with a reliability plot or the **Brier score** (mean squared error of the probabilities). Fix with **Platt scaling** (fit a small logistic regression on the scores) or **isotonic regression**. You need calibration whenever the number itself is used, for instance probability × money.
!! AUC below 0.5 usually means flipped labels or a flipped score. Reverse it and you have a good model.
!! Resampling or class weights change the predicted probabilities. Recalibrate before using them as real odds.
%% ROC = **ranking**. Threshold = **decision**. Calibration = **honest odds**.
Q: What does an AUC of 0.8 mean, in words?
A: Pick one positive and one negative case at random. There is an 80% chance that the model gives the positive a higher score. It is about ordering, and says nothing about whether the scores are good probabilities.
Q: When would you use a precision–recall curve instead of ROC?
A: When the positive class is rare and I care about it: fraud, disease, defects. The false positive rate divides by a huge number of negatives, so it stays small even when false alarms swamp the true ones. Precision shows that directly.
Q: What is log loss, and how does it differ from AUC?
A: Log loss is the average of $-\log$ of the probability given to the right class. It punishes confident mistakes, so it rewards both good ranking and good calibration. AUC depends only on order: halving every score leaves AUC unchanged but changes log loss.
? You replace every predicted probability p with p². What happens to the AUC?
+ Nothing
- It rises
- It falls
- It becomes 0.5
= Squaring keeps the order of positive numbers, and AUC depends only on order.
? With 1% positives, what is the baseline of a precision–recall curve?
- 0.5
+ 0.01
- 0.99
- 1.0
= Random guessing has precision equal to the share of positives.

=== regression-metrics | Judging regression models | 1
> MAE is the typical miss. RMSE punishes big misses harder. R² tells you how much better you are than always guessing the average.
@ Two archers miss by 10 cm on average. One always misses by 10. The other mostly hits, but once nearly shot the judge. MAE calls them equal. RMSE doesn't.
| Metric | Formula | Good to know |
|---|---|---|
| MAE | $\frac1n\sum\lvert y-\hat y\rvert$ | same units; robust to outliers |
| MSE | $\frac1n\sum(y-\hat y)^2$ | squared units; easy to optimise |
| RMSE | $\sqrt{MSE}$ | same units; large errors dominate |
| MAPE | $\frac{100}{n}\sum\left\lvert\frac{y-\hat y}{y}\right\rvert$ | a percentage; breaks near $y=0$ |
| R² | $1-\frac{\sum(y-\hat y)^2}{\sum(y-\bar y)^2}$ | 1 is perfect, 0 equals guessing the mean |

**Worked example.** Truth: 3, 5, 7. Predictions: 2, 5, 9. Errors: 1, 0, −2. MAE = 1. MSE = 5/3 = 1.67. RMSE = 1.29. The mean of the truth is 5, so the total sum of squares is 8, and $R^2=1-5/8=0.375$.

## MAE or MSE as the training loss?

Minimising MSE predicts the **mean**. Minimising MAE predicts the **median**. **Huber loss** is squared for small errors and linear for large ones: a sensible middle. **Quantile loss** predicts a chosen percentile, useful for "how much stock covers 95% of days?"

## Adjusted R²

Plain R² on training data never falls when you add a feature, even a random one. Adjusted R² takes away credit for each extra feature:

$$\bar R^2=1-(1-R^2)\frac{n-1}{n-p-1}$$
!! R² can be negative on test data. It means you did worse than always predicting the average.
!! A high R² doesn't show the model is right. Plot the residuals: any pattern means something is missing.
!! MAPE punishes over-forecasting more than under-forecasting, so models tuned on it guess low.
%% **MAE = median, MSE = mean.** Big mistakes hate squares.
Q: When would you prefer MAE to RMSE?
A: When all errors cost in proportion to their size and outliers are noise I don't want to chase, such as delivery-time estimates with odd data. RMSE is right when large errors are especially harmful, such as power-demand forecasts. RMSE is never smaller than MAE, and a wide gap between them tells me a few errors are very large.
Q: What does an R² of 0.7 mean?
A: The model explains 70% of the variance of the target: its squared error is 30% of what you'd get by always predicting the mean. Whether that is good depends on the field. It would be weak in physics and excellent for predicting human behaviour.
? The errors of a model are 1, 1, 1 and 9 (all absolute). Which is true?
- MAE = RMSE
+ RMSE is clearly larger than MAE
- MAE is larger than RMSE
- R² must be negative
= MAE = 3 and RMSE = √(84/4) ≈ 4.58. The single large error dominates the squares.
? Which value minimises the mean absolute error of a constant prediction?
- The mean
+ The median
- The mode
- Zero
= Moving away from the median always puts you further from more points than you get closer to.

=== feature-engineering | Encoding, scaling and building features | 1
> Models see only numbers. Feature engineering turns what you know about the world into numbers the model can use.
@ Handing someone a birth date and asking "can they vote?" makes them work it out. Handing them the age makes it easy. A good feature does the hard part for the model.
## Categories to numbers

| Method | How | Use when |
|---|---|---|
| One-hot | one 0/1 column per category | few categories, no order |
| Ordinal | small=1, medium=2, large=3 | there is a real order, or a tree model |
| Target encoding | replace by the average target | many categories (cities, products) |
| Frequency | replace by how often it occurs | popularity carries signal |
| Hashing | squash into a fixed number of columns | huge or changing sets |
| Embedding | learn a short vector | deep learning, many categories |

**Target encoding, done safely.** Compute it from *other* folds only, and pull rare categories towards the overall mean: $\frac{n\cdot\text{mean}+m\cdot\text{global}}{n+m}$. Otherwise a category seen once simply copies its own label.

## Scaling

- **Standardise**: $(x-\mu)/\sigma$. The usual choice.
- **Min–max**: $(x-\min)/(\max-\min)$. Gives 0 to 1; one outlier squashes everything.
- **Robust**: uses the median and the interquartile range.

Needs scaling: KNN, k-means, SVM, PCA, neural networks, anything with an L1/L2 penalty. Doesn't: trees, forests, boosting.

## Skewed numbers

`log(1+x)` tames money and counts. **Box–Cox** finds a good power for positive values; **Yeo–Johnson** also handles zero and negatives.

## Useful tricks

Dates into weekday, hour and holiday. Time of day as $\sin$ and $\cos$, so 23:00 sits next to 00:00. Ratios such as debt ÷ income. Counts and averages per user over the last 7 and 30 days. Interactions such as area × location.

```python
import pandas as pd
from sklearn.compose import ColumnTransformer
from sklearn.preprocessing import OneHotEncoder, StandardScaler
from sklearn.pipeline import make_pipeline
from sklearn.impute import SimpleImputer
df = pd.DataFrame({"city": ["Pune", "Delhi", None], "income": [40, None, 65]})
prep = ColumnTransformer([
    ("num", make_pipeline(SimpleImputer(strategy="median"), StandardScaler()), ["income"]),
    ("cat", make_pipeline(SimpleImputer(strategy="most_frequent"), OneHotEncoder(handle_unknown="ignore")), ["city"]),
])
print(prep.fit_transform(df).shape)   # (3, 3)
```
!! Fit scalers and encoders on the training data only, then apply them to the test data.
!! One-hot encoding with all columns *and* an intercept makes the columns add up to a constant (the **dummy variable trap**). Drop one column for plain linear regression.
%% **Few → one-hot. Ordered → ordinal. Many → target encoding.**
Q: A categorical variable has 5,000 levels. How do you encode it?
A: One-hot would add 5,000 sparse columns. Options: target encoding computed out of fold with smoothing; frequency encoding; grouping rare levels into "other"; the hashing trick; or a learned embedding in a neural network. CatBoost handles this natively with an ordered form of target encoding. My main worry is leakage from target encoding, so I do it inside cross-validation.
Q: Which algorithms need feature scaling, and why?
A: Those that use distances (KNN, k-means, SVM with RBF), directions of variance (PCA), gradient descent (neural networks, logistic regression), or a weight penalty (ridge, lasso). A feature in rupees would otherwise swamp one in years. Trees split one feature at a time by order, so scaling changes nothing.
Q: What is a Box–Cox transformation for?
A: To make a positive, skewed variable closer to normal with steadier variance. It is $\frac{x^\lambda-1}{\lambda}$, or $\log x$ when $\lambda=0$, with $\lambda$ chosen by maximum likelihood.
? Which model is unaffected by multiplying one feature by 1,000?
- K-nearest neighbours
- Ridge regression
+ A random forest
- K-means
= Trees only ask "is x above a threshold?", so order is all that matters.
? Target encoding computed on the full training set, before splitting into folds, causes
- slow training
+ target leakage
- the dummy variable trap
- underfitting
= Each row's own label is baked into its feature, so validation scores look too good.

=== missing-outliers | Missing values and outliers | 1
> First ask why the value is missing or odd. The reason decides the treatment.
@ An empty chair at a meeting. Is the person ill, on holiday, or protesting? Each calls for a different response. Ignoring the chair is also a decision.
## Three reasons for a gap

| Type | Meaning | Example |
|---|---|---|
| MCAR | completely at random | a sensor's battery died |
| MAR | depends on something you can see | younger people skip the question |
| MNAR | depends on the missing value itself | high earners hide their income |

MCAR is safe to drop. MAR can be filled using the other columns. MNAR needs care: the gap itself is information.

## What to do

- **Drop rows**: few gaps, and MCAR.
- **Drop the column**: mostly empty and not important.
- **Median or mode**: quick, but shrinks the spread.
- **Forward fill**: slowly changing time series.
- **KNN or iterative (MICE)**: uses the other columns; better and slower.
- **Add a flag** `income_missing = 1`: often the most useful step.
- **Leave it**: XGBoost and LightGBM learn which way to send missing values at each split.

## Outliers

Find them with the **IQR rule** (below $Q_1-1.5\,IQR$ or above $Q_3+1.5\,IQR$), z-scores beyond 3, plots, or isolation forest for many columns.

::fig boxplot || Points beyond the whiskers are worth a look. They are not automatically wrong.

Then decide: **fix** if it's an error (age 999), **keep** if it's real and matters (fraud *is* the outlier), **cap** at the 1st and 99th percentiles (winsorise), **transform** with a log, or use a **robust** model or loss.
!! Fitting the imputer on all the data leaks test information. Put it in a pipeline.
!! The mean and standard deviation are themselves moved by outliers, so a z-score rule can hide the very points it should catch. The median and IQR are safer.
%% Ask **WHY** before **WHAT**.
Q: A column has more than 30% missing values. What do you do?
A: Find out why first. If the gap carries meaning, add a missing flag. If the column matters, impute it (median, or a model using related columns) and compare validation scores with and without it. If it adds nothing, drop the column. I'd avoid dropping 30% of rows unless there is plenty of data and the gaps are random. There is no magic percentage.
Q: Why can mean imputation be harmful?
A: It pulls values to the centre, so the variance shrinks and correlations weaken, and standard errors come out too small. It also hides that the value was missing. Median plus a flag is a better quick fix; multiple imputation is better for inference.
Q: Which algorithm can impute both numeric and categorical values?
A: K-nearest neighbours is the textbook answer: take the average of the neighbours for numbers and the most common value for categories. Random-forest imputation (missForest) does both too.
? People with very high incomes often leave the income question blank. This is
- MCAR
- MAR
+ MNAR
- not missing data
= The chance of being missing depends on the hidden value itself.
? Q1 = 20 and Q3 = 40. Under the 1.5 × IQR rule, which value is an outlier?
- 60
- 5
+ 75
- −5
= IQR = 20, so the fences are −10 and 70. Only 75 lies outside.

=== imbalanced-data | Imbalanced classes | 2
> When one class is rare, change what you measure first, then the threshold, then the data.
@ A guard who sees 9,999 honest visitors for each thief soon stops looking. Accuracy praises him. The thief thanks him.
## In this order

1. **Metric**: use PR-AUC, recall at a fixed precision, or cost. Not accuracy.
2. **Split**: stratify, so each fold contains positives.
3. **Threshold**: move it. This alone solves many cases.
4. **Class weights**: make mistakes on the rare class cost more. `class_weight="balanced"`, or `scale_pos_weight` in XGBoost.
5. **Resampling**: undersample the majority, oversample the minority, or make synthetic cases with **SMOTE**, which draws new points between a rare case and its near neighbours.
6. **Reframe**: with a handful of positives, treat it as anomaly detection.
7. **Get more positives**: often the best answer of all.

## Focal loss

Cross-entropy lets thousands of easy negatives add up and drown the hard cases. Focal loss turns down the easy ones:

$$FL=-\alpha(1-p_t)^\gamma\log p_t$$

$p_t$ is the probability given to the true class. With $\gamma=2$, a case already at $p_t=0.9$ counts 100 times less. It was made for object detection, where most of the image is background. With $\gamma=0$ and $\alpha=1$ it is ordinary cross-entropy.

**Worked example.** 1% fraud. A model scores 0.30 for a payment. At threshold 0.5 it passes. If a missed fraud costs 50 times a false alarm, the best threshold is $1/(1+50)\approx0.02$, so flag it.
!! Resample **inside** each training fold only. SMOTE before splitting puts near-copies of test points in training.
!! Resampling and weighting distort probabilities. Recalibrate if you need real odds.
!! SMOTE often adds little for strong models such as gradient boosting. Compare it with simple weights before you add the complexity.
%% **M-T-W-R**: Metric, Threshold, Weights, Resample. *Last, not first, is resampling.*
Q: How do you handle a dataset with 0.5% positives?
A: Start with the right metric and a stratified (or time-based) split, and a baseline such as logistic regression or boosting on the raw data. Tune the threshold by cost. Then try class weights, then undersampling the majority. I'd check calibration at the end, and look for more positives or better features, which usually beat clever resampling.
Q: What is the difference between binary cross-entropy and focal loss?
A: Cross-entropy treats every example the same way, so with extreme imbalance many easy negatives dominate the total. Focal loss multiplies by $(1-p_t)^\gamma$, which fades out examples the model already gets right and focuses on hard ones; $\alpha$ balances the classes. The price is two more settings, and probabilities that are less well calibrated.
? You apply SMOTE to the full dataset, then split it. What goes wrong?
- Nothing
- The model underfits
+ Synthetic points built from test rows leak into training
- The classes become more imbalanced than they were before
= The score will look far better than it should. Resample only the training part.
? In focal loss, raising γ
+ reduces the weight of easy examples further
- gives every example equal weight
- increases the learning rate
- turns it into MSE
= The factor (1 − p_t)^γ shrinks quickly when p_t is near 1.

=== leakage | Data leakage | 1
> Leakage is when training data contains a clue that won't exist when you make real predictions. The model looks brilliant, then fails in production.
@ A student with a leaked answer sheet gets full marks. You learn nothing about the student.
## Two families

**Target leakage**: a feature that is caused by the answer.
- Predicting pneumonia with "took antibiotics" as a feature.
- Predicting churn with "account closed date".
- Predicting loan default with "number of collection calls".

**Train–test contamination**: test information reaches training.
- Scaling, imputing or selecting features before the split.
- Duplicate rows, or the same person, on both sides.
- Random splits of time-ordered data.

## How to catch it

::flow Too good?: AUC 0.99 on a hard problem > One feature dominates?: ask when it is filled in > Remove it: does the score crash? > Check time: would I know this at prediction time?

## How to prevent it

For each feature ask one question: **"At the exact moment of prediction, would I have this value?"** Take feature snapshots as of that time. Split first. Put every step that learns from data inside a pipeline.

```python
import numpy as np
from sklearn.feature_selection import SelectKBest
from sklearn.linear_model import LogisticRegression
from sklearn.model_selection import cross_val_score
from sklearn.pipeline import make_pipeline
rng = np.random.default_rng(0)
X, y = rng.normal(size=(100, 5000)), rng.integers(0, 2, 100)   # pure noise
bad = cross_val_score(LogisticRegression(), SelectKBest(k=20).fit_transform(X, y), y).mean()
good = cross_val_score(make_pipeline(SelectKBest(k=20), LogisticRegression()), X, y).mean()
print(round(bad, 2), round(good, 2))   # the first looks great, the second is a coin toss
```

The data is random, so nothing can be learned. Choosing features before splitting still shows a high score.
!! Aggregates leak easily. "Average spend per customer" must use only transactions *before* the prediction date.
%% If it looks **too good to be true**, check the **clock**.
Q: How would you detect data leakage?
A: Suspicion starts with a score that is too good. I look at feature importance for one dominant feature, ask when each field is filled in, train with that feature alone, and compare a random split with a time-based one. A big drop on the time split, or in a shadow run on live data, confirms it.
Q: Give an example of leakage that is easy to miss.
A: Hospital images where sicker patients were scanned on a portable machine. The model learns the scanner's mark, not the disease. Nothing in the table looks wrong; it shows up only when you test on another hospital, or look at which pixels the model uses.
? You are predicting whether an invoice will be paid late. Which feature leaks?
- Customer's country
- Invoice amount
+ Number of reminder emails sent after the due date
- Day of the week on which the invoice was issued
= Reminders are sent because the invoice is late, and they don't exist when you predict.
? Where should the StandardScaler be fitted?
- On the full dataset, before splitting
+ On the training part of each fold
- On the test set
- On each row separately
= Anything that learns from data, even a mean, must see training rows only.

=== feature-selection | Feature selection | 2
> Fewer, better features make models simpler, faster and often more accurate. Choose by filter, wrapper or embedded method.
@ Packing a small rucksack. Filter: weigh each item alone. Wrapper: try whole rucksacks on real walks. Embedded: a rucksack that ejects useless items by itself.
| Family | How | Examples | Cost |
|---|---|---|---|
| Filter | score each feature without a model | correlation, chi-squared, ANOVA F, mutual information | cheap |
| Wrapper | train models on different subsets | forward, backward, recursive elimination | expensive |
| Embedded | the model selects while it learns | lasso, tree importance | medium |

## The curse of dimensionality

With many features, points spread out and everything becomes far from everything else. To cover 10% of the range in one dimension you need 10% of the data. To cover 10% of the range in each of 10 dimensions, you catch only $0.1^{10}$ of it. KNN and clustering suffer most.

## Multicollinearity and VIF

Regress each feature on the others. $VIF_j=\frac{1}{1-R_j^2}$. A value above 5 or 10 means the feature is nearly a copy of a mix of the others. Predictions may be fine, but individual coefficients become unstable and hard to read.

**Worked example.** If the other features explain 90% of feature $j$, $VIF=1/(1-0.9)=10$. Its coefficient's standard error is $\sqrt{10}\approx3.2$ times larger than it would be on its own.

## A practical order

Drop constants and exact copies → drop features you can't have at prediction time → remove one of each near-identical pair → use lasso or permutation importance → confirm with cross-validation.
!! Correlation with the target misses interactions. In XOR, each input alone looks useless; together they decide everything.
!! Impurity-based tree importance favours features with many distinct values. A random ID column can look important. Use permutation importance on validation data.
%% **F-W-E**: **F**ilter is fast, **W**rapper works hard, **E**mbedded is built in.
Q: What feature selection methods do you know?
A: Filter methods score features one at a time and are fast but blind to interactions. Wrapper methods, such as recursive feature elimination, test subsets with a real model: accurate but slow and easy to overfit. Embedded methods, such as lasso or tree importance, select during training. I usually combine them: a quick filter, then an embedded method, checked by cross-validation.
Q: Feature selection or dimensionality reduction: what's the difference?
A: Selection keeps some original columns, so the result is easy to explain. Reduction, such as PCA, makes new columns that mix the old ones, which can keep more information but is harder to interpret, and you still have to collect every original feature.
? A feature has a VIF of 1. This means
+ it isn't linearly related to the other features
- it should be removed
- it is identical to one of the other features
- it is the best predictor
= VIF = 1/(1 − 0) = 1 when the others explain none of it.
? Which is a wrapper method?
- Chi-squared scores
- Lasso
+ Recursive feature elimination
- Correlation with the target
= It trains the model repeatedly, dropping the weakest features each time.

=== hyperparameter-tuning | Tuning hyperparameters | 2
> Search widely and randomly first, then narrow in. Always judge on validation data, and stop when the gains are smaller than the noise.
@ Looking for the best seat in a dark cinema. Checking every seat in order (grid) is slow. Trying random seats finds a good area fast. Then ask "it was better over there, so where next?" That is Bayesian optimisation.
| Method | How | Good when |
|---|---|---|
| Grid | every combination | 1 to 3 settings |
| Random | random combinations | more settings; a few matter most |
| Bayesian (Optuna, Hyperopt) | a model guesses where to look next | each run is slow |
| Successive halving, Hyperband | many short runs; keep the best half | training can be stopped early |

## Why random beats grid

With 9 runs, a 3×3 grid tries only 3 values of each setting. Nine random runs try 9 values of each. If only one setting matters, random has three times the resolution.

::fig grid-random || Both use nine runs. Random search tests nine different values of the setting that matters.

## What to tune first

- **Boosting**: number of trees with early stopping, learning rate, depth, minimum child weight, subsample.
- **Random forest**: features per split, minimum leaf size. More trees never hurts accuracy, only time.
- **Neural network**: learning rate first, by far. Then batch size, width, depth, weight decay.
- **SVM**: `C` and `gamma` together, on a log scale.

Search learning rates and penalties on a **log scale**: 0.0001, 0.001, 0.01.
!! Trying 500 settings on one validation set overfits that set. Keep a final test set, or use nested cross-validation.
!! Better data and features usually beat better tuning. Fix those first.
%% **Random first, then smart, always log scale.**
Q: How do you tune a gradient boosting model?
A: Fix a moderately small learning rate (0.05 to 0.1), and let early stopping on a validation set choose the number of trees. Tune depth or leaves and minimum child weight, then row and column sampling, then L1/L2 penalties, with random or Bayesian search. Finally lower the learning rate and let the trees increase. I'd report the final score on untouched data.
Q: Why use a log scale for the learning rate?
A: Its effect is multiplicative: going from 0.001 to 0.002 matters about as much as from 0.1 to 0.2. On a linear scale from 0.0001 to 1, 90% of the samples would land above 0.1 and the useful small values would hardly be tried.
? You have budget for 20 training runs and 6 hyperparameters. The best start is
- a full grid
+ random search over sensible ranges
- tune them one by one, once each
- leave everything at default
= A grid with only two values each already needs 64 runs. Random search covers each range better.
? Which hyperparameter usually matters most for a neural network?
- The random seed
+ The learning rate
- The number of data loader workers
- The name of the optimiser
= A learning rate that is wrong by a factor of 10 can stop training from working at all.

=== interpretability-fairness | Explaining models and checking fairness | 2
> Global explanations say what the model uses overall. Local ones say why it made *this* decision. Fairness checks ask who pays for its mistakes.
@ A referee can explain a decision ("he touched the ball") or explain the rules in general. You need both. And you'd want to know if one team was penalised more often for the same thing.
## Methods

| Method | Scope | Idea |
|---|---|---|
| Coefficients | global | linear models, on scaled features |
| Permutation importance | global | shuffle one feature; how much worse is the score? |
| Partial dependence | global | vary one feature, average the prediction |
| SHAP | local and global | shares the prediction fairly between features |
| LIME | local | fits a simple model around one case |
| Counterfactual | local | "with 5,000 more income, you'd be approved" |

**SHAP** comes from game theory. A feature's Shapley value is its average contribution over all orders in which features could join the team. The values add up exactly: baseline + all contributions = prediction.

## Fairness

Bias enters through history (past decisions were unfair), sampling (some groups are missing), labels (arrests are not crimes), and **proxies** (a postcode can stand in for a community even after you delete that column).

| Definition | In words |
|---|---|
| Demographic parity | equal approval rates |
| Equal opportunity | equal recall for those who qualify |
| Equalised odds | equal recall *and* equal false positive rates |
| Calibration | a score of 0.7 means 70% for every group |

When base rates differ between groups, you can't in general satisfy all of these at once. Choosing between them is a policy decision, not a technical one.

What you can do: report metrics by group, collect better data, reweight, add a constraint in training, adjust thresholds (where the law allows it), and give people a way to appeal.
!! SHAP explains the **model**, not the world. A high value doesn't mean the feature *causes* the outcome.
!! With two strongly correlated features, permutation importance can make both look unimportant, because each covers for the other.
%% **Global = the rulebook. Local = this one decision.**
Q: How would you explain a rejected loan to a customer when the model is XGBoost?
A: Use SHAP to find the features that pushed this score down most, translate them into plain, correct reasons ("high use of existing credit"), and add a counterfactual the person can act on. Check that the reasons are stable and allowed by law. If explanations must be exact, consider a simpler model such as a scorecard; the accuracy cost is often small.
Q: Your model performs worse for one group. What do you do?
A: Measure it properly: metrics by group, with sample sizes and intervals. Find the cause: few examples, noisy labels, or features that mean something different for that group. Fix the data first. Then consider reweighting or constraints, agree with stakeholders and legal which fairness measure matters, and keep monitoring by group after release.
? What does permutation importance measure?
- How large a coefficient is
+ How much the score drops when a feature's values are shuffled
- The number of times the trees used the feature for a split
- Whether a feature causes the target
= Shuffling breaks the link between that feature and the target. A bigger drop means the model relied on it more.
? Removing the "gender" column guarantees a fair model.
- True
+ False: other features can act as proxies
- True, as long as the model is linear
- True, if accuracy is high
= Job title, name or shopping history may carry the same information.
