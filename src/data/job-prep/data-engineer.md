---
name: Data engineer
icon: database
order: 5
kinds: data-engineer
line: Build the pipes that bring clean, trusted data to everyone who needs it, on time.
titles: big data engineer, ETL developer, analytics engineer, data platform engineer and data warehouse developer
topics: data-science/data-engineering, technology/databases, technology/software-engineering
tracks: sql, data-engineering, python, cs-fundamentals, system-design, interview-craft
lessons: normal-forms, indexing-b-plus-trees, transactions-and-concurrency
role: data-engineer
videos:
refs:
  - Data Engineering Zoomcamp, a complete free course | https://github.com/DataTalksClub/data-engineering-zoomcamp
  - Apache Spark documentation | https://spark.apache.org/docs/latest/
  - Apache Airflow documentation | https://airflow.apache.org/docs/
  - dbt Learn, free courses | https://learn.getdbt.com/
  - Apache Kafka: introduction | https://kafka.apache.org/intro
---
## What the work is like

Data arrives from apps, payments, sensors and partners, in many shapes, often late and sometimes wrong. You collect it, clean it, shape it into tables that people can trust, and make sure that it is there at 7 AM when the first report opens. You are closer to a software engineer than to an analyst: code, tests, reviews, alerts, and sometimes being on call.

| Title | Leans towards |
|---|---|
| Data engineer | Pipelines, Spark, warehouses, orchestration |
| Analytics engineer | SQL models in dbt, tests, clear definitions |
| ETL developer | Informatica, SSIS, Talend and similar tools, common in services firms |
| Data platform engineer | The platform itself: clusters, permissions, cost |

Few data engineering jobs are for complete beginners. Many people arrive from software development, analysis, testing or support. Freshers do get in, mostly through campus hiring, or with strong SQL, Python and a real project.

## What to learn, in order

1. **SQL at depth.** Window functions, reading a query plan, and writing data as well as reading it.
2. **Python as an engineer writes it.** Functions, tests, errors, logs, packages.
3. **Modelling.** Facts and dimensions, star schema, slowly changing dimensions.
4. **One warehouse.** Snowflake, BigQuery, Redshift or Databricks. The ideas carry over.
5. **Spark.** Partitions, shuffles, joins, skew. Learn why a job is slow, not only the syntax.
6. **Orchestration.** Airflow: dependencies, retries, backfills.
7. **Streaming.** Kafka's topics, partitions and consumer groups.
8. **Files and table formats.** Parquet, and what Delta Lake or Apache Iceberg add to it.
9. **One cloud, Docker, Git and a pipeline for your own code.**

## The idea that saves you: run it twice, get the same result

Pipelines fail halfway and get run again. If a second run adds the same rows once more, every report is wrong. Jobs should be **idempotent**: running them twice leaves the same result as running them once.

```python
def load_append(table, rows):          # unsafe: a second run doubles the day
    table.extend(rows)

def load_day(table, day, rows):        # safe: replace the whole day
    table[:] = [r for r in table if r["day"] != day] + rows

rows = [{"day": "2027-01-01", "amount": 500}, {"day": "2027-01-01", "amount": 250}]
a, b = [], []
for _ in range(2):                     # the job runs, fails late, and runs again
    load_append(a, rows)
    load_day(b, "2027-01-01", rows)
print("append:", sum(r["amount"] for r in a), " replace the day:", sum(r["amount"] for r in b))
```

In a warehouse the same idea is "delete and insert the partition" in one transaction, or `MERGE` on a key. Mention it without being asked. Interviewers notice.

## A path for freshers and career changers: 16 weeks

- **Weeks 1 to 4:** SQL, then Python, every day.
- **Weeks 5 and 6:** modelling. Design tables for a food delivery app, and defend each choice.
- **Weeks 7 and 8:** load a public data set into a warehouse's free tier. Build clean tables with dbt and add tests.
- **Weeks 9 to 11:** Spark on your own computer, with a file too big for pandas.
- **Weeks 12 and 13:** Airflow, scheduling everything that you have built.
- **Week 14:** Kafka basics, with a small stream.
- **Weeks 15 and 16:** write it up with a diagram, and practise the questions.

**What to show:** one pipeline from end to end that has run every day for a month, with tests, an alert when it fails, and a note on what it costs. One real pipeline says more than five tutorials.

## A path for experienced people

- **From ETL tools:** your sense for data problems is worth a lot. Add Python, Git, Spark and one cloud warehouse.
- **From software development:** add modelling and warehouse SQL. Your testing habits are rare and welcome.
- **Senior rounds** ask for design: volumes, late data, backfills, who owns what, and what it costs. Have a story about a pipeline that broke, and what you changed for good.

## How hiring usually goes

1. SQL, live, often harder than for analysts.
2. Python: transform a nested file, or an easy or medium coding problem.
3. Spark and warehouse questions drawn from your own project.
4. A design round: "build the pipeline for this".
5. The manager: incidents, priorities, and working with analysts and product teams.
=== questions
## Foundations
Q: What is the difference between ETL and ELT?
A: ETL transforms the data before loading it. ELT loads it raw into the warehouse and transforms it there, usually with SQL. Cloud warehouses made ELT common, because storage is cheap and computing can grow. You also keep the raw data, so you can rebuild when a rule changes. ETL still fits when private data must be removed before it is stored.
Q: What are facts and dimensions?
A: A fact table records events with numbers: an order line with quantity and amount. Dimensions describe who, what, where and when: customer, product, store, date. First fix the **grain**, which is what one row means. "One row per order line" settles most later arguments.
Q: What is a slowly changing dimension? Explain types 1 and 2.
A: A description that changes now and then, such as a customer's city. **Type 1** overwrites it, so history is lost. **Type 2** adds a new row with start and end dates, so that last year's sales stay with the city where the customer lived last year. Use type 2 when reports need the truth at that time.
Q: Why are warehouses stored by column?
A: Reports read a few columns over very many rows. Storing each column together means reading only those, and similar values next to each other compress well. Row storage suits an app that reads or changes one whole record at a time.
Q: Why is Parquet better than CSV for this work?
A: It stores data by column, compressed, with types and with the smallest and largest value of each block. A query can skip columns and whole blocks. CSV has no types, so each reader guesses, and dates and leading zeros suffer.
## Spark
Q: What are narrow and wide transformations?
A: A narrow one needs only the data in its own partition: `filter`, `select`. A wide one needs rows from many partitions: `groupBy`, `join`, `distinct`. Wide ones cause a **shuffle**, which writes to disk and sends data across the network, and that is usually where the time goes.
Q: A Spark job has 199 tasks done and one that runs for an hour. What is going on?
A: Data skew: one key holds far more rows than the others, perhaps a NULL or one very large customer. Look at the biggest keys in the Spark UI or with a count. Then filter out meaningless keys, broadcast the small side of the join, split the heavy key by adding a salt, or let adaptive query execution split large partitions.
Q: What is a broadcast join, and when does it fail?
A: The small table is copied to every worker, so the large one needn't be shuffled. It is very fast when the small side really is small. If it is larger than expected, memory runs out on the driver or the workers.
Q: What is the difference between repartition and coalesce?
A: `repartition` shuffles everything into the number of even partitions you ask for, up or down. `coalesce` only merges partitions without a full shuffle, so it is cheaper but can leave them uneven. Coalesce before writing to avoid thousands of tiny files.
Q: Why is Spark called lazy?
A: Transformations only build a plan. Nothing runs until an action, such as `count` or `write`. That lets Spark improve the whole plan first, for example by filtering as early as possible. It also means that a mistake may show up far from the line that caused it.
## Pipelines and streaming
Q: How do you handle data that arrives late?
A: Decide how late is still accepted, by asking who uses the data. Partition by the time the event happened, keep the arrival time too, and reprocess the last few days on every run. In streaming, a watermark says how long to wait. Tell readers which days are still provisional.
Q: How does Kafka keep messages in order?
A: Only within one partition. Messages with the same key go to the same partition, so use the order number as the key if each order's events must stay in order. Within a consumer group, each partition is read by one consumer, so the number of partitions limits how many can work side by side.
Q: What do at-least-once and exactly-once mean?
A: At least once: nothing is lost, but a message may be processed again after a failure. Exactly once: the effect happens one time. Over a whole system, it is mostly reached by at-least-once delivery plus an idempotent write, for example an upsert on a unique id.
Q: What do you check in data quality, and when does a check stop the pipeline?
A: Freshness, row counts against normal, unique keys, no unexpected NULLs, allowed values, and totals that match the source. Stop the pipeline when wrong data would do harm, such as duplicate payments. Only warn when a little is missing. A check that cries wolf gets ignored.
Q: Design a daily sales pipeline for 50 million orders a day.
A: **Ask** who uses it, by when, and how exact it must be. **Take in** changes from the orders database by change data capture, so that the app isn't burdened. **Keep** them raw, partitioned by day. **Clean**: remove repeats by order id, fix types, apply returns. **Model**: an order-line fact and dimensions. **Serve** totals by day for dashboards. **Run** it in Airflow with retries, each day replaceable. **Watch** freshness, and the total against finance. Then talk about cost, late returns and how you would rebuild a month.
## On the job
Q: A dashboard shows wrong numbers on Monday morning. What do you do?
A: Tell the readers quickly that it is being looked at, and mark the dashboard. Find the first table that is wrong by walking back from the report. Fix or roll back, rebuild the affected days, and compare with a trusted total. Then add the check that would have caught it, and write two lines on what happened, without blame.
Q: An analyst asks for a new table "as soon as possible". How do you respond?
A: I ask what decision it is for and when that is made. Sometimes a query over an existing table solves it today. If a proper table is needed, we agree on the grain, the definitions and who will own it, and I give an honest date.
=== quiz
? A daily job fails after loading half the rows and is run again. Which design is safe?
- Append the rows again
+ Replace that day's partition in one step
- Ask users to ignore it
- Load twice and divide by two
= Replacing the day gives the same result however often it runs.
? What decides what one row in a fact table means?
- The index
+ The grain
- The cluster size
- The file format
= Fix the grain first. Everything else follows from it.
? Which Spark operation causes a shuffle?
- select
- filter
+ groupBy
- withColumn
= Rows with the same key must be brought together from every partition.
? You need last year's sales by the city where customers lived at that time. Which dimension?
- Type 1
+ Type 2
- No dimension
- A view of today's customers
= Type 2 keeps old versions with dates.
? In Kafka, order is guaranteed where?
- Across the whole topic
+ Within one partition
- Across consumer groups
- Nowhere
= Use the key to send related messages to the same partition.
? Which file format suits a report that reads 3 of 200 columns?
- CSV
- JSON
+ Parquet
- XML
= It is stored by column, so the other 197 aren't read.
? One join key holds 60% of the rows. What is this called?
+ Skew
- Drift
- Sharding
- Deadlock
= One task gets most of the work while the others wait.
? Which check finds a source that silently stopped sending?
- Unique keys
+ Freshness
- Column types
- Sorting
= Every row that exists may be perfect. They are just old.
