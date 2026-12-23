# SQL and databases
icon: database
color: #a35f00
group: Code and data
blurb: Joins, grouping, window functions, the patterns that keep coming back, and how databases work inside.
why: SQL is the round most often used to reject candidates. The same dozen patterns return again and again. Practise them in the coding lab until they're automatic.

=== select-order | SELECT and the order of execution | 1
> You write SELECT first, but the database runs it almost last. Knowing the real order explains most error messages.
@ A recipe card lists the finished dish on top. The cook starts with the ingredients.
```sql
SELECT city, COUNT(*) AS n          -- 5
FROM customers                      -- 1
WHERE active = 1                    -- 2
GROUP BY city                       -- 3
HAVING COUNT(*) > 1                 -- 4
ORDER BY n DESC                     -- 6
LIMIT 5;                            -- 7
```

::flow FROM, JOIN > WHERE > GROUP BY > HAVING > SELECT, window functions > DISTINCT > ORDER BY > LIMIT

So: `WHERE` can't use an alias made in `SELECT`, but `ORDER BY` can. `WHERE` can't use `COUNT(*)`; that is what `HAVING` is for. And you can't filter on a window function in `WHERE`: wrap it in a CTE.

## WHERE or HAVING?

`WHERE` filters **rows** before grouping. `HAVING` filters **groups** after. Filter as early as you can: it's faster.

## Everyday tools

- `DISTINCT` removes duplicate rows.
- `BETWEEN 1 AND 5` includes both ends.
- `LIKE 'A%'`: starts with A. `_` stands for one character.
- `IN (…)`, `IS NULL`.
- `CASE WHEN score >= 50 THEN 'pass' ELSE 'fail' END`: if–else.

## Families of commands

**DQL** `SELECT`. **DML** `INSERT, UPDATE, DELETE`. **DDL** `CREATE, ALTER, DROP, TRUNCATE`. **DCL** `GRANT, REVOKE`. **TCL** `COMMIT, ROLLBACK`.
!! `BETWEEN '2026-01-01' AND '2026-01-31'` on a timestamp misses most of 31 January. Use `>= '2026-01-01' AND < '2026-02-01'`.
!! Without `ORDER BY`, the order of rows is not guaranteed, even if it looks stable today.
%% **F-W-G-H-S-O-L**: *Frogs Will Go Hopping Sideways Over Logs.*
::play sql
Q: What is the difference between WHERE and HAVING?
A: `WHERE` filters single rows before grouping and can't use aggregates. `HAVING` filters groups after aggregation. Example: "cities with more than 100 *active* customers" needs `WHERE active = 1` and `HAVING COUNT(*) > 100`.
Q: What is the difference between DELETE, TRUNCATE and DROP?
A: `DELETE` removes chosen rows, one by one, can have a `WHERE` and can be rolled back. `TRUNCATE` empties the whole table quickly and keeps its structure; whether it can be rolled back depends on the database. `DROP` removes the table itself, structure and all.
? Which clause is processed first?
- SELECT
+ FROM
- WHERE
- ORDER BY
= The database must know the tables before it can filter or choose columns.
? Why does `SELECT price * 2 AS p FROM t WHERE p > 10` fail in most databases?
- p is a reserved word, so it needs quotation marks
+ WHERE runs before SELECT, so p doesn't exist yet
- You can't multiply in SELECT
- LIMIT is missing
= Repeat the expression, or use a CTE.

=== joins | Joins | 1
> A join puts matching rows from two tables side by side. The type decides what happens to rows without a match.
@ Two guest lists for one party. Inner: people on both. Left: everyone on my list, with a note if they're on yours. Full: everybody.
::sim joins

| Join | Keeps |
|---|---|
| INNER | only matches |
| LEFT | all from the left, NULL where there is no match |
| RIGHT | all from the right |
| FULL OUTER | all from both |
| CROSS | every combination ($m\times n$) |
| SELF | a table with itself |

**Anti-join: who has *no* orders?**

```sql
SELECT c.name
FROM customers c
LEFT JOIN orders o ON o.customer_id = c.id
WHERE o.id IS NULL;
```

**Self join: who earns more than their manager?**

```sql
SELECT e.name
FROM employees e
JOIN employees m ON e.manager_id = m.id
WHERE e.salary > m.salary;
```

`UNION` stacks results and removes duplicates. `UNION ALL` keeps them and is faster.

## How many rows?

One-to-many joins multiply. If keys repeat on *both* sides, $2\times3=6$ rows for that key.

**Worked example.** Left keys: 1, 1, 2, 3. Right keys: 1, 1, 2, 4. INNER: $2\times2+1=5$. LEFT: $5+1=6$ (key 3). FULL: $6+1=7$ (key 4).
!! A condition on the right table in `WHERE` turns a LEFT JOIN into an INNER JOIN, because NULL fails it. Put it in `ON`.
!! Joining orders to payments and then summing the order amounts double-counts orders with two payments. Aggregate first, then join.
%% **LEFT = my list, whole.** NULL after a LEFT JOIN = no match.
Q: What is the difference between putting a condition in ON and in WHERE for a LEFT JOIN?
A: `ON` decides which right rows count as a match; left rows stay in any case. `WHERE` filters the finished result, so a condition on a right column removes the unmatched rows, since their value is NULL. To keep all customers but only 2026 orders, the date condition belongs in `ON`.
Q: How do you find duplicate rows?
A: `SELECT email, COUNT(*) FROM users GROUP BY email HAVING COUNT(*) > 1`. To delete all but the first, number them with `ROW_NUMBER() OVER (PARTITION BY email ORDER BY id)` and delete those above 1.
? Left table keys: 1, 2, 2. Right table keys: 2, 2, 3. How many rows does an INNER JOIN give?
- 2
- 3
+ 4
- 9
= Key 2 appears twice on each side: 2 × 2 = 4.
? Which finds customers without orders?
- INNER JOIN
+ LEFT JOIN … WHERE orders.id IS NULL
- CROSS JOIN
- RIGHT JOIN … WHERE customers.id IS NULL
= After the left join, unmatched customers have NULL order columns.

=== group-null-case | Grouping, NULL and conditional counts | 1
> NULL means "unknown". It is not zero, not empty and not equal to anything, not even to another NULL.
@ An unopened envelope. Is it the same as that other unopened envelope? You can't say. That is why `NULL = NULL` isn't true.
## Aggregates and NULL

| Expression | Counts |
|---|---|
| `COUNT(*)` | all rows |
| `COUNT(col)` | rows where col isn't NULL |
| `COUNT(DISTINCT col)` | different values that aren't NULL |
| `AVG(col)` | ignores NULLs, also in the divisor |

**Worked example.** Values 10, NULL, 20: `COUNT(*)` = 3, `COUNT(x)` = 2, `SUM` = 30, `AVG` = **15**, not 10.

`COALESCE(a, b, 0)` returns the first that isn't NULL. `NULLIF(x, 0)` turns 0 into NULL, which prevents division by zero.

## Pivot with CASE

```sql
SELECT customer_id,
       SUM(CASE WHEN status = 'paid' THEN amount ELSE 0 END) AS paid,
       COUNT(CASE WHEN status = 'refund' THEN 1 END)         AS refunds,
       ROUND(100.0 * COUNT(CASE WHEN status = 'refund' THEN 1 END) / COUNT(*), 1) AS refund_pct
FROM orders
GROUP BY customer_id;
```

This one pattern answers most "rate" and "share" questions.
!! `NOT IN (1, 2, NULL)` returns **no rows at all**, because each comparison with NULL is unknown. Use `NOT EXISTS`.
!! In many databases, `1 / 2` is `0`. Multiply by `1.0` or cast.
!! Each column in SELECT must be in GROUP BY or inside an aggregate. MySQL may let you break this rule and pick a random value.
%% **NULL = "don't know".** Test with IS NULL, replace with COALESCE.
Q: What is the difference between COUNT(*), COUNT(1) and COUNT(column)?
A: `COUNT(*)` and `COUNT(1)` both count all rows, at the same speed in modern databases. `COUNT(column)` counts only the rows where that column isn't NULL. So `COUNT(*) - COUNT(email)` is the number of missing e-mail addresses.
Q: Why is NOT IN dangerous with a subquery?
A: If the subquery returns even one NULL, `x NOT IN (…)` is never true, and the result is silently empty. `NOT EXISTS` treats NULL as expected and usually performs at least as well.
? The column x holds 5, NULL, NULL, 15. What is AVG(x)?
- 5
+ 10
- 20
- NULL
= NULLs are ignored: (5 + 15) / 2.
? What does `NULL = NULL` give in SQL?
- TRUE
- FALSE
+ NULL (unknown)
- an error
= Use IS NULL to test for it.

=== subqueries-ctes | Subqueries and CTEs | 1
> A CTE gives a name to a step. Your query then reads like a story instead of a puzzle of brackets.
@ Cooking. "First make the sauce. Then use the sauce." Not "use the thing you get when you heat the thing you get when…"
```sql
WITH totals AS (
  SELECT customer_id, SUM(amount) AS spent
  FROM orders
  WHERE status = 'paid'
  GROUP BY customer_id
)
SELECT c.name, t.spent
FROM totals t
JOIN customers c ON c.id = t.customer_id
WHERE t.spent > (SELECT AVG(spent) FROM totals)
ORDER BY t.spent DESC;
```

## Kinds of subquery

| Kind | Returns | Example |
|---|---|---|
| Scalar | one value | `WHERE salary > (SELECT AVG(salary) …)` |
| Column | a list | `WHERE id IN (SELECT …)` |
| Table | rows | `FROM (SELECT …) t` |
| Correlated | depends on the outer row | `WHERE EXISTS (SELECT 1 … WHERE o.cid = c.id)` |

`EXISTS` stops at the first match. A correlated subquery runs, in principle, once per outer row, so a join or window function is often faster.

## Recursive CTE: trees and sequences

```sql
WITH RECURSIVE chain(id, name, level) AS (
  SELECT id, name, 1 FROM employees WHERE manager_id IS NULL
  UNION ALL
  SELECT e.id, e.name, chain.level + 1
  FROM employees e JOIN chain ON e.manager_id = chain.id
)
SELECT level, COUNT(*) AS people FROM chain GROUP BY level;
```

Also useful for making a calendar of dates, so days without sales show up as zero.

## CTE, temp table or view?

**CTE**: lives for one query. **Temp table**: lives for the session; can be indexed; good if used several times. **View**: a saved query. **Materialised view**: a saved *result* that must be refreshed. **Stored procedure**: saved code with parameters.
!! A CTE isn't automatically faster. Some databases run it once per use.
!! A recursive CTE without a stopping condition runs for ever. Add a level limit.
%% **WITH name AS (step).** One step, one name.
Q: Find the second-highest salary.
A: `SELECT MAX(salary) FROM employees WHERE salary < (SELECT MAX(salary) FROM employees)`. For the n-th: `DENSE_RANK() OVER (ORDER BY salary DESC)` in a CTE, then `WHERE r = n`. I'd ask how to treat ties and what to return if there is no second value; the `MAX` version returns NULL.
Q: EXISTS or IN?
A: For short lists, `IN` reads well. For large subqueries, `EXISTS` can stop at the first match, and modern optimisers often treat both the same. The important difference is the negative form: prefer `NOT EXISTS`, because `NOT IN` breaks when there are NULLs.
? A correlated subquery is one that
- uses a JOIN
+ refers to a column of the outer query
- returns one row
- is written in a WITH clause before the query
= So it can't be run on its own.
? The best tool to list all employees under one manager, at any depth, is
- a self join
+ a recursive CTE
- UNION
- GROUP BY
= A self join goes down a fixed number of levels; recursion goes all the way.

=== window-functions | Window functions | 1
> A window function looks at a group of related rows, but keeps every row. GROUP BY folds the rows; a window doesn't.
@ In a race, each runner sees the whole field and knows her own place. Nobody gets merged.
```sql
SELECT name, dept, salary,
       RANK()       OVER (PARTITION BY dept ORDER BY salary DESC) AS rnk,
       AVG(salary)  OVER (PARTITION BY dept)                      AS dept_avg,
       SUM(salary)  OVER (ORDER BY id)                            AS running
FROM employees;
```

- `PARTITION BY`: start again for each group.
- `ORDER BY`: the order inside the group.
- Frame: which rows around this one, for example `ROWS BETWEEN 2 PRECEDING AND CURRENT ROW`.

::sim window

## Three kinds of rank

| Salary | ROW_NUMBER | RANK | DENSE_RANK |
|---|---|---|---|
| 90 | 1 | 1 | 1 |
| 80 | 2 | 2 | 2 |
| 80 | 3 | 2 | 2 |
| 70 | 4 | **4** | **3** |

## Looking at neighbours

`LAG(x)` is the previous row, `LEAD(x)` the next. `FIRST_VALUE`, `LAST_VALUE`, and `NTILE(4)` for quarters.

```sql
SELECT month, revenue,
       revenue - LAG(revenue) OVER (ORDER BY month) AS change,
       AVG(revenue) OVER (ORDER BY month ROWS BETWEEN 2 PRECEDING AND CURRENT ROW) AS avg3
FROM monthly;
```
!! The default frame with ORDER BY is "from the start to the current row", so `LAST_VALUE` returns the current row. Set the frame to `UNBOUNDED FOLLOWING`.
!! A window result can't be used in WHERE. Wrap it in a CTE (or use `QUALIFY` where it exists).
%% **Row_number: no ties. Rank: gaps. Dense: no gaps.**
Q: Explain RANK, DENSE_RANK and ROW_NUMBER.
A: All number rows in order. `ROW_NUMBER` gives each row a different number, breaking ties arbitrarily. `RANK` gives ties the same number and then skips: 1, 2, 2, 4. `DENSE_RANK` gives ties the same number without skipping: 1, 2, 2, 3. For "the top 3 salaries, including ties", use `DENSE_RANK`; for "exactly one row per user", use `ROW_NUMBER`.
Q: What is the difference between GROUP BY and a window function?
A: `GROUP BY` returns one row per group. A window function calculates over the group but returns every row, so I can show each salary next to its department's average.
? Salaries 100, 90, 90, 80. The DENSE_RANK of 80 is
- 4
+ 3
- 2
- 1
= 100 → 1, 90 → 2, 90 → 2, 80 → 3. No gap.
? Which function gives the previous row's value?
- LEAD
+ LAG
- FIRST_VALUE
- NTILE
= LAG looks back, LEAD looks ahead.

=== sql-patterns | The patterns that keep coming back | 2
> Most interview queries are one of eight patterns. Recognise the pattern, and the query writes itself.
@ Chess openings. Masters don't invent each move. They recognise the position.
| Pattern | Sounds like | Tool |
|---|---|---|
| Top N per group | "best 3 products in each category" | rank in a CTE |
| Latest row | "current status of each user" | `ROW_NUMBER … ORDER BY date DESC` = 1 |
| Running total | "cumulative revenue" | `SUM() OVER (ORDER BY …)` |
| Period change | "month-on-month growth" | `LAG` |
| Missing | "never bought" | anti-join |
| Conditional rate | "share cancelled" | `AVG(CASE …)` |
| Gaps and islands | "longest streak" | date − row number |
| Retention, funnel | "came back after 7 days" | self join on user |

## Top N per group

```sql
WITH r AS (
  SELECT name, dept, salary,
         DENSE_RANK() OVER (PARTITION BY dept ORDER BY salary DESC) AS k
  FROM employees)
SELECT dept, name, salary FROM r WHERE k <= 2;
```

## Gaps and islands: the longest streak

Consecutive dates grow by 1. So do row numbers. Their **difference stays the same** within a streak.

```sql
WITH d AS (SELECT DISTINCT user_id, day FROM logins),
g AS (SELECT user_id, day,
             DATE(day, '-' || ROW_NUMBER() OVER (PARTITION BY user_id ORDER BY day) || ' days') AS grp
      FROM d)
SELECT user_id, MIN(day) AS start, COUNT(*) AS streak
FROM g GROUP BY user_id, grp ORDER BY streak DESC;
```

(Date syntax differs between databases; this is SQLite.)

## Retention

"Of users who joined on day 0, how many were active on day 7?" Join first activity to later activity on the user, with the date difference = 7, and divide by the size of the group. Use a LEFT JOIN, so those who left still count in the divisor.

## How to answer in an interview

::flow Ask: ties? NULLs? duplicates? time zone? > Say the grain: one row per what? > Build in CTEs > Test on 3 rows in your head > Mention speed
!! Count `DISTINCT` users in funnels. One person can click ten times.
!! Before joining two event tables, reduce each to one row per user, or the counts explode.
%% **Date minus row number is constant in a streak.**
Q: Write a query for month-over-month growth.
A: First total by month in a CTE. Then `100.0 * (rev - LAG(rev) OVER (ORDER BY month)) / NULLIF(LAG(rev) OVER (ORDER BY month), 0)`. I'd point out that a missing month would make LAG compare with the wrong one, so I'd join to a calendar table first.
Q: How do you calculate a 7-day rolling average of daily active users?
A: Count distinct users per day, join to a full calendar so that empty days are 0, then `AVG(dau) OVER (ORDER BY day ROWS BETWEEN 6 PRECEDING AND CURRENT ROW)`. That is the average of daily counts, which isn't the same as distinct users within 7 days; I'd ask which one is wanted.
? In the gaps-and-islands trick, what stays constant within a streak?
- The date
- The row number minus one
+ The date minus the row number
- The user's total
= Both grow by one each day, so their difference doesn't change.
? You need exactly one row per user, the most recent. Use
- SELECT DISTINCT user, date, because DISTINCT drops all the older rows
+ ROW_NUMBER() partitioned by user, ordered by date descending, and keep 1
- RANK() without PARTITION BY
- DISTINCT
= ROW_NUMBER guarantees a single row even when two share the same time.

=== indexes-optimisation | Indexes and query tuning | 2
> An index is a sorted shortcut to the rows. Reads get faster, writes get slower.
@ The index at the back of a book. Without it, you read all 500 pages to find "entropy". But each time a page changes, someone has to update the index.
Most indexes are **B-trees**: sorted, shallow trees. Finding one row in a billion takes about 4 to 5 steps. A **hash** index is only for equality.

- **Clustered**: the table itself is stored in this order (one per table).
- **Non-clustered**: a separate structure that points to the rows.
- **Composite** `(country, city)`: helps with `country`, or `country` and `city`, but **not** `city` alone. This is the *leftmost prefix* rule.
- **Covering**: holds all needed columns, so the table isn't read at all.

## When an index can't help

- A function on the column: `WHERE YEAR(d) = 2026`. Write `d >= '2026-01-01' AND d < '2027-01-01'`.
- `LIKE '%son'` (leading wildcard).
- Few distinct values (a yes/no column), or most of the table is needed anyway.
- Type mismatch: a text column compared with a number.

## How to tune a slow query

::flow EXPLAIN ANALYZE > Find the costly step: full scan, huge join > Filter early, select fewer columns > Index the filter and join columns > Aggregate before joining > Partition or summarise

**Join algorithms**: *nested loop* (small × indexed), *hash join* (large, equality), *merge join* (both sorted).

**Partitioning** splits a big table by date or region, so the database reads only the parts it needs.
!! Too many indexes slow down every insert and take space. Drop the ones nobody uses.
!! `SELECT *` reads columns you don't need. In columnar warehouses, that costs real money.
%% **Read faster, write slower. Leftmost first.**
Q: A query that was fast is now slow. How do you investigate?
A: Compare the execution plan with the earlier one. Has the table grown? Are statistics out of date, so the optimiser picks a bad join? Was an index dropped? Is the filter value unusually common? Is something else blocking or loading the server? Then fix the cause: update statistics, add an index, rewrite the filter so it can use one, or partition.
Q: Why not put an index on every column?
A: Each insert, update and delete must maintain every index, they take storage, and they give the optimiser more plans to consider. I index columns used often in filters, joins and sorting that have many distinct values, and check actual usage.
? An index on (last_name, first_name) helps which filter?
- first_name = 'Asha'
+ last_name = 'Gupta'
- first_name LIKE '%a'
- none
= It is sorted by last name first, so first name alone can't use it.
? Which condition can use an index on `created_at`?
- WHERE DATE(created_at) = '2026-01-05'
+ WHERE created_at >= '2026-01-05' AND created_at < '2026-01-06'
- WHERE created_at + 1 > NOW()
- WHERE CAST(created_at AS TEXT) LIKE '2026-01-05%' AND created_at IS NOT NULL
= The plain column is compared with constants. Functions hide it from the index.

=== normalisation-keys | Keys, normal forms and schema design | 2
> Store each fact once. Then it can't contradict itself.
@ If your friend's phone number is written in five notebooks, she changes it once and you're wrong in four places.
## Keys

- **Primary key**: identifies a row; unique, never NULL.
- **Foreign key**: points to a primary key elsewhere; keeps links valid.
- **Candidate key**: any column set that could be the primary key.
- **Composite key**: several columns together.
- **Surrogate key**: a made-up ID, instead of a natural one such as an e-mail address.

## Normal forms

| Form | Rule | Breaks it |
|---|---|---|
| 1NF | one value per cell | `phones = "98…, 99…"` |
| 2NF | 1NF, and nothing depends on *part* of a composite key | `(order, product) → product_name` |
| 3NF | 2NF, and non-key columns depend only on the key | `customer → city → state` |
| BCNF | every determinant is a key | rare overlaps |

*"Every non-key fact depends on the key, the whole key, and nothing but the key."*

**Worked example.** `orders(order_id, product_id, product_name, qty)`: `product_name` depends only on `product_id`. Move it to `products(product_id, name)`.

## When to denormalise

Reports read huge amounts and rarely update. Copying the product name into the sales table avoids a join. That is the idea of the **star schema** in warehouses.

**Constraints** protect data: `NOT NULL`, `UNIQUE`, `CHECK (age >= 0)`, `FOREIGN KEY`, `DEFAULT`.

**Relationships**: one-to-one, one-to-many (key on the "many" side), many-to-many (a linking table in between).
!! Don't use something that may change, such as an e-mail address or phone number, as the primary key.
!! Fully normalised isn't always best. Ask who reads and who writes, and how often.
%% **The key, the whole key, and nothing but the key.**
Q: Explain normalisation and when you would break it.
A: Normalisation splits tables so that each fact is stored once, which prevents contradictions when data changes. I normalise to about 3NF for systems with many writes, such as orders. For analytics I denormalise into star schemas, since queries read far more than they write and joins on huge tables are costly.
Q: Design tables for students and courses.
A: `students(id, name, email)`, `courses(id, title, credits)`, and a linking table `enrolments(student_id, course_id, term, grade)` with a primary key on (student, course, term) and foreign keys to both. The grade belongs to the link, not to the student or the course.
? A table with a composite key (order_id, product_id) also stores product_price_list. This breaks
- 1NF
+ 2NF
- only BCNF
- nothing
= The value depends on product_id alone, which is just part of the key.
? A many-to-many relationship is implemented with
- a foreign key in one of the two tables
+ a linking table with two foreign keys
- a list in a column
- a view
= Each row of the linking table is one pair.

=== transactions | Transactions, ACID and isolation | 2
> A transaction is all or nothing. ACID is the promise that your data survives crashes and crowds.
@ Moving money. Taking it from Asha and giving it to Ravi must both happen, or neither. A crash in between must not make 1,000 rupees disappear.
| Letter | Promise |
|---|---|
| **A**tomicity | all steps or none |
| **C**onsistency | rules hold before and after |
| **I**solation | parallel transactions don't disturb each other |
| **D**urability | once committed, it stays, even after a power cut |

```sql
BEGIN;
UPDATE accounts SET balance = balance - 100 WHERE id = 1;
UPDATE accounts SET balance = balance + 100 WHERE id = 2;
COMMIT;      -- or ROLLBACK;
```

Databases write to a **log** first (write-ahead logging), so they can recover after a crash.

## What can go wrong between two transactions

- **Dirty read**: you see changes that were never committed.
- **Non-repeatable read**: you read a row twice and it differs.
- **Phantom**: you run the same filter twice and new rows appear.

| Isolation level | Dirty | Non-repeatable | Phantom |
|---|---|---|---|
| Read uncommitted | possible | possible | possible |
| Read committed | no | possible | possible |
| Repeatable read | no | no | possible |
| Serialisable | no | no | no |

Stricter is safer and slower. **MVCC** keeps several versions of a row, so readers don't block writers.

**Deadlock**: A holds 1 and wants 2; B holds 2 and wants 1. The database ends one of them. Always lock in the same order, and be ready to retry.
!! Keep transactions short. A forgotten open one can block others for hours.
!! Two users read stock = 1, and both sell it: a **lost update**. Use `UPDATE … SET stock = stock - 1 WHERE stock > 0`, or lock the row.
%% **All, Correct, Alone, Forever** = A, C, I, D.
Q: Explain ACID with an example.
A: In a bank transfer, atomicity means debit and credit both happen or neither. Consistency means rules hold, such as no negative balance. Isolation means a report running at the same time doesn't see the money missing in the middle. Durability means that after "done", a crash can't undo it.
Q: Optimistic or pessimistic locking?
A: Pessimistic: lock the row before changing it; safe when conflicts are common, but others wait. Optimistic: don't lock, but keep a version number and check it at update time; if it has changed, retry. Better when conflicts are rare, such as editing a profile.
? You read a row twice in one transaction and get different values. This is a
- dirty (uncommitted) read
+ non-repeatable read
- phantom
- deadlock
= Another transaction changed and committed the row in between.
? Which property makes sure that a committed order survives a power failure?
- Atomicity
- Consistency
- Isolation
+ Durability
= Committed changes are already in the log on disk.

=== nosql-cap | NoSQL, CAP and choosing a database | 2
> Choose the database by how you will read and write. SQL is the sensible default; NoSQL when the shape or scale demands it.
@ Vehicles. A car does most trips. You take a lorry, a bike or a boat only when the trip calls for it.
| Type | Example | Good for |
|---|---|---|
| Relational | PostgreSQL, MySQL | most things; transactions, joins |
| Key–value | Redis, DynamoDB | caches, sessions |
| Document | MongoDB | flexible records, JSON |
| Wide-column | Cassandra | huge write volume, time-ordered |
| Graph | Neo4j | friends of friends, fraud rings |
| Search | Elasticsearch | full text |
| Vector | pgvector, Qdrant | embeddings |
| Columnar warehouse | BigQuery, Snowflake, Redshift | analytics |

## OLTP or OLAP?

| | OLTP | OLAP |
|---|---|---|
| Job | run the business | understand the business |
| Queries | tiny, many | huge, few |
| Storage | by row | by column |

Column storage is quick for "average price of 2 billion rows": it reads one column, and similar values compress well.

## CAP

When the network splits (**P**), a distributed system must choose: stay **c**onsistent (refuse some requests) or stay **a**vailable (perhaps give old data). When there is no split, the choice is between speed and consistency (**PACELC**).

**Eventual consistency**: all copies agree *in the end*. Fine for likes, not for bank balances.

## Scaling

- **Vertical**: a bigger machine. Simple, limited.
- **Replication**: copies for reads and safety.
- **Sharding**: split the rows across machines by a key. Choose a key that spreads the load; a famous customer can make a **hot shard**.
!! "NoSQL scales, SQL doesn't" is out of date. Plain PostgreSQL carries most companies for years.
!! CAP isn't "pick any two". Networks do fail, so the real choice is C or A *during* a failure.
%% **SQL by default. CAP: when the line is cut, right or responsive?**
Q: When would you choose NoSQL over SQL?
A: When records vary in shape and are read as a whole (documents), when I need simple look-ups at very high volume with low delay (key–value), when writes are enormous (wide-column), or when relations are the question (graph). If I need joins, transactions or ad-hoc questions, I stay with SQL. Many systems use both.
Q: What is sharding, and what are its problems?
A: Splitting a table by rows over several servers using a shard key, so load and storage are shared. Problems: joins and transactions across shards are hard, a bad key gives uneven load, and moving to more shards later is painful (consistent hashing helps). I'd first try indexes, caching, read replicas and partitioning.
? A shop's product catalogue shows slightly old like counts for some seconds. This is
- a deadlock
+ eventual consistency
- a dirty read
- a broken foreign key
= Copies catch up a little later, which is acceptable here.
? Why are columnar stores fast for analytics?
- They have no indexes
+ They read only the needed columns, and these compress well
- They keep all the data in memory, so no disk is ever read
- They avoid SQL
= Averaging one column out of 200 touches a small fraction of the data.
