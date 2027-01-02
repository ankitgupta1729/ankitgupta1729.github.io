name: Machine learning engineer
icon: cog
role: ml-engineer
prep: ml-engineer
order: 2
line: Coding, models, design and production, from a first job to leading a platform.

=== fresher
> Strong coding and clear basics beat a long list of models.
- Online test | two or three coding problems, basics | /interview/dsa
- Technical round | coding, classic models, neural networks | /interview/deep-learning
- Project and HR | what you built yourself | /interview/interview-craft/tell-your-project
~ dsa/hashing, dsa/arrays-two-pointers, deep-learning/backpropagation, ml-foundations/bias-variance, python/numpy
## concepts
Q: What does ReLU do, and what are its weak points?
A: It passes positive numbers and turns negative ones into zero. It's cheap, and its slope is 1 on the positive side, so gradients don't shrink. Weak points: a unit whose input is always negative has zero gradient and never learns again ("dead"), the output isn't centred on zero, and positive values can grow without limit. Leaky ReLU and GELU, sensible starting weights and a smaller learning rate help.
Q: Training loss falls but validation loss stays flat from the first epoch. What do you suspect?
A: If validation never improves at all, I suspect the set-up before overfitting: labels shuffled in the validation set, different preprocessing, augmentation or dropout left on, or a split where validation comes from another source. I run the model on a few training examples through the validation code: the loss should match. If that is fine, the model is learning by heart, and I add data, regularisation or a simpler model.
Q: Why do we start weights with small random numbers and not zeros?
A: With zeros, all units in a layer compute the same and receive the same gradient, so they stay copies of each other for ever. Random values break this symmetry. Their size matters too: Xavier and He starts choose the spread by the number of inputs, so that signals neither fade nor explode through the layers. Biases may start at zero.
## code
Q: Return an item at random, where heavier items come more often.
A: Add up the weights, draw a number below the total, and find its place with binary search. Building takes one walk, each draw $\log n$. [A Google candidate reported](https://leetcode.com/discuss/post/6910405/google-india-l4-mle-interview-experience-qnys/) this as the follow-up to predicting the next word by frequency.
```python
import random, bisect
from itertools import accumulate
class Picker:
    def __init__(self, items, weights): self.items, self.cum = items, list(accumulate(weights))
    def pick(self): return self.items[bisect.bisect_right(self.cum, random.random() * self.cum[-1])]
random.seed(1); p = Picker("ab", [1, 3]); n = [p.pick() for _ in range(10000)]
print(0.73 < n.count("b") / 10000 < 0.77)   # True: close to 3 in 4
```
Q: Write softmax so that it doesn't overflow.
A: Large scores make the exponential overflow. Taking away the largest score changes nothing in the result, because it cancels above and below the line, and it keeps every exponent at zero or less.
```python
import numpy as np
def softmax(z):
    z = z - z.max(axis=-1, keepdims=True)
    e = np.exp(z)
    return e / e.sum(axis=-1, keepdims=True)
print(softmax(np.array([1000.0, 1001.0])).round(3))   # [0.269 0.731]
```
Q: Compute intersection over union for two boxes.
A: Find the overlap in each direction, never below zero, and divide by the joined area.
```python
def iou(a, b):
    w = max(0, min(a[2], b[2]) - max(a[0], b[0])); h = max(0, min(a[3], b[3]) - max(a[1], b[1]))
    inter = w * h; area = lambda r: (r[2] - r[0]) * (r[3] - r[1])
    return inter / (area(a) + area(b) - inter)
print(round(iou((0, 0, 2, 2), (1, 1, 3, 3)), 3))   # 0.143
```
Tests I'd add: boxes that don't touch, one inside the other, and identical boxes.
## project
Q: What was hard about getting your model to work, apart from the model?
A: The truth is usually data or plumbing, and saying so sounds experienced. "The pictures came in two colour orders, so half were blue. I found it by looking at a batch, and added a check that shows ten samples before each run." Say how you found it. That method is what they are buying.

=== mid
> They expect you to have taken something to production and to have been there when it broke.
- Coding | medium problems, clean code | /interview/dsa
- Depth in machine learning | training, debugging, maths | /interview/deep-learning
- Design of an ML system | data, training, serving, watching | /interview/system-design
- Manager | ownership, priorities | /interview/leading
~ deep-learning/initialisation-normalisation, mlops/serving-optimisation, mlops/data-validation-features, llms/finetuning-lora, system-design/design-framework
## concepts
Q: Maximum likelihood or maximum a posteriori: what is the difference in practice?
A: Maximum likelihood picks the parameters that make the data most likely. MAP also multiplies by a prior belief, which after the logarithm is an added penalty: a normal prior gives weight decay. With plenty of data the two meet. With little data the prior keeps the answer sensible, like a coin that shows three heads in three tosses: maximum likelihood says it always shows heads.
Q: How do batch size and learning rate belong together?
A: A small batch gives noisy steps, and a large one gives steadier steps but fewer of them per epoch. When I raise the batch, I usually raise the learning rate too, often in proportion for plain SGD and less for Adam, with a warm-up. Very large batches can generalise a little worse and need more tuning. In practice memory sets the largest batch, and accumulation of gradients imitates a larger one.
Q: What do LoRA and QLoRA save, exactly?
A: LoRA freezes the large weight matrix and learns two thin ones whose product is added to it. For a 4,096 by 4,096 matrix with rank 8 that is $2 \times 4096 \times 8 = 65{,}536$ numbers to train instead of 16.8 million, so gradients and optimiser memory shrink. QLoRA also stores the frozen weights in 4 bits, which is about a quarter of the memory of 16 bits. The price is slower steps and sometimes a little quality.
## code
Q: Write a thread-safe cache that drops the least recently used item.
A: An ordered dictionary gives constant time for both actions, and a lock keeps two threads from changing it at once.
```python
from collections import OrderedDict
from threading import Lock
class LRU:
    def __init__(self, size): self.size, self.d, self.lock = size, OrderedDict(), Lock()
    def get(self, k, default=None):
        with self.lock:
            if k not in self.d: return default
            self.d.move_to_end(k); return self.d[k]
    def put(self, k, v):
        with self.lock:
            self.d[k] = v; self.d.move_to_end(k)
            if len(self.d) > self.size: self.d.popitem(last=False)
c = LRU(2); c.put("a", 1); c.put("b", 2); c.get("a"); c.put("c", 3)
print(list(c.d))   # ['a', 'c']
```
In a model service I'd key it by the input and the **model version**, or a release keeps serving old answers.
Q: How many of these libraries can be installed, given what each one needs first?
A: This is a topological sort: keep the count of missing needs, install whatever has none, and reduce the counts of those waiting. Anything in a circle never reaches zero. A question of this kind was [reported from a Meesho interview](https://leetcode.com/discuss/post/6746173/).
```python
from collections import defaultdict, deque
def installable(needs):
    left = {k: len(v) for k, v in needs.items()}; waiting = defaultdict(list)
    for k, v in needs.items():
        for d in v: waiting[d].append(k)
    ready, done = deque(k for k, n in left.items() if n == 0), 0
    while ready:
        x = ready.popleft(); done += 1
        for y in waiting[x]:
            left[y] -= 1
            if left[y] == 0: ready.append(y)
    return done
print(installable({"a": [], "b": ["a"], "c": ["b", "d"], "d": ["c"]}))   # 2
```
## design
Q: Design a service that flags harmful images among 10 million uploads a day.
A: 10 million a day is about 116 a second, perhaps 400 at peak. **Flow:** match against known bad images by hash, then a small fast model, then a larger one only for the unsure share, then people. **Labels:** written rules, several raters, extra samples from rare kinds. **Choice of threshold:** by kind of harm, because a miss costs more for some. **Serving:** a queue, batches on GPUs, a time limit, and a safe rule if the model is down. **Watching:** share flagged per day, appeals won, a random sample checked by people. **Care:** protect the reviewers, and log who decided what.
Q: The model is good offline but the business number didn't move. What now?
A: I walk the chain from prediction to money. Are the live features the same as in training? Does the prediction change what users see, or does a rule after it overwrite most of it? Was the offline test a fair picture, or did it contain only items the old model chose to show? Was the experiment large enough? Often the model improved cases that were already easy. Then I pick an offline measure that agreed with past experiments.
## manager
Q: Your model caused a wrong decision for thousands of users at night. Tell me what you did.
A: Order matters: noticed, limited, told, repaired, learned. "An upstream field changed from rupees to paise. Scores jumped at 1:40, the alert came at 1:55, and I switched to last week's model by 2:10. In the morning we wrote to the 3,100 people affected. We then added a range check on every input, which has stopped two such changes since." Use your own true case.

=== senior
> You own a system, not a model. Expect open problems, numbers and trade-offs.
- Coding | still there, and still counted | /interview/dsa
- ML design, one or two rounds | scale, cost, failure | /interview/system-design
- Deep dive | your hardest project | /interview/interview-craft/tell-your-project
- Leadership | direction, mentoring, disagreement | /interview/leading
~ system-design/design-recommender, mlops/deployment-patterns, deep-learning/distributed-training, leading/tech-lead
## concepts
Q: How would you train a model that doesn't fit on one GPU?
A: First shrink the need: mixed precision, gradient checkpointing (compute again instead of storing), smaller batches with accumulation. Then split. Data parallel copies the model, so it doesn't help with size by itself. FSDP or ZeRO shards weights, gradients and optimiser state over the GPUs. Tensor parallel splits single layers, and pipeline parallel splits the stack. For Adam in 32 bits I count about 16 bytes per parameter: 7 billion need 112 GB before activations. That sum decides the plan.
Q: How do you debug a model that is slightly worse after a library upgrade?
A: I freeze everything and compare step by step: same weights, same input, compare outputs layer by layer until they part. Usual causes are another default (epsilon, interpolation in resizing, tokeniser rules), another order of data, or reduced precision. I run each version with several seeds first, because "slightly worse" may be ordinary noise. Afterwards I keep a small test with fixed weights and expected outputs in the pipeline.
## design
Q: Design a feature platform for 20 teams. What do you build first?
A: I talk to three teams and look for the same pain. Usually it is a mismatch between training and serving. So first: one definition per feature that produces both the history for training, correct as of each past moment, and the latest value for serving. Then a catalogue with owners, then freshness and range checks, then streaming features for the few that need them. I'd use an existing tool if it fits. Success means that a team takes a feature live in days, and that half the features are used by more than one team.
Q: Predictions must come back in 50 ms at 5,000 requests a second. Talk me through the budget.
A: Network and gateway 10, fetching features 15, the model 15, rules and logging 5, leaving 5 in reserve. At 5,000 a second and 15 ms each, about 75 predictions are in progress at once, so if one worker handles 8 at a time I need about 10, and twice that for peaks and failures. Feature fetching is the usual problem: one batched call, close by, with a cache and default values. I measure p99 and not the average, and decide what we return when a part is late.
## manager
Q: How do you decide between buying a model API and training your own?
A: By volume, data rules, quality on our own test set, speed and how special the task is. An API wins at the start, because we learn in a week whether the idea works. Our own model wins when volume is high and steady, data can't leave, or a small tuned model matches the quality. I'd hide the choice behind one interface, count the full cost with people included, and name the volume at which we'd look again.
Q: A junior engineer's design has a serious flaw, and they present it to the team tomorrow. What do you do?
A: I talk to them today, in private, with a question that leads to it: "What happens if the feature store is down for an hour?" Let them find it and repair it, and offer to look again tonight. Tomorrow it's their good design. Pointing it out in front of everyone would teach the rest not to show their work early.

=== lead
> Staff or principal. The scope is several teams and years, and the tool is mostly writing and talking.
- Architecture | a platform with real limits | /interview/system-design/design-llm-platform
- Deep dive | a decision you'd take differently now | /interview/leading/tech-lead
- Influence | change without authority | /interview/leading
~ leading/tech-lead, system-design/design-llm-platform, mlops/retraining-cicd, leading/incidents-decisions
## design
Q: Each team deploys models in its own way. How do you bring order without stopping them?
A: I make the good way the easy way. A template that gives a service, tests, monitoring and a way back in an hour will be chosen freely. I start with one team that is about to launch and build it with them. Then a few firm rules for everyone: an owner, a version, a monitor, a tested way back. Old systems move when they change anyway. I publish how long each takes from idea to live, which argues better than I can.
Q: How would you cut the GPU bill by 40%?
A: First see who uses what: most firms find idle machines and forgotten jobs, and removing those costs nothing. Then fit: smaller models where quality holds, lower precision, larger batches, shared machines for small loads, cheap interruptible ones for training with saved checkpoints. Then habits: each team sees its own bill weekly. I set the aim per prediction and not in total, so that growth isn't punished.
## manager
Q: Tell me about a technical direction you set that turned out wrong.
A: Pick a real one of weight. "I pushed for streaming features everywhere. After a year only two of 30 models gained from it, and the on-call load had doubled. I showed the numbers, proposed daily features as the default and moved 28 back. Since then I ask for one proof of value before a platform-wide choice." Owning it plainly is the whole point of the question.

=== manager
> Delivery through people, with enough technical depth to ask the right question.
- People | growth, hiring, hard talks | /interview/leading/people-manager
- Technical | a design review, or some coding in large firms | /interview/system-design
- Delivery | plans, risk, stakeholders | /interview/leading/planning-delivery
~ leading/people-manager, leading/planning-delivery, leading/incidents-decisions, mlops/ml-lifecycle
## manager
Q: How do you plan research-like ML work that may fail?
A: In short steps with a question each. Two weeks: does any simple model beat today's rule? If not, we stop, and that is a result. I give product a range and a fallback that ships without the model, and I keep only part of the team on uncertain work at once. I report what we learned, not only what we finished, so that stopping early is seen as good.
Q: Who is on call for models, and how do you keep it humane?
A: The team that builds the service runs it, in turns, with at least five people so that nobody has it more than one week in five. Alerts go out only for things a person must do now. Each false alarm is repaired the next day. Nights are paid or given back. I look at the number of calls per week as seriously as at features, because tired people leave.
## design
Q: Your team wants to rewrite the training pipeline. How do you decide?
A: I ask for the pain in numbers: failures a month, hours lost, work that is blocked. Then the smallest change that removes most of it. A full rewrite must run beside the old one, move one model at a time and pay back within a year. I also ask who knows the old system, because a rewrite is often proposed by people who never learned it. If the numbers hold, I defend the time for it.
