# Data engineering
icon: workflow
color: #2d62b3
group: Production and design
blurb: Pipelines, warehouses, Spark, streaming, orchestration and data quality.
why: ML engineers and data scientists are asked how data gets to the model. Know the pieces, and what breaks at scale.

=== etl-elt | ETL, ELT and good pipelines | 1
> Get data from many places, clean it and put it where people can use it, again and again, without surprises.
@ A kitchen supplier. ETL: wash and chop before delivery. ELT: deliver everything to a huge kitchen and prepare it there.
| | ETL | ELT |
|---|---|---|
| Order | transform, then load | load raw, then transform |
| Where | separate engine | inside the warehouse |
| Raw data kept? | often not | yes: you can redo everything |
| Typical | strict privacy rules, older systems | cloud warehouses with dbt |

::flow Sources: apps, APIs, files > Extract: full or only changes > Staging: raw copy > Transform: clean, join, summarise > Serve: tables, features > People and models

## What makes a pipeline good

- **Idempotent**: running it twice gives the same result. Overwrite a day's partition rather than append.
- **Incremental**: only new or changed rows, using an "updated at" mark or **change data capture (CDC)**, which reads the database's log.
- **Observable**: row counts, freshness, run time, alerts.
- **Restartable**: continue from the last good step.
- **Back-fillable**: the date is a parameter, never "today" hard-coded.

```python
import sqlite3
db = sqlite3.connect(":memory:")
db.execute("CREATE TABLE sales(day TEXT, shop TEXT, amount REAL, PRIMARY KEY(day, shop))")
def load(day, rows):                       # safe to run again
    with db:
        db.execute("DELETE FROM sales WHERE day = ?", (day,))
        db.executemany("INSERT INTO sales VALUES (?, ?, ?)", [(day, s, a) for s, a in rows])
load("2026-01-01", [("A", 10), ("B", 20)]); load("2026-01-01", [("A", 10), ("B", 20)])
print(db.execute("SELECT COUNT(*), SUM(amount) FROM sales").fetchone())   # (2, 30.0)
```

**Batch** handles data in lumps (nightly). **Streaming** handles each event as it comes. **Micro-batch** is in between.
!! An append-only load that is retried creates duplicates. This is the most common pipeline bug.
!! Late data: some of yesterday's events arrive today. Reload the last few days each time.
%% **Run it twice, get the same answer.**
Q: ETL or ELT?
A: ELT by default with a cloud warehouse: load raw data, transform with SQL and version-controlled models. The raw copy lets me rebuild when logic changes. I choose ETL when sensitive fields must be removed before storage, when the target is weak, or when the data is far too large to store raw.
Q: Your nightly job failed halfway. How do you recover?
A: If steps are idempotent, I fix the cause and rerun the same date: the partition is replaced as a whole. I check row counts and downstream tables, and tell the users about the delay. Then I prevent a repeat: retries for passing faults, a check at the input, and an alert that fires before people notice.
? A pipeline is idempotent if
- it runs once a day
+ running it again with the same input leaves the same result
- it never fails, whatever the input looks like
- it streams data
= So a retry is always safe.
? What does change data capture read?
- The entire table each time
+ The database's log of changes
- The dashboard
- A CSV export
= That way, it catches inserts, updates and deletes without loading the source heavily.

=== warehouse-lakehouse | Warehouse, lake, lakehouse and star schema | 1
> A warehouse holds clean tables. A lake holds everything raw. A lakehouse tries to give you both.
@ A supermarket, a real lake, and a fish market on the shore. In the supermarket everything is packed and labelled. The lake has everything, in any state. The market sells fresh from the lake, but sorted and weighed.
| | Warehouse | Data lake | Lakehouse |
|---|---|---|---|
| Data | structured | anything | anything |
| Schema | on write | on read | enforced where you want it |
| Cost | higher | low | low |
| Risk | rigid | becomes a "swamp" | newer tools |
| Example | Snowflake, BigQuery | files on S3 | Delta Lake, Iceberg |

**Bronze, silver, gold**: raw → cleaned → ready for business.

## Star schema

::fig star || Facts in the middle, dimensions around it.

- **Fact table**: events with numbers: sales, clicks. Long and thin.
- **Dimension tables**: who, what, where, when. Short and wide.

A **snowflake schema** splits dimensions further (city → region). Less repetition, more joins.

**Grain** first: "one row per product per receipt". Everything follows from that sentence.

## Slowly changing dimensions

Asha moves from Pune to Delhi. What now?

- **Type 1**: overwrite. History is lost.
- **Type 2**: add a new row with valid-from and valid-to. History is kept; most used.
- **Type 3**: a "previous city" column.
!! Joining facts to a type 2 dimension needs the date range, or old sales move to the new city.
!! Don't mix grains in one fact table, such as daily totals and single receipts.
%% **Facts are verbs, dimensions are nouns.**
Q: Explain a star schema.
A: A central fact table holds measurements, one row per event, with keys to surrounding dimension tables that describe who, what, where and when. Queries join one big table with a few small ones, which is simple and fast. For a shop: `fact_sales(date_key, product_key, store_key, qty, amount)` with date, product and store dimensions.
Q: What is a lakehouse, and which problem does it solve?
A: It puts a table format such as Delta Lake or Iceberg on cheap files, adding ACID transactions, schema checks and time travel. So BI and ML can use one copy of the data, instead of copying from lake to warehouse and keeping both in step.
? Which belongs in a fact table?
- Customer name
- Product category
+ Quantity sold
- Store address
= Facts are measurements of events. The others describe them.
? You must report sales by the city the customer lived in *at the time*. Use
- type 1
+ type 2
- type 3
- no dimension
= Type 2 keeps every version with its dates.

=== file-formats | File formats and partitioning | 2
> Store by column for analysis, by row for single records, and split by the thing you filter on.
@ A phone book by surname is useless for "who lives in Oak Street?" Data must be arranged for the question.
| Format | Layout | Good for |
|---|---|---|
| CSV | row, text | exchange, small files; no types |
| JSON | row, text | nested data, APIs |
| **Parquet** | column, binary | analytics, ML; small and fast |
| ORC | column | Hive, similar |
| Avro | row, binary | streaming; schema can evolve |

## Why Parquet is fast

- Reads **only the columns** you need.
- Similar values sit together, so they compress well: often 5 to 10 times smaller than CSV.
- Stores min and max per block, so whole blocks can be skipped (**predicate pushdown**).

**Worked example.** A 100 GB CSV with 50 columns; you need 2. CSV reads 100 GB. Parquet, compressed 5 times and reading 2 of 50 columns, reads about 0.8 GB.

## Partitioning

`sales/year=2026/month=01/…` A filter on month reads only that folder. Choose a column that is often filtered and has few values: date, country. Not user ID.

## Compression

*Snappy*: fast, moderate. *Gzip*: small, slow; a gzipped CSV can't be split between workers. *Zstd*: a good balance.
!! **Small files**: 100,000 files of 10 KB are slower than 10 of 100 MB. Merge them (compaction). Aim for about 128 MB to 1 GB each.
!! CSV loses types: "007" becomes 7, dates become text.
%% **Columns to analyse, rows to append.**
Q: Why Parquet rather than CSV?
A: It stores by column, so a query reads only what it needs; it compresses far better; it keeps types and schema; and its statistics let engines skip blocks. For big analytical data that means lower cost and often 10 times the speed. CSV remains useful for small exchanges with people.
Q: How do you choose a partition key?
A: From the filters people use most, usually date. It needs a moderate number of values, so that each partition holds a good amount of data, roughly evenly spread. User ID would make millions of tiny folders; for such columns I'd use bucketing, clustering or Z-ordering instead.
? You store 5 years of events and mostly query single days. Partition by
- user_id
+ date
- event text
- nothing
= Each query then touches just one of about 1,800 partitions.
? Which format suits a stream of single records with a changing schema?
- Parquet
+ Avro
- PNG
- CSV
= Row-based and binary, with schema evolution built in.

=== spark-architecture | Apache Spark: how it works | 1
> Spark splits data into partitions, sends the work to many machines and keeps results in memory.
@ Counting votes. The head office (driver) makes the plan. Each hall (executor) counts its own boxes (partitions). Only the totals travel.
::fig spark || The driver plans, the cluster manager hands out machines, the executors do the work.

- **Driver**: runs your program and builds the plan.
- **Cluster manager**: standalone, YARN or Kubernetes.
- **Executor**: a process on a worker with memory and cores.
- **Partition**: a slice of data. **Task**: work on one partition by one core.

::flow Action > Job > Stages: cut at each shuffle > Tasks: one per partition

## Three APIs

| API | Level | Note |
|---|---|---|
| RDD | low | *Resilient Distributed Dataset*; full control, no optimiser |
| **DataFrame** | high | rows and columns; optimised; use this |
| Dataset | high, typed | Scala and Java only |

**Resilient**: Spark remembers the **lineage** (how each partition was made). If a machine dies, it recomputes only the lost parts.

**Catalyst** is the optimiser: it reorders filters and picks joins. **Tungsten** makes execution fast. DataFrames written in Python are as fast as in Scala, since both become the same plan.

**The parts**: Spark SQL, Structured Streaming, MLlib (machine learning), GraphX (graphs).

## Spark or MapReduce?

MapReduce writes to disk after every step. Spark keeps data in memory between steps: often many times faster, above all for repeated passes, as in ML.
!! If your data fits on one machine, pandas, Polars or DuckDB is simpler and often faster.
%% **Driver plans, executors work, partitions are the unit.**
Q: Explain Spark's architecture.
A: My program runs in the driver, which turns transformations into a plan (a DAG). When an action is called, it's cut into stages at shuffle boundaries and each stage into tasks, one per partition. The cluster manager provides executors, which run tasks in parallel, cache data in memory and send results back. Lost partitions are recomputed from lineage.
Q: What is the difference between an RDD and a DataFrame?
A: An RDD is a distributed collection of objects with functional operations; Spark can't see inside my functions, so it can't optimise. A DataFrame has named, typed columns; Catalyst can push down filters, prune columns and choose joins. I use DataFrames, and RDDs only for unusual low-level control.
? What does Spark use to rebuild a lost partition?
- A backup copy
+ Lineage
- The driver's memory
- The user's laptop
= It repeats the recorded steps that created that partition.
? A stage reads 200 partitions. How many tasks does it have?
- 1
- 20
+ 200
- It depends on the driver's memory
= One task per partition.

=== spark-transformations | Lazy evaluation, shuffles and joins | 2
> Transformations are only noted down. Nothing runs until an action asks for a result. Shuffles are where the time goes.
@ Ordering from a clever waiter. You say "soup… no onions… make it large". He writes, but the kitchen starts only when you say "that's all". Then he finds the quickest way to do everything at once.
| Transformations (lazy) | Actions (run now) |
|---|---|
| `select`, `filter`, `withColumn` | `count`, `show`, `collect` |
| `groupBy`, `join`, `orderBy` | `write`, `take` |

```py
from pyspark.sql import functions as F, Window
df = spark.read.parquet("sales/")
top = (df.filter(F.col("year") == 2026)
         .groupBy("region", "product").agg(F.sum("amount").alias("total"))
         .withColumn("r", F.dense_rank().over(Window.partitionBy("region").orderBy(F.desc("total"))))
         .filter("r <= 3"))
top.show()          # only here does Spark start working
```

## Narrow or wide?

- **Narrow**: each output partition needs one input partition: `filter`, `select`. No data moves.
- **Wide**: rows must meet others with the same key: `groupBy`, `join`, `distinct`. This is a **shuffle**: write to disk, send over the network, read again.

`reduceByKey` adds up locally first and then shuffles small totals; `groupByKey` sends every row.

## Joins

| Join | How | When |
|---|---|---|
| **Broadcast** | copy the small table to everyone | one side is small (10 MB by default, often raised) |
| Sort–merge | shuffle and sort both | two large tables |

## Cache

`df.cache()` keeps a result you will use again. `persist(MEMORY_AND_DISK)` lets you choose where. Free it with `unpersist()`.

`repartition(n)` shuffles into *n* even parts. `coalesce(n)` only merges, so it is cheaper for reducing.
!! `collect()` brings everything to the driver and can crash it. Use `take(20)`, or write to files.
!! Python UDFs are slow: rows travel to Python and back. Use built-in functions, or pandas UDFs.
%% **Lazy until action. Shuffle = the expensive word.**
Q: Why is lazy evaluation useful?
A: Spark sees the whole plan before it starts. It can drop unused columns, filter at the source, join in a better order and combine steps into one pass. It also avoids work for results nobody asks for.
Q: What is a shuffle, and how do you reduce it?
A: Moving rows between machines so that equal keys meet. It costs disk, network and sorting. I filter and select early, broadcast small tables, combine before grouping, avoid needless `distinct` and `orderBy`, partition or bucket data by the usual join key, and set a sensible number of shuffle partitions (adaptive query execution helps).
? Which causes a shuffle?
- filter
- select
+ groupBy
- withColumn on one row
= Rows with the same key have to come together.
? You join a 2 TB table with a 5 MB table. The best choice is
+ a broadcast join
- a sort–merge join
- a cross join
- collecting both
= Sending 5 MB to each executor avoids shuffling 2 TB.

=== spark-tuning | When Spark is slow or crashes | 3
> Look at the Spark UI first. The usual suspects: skew, too few or too many partitions, a needless shuffle, too little memory.
@ A relay with one runner carrying a piano. The team is as slow as the slowest. That's data skew.
## Symptoms and remedies

| Symptom | Cause | Remedy |
|---|---|---|
| 199 tasks finish, 1 runs for ever | **skew**: one huge key | broadcast, salting, adaptive execution |
| Thousands of tiny tasks | too many partitions | `coalesce`, merge small files |
| Few, huge tasks; spill to disk | too few partitions | more partitions; aim at 100–200 MB each |
| Driver out of memory | `collect()`, huge broadcast | write out instead |
| Executor out of memory | big partitions, large groups | more partitions, more memory, fewer cores each |
| The same work repeated | no caching | `cache()` what is reused |

## Salting, step by step

One customer has 50% of all rows. Add a random number 0–9 to that key in the large table. Copy the matching rows of the small table 10 times, once per number. Now the giant key is spread over 10 tasks.

**Adaptive Query Execution** (on by default since Spark 3.2) merges tiny partitions, splits skewed ones and switches join type at run time.

## A sizing sketch

1 TB of input ÷ 128 MB = about 8,000 partitions. With 200 cores, that's 40 rounds. At 30 s per task: about 20 minutes.
!! More machines won't fix skew. One task still holds the giant key.
!! NULL keys in joins often cause skew: they all land in one place. Filter them out first.
%% **One slow task? Skew. All slow? Partitions or memory.**
Q: Your Spark job has one task that runs far longer than the others. What do you do?
A: That is skew. In the UI I compare input size per task and find the heavy key. If it is NULL or junk, filter it out. If one side is small, broadcast it. Otherwise turn on adaptive skew handling or salt the key. For aggregations, aggregate in two steps: first on key plus salt, then on key.
Q: How do you decide on the number of partitions?
A: Target 100–200 MB per partition after shuffle, and at least two to three tasks per core so work spreads evenly. The default of 200 shuffle partitions is too many for small data and too few for terabytes. With adaptive execution I set it high and let Spark merge.
? Adding more executors doesn't speed up a job in which one key holds half the data, because
- Spark is lazy
+ one task still has to process that key
- the driver runs every task that involves a shuffle
- of the file format
= Work for a single key goes to one task unless you split it.
? 199 of 200 tasks finish in a minute and one takes an hour. This suggests
+ data skew
- too much memory
- a network failure
- a syntax error
= One partition holds far more data than the rest.

=== streaming | Streaming and Kafka | 2
> Handle events as they arrive. The hard part isn't speed. It is time: events come late and out of order.
@ Postcards from a friend who is travelling. Tuesday's card arrives after Thursday's. To write the diary properly, you use the date on the card, not the day it came.
## Kafka in one minute

- **Producer** writes, **consumer** reads.
- A **topic** is a log, split into **partitions**.
- Order is guaranteed only *within* a partition, so events of one user need the same key.
- **Offset**: how far a reader has got. Reading doesn't delete.
- **Consumer group**: partitions are shared among members. More consumers than partitions means some sit idle.

## Event time or processing time?

Event time: when it happened. Processing time: when we saw it. Use event time for correct results.

A **watermark** says: "I don't expect anything older than 10 minutes." Then a window can close. Later arrivals are dropped or handled separately.

| Window | Meaning |
|---|---|
| Tumbling | every 5 minutes, no overlap |
| Sliding | the last 10 minutes, updated every minute |
| Session | until the user is quiet for 30 minutes |

## Delivery promises

- **At most once**: may lose.
- **At least once**: may repeat.
- **Exactly once**: hard; needs transactions, or **idempotent** writes that make repeats harmless.

**Tools**: Kafka, Flink, Spark Structured Streaming, Kinesis, Pub/Sub.
!! Do you truly need real time? If people look at the dashboard once a morning, a nightly batch is cheaper and simpler.
!! **Backpressure**: if consumers are slower than producers, the lag grows. Monitor consumer lag.
%% **Use the date on the postcard.**
Q: What is a watermark?
A: A moving mark in event time that says how late events may be. With a 10-minute watermark, when the newest event is from 12:30, windows that end before 12:20 can be closed. It limits the memory needed for old state, at the cost of dropping events that come even later.
Q: Batch or streaming for fraud detection?
A: The decision must be made while the payment is waiting, so features such as "payments in the last 5 minutes" come from a stream, and the score from an online model in some tens of milliseconds. Training, reports and slow features remain batch. So: both, sharing the same feature definitions.
? In Kafka, order is guaranteed
- across the topic
+ within one partition
- never
- between consumer groups
= Events with the same key go to the same partition, and stay in order.
? "Exactly once" is most often reached in practice by
- a faster network
+ at-least-once delivery plus idempotent writes
- more consumers
- bigger batches and a longer timeout
= If a repeat changes nothing, duplicates don't matter.

=== orchestration-quality | Airflow and data quality | 1
> An orchestrator runs the steps in the right order, retries and raises the alarm. Quality checks stop bad data before people see it.
@ A conductor doesn't play. She makes sure everyone comes in at the right moment, and notices when the oboe is missing.
## Airflow

A **DAG** (directed acyclic graph) lists tasks and what depends on what. A **scheduler** starts them, **workers** run them, and the web page shows green and red.

```py
from airflow.sdk import dag, task
from datetime import datetime
@dag(schedule="0 2 * * *", start_date=datetime(2026, 1, 1), catchup=False)
def daily_sales():
    @task(retries=3)
    def extract(): ...
    @task
    def transform(path): ...
    @task
    def check(path): ...
    check(transform(extract()))
daily_sales()
```

- **Operator**: a kind of task. **Sensor**: waits for something, such as a file.
- **XCom**: passes *small* values between tasks. Large data goes through files or tables.
- **Catch-up / backfill**: run for past dates.
- Alternatives: Dagster, Prefect, cloud services. **dbt** handles the SQL transformations.

## Data quality: six questions

| Dimension | Check |
|---|---|
| Completeness | too many NULLs? |
| Uniqueness | duplicate keys? |
| Validity | age between 0 and 120? known codes? |
| Consistency | do totals agree between systems? |
| Freshness | has today's data come? |
| Volume | rows within ±30% of a normal day? |

Tools: Great Expectations, dbt tests, Soda. A **data contract** is a written promise between producer and user about fields, types and meaning. **Lineage** shows which dashboards break when a column changes.
!! Airflow plans work; it shouldn't *do* the heavy work. Let Spark or the warehouse calculate.
!! A pipeline that "succeeds" with 0 rows is a silent failure. Check volume.
%% **C-U-V-C-F-V**: Complete, Unique, Valid, Consistent, Fresh, Volume.
Q: How do you make sure the data in your pipeline is correct?
A: Checks at three points: at arrival (schema, volume, freshness), after transformation (unique keys, no broken links, sensible ranges) and before publishing (totals against the source, change against yesterday). Critical failures stop the run, others warn. I keep contracts with the producers, show quality on a dashboard, and add a test after each incident.
Q: What is a DAG, and why must it be acyclic?
A: A graph of tasks with directed dependencies. Without cycles there is always a valid order to run them; with a cycle, tasks would wait for each other for ever. It also shows which tasks can run in parallel and what must be redone after a failure.
? What should you pass through Airflow's XCom?
- The full DataFrame from the last task
+ A file path or a small number
- A trained model
- A video
= XComs are kept in the metadata database. Store big things elsewhere and pass the address.
? Yesterday 1 million rows, today 12. All tasks are green. Which check was missing?
- Uniqueness
- Validity
+ Volume
- Encoding
= A volume check compares today with normal days.

=== databricks-delta | Databricks and Delta Lake | 2
> Databricks is managed Spark with notebooks, jobs and governance. Delta Lake turns plain Parquet files into reliable tables.
@ Loose papers in a box, or a notebook with numbered pages and a contents list. Same paper, but now you know what's there and can turn back.
## Delta Lake

Parquet files plus a **transaction log** (`_delta_log`) that records each change.

- **ACID**: readers never see half-written data.
- **Time travel**: `SELECT * FROM sales VERSION AS OF 12`.
- **Schema enforcement**: wrong columns are rejected; **schema evolution** allows planned changes.
- **MERGE** (upsert): update if present, insert if not.
- **OPTIMIZE** merges small files; **Z-order** or liquid clustering keeps related rows together; **VACUUM** deletes old files.

```sql
MERGE INTO customers t USING updates s ON t.id = s.id
WHEN MATCHED THEN UPDATE SET t.city = s.city
WHEN NOT MATCHED THEN INSERT (id, city) VALUES (s.id, s.city);
```

## The platform

| Piece | For |
|---|---|
| Workspace, notebooks | work together in Python, SQL, R, Scala |
| Clusters | *all-purpose* for exploring, *job* clusters for scheduled work (cheaper) |
| Workflows | orchestration |
| Auto Loader | picks up new files step by step |
| Declarative pipelines | you describe tables; it handles order and quality rules |
| **Unity Catalog** | one place for rights, lineage and audit |
| MLflow | experiments, models |
| SQL warehouses | dashboards |
| Vector search, model serving | GenAI applications |

**Medallion**: bronze (raw) → silver (clean) → gold (business).
!! VACUUM removes the files that time travel needs. The default keeps 7 days.
!! Leaving an all-purpose cluster on overnight is a classic way to waste money. Set auto-termination.
%% **Delta = Parquet + a diary.**
Q: What does Delta Lake add to Parquet?
A: A transaction log. It brings atomic writes, so readers always see a consistent table; updates, deletes and merges; schema checks; history with time travel; and file statistics that speed up queries. Underneath, the data is still Parquet.
Q: Explain the medallion architecture.
A: Three layers. Bronze keeps raw data as it came, for safety and reprocessing. Silver is cleaned, deduplicated and joined. Gold holds tables shaped for a purpose, such as dashboards or features. Quality rises step by step, and any layer can be rebuilt from the one before.
? What makes ACID transactions possible in Delta Lake?
- Larger files
+ The transaction log
- The notebook
- Compression
= A change counts only when its entry is in the log.
? Which command inserts new rows and updates existing ones in a single step?
- VACUUM
- OPTIMIZE
+ MERGE
- APPEND
= MERGE is also called an upsert.
