# MLOps
icon: rocket
color: #2b7d37
group: Production and design
blurb: Tracking, deployment, serving, monitoring, drift, CI/CD and the cloud.
why: "How did you deploy it?" and "how do you know it still works?" separate people who have shipped a model from people who have only trained one.

=== ml-lifecycle | The ML lifecycle | 1
> The model is a small box in a big system. Most of the work is defining the problem, feeding it data and keeping it healthy.
@ Opening a restaurant. The recipe matters, but so do suppliers, staff, hygiene and what the guests say next month.
::flow Scope: which decision improves? > Data: collect, label, check > Model: baseline, improve > Evaluate: overall and by group > Deploy: shadow, canary > Monitor: data, quality, cost > back to Data or Model || It's a loop. Deployment is about half-way, not the end.

## Scoping: ask before you build

Is ML needed? What is the baseline? What is a wrong answer worth? Which business number moves? Is there data, and may we use it? Who acts on the prediction?

## Model-centric or data-centric?

Keep the model fixed and improve the *data*: consistent labels, rare cases, clean errors. For small datasets this often pays more than a new architecture. If two labellers disagree, write a clearer labelling guide first.

**Error analysis**: take 100 mistakes, tag their causes, count. Work on the tag with the largest *possible* gain: how common × how far from human level.

**Worked example.** Speech system. Car noise: 4% below human level, but 60% of the data. Low bandwidth: 0% below. People's accents: 6% below, but 5% of the data. Car noise promises $4\%\times60\%=2.4$ points; accents only 0.3.

## DevOps plus

| | Software | ML adds |
|---|---|---|
| Version | code | data, model, features |
| Test | functions | data and model quality |
| Fails | loudly | **silently**, as the world changes |
!! A better offline score isn't a better product. Agree with the business on what counts.
!! Technical debt in ML hides in data dependencies: a column you don't own can change overnight.
%% **Scope, Data, Model, Deploy, Monitor**, and round again.
Q: What are the stages of an ML project in production?
A: Scope the problem and its success metric; collect, label and validate data; build a baseline, improve through error analysis; evaluate overall and by important segments; deploy step by step with a way back; monitor inputs, predictions, outcomes and costs; retrain or redesign when needed. The loop never really ends.
Q: Many ML projects never reach production. Why?
A: Unclear business value, no usable data, no owner for the result, a prototype that can't be integrated, or no plan for monitoring. I reduce that risk by shipping a very simple version end to end early, with the real users, and improving from there.
? Which kind of failure is typical of ML systems but rare in ordinary software?
- A crash with a clear error message
+ Quality slowly getting worse with no error
- A syntax error
- A full disk
= The code runs fine while the world drifts away from the training data.
? Your model is good overall but bad on one rare product type. The data-centric answer is
- a bigger network trained for more epochs
+ more and better-labelled examples of that type
- a lower learning rate
- a new metric
= Fix the gap where it lies: in the data.

=== experiment-tracking | Experiment tracking, MLflow and registries | 1
> Write down everything needed to repeat a result: code, data, settings, scores, model.
@ A lab notebook. "The mixture turned blue" is useless unless you noted what you mixed.
## What to log

Code version (Git commit), data version, parameters, metrics, environment, random seed, and artefacts (model, plots).

```py
import mlflow
mlflow.set_experiment("churn")
with mlflow.start_run(run_name="xgb-depth6"):
    mlflow.log_params({"max_depth": 6, "eta": 0.1})
    model.fit(X_train, y_train)
    mlflow.log_metric("auc", roc_auc_score(y_val, model.predict_proba(X_val)[:, 1]))
    mlflow.sklearn.log_model(model, name="model", registered_model_name="churn")
```

`mlflow.autolog()` does much of this for you.

## MLflow's parts

- **Tracking**: runs and comparison.
- **Models**: one format, many ways to serve.
- **Registry**: versions, with **aliases** such as `champion` and `challenger`.
- **GenAI**: traces and evaluation of LLM applications.

Others: Weights & Biases, Neptune, Comet, and TensorBoard for training curves.

## Why a registry?

The app asks for "churn, champion". You promote a new version by moving the alias, and roll back by moving it again. No code changes.

## Versioning data

Too big for Git. **DVC** stores a small pointer in Git and the data in cloud storage. Delta or Iceberg tables offer time travel. At least save the query and a snapshot date.
!! A fixed seed isn't enough for identical results: library versions, GPU operations and the order of data matter as well.
!! A pickle file can run code when loaded. Load only from sources you trust.
%% **Code + data + settings + seed + environment = repeatable.**
Q: How do you make ML experiments reproducible?
A: Everything in Git, data versioned (DVC or table versions), locked dependencies and a container, fixed seeds, configuration in files rather than edited by hand, and automatic logging of each run with its commit ID. Then anyone can check out a run and get the same result within a small tolerance.
Q: What is a model registry for?
A: One place that knows which versions exist, how they were trained, how well they did, who approved them and which is live. It allows controlled promotion, quick rollback and an audit trail.
? What is the quickest safe way to undo a bad model release when you use a registry alias?
- Retrain the earlier version from its code
+ Point the alias back to the earlier version
- Delete the registry
- Change the application code
= The app looks up the alias, so it loads the old model again.
? Which piece is not needed to reproduce a training run?
- Code version
- Data version
+ The colour theme of the dashboard
- Hyperparameters and random seeds
= Everything that affects the result must be recorded. The theme doesn't.

=== data-validation-features | Data validation and feature stores | 2
> Check data like you check code. And calculate each feature once, so that training and serving can't disagree.
@ Two cooks with two versions of the same recipe. The tasting dish was made by one, and the restaurant meals by the other. Guests complain, and no one knows why.
## Data checks

Learn a schema from good data: names, types, ranges, allowed values, share of missing. Compare each new batch. **TensorFlow Data Validation**, Great Expectations and Pandera do this.

## Three kinds of skew

| Skew | Meaning |
|---|---|
| Schema | columns or types differ |
| Feature | the same feature has other values in serving than in training |
| Distribution | the live population differs |

**Training–serving skew** is a frequent, nasty bug: "average spend in 30 days" is computed in SQL for training and in Java for serving, with different rounding or time zones.

## A feature store

::flow One definition > Offline store: years of history, for training > Online store: latest values, in milliseconds > The same numbers in both

**Point-in-time correctness**: for a training row dated 5 March, use the feature values as they were on 5 March, never later ones. This prevents leakage.

Tools: Feast (open source), Databricks, Vertex AI, SageMaker. A small team often does fine with well-kept tables and shared code.

## Labels

From people (clear guide, several labellers, measure agreement with Cohen's kappa), from behaviour (a click, a return), from rules (**weak supervision**, as in Snorkel), or through **active learning**: label the cases the model is least sure of.
!! Log the features that were actually used at prediction time. It's the simplest cure for skew, and gives you perfect training data later.
%% **One feature, one definition, two stores.**
Q: What is training–serving skew, and how do you prevent it?
A: The model sees different feature values in production from those in training, because of separate code, delays, missing values or time handling. I prevent it by sharing one implementation (a feature store or a saved pipeline), logging served features and comparing them with training, and testing that both paths give the same output for the same input.
Q: Do you always need a feature store?
A: No. It pays off when several models share features, when you need fast look-ups online, or when point-in-time joins keep going wrong. For one or two batch models, versioned tables and a shared library are simpler.
? A training row dated 1 June uses a customer's total spend as of 30 June. This is
- fine
+ a point-in-time error that leaks the future
- schema skew between two feature tables
- underfitting
= At prediction time on 1 June, that value didn't exist.
? Active learning asks people to label
- random examples
+ the examples the model is least sure about
- the examples the model is most sure about
- everything
= They teach the model most per label.

=== deployment-patterns | Ways to deploy a model | 1
> Never switch everyone at once. Watch in silence, then try a few, then all, with one hand on the undo button.
@ Testing whether ice holds. First you throw a stone. Then one foot. Then you walk.
## How predictions are delivered

| Way | Example | Good when |
|---|---|---|
| Batch | nightly churn scores | no hurry; cheapest |
| Online | fraud check | answer now, about one input |
| Streaming | alerts from sensors | constant flow |
| Edge | keyboard suggestions on the phone | privacy, no network |

If batch is good enough, choose batch.

## How to release

| Strategy | How | Risk |
|---|---|---|
| **Shadow** | new model gets real traffic, answers aren't used | none for users |
| **Canary** | 1% → 10% → 100% | small |
| **Blue–green** | two full environments, flip the switch | quick way back |
| **A/B test** | split at random and measure business effect | controlled |
| Bandit | shift traffic towards the better one | harder to analyse |

Shadow and canary ask: **does it work safely?** An A/B test asks: **is it better?**

## Degrees of automation

Person only → shadow → AI assists → partial automation (unsure cases go to a person) → full. You choose where to stop. Many good systems stay in the middle.

## Plan for failure

A timeout, a fallback (last model, a rule, a popular default), and a rollback you have *practised*.
!! Shadow tests can't show the effect on users, since they never see the new answers.
!! Preprocessing is part of the model. Ship them together, or they'll drift apart.
%% **Shadow, canary, all.**
Q: How would you roll out a new version of a fraud model?
A: Shadow first: score live payments with both, compare alert rate, delay and agreement, and have analysts review where they differ. Then canary with 1–5% of traffic and automatic rollback on errors, delay or a jump in blocks. Then an A/B test on fraud loss and wrongly blocked customers. Then full release, keeping the old model warm.
Q: Batch or online prediction: how do you choose?
A: By how fresh the answer must be. If inputs change slowly and we act daily, batch is simple and cheap. If the prediction depends on what the user is doing right now, it must be online. A mix is common: compute heavy features or candidates in batch, and do a light final step online.
? In which release strategy do users never see the new model's output?
+ Shadow
- Canary
- Blue–green
- A/B test
= It runs alongside, only for comparison.
? What is the main advantage of blue–green deployment?
- Lower cost, because fewer servers run
+ Instant rollback by switching traffic back
- No testing needed
- Better accuracy
= The old environment is still running.

=== serving-optimisation | Serving: latency, throughput and smaller models | 2
> Latency is how long one request waits. Throughput is how many you handle per second. Batching trades one for the other.
@ A lift. Leaving at once with one person is quick for her. Waiting ten seconds to fill it moves more people per hour.
## Measuring

Use the **95th or 99th percentile (p95, p99)**, not the average. If a page calls 10 services and each is slow 1% of the time, $1-0.99^{10}\approx10\%$ of pages are slow.

## Making models smaller

| Method | Idea | Typical effect |
|---|---|---|
| **Quantisation** | 32-bit → 8-bit numbers | 4× smaller, 2–4× faster, tiny loss |
| **Pruning** | remove weak weights or whole channels | whole channels give real speed-up |
| **Distillation** | a small student learns the teacher's soft answers | often much smaller, little loss |
| Compiling | ONNX Runtime, TensorRT, OpenVINO | faster with the same weights |

**Quantisation after training** is easy. **Quantisation-aware training** pretends to round during training and keeps more accuracy.

**Distillation**: soft probabilities ("70% cat, 25% lynx, 5% dog") teach more than the bare label "cat". A **temperature** makes them softer.

## Around the model

Cache frequent answers. Batch requests for a few milliseconds. Scale out with more copies behind a **load balancer**. Autoscale on queue length, not only CPU. Keep a warm copy, since loading a model takes time (**cold start**).

**Servers**: FastAPI for simple cases; TorchServe, TensorFlow Serving, Triton, BentoML, KServe; vLLM for LLMs.

**Little's law**: requests in progress = arrival rate × time each takes. 100 per second × 0.2 s = 20 at once. That's how many workers you need.
!! Profile the entire path. Often fetching features takes longer than the model.
!! Unstructured pruning makes many zeros, but ordinary hardware doesn't run faster for it.
%% **Quantise, prune, distil, compile, cache, batch.**
::play model-shrinking
Q: Your model takes 400 ms, and the limit is 100 ms. What do you do?
A: Measure where the time goes: network, features, preprocessing, model. Fetch features in parallel or in advance. For the model: export to ONNX or TensorRT, quantise to int8, reduce input size, try a distilled or simpler model. Cache repeated requests. If it's still too slow, use a cheap model first and send only unsure cases to the heavy one.
Q: What is knowledge distillation?
A: Training a small student model to imitate a large teacher. The student learns from the teacher's softened probabilities, which show how classes relate, along with true labels. It gets close to the teacher's quality at a fraction of the size. DistilBERT is a known example.
? 50 requests arrive per second, each taking 0.4 s. How many are in progress on average?
- 5
+ 20
- 50
- 125
= Little's law: 50 × 0.4 = 20.
? Quantising float32 weights to int8 reduces the model size about
- 2 times
+ 4 times
- 8 times
- 32 times
= 32 bits to 8 bits.

=== monitoring-drift | Monitoring and drift | 1
> A model is trained on yesterday's world. Monitoring tells you when today's world has moved.
@ An old map. The streets it shows were right. Then someone built a bridge. The map didn't change; the city did.
## What can drift

| Kind | What changes | Example |
|---|---|---|
| **Data (covariate) drift** | inputs, $P(X)$ | more young customers |
| **Label (prior) drift** | outcomes, $P(Y)$ | fraud doubles at holidays |
| **Concept drift** | the link, $P(Y\mid X)$ | the same behaviour now means fraud |

Drift can be sudden (a new law), gradual (taste), or seasonal.

## Detecting it

- **PSI**, the population stability index: compare shares per bin.

$$PSI=\sum_i(a_i-e_i)\ln\frac{a_i}{e_i}$$

Rule of thumb: below 0.1 stable, 0.1–0.25 watch, above 0.25 act.

::sim psi

- **KS test** for numbers, **chi-squared** for categories, **Jensen–Shannon** distance. With millions of rows every test is "significant", so look at the *size* of the change.
- For text and images: drift in embeddings, or a classifier that tries to tell old from new data. If it can (AUC well above 0.5), there's drift.

## When the truth arrives late, or never

Watch: input drift, prediction drift, average confidence, share of missing values, disagreement with a second model, user corrections, and a small random sample labelled by people every week.

## The four layers

::flow Service: errors, p95 delay > Data: schema, missing, drift > Model: predictions, quality by group > Business: money, complaints
!! Drift isn't always harmful. An input can shift with no effect on quality. Alert on what matters, or people stop reading alerts.
!! Accuracy can fall with no input drift at all: that is pure concept drift, and only labels show it.
%% **X drifts, Y drifts, or the arrow between them drifts.**
Q: How do you monitor a model when ground truth isn't available?
A: Use substitutes. Track input distributions with PSI, prediction distribution and confidence, data quality, and disagreement with a challenger model. Collect weak signals, such as users overriding the output. And label a small random sample regularly, which gives an honest estimate. When labels come late, compute true metrics as soon as they arrive and compare with the substitutes, to learn which ones give a good early warning.
Q: What is the difference between data drift and concept drift?
A: In data drift the inputs change but the rule stays: more elderly patients, same disease patterns. In concept drift the rule itself changes: fraudsters adopt a new trick, so familiar inputs mean something else. Data drift may need retraining with fresh, wider data; concept drift certainly needs new labels, and perhaps new features.
Q: Accuracy dropped last week. What do you do?
A: First check the plumbing: pipeline failures, a changed unit or column, more missing values, a new app version. Then see where it dropped: which segment, which feature. Compare distributions with training. If it's a bug, fix it and re-score. If it's real drift, retrain on recent data, check on a recent hold-out, and release by canary. Meanwhile roll back or use a rule if harm is being done. Then add an alert for the cause.
? The inputs look the same, but the relationship between inputs and outcome has changed. This is
- data drift
+ concept drift
- schema skew
- seasonality
= P(Y | X) changed, while P(X) didn't.
? A PSI of 0.31 for a key feature suggests
- no change
- a small change that needs no action
+ a large shift worth investigating
- a perfect model
= Above about 0.25 is commonly treated as major.

=== retraining-cicd | CI/CD for ML and retraining | 2
> Automate the path from a code or data change to a tested model in production, with gates it must pass.
@ A car factory. Each station checks the last one's work. A car with faulty brakes never reaches the showroom.
**CI**: test every change. **CD**: release automatically, or at one click. **CT** (continuous training): retrain when a trigger fires. That third one is special to ML.

::flow Push code or new data > Tests: code, data > Train > Compare: better than the live model? > Register > Shadow or canary > Monitor

```yaml
name: ci
on: [push]
jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: astral-sh/setup-uv@v6
      - run: uv sync --locked
      - run: uv run ruff check .
      - run: uv run pytest
      - run: uv run python train.py --sample && uv run python evaluate.py --min-auc 0.80
```

## When to retrain?

| Trigger | Good | Bad |
|---|---|---|
| On a schedule | simple | too often, or too late |
| On drift or a drop in quality | targeted | needs good monitoring |
| On enough new data | steady | ignores urgency |

To choose a schedule: train on old data and test on ever later months. How fast does it decay?

## Tests for models

- **Smoke**: does it train on 100 rows?
- **Quality gate**: not worse than the live model, overall **and** for each key group.
- **Invariance**: changing a name shouldn't change a loan score.
- **Direction**: more income shouldn't lower the credit score.
- **Speed and size** limits.

## Maturity

Level 0: by hand, notebooks. Level 1: automated training pipeline. Level 2: automated build, test and release of the pipeline itself.

**Tools**: GitHub Actions, GitLab CI; Kubeflow, TFX, Vertex AI Pipelines, SageMaker, Metaflow; Terraform for **infrastructure as code**.
!! Automatic retraining on bad data automates disaster. Validate data first, and keep the gate.
!! If the model influences its own training data (recommendations), keep a small random group as a clean source.
%% **CI tests, CD ships, CT learns.**
Q: How often should an algorithm be updated?
A: As often as its quality drops or the value of fresh data justifies. I measure decay by testing an old model on later periods, then set a schedule with a margin, and add triggers for drift. News ranking may need daily updates, a demand model weekly, a medical model only after careful review. Each update passes the same gates as the first version.
Q: How does CI/CD for ML differ from ordinary software?
A: Code isn't the only thing that changes: data and models do too, so all three are versioned and tested. Tests are partly statistical ("not worse than now"), builds can take hours, and even without a code change the system may need retraining. So there is a third loop, continuous training, and monitoring feeds back into it.
? Which stage is unique to ML compared with ordinary CI/CD?
- Unit tests
+ Continuous training
- Version control
- Deployment
= Software doesn't go stale when the world changes; models do.
? "Changing the applicant's name must not change the score" is
+ an invariance test
- a smoke test
- a load test
- a drift test
= The output should stay the same under a change that ought not to matter.

=== cloud | Cloud basics for data people | 2
> Rent computers instead of buying them. Know a handful of services, and what drives the bill.
@ Electricity. You don't build a power station; you plug in and pay for what you use. And you'd better switch off the lights.
| Need | Google Cloud | AWS | Azure |
|---|---|---|---|
| Files | Cloud Storage | S3 | Blob Storage |
| Virtual machines | Compute Engine | EC2 | Virtual Machines |
| Containers, managed | Cloud Run | Fargate, App Runner | Container Apps |
| Kubernetes | GKE | EKS | AKS |
| Functions | Cloud Run functions | Lambda | Functions |
| Warehouse | BigQuery | Redshift, Athena | Synapse, Fabric |
| ML platform | Vertex AI | SageMaker | Azure ML |
| Messages | Pub/Sub | SQS, Kinesis | Event Hubs |

**IaaS**: you get machines. **PaaS**: you bring code, they run it. **SaaS**: you just use it. **Serverless**: no servers to manage, scales to zero, pay per use.

**Region** = a place. **Zone** = a separate data centre within it. Two zones survive one failure.

**IAM**: who may do what on which thing. Give the **least privilege** needed. Services use service accounts, not personal keys.

## What costs money

Idle GPUs, forgotten machines, moving data *out* of the cloud, scanning whole tables. **Spot** machines are far cheaper but can be taken away at any time: fine for training with checkpoints, not for serving.

BigQuery on demand charges by bytes *scanned*: partition, select only needed columns, and remember that `LIMIT` doesn't reduce the scan.
!! Set a budget alert on day one.
!! A public storage bucket is one of the most common data leaks.
%% **Store, compute, connect, control.** Rent it, and switch it off.
Q: Serverless or a virtual machine for serving a model?
A: Serverless containers when traffic varies, the model is small enough to start quickly and I want little upkeep. A machine or Kubernetes when traffic is steady and high, when I need GPUs all the time, or when cold starts are unacceptable. I'd compare the monthly cost at the expected load.
Q: How do you save money when training in the cloud?
A: Spot machines with regular checkpoints, the right machine size, automatic shutdown, a small sample while developing, mixed precision, data in the same region as the compute, and labels on resources so each team sees its costs.
? You train for 20 hours on spot machines. What is essential?
- A static IP address
+ Regular checkpoints
- A public bucket
- Two regions
= The machine can be taken away at any moment; you continue from the last checkpoint.
? In BigQuery on-demand pricing, adding LIMIT 10 to a full-table query
- cuts the cost, because only ten rows are read
+ doesn't reduce the bytes scanned on an ordinary table
- doubles the cost
- causes an error
= The scan happens first. Partition filters and fewer columns are what help.
