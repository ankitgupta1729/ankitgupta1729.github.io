name: Software engineer
icon: code-xml
role: software-engineer
prep: software-engineer
order: 6
line: Data structures, clean code, databases, system design and ownership, for backend, frontend and full-stack jobs.

=== fresher
> Problem solving in one language that you know well, and a project you can defend line by line.
- Online test | two or three coding problems, aptitude | /interview/aptitude
- Technical round | coding live, object-oriented ideas, databases | /interview/cs-fundamentals
- HR or managerial | projects, place, learning | /interview/hr-round
~ aptitude/apt-numbers, dsa/hashing, dsa/arrays-two-pointers, dsa/trees, cs-fundamentals/oop-solid, sql/joins
## concepts
Q: What happens between typing a web address and seeing the page?
A: The browser looks for the address of the name, in its cache and then by DNS. It opens a TCP connection, agrees on encryption through TLS, and sends an HTTP request. A load balancer may pass it to a server, which runs code, asks a database or cache and answers with HTML. The browser reads it, fetches styles, scripts and pictures, builds the page and paints it. I'd go deeper where you like: this question exists so that you can choose.
Q: What is the difference between an array and a linked list, in practice?
A: An array lies in one piece, so reaching item 500 takes one step, and walking through it is fast because the processor loads neighbours together. Inserting in the middle moves everything behind it. A linked list inserts in one step once I'm there, but reaching the place means walking. In real code an array or dynamic list wins nearly always. Linked lists live inside other structures, such as an LRU cache.
Q: What do stack memory and heap memory hold?
A: The stack holds the calls in progress: parameters, local variables, where to return. It's quick, and it empties by itself when a function ends. Endless recursion fills it: stack overflow. The heap holds objects that must live longer, and it's cleaned by the garbage collector or by the programmer. In Java a local variable of type `User` sits on the stack and points to an object on the heap.
## code
Q: Merge overlapping time slots.
A: Sort by start. Then either stretch the last slot or begin a new one.
```python
def merge(slots):
    out = []
    for s, e in sorted(slots):
        if out and s <= out[-1][1]: out[-1][1] = max(out[-1][1], e)
        else: out.append([s, e])
    return out
print(merge([(9, 11), (13, 14), (10, 12)]))   # [[9, 12], [13, 14]]
```
Sorting costs $n \log n$, the walk costs $n$. I ask whether 9 to 10 and 10 to 11 count as touching. Here they join. The `max` handles a slot that lies inside another.
Q: Find the length of the longest part of a text without a repeated character.
A: A window that grows on the right, and jumps on the left when a character comes back.
```python
def longest(s):
    last, left, best = {}, 0, 0
    for i, c in enumerate(s):
        if last.get(c, -1) >= left: left = last[c] + 1
        last[c] = i; best = max(best, i - left + 1)
    return best
print(longest("abcabcbb"), longest("abba"), longest(""))   # 3 2 0
```
"abba" is the test that catches most wrong answers, because the left edge must never move back.
## project
Q: Why did you choose this database in your project?
A: "Because I knew MySQL" is honest and not enough. Add what fits: "The data is orders and customers with clear links, and an order must be saved completely or not at all. So a relational database. For the chat messages alone I might have chosen something else." If you chose badly, say what you'd do now. They want to hear reasons, and not a perfect project.

=== mid
> Two to four years. Clean code under time pressure, low-level design, and things you've run in production.
- Coding | one or two medium problems | /interview/dsa
- Low-level design or machine coding | classes, or a small working app | /interview/software-design/class-design
- System design, lighter | a service and its data | /interview/software-design
- Hiring manager | ownership, conflicts | /interview/leading/managerial-round
~ software-design/class-design, software-design/caching-cdn, dsa/graphs, dsa/dynamic-programming, sql/indexes-optimisation
## concepts
Q: Your API is slow for some users only. How do you find the reason?
A: I find what those users share: region, size of account, app version, time. I take one slow request and follow it through the services with its id. Often it's a customer with a hundred times more rows, and a query without a fitting index, or one query per row (the "N plus one" problem). I compare p50 and p99, because an average hides this. After the repair I add a limit, such as paging, so the next large customer doesn't meet it again.
Q: How do you add a column to a table with 200 million rows without stopping the service?
A: In steps that each work with old and new code. Add the column empty, which is quick in modern databases. Release code that writes both old and new. Fill old rows in small batches with pauses. Switch reading to the new one, check, and remove the old later. I try it on a copy first to see locks and time. The rule is expand, move, then shrink.
## code
Q: Design a parking lot in code.
A: Ask: kinds of vehicles, several floors, pricing? Then the nouns with one duty each: `Spot` (size, free), `Ticket` (spot, time), `Lot` (finds a spot, takes it back), `Price` (a rule that can be exchanged).
```python
import heapq
from itertools import count
class Lot:
    def __init__(self, spots):                       # {"car": 2, "bike": 1}
        self.free = {k: list(range(n)) for k, n in spots.items()}; self.open, self.ids = {}, count(1)
    def enter(self, kind, now):
        if not self.free.get(kind): return None      # full
        t = next(self.ids); self.open[t] = (kind, heapq.heappop(self.free[kind]), now); return t
    def leave(self, ticket, now, price=lambda k, h: {"car": 40, "bike": 10}[k] * max(1, -(-h // 1))):
        kind, spot, start = self.open.pop(ticket); heapq.heappush(self.free[kind], spot)
        return price(kind, now - start)
p = Lot({"car": 1}); a = p.enter("car", 0)
print(p.enter("car", 1), p.leave(a, 2.5), p.enter("car", 3))   # None 120.0 2
```
The heap gives the nearest free spot. Then I speak about two cars at once: taking a spot must be one step, with a lock or in a database transaction.
Q: Limit each user to 100 requests a minute.
A: A token bucket: tokens flow in steadily, each request takes one, and a full bucket allows a short burst.
```python
import time
class Bucket:
    def __init__(self, rate, size): self.rate, self.size, self.users = rate, size, {}
    def allow(self, user, now=None):
        now = time.monotonic() if now is None else now
        tokens, last = self.users.get(user, (self.size, now))
        tokens = min(self.size, tokens + (now - last) * self.rate); ok = tokens >= 1
        self.users[user] = (tokens - ok, now); return ok
b = Bucket(rate=1, size=2)
print([b.allow("u", t) for t in (0, 0, 0, 1)])   # [True, True, False, True]
```
With several servers the counts live in Redis, changed in one atomic step. I return 429 with a hint when to try again, and decide what happens if Redis is down.
## design
Q: Design a service that sends notifications by mail, SMS and push.
A: Other services send an event, not a finished message. A queue takes it, so a slow mail provider never holds up an order. Workers look up the user's wishes, fill a template, and send through an adapter for each provider, with a second provider as a backup. Each message has a key so that a repeat isn't sent twice, retries wait longer each time, and failures end in a separate queue that someone looks at. Limits protect the user from ten messages in an hour. One-time codes get their own fast lane. I store the state of each message, because support will ask.
## manager
Q: Tell me about something you built that nobody used.
A: Tell it without bitterness. "I built an export in three formats. After two months, four people had used it. I'd never spoken to a user. Since then I ask to see how they do it today, before I write code, and I look at usage two weeks after release." It shows that you care about results and not only about code.

=== senior
> System design decides. They want numbers, trade-offs and honesty about what fails.
- Coding | still asked, medium to hard | /interview/dsa
- High-level design | millions of users | /interview/software-design
- Deep dive | your system, your decisions | /interview/interview-craft/tell-your-project
- Leadership | direction, mentoring, disagreement | /interview/leading
~ software-design/design-steps, software-design/scaling-databases, software-design/queues-async, software-design/failing-well, leading/tech-lead
## concepts
Q: An order service and a payment service have separate databases. How do you keep them in agreement?
A: One transaction can't cover both, so I use steps with a way back, a saga. Order: saved as pending. Payment: charged. Order: confirmed. If payment fails, the order is cancelled. To be sure that the event goes out, I write it to an outbox table in the same local transaction, and a separate worker sends it. Each step can be repeated without harm because it carries a key. Customers see "pending" for a moment, and a job looks for orders that have been pending too long.
Q: A cache makes the site fast. What new problems does it bring?
A: **Old data:** how long is acceptable, and who clears it? I prefer a short life plus clearing on change. **Stampede:** a popular entry expires and a thousand requests hit the database, so one rebuilds while the others get the old value. **Cold start** after a restart. **Doubt:** when something looks wrong, nobody knows which copy is. I cache only after measuring, and I make sure that the system survives, slowly, without it.
## design
Q: Design a job scheduler that runs a million tasks a day at given times.
A: A million a day is about 12 a second, but many want the full hour, so I plan for bursts of thousands. **Store:** tasks with their next time, indexed by it, split by key. **Pick up:** several workers take due tasks with a lease of some minutes, so two don't run one task, and a dead worker's task returns. **Run:** through a queue. At least once is the honest promise, so each task gets an id to make repeats harmless. **Time:** store in UTC with the user's zone for repeats, and decide what to do when clocks change. **Care:** spread jobs over the minute, limits per customer, and a view of late tasks. [A Razorpay candidate reported](https://leetcode.com/discuss/interview-experience/7360702) this question.
Q: Design shared editing of a document, with different rights.
A: **Edits:** each client sends small operations. Two people typing at once is solved by operational transformation through a server that orders them, or by CRDTs, which merge in any order. I'd choose the server for a web app, because it also checks rights. **Live:** WebSocket, with all editors of one document on the same node. **Store:** a log of operations plus a snapshot every few hundred, which also gives history. **Rights:** owner, editor, commenter, viewer, checked at each operation, not only on opening. **Offline:** keep operations and send them on return. **Scale:** most documents have one or two editors. A few have hundreds, and those get a limit.
## manager
Q: You inherit a service that everyone fears to change. What do you do in the first three months?
A: First I make it visible: logs, a dashboard, a list of its callers. Then I write tests around what it does today, even the strange parts. I release something tiny to learn how releases go, and repair that path. Only then do I change the inside, one part at a time, beginning with what breaks most. I tell the team what I learn. Fear goes away when a mistake can be undone in two minutes.

=== lead
> You answer for the design, the pace and the growth of a team.
- Architecture | a whole product, its parts and its costs | /interview/leading/tech-lead
- Deep dive | trade-offs you regret and defend | /interview/interview-craft/tell-your-project
- Leadership | planning, influence, hiring | /interview/leading/planning-delivery
~ leading/tech-lead, leading/planning-delivery, leading/incidents-decisions, cs-fundamentals/oop-solid
## design
Q: Should we split our monolith into microservices?
A: I ask what hurts. If teams wait for each other's releases, or one part needs very different scale, splitting that part helps. If the code is tangled, splitting turns it into tangled code with a network in between. I'd first draw clear modules inside the monolith, then take out one with a clear border and its own data, such as notifications, and see what it costs us to run. Ten engineers rarely need twenty services. The number to watch is how long a change takes from idea to users.
Q: How do you plan a move to the cloud for a system that must never stop?
A: I list parts and their links, and choose per part: move as it is, improve, replace or switch off. First something small for learning. Data is the hard part: copy continuously, compare, then switch in a quiet hour, with the old one ready to take over. Traffic moves in steps of 1, 10, 50 per cent. I plan for the time when both run, with its double cost. Each step has a way back that we've tried. "Never stop" I turn into a number with the business, since four minutes a month is a different plan from four hours.
## manager
Q: Your team releases every three weeks. How would you get to every day?
A: I follow one change from finished code to users and write down each wait. Usually it's waiting for review, for a test system and for a common release day. I shorten them one by one: small changes, reviews the same day, tests that run by themselves, release with a switch that stays off. I don't set "daily" as an order. After two months it's simply easier, and then I watch that failures per release don't rise.

=== manager
> Engineering manager. People first, with enough depth to challenge a design.
- People | growth, feedback, hiring | /interview/leading/people-manager
- System design | often a full round, even for managers | /interview/software-design
- Delivery | plans, risk, stakeholders | /interview/leading/planning-delivery
- Values | failure, conflict, integrity | /interview/interview-craft/star-behavioural
~ leading/people-manager, leading/planning-delivery, leading/incidents-decisions, hr-round/hr-introduce-yourself
## manager
Q: How do you measure the productivity of engineers?
A: Not by lines, tickets or hours, which are easy to raise and mean little. I look at the team: how long a change takes, how often we release, how many releases fail, how fast we recover, and whether users got what they needed. For a person I look at what changed because of them, which includes helping others. I also ask the team each month what slowed them down. That list has raised output more than any measure.
Q: You take over a team where two people do all the important work. What now?
A: It's a risk for the company and tiring for them. I ask both what they'd love to hand over. We list what only they can do, and for each item choose someone to learn it by doing, with the expert beside them. That slows us for some weeks, and I tell my manager why. I also look at how work was given out, because the quick way, "give it to Asha", created this.
## design
Q: In a design review for a payment change, what do you look at as the manager?
A: What happens if it fails halfway, and who notices? Can we go back? Is a customer ever charged twice? Which other teams must know? Is there a simpler version that gives most of the value? Who will be woken at night? I don't redraw the boxes. If I have a strong opinion on a detail, I say it as an opinion, and the engineer who owns it decides.
