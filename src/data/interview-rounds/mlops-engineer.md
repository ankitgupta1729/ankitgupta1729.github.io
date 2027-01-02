name: MLOps engineer
icon: refresh-cw
role: mlops-engineer
prep: mlops-engineer
order: 9
line: Getting models into production, keeping them healthy there, and doing it again next week.

=== fresher
> Linux, Python, Docker, Git, and one model that you've served yourself.
- Online test | Python, Linux, basics of machine learning | /interview/cs-fundamentals
- Technical round | containers, pipelines, your project | /interview/mlops
- HR | learning, shifts | /interview/hr-round
~ cs-fundamentals/docker-kubernetes, cs-fundamentals/linux-shell, cs-fundamentals/git, mlops/ml-lifecycle, mlops/experiment-tracking
## concepts
Q: A model works on the laptop and fails on the server. What are the usual reasons?
A: Another version of Python or a library, a file path that exists only on the laptop, a missing environment variable, another processor or no GPU, less memory, or data in another form. Docker solves the first ones by packing everything together with fixed versions. I'd read the first error and not the last one, run the same container on the laptop, and compare.
Q: Why isn't it enough to store the model file?
A: The file doesn't say how it came to be. To repeat or explain it I need the code version, the data version, settings, library versions, the random seed, the scores and who approved it. And the steps that prepare the input must travel with the model, otherwise the service feeds it something else than training did.
## code
Q: Write a health check and a prediction function for a model service, with input checks.
A: The service should refuse bad input clearly, and never crash on it.
```python
MODEL = {"version": "2027-01-02", "w": [0.4, -0.2], "b": 0.1}     # loaded once, at the start
def health(): return (200, {"ok": True, "model": MODEL["version"]}) if MODEL else (503, {"ok": False})
def predict(body):
    x = body.get("features") if isinstance(body, dict) else None
    if not isinstance(x, list) or len(x) != len(MODEL["w"]) or not all(isinstance(v, (int, float)) and abs(v) < 1e6 for v in x):
        return 422, {"error": f"features must be {len(MODEL['w'])} ordinary numbers"}
    return 200, {"score": round(sum(a * b for a, b in zip(x, MODEL["w"])) + MODEL["b"], 3), "model": MODEL["version"]}
print(predict({"features": [1, 2]}), predict({"features": [1, "a"]})[0], health()[0])
```
I send the model's version in each answer, so that a strange score in the log can be traced. In FastAPI the check would be a Pydantic model.
## project
Q: Show me how you deployed your model. What would break first with 100 users at once?
A: Know your weak point: "One process handles one request at a time, and each takes 300 ms, so about three a second. I'd run several workers, group requests, and move to a smaller model. I tried 50 requests with a load tool, and the waiting time grew to eight seconds." Measuring it once yourself puts you ahead of almost everyone.

=== mid
> Two to four years. Pipelines, Kubernetes, monitoring, and a night when something broke.
- Technical depth | deployment, serving, monitoring | /interview/mlops
- Hands-on | a pipeline, a Dockerfile, a fault to find | /interview/cs-fundamentals/docker-kubernetes
- Design | the life of a model | /interview/mlops/ml-lifecycle
- Manager | ownership, working with scientists | /interview/leading/managerial-round
~ mlops/deployment-patterns, mlops/monitoring-drift, mlops/retraining-cicd, mlops/serving-optimisation, cs-fundamentals/docker-kubernetes
## concepts
Q: Real outcomes arrive after 60 days. How do you watch the model until then?
A: Through things that move earlier. Inputs: missing values, ranges, new categories, drift by feature. Outputs: the spread of scores and the share above the threshold. Early signs: a first missed payment, a complaint, a correction by a person. And a small sample that people label each week. When real outcomes come, I check which early sign would have warned us, and keep that one. I set alarms on few things, because drift in itself is normal.
Q: How do you deploy a new model so that you can go back in a minute?
A: The model and its preparation steps are one version in a registry. The service reads which version to use from a setting. I run the new one in shadow first, then give it 5% of traffic, compare errors, delay and the business measure, and widen. The old version stays loaded until the new one has lived through a full week. Going back means changing one setting. I practise it, because a way back that nobody has tried isn't one.
## code
Q: Write a check that compares today's feature with training and raises an alarm.
A: The population stability index over bins taken from training.
```python
import numpy as np
def psi(train, today, bins=10):
    edges = np.quantile(train, np.linspace(0, 1, bins + 1)); edges[0], edges[-1] = -np.inf, np.inf
    share = lambda x: np.clip(np.histogram(x, edges)[0] / len(x), 1e-4, None)
    a, e = share(today), share(train)
    return float(((a - e) * np.log(a / e)).sum())
r = np.random.default_rng(0); base = r.normal(size=10000)
print(psi(base, r.normal(size=10000)) < 0.1, psi(base, r.normal(0.8, 1, 10000)) > 0.25)   # True True
```
The small lower limit prevents a division by zero. With few rows today the number is noisy, so I ask for a least amount before it may raise an alarm.
## design
Q: Design retraining for a demand forecast that runs each week.
A: A schedule starts it, or an alarm on error. Steps: take data up to a fixed day, check it, train, test on the last four weeks, compare with the live model **and** with a simple rule such as "same as last week". Only if it wins by a margin and no large group gets worse does it go to the registry as a candidate. Then a person approves, or a clear rule does. All steps can run again by date. I keep the data's snapshot, and the whole run sends one line: new model, kept the old one, or failed and why.
## manager
Q: The data scientists say that your process slows them down. How do you respond?
A: I watch one of them release a model and count the steps and the waiting. Usually two or three steps exist because of an old fear. I automate or remove those and keep what protects users: tests, a way back, an owner. I build a template that gives all of that in one command. Then I ask again after a month. If the good way isn't also the fastest way, people will find another.

=== senior
> A platform that others build on, cost under control, and calm when it breaks.
- Design | platform, GPUs, many teams | /interview/system-design/design-llm-platform
- Depth | reliability, security, scale | /interview/mlops/serving-optimisation
- Leadership | adoption without force | /interview/leading/tech-lead
~ system-design/design-llm-platform, mlops/serving-optimisation, mlops/cloud, deep-learning/distributed-training, leading/tech-lead
## concepts
Q: How do you serve a large language model for 500 users at once?
A: I count first. Tokens per second needed: if 50 answers run at the same time at 30 tokens a second each, that's 1,500. An engine with continuous batching, such as vLLM, mixes requests and manages the memory of the key-value cache. Memory sets the limit: weights, plus cache that grows with context length and users. Then I lower the need: 4-bit weights if quality holds, shorter prompts, prefix caching. Two machines at least, a queue with a limit, and answers that stream. I watch the time to the first token and tokens per second, at p95.
Q: How do you secure the path from data to model?
A: I think of who could change what. Data: who may write, and can I see changes? Code and packages: fixed versions from a trusted source, scanned. Model files: some formats can run code when loaded, so I accept safe formats, signed, and only from our registry. Secrets: short-lived, never in images. Service: login, limits, logs without private data. And the model itself may give away training data, so what goes in matters as much as who can ask.
## design
Q: Twenty teams share 40 GPUs and quarrel. What do you build?
A: First the facts: who uses how much, and how much stands idle. Then a queue with fair shares: each team has a promised part, unused parts are lent and can be taken back, and jobs save their state so that they can be stopped. Small jobs share one GPU. Notebooks are switched off when idle. Serving gets its own machines, because it may never wait for training. I show usage openly. In most places the quarrel ends when people see that a third was idle.
## manager
Q: Nobody uses the platform you built. What did you do wrong, and what now?
A: I probably built what I found right, without sitting beside a user. I choose one team with a launch in six weeks and do it together with them on the platform, changing whatever gets in the way. Their success brings the next. I also check whether the old way is still easier, and why. And I'm ready to drop parts. A platform nobody uses is only a cost.

=== lead
> Set direction across data, platform and product.
- Architecture | choices with a five-year life | /interview/system-design/design-llm-platform
- Leadership | roadmap, standards | /interview/leading/tech-lead
~ leading/tech-lead, leading/planning-delivery, mlops/ml-lifecycle, leading/incidents-decisions
## design
Q: What are your minimum rules for any model in production?
A: Six. A named owner. A version that can be built again. A test against a simple rule and by group of users. A monitor for input, output and result. A way back that has been tried. A date when we look at whether it is still needed. I write them on one page, build them into the template, and check them at release. More rules would be ignored, and fewer have hurt us before.
## manager
Q: How do you divide work between data scientists, data engineers and your team?
A: By what each can own fully. Scientists own the question, the model and its quality after launch. Data engineers own trusted tables. My team owns the road: templates, serving, monitoring tools. I avoid the line "we throw it over the wall", so for each model there's one small team with all three until it runs well. Who is called at night is written down, since unclear cases always turn up at night.

=== manager
> Reliability, cost and people.
- People | on call, growth | /interview/leading/people-manager
- Delivery | many inner customers | /interview/leading/planning-delivery
~ leading/people-manager, leading/planning-delivery, leading/incidents-decisions, mlops/cloud
## manager
Q: How do you show the value of a platform team?
A: With the time and money of others. "A model goes live in four days and not in six weeks. Eleven teams use it. We run on 30% fewer GPUs for twice the models." And with a yearly question to our users: would you miss it? I also show what we switched off. If I can't name three teams that are faster because of us, I have work to do before I ask for more people.
