name: AI and GenAI engineer
icon: sparkles
role: ai-engineer
prep: ai-engineer
order: 3
line: Language models, retrieval, agents, evaluation and the ordinary engineering that makes them dependable.

=== fresher
> They look for solid Python, one working project and honest answers about where it fails.
- Online test | Python, basics, sometimes prompts | /interview/python
- Technical round | transformers, prompts, retrieval, an API | /interview/llms
- Project and HR | show it, explain it | /interview/interview-craft/tell-your-project
~ llms/tokenisation, llms/attention, genai-apps/rag-basics, genai-apps/prompt-engineering, python/oop
## concepts
Q: Encoder-only, decoder-only, encoder-decoder: when do you use each?
A: An encoder reads the whole text in both directions, which suits classifying, searching and tagging (BERT). A decoder sees only what came before and writes the next token, which suits chat and writing (the GPT family). An encoder-decoder reads one text and writes another, which suits translation and summaries (T5). Today large decoders do nearly everything, but a small encoder is still cheaper and faster for classifying a million tickets.
Q: What do BLEU, ROUGE and BERTScore measure, and why aren't they enough?
A: BLEU counts shared word groups and leans to precision, and grew up in translation. ROUGE leans to recall and is used for summaries. BERTScore compares meaning through embeddings. All three need a reference answer, and none knows whether a statement is true: "the refund takes 5 days" and "15 days" score nearly the same. For assistants I check facts and grounding against sources.
Q: What is the difference between a system prompt and a user message, and is the system prompt a secure place?
A: The system prompt sets role, rules and format, and the model is trained to give it more weight. It isn't a lock. Users can often get it out or work around it. So I never put passwords or private data in it, and I never rely on it for permissions. Those belong in code that runs outside the model.
## code
Q: Write cosine similarity and use it to find the best passage for a question.
A: It compares directions and ignores length. With vectors scaled to length one, it is a plain dot product.
```python
import numpy as np
def best(query, passages, k=1):
    P = passages / np.linalg.norm(passages, axis=1, keepdims=True)
    scores = P @ (query / np.linalg.norm(query))
    order = np.argsort(-scores)[:k]
    return [(int(i), round(float(scores[i]), 2)) for i in order]
print(best(np.array([1.0, 1.0]), np.array([[1, 0], [2, 2.1], [0, 3]]), 2))   # [(1, 1.0), (0, 0.71)]
```
I ask what happens with a zero vector, and mention that an index such as HNSW replaces the full comparison when there are millions.
Q: The model should return JSON, but sometimes adds text around it. Handle it.
A: Use the provider's structured output if there is one. Then check in code anyway, and never trust the shape.
```python
import json, re
def parse(text, need=("name", "amount")):
    m = re.search(r"\{.*\}", text, re.S)
    if not m: return None, "no JSON found"
    try: d = json.loads(m.group())
    except ValueError as e: return None, f"broken JSON: {e}"
    missing = [k for k in need if k not in d]
    return (None, f"missing {missing}") if missing else (d, None)
print(parse('Sure! {"name": "Asha", "amount": 800} Anything else?'))
print(parse("Sorry, I can't"))
```
On an error I ask once more with the message included, then fall back to a clear failure. I count how often that happens.
## project
Q: How do you know that your chatbot's answers are right?
A: The weak answer is "I tried it and it looked good." The strong one has a small set: "I wrote 60 questions from the documents, with the facts each answer needs, ten of them with no answer in the documents. Version one got 41 right and invented an answer seven times out of ten. After better splitting and a rule to say 'I don't know', it was 52 and one." Sixty questions take an afternoon and put you ahead of most candidates.

=== mid
> Two to four years. Expect deep questions on your retrieval or agent project, then live coding of a service.
- Technical depth | retrieval, agents, evaluation | /interview/genai-apps
- Hands-on | a small API with checks, retries, async | /interview/python
- Design | serving, cost, safety | /interview/system-design/design-support-bot
- Manager and HR | your own part, pay, fit | /interview/leading/managerial-round
~ genai-apps/chunking-reranking, genai-apps/rag-evaluation, genai-apps/agents, python/concurrency-memory, genai-apps/cost-latency
## concepts
Q: A question needs facts from two documents: "Did the 2025 policy raise the limit set in 2023?" How do you build that?
A: One search for the whole question often finds neither well. I split it into steps: find the 2023 limit, find the 2025 limit, compare. That can be a fixed plan for known kinds of question, or a model that decides the next search with a limit on steps. Documents need dates as filters. A graph of entities helps when the links themselves are the question, but it's costly to build, so I try plain steps first. I test retrieval for each step, not only the final answer. [A candidate at EPAM reported](https://leetcode.com/discuss/post/7876633/epam-systems-senior-ai-engineer-intervie-4l0h/) questions on exactly this.
Q: How do you find answers inside tables in PDFs?
A: Plain text splitting tears rows from their headings. I detect tables, keep each with its title and headings, and store it as Markdown or as rows such as "Region: South, Quarter: Q2, Sales: 41". For sums and comparisons I load the numbers into a table and let code calculate, because language models are weak at arithmetic over many cells. I check with questions whose answers sit in one cell, in a merged cell and across two pages.
Q: Precision, recall and MRR for retrieval: what does each tell you?
A: For a question with known right passages, **recall at k** asks how many of them were among the first k: if it's low, the model can't answer, whatever the prompt. **Precision at k** asks how much of what we fetched is useful: if it's low, we pay for noise and confuse the model. **MRR** is the average of 1 divided by the place of the first right passage: found at places 1, 2 and 4, it is $(1 + 0.5 + 0.25)/3 \approx 0.58$. Recall first, then order.
## code
Q: Call a slow model for 100 texts, at most 10 at once, and survive failures.
A: A semaphore limits the number, a timeout stops hanging calls, and retries wait longer each time with a little chance added, so that they don't all return together.
```python
import asyncio, random
async def call(text):                       # stands in for a real model
    await asyncio.sleep(0.01)
    if random.random() < 0.2: raise ConnectionError("busy")
    return text.upper()
async def safe(text, gate, tries=6):
    for n in range(tries):
        try:
            async with gate: return await asyncio.wait_for(call(text), timeout=2)
        except (ConnectionError, asyncio.TimeoutError):
            await asyncio.sleep(0.01 * 2 ** n + random.random() / 100)
    return None                             # the caller decides what to do
async def main():
    gate = asyncio.Semaphore(10)
    return await asyncio.gather(*(safe(f"t{i}", gate) for i in range(100)))
random.seed(3); out = asyncio.run(main()); print(len(out), out[0])   # 100 T0
```
I retry only what can succeed later: busy and timeout, yes, a bad request, no.
Q: Write a small tool-using loop with a limit.
A: The model proposes, code decides whether it may, runs it and returns the result. Steps are counted, and unknown tools are refused.
```python
def model(history):                         # stands in for a real model
    seen = [h for h in history if h[0] == "tool"]
    return ("answer", f"It is {seen[-1][1]} degrees.") if seen else ("call", "weather", "Pune")
TOOLS = {"weather": lambda city: {"Pune": 24}.get(city)}
def run(question, limit=5):
    history = [("user", question)]
    for _ in range(limit):
        step = model(history)
        if step[0] == "answer": return step[1]
        _, name, arg = step
        history.append(("tool", TOOLS[name](arg) if name in TOOLS else "no such tool"))
    return "Stopped: too many steps"
print(run("How warm is it in Pune?"))   # It is 24 degrees.
```
## design
Q: How do you keep an assistant on the newest version of a policy?
A: Each passage carries a document id, a version and the dates it is valid. On update I add the new version, mark the old one as ended and remove it from normal search in one step, so the two never mix. Questions about the past can still ask for it with a date. I show the source and its date in the answer. A daily check compares the index with the document store, and my test set has questions whose answer changed.
Q: Users type phone and card numbers into your assistant. What do you do?
A: Find and mask them before the text reaches the model, the logs or the traces, and put them back only where the user must see them. Patterns catch card and phone numbers, a small model catches names and addresses. I collect less in the first place, limit how long anything is kept, and check the contract on what the model provider stores. I test with made-up numbers in odd formats, and I check the logs, where leaks usually hide.
## manager
Q: What was your own part in this project?
A: Use "I" for what you did and "we" for the rest. "We were four. I built the retrieval and the test set. Meera built the interface. The hardest thing I did was to show that our splitting lost the table headings, which raised correct answers from 68% to 81%." If you can't separate your part, they'll assume it was small.

=== senior
> They want judgement: when not to use an agent, what to measure, and what happens when it goes wrong.
- Depth | failure stories, evaluation, safety | /interview/genai-apps
- System design | many users, several teams, cost | /interview/system-design/design-llm-platform
- Coding | a medium problem, or a service | /interview/dsa
- Leadership | choices, mentoring, stakeholders | /interview/leading
~ genai-apps/multi-agent, genai-apps/guardrails-security, system-design/design-llm-platform, llms/inference-serving, leading/tech-lead
## concepts
Q: A user writes: "Delete all orders older than a year." Your assistant has access to the database. What stops it?
A: Several walls, none of them the prompt. The assistant's database user can only read. Changes go through narrow tools such as `cancel_order(id)`, which check the person's rights in code. Anything that changes data shows a summary and waits for a person's yes. Bulk actions don't exist as a tool. Everything is logged with who asked. Then I attack it in tests, including instructions hidden inside documents. Questions on [risky tool use were reported](https://survival8.blogspot.com/2026/03/interview-at-indian-it-services-mnc-for_18.html) for a lead AI role.
Q: When is a multi-agent system the wrong answer?
A: Most of the time. Each agent adds delay, cost and a place to misunderstand. If each of five steps is right 95% of the time, the chain is right $0.95^5 \approx 77\%$. I start with a fixed flow, move to one agent with tools if the path can't be known beforehand, and split only when parts need different tools, rights or contexts, or can run side by side. I'd show with the same test set that the split is better.
Q: Your evaluation uses a model as the judge. How do you know the judge is right?
A: I take 200 answers, let two people grade them with a written scale, and compare. People must agree with each other first, or the scale is unclear. Then I look at the judge's agreement beyond chance and at where it errs: longer answers, its own style, the first of two options. I shuffle the order, ask for one yes/no question at a time, and repeat the comparison whenever the judge's model changes.
## design
Q: Design an assistant that answers in eight Indian languages.
A: **First:** which languages do the users really write, including Hindi in Latin letters? **Retrieval:** a multilingual embedding model that finds English documents for a Tamil question, tested per language. **Writing:** answer straight from the source in the user's language, rather than translate twice, unless quality is poor there. **Terms:** a fixed list for product names and legal words. **Evaluation:** native speakers and at least 100 questions per language, because an average hides the weak ones. **Cost:** some scripts need two to four times as many tokens. **Fallback:** where quality is below the bar, say so and offer a person.
Q: Traffic will grow ten times. Your assistant costs ₹2 per answer. What is your plan?
A: Measure where the money goes: usually long context and a large model for easy questions. Then in order of ease: cache the fixed part of the prompt, answer repeated questions from a checked cache, fetch fewer and better passages, send easy questions to a small model with a test that decides, shorten answers. At high and steady volume I compare running an open model. After each step the quality set must hold. A third of the cost is a realistic aim, and I'd show the curve rather than promise it.
## manager
Q: Leadership wants "agents everywhere" this quarter. How do you respond?
A: With a list and not a lecture. I take their five ideas and sort them by value, by the harm of a mistake and by whether we have data. Two look good, one needs only a form, two aren't ready. I offer one live in six weeks with a number to judge it by. That turns excitement into something real, and it gives me evidence for what comes next.

=== lead
> Architect or lead. You shape the platform, the rules and the people who build on it.
- Architecture | choices, limits, vendors | /interview/system-design/design-llm-platform
- Deep dive | quality, security, cost in your system | /interview/genai-apps/guardrails-security
- Coding | often still one problem | /interview/dsa
- Client or leadership | explain it simply | /interview/interview-craft/explaining-simply
~ system-design/design-llm-platform, genai-apps/frameworks-mcp, leading/tech-lead, leading/planning-delivery
## design
Q: What belongs in a shared AI platform, and what should stay with the teams?
A: Shared: one gateway to models with keys, limits, logs and cost per team, masking of private data, tools for evaluation and traces, approved ways to connect data, and a catalogue of tools with their rights. With the teams: prompts, test sets, the flow and the product decisions, because they know their users. The platform must save a team weeks, otherwise they'll go round it. I'd start with the gateway and evaluation, since both pay off with the second team.
Q: How do you prevent being locked to one model provider?
A: I keep the prompts, test sets and logs ours and portable, and put one thin interface in front of the models. I run the test set on a second provider each month, so I know the price of moving. I don't chase perfect independence: using a provider's special features is fine when the gain is clear and written down. The real lock is usually not the code. It's having no test set, because then nobody dares to change anything.
## manager
Q: A client says: "Your bot gives wrong answers." How do you lead the first meeting?
A: I ask for ten examples and go through them with the client, sorting each: wrong document, document missing, wrong reading, or the answer was right and the expectation different. In most meetings two causes explain eight of ten. I agree with them on what "right" means, and turn the examples into the first test set. I leave with two repairs, a date and a number that we'll both watch. Defending the model would win the argument and lose the client.

=== manager
> You answer for value, safety and a team in a field that changes each month.
- People | growth in a fast field | /interview/leading/people-manager
- Value and risk | what to build, what to refuse | /interview/leading/incidents-decisions
- Technical judgement | spot the weak design | /interview/genai-apps
~ leading/people-manager, leading/planning-delivery, genai-apps/guardrails-security, genai-apps/rag-evaluation
## manager
Q: How do you decide which AI projects to stop?
A: Each starts with a number and a date: "By March, 30% of tickets solved without a person, with no fall in satisfaction." At the date we look. Below half the goal with no clear cause, we stop. Close to it, one more step. I stop projects with thanks and a short note on what we learned, so that nobody keeps a weak one alive out of fear.
Q: How do you help engineers who worry that AI will take over their work?
A: I take it seriously and talk about the work itself. I show what changes in our team this year: less writing of routine code, more checking, design and talking to users. I give time to learn on real tasks, let people share what works, and I'm honest that I can't promise what nobody knows. What I can promise is early and open information about our own plans.
Q: Who is responsible when the assistant gives a customer harmful advice?
A: We are. Inside, there is one named owner for the product, a list of topics it must hand to a person, a log of each answer with its sources, and a way to switch it off in minutes. When it happens: reach the customer, stop that kind of answer, find the gap, add the case to the tests. Laws differ by country and field, so legal joins before launch and not after the first complaint.
