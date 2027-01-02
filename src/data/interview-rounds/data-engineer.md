name: Data engineer
icon: database
role: data-engineer
prep: data-engineer
order: 8
line: SQL, Python, Spark, modelling and pipelines that can be trusted at six in the morning.

=== fresher
> Solid SQL and Python, and the idea that a pipeline will fail one day.
- Online test | SQL, Python, basics | /interview/lab
- Technical round | SQL live, Python, warehouse ideas | /interview/data-engineering
- HR or managerial | learning, shifts, place | /interview/hr-round
~ aptitude/apt-numbers, sql/joins, sql/window-functions, data-engineering/etl-elt, python/pandas-basics, cs-fundamentals/linux-shell
## concepts
Q: What is the difference between a database for an app and a data warehouse?
A: The app's database handles many tiny reads and writes at once: find this order, change that address. It stores by row and avoids repeating data. A warehouse handles few but large questions: sales by month for five years. It stores by column, holds history and repeats data so that joins are few. Running the large question on the app's database can slow the shop, which is why we copy the data.
Q: Why should raw data be kept as it arrived?
A: Because we will make mistakes in later steps, and rules will change. With the raw copy we can run everything again from the start. It also proves what the source sent when numbers are disputed. The cost is storage, which is cheap, and care with private data: raw copies need tighter rights and a date for deletion.
## code
Q: Read a large log file and count errors per hour without loading it all.
A: Go line by line, and keep only the counts.
```python
from collections import Counter
def errors_per_hour(lines):
    n = Counter()
    for line in lines:                         # an open file works the same way
        parts = line.split(" ", 2)
        if len(parts) == 3 and parts[2].startswith("ERROR"): n[parts[0] + " " + parts[1][:2]] += 1
    return dict(n)
log = ["2026-12-01 09:15:02 ERROR disk", "2026-12-01 09:40:10 INFO ok", "2026-12-01 09:59:59 ERROR net", "broken"]
print(errors_per_hour(log))   # {'2026-12-01 09': 2}
```
Memory depends on the number of hours, not on the size of the file. The broken line is skipped. In real work I'd count those too and raise an alarm if there are many.
Q: Keep only the newest record for each customer.
A: Number the records from the newest and keep the first.
```sql
SELECT customer_id, city, updated_at FROM (
  SELECT c.*, ROW_NUMBER() OVER (PARTITION BY customer_id ORDER BY updated_at DESC) AS rn
  FROM customer_changes c) t
WHERE rn = 1;
```
If two records carry the same time, the choice is left to chance, so I add a second order, such as a sequence number.
## project
Q: What happens to your project's pipeline if the source is down for a day?
A: A good answer is a plan: "The job notices that no file came and stops with a message. Yesterday's table stays. When the file arrives, I run that day again by its date, and since each run replaces its own day, nothing doubles." If your project can't do that, say how you'd change it. This one question separates a script from a pipeline.

=== mid
> Two to four years. Spark in depth, modelling, and failures you've repaired yourself.
- SQL and Python | harder joins, windows, a small program | /interview/sql
- Spark and storage | plans, skew, file layout | /interview/data-engineering/spark-tuning
- Design | a pipeline from source to report | /interview/data-engineering/orchestration-quality
- Manager | on call, priorities | /interview/leading/managerial-round
~ data-engineering/spark-architecture, data-engineering/spark-tuning, data-engineering/streaming, sql/indexes-optimisation, data-engineering/orchestration-quality
## concepts
Q: You have a million tiny files in the data lake. Why is this bad, and what do you do?
A: Opening each costs time, listing them costs more, and Spark makes far too many tasks. I find out why: often a stream that writes each minute, or partitions that are too fine, such as by hour and customer. Then I write larger files of roughly 128 MB to 1 GB, join small ones in a nightly job, and choose partitions by how people filter, usually by day. Table formats such as Delta and Iceberg have a command for joining files.
Q: How do you copy changes from a busy database into the lake?
A: By change data capture: a tool reads the database's own log of changes, so the app isn't slowed and deletions are seen too. Changes go to a queue in order per key, land raw, and are then merged into a clean table by key and sequence. The first full copy must join the changes without a gap. I check by comparing counts and sums each day. Asking "what changed since yesterday?" by a date column is simpler, but misses deletions and late corrections.
## code
Q: Update a customer dimension so that it keeps history (type 2).
A: End the current row if something changed, then add the new one.
```sql
UPDATE dim_customer SET valid_to = '2027-01-02', is_current = 0
WHERE is_current = 1 AND EXISTS (
  SELECT 1 FROM stage s WHERE s.customer_id = dim_customer.customer_id AND s.city <> dim_customer.city);
INSERT INTO dim_customer (customer_id, city, valid_from, valid_to, is_current)
SELECT s.customer_id, s.city, '2027-01-02', NULL, 1 FROM stage s
WHERE NOT EXISTS (SELECT 1 FROM dim_customer d WHERE d.customer_id = s.customer_id AND d.is_current = 1);
```
Both must run in one transaction. I watch for nulls, since `<>` doesn't see a change to or from null. Running it twice changes nothing the second time. Many warehouses do both in one `MERGE`.
## design
Q: Design the data platform for a company of 50 people that has only an app database and spreadsheets.
A: Small and boring. A nightly copy of the main tables into a managed warehouse, the spreadsheets loaded with a check of their columns, models written in SQL with version control and tests, one scheduler, one dashboard tool. One person can look after it. No streaming and no cluster until a real question needs them. I'd start with the two reports that the founders make by hand each Monday. Good design here is about what I leave out.
## manager
Q: You deleted a production table by mistake. What now?
A: I say it at once, loudly enough. I stop the jobs that depend on it, restore from a snapshot or build it again from raw data, and check counts. Then we change the system: no personal accounts with the right to delete in production, and a recovery that we practise. I'd tell a true story if I had one. Panels listen for the first step: telling.

=== senior
> Platform decisions, cost, and data that other teams build on.
- Design | batch and stream at scale | /interview/data-engineering
- Depth | internals, consistency, recovery | /interview/data-engineering/streaming
- Leadership | standards, mentoring, product sense | /interview/leading/tech-lead
~ data-engineering/streaming, data-engineering/warehouse-lakehouse, sql/nosql-cap, leading/tech-lead
## concepts
Q: How do you process each payment event exactly once from a queue into a table?
A: The queue delivers at least once, so repeats will come, and the trick is to make them harmless. Either write with the event's id as a key, so the second write changes nothing, or store the position in the queue in the same transaction as the result, so both move together or not at all. Spark and Flink do this with checkpoints and sinks that can commit. I test it by killing the job in the middle and comparing totals with the source.
## design
Q: Build numbers for a live dashboard: orders per city in the last five minutes, for 20,000 events a second.
A: Ask first whether five seconds or one minute of delay is needed. Events go into Kafka with the city as part of the key. A stream job counts in small windows by event time, allows late events of two minutes, and writes to a store that is quick to read. A busy city could overload one worker, so I add a second key part and join the partial counts. Each night a batch job counts the day again from raw data and corrects it. I show on the dashboard how fresh the number is, because a frozen dashboard that looks alive is the worst case.
Q: The warehouse bill doubled in a year. What is your plan?
A: I look at who spends what: ten queries or dashboards often make half the bill. Then: tables partitioned and sorted by how people filter, dashboards that refresh when someone looks and not each minute, intermediate results stored once, old data moved to cheap storage, limits for runaway queries. I show each team its own cost. I'd aim for 30% in two months, and then add a check so that a new costly query is seen within a day.
## manager
Q: Other teams keep changing their tables and breaking your pipelines. How do you solve it?
A: With an agreement and a test, rather than anger. For the tables that matter we write a data contract: columns, meaning, how fresh, who owns it, how changes are announced. A check in their build fails if a contract column disappears. In return I show them who uses their data and what it's worth. I start with the team that suffers from it as well.

=== lead
> Lead or architect. A platform that many teams trust, and a plan for getting there.
- Architecture | platform, tools, cost | /interview/data-engineering/warehouse-lakehouse
- Leadership | roadmap, influence | /interview/leading/tech-lead
~ data-engineering/warehouse-lakehouse, data-engineering/databricks-delta, leading/tech-lead, leading/planning-delivery
## design
Q: Should the data team be central, or should each area own its data?
A: Both, divided clearly. A small central team owns the platform, the rules and the shared core, such as customers and orders. Areas own their own data and are responsible for its quality, because they understand it. This only works if the platform is easy and each area has a person for it. In a small company I'd keep it central. I'd move an area out when its queue is long and it has people who want to own it.
## manager
Q: How do you plan a move from an old warehouse to a new one with 3,000 jobs?
A: I find out which are used: usually a third can be switched off. I group the rest by area and move one area at a time, with its reports, so that people can finish. Both run side by side, and a program compares results each day until they agree for two weeks. Then the old part is closed on a date. The long tail is the danger, so I name the last day of the old system early, and report the count of jobs left every week.

=== manager
> Data engineering manager. Reliability, cost, and a team that isn't woken each night.
- People | growth, on call, hiring | /interview/leading/people-manager
- Delivery | priorities between many customers | /interview/leading/planning-delivery
~ leading/people-manager, leading/planning-delivery, leading/incidents-decisions, data-engineering/orchestration-quality
## manager
Q: Your team spends 70% of its time repairing pipelines. What do you change?
A: I make it visible and take it seriously as the first project. We list a month of failures by cause. Three causes usually make most of them, such as one unstable source and missing checks. Half the team works only on these for six weeks, and I tell our users what waits meanwhile. I measure nights woken and hours of repair. I don't accept new pipelines without an owner, a test and a way to run again.
Q: How do you choose between building a data tool and buying one?
A: We build what makes our company special and buy the rest. I count three years: licences against people, including the person who leaves. I try the tool with our worst case, not with its demo. I ask how our data gets out again. And I ask the engineers, who often want to build, what we would stop doing for it.
