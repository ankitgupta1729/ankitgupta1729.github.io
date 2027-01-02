# Software system design
icon: network
color: #0369a1
group: Production and design
blurb: Designing services that many people use: estimates, databases, caches, queues, failures and class design.
why: From about three years on, product companies decide by this round. There's no single right answer, so a clear order of thinking matters more than any fact.

=== design-steps | A plan for any system design question | 1
> Ask, estimate, sketch, go deep on one part, then break it yourself.
@ Planning a wedding. First how many guests and what budget, and only then the colour of the chairs.
::flow Ask: who uses it, for what? 5 min > Estimate: how much? 3 min > Interface: the few calls > Data: what is stored? > Sketch: boxes and arrows 10 min > Deep: the hard part 15 min > Break it: what fails? 5 min

## Ask first

- What are the two or three things it must do? What do we leave out?
- How many users, where, at which times?
- How fast, how exact, how available? May a number be a minute old?

## Estimate with round numbers

A day has 86,400 seconds, so take $10^5$. Then **1 million a day is about 10 a second**, and peaks are 3 to 10 times that.

**Example: a photo app.** 10 million users, each looks at 50 photos and uploads 0.2 a day.

- Reads: $5 \times 10^8 / 10^5 = 5{,}000$ a second. Uploads: $2 \times 10^6 / 10^5 = 20$ a second.
- Storage: 2 million photos × 2 MB = 4 TB a day, about 1.5 PB a year.

These three numbers already tell the story: reads outnumber writes 250 to 1, so copies and caches pay off, and photos belong in object storage and not in the database.

## Speak in trade-offs

"I choose X because we need Y. It costs us Z. If the traffic grew ten times, I'd change it to W."
!! Drawing boxes in the first minute. You'll design the wrong thing beautifully.
!! Naming products (Kafka, Redis) without the need behind them.
%% **Ask, estimate, sketch, deepen, break.**
Q: How do you begin when someone says, "Design WhatsApp"?
A: I cut it down with questions. "Messages between two people, groups, or also calls and status? I'd take one-to-one and small groups, with delivery marks. 500 million daily users? Must messages arrive in order, and work after hours offline?" Then the numbers: 40 messages each is 20 billion a day, about 200,000 a second. That tells me the hard part: open connections to many phones and delivery when one is offline. I say so, and ask whether I should go deep there.
Q: The interviewer keeps asking "why?". What do they want?
A: They test whether the choice came from the need or from habit. I answer with the requirement, one other option and why it lost. If I notice while speaking that the other option is better, I change it and say so. That's a strong moment, because it shows how I'd behave in a real design review.
? 50 million requests a day is roughly how many a second on average?
- 50
+ 500 to 600
- 5,000
- 50,000
= 50,000,000 / 86,400 ≈ 580.
? What comes first in a design round?
- choosing the database
- drawing the load balancer
+ agreeing on what the system must do
- writing code
= Everything else follows from it.

=== scaling-databases | Copies, splits and choosing a database | 2
> Copy the data to read more, split it to write more, and do neither before you need it.
@ One busy library. Copies of popular books serve more readers. If new books no longer fit, a second building takes the letters N to Z.
| Need | Tool | Price |
|---|---|---|
| quicker reading of some rows | an index | slower writes, space |
| more reads | read copies (replicas) | copies lag a little |
| more writes, more data | splitting (sharding) | joins and transactions across parts get hard |
| survive a failure | a copy that can take over | cost, and care at the switch |

## The order of steps

Better queries and indexes first. Then a larger machine. Then a cache. Then read copies. Splitting comes last, because it changes your code for ever.

## Choosing the key to split by

Good: spreads evenly and keeps together what is read together, such as `customer_id`. Bad: `date`, since today's part gets all the writes.

If 4 machines are chosen by `hash(id) % 4` and a fifth is added, about 80% of the keys move. **Consistent hashing** moves only about one fifth.

```python
ids = range(100000)
moved = sum(i % 4 != i % 5 for i in ids) / len(ids)
print(f"{moved:.0%} move with plain modulo")   # 80%
```

## Which kind?

*Relational* for money, orders and anything with rules and joins: a safe first choice. *Key-value* for sessions and carts. *Document* for things of different shape. *Wide column* for huge amounts of writes with known queries. *Search engine* for text. *Graph* for links of links.

## Copies and truth

After a write to the main one, a copy may still show the old value. A user who has just changed their name should read from the main one for a moment: "read your own writes".
!! "NoSQL because it scales." Most products never outgrow one good relational database.
!! Forgetting how you'd move the data to the new layout while the service runs.
%% **Index, cache, copy, split. In that order.**
Q: When would you shard a database, and by what?
A: When writes or size no longer fit one strong machine, after indexes, clean-up of old data and caching. I choose the key from the queries: if nearly all ask for one customer, then by customer. I check for very large customers that would fill one part alone. I plan for queries across parts, for growing the number of parts, and for keeping each customer's transactions inside one part.
Q: A user changes their photo and still sees the old one. Why?
A: Three suspects: the read went to a copy that is behind, a cache still holds the old value, or the browser or CDN does. For the first, I read from the main database for a few seconds after a change by the same user. For the others, a new photo gets a new address, so old copies can't be mistaken for it. I'd look at the response headers to see which of them it was.
Q: What does the CAP theorem really say?
A: When the network between copies breaks, a system must choose: refuse some requests to stay consistent, or answer with possibly old data. Without a break it isn't forced to choose, though there's still a trade between speed and being up to date. So the useful question is per feature: a bank transfer should rather refuse, and a count of likes should rather answer.
? Which is usually the worst key to split an orders table by?
- customer id
- a hash of the order id
+ the order date
- the shop id
= All of today's writes would land on one machine.
? What do read replicas not help with?
- many reads
- reports
+ a flood of writes
- a failure of the main machine
= Every write must still go through the main one.

=== caching-cdn | Caches and content networks | 2
> Keep what is asked for often close to those who ask, and decide how old it may be.
@ A note on your desk with the five phone numbers you use daily. Quick, and wrong as soon as somebody gets a new number.
::flow Browser > CDN: near the user > App cache: Redis > Database

## Look aside, the usual way

Ask the cache. If it's there, done. If not, read the database, store the result with an end time, answer.

If 95% hit, a read costs $0.95 \times 1 + 0.05 \times 21 = 2$ ms, with 1 ms for the cache and 21 ms for a miss. And the database sees a twentieth of the reads. At 90% it would see **twice** as many as at 95%, so small falls in the hit rate matter.

## Three troubles

| Trouble | What happens | Help |
|---|---|---|
| Old data | the price changed, the cache didn't | short life, delete on change |
| Stampede | a popular entry ends, 1,000 requests rebuild it | one rebuilds, others wait or get the old value |
| Missing things | many ask for an id that doesn't exist | store "nothing here" for a short time |

## What goes where

CDN: pictures, scripts, video, pages that are the same for all. App cache: results of expensive queries, sessions. Never in a shared cache without the user in the key: private answers.
!! A cache key without the user's id or language. Somebody sees another person's page.
!! Hiding a slow query behind a cache. It returns on the first cold start.
%% **Near, short-lived, and able to live without it.**
Q: Delete or update the cache entry when the data changes?
A: Usually delete. If two changes run at once, two updates may arrive in the wrong order and leave an old value for a long time. After a deletion the next read fetches the truth. An end time stays as a safety net for cases where the deletion is lost. For very hot entries I'd refresh them in the background shortly before they end.
Q: How do you size a cache?
A: By the popular part. If 20% of the products get 80% of the views, I hold those: 10 million products, 2 million popular, 2 KB each, makes 4 GB, and some extra for the overhead. Then I watch the hit rate and what is thrown out. Doubling the size often adds only a few per cent, so I look at the curve and stop where it flattens.
? The hit rate falls from 98% to 96%. What happens to the load on the database?
- it falls by 2%
- it grows by 2%
+ it doubles
- nothing
= Misses go from 2 to 4 of 100.
? What must a cache key for a personal page contain?
- only the address of the page
+ the user, and anything else that changes the answer
- the time in seconds
- a random number
= Otherwise one user's page is served to another.

=== queues-async | Queues, events and doing things later | 2
> Answer the user quickly, put slow work in a queue, and make every step safe to repeat.
@ A restaurant hangs orders on a rail. The waiter goes on serving while the kitchen works at its own speed.
## When a queue helps

- **Slow work:** mails, pictures, reports.
- **Peaks:** the rail fills at noon and empties by three.
- **Separation:** if the mail service is down, orders still go through.
- **Several listeners:** stock, invoice and statistics all hear "order placed".

## At least once

Most queues deliver each message **at least** once. A worker may finish and die before it says "done", so the message comes again. Give each one an id, and remember what was done.

```python
done, balance = set(), {"asha": 0}
def handle(msg):
    if msg["id"] in done: return "seen before"
    balance[msg["to"]] += msg["amount"]; done.add(msg["id"]); return "paid"
m = {"id": "p-17", "to": "asha", "amount": 500}
print(handle(m), handle(m), balance["asha"])   # paid seen before 500
```

In a real service, the balance and the id are saved in **one** transaction.

## The numbers to watch

If 120 messages come each second and the workers manage 100, the queue grows by 20 a second: 72,000 after an hour. With 150 a second afterwards and still 120 arriving, it takes $72{,}000 / 30 = 2{,}400$ seconds, 40 minutes, to catch up. Watch the age of the oldest message.

## When something can't be done

Try again with longer and longer waits, then move it to a **dead-letter queue** that someone looks at. One broken message mustn't hold up the rest.
!! Saving an order and sending the event as two separate steps. If the program dies in between, they disagree. Use an outbox table.
!! Putting a queue where the user needs the answer now.
%% **Later, once in effect, and never lost.**
Q: Kafka or RabbitMQ: how do you choose?
A: RabbitMQ is a post office: messages go to workers, are confirmed and disappear. It suits tasks and flexible routing. Kafka is a log: events stay for days in order within a partition, many readers go at their own speed and can read again. It suits streams, many listeners and large amounts. For sending 50,000 mails a day either is fine, and I'd take the one that the team already runs, or a managed queue.
Q: How do you keep messages in order?
A: Order for everything limits the speed to one worker, so I ask what must really be in order: usually the events of one order or one account. I use that id as the key, so they land in one partition and one worker handles them in turn, while other keys run beside it. Each event also carries a number, so a late one can be recognised.
? A worker crashes after doing the work but before confirming. What happens in most queues?
- the message is lost
+ it is delivered again
- the queue stops
- the sender is told
= That's why handlers must be safe to repeat.
? 100 messages arrive a second, and 4 workers each handle 20. After ten minutes the queue holds about
- 1,200
+ 12,000
- 48,000
- nothing
= It grows by 20 a second, for 600 seconds.

=== failing-well | Designing for failure | 2
> Everything breaks at some time. Decide beforehand what the user sees when it does.
@ A ship with closed compartments. One may fill with water, and the ship still floats.
## How parts add up

If a request needs five services in a row, each up 99.9% of the time, all are up together $0.999^5 \approx 99.5\%$ of it. That's 3.6 hours a month of trouble and not 43 minutes. Two independent copies of one part fail together only $0.001^2$ of the time, in theory. In practice they often share a network, a release or a mistake.

## The tools

- **Time limit** on every call. Without it, one slow service holds all your workers.
- **Retry** only what may succeed later and may be repeated. Wait longer each time, with some chance.
- **Circuit breaker:** after many failures, stop calling for a while.
- **Bulkhead:** separate pools, so reports can't use up what checkout needs.
- **Fallback:** popular items if recommendations fail.
- **Shed load:** refuse politely when full.

```python
class Breaker:
    def __init__(self, limit=3, rest=30): self.limit, self.rest, self.fails, self.until = limit, rest, 0, 0
    def call(self, f, now, instead):
        if now < self.until: return instead          # open: don't even try
        try: r = f(); self.fails = 0; return r
        except Exception:
            self.fails += 1
            if self.fails >= self.limit: self.until = now + self.rest
            return instead
def down(): raise TimeoutError
b = Breaker(); print([b.call(down, t, "popular items") for t in range(3)][-1], b.until)   # popular items 32
```

## Release without fear

Most failures follow a change. Small changes, released to 1%, then 10%, then all, with a number that stops it automatically, save more nights than any clever pattern.
!! Retries at every layer. Three layers with three tries turn one request into 27.
!! A health check that tests the database: when it hiccups, all servers are taken out at once.
%% **Limit, retry wisely, break, fall back.**
Q: What happens in your design if the payment partner is down for 20 minutes?
A: Calls end after three seconds, and after some failures the breaker stops trying. The order is saved as "payment pending", the user is told honestly and gets a mail when it goes through, or can choose another way to pay. A worker tries again later with the same payment key, so nobody is charged twice. Support sees a notice. I'd decide with the business how long we hold the goods.
Q: How do you find the single points of failure in a system?
A: I go through the drawing and cover each box with my hand: what still works? Then the less visible ones: DNS, certificates, the login service, one person who knows the password, one region, a shared library released everywhere at once. Then I try some on purpose in a test system. I repair by harm and likelihood, because removing every one of them isn't affordable.
? Three services in a row, each available 99%. Together they are available about
- 99%
+ 97%
- 96%
- 90%
= 0.99³ ≈ 0.970.
? What should a circuit breaker do while it's open?
- try faster
- restart the other service
+ answer at once with a fallback or an error
- wait for the time limit each time
= It protects both sides and gives the other service time to recover.

=== class-design | Low-level design and machine coding | 2
> Find the things, give each one duty, and keep what changes behind an interface.
@ A plug and a socket. The lamp doesn't know the power station, and you can change either one.
## A plan for 60 to 90 minutes

1. **Ask** what must work at the end. Write down three examples.
2. **Nouns and verbs:** things (Board, Player, Move) and what they do.
3. **Walk through** one example with these classes before you write code.
4. **Build the smallest path** that runs from start to finish.
5. **Then extend,** and show where new rules would go.

Running code with fewer features beats a grand design that doesn't start.

## An example: prices that change

```python
class Plain:
    def total(self, items): return sum(price * n for price, n in items)
class TenPercentAbove:
    def __init__(self, inner, limit): self.inner, self.limit = inner, limit
    def total(self, items):
        t = self.inner.total(items); return t * 0.9 if t > self.limit else t
class Basket:
    def __init__(self, rule): self.items, self.rule = [], rule
    def add(self, price, n=1): self.items.append((price, n))
    def total(self): return self.rule.total(self.items)
b = Basket(TenPercentAbove(Plain(), 500)); b.add(200, 3)
print(b.total())   # 540.0
```

A new offer is a new class. `Basket` stays as it is: open for extension, closed for change.

## Patterns that earn their place

| Need | Pattern |
|---|---|
| exchange a rule | Strategy |
| add to behaviour in layers | Decorator |
| tell others that something happened | Observer |
| choose which class to create | Factory |
| behave by stage: placed, paid, sent | State |

## What is marked

Does it run? Are names clear? Is each class small? Are wrong inputs handled? Could two people take the last seat at once? Are there a few tests?
!! Ten classes and interfaces for tic-tac-toe. Add a layer when a second case exists.
!! Forgetting concurrency. Booking and parking questions always lead there.
%% **Run first. Then bend where it will change.**
Q: Design the classes for a movie ticket booking system.
A: `Show` has a film, a hall and a time. `Seat` belongs to a hall. `Booking` links a user, a show and some seats, with a state: held, paid, cancelled. `Price` is a rule that can change. The hard part: two people want the same seat. Holding a seat must be one step that only one can win, for example a unique entry for show and seat in the database. A hold ends after ten minutes. I'd first build search, hold and pay for one hall, then add cities and offers.
Q: Composition or inheritance?
A: Inheritance says "is a", and ties the child to all changes of the parent. Composition says "has a": I give the object what it needs. I prefer composition, as parts can be exchanged, also in tests. Inheritance is right for a real kind-of relation with a stable base, such as test pages with a common base page. If I inherit only to reuse two methods, it's the wrong tool.
? A shop adds new kinds of discount each month. Which pattern fits best?
- Singleton
+ Strategy
- Adapter
- Iterator
= Each rule is an object with the same method, and the basket doesn't change.
? You have 75 minutes to build a small app in a machine-coding round. After 20 minutes you should have
- a full class diagram
+ a small path that already runs
- all patterns chosen
- nothing but tests
= Working software first. The rest grows on it.
