# Machine learning algorithms
icon: git-fork
color: #2a3bd1
group: Machine learning
blurb: From linear regression to XGBoost, clustering, PCA, recommenders and reinforcement learning.
why: Expect "explain how it works", "what does it assume?", "when would you choose it over X?" and "what are its main settings?" for each of these.

=== linear-regression | Linear regression | 1
> Draw the straight line (or flat plane) that makes the total squared miss as small as possible.
@ Rubber bands tie each data point to a stiff rod. Let go, and the rod settles where the pulls balance. Far points pull much harder, because the error is squared.
$$\hat y=\beta_0+\beta_1x_1+\dots+\beta_px_p\qquad \hat\beta=(X^\top X)^{-1}X^\top y$$

With one feature: slope $=\frac{\mathrm{Cov}(x,y)}{\mathrm{Var}(x)}$, and the line passes through $(\bar x,\bar y)$.

**Reading a coefficient.** "Holding the other features fixed, one more square metre goes with 6,000 rupees more in price."

**Worked example.** Points (1,2), (2,4), (3,5). Means: 2 and 11/3. Slope $=\frac{(-1)(-5/3)+0+(1)(4/3)}{1+0+1}=\frac{3}{2}=1.5$. Intercept $=11/3-3=0.667$.

## Two ways to fit

- **Normal equation**: exact, no learning rate; costs about $O(p^3)$, so it suits up to a few thousand features.
- **Gradient descent**: many small steps; suits huge data.

## Assumptions: L-I-N-E, and one more

| Letter | Assumption | Check | If broken |
|---|---|---|---|
| L | linear relationship | residuals vs fitted: no curve | add terms, transform |
| I | independent errors | Durbin–Watson; plot over time | time-series model |
| N | normal errors | Q–Q plot | matters mainly for small-sample tests |
| E | equal variance | residuals: no funnel | log of $y$, weighted fit, robust errors |
| + | no strong multicollinearity | VIF | drop or combine; ridge |

::fig residuals || Residuals should look like random dust. A curve or a funnel is a message.

## Is a feature significant?

Each coefficient has a standard error. $t=\hat\beta/SE$. A small p-value says "this slope would be surprising if the true slope were zero". The **F-test** asks whether *any* feature helps.

## Interactions

When the effect of one feature depends on another, multiply them: $\beta_3\,(\text{advert}\times\text{season})$. Curves are fine too: $x^2$ is just another column. "Linear" means linear in the $\beta$s.
!! The *features* need not be normal, nor the target. The assumption is about the **errors**.
!! One far-off point with an extreme x (high **leverage**) can swing the whole line. Check Cook's distance.
%% **LINE**: Linear, Independent, Normal, Equal variance.
Q: What are the assumptions of linear regression, and which matter most?
A: Linearity, independent errors, constant variance, normal errors, and no perfect collinearity. For good *predictions*, linearity matters most. For trustworthy p-values and intervals, independence and constant variance matter too. Normality matters least when the sample is large, thanks to the central limit theorem.
Q: What do p-value, coefficient and R² each tell you?
A: The coefficient is the size and direction of the effect. The p-value says how surprising such a coefficient would be if the true one were zero. R² says how much of the target's variance the whole model explains. You can have a tiny p-value with a tiny R²: a real but small effect in noisy data.
Q: What are the drawbacks of a linear model?
A: It can't bend on its own, so curves and interactions must be added by hand. It's sensitive to outliers, its coefficients wobble when features are correlated, and plain linear regression isn't suited to counts or yes/no outcomes. In return it is fast, stable and easy to explain.
? The residual plot shows a funnel that widens to the right. Which assumption is broken?
- Linearity
- Independence
+ Constant variance
- No multicollinearity
= Spread that grows with the fitted value is heteroscedasticity. A log transform often helps.
? In simple linear regression, x and y have covariance 6 and x has variance 3. The slope is
- 0.5
+ 2
- 18
- 9
= Slope = Cov(x, y) / Var(x) = 6 / 3 = 2.

=== logistic-regression | Logistic regression | 1
> A linear model whose output is squeezed through an S-curve to become a probability.
@ A dimmer switch. Turn the knob (the weighted sum) from very low to very high, and the light goes smoothly from off to on. It can never go below 0% or above 100%.
$$p=\sigma(z)=\frac{1}{1+e^{-z}},\qquad z=\beta_0+\beta^\top x$$

::plot x=-6..6 y=0..1 xl="z, the weighted sum" yl="Probability" | 1/(1+exp(-x)) "sigmoid" || At z = 0 the model is undecided: p = 0.5.

## Log-odds

Turn it round and the model is linear in the **log-odds**:

$$\ln\frac{p}{1-p}=\beta_0+\beta^\top x$$

So adding 1 to $x_j$ multiplies the **odds** by $e^{\beta_j}$. If $\beta=0.7$, the odds double, because $e^{0.7}\approx2.01$.

**Worked example.** $\beta_0=-4$ and $\beta_{hours}=1$. A student who studies 5 hours has $z=1$ and $p=\frac{1}{1+e^{-1}}=0.73$. At 4 hours, $p=0.5$: that is the decision boundary.

## How it learns

Minimise **log loss**. There is no closed form, but the loss is convex, so gradient descent finds the best answer. The gradient is beautifully simple: $\frac1n\sum(p_i-y_i)x_i$.

## More than two classes

**Softmax (multinomial)**: one score per class, turned into probabilities that add to 1. **One-vs-rest**: one model per class.

## Why "regression"?

It regresses the log-odds. We then apply a threshold to classify.
!! A coefficient isn't a change in probability. The same $\beta$ moves $p$ a lot near 0.5 and hardly at all near 0 or 1.
!! If a line separates the classes perfectly, the weights grow without limit. Regularisation (on by default in scikit-learn) stops that.
%% **Linear in the log-odds; $e^\beta$ multiplies the odds.**
Q: Why not use linear regression for a yes/no outcome?
A: Its predictions can fall below 0 or rise above 1, its errors can't have constant variance, and points far on the right side still drag the line. Logistic regression keeps outputs between 0 and 1 and uses log loss, which fits a yes/no outcome.
Q: Is logistic regression linear or non-linear?
A: The probability is a curved function of the inputs, but the decision boundary ($z=0$) is a straight line or flat plane, so we call it a linear classifier. To get a curved boundary, add features such as $x^2$ or interactions.
Q: How do you interpret a coefficient of 0.4 for "has complained"?
A: Other things equal, customers who complained have $e^{0.4}\approx1.49$ times the odds of the outcome, so odds about 49% higher. It isn't 40% more probability.
? A coefficient is −0.69. Increasing that feature by 1 changes the odds by a factor of about
- 0.31
+ 0.5
- 1.69
- 2
= e^(−0.69) ≈ 0.5, so the odds halve.
? Where is the decision boundary of a logistic regression with a 0.5 threshold?
- Where p = 1
+ Where the weighted sum z equals 0
- At the mean of the features
- It has no boundary
= σ(0) = 0.5, so z = 0 is exactly the switch point.

=== knn | K-nearest neighbours | 1
> To label a new point, look at its k closest neighbours and copy the majority.
@ New in town and wondering where to eat? Ask the five people nearest to you. That's KNN. Ask one, and you get one person's odd taste. Ask the whole city, and everyone gets the same answer.
There is **no training**: it just stores the data (a *lazy learner*). All the work happens at prediction time.

## Choosing k

- Small $k$: jagged boundary, low bias, high variance.
- Large $k$: smooth boundary, high bias, low variance.
- Pick by cross-validation. Use an odd $k$ for two classes to avoid ties. $\sqrt n$ is a rough starting point.

::fig knn || The same new point: k = 3 says coral, k = 7 says blue.

## Distances

| Distance | For |
|---|---|
| Euclidean | ordinary numeric features |
| Manhattan | many features, or grid-like data |
| Cosine | text and embeddings |
| Hamming | categories or bit strings |

For regression, average the neighbours' values. Weighting by $1/\text{distance}$ often helps.

## Cost

Prediction compares with all $n$ rows: $O(np)$. KD-trees help with few dimensions; approximate search such as HNSW helps with many. That is exactly how **vector databases** work.
!! Always scale features. Otherwise the one with the largest units decides everything.
!! In high dimensions all points become almost equally far apart, so "nearest" stops meaning much.
%% **Tell me who your neighbours are, and I'll tell you who you are.**
Q: What are the strengths and weaknesses of KNN?
A: Strengths: simple, no training, handles odd-shaped boundaries, easy to add data. Weaknesses: slow and memory-hungry at prediction, needs scaling, hurt by irrelevant features and high dimensions, and biased towards the majority class when classes are unbalanced.
Q: What is the training error of 1-NN, and why is it useless?
A: Zero (unless identical points have different labels), because each training point is its own nearest neighbour. It says nothing about new data, which is why we validate on held-out rows.
? Increasing k in KNN generally
+ increases bias and reduces variance
- reduces bias and increases variance
- increases both
- has no effect
= Averaging more neighbours smooths the answer: steadier, but blurrier.
? KNN's prediction step is slow because
- it has to retrain
+ it compares the new point with stored training points
- it computes gradients
- it has to invert a large matrix for every query
= There is no compact model. The data itself is the model.

=== naive-bayes | Naive Bayes | 1
> Apply Bayes' theorem and pretend that all features are independent given the class. The pretence is wrong, and it still works surprisingly well.
@ A detective weighs each clue separately and multiplies the odds, never asking whether two clues are really the same clue. Naive, but fast, and usually right about *who* did it.
$$P(y\mid x_1,\dots,x_n)\ \propto\ P(y)\prod_i P(x_i\mid y)$$

**Worked example: spam.** Half of all mail is spam. "Free" appears in 40% of spam and 5% of normal mail; "meeting" in 2% of spam and 20% of normal mail. A mail contains both. Spam score: $0.5\times0.4\times0.02=0.004$. Normal: $0.5\times0.05\times0.2=0.005$. So normal wins, with $0.005/0.009=56\%$.

## Three versions

| Version | Features | Use |
|---|---|---|
| Multinomial | counts | word counts in text |
| Bernoulli | present or absent | short texts |
| Gaussian | continuous, bell-shaped per class | sensor readings |

## Laplace smoothing

A word never seen in spam would have probability 0 and wipe out the whole product. Add 1 to every count:

$$P(w\mid c)=\frac{\text{count}(w,c)+1}{\text{total words in }c+V}$$

$V$ is the vocabulary size. In code, add logs rather than multiplying small numbers.
!! Its class choice is often right, but its probabilities are badly over-confident, because repeated evidence is counted twice.
!! It is a **generative** model: it learns what each class looks like. Logistic regression is its **discriminative** partner.
%% **Naive = "features don't talk to each other".** Zero count? **Add one.**
::play text-classifier
Q: What is "naive" about Naive Bayes?
A: It assumes the features are independent once you know the class. In text, "New" and "York" clearly aren't. It still classifies well because we need only the right class to score highest, not accurate probabilities.
Q: When would you choose Naive Bayes over logistic regression?
A: With very little data, very many features, or a need for speed: it trains in a single pass of counting. As the data grows, logistic regression usually overtakes it, because it doesn't rely on the independence assumption.
? Why is Laplace smoothing used?
- To speed up training
+ To stop an unseen word from making the whole probability zero
- To make the features independent, as the model assumes
- To balance the classes
= One zero in a product makes the product zero. Adding 1 to each count prevents that.
? Which version suits word counts in documents?
- Gaussian
+ Multinomial
- Poisson regression
- Bernoulli with real values
= Multinomial Naive Bayes models how often each word occurs.

=== svm | Support vector machines | 2
> Find the boundary with the widest empty street between the classes. Only the points on the kerb matter.
@ Two villages want a road between them as wide as possible. Its width is set by the houses closest to it. Houses further back could move and nothing would change. Those closest houses are the **support vectors**.
::fig svm || The solid line is the boundary; the dashed lines are the margins. Circled points are the support vectors.

$$\min_{w,b,\xi}\ \tfrac12\|w\|^2+C\sum_i\xi_i\quad\text{with}\quad y_i(w^\top x_i+b)\ge1-\xi_i,\ \ \xi_i\ge0$$

The street has width $2/\|w\|$, so making $\|w\|$ small makes it wide. The **slack** $\xi_i$ lets some points break the rule, at a price $C$.

- Large $C$: few mistakes allowed, narrow street, risk of overfitting.
- Small $C$: more mistakes allowed, wide street, smoother.

This equals minimising the **hinge loss** $\max(0,1-y\,f(x))$ plus an L2 penalty.

## The kernel trick

Can't separate the classes with a line? Lift the data into more dimensions, where a flat plane can. The trick: SVMs need only dot products, and a **kernel** gives the dot product in the higher space without ever going there.

::fig kernel || One dimension: no single cut works. Add x² as a second axis and a straight line does the job.

| Kernel | Formula | Use |
|---|---|---|
| Linear | $x^\top z$ | many features, such as text |
| Polynomial | $(x^\top z+c)^d$ | known interactions |
| RBF | $\exp(-\gamma\|x-z\|^2)$ | the default for curved boundaries |

Large $\gamma$: each point influences only its close surroundings, so the boundary is wiggly.
!! Scale features, always. Distances and margins depend on units.
!! Kernel SVMs take between $n^2$ and $n^3$ time to train. Beyond about 100,000 rows, use a linear SVM or boosting.
!! SVMs don't output probabilities. `probability=True` adds Platt scaling, which is slow.
%% **Widest street.** C = how strict. γ = how local.
::play classifiers
Q: What are support vectors?
A: The training points on the margin or on the wrong side of it. They alone define the boundary: remove any other point and the solution stays the same. That makes the trained model compact.
Q: Explain the kernel trick simply.
A: "Imagine red and blue beads mixed on a table that no straight stick can separate. Hit the table so that the red beads jump higher; now a sheet of paper can slide between them. A kernel gives the effect of that jump by computing similarities directly, without calculating the new positions." The RBF kernel corresponds to infinitely many dimensions.
Q: SVM or logistic regression?
A: Both give linear boundaries. Logistic regression gives probabilities and scales easily. An SVM focuses on the hard points near the border and, with kernels, handles curved boundaries on small and medium datasets with many features. For large tables, gradient boosting usually beats both.
? In an SVM, a very large C tends to cause
- underfitting
+ overfitting
- a wider margin
- faster training
= A high price on mistakes makes the model bend to fit every point.
? Moving a training point that lies far outside the margin, on its correct side, will
+ not change the boundary
- widen the margin
- turn the boundary around
- increase C
= It isn't a support vector, so it has no influence.

=== decision-trees | Decision trees | 1
> Ask the yes/no question that best separates the answers, then repeat in each half.
@ The game of twenty questions. A good player asks "is it alive?" before "is it my neighbour's cat?" A tree always picks the question that clears up the most confusion.
::fig tree || Read it from the top. Each leaf gives a prediction.

## Choosing a split

| Measure | Formula | Pure node | Worst (2 classes) |
|---|---|---|---|
| Gini | $1-\sum p_i^2$ | 0 | 0.5 |
| Entropy | $-\sum p_i\log_2p_i$ | 0 | 1 |

**Information gain** = impurity of the parent − weighted average impurity of the children. For regression, use the drop in variance.

**Worked example.** Parent: 5 yes, 5 no, so Gini = 0.5. A split gives left (4 yes, 1 no) and right (1 yes, 4 no). Each has Gini $1-0.8^2-0.2^2=0.32$. The gain is $0.5-0.32=0.18$.

::sim split

## Stopping it from memorising

A full tree puts every row in its own leaf. **Pre-pruning**: limit depth, minimum rows per leaf, or minimum gain. **Post-pruning**: grow fully, then cut branches that don't earn their keep (cost-complexity pruning, `ccp_alpha`).

## Good and bad

✓ Easy to explain, no scaling, handles curves and interactions, mixes numbers and categories.
✗ Unstable (a few changed rows give a different tree), step-shaped predictions, and it **can't predict beyond the range it has seen**.
!! Trees are **greedy**: each split is best right now, not best overall.
!! Plain information gain favours features with many values, such as an ID. C4.5 uses the **gain ratio** to correct for that; CART uses only two-way splits.
%% A tree plays **twenty questions**: ask what clears up the most.
Q: Explain how a decision tree is built.
A: Start with all rows at the root. For every feature and every possible cut, compute how much impurity falls. Take the best, split, and repeat in each child until a stopping rule applies: pure node, maximum depth or too few rows. Each leaf then predicts the majority class or the mean.
Q: Gini or entropy: does it matter?
A: Rarely. They pick nearly the same splits. Gini is slightly faster, as it has no logarithm. Depth and minimum leaf size matter far more.
Q: Why can't a tree forecast a growing trend?
A: A leaf predicts the average of training values in it, so no prediction can go above the highest training value. For trends, model the *change* rather than the level, remove the trend first, or combine it with a linear model.
? A node has 8 positives and 2 negatives. Its Gini impurity is
- 0.16
+ 0.32
- 0.2
- 0.72
= 1 − (0.8² + 0.2²) = 1 − 0.68 = 0.32.
? Which is not needed before training a decision tree?
- Handling the target variable
+ Feature scaling
- Splitting off a test set
- Checking for leakage
= A split depends only on the order of values, not their units.

=== random-forest | Bagging and random forests | 1
> Grow many trees, each on a random sample of rows with random features at each split, and let them vote. Their individual mistakes cancel out.
@ Ask one friend the weight of a cow and you may be far off. Average 500 people's guesses and you'll be close, provided they don't all copy each other.
::flow Bootstrap: draw n rows with replacement > Grow a deep tree: at each split look at a random few features > Repeat: hundreds of times > Vote or average

**Bagging** = **b**ootstrap **agg**regat**ing**. A random forest adds random features at each split so that the trees disagree more.

## Why random features?

If one feature is very strong, every bagged tree would start with it and they would all look alike. Averaging copies doesn't help. Remember the variance of an average: $\rho\sigma^2+\frac{1-\rho}{B}\sigma^2$. Random features lower $\rho$. Usual choice: $\sqrt p$ for classification, $p/3$ for regression (many libraries now use all $p$ for regression).

## Free validation

Each tree misses about 37% of the rows. Score every row using only the trees that didn't see it: this is the **out-of-bag** error, close to cross-validation at no extra cost.

## Settings that matter

`n_estimators`: more is never less accurate, only slower. `max_features`: the key one. `min_samples_leaf`: smooths. Trees train independently, so it runs in parallel.
!! Adding trees doesn't cause overfitting; the error levels off. Very deep trees on noisy data still can.
!! Like single trees, a forest can't predict outside the range it was trained on.
%% **Many different trees, one vote.** Bagging fights **variance**.
Q: How does a random forest reduce overfitting?
A: Single deep trees have low bias but high variance. Averaging many of them keeps the bias and reduces the variance. Bootstrapping rows and sampling features make the trees less correlated, which is what makes averaging work.
Q: How is feature importance computed in a random forest, and what is wrong with it?
A: The default adds up how much each feature reduced impurity. It is biased towards features with many distinct values and is computed on training data. Permutation importance on held-out data is more trustworthy, and SHAP gives per-row detail.
? What makes a random forest different from plain bagging of trees?
- It uses boosting
+ It considers a random subset of features at each split
- It prunes every tree back to a single split
- It uses only one tree
= That extra randomness makes the trees less alike, so their average is steadier.
? The out-of-bag error estimates
- the training error
+ the error on unseen data
- the number of trees needed
- the bias only
= Each row is scored only by trees that never saw it, like a built-in validation set.

=== boosting | Boosting: AdaBoost, gradient boosting, XGBoost | 1
> Build small trees one after another, each correcting what the team so far gets wrong.
@ Golf. The first shot gets you near the green. The next one is aimed at the distance *left over*. A few small putts later, you're in the hole. Gradient boosting always plays the remaining error.
::sim boost

## Three ideas, in order

- **AdaBoost**: after each round, give more **weight** to the misclassified rows. Learners vote, and better ones have a louder voice.
- **Gradient boosting**: fit each new tree to the **negative gradient** of the loss. For squared error, that is simply the residual $y-\hat y$.
- **XGBoost**: gradient boosting, engineered. It uses second derivatives, penalises complex trees, handles missing values and finds splits in parallel.

$$F_m(x)=F_{m-1}(x)+\eta\,h_m(x)$$

$\eta$ is the **learning rate** (shrinkage). Smaller steps need more trees but usually generalise better.

**Worked example.** House price 100. First guess: the average, 80. Residual 20. Tree 1 predicts 20; with $\eta=0.1$ the new guess is 82. Residual 18. Tree 2 predicts 18: now 83.8. And so on.

## Which library?

| | XGBoost | LightGBM | CatBoost |
|---|---|---|---|
| Tree growth | level by level (default) | leaf by leaf | symmetric |
| Strength | robust, mature | very fast on big data | categories, good defaults |
| Watch out | tune depth | overfits small data: limit leaves | slower to train |

## The settings

`learning_rate` 0.01–0.1; number of trees by **early stopping**; `max_depth` 3–8; `min_child_weight`; `subsample` and `colsample_bytree` around 0.8; `reg_lambda`.

## Boosting or bagging?

| | Bagging | Boosting |
|---|---|---|
| Trees | deep, independent | shallow, in sequence |
| Mainly reduces | variance | bias |
| Too many trees | harmless | can overfit |
| Noisy labels | robust | sensitive |

For tables of data, gradient boosting is usually the model to beat, ahead of neural networks on small and medium data.
!! More trees *can* overfit in boosting, unlike in a forest. Always use early stopping.
!! Lowering the learning rate without adding trees leaves the model underfitted.
%% **Bagging: a crowd votes. Boosting: a relay team fixes the last runner's mistake.**
Q: What is the difference between AdaBoost, gradient boosting and XGBoost?
A: All add weak learners in sequence. AdaBoost reweights rows so the next learner focuses on earlier mistakes; it is equivalent to minimising an exponential loss. Gradient boosting fits each learner to the gradient of any differentiable loss. XGBoost is an efficient, regularised form of gradient boosting: second-order information, L1/L2 penalties on leaves, a learned default direction for missing values, and parallel split finding.
Q: Why does XGBoost use second derivatives?
A: The gradient tells it which way to move; the Hessian tells it how far. With both, it gets the best leaf value directly, $-\frac{G}{H+\lambda}$, and a formula for the gain of each split, which works for any twice-differentiable loss.
Q: When would you not use gradient boosting?
A: For images, audio and text (neural networks learn features there), when you must extrapolate a trend, when labels are very noisy, or when a simple, fully explainable model performs nearly as well.
? In gradient boosting with squared error, each new tree is trained to predict
- the original target
+ the current residuals
- the class probabilities
- random noise
= The negative gradient of ½(y − ŷ)² is y − ŷ, the residual.
? You halve the learning rate of a boosted model. To keep similar performance you should
- halve the number of trees
+ use more trees
- make the trees shallower
- remove early stopping
= Smaller steps need more of them.

=== stacking-ensembles | Voting and stacking | 2
> Combine different models. Voting averages them; stacking trains a small model to decide whom to trust, and when.
@ A film jury. Voting: everyone's score counts the same. Stacking: a chairperson has learnt that Asha is right about comedies and Ravi about thrillers.
- **Hard voting**: majority class.
- **Soft voting**: average the probabilities. Usually better, if the models are calibrated.
- **Blending**: weights learned on one held-out set.
- **Stacking**: a **meta-model** learns from the base models' predictions.

::flow Base models: forest, boosting, logistic > Out-of-fold predictions: each row predicted by models that never saw it > Meta-model: usually simple, such as logistic regression > Final prediction

## Why out-of-fold?

If base models predict rows they were trained on, their predictions look too good, and the meta-model learns to trust the worst overfitter.

## Why it helps

Errors cancel only when they differ. Three models at 80% that make *independent* mistakes give a majority vote that is right $0.8^3+3(0.8^2)(0.2)=89.6\%$ of the time. Three identical models give 80%.
!! In production, each extra model adds delay, cost and maintenance. A gain of 0.2% is rarely worth it outside competitions.
!! Combining five versions of XGBoost gives little. Mix model *families*.
%% **Different beats many.**
Q: What is ensemble learning, and what are the main types?
A: Combining several models to get a better one. Bagging trains models in parallel on resampled data to cut variance. Boosting trains them in sequence to cut bias. Stacking trains a meta-model on the predictions of different models. Voting simply averages them.
Q: Three models give 80% accuracy each. Can the ensemble be worse than 80%?
A: Yes. If their errors overlap in an unlucky way, the majority can be wrong more often than any one of them. Gains need models that are better than chance and make different mistakes, which I'd check by looking at how correlated their errors are.
? Why does stacking use out-of-fold predictions?
- To save memory
+ So the meta-model sees how base models behave on data they weren't trained on
- To make training parallel, because every fold can run on a different machine
- To balance classes
= In-sample predictions would leak labels and reward overfitting.
? Which trio is likely to make the best ensemble?
- Three identical random forests
- Three XGBoost models with the same settings and features but different random seeds
+ A linear model, gradient boosting and a neural network, all of similar accuracy
- One excellent model and two at chance level
= Different families make different mistakes, so averaging cancels more error.

=== discriminant-glm | LDA, QDA and generalised linear models | 3
> LDA models each class as a bell-shaped cloud and picks the most likely one. GLMs stretch linear regression to counts, rates and yes/no outcomes.
@ Two flocks of birds, seen from above. If both flocks have the same shape, a straight fence separates them best (LDA). If one is round and the other long, the best fence is curved (QDA).
## LDA and QDA

- **LDA**: every class is Gaussian with its own mean and a **shared** covariance. The boundary is linear.
- **QDA**: each class has its **own** covariance. The boundary is curved, but there are many more parameters.
- **Gaussian Naive Bayes**: own covariances, but diagonal (features independent within a class).

With little data, LDA's stricter assumption helps. With plenty, QDA can follow real curves.

## Fisher's view

LDA is also a way to reduce dimensions. Find the direction $w$ that pushes class means apart while keeping each class tight:

$$J(w)=\frac{(\text{distance between projected means})^2}{\text{spread within classes}},\qquad w\propto S_W^{-1}(\mu_1-\mu_2)$$

With $K$ classes you get at most $K-1$ directions. PCA ignores labels and keeps the greatest spread; LDA uses labels and keeps the best separation.

::fig lda-pca || The direction of greatest spread (PCA) can be the worst one for telling the classes apart.

## Generalised linear models

A GLM has three parts: a distribution for $y$, a linear predictor $\eta=\beta^\top x$, and a **link** joining them.

| Outcome | Distribution | Link | Name |
|---|---|---|---|
| Any number | Gaussian | identity | linear regression |
| Yes/no | Bernoulli | logit | logistic regression |
| Count | Poisson | log | Poisson regression |
| Positive, skewed | Gamma | log | claim sizes |

**Worked example.** Poisson regression of daily bike hires has $\beta_{rain}=-0.36$. Hires on rainy days are multiplied by $e^{-0.36}=0.70$: 30% fewer.
!! Poisson regression expects variance ≈ mean. When variance is much larger, use a negative binomial, or the standard errors come out too small.
%% **LDA: same shape, straight fence. QDA: own shape, curved fence.**
Q: PCA or LDA for reducing dimensions before a classifier?
A: PCA is unsupervised and keeps variance, which may have nothing to do with the classes. LDA uses labels and keeps the directions that separate them, but gives at most (classes − 1) dimensions and can overfit small samples. Without labels, or for compression, use PCA; for separation with enough labelled data, try LDA.
Q: When would you use Poisson regression rather than linear regression?
A: For counts per period, such as calls per hour. The counts can't be negative, their variance grows with the mean, and effects are often multiplicative. Exposure (different time spans) is handled with an offset, $\log(\text{time})$.
? LDA assumes that all classes share the same
- mean
+ covariance matrix
- number of samples
- prior probability
= Shared covariance makes the quadratic terms cancel, leaving a straight boundary.
? For a 4-class problem with 20 features, LDA can produce at most how many dimensions?
- 20
- 4
+ 3
- 1
= Four class means span at most a three-dimensional space: K − 1.

=== k-means | K-means clustering | 1
> Place k centres, send each point to its nearest centre, move each centre to the middle of its points. Repeat until nothing moves.
@ Three ice-cream vans on a beach. Everyone walks to the nearest van. Each van then drives to the middle of its customers. After a few rounds, no one moves.
$$\min\ \sum_{k}\sum_{x\in C_k}\|x-\mu_k\|^2$$

This is the **inertia**, or within-cluster sum of squares. Each step lowers it or leaves it unchanged, so the algorithm always stops, though perhaps at a poor local answer.

::sim kmeans

## Choosing k

- **Elbow**: plot inertia against $k$ and look for the bend. Often there is no clear bend.
- **Silhouette**: for each point, $s=\frac{b-a}{\max(a,b)}$, where $a$ is the average distance to its own cluster and $b$ to the nearest other one. Near 1 is good, 0 is on the border, negative is probably misplaced.
- **Use**: will the marketing team really run nine campaigns?

## Better starts

**k-means++** picks starting centres far apart. Also run it several times (`n_init`) and keep the lowest inertia.

## Limits

It likes round, equal-sized groups. It fails on long shapes, rings and very different densities, and one outlier can drag a centre away. **K-medoids** uses real points as centres and resists outliers. **K-modes** handles categories.

**Worked example.** Points 1, 2, 10, 11 with centres starting at 1 and 2. Round 1: {1} and {2, 10, 11}, so the centres move to 1 and 7.67. Round 2: {1, 2} and {10, 11}: centres 1.5 and 10.5. Round 3: no change. Done.
!! Inertia always falls as k grows, so "lowest inertia" would choose one cluster per point.
!! Scale features first. K-means also gives clusters even when there are none.
%% **Assign, average, again.**
::play clustering
Q: How do you choose the number of clusters?
A: Combine evidence: the elbow, the silhouette score, how stable the clusters are when I resample, and above all whether the groups are useful and can be described. For a statistical criterion I might fit a Gaussian mixture and compare BIC.
Q: Does k-means always converge, and to the best answer?
A: It always stops, because every step lowers the objective or keeps it equal and there are only finitely many assignments. But it may stop at a local optimum that depends on the start. So we use k-means++ and several restarts.
Q: What is the difference between k-means and KNN?
A: They share only the letter k. K-means is unsupervised and finds k groups. KNN is supervised and labels a point from its k nearest labelled neighbours.
? K-means minimises
+ the squared distance from points to their cluster centre
- the number of clusters
- the distance between the cluster centres themselves
- the silhouette score
= That sum is called inertia, or the within-cluster sum of squares.
? A point has average distance 2 to its own cluster and 8 to the nearest other cluster. Its silhouette is
- 0.25
- 4
+ 0.75
- −0.75
= (8 − 2) / max(2, 8) = 6/8 = 0.75.

=== other-clustering | Hierarchical clustering, DBSCAN and Gaussian mixtures | 2
> Hierarchical clustering builds a family tree. DBSCAN finds crowded areas and leaves out loners. Gaussian mixtures give each point a share in every cluster.
@ Sorting people at a party. Hierarchical: pair up the closest friends, then join pairs into groups, and so on. DBSCAN: wherever people stand shoulder to shoulder is a group; those by the window alone are "noise". Mixture: "she's 70% with the dancers, 30% with the talkers".
## Hierarchical (agglomerative)

Start with every point alone. Merge the two closest clusters. Repeat until one is left. The **dendrogram** shows all merges; cut it at any height to get clusters.

| Linkage: distance between clusters = | Tends to give |
|---|---|
| Single: closest pair | long chains |
| Complete: farthest pair | compact groups |
| Average | a compromise |
| Ward: smallest rise in variance | even, round groups |

No need to fix $k$ first, but it needs $O(n^2)$ memory, so it suits thousands of points, not millions.

## DBSCAN

Two settings: a radius $\varepsilon$ and `min_samples`. A **core point** has at least `min_samples` neighbours within $\varepsilon$. Core points that touch are joined; a **border point** is near a core point; everything else is **noise**.

✓ Any shape, finds outliers, no $k$. ✗ Struggles when densities differ (use **HDBSCAN**) and in high dimensions. Pick $\varepsilon$ from the bend of a k-distance plot.

## Gaussian mixture and EM

The data is a blend of $K$ bell-shaped clouds. **EM** alternates:

::flow E step: how much does each cloud own each point? > M step: refit each cloud's mean, covariance and weight > Repeat until the likelihood stops rising

It gives soft membership and stretched shapes. K-means is the special case with round, equal clouds and all-or-nothing membership. Choose $K$ with BIC.
!! Hierarchical merges are final. An early mistake is never undone.
!! EM can also get stuck in a local optimum, so use several starts.
%% **Tree, Crowd, Cloud**: hierarchical, DBSCAN, mixture.
Q: When would you use DBSCAN instead of k-means?
A: When clusters have odd shapes, when the data has outliers I want flagged, or when I don't know how many clusters there are: for example GPS points along roads. I'd avoid it when densities differ a lot or there are many dimensions.
Q: What is the relationship between k-means and Gaussian mixtures?
A: K-means is a limiting case of a Gaussian mixture where all clouds are round with the same tiny variance, so each point belongs fully to its nearest centre. A mixture adds soft membership, different sizes and tilted ellipses, at the cost of more parameters.
? Which algorithm labels some points as noise?
- K-means
- Hierarchical with Ward linkage
+ DBSCAN
- Gaussian mixture
= Points that aren't close to any dense region are left out on purpose.
? In EM for a Gaussian mixture, the E step computes
- new means and covariances for every cluster
+ the probability that each cluster produced each point
- the number of clusters
- the learning rate
= E for expectation: the responsibilities. The M step then updates the parameters.

=== pca | Principal component analysis | 1
> Turn the axes so that the first points along the greatest spread, the second along the next greatest, and so on. Then drop the ones that hardly vary.
@ Photograph a teapot. From the side you see spout, handle and lid. From above, just a circle. PCA finds the angle that shows the most.
::sim pca

## Steps

::flow Centre: subtract the mean (scale too, if units differ) > Covariance matrix > Eigenvectors: sorted by eigenvalue > Keep the top k > Project: multiply the data by them

- An eigen**vector** is a direction (a principal component).
- Its eigen**value** is the variance along it.
- **Explained variance ratio** $=\lambda_i/\sum\lambda$. Keep enough components for, say, 95%, or look for a bend in the scree plot.

**Worked example.** Eigenvalues 4, 1.5, 0.4, 0.1 add up to 6. The first explains 67%, the first two 92%, the first three 98%.

```python
from sklearn.datasets import load_digits
from sklearn.decomposition import PCA
from sklearn.preprocessing import StandardScaler
X = load_digits().data
pca = PCA(n_components=0.95).fit(StandardScaler().fit_transform(X))
print(X.shape[1], "->", pca.n_components_)   # 64 -> 40
```

## Good for

Faster training, removing correlation, plotting in 2D, removing noise, compression.

## Not good for

Interpretation (each component mixes all features), curved structure, and separating classes: the direction with the most spread may not be the useful one.
!! Skipping the scaling lets the feature with the biggest units become component 1 all by itself.
!! PCA isn't feature selection: you still need every original feature to compute the components.
!! Fit PCA on the training set only.
%% **Centre, spread, spin, keep.** Eigenvector = direction, eigenvalue = importance.
Q: Explain PCA to a non-technical person.
A: "We have 50 numbers for each customer, and many say nearly the same thing. PCA makes a few new summary scores, chosen to keep as much of the difference between customers as possible. We might keep 5 scores and lose only 5% of the information."
Q: Derive the first principal component.
A: We want a unit vector $w$ that maximises the variance of the projection, $w^\top S w$, with $w^\top w=1$. The Lagrangian is $w^\top Sw-\lambda(w^\top w-1)$. Setting the derivative to zero gives $Sw=\lambda w$: an eigenvector. The variance is then $w^\top Sw=\lambda$, so we take the one with the largest eigenvalue.
Q: Does PCA help to prevent overfitting?
A: Sometimes, by reducing dimensions, but it ignores the target, so it can throw away a small-variance direction that mattered. Regularisation is usually the better first tool.
? Principal components are always
- correlated
+ orthogonal to each other
- parallel to the original axes
- equal in variance
= Eigenvectors of a symmetric matrix are orthogonal, so the new features are uncorrelated.
? Eigenvalues are 5, 3 and 2. How much variance do the first two components explain?
- 50%
- 62.5%
+ 80%
- 100%
= (5 + 3) / 10 = 80%.

=== tsne-umap | t-SNE and UMAP | 2
> Both draw high-dimensional data on a flat page so that close neighbours stay close. Trust the neighbourhoods, not the distances between far-off clusters.
@ Flattening a globe into a map. You can keep neighbouring countries together, but some far distances must stretch. No flat map gets everything right.
**t-SNE** turns distances into probabilities of being neighbours, in the original space (Gaussian) and on the page (Student t). It then moves the points until the two sets of probabilities agree, by minimising KL divergence. The heavy tail of the t distribution gives clusters room to spread out.

**UMAP** builds a graph of nearest neighbours and lays it out. It is faster, scales to millions of points, keeps a little more of the overall layout, and can place new points.

| | PCA | t-SNE | UMAP |
|---|---|---|---|
| Kind | linear | non-linear | non-linear |
| Keeps | global spread | local neighbours | local, some global |
| New data? | yes | no (not directly) | yes |
| Same picture each time? | yes | depends on seed | depends on seed |
| Use | features, compression | plots | plots, sometimes features |

The main knob: **perplexity** (5–50) in t-SNE and `n_neighbors` in UMAP. Small values show fine detail, large ones the bigger picture.
!! Cluster **sizes** and the **gaps** between them in a t-SNE plot mean little.
!! t-SNE can show clusters in pure noise. Try several settings and seeds, and confirm in the original space.
%% **PCA for the shape, t-SNE for the neighbours, UMAP for both, fast.**
::play embedding-map
Q: Can you use t-SNE output as features for a classifier?
A: It's a poor idea. Standard t-SNE has no way to place new points, changes with the seed, and distorts distances. Use PCA or UMAP if you need reusable features.
Q: Why do people often run PCA before t-SNE?
A: Reducing to about 30–50 dimensions first removes noise and makes the neighbour search much faster, while hardly changing the neighbours.
? In a t-SNE plot, two clusters appear very far apart. You can conclude that
- they are very different in the original space
+ little for sure: distances between clusters aren't reliable
- one of them is an outlier
- perplexity was too high
= t-SNE preserves who your neighbours are, not how far away strangers are.
? Which method is linear?
+ PCA
- t-SNE
- UMAP
- None of them
= PCA only rotates and projects. The other two bend the space.

=== anomaly-detection | Anomaly detection | 2
> Learn what normal looks like, then flag what doesn't fit.
@ A shopkeeper who has served the same street for 20 years notices a stranger at once. She never studied "strangers". She knows the regulars.
| Method | Idea | Good when |
|---|---|---|
| z-score, IQR | far from the centre | one variable |
| Gaussian model | low probability density | few, bell-shaped features |
| Isolation forest | odd points are easy to separate with random cuts | tables; a good default |
| Local outlier factor | less dense than its neighbours | clusters of different density |
| One-class SVM | draw a boundary around normal | small, clean data |
| Autoencoder | reconstructs normal well, odd things badly | images, signals |

::fig isolation || Random cuts: the lonely point is boxed in after two cuts. A point in the crowd needs many.

**Isolation forest**: pick a random feature and a random cut, again and again. The shorter the average path to isolate a point, the more anomalous it is.

## Anomaly detection or classification?

Use supervised classification when you have plenty of labelled bad cases and future ones look similar (spam). Use anomaly detection when bad cases are very few, or always new (machine failure, new fraud tricks).

**Worked example.** An engine's temperature is normally $80\pm5$. A reading of 100 has $z=4$. Under a normal distribution, a value that far out in either direction occurs about 6 times in 100,000.
!! With almost no labels, judge with **precision at k**: of the 50 most suspicious cases, how many were real?
!! Anomaly means *unusual*, not *bad*. A record sales day is an anomaly too.
%% **Know normal well, and the strange stands out.**
::play anomaly
Q: How would you detect fraud when you have almost no labelled fraud?
A: Start with rules from experts and an isolation forest on behaviour features (amount compared with the user's usual, new device, speed between locations). Send the top cases to reviewers. Their decisions become labels, and once there are a few hundred, train a supervised model alongside. Track precision at the number of cases the team can review.
Q: How does an isolation forest work?
A: It builds many trees with random features and random split values. Odd points are separated from the rest after few splits, normal ones after many. The average path length over trees is turned into a score between 0 and 1. It needs no distances, so it is fast and scales well.
? In an isolation forest, an anomaly has
+ a short average path length
- a long average path length
- the highest feature values
- zero depth in all trees
= Few random cuts are enough to separate a point that has no close neighbours.
? You have 200,000 normal emails and 60,000 spam emails, all labelled. You should use
- anomaly detection
+ supervised classification
- k-means
- PCA
= With plenty of labelled examples of both classes, learn the boundary directly.

=== recommenders | Recommender systems | 1
> Recommend what similar people liked (collaborative filtering), or items like those you enjoyed (content-based). Real systems mix both.
@ A good bookseller uses two tricks. "People who bought this also loved that one." And: "You like sea stories? Here's another sea story."
| | Collaborative | Content-based |
|---|---|---|
| Uses | who liked what | features of items and users |
| Strength | finds surprises, needs no item details | works for new items |
| Weakness | **cold start**: new users and items have no history | keeps offering more of the same |

## Matrix factorisation

The user × item table is mostly empty. Approximate it with short vectors:

$$\hat r_{ui}=\mu+b_u+b_i+p_u^\top q_i$$

$p_u$ is the user's taste and $q_i$ the item's character. $\mu$ is the average rating; $b_u$ and $b_i$ say how generous the user is and how popular the item is. Learn them with SGD, or with **alternating least squares**: fix the users and solve for the items, then swap.

**Worked example.** User $(0.9,0.1)$ for (action, romance). Film A $(1,0)$: score 0.9. Film B $(0,1)$: score 0.1. Recommend A.

## How big platforms do it

::flow Millions of items > Retrieval: two-tower model and vector search pick about 500 > Ranking: a heavier model scores them on clicks, watch time > Re-ranking: variety, freshness, rules > The 10 you see

## Implicit feedback

Few people rate, but everyone clicks. No click doesn't mean dislike: perhaps they never saw it. Sample negatives with care.

## Judging it

**Precision@k**, **recall@k**, **MAP**, and **NDCG@k**, which gives more credit to good items near the top. Then A/B test real engagement, along with variety and the share of the catalogue shown.

## Association rules

"People who buy bread and butter also buy jam." **Support**: how often the set occurs. **Confidence**: $P(\text{jam}\mid\text{bread, butter})$. **Lift**: confidence ÷ how often jam is bought anyway; above 1 is a real link. **Apriori** speeds up the search: if a set is rare, every larger set containing it is rare too.
!! Offline scores favour items the old system showed. Only an online test tells you if the new one is better.
!! **Popularity bias** and **feedback loops**: what you show gets clicked, so you show it more. Keep some exploration.
%% **Similar people or similar things.** Retrieve many, rank a few.
::play recommender
Q: How do you handle the cold-start problem?
A: New user: ask for a few favourites at sign-up, use location or device, show popular and varied items, and learn fast from the first clicks. New item: use its content (text, image, category) to place it near similar items, and give it a little guaranteed exposure, for example with a bandit.
Q: "People who bought this also bought…" comes from which kind of algorithm?
A: Item-to-item collaborative filtering: two items are similar if the same customers bought both. It can be computed in advance, and scales better than comparing users.
Q: The rules {banana, apple} → {grape} and {apple, orange} → {grape} are both frequent. What else must be frequent?
A: Every subset of a frequent itemset is frequent, by the Apriori property. {banana, apple, grape} is frequent, so {grape, apple}, {banana, grape} and {banana, apple} must be too. It doesn't mean that {banana, apple, grape, orange} is.
? Lift of 1 for a rule A → B means
- B always follows A
+ A and B are bought independently of each other
- A and B are never bought together
- the rule is very strong and worth using
= Knowing A doesn't change the chance of B at all.
? Which metric rewards placing the best items at the very top?
- Accuracy
- RMSE
+ NDCG
- Recall
= Its credit shrinks with position, so order matters.

=== reinforcement-learning | Reinforcement learning basics | 2
> An agent tries actions, collects rewards, and learns which behaviour pays off in the long run.
@ Teaching a dog to sit. You don't explain. It tries things, gets a biscuit for the right one, and does it more often. The tricky part: which of its last ten movements earned the biscuit?
::flow State: what I see > Action: what I do > Reward: what I get > New state: and around again

- **Policy** $\pi(s)$: which action to take in each state.
- **Return**: total future reward, discounted: $r_1+\gamma r_2+\gamma^2r_3+\dots$ with $0\le\gamma<1$.
- **Value** $V(s)$: expected return from a state. **Q-value** $Q(s,a)$: expected return after taking action $a$ there.

## The Bellman equation

$$Q(s,a)=R(s)+\gamma\,\max_{a'}Q(s',a')$$

In words: what I get now, plus the best I can do from where I land.

**Worked example.** $\gamma=0.9$, and a prize of 100 is three steps away with nothing on the way. It is worth $0.9^3\times100=72.9$ today.

## Explore or exploit?

Always choosing your favourite restaurant means never finding a better one. **ε-greedy**: with probability ε, try something random; lower ε over time. For simple choices without states, use bandit methods such as **UCB** and **Thompson sampling**.

## Families

| Family | Learns | Examples |
|---|---|---|
| Value-based | Q, then act greedily | Q-learning, DQN |
| Policy-based | the policy directly | REINFORCE, PPO |
| Actor–critic | both | A2C, SAC |
| Model-based | how the world works, then plans | AlphaZero |

**DQN** uses a neural network for Q, stabilised by a **replay buffer** (learn from shuffled past steps) and a **target network** (a slow copy that keeps the goal still).

**On-policy** methods (SARSA, PPO) learn from their own current behaviour. **Off-policy** methods (Q-learning, DQN) can learn from old or other people's data.
!! **Reward hacking**: a boat-racing agent learned to circle and collect bonus points for ever instead of finishing. You get what you reward.
%% **State, Action, Reward, repeat.** γ = patience.
::play gridworld, cartpole, bandits
Q: How is reinforcement learning different from supervised learning?
A: Nobody supplies the right action; there is only a reward, often delayed. The agent's own choices decide what data it sees, so it must explore. And its decisions affect the future, so it optimises long-run reward rather than each prediction.
Q: What does the discount factor do?
A: It sets how much future rewards count. Near 0, the agent is short-sighted; near 1, it plans far ahead. It also keeps infinite sums finite. Roughly, it looks $1/(1-\gamma)$ steps ahead: about 10 steps for 0.9 and 100 for 0.99.
? A reward of 50 arrives in 2 steps, with γ = 0.8. Its value now is
- 50
- 40
+ 32
- 10
= 0.8² × 50 = 32.
? Why does DQN use a replay buffer?
- To store the best policy found so far during training
+ To break the correlation between consecutive experiences
- To increase the reward
- To avoid neural networks
= Training on shuffled past steps looks more like independent data, so learning is stabler.

=== search-planning | Classical AI: search, heuristics and games | 3
> Many problems are a map of states. Uninformed search explores blindly; A* uses an honest guess of the distance left to explore far less.
@ Finding your way in a strange city. Breadth-first: check every street one block away, then two blocks. Depth-first: follow one road to its end. A*: always prefer the road that is short so far *and* points at the tower you can see.
| Algorithm | Expands | Finds the shortest path? |
|---|---|---|
| Breadth-first | the shallowest | yes, if all steps cost the same |
| Depth-first | the deepest | no, but uses little memory |
| Uniform cost (Dijkstra) | the cheapest so far, $g$ | yes |
| Greedy best-first | the closest-looking, $h$ | no |
| **A\*** | lowest $f=g+h$ | yes, if $h$ is admissible |

$g(n)$ is the cost so far. $h(n)$ is the **heuristic**, a guess of the cost still to go. It is **admissible** if it never overestimates. Straight-line distance is admissible for roads, because no road is shorter. If it is also **consistent** ($h(a)\le\text{cost}(a,b)+h(b)$), A* never needs to revisit a state.

**Worked example.** Two routes: via P with $g=5,h=6$, so $f=11$; via Q with $g=7,h=2$, so $f=9$. A* explores Q first, although P is cheaper so far.

## Games: minimax

You pick the move with the best outcome, assuming the opponent picks the worst for you. **Alpha–beta pruning** skips branches that can't change the decision; with good move order, it can search about twice as deep. **Monte Carlo tree search** plays many simulated games instead; it was part of AlphaGo.

## Constraint problems

Sudoku and timetables: variables, allowed values, rules. Solve by **backtracking**, choosing the variable with the fewest options left, and crossing out values that no longer fit.

## Local search

When only the final state matters: **hill climbing** (always go up; gets stuck), **simulated annealing** (sometimes accept a worse step, less often as it "cools"), **genetic algorithms** (mix and mutate good answers).

Logic languages such as **Prolog** solve by search too: you state facts and rules, and it backtracks through them to answer a query.
!! A heuristic that overestimates may make A* faster, but it can then miss the best path.
%% **f = g + h**: **g**one so far + **h**ope to go.
Q: What makes a heuristic good for A*?
A: It must be admissible for the answer to be optimal, and as close to the true remaining cost as possible to expand few states. $h=0$ gives Dijkstra; a perfect $h$ walks straight to the goal. It must also be cheap to compute. A common recipe is to relax the rules: for the sliding puzzle, let tiles pass through each other, which gives the Manhattan distance.
Q: BFS or DFS?
A: BFS finds the fewest-step path, but memory grows with the width of the frontier. DFS needs memory only for the current path, but can wander deep and miss short answers. Iterative deepening combines them: DFS with a growing depth limit.
? A* with h(n) = 0 for every state behaves like
- Greedy search
+ Dijkstra's algorithm
- Depth-first search
- Hill climbing
= With no estimate of the remaining cost, only the cost so far matters.
? In the f = g + h of A*, an admissible h must
- be larger than the true cost
+ never exceed the true remaining cost
- equal zero at the start
- be a whole number
= Never overestimating guarantees that the first time the goal is chosen, its path is the cheapest.
