---
name: MLOps engineer
icon: workflow
order: 9
kinds: mlops
line: Give models a dependable road from a notebook to production, and keep them healthy there.
titles: ML platform engineer, ML infrastructure engineer, LLMOps engineer and AI platform engineer
topics: machine-learning/machine-learning-in-practice, technology/software-engineering
tracks: mlops, python, cs-fundamentals, ml-foundations, system-design, data-engineering, genai-apps, interview-craft
lessons: processes-and-threads, application-layer
role: mlops-engineer
videos:
  - -dJPoLm_gtE | MLOps course: build machine learning production grade projects | freeCodeCamp.org
refs:
  - Made With ML, a free course on machine learning in production | https://madewithml.com/
  - MLOps Zoomcamp, free | https://github.com/DataTalksClub/mlops-zoomcamp
  - MLflow documentation | https://mlflow.org/docs/latest/
  - Kubernetes documentation | https://kubernetes.io/docs/home/
  - Hidden Technical Debt in Machine Learning Systems, the paper | https://papers.nips.cc/paper/5656-hidden-technical-debt-in-machine-learning-systems
---
## What the work is like

Ordinary software changes when someone changes the code. A machine learning system also changes when the data does, with nobody touching anything. MLOps is the practice that deals with this: repeatable training, safe releases, monitoring, and a quick way back.

You serve two groups: the data scientists, who want to ship without waiting, and the company, which wants to sleep at night. On a good day you remove a manual step for ever. On a bad one you find out why yesterday's model is suddenly slow.

Teams differ. In a small one you do everything from pipelines to GPUs. In a large one you build a platform that others use. LLMOps is the same work for large language models: prompts as versions, evaluation, tracing, cost and GPU serving.

## What to learn, in order

1. **Linux, networks and Python.** As a working programmer.
2. **Git, tests and pipelines.** GitHub Actions or Jenkins.
3. **Docker, then Kubernetes.** Images, deployments, services, requests and limits, autoscaling.
4. **One cloud.** Storage, identity, a managed ML service, and the bill.
5. **Infrastructure as code.** Terraform.
6. **The machine learning life cycle.** Enough modelling to train a small model and judge it honestly.
7. **Experiment tracking and a model registry.** MLflow is a good start.
8. **Workflow tools.** Airflow, Kubeflow or Prefect.
9. **Serving and monitoring.** Batch and online, canary releases, Prometheus and Grafana, drift.

## Catch drift before the users do

The labels that prove a model wrong may arrive weeks later. The inputs are there today. The population stability index compares this week's spread of a feature with the training data:

```python
import math

def psi(expected, actual):
    return sum((a - e) * math.log(a / e) for e, a in zip(expected, actual))

training = [0.10, 0.20, 0.40, 0.20, 0.10]      # share of customers in five income bands
quiet    = [0.11, 0.19, 0.41, 0.19, 0.10]
changed  = [0.05, 0.10, 0.30, 0.30, 0.25]
for name, week in (("quiet week", quiet), ("after a new campaign", changed)):
    value = psi(training, week)
    verdict = "steady" if value < 0.1 else "look closer" if value < 0.25 else "act"
    print(f"{name}: {value:.3f}, {verdict}")
```

The lines at 0.1 and 0.25 are a habit from credit scoring, not a law. And drift in the inputs doesn't prove that the model is worse. It tells you where to look.

## A path for freshers: 20 weeks

MLOps is seldom a first job. Aim for DevOps, backend, data or ML work near it, and grow into it. If you start from zero:

- **Weeks 1 to 5:** Linux, Python, Git.
- **Weeks 6 to 8:** Docker and one cloud's free tier.
- **Weeks 9 to 11:** machine learning basics, with the lessons here.
- **Weeks 12 to 14:** MLflow, a pipeline that trains, tests and registers a model by itself.
- **Weeks 15 to 17:** Kubernetes on your own computer with kind or minikube.
- **Weeks 18 to 20:** monitoring, a write-up, and the questions.

**What to show:** a model that retrains on a schedule, refuses to release a worse version, and shows its health on a dashboard. Break it on purpose, and show how it recovers.

## A path for experienced people

- **From DevOps:** you have most of it. Learn why models fail silently, how they are judged, and how data gets versions.
- **From data science:** learn to treat your notebook as the first draft. Packaging, tests and Kubernetes come next.
- **Senior roles:** platform choices, cost of GPUs, security, and standards that teams follow because they make life easier.

## How hiring usually goes

1. Python and scripting, sometimes an easy algorithm.
2. Docker, Kubernetes, cloud and pipelines, through scenarios.
3. Machine learning life cycle and monitoring.
4. Design: "a platform for twenty data scientists".
5. Incidents you have handled.
=== questions
## Life cycle
Q: How is MLOps different from DevOps?
A: DevOps manages code. MLOps manages code, **data and models** together, since a change in any of them changes the behaviour. Testing is partly statistical: the question isn't only "does it run?" but "is it still good enough?" And quality can fall with no release at all, so monitoring has to look at data and predictions, not only at errors and speed.
Q: What must you record to reproduce a model exactly?
A: The code version, the data version, the settings, the random seeds, the library versions (best as a container image), and the hardware. Some GPU operations still give slightly different numbers, so aim for the same quality, and say so.
Q: What is a model registry for?
A: One list of every model with its version, who trained it, on what data, its scores, and its state: candidate, in use, retired. Releases take a version from the registry, never a file from someone's laptop. Going back means pointing at the previous version.
Q: What is a feature store, and does every team need one?
A: It keeps features with one definition, for training in bulk and for serving in milliseconds, and it can rebuild what was known at a past moment. That prevents training-serving skew and leakage. A team with two models probably doesn't need one. A shared, tested function may be enough.
## Serving and release
Q: When do you choose batch prediction over online serving?
A: Batch, when the answer can be worked out ahead: churn scores each night. It is cheaper and simpler. Online, when it depends on the moment, such as fraud on a payment. Many systems mix them: heavy parts at night, a light step live.
Q: Explain shadow, canary and blue-green releases for a model.
A: - **Shadow:** the new model sees real traffic, but its answers are only recorded. No risk, and no proof of how users react.
- **Canary:** a small share of users get it, and the share grows while the numbers hold.
- **Blue-green:** two full environments, with a switch between them, so going back is instant.

For a risky model I use shadow first, then canary.
Q: A model server on Kubernetes keeps being killed with OOMKilled. What do you do?
A: It used more memory than its limit. Look at memory over time. If it is high from the start, the model and its workers need more, so raise the limit or run fewer workers that each load a copy. If it climbs, look for a leak or a cache without a bound. Large requests may need a cap on batch size. Set requests from measurement, not by guess.
Q: How would you serve a large language model at a sensible cost?
A: Use a serving engine with continuous batching and careful memory use for the attention cache, such as vLLM. Quantise if the quality holds. Put a limit on input and output length. Scale on queue length, not on CPU. Keep a smaller model for easy requests. Compare it honestly with a hosted API: below a certain steady load, your own GPUs cost more.
## Monitoring
Q: What do you monitor for a model in production?
A: Four layers. **Service:** errors, speed, load. **Data:** missing values, ranges, drift, late arrival. **Predictions:** their spread and how it moves. **Outcome:** real quality when labels arrive, and the business number. Each alert needs an owner and a first step, or it is noise.
Q: What is the difference between data drift and concept drift?
A: Data drift: the inputs change. More young customers arrive, but the rule still holds. Concept drift: the relation changes. The same behaviour now means something else, such as spending patterns in a lockdown. The first may be harmless. The second makes the model wrong even where the inputs look normal.
Q: Accuracy fell last night, and nobody released anything. How do you look into it?
A: First the data: late or empty feeds, a changed unit, a new category, an upstream release. Compare yesterday's inputs with last week's, feature by feature. Check whether the fall is in one group or everywhere. Check that the labels are right, too. If users are being hurt, go back to a safe fallback first and investigate after.
## Pipelines and platform
Q: What belongs in CI/CD for machine learning?
A: On each change: code tests, checks on the data's shape, a tiny training run to prove that the pipeline works, and a quality check against the model in use, also for important groups of users. Then build the image, register the model and release it gradually. Some teams add continuous training, which starts on a schedule or on drift and passes the same gates.
Q: Design a platform for twenty data scientists.
A: Talk to them first. The biggest pain is usually getting data or getting to production, not notebooks. Then a paved road: a project template with tests, tracked experiments, one command to train on shared compute with a budget, a registry, and a standard way to serve, with dashboards included. Allow people to leave the road when they can look after it themselves. Measure the time from idea to production, and the cost for each team. Buy the parts that aren't special to you.
Q: How do you keep GPU costs under control?
A: Make them visible for each team first. Shut down idle notebooks by themselves, use spot machines for training that saves its state, share GPUs for small jobs, choose the right size, and queue work in place of reserving for the peak. One chart of idle hours usually pays for itself.
## On the job
Q: A data scientist sends you a notebook and wants it live on Friday. What do you do?
A: I look at it with them and find out what "live" must mean by Friday. Often a nightly batch is enough and safe. We move the core into functions with a few tests, add a data check and a way back, and write down what comes later. If it can harm customers, I say what must happen first.
=== quiz
? A model gets worse, though no code was changed. What is the most typical cause?
- A compiler bug
+ The data changed
- Git lost a commit
- Too many tests
= The world moves, and the model stays where it was.
? Which release shows users nothing but tests with real traffic?
+ Shadow
- Canary
- Blue-green
- Rolling
= Its answers are recorded and compared, never shown.
? What must be versioned besides code?
- Nothing
- Only settings
+ Data and models
- Only the readme
= Otherwise, you can't rebuild last month's result.
? OOMKilled means the container:
- Ran out of disk
+ Went over its memory limit
- Lost its network
- Used too little CPU
= The system stops it, and Kubernetes starts it again.
? When are batch predictions the better choice?
- Fraud checks during a payment
+ Scores that are needed once a day
- Live translation
- Search ranking for a new query
= If it can be worked out ahead, it is cheaper to do so.
? Inputs have drifted. What does that prove?
- The model is wrong
- The labels are wrong
+ Only that the inputs differ from the training data
- The server is slow
= Check the quality before you retrain.
? What should trigger going back to the last model?
- A new idea
+ A quality or error limit agreed on beforehand
- The end of the month
- A larger model being released
= Deciding the limit in advance removes the debate during an incident.
? Which scaling signal suits a language model server best?
- Disk use
+ Requests waiting in the queue
- Number of files
- Time of day only
= The GPU may look busy in both cases, but the queue shows who is waiting.
