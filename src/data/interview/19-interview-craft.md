# The interview itself
icon: messages-square
color: #8a5c00
group: The interview itself
blurb: How loops work, how to talk about your projects, behavioural stories, case questions and negotiation.
why: Many people with the knowledge fail here: they answer without structure, can't explain their own project, or go silent when stuck. All of that can be practised.

=== interview-loop | What to expect in each round | 1
> Different rounds test different things. Find out which ones you'll have, and prepare for the weakest first.
@ A decathlon. You don't win it by running the 100 metres ten times.
| Round | Tests | Prepare with |
|---|---|---|
| Recruiter call | motivation, clarity, salary range | a 60-second introduction |
| SQL | joins, windows, clean logic | the SQL lab here |
| Python / coding | small algorithms, pandas | the coding lab |
| Statistics, experiments | A/B tests, probability | tracks 2 and 3 |
| ML theory | models, metrics, trade-offs | tracks 4 to 6 |
| LLM / AI engineering | RAG, agents, evaluation | tracks 9 and 10 |
| System or case design | structure | track 18 |
| Project deep dive | did *you* do it? | next lesson |
| Behavioural | working with people | STAR stories |
| Take-home | care, communication | below |

## Weights by role

- **Data analyst**: SQL, metrics, communication.
- **Data scientist**: SQL, statistics, experiments, ML, product sense.
- **ML engineer**: coding, ML theory, system design, MLOps.
- **AI / GenAI engineer**: Python, LLMs, RAG, agents, evaluation, system design.
- **Data engineer**: SQL, Python, Spark, modelling, pipelines.
- **Research**: maths, papers, implementing from scratch.

## Take-home tasks

Read the task twice. Limit your time, and say so. A clean README, a simple baseline, clear charts, honest limits, "what I'd do with another week". A neat simple solution beats a messy clever one.

## AI tools in interviews

Rules differ. Some rounds forbid them, others expect them and watch how you check the output. **Ask beforehand.** Using one secretly can cost you the offer.
!! Ask the recruiter: "Which rounds are there, how long, and what does each focus on?" It's a normal question and rarely refused.
!! Don't study only what you like. Do one mock round for each type, and see where it hurts.
%% **Know the rounds. Train the weakest.**
Q: How would you prepare for an interview in two weeks?
A: Day 1: get the list of rounds, do one timed test per topic, and rank my weak points. Days 2–10: each day one weak topic, two coding or SQL problems, and 20 minutes of spaced review. Every third day, a mock interview aloud. Days 11–13: my projects and stories, the company's product, one system design a day. Last day: light review, sleep.
Q: What do you do when you don't know the answer?
A: Say so calmly, then show how I'd work it out: "I haven't used that directly. From the name, I'd guess it's about X, because… I would check Y." Interviewers value honest reasoning far more than bluffing, which they notice at once.
? You have five days left and are strong in ML theory but weak in SQL. You should
- read more ML theory
+ practise SQL every day
- learn a new framework
- rest for five days
= Your weakest required round decides.
? The best way to learn which rounds to expect is to
- guess
+ ask the recruiter
- prepare everything equally
- wait and see
= They want you to succeed, and usually tell you.

=== tell-your-project | Talking about your projects | 1
> Tell it as a story: problem, what you did, why you chose it, what came of it. Then be ready for five "why?" questions in a row.
@ A film trailer: short, clear, makes people want to see more. Not the entire film from minute one.
## The two-minute version

::flow Context: who had what problem? > Goal: which number? > Your part: "I", not "we" > Choices: why this, not that? > Result: number and effect > Lesson: what you'd do differently

**Example.** "Our support team sorted 3,000 tickets a day by hand, taking six hours on average. The goal was under one hour. I built a classifier for 12 categories. I started with TF-IDF and logistic regression at macro F1 of 0.71, then fine-tuned a small transformer to 0.83. I kept the small model rather than an LLM, because it answered in 20 ms on a CPU and data couldn't leave our servers. Unsure tickets go to people. Sorting time fell to 40 minutes. If I did it again, I'd fix the labelling guide first: a third of our errors were labels we disagreed on."

## Prepare these questions for every project

- How much data, from where, how labelled? What was wrong with it?
- What was the baseline?
- Why this model? What else did you try, and why did it lose?
- Which metric, and why? How did you validate?
- How is it deployed? Who uses it? How do you monitor it?
- What went wrong? What was the hardest part?
- What would you do with ten times the data? With half the time?
- What exactly was *your* part?

## Know your model

If it's on your CV, you must be able to explain how it works, its main settings and its weaknesses.
!! Don't invent numbers. If you may not share them, say "about a third faster" or "confidential, but in the order of…"
!! "We used XGBoost because it is the best" invites trouble. Give the reason in *your* case.
%% **Problem → Part → Pick → Proof → Lesson.**
Q: Tell me about yourself.
A: Three parts in about a minute. Present: "I'm a data scientist working on demand forecasting." Past: one or two steps that explain why I'm good at this, with a result. Future: why this role fits. I end there and let them ask. Not a walk through my entire CV.
Q: What was the most difficult problem in your project, and how did you solve it?
A: Choose a real one with a twist: a hidden data problem, a disagreement, or a model that failed in production. Say how I noticed it, which options I weighed, what I did and what changed. The interviewer wants to see how I think under trouble, so a failure well handled is better than a smooth story.
Q: Why did you choose that LLM rather than another?
A: Give the requirements first (quality on our test set, delay, cost, language, data rules). Then the comparison: "We ran 200 real questions through three models. A was 3 points better, but twice the price and slower. B met our target of 90% at half the cost, so we chose B and kept the interface open to switch." Even a small test like that beats an opinion.
? Which sentence is strongest in a project story?
- "We achieved very good accuracy."
+ "I raised recall from 62% to 81% at the same precision, which saved about 40 hours of review a week."
- "We used state-of-the-art deep learning with a large network, and the whole team was very happy with it."
- "The project was successful."
= It has your part, a number, a baseline and an effect.
? You are asked for confidential figures. You should
- give them anyway
- invent similar ones
+ describe relative improvements and say that details are confidential
- refuse to discuss the project at all, because of your contract
= That is honest, and it shows you can be trusted.

=== star-behavioural | Behavioural questions with STAR | 1
> Tell a true, specific story: situation, task, action, result. Spend most of the time on what you did.
@ A witness in court. "I'm generally a careful person" convinces nobody. "At 8:15 I checked the lock twice" does.
| Part | Share | Content |
|---|---|---|
| **S**ituation | 15% | where, when, what was at stake |
| **T**ask | 10% | your responsibility |
| **A**ction | 55% | what *you* did, step by step, and why |
| **R**esult | 20% | numbers, reaction, what you learned |

## Six stories cover almost every question

1. A conflict or disagreement
2. A failure or mistake
3. A project you led or pushed forward
4. Working with unclear requirements
5. Helping or convincing others
6. A tight deadline or a hard priority choice

Write each in ten lines. Practise aloud until it takes about two minutes. One story can answer several questions with another emphasis.

## An example

*"Tell me about a disagreement."* **S**: "Two weeks before launch, a product manager wanted to show our model's score to customers. **T**: I was responsible for the model and knew the scores weren't calibrated. **A**: Instead of just saying no, I showed her ten cases where '90% sure' was wrong a third of the time. I asked what she needed: customers should trust the result. I suggested three levels, high, medium and low, and calibrated the model in four days. **R**: We launched on time, complaints about wrong scores were near zero, and she now asks me earlier. I learned to ask for the aim behind a request first."

## Questions to ask them

"What would success look like after six months?" "How do models reach production here?" "What is the hardest part of this job?" "How do you decide what to work on?"
!! "I have no weaknesses" or "I'm a perfectionist" sounds false. Name a real one and what you do about it.
!! Never speak badly of a former boss or colleague.
%% **STAR**, and most of it is the **A**.
Q: Tell me about a time you failed.
A: Choose a real failure with your own share in it, not someone else's fault. "I shipped a churn model with a leak: a field filled in only after customers had left. Offline AUC was 0.95, live it was barely better than chance. I noticed in the second week, told my manager the same day, rolled it back and explained the cause. Since then I check for each feature when it is filled in, and we run every model in shadow first. We caught two similar cases that way."
Q: How do you handle a stakeholder who disagrees with your analysis?
A: First make sure I understand their view: they may know something that isn't in the data. I go back to the shared question, show the reasoning step by step with one simple chart, and state how sure I am. If we still disagree, I suggest a cheap test that would settle it. If they decide otherwise, I note the risk and support the decision.
? In a STAR answer, which part should be the longest?
- Situation
- Task
+ Action
- Result
= They want to know what you did and why.
? Asked for a weakness, the best answer is
- "I work too hard and care too much about quality."
- "I have none."
+ a real, not fatal weakness and what you are doing about it
- a weakness of your last employer
= It shows self-knowledge and the will to improve.

=== explaining-simply | Explaining technical things simply | 1
> Start with why it matters to them. Use one everyday picture. Give one number. Stop, and let them ask.
@ A doctor who says "a small valve in your heart leaks, like an old tap; we can fix it" and not "mitral regurgitation, grade two".
## Three levels for one idea: overfitting

- **To a child**: "He learned the answers, not the lesson. New questions confuse him."
- **To a manager**: "The model does well on past data but would disappoint on new customers. We'll test it on customers it has never seen before we trust it."
- **To an engineer**: "Training AUC 0.98, validation 0.79; variance dominates. I'd add regularisation and cut depth."

## The pyramid

Answer first, then reasons, then details. *"I recommend option B. It costs 10% more but halves complaints. Here is the evidence…"* Not a long journey with the result on the last slide.

## Turning numbers into meaning

| Instead of | Say |
|---|---|
| "Recall is 0.8" | "We catch 8 of 10 fraud cases" |
| "p = 0.03" | "It's unlikely that luck alone explains this" |
| "RMSE is 12" | "We're typically off by about 12 parcels a day" |
| "The interval is 2% to 6%" | "The gain is probably between 2 and 6 per cent; 4 is our best guess" |

## Uncertainty, honestly

Say what you know, what you don't, and what would change your mind. People trust a clear "I'm about 70% sure" more than false certainty.

## In a technical interview

Think aloud: "I see two ways. The first is simpler, but slow for large input. I'd start with…" It lets the interviewer help you, and shows your reasoning even if you run out of time.
!! Simple isn't the same as wrong. "The AI understands" may mislead. "It recognises patterns similar to past cases" is just as short, and true.
%% **Why, picture, number, stop.**
Q: Explain a random forest to a business manager.
A: "Imagine asking 500 advisers whether a customer will leave. Each has seen a slightly different set of past customers and asks different questions. Then they vote. One adviser may be wrong, but the majority is right far more often. In our test it found 8 of the 10 customers who left, so your team can call them in time."
Q: How do you explain that a model is wrong sometimes?
A: With a comparison and a plan: "It's right in about 9 of 10 cases. Today's manual process is right in 8 of 10. When it isn't sure, it asks one of your people. For the remaining errors, here's what happens and how we notice them." That moves the talk from perfection to improvement and safety.
? A manager asks for the result of your analysis. You start with
- the data sources and how you cleaned them
- the algorithm
+ the recommendation and its main reason
- the limitations
= Answer first. Details follow if they are wanted.
? "Our model has a precision of 0.9" in plain words:
- "It finds 9 out of every 10 real cases."
+ "When it raises the alarm, it's right 9 times out of 10."
- "It is 90% finished."
- "It is wrong 90% of the time."
= The first sentence describes recall.

=== case-estimation | Case and estimation questions | 2
> Nobody expects the exact number. They want to see you break a fog into pieces you can guess.
@ How heavy is an elephant? You don't know. But you know a car, and you can guess how many cars an elephant weighs.
## Estimation in five steps

::flow Clarify > Formula: break it up > Guess each piece aloud > Calculate with round numbers > Check: does it make sense?

**Example: how many pizzas are sold in Delhi in a day?** About 20 million people. Say 30% eat pizza at all: 6 million. On average once a month: 200,000 people a day. Two people share one: 100,000 pizzas. Check: with 1,000 places selling pizza, that is 100 each. Plausible.

## Business cases for data people

1. Which decision is it about?
2. Which number shows success?
3. What data exists? What would I look at first?
4. Hypotheses, the most likely first.
5. Analysis or experiment.
6. Recommendation, risk, next step.

**Example: "Should we offer free delivery above 500 rupees?"** Decision: launch or not. Metric: profit per customer, not orders alone. Hypotheses: people add items to reach 500; people who would have paid anyway now don't. Data: distribution of basket sizes: many just below 500 is promising. Test: random by customer, four weeks, watch profit, basket and returns. Risk: people split or return items.

## Useful numbers

World: about 8 billion people. India: about 1.45 billion. A year ≈ 250 working days, 8,760 hours. 1 GB ≈ 1,000 photos of 1 MB.
!! Don't calculate in silence. Your steps are the answer.
!! Round boldly: 86,400 → 100,000. And say whether you rounded up or down.
%% **Break, guess, multiply, check.**
Q: Your app's revenue rose 20%, but profit fell. How do you explore this?
A: Profit = revenue − costs, so costs rose more. Split revenue into customers × orders × basket, and costs into goods, delivery, discounts, marketing. Compare with the earlier period by product, region and channel. Typical causes: heavy discounts, a shift to products with low margin, or expensive new customers. I'd find the piece that explains most of the change, then ask whether it is a one-off or an investment.
Q: Estimate the storage needed for all photos uploaded to a chat app in a day.
A: Say 500 million active users, 2 photos each, 1 billion photos. After compression 200 KB each: 200 TB. With three copies: 600 TB a day, about 220 PB a year. I'd add that old photos can go to cheaper storage, and duplicates (forwarded pictures) need storing only once, which may halve it.
? In an estimation question, the interviewer mainly looks at
- how close you come to the exact result
+ how you structure and justify the steps
- your speed
- your memory for statistics
= A reasonable method with rough numbers beats a lucky guess.
? The profit per order fell while prices stayed the same. Where do you look first?
- The number of visitors to the website
+ Costs per order: goods, delivery, discounts
- The colour of the website
- The number of employees
= With price fixed, a lower profit per order must come from higher cost per order.

=== stay-calm-offer | The day itself, and the offer | 1
> Prepare the logistics, think aloud, recover from slips, and treat the offer as a conversation.
@ A pilot has a checklist, not because she forgets how to fly, but because nerves make everyone forget.
## Before

Test camera, sound and shared screen. Water, paper, pen. The job description and your six stories in key words. Sleep matters more than one more chapter.

## During a technical question

::flow Repeat the question > Ask about limits and edge cases > Say your plan > Do it, talking > Test with an example > Say what you'd improve

**Stuck?** Say what you've tried. Solve a smaller version. Take an example and work it by hand. Ask for a hint: using one well is a good sign.

**Made a mistake?** "Wait, that's wrong for an empty list. Let me fix it." Calm correction is a plus.

## After

Write down every question the same evening: it's the best study material you'll ever get. Send a short thank-you. If it's a no, ask for feedback, note one thing to improve, and go on. Rejection is often about fit or luck.

## The offer

- Look at the whole: base, bonus, shares, leave, learning, remote work, team.
- Know the market range before you speak.
- If asked early: "What range have you planned for this role?"
- Don't say yes on the phone. "Thank you, I'm delighted. May I have until Friday?"
- Ask politely and with a reason: "Given my experience with X and the market, could we get closer to Y?"
- Get it in writing before you resign.
!! Never lie about another offer or your present salary. It can come out, and end everything.
!! A wrong answer rarely ends an interview. Giving up does.
%% **Repeat, ask, plan, do, test.**
Q: What do you do if you get stuck in a coding interview?
A: Say aloud where I am: "This works but is O(n²); I'm looking for a way to avoid the inner loop." Then try the standard tools in turn: a hash map, sorting, two pointers, a heap, dynamic programming. Work a small example by hand. If nothing comes, finish the simple version first: a working slow solution is better than an unfinished fast one.
Q: Do you have any questions for us?
A: Always yes. Two or three that help me decide: how success is measured in the first six months, how a model gets from notebook to production, what the team finds hardest at the moment, and what the interviewer likes about working there. I listen to the answers, since I'm choosing too.
? You notice an error in your code while explaining it. You should
- hope nobody sees it
+ point it out and fix it
- start again from zero
- blame the editor
= Finding your own mistakes is precisely what they want to see.
? You receive an offer by phone. A good first reply is
- "Yes!"
- "I need double that amount, and I can only wait until tomorrow for your answer."
+ "Thank you, I'm very pleased. Could you send it in writing, and may I have a few days?"
- "I have a better one" (although you don't)
= Friendly, honest, and it gives you time to think.
