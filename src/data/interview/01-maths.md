# Mathematics for machine learning
icon: sigma
color: #7440c4
group: Maths and statistics
blurb: Vectors, matrices, derivatives and entropy, with the picture behind each formula.
why: Interviewers rarely ask for long proofs. They check that you know what a dot product, an eigenvector or a gradient means, and where it appears in a model.

=== vectors-dot-products | Vectors, dot products and norms | 1
> A vector is an arrow, or a list of numbers. The dot product measures how much two arrows point the same way, and a norm measures how long an arrow is.
@ Two people push a car. If both push forwards, their effort adds up. If one pushes sideways, that push is wasted. The dot product counts only the shared direction.
In machine learning one row of data is a vector: a house might be `[area, rooms, age]`. Comparing two rows means comparing two arrows.

## The dot product, two ways

$$a \cdot b = \sum_i a_i b_i = \|a\|\,\|b\|\cos\theta$$

The left side is how a computer works it out. The right side is what it means. Both give the same number.

- Positive: the arrows point roughly the same way.
- Zero: they are at right angles, or **orthogonal**.
- Negative: they point in opposing directions.

::sim dot

## Norms: how big is a vector?

| Norm | Formula | Think of it as | Where you meet it |
|---|---|---|---|
| L1 | $\sum_i \lvert x_i\rvert$ | walking along city blocks | Lasso, MAE |
| L2 | $\sqrt{\sum_i x_i^2}$ | flying in a straight line | Ridge, Euclidean distance |
| L∞ | $\max_i \lvert x_i\rvert$ | the longest single side | worst-case error |

## Cosine similarity

Divide the dot product by both lengths and only the angle is left:

$$\cos\theta = \frac{a\cdot b}{\|a\|\,\|b\|}$$

A long article and a short one about cricket point the same way, even though their word counts differ. That is why text search uses cosine.

**Worked example.** Let $a=(3,4)$ and $b=(4,3)$. The dot product is $12+12=24$. Both lengths are 5. So the cosine is $24/25=0.96$: nearly the same direction.
!! A large dot product does not prove two vectors are similar. One of them may just be long. Normalise first if you care only about direction.
!! If vectors already have length 1, dot product and cosine give the same ranking, so use the cheaper dot product.
%% Dot = **D**irection **O**verlap **T**otal. Cosine is the dot product with length removed.
::play word-vectors
Q: When would you use cosine similarity instead of Euclidean distance?
A: Use cosine when direction matters and size does not, as with text embeddings or word counts, where a longer document should not look "further away". Use Euclidean when size carries meaning, such as physical coordinates or scaled measurements. For unit-length vectors the two agree on ranking, because $\|a-b\|^2 = 2 - 2\cos\theta$.
Q: What does it mean for two feature vectors to be orthogonal?
A: Their dot product is zero, so moving along one says nothing about moving along the other. For features that have been centred (mean subtracted), orthogonal means uncorrelated.
? What is the dot product of (1, 2, 3) and (4, 0, −1)?
- 7
+ 1
- 4
- −1
= Multiply matching entries and add: 4 + 0 − 3 = 1.
? Two embeddings each have length 1 and a dot product of 0. What does that say?
+ They are at right angles, so they share no direction
- They are identical
- They point in opposite directions
- One of the two must be the zero vector, with no direction
= With unit length, the dot product is the cosine. A cosine of 0 means a 90° angle. Opposite directions would give −1.

=== matrices | Matrices, rank and inverses | 1
> A matrix is a machine that moves space: it stretches, rotates or flattens every vector you feed it. Rank tells you how many dimensions survive.
@ Shine a torch on a 3D toy and look at its shadow. The shadow is flat: one dimension is lost, and no trick can rebuild the toy from it. A low-rank matrix does the same to data.
Multiplying a matrix by a vector gives a new vector. The **columns** of the matrix tell you where the basic arrows $(1,0)$ and $(0,1)$ land. Everything else follows.

::sim matrix2

## Multiplying matrices

An $m\times n$ matrix times an $n\times p$ matrix gives $m\times p$. The inner sizes must match. Entry $(i,j)$ is the dot product of row $i$ of the first and column $j$ of the second. Order matters: $AB$ is usually not $BA$.

A neural network layer is exactly this: a batch of 32 rows with 10 features, times a $10\times 64$ weight matrix, gives $32\times 64$.

## Rank, determinant and inverse

- **Rank** is the number of truly independent columns.
- **Determinant** (square matrices) is how much area or volume is scaled. Zero means space was flattened.
- **Inverse** $A^{-1}$ undoes $A$. It exists only for a square matrix of full rank, that is, with a non-zero determinant.

::fig rank || Full rank keeps the plane. Rank 1 squashes it onto a line, and different points land on the same spot.

**Worked example.** For $A=\begin{pmatrix}2&1\\4&2\end{pmatrix}$ the determinant is $2\cdot2-1\cdot4=0$. Column 1 is twice column 2, so the rank is 1 and there is no inverse.

## Why it matters in regression

Linear regression solves $\hat\beta=(X^\top X)^{-1}X^\top y$. If two features are copies of each other, $X^\top X$ loses rank and cannot be inverted. That is **perfect multicollinearity**. Dropping a column, or adding a small amount to the diagonal (ridge), fixes it.

## Special matrices worth knowing

| Name | Meaning | Example |
|---|---|---|
| Symmetric | $A=A^\top$ | any covariance matrix |
| Orthogonal | $Q^\top Q=I$; keeps lengths and angles | rotations |
| Positive definite | $x^\top A x>0$ for every $x\ne0$ | a bowl-shaped loss |
| Diagonal | only scales each axis | feature scaling |
!! In code, avoid computing an inverse. `np.linalg.solve(A, b)` is faster and more accurate than `inv(A) @ b`.
!! More rows than columns does not guarantee full rank. Duplicate or derived columns still break it.
%% Columns say **where the axes land**. Determinant says **how much area is left**. Rank says **how many dimensions are left**.
Q: What happens to linear regression if two columns are perfectly correlated?
A: $X^\top X$ is singular, so there is no unique solution: weight can be moved from one column to the other without changing predictions. Software either fails, drops a column, or uses a pseudo-inverse. Fix it by removing one column, combining them, or adding an L2 penalty.
Q: What is the shape of the result when you multiply a 100×20 matrix by a 20×5 matrix, and roughly how much work is it?
A: The result is 100×5. Each of the 500 entries needs 20 multiply-adds, so about 10,000 in total. In general it is $m\cdot n\cdot p$.
Q: What does a positive definite Hessian tell you?
A: The surface curves upwards in every direction at that point. If the gradient is also zero, the point is a local minimum.
? Which statement about a square matrix with determinant 0 is true?
- It can be inverted
+ It squashes space into fewer dimensions
- All its entries are 0
- It must be symmetric, with real eigenvalues only
= Zero determinant means zero area or volume is left, so at least one dimension was lost and the action can't be undone.
? A batch of 64 images, each flattened to 784 numbers, passes through a layer with 128 units. What shape is the weight matrix (inputs × outputs)?
- 64 × 128
- 128 × 64
+ 784 × 128
- 784 × 64
= The batch size never appears in the weights. (64×784)(784×128) = 64×128.

=== eigen-svd | Eigenvectors and SVD | 2
> An eigenvector is a direction a matrix does not turn, only stretches. SVD breaks any matrix into rotate, stretch, rotate, and it works for every shape.
@ Spin a globe. Every point moves except those on the axis. The axis is an eigenvector of the spin, with eigenvalue 1.
$$A v = \lambda v$$

$v$ is the eigenvector and $\lambda$ the eigenvalue: how much that direction is stretched. A negative value flips it.

**Worked example.** For $A=\begin{pmatrix}2&1\\1&2\end{pmatrix}$, solve $\det(A-\lambda I)=0$: $(2-\lambda)^2-1=0$, so $\lambda=3$ or $1$. The eigenvectors are $(1,1)$ and $(1,-1)$. Check: $A(1,1)=(3,3)=3\,(1,1)$. ✓

Two quick checks: the eigenvalues add up to the **trace** (here $4$) and multiply to the **determinant** (here $3$).

## Singular value decomposition

$$A = U\Sigma V^\top$$

::flow Vᵀ: rotate the input > Σ: stretch along the axes > U: rotate to the output || Every matrix, of any shape, is these three simple moves in a row.

The numbers on the diagonal of $\Sigma$ are the **singular values**, largest first. Keep only the top $k$ and you get the best rank-$k$ approximation of $A$ (the Eckart–Young theorem).

## Where you will see them

- **PCA**: eigenvectors of the covariance matrix are the directions of greatest spread. In practice PCA is computed with SVD on centred data.
- **Recommenders**: a big user × film table is approximated by two thin matrices.
- **LoRA**: a fine-tuning update is assumed to have low rank, so it is stored as two thin matrices.
- **PageRank**: the ranking is the eigenvector with eigenvalue 1.

```python
import numpy as np
A = np.array([[2., 1.], [1., 2.]])
vals, vecs = np.linalg.eigh(A)      # eigh: for symmetric matrices
assert np.allclose(sorted(vals), [1, 3])
U, s, Vt = np.linalg.svd(np.random.rand(5, 3), full_matrices=False)
print(U.shape, s.shape, Vt.shape)   # (5, 3) (3,) (3, 3)
```
!! Eigen-decomposition needs a square matrix. SVD does not. Data tables are rarely square, which is why SVD is the everyday tool.
!! PCA on data that was not centred finds the direction of the mean, not the direction of greatest spread.
%% Eigen = "**own**" in German: the matrix's own directions. SVD = **spin, stretch, spin**.
::play embedding-map
Q: How are SVD and PCA related?
A: Centre the data matrix $X$ and take $X=U\Sigma V^\top$. The columns of $V$ are the principal directions, and $\sigma_i^2/(n-1)$ is the variance along each one. It gives the same answer as eigen-decomposing the covariance matrix, but is more stable numerically because $X^\top X$ is never formed.
Q: What does a zero eigenvalue mean?
A: Some direction is crushed to nothing. The matrix is singular: no inverse, determinant zero, and at least one column depends on the others.
Q: Find the eigenvalues of a triangular matrix.
A: They are simply the diagonal entries, because $\det(A-\lambda I)$ is the product of (diagonal − λ).
? A 2×2 matrix has trace 7 and determinant 10. What are its eigenvalues?
+ 2 and 5
- 1 and 10
- 3 and 4
- 7 and 10
= They must add to 7 and multiply to 10: 2 and 5.
? Why is SVD preferred over eigen-decomposition for a 10,000 × 50 data table?
- It always gives sparse results
- It needs no floating point
+ It works on matrices that are not square
- It removes outliers
= Eigen-decomposition is defined only for square matrices.

=== derivatives-chain-rule | Derivatives, gradients and the chain rule | 1
> A derivative says how fast the output moves when you nudge the input. A gradient collects one such number per input, and points in the steepest uphill direction.
@ You are on a hillside in thick fog. You can't see the valley, but your feet feel the slope. Step downhill, again and again, and you arrive. That is how models learn.
## Derivatives you should know by heart

| Function | Derivative |
|---|---|
| $x^n$ | $n x^{n-1}$ |
| $e^x$ | $e^x$ |
| $\ln x$ | $1/x$ |
| sigmoid $\sigma(x)$ | $\sigma(x)(1-\sigma(x))$ |
| $\tanh x$ | $1-\tanh^2 x$ |
| ReLU $\max(0,x)$ | 0 if $x<0$, 1 if $x>0$ |

## The gradient

For $f(x,y)=x^2+3y$, treat the other variable as a constant each time:

$$\nabla f = \left(\frac{\partial f}{\partial x},\frac{\partial f}{\partial y}\right) = (2x,\ 3)$$

It points uphill, so to reduce a loss we step along $-\nabla f$.

## The chain rule

If $y$ depends on $u$ and $u$ depends on $x$, multiply the rates:

$$\frac{dy}{dx}=\frac{dy}{du}\cdot\frac{du}{dx}$$

If a car goes twice as fast as a bike and the bike goes three times as fast as a walker, the car is six times as fast as the walker. Backpropagation is this rule, applied layer by layer.

**Worked example.** Differentiate $L=(wx-y)^2$ with respect to $w$. Outer: $2(wx-y)$. Inner: $x$. So $\frac{dL}{dw}=2x(wx-y)$. With $w=1,x=2,y=5$ this is $2\cdot2\cdot(2-5)=-12$. Negative slope means raising $w$ lowers the loss.

## Gradient, Jacobian, Hessian

- **Gradient**: many inputs, one output. A vector.
- **Jacobian**: many inputs, many outputs. A matrix of first derivatives.
- **Hessian**: second derivatives of one output. A matrix that describes curvature.
!! ReLU has no derivative at exactly 0. Libraries just pick 0 there, and it causes no trouble in practice.
!! The gradient gives a direction and a local slope, not the distance to the minimum. That is why we need a learning rate.
%% Chain rule: **outside times inside**. Differentiate the outer layer, then multiply by the inner one.
Q: Show that the derivative of the sigmoid is σ(1−σ), and say why it matters.
A: Write $\sigma=(1+e^{-x})^{-1}$. Then $\sigma'=(1+e^{-x})^{-2}e^{-x}=\sigma\cdot\frac{e^{-x}}{1+e^{-x}}=\sigma(1-\sigma)$. Its largest value is 0.25, at $x=0$. Multiply many such factors through a deep network and the gradient shrinks towards zero: the **vanishing gradient** problem.
Q: What is the difference between the gradient and the Hessian, and why don't we use the Hessian for neural networks?
A: The gradient holds first derivatives (slope); the Hessian holds second derivatives (curvature). For $n$ parameters the Hessian has $n^2$ entries. With a million parameters that is a trillion numbers, so methods like Adam only approximate curvature cheaply.
? What is the derivative of (3x + 1)² at x = 1?
- 8
+ 24
- 16
- 6
= Outside: 2(3x+1) = 8. Inside: 3. Multiply to get 24.
? The gradient of the loss at the current weights is (4, −2). Gradient descent will change the weights by
+ decreasing the first and increasing the second
- increasing the first and decreasing the second
- increasing both
- decreasing both
= Descent moves against the gradient, so each weight moves opposite to the sign of its slope.

=== gradient-descent | Gradient descent and convexity | 1
> Gradient descent repeats one move: step against the slope. The learning rate sets the size of the step, and convexity decides whether the first valley you find is the best one.
@ A ball in a smooth bowl always rolls to the same lowest point. That is a convex loss. A ball in an egg box stops in whichever dip is nearest. That is a non-convex loss.
$$w \leftarrow w - \eta\,\nabla L(w)$$

$\eta$ is the **learning rate**.

::plot x=-3..3 y=0..9 xl="weight" yl="Loss" | x**2 "convex: one valley" | 0.35*x**4-2.2*x**2+0.6*x+4.6 "non-convex: two valleys" || In a convex loss, any local minimum is the global one.

## Three flavours

| Type | Data per step | Good | Bad |
|---|---|---|---|
| Batch | all rows | smooth, exact gradient | slow, needs memory |
| Stochastic (SGD) | one row | fast, noise can escape poor spots | jumpy |
| Mini-batch | 32 to 512 rows | uses the GPU well; the usual choice | one more setting to tune |

One **epoch** is one full pass over the data. With 10,000 rows and a batch of 100, an epoch has 100 **iterations**.

## What makes a loss convex?

A line drawn between any two points on the curve never dips below it. For smooth functions, the second derivative is never negative (or the Hessian is positive semi-definite). Linear regression, logistic regression and SVMs have convex losses. Neural networks do not.

**Worked example.** Minimise $L=w^2$ from $w=4$ with $\eta=0.1$. The slope is $2w=8$, so $w=4-0.8=3.2$, then $2.56$, then $2.048$. Each step multiplies $w$ by $0.8$. With $\eta=1.1$ each step multiplies it by $-1.2$, and it flies away.
!! In high dimensions the usual obstacle is not a bad local minimum but a **saddle point**: flat, going up one way and down another.
!! Features on very different scales turn the bowl into a long narrow ditch, and descent zig-zags. Scale features first.
%% Too **small** a rate: a snail. Too **large**: a kangaroo that jumps out of the valley.
::play optimisers
Q: How do you tell from the training curve that the learning rate is wrong?
A: Loss that grows, turns into NaN or bounces: too high. Loss that falls very slowly in a straight line: too low. Loss that drops fast and then sticks at a high value: often slightly too high, so decay it. A common method is to try values spaced by factors of 3 or 10 and pick the largest that still falls smoothly.
Q: Why does mini-batch gradient descent often work better than full-batch for neural networks?
A: It makes many updates per epoch, fits the hardware, and its noisy gradient can shake the model off saddle points and sharp minima. The gradient is still right on average, because a random batch gives an unbiased estimate.
Q: Does gradient descent always find the global minimum?
A: Only for convex losses, with a suitable learning rate. For non-convex losses it finds some point with a near-zero gradient. Large neural networks still do well because many of those points have similarly low loss.
? You have 50,000 rows and a batch size of 250. How many updates happen in 4 epochs?
- 200
+ 800
- 1,000
- 50,000
= 50,000 / 250 = 200 updates per epoch, times 4.
? Which of these has a non-convex training loss?
- Linear regression with squared error
- Logistic regression with log loss
+ A neural network with one hidden layer
- Ridge regression
= A hidden layer with a non-linear activation makes the loss non-convex. The other three have one global minimum.

=== constrained-optimisation | Constraints, Lagrange multipliers and Newton's method | 3
> To optimise with a rule attached, fold the rule into the objective with a multiplier. The multiplier then tells you how much that rule is costing you.
@ You want the highest point on a hill, but must stay on a footpath. At the best spot, the path runs level: it neither climbs nor falls. There, the hill's slope points straight across the path.
To minimise $f(x)$ subject to $g(x)=0$, build the **Lagrangian** and set its derivatives to zero:

$$\mathcal{L}(x,\lambda)=f(x)+\lambda\,g(x)$$

At the answer, $\nabla f=-\lambda\nabla g$: the two gradients are parallel.

**Worked example.** Maximise the area $xy$ of a rectangle with $x+y=10$. $\mathcal{L}=xy+\lambda(10-x-y)$. Setting derivatives to zero gives $y=\lambda$ and $x=\lambda$, so $x=y=5$ and the area is 25. Here $\lambda=5$: one extra unit of $x+y$ would add about 5 to the area.

## Inequalities: the KKT conditions

With $g(x)\le 0$, the **KKT** conditions add two ideas: $\lambda\ge0$, and $\lambda\,g(x)=0$ (**complementary slackness**). In words: either a constraint is tight, or its multiplier is zero.

This is the heart of the SVM. Only points sitting on the margin have a non-zero multiplier, and those are the support vectors.

## Newton's method

Gradient descent knows the slope. Newton's method also uses the curvature:

$$w \leftarrow w - H^{-1}\nabla L$$

It reaches the bottom of a quadratic bowl in one step, but needs the Hessian, which costs $O(n^2)$ memory and $O(n^3)$ time. Quasi-Newton methods such as L-BFGS estimate it instead.
!! Ridge and lasso can be read two ways: a penalty added to the loss, or a hard budget on the size of the weights. The Lagrangian is the bridge between the two.
%% **Lambda is the price** of a constraint. If the constraint isn't biting, the price is zero.
Q: Where do Lagrange multipliers appear in machine learning?
A: In the SVM dual, in deriving PCA (maximise $w^\top S w$ with $\|w\|=1$ gives $Sw=\lambda w$), in maximum-entropy models, and in the link between a penalty and a budget in ridge and lasso.
Q: Why is Newton's method rare in deep learning?
A: The Hessian is far too large to store or invert, mini-batch noise makes curvature estimates poor, and the loss is non-convex, so Newton steps may head for saddle points. L-BFGS works well for small convex problems such as logistic regression.
? In an SVM solution, a training point has multiplier λ = 0. What does that mean?
- It is misclassified, so it was ignored in training
- It is a support vector
+ It could be removed without changing the boundary
- It lies on the margin
= By complementary slackness, a zero multiplier means that point's constraint isn't active, so it doesn't shape the boundary.
? How many Newton steps does it take to minimise a quadratic function exactly?
+ One
- Two
- It depends on the learning rate
- It never gets there exactly
= Newton's method models the function as a quadratic. If it really is one, the first step lands on the minimum.

=== information-theory | Entropy, cross-entropy and KL divergence | 1
> Entropy is average surprise. Cross-entropy is the surprise you feel when you trust the wrong forecast. KL divergence is the extra surprise caused by being wrong.
@ In a city where it is sunny every day, a weather report tells you nothing: entropy is zero. Where it is a coin toss between rain and sun, every report is news: entropy is at its highest.
## Surprise and entropy

An event with probability $p$ carries surprise $-\log p$. Rare events surprise more. Entropy is the average:

$$H(p)=-\sum_i p_i\log p_i$$

With log base 2 the unit is **bits**; with the natural log it is **nats**.

::plot x=0..1 y=0..1.1 xl="probability of heads" yl="Entropy (bits)" | -(x*log2(x)+(1-x)*log2(1-x)) "entropy of a coin" || Uncertainty is highest at 50/50, and zero when the result is certain.

**Worked example.** A fair coin: $-\left(\tfrac12\log_2\tfrac12+\tfrac12\log_2\tfrac12\right)=1$ bit. A 90/10 coin: about $0.469$ bits.

## Cross-entropy: the loss for classification

$$H(p,q)=-\sum_i p_i\log q_i$$

$p$ is the truth and $q$ is the model. With one correct class it collapses to $-\log q_{\text{correct}}$. If the model gave the right class 0.9, the loss is 0.105. If it gave 0.01, the loss is 4.6. Being confidently wrong is punished hard.

## KL divergence

$$D_{KL}(p\,\|\,q)=\sum_i p_i\log\frac{p_i}{q_i}=H(p,q)-H(p)$$

It is never negative, and is zero only when $p=q$. The truth's entropy $H(p)$ is fixed, so minimising cross-entropy also minimises KL.

## Relatives

- **Information gain** (decision trees): entropy before a split minus the average entropy after it.
- **Mutual information**: how much knowing $X$ reduces uncertainty about $Y$. It is zero only if they are independent.
- **Jensen–Shannon divergence**: a symmetric version of KL, linked to GANs and used to track drift.
- **Perplexity** (language models): $e^{H}$, "how many words is the model hesitating between?"
!! KL is not a distance: $D_{KL}(p\|q)\neq D_{KL}(q\|p)$.
!! If $q$ gives zero probability to something that does happen, cross-entropy is infinite. Code clips probabilities, or works with logits.
%% **Entropy**: surprise. **Cross-entropy**: surprise with the wrong map. **KL**: the price of the wrong map.
Q: Why do we use cross-entropy rather than squared error for classification?
A: Cross-entropy comes from maximum likelihood for a categorical outcome. With sigmoid or softmax its gradient is simply (prediction − truth), so a confidently wrong answer gets a strong correction. Squared error multiplies in the sigmoid's slope, which is nearly zero when the model is confidently wrong, so learning stalls. It also makes logistic regression non-convex.
Q: What is the entropy of a node with 5 positives and 3 negatives?
A: $-\left(\tfrac58\log_2\tfrac58+\tfrac38\log_2\tfrac38\right)\approx0.954$ bits. Close to 1, so the node is quite mixed.
Q: What is the difference between correlation and mutual information?
A: Pearson correlation catches only straight-line relationships. Mutual information catches any dependence, including U-shapes, but has no sign and is harder to estimate from small samples.
? A model gives the true class a probability of 0.5. What is the cross-entropy loss (natural log)?
- 0.5
+ 0.693
- 1.0
- 0
= −ln(0.5) = 0.693. In bits it would be exactly 1.
? Which distribution over four outcomes has the highest entropy?
- (1, 0, 0, 0)
- (0.7, 0.1, 0.1, 0.1)
- (0.4, 0.4, 0.1, 0.1)
+ (0.25, 0.25, 0.25, 0.25)
= The uniform distribution is the hardest to guess: 2 bits.
