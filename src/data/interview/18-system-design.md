# ML system design
icon: network
color: #cc3a2a
group: Production and design
blurb: A framework that fits any prompt, then eight classic designs worked through.
why: The round with the highest stakes for ML and AI engineers. There is no single right answer. You're judged on structure, trade-offs and whether you drive the conversation.

=== design-framework | A framework for any ML design question | 1
> Clarify, frame, data, model, evaluate, serve, monitor. Say the plan first, then walk through it, and keep checking the time.
@ An architect doesn't start with the wallpaper. Who will live here? How many? What budget? Then the floor plan, then the pipes, then the paint.
::flow Clarify: goal, users, scale > Frame: input, output, metric > Data: sources, labels, features > Model: baseline first > Evaluate: offline, online > Serve: batch or online, delay > Monitor: drift, retrain

| Step | Minutes of 45 | What to say |
|---|---|---|
| Clarify | 5 | "Who uses it? How many? How fast? What's a costly mistake?" |
| Frame | 5 | "I'd treat it as ranking, predicting P(click)" |
| Data, features | 10 | labels, bias, leakage, freshness |
| Model | 8 | simple baseline → stronger, and *why* |
| Evaluate | 5 | offline metric, guardrails, A/B test |
| Serve | 7 | diagram, delay budget, caching |
| Monitor | 3 | drift, retraining, fallback |
| Wrap up | 2 | weak points, next steps |

## Numbers to have ready

A day has 86,400 seconds, roughly $10^5$. So 10 million requests a day ≈ 100 a second on average, and perhaps 300 at the peak. One million rows × 100 float32 features = 400 MB.

## What scores points

Naming trade-offs ("this costs 20 ms, but…"). Starting simple. Linking each choice to a requirement. Mentioning failure cases before you're asked.

## What loses points

Jumping to "I'd use a transformer". Silence. Forgetting labels. Ignoring how the prediction will be used.
!! Don't wait for questions. Drive, and check in: "Shall I go deeper into features, or move on to serving?"
!! Say your assumptions aloud and write them down. The interviewer will correct the wrong ones.
%% **C-F-D-M-E-S-M**: *Clever Foxes Don't Miss Easy Sunday Meals.*
Q: How do you choose between a simple and a complex model in a design interview?
A: I start with the simplest thing that could work, such as logistic regression or gradient boosting, since it sets a baseline, ships quickly and shows where errors lie. I move to something heavier only when I can name the reason: raw text or images, very many categories, a measured gap. And I weigh the gain against delay, cost and upkeep.
Q: How do you define labels when there are none?
A: Look for behaviour that stands in for them (clicks, returns, complaints), rules from experts, a small hand-labelled set for evaluation, or an LLM as labeller with human checks. For each I'd name its bias: clicks, for example, favour what was shown at the top.
? What should you do first when asked to "design a recommendation system"?
- Draw the model you know best
+ Ask about the goal, users, scale and limits
- Choose a database
- Discuss A/B testing
= Every later choice depends on these answers.
? 50 million requests a day is about how many per second on average?
- 50
+ 600
- 5,000
- 50,000
= 50,000,000 / 86,400 ≈ 580.

=== design-recommender | Design: a video recommender | 2
> A funnel: from millions, quickly pick hundreds, then rank them with care, then tidy the list.
@ Hiring. You don't interview 10,000 applicants. First you filter CVs, then you interview 20, then you make sure the team is balanced.
**Clarify.** Goal: long-term satisfaction, not just clicks. 100 million users, 10 million videos, answer within 200 ms.

::flow Candidates: 10M → 500 > Ranking: 500 → 50 > Re-ranking: variety, freshness, safety > Page

## Candidate generation (about 20 ms)

- **Two-tower model**: one network for the user, one for the video, compared by dot product. Video vectors are computed ahead and stored in a vector index.
- Plus other sources: followed channels, popular in your area, fresh uploads, similar to the last video.

## Ranking (about 80 ms)

A heavier model with rich features: user history, video, *and their combination*, time, device. It predicts several things: P(click), expected watch time, P(like), P(report). Then combine: score $=w_1\cdot$ watch $+\,w_2\cdot$ like $-\,w_3\cdot$ report.

## Labels and their traps

- **Position bias**: the top item is clicked because it's on top. Feed position as a feature in training and fix it when serving.
- **Clickbait**: clicks without watching. Use watch time and surveys.
- **Feedback loop**: we learn only about what we showed. Reserve a few per cent for exploration.

## Evaluate

Offline: recall@500 for candidates, NDCG for ranking, on *later* days. Online: watch time, returning after 7 days; guardrails: reports, variety, creators' share.

## Cold start

New video: content embedding + guaranteed exposure. New user: popular by region, quick questions, fast learning in the session.
!! Optimising only watch time can push people towards extreme or addictive content. Name guardrails yourself.
%% **Retrieve, rank, re-rank.**
Q: Why not run the ranking model on all videos?
A: Cost and time. 10 million videos at even 10 microseconds each would take 100 seconds per request. The first stage uses a cheap dot product with an approximate index to keep likely candidates; the heavy model spends its effort on a few hundred.
Q: How would you make recommendations react within the session?
A: Stream events into an online feature store, so "last 10 videos" updates in seconds. Compute the user tower at request time with these features, or use a sequence model over recent actions. Video vectors can stay precomputed. I'd measure whether the gain justifies the infrastructure.
? What is the main job of the candidate generation stage?
+ High recall at low cost
- Perfect ordering
- Explaining results
- Removing old users
= Anything missed here can never be shown, but exact order comes later.
? Position bias means that
- the model prefers items that were added recently
+ items shown higher get more clicks regardless of quality
- users live in different places
- the index is unsorted
= Without correction, the model learns to copy the old ranking.

=== design-fraud | Design: payment fraud detection | 2
> Decide in milliseconds, with rare and late labels, against people who adapt.
@ Airport security. Most travellers are honest and in a hurry. Everyone passes a quick check; a few get a closer look.
**Clarify.** 1,000 payments a second, 0.1% fraud, answer within 100 ms. A missed fraud costs the amount; a wrong block may cost a customer.

::flow Payment > Rules: known tricks, limits > Features: online store > Model: score > Decide: allow, ask for a code, review, block > Outcomes: chargebacks, analysts > Training

## Features

- **Speed**: payments in the last 1, 5, 60 minutes per card and per device.
- **Unlike you**: amount ÷ your usual amount, new country, new device, 3 a.m.
- **Connections**: how many cards on this device? Is this address linked to known fraud?

These need a streaming pipeline and point-in-time correct history.

## Model

Gradient boosting: strong on tables, fast, explainable with SHAP. Later, perhaps a graph model for fraud rings, and anomaly detection for new tricks.

## Labels

Chargebacks come 30 to 90 days later, so recent "good" payments are uncertain: leave them out, or treat them with care. Blocked payments have no outcome: let a tiny random share through to learn (within a loss limit agreed with the business).

## Threshold by cost

Block if $p\times\text{amount}>(1-p)\times\text{cost of a wrong block}$. For $p=0.02$ and 100,000 rupees: expected loss 2,000. That beats annoying a customer worth 500.

## Evaluate and run

PR-AUC, recall at a fixed number of reviews a day, money saved. Test on later weeks. Monitor block rate per hour and by country; retrain weekly; keep rules for quick response.
!! Accuracy is meaningless here: "never fraud" is 99.9% accurate.
%% **Rules for speed, model for skill, people for doubt.**
Q: Which matters more here, precision or recall?
A: Both, linked by cost. I'd set a limit on wrongly blocked good customers, or on the review team's capacity, and maximise fraud caught within it. There are more than two actions: a middling score can ask for a one-time code, which costs a good customer ten seconds and stops most thieves.
Q: How do you deal with fraudsters who adapt?
A: Retrain often on fresh labels, monitor features and score distribution for sudden changes, run unsupervised anomaly detection for new patterns, and let analysts add rules within minutes. Use signals that are hard to fake, such as device and network links, and never reveal which rule stopped a payment.
? Why leave out the most recent weeks' payments from training labels?
- They are too few
+ Chargebacks arrive late, so some fraud is still marked as good
- They contain more fraud than normal, which would bias the model
- To save memory
= Their labels aren't mature yet.
? A 3 per cent fraud probability on a payment of 50 rupees should probably be
- blocked
+ allowed
- sent to three analysts
- reported to the police
= The expected loss is 1.5 rupees, less than the cost of annoying a customer.

=== design-search | Design: product search | 2
> Understand the query, fetch by words and by meaning, rank by what satisfies people.
@ A good shop assistant hears "something warm for running", understands, walks to three shelves and hands you the best two.
**Clarify.** 5 million products, 2,000 searches a second at peak, within 200 ms. Goal: buying what you were looking for.

::flow Query > Understand: spelling, category, brand > Retrieve: BM25 + vectors > Rank: learning to rank > Business: stock, variety > Results

## Understanding the query

Spelling ("addidas"), synonyms, language, attributes ("red dress under 2000" → colour, category, price filter). A small fast model, with an LLM to prepare data offline.

## Retrieval

Hybrid: inverted index for exact words, vectors for meaning. Merge with reciprocal rank fusion. Apply filters (in stock, price) *inside* the search, not after it.

## Learning to rank

| Kind | Learns |
|---|---|
| Pointwise | a score for each item |
| Pairwise | which of two is better (RankNet) |
| Listwise | the whole order (LambdaMART optimises NDCG) |

Features: text match, clicks and purchases for this query, price, rating, delivery time, personal taste.

**Labels**: purchase = 4, cart = 3, click = 1, seen and skipped = 0, corrected for position. Plus human ratings for a sample.

## Evaluate

NDCG@10, MRR, recall of retrieval. Online: conversion per search, searches with no result, repeat searches. **Interleaving** mixes two rankings in one list and needs far fewer users than an A/B test.

## Worked example: NDCG

Ratings in shown order: 3, 0, 2. $DCG=\frac{3}{\log_22}+0+\frac{2}{\log_24}=3+1=4$. Ideal 3, 2, 0: $3+\frac2{1.585}=4.26$. $NDCG=0.94$. (Another common form uses $2^{rel}-1$ on top.)
!! The most frequent queries are easy. Look at the "long tail" separately; that is where half of all searches live.
%% **Understand, fetch, rank, check.**
Q: Why combine keyword and vector search?
A: They fail differently. Keywords find exact models and brands ("WH-1000XM5"), but miss synonyms. Vectors understand "headphones that cancel noise", but blur similar model numbers. Merging both raises recall, and the ranker sorts it out.
Q: How do you handle queries that return nothing?
A: Track them. Fix spelling, loosen filters step by step, fall back to vector search, show the category or popular items, and say so openly. The list of such queries is also a gift for the purchasing team: it shows what people want and we don't sell.
? What does NDCG measure?
- The speed of search
+ How close the order is to the ideal, with more weight at the top
- The number of clicks on the first result, divided by all searches
- The size of the index
= A value of 1 means the ideal order.
? Filtering by "in stock" should happen
- after the top 10 are chosen
+ during retrieval
- in the browser
- never
= Otherwise, all ten may be removed and the page is empty.

=== design-support-bot | Design: a support assistant with RAG | 2
> Answer from approved documents, act through safe tools, and hand over to a person when unsure.
@ A new employee with the handbook open. She looks things up, does simple tasks, and knows when to call her manager.
**Clarify.** 20,000 conversations a day, 5 languages, help articles that change weekly, order data in an API. Success = solved without a person *and* the customer is satisfied. A wrong promise about money is the worst mistake.

::flow Message > Safety: private data, attacks > Router: question, action, other > RAG or tools > Check: grounded? allowed? > Answer or hand over

## Knowledge

Split articles by heading with title and date. Hybrid search, re-rank, keep the best 5. Re-index within minutes of a change. Filter by country and product.

## Actions

`get_order(id)`, `start_return(id)`. Identity comes from the log-in, never from the chat. Refunds above a limit need a person.

## Model choice

A small model for routing and simple questions, a larger one for hard ones. Streaming, first words within a second. Cache the fixed prompt.

## Evaluate

- 300 real questions with approved answers, including "I don't know" cases, in all languages.
- Retrieval recall@5, faithfulness, correct tool use, tone.
- Online: solved rate, hand-over rate, return within 48 hours for the same issue, satisfaction.

## Costs

20,000 × 4 turns × 3,000 tokens = 240 million input tokens a day. Shorter context and caching matter.

## Risks

Prompt injection through e-mails, promises that bind the company, private data in logs, an outdated article. Each needs a control and an owner.
!! "Contained" isn't the same as "solved". Customers who give up look like successes unless you check whether they come back.
%% **Ground, act safely, know when to ask.**
Q: How would you launch this safely?
A: Step one: suggestions to human agents only, who accept or edit; that also yields test data. Step two: automatic answers for the ten safest topics, for 5% of users. Step three: widen by topic as solved rate and complaints allow. At every step, an easy way to a person, and a switch to turn it off.
Q: The assistant gives outdated information. How do you prevent it?
A: Give each article an owner and an expiry date, re-index on change, remove old versions from the index, and prefer newer documents in ranking. Show the source and its date in the answer. Watch for questions whose answers cite old pages, and add tests for facts that changed recently.
? The best way to know which customer is asking about an order is
- to ask for the name and order number in the chat
+ to use the logged-in identity from the session
- to let the model guess
- to use the order number alone
= Anything typed can be false or malicious.
? Which metric would reveal customers who gave up?
- Share of chats handed over to a person
+ Return for the same issue within 48 hours
- Tokens per answer
- Retrieval recall
= They seem "contained", but come back with the same problem.

=== design-ads-ctr | Design: predicting ad clicks | 3
> Predict P(click) for billions of events, very fast, and with honest probabilities, because money is multiplied by them.
@ A market trader who must say within a second how likely each passer-by is to buy. If she is always too optimistic, she pays too much for her stall.
**Why calibration matters.** Ads are ranked by expected value: $bid\times P(\text{click})$. If the model says 4% when the truth is 2%, advertisers are charged or ranked wrongly, although the *order* may be perfect.

**Clarify.** 100,000 requests a second, 1–2% click rate, 50 ms in all.

## Features

Mostly categories with millions of values (user, ad, site, words), and their combinations. **Hashing** into fixed buckets; **embeddings** for dense models. Counters: clicks for this ad in the last hour.

## Models, in order of history

1. **Logistic regression** with crossed features, updated online (FTRL).
2. **Boosted trees** whose leaves feed a logistic regression.
3. **Factorisation machines**: learn pairs of features through vectors.
4. **Wide & Deep**: a linear part *memorises*, a deep part *generalises*.
5. **DLRM, DeepFM, DCN**: learn crosses automatically. **DIN** uses attention over past behaviour.

## Data

Billions of rows. Keep all clicks and sample 1 in 10 non-clicks, then correct:

$$p=\frac{p'}{p'+(1-p')/w}$$

with $w$ = the share of negatives kept.

**Worked example.** $p'=0.2$, $w=0.1$: $p=\frac{0.2}{0.2+0.8/0.1}=\frac{0.2}{8.2}=0.024$.

**Delayed feedback**: a click may come minutes later, a purchase days later. Wait, or correct later.

## Evaluate

Log loss (sensitive to calibration), AUC (order), predicted ÷ actual clicks (should be 1.0). Online: revenue *and* user experience.
!! After sampling negatives, forgetting to correct makes every probability several times too high.
%% **Order wins the slot; calibration sets the price.**
Q: Why is log loss often preferred to AUC for click models?
A: Because the probability itself is used: it is multiplied by the bid. AUC looks only at order and wouldn't notice if all predictions were doubled. Log loss punishes wrong levels as well as wrong order. I'd watch both, and calibration by segment.
Q: How do you keep the model fresh?
A: Click behaviour and ads change by the hour. Update counters by streaming, retrain or fine-tune several times a day on recent data, start from the last weights, and check calibration on the newest hour before release. Fall back to the previous version if the check fails.
? You keep all positives and 5% of negatives, and don't correct the output. The predicted click rate will be
- too low
+ too high
- exact
- zero
= The training data contains far more positives than reality does.
? In Wide & Deep, the wide part is good at
+ memorising specific feature combinations
- generalising to unseen combinations
- reading images
- reducing memory
= The linear part remembers rules seen often; the deep part generalises.

=== design-forecast-stock | Design: demand forecasting for shops | 2
> The forecast is not the goal. The order is. Design from the decision backwards.
@ Packing a picnic. Too little food: hungry friends. Too much: waste. You plan for "a bit more than expected", depending on which is worse.
**Clarify.** 1,000 shops × 20,000 items. Orders are placed every night and arrive in 2 days. Fresh food spoils in 3 days. Cost: a lost sale 30 rupees, a wasted item 10.

**Frame.** Predict the *distribution* of demand for the days covered. Order the $\frac{30}{30+10}=75$th percentile, minus stock on hand and on the way.

## Data traps

- **Sales aren't demand.** Zero sales with an empty shelf means unknown demand. Mark these days and leave them out or estimate them.
- Promotions, holidays, weather, a competitor opening.
- New items: borrow from similar ones.

## Model

One global LightGBM with quantile loss. Features: lags, rolling means, price, promotion, calendar, weather *forecast* (as known then, not the weather that came), shop and item attributes.

20 million series: train on a sample or by category, predict in parallel in batch at night. No online service is needed.

## Evaluate

Rolling backtest with the true lead time. Pinball loss and WAPE by category, against seasonal naive. Then *simulate the shop*: with these orders, how many lost sales and how much waste? Then a trial in 50 shops against 50 similar ones.

## Run

::flow 22:00 sales arrive > Checks > Features > Predict > Order proposal > Managers may change it > 02:00 sent

Fallback: last week's same day. Monitor bias by category, coverage of quantiles, and how often managers overrule, a sign of missing knowledge.
!! Minimising average error isn't minimising cost when the two mistakes cost differently.
%% **Decision → quantile → forecast → order.**
Q: How do you handle promotions in forecasting?
A: As known-in-advance features: discount, type, position in the leaflet, days since the last one. A global model learns the lift from similar items. I also model dips after a promotion, when cupboards are full, and effects on neighbouring products. I check errors on promotion days separately, since they matter most and are rare.
Q: Sales were zero for five days. What do you conclude?
A: Nothing yet. I look at stock: if the shelf was empty, demand was hidden, and training on zeros would teach the model to order nothing, which keeps the shelf empty. I'd mark those days as missing and estimate demand from similar shops or days.
? A lost sale costs 40, a wasted item 10. Which quantile of demand should you order?
- 50%
+ 80%
- 20%
- 95%
= 40 / (40 + 10) = 0.8.
? Which weather data may be used as a feature when training?
- The weather that really happened on the day of the sale
+ The forecast that was available when the order was placed
- The yearly average only
- None
= In production you have only a forecast. Training on the true weather leaks information.

=== design-llm-platform | Design: serving LLMs to a whole company | 3
> One gateway for all teams, the right model for each request, and strict control of data, speed and money.
@ An airport. Many airlines, one tower. Everyone passes security, gets a runway, and nobody blocks the others.
**Clarify.** 200 internal apps, 5 million requests a day, some data must not leave the country. Chat needs a quick first word; reports can wait.

::flow Apps > Gateway: log-in, limits, masking, logs > Router: by task, privacy, cost > Hosted APIs or own GPUs > Answer: streamed

## The gateway does

- Keys and budgets per team, rate limits.
- Masks private data; blocks forbidden uses.
- Retries and fallback to another provider.
- Prompt and semantic caches, kept separate per team.
- Traces: prompt version, tokens, delay, cost.

## Own GPUs: a size estimate

Peak: 5 million a day ≈ 58 a second on average, say 200 at peak. If 20% go to the own model: 40 a second × 400 output tokens = 16,000 tokens a second. If one GPU with continuous batching gives about 2,000 tokens a second for a mid-size model (**measure this**), you need 8, plus spares: 12.

**Memory** per GPU: 8B model in 8-bit ≈ 8 GB, the rest for KV caches. Long chats eat memory quickly.

Separate queues for chat (low delay) and batch (high throughput). Scale on queue length and cache use, not CPU.

## Quality

Each app owns a test set. New model versions must pass all critical ones before the alias moves. Canary per app.

## Failure

Provider down → fallback model with adapted prompt. GPU pool full → queue with a clear message, shorter outputs. Runaway agent → stop at its budget.
!! Changing the model behind an alias without tests will break somebody's prompt.
!! Shared caches can leak answers between users. Include the user's rights in the cache key.
%% **Gateway, router, engines, eyes** (gateway, routing, serving, observability).
Q: How do you decide which requests go to a small model?
A: Start with rules by app and task type: classification and extraction go to small ones, open reasoning to large. Then train a light router on logged cases where both models' answers were scored, to predict whether the small one suffices. Escalate when the small model is unsure or a check fails. Measure cost per *successful* answer, not per call.
Q: What would you monitor?
A: Per app and model: requests, time to first token and p95 total time, tokens per second, errors, cost against budget, cache hit rate, GPU memory and queue length. For quality: faithfulness and refusals on samples, user feedback, schema failures. For safety: blocked inputs and private data found. With alerts to the owner of each app.
? Which signal is best for autoscaling an LLM server?
- CPU load of the server
+ Queue length and KV cache use
- Number of files
- Time of day only
= The GPU and its memory are the limits, and waiting requests show it first.
? Why keep caches separate by access rights?
- To save tokens, because each group asks about different subjects
+ So a user never gets an answer built from data they may not see
- To speed up the GPU
- To reduce temperature
= A cache hit skips the permission check unless the key includes it.
