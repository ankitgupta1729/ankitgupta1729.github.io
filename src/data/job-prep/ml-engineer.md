---
name: Machine learning engineer
icon: cog
order: 7
kinds: ml-engineer
line: Build models that work in real products, with real data, every day.
titles: ML engineer, deep learning engineer, computer vision engineer, NLP engineer, applied scientist and research engineer
topics: machine-learning/neural-networks, machine-learning/supervised-learning, machine-learning/transformers, machine-learning/machine-learning-in-practice
tracks: ml-foundations, algorithms, deep-learning, python, dsa, mlops, system-design, vision, nlp, interview-craft
lessons: eigenvalues-eigenvectors, linear-regression, maxima-and-minima
role: ml-engineer
videos:
refs:
  - Dive into Deep Learning, the free interactive book | https://d2l.ai/
  - PyTorch tutorials | https://pytorch.org/tutorials/
  - Google's Rules of Machine Learning | https://developers.google.com/machine-learning/guides/rules-of-ml
  - Stanford CS229 notes | https://cs229.stanford.edu/
  - fast.ai, Practical Deep Learning for Coders | https://course.fast.ai/
---
## What the work is like

An ML engineer stands between research and software. You take a problem such as ranking search results, reading documents or spotting a defect on a production line, choose an approach, train it, and then do the larger part: make it fast, cheap, watched and safe to change.

| Title | Centre of gravity |
|---|---|
| ML engineer | Models inside a product, from data to serving |
| Applied or research scientist | New methods, papers, experiments |
| Computer vision or NLP engineer | The same work on images or on text |
| MLOps engineer | The platform that all of them use. See [MLOps](/jobs/prepare/mlops-engineer) |
| AI engineer | Products built on existing large models. See [AI engineer](/jobs/prepare/ai-engineer) |

Interviews expect you to be a sound programmer first. Many candidates who know the models well fail on the coding round.

## What to learn, in order

1. **Python, and data structures and algorithms** to a medium level.
2. **The maths you will use.** Vectors and matrices, gradients, probability.
3. **Classical machine learning.** Regression, trees, boosting, and honest evaluation.
4. **Deep learning in PyTorch.** Write the training loop yourself before you use a library that hides it.
5. **One field in depth.** Language, vision, recommendations, speech or time series.
6. **Transformers.** Attention, fine-tuning, and what limits them.
7. **Serving.** An API, batching, quantisation, a GPU's memory.
8. **Production.** Versions, monitoring, drift, retraining, cost.

## Write the training loop from memory

It is a common live exercise, and it shows whether you understand what the library does for you. Here it is without any library, for a line with noise:

```python
import random
random.seed(1)
data = [(x / 10, 3 * x / 10 + 2 + random.gauss(0, 0.1)) for x in range(20)]
w = b = 0.0
rate = 0.1
for epoch in range(400):
    dw = db = loss = 0.0
    for x, y in data:
        error = (w * x + b) - y           # forward pass
        loss += error ** 2 / len(data)
        dw += 2 * error * x / len(data)   # gradients
        db += 2 * error / len(data)
    w -= rate * dw                        # update
    b -= rate * db
print(f"w = {w:.2f}, b = {b:.2f}, loss = {loss:.4f}")   # close to 3 and 2
```

In PyTorch the same five steps are `zero_grad`, forward, loss, `backward` and `step`. Be ready to say what happens if you forget the first: gradients add up from one batch to the next, and the training wanders.

## A path for freshers: 24 weeks, two to three hours a day

- **Weeks 1 to 6:** Python, algorithms and the maths.
- **Weeks 7 to 11:** classical machine learning, with one Kaggle competition for practice in evaluation.
- **Weeks 12 to 17:** deep learning in PyTorch. Rebuild one small, known result yourself.
- **Weeks 18 to 21:** one project that runs: a model behind an API, with a page that people can use.
- **Weeks 22 to 24:** machine learning design questions, and mock interviews.

Direct ML jobs for freshers exist, but they are few and contested. An internship, a software job near an ML team, or a data job are good ways in.

**What to show:** one model that other people can try, with a readme on the data, the baseline, the errors it makes and how fast it is.

## A path for experienced people

- **From software:** your engineering is the scarce half. Add evaluation and modelling, and move one real feature into production.
- **From data science:** add testing, packaging, serving and algorithms.
- **Senior interviews** turn on design: "build the ranking for a shopping app". They look for clear goals, sensible data, a simple first version, and how you would know that it works.

## How hiring usually goes

1. Coding, one or two medium problems.
2. Machine learning basics, in depth on what your CV names.
3. Machine learning system design.
4. Your project: why this model, what failed, what you measured.
5. The manager, and sometimes a paper to discuss.
=== questions
## Models
Q: Why do we need activation functions that aren't linear?
A: Layers of purely linear steps collapse into one linear step, however many there are. The bend that an activation adds lets a network build curves and regions. ReLU is common because it is cheap and its gradient doesn't shrink for positive inputs.
Q: What are vanishing and exploding gradients, and what helps?
A: Going back through many layers multiplies many factors. If they are mostly below 1, the gradient fades and early layers stop learning. If above 1, it blows up. Help comes from good initialisation, normalisation layers, residual connections, ReLU-like activations, and clipping the gradient when it explodes.
Q: Explain self-attention in simple words.
A: Each word makes three vectors: a query (what am I looking for?), a key (what do I offer?) and a value (what I pass on). A word compares its query with every key, turns the scores into weights that add up to 1, and takes the weighted mix of the values. So "it" can draw on "the trophy" ten words back. The cost grows with the square of the length, which is why very long inputs are expensive.
Q: What is the difference between batch normalisation and layer normalisation?
A: Batch norm uses the mean and spread of each feature across the batch, so it depends on the other examples and behaves differently in training and in use. Layer norm works within one example, so the batch size doesn't matter. That is why transformers use layer norm or a close relative.
Q: How does dropout work, and what changes at test time?
A: In training, it switches off a random share of units at each step, so the network can't lean on a few of them. In use nothing is switched off, and the scale is corrected so that the expected size stays the same. Forgetting `model.eval()` is a classic cause of results that jump about.
Q: L1 or L2 regularisation?
A: L2 pulls all weights towards zero a little, and rarely to exactly zero. L1 pushes many to exactly zero, so it also selects features. With strongly related features, L1 tends to keep one more or less by chance, while L2 shares the weight between them.
## Training and evaluation
Q: Your loss becomes NaN. What do you check?
A: The learning rate first. Then a log or a division of zero, bad values in the data, gradients that explode, and number range in mixed precision. Find the first step where it goes wrong, try one small batch, and turn on anomaly detection.
Q: How do you check that a new network is wired correctly?
A: Make it learn one small batch by heart. If it can't drive the loss close to zero on ten examples, there is a bug: wrong labels, a missing activation, frozen weights, a wrong loss. This takes two minutes and saves days. Also check that the first loss is what chance would give, which for ten classes is ln 10, about 2.3.
Q: You have 500 labelled images. What do you do?
A: Start from a pretrained model and train only the last layer, then perhaps a few more with a small learning rate. Use augmentation that keeps the meaning. Cross-validate, because a test set of 50 is noisy. Label more where the model is least sure. Check the labels too: at 500 images, twenty wrong ones matter.
Q: Two models have the same accuracy. How do you choose?
A: Look at where each fails, and on whom. Then at speed, memory, cost, how well calibrated the probabilities are, and how easy it is to maintain. Then check whether the difference is noise, by comparing them on the same test cases. Ties go to the simpler one.
## Design
Q: Design a recommendation system for an online shop.
A: **Goal:** purchases that stay purchased, not clicks. **Two stages:** first find a few hundred candidates fast (similar users and items, bought together, embeddings with nearest-neighbour search), then rank them with a richer model on user, item and context. **Data:** what was shown, not only what was clicked, with position recorded, because the top place gets clicks anyway. **New items and users:** use content, popularity and a little exploration. **Judge** offline with ranking measures, then with an A/B test. **Serve** in about 100 milliseconds, with features computed the same way as in training. **Guard:** variety, stock, and no feedback loop that only shows what is already popular.
Q: How would you make a model answer faster?
A: Measure first, since the time may be in fetching features. Then batch requests, cache repeats, use a smaller or distilled model, quantise to 8 bits, compile it (ONNX Runtime, TensorRT), and move work that doesn't depend on the request to an earlier time. Check quality after each change.
Q: What is training-serving skew?
A: The same feature is computed in two different ways, in training and in use: another rounding, another time zone, a late table. The model quietly gets worse, and nothing crashes. Share one piece of code or a feature store, log the live features, and compare them with the training data.
## On the job
Q: When do you retrain a model?
A: When the live quality falls below an agreed line, when the inputs have clearly moved, or on a schedule if labels arrive steadily. Every retrained model must beat the present one on recent data before it replaces it, and going back must take minutes.
Q: Tell me about a model that failed.
A: Pick a real one. Say what you expected, how you noticed, the cause, and what you do differently now. "Our test split was random, and the same customers were on both sides" is a stronger answer than "I work too hard", because it shows that you look for your own mistakes.
=== quiz
? You forget to clear gradients between batches in PyTorch. What happens?
- An error
- Nothing
+ Gradients add up across batches
- The model is reset
= backward() adds to what is already there.
? Ten classes, an untrained classifier. The first cross-entropy loss should be near:
- 0
- 0.1
+ 2.3
- 10
= Chance gives each class 1/10, and -ln(1/10) is about 2.3.
? Which helps very deep networks pass gradients back?
+ Residual connections
- Larger batches only
- Removing activations
- A higher learning rate
= The shortcut gives the gradient a direct path.
? Doubling the input length makes full self-attention cost about:
- The same
- Twice as much
+ Four times as much
- Eight times as much
= Every token compares itself with every other token.
? Which regularisation often sets weights to exactly zero?
+ L1
- L2
- Dropout
- Early stopping
= Its penalty keeps the same pull all the way down to zero.
? A network can't learn ten examples by heart. What is most likely?
- It needs more data
+ There is a bug
- It needs dropout
- It is overfitting
= Any reasonable network can memorise ten examples.
? Why record the position of items shown in a ranking?
- To save space
- For billing
+ People click the top ones more, whatever they are
- It is required by law
= Without it, the model learns the old ranking, not what people want.
? Which makes an offline result most trustworthy?
- A random split of data ordered in time
+ A test set from after the training period
- Testing on the training data
- Trying 50 models on one test set and keeping the best
= It copies how the model will be used. The last option slowly fits the test set.
