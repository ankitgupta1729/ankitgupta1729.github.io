---
name: Data analyst and business analyst
icon: chart-column
order: 4
kinds: data-analyst
line: Turn records into answers that change what a company does next.
titles: business intelligence analyst, BI developer, reporting analyst, product analyst, MIS executive and business analyst
topics: data-science/data-analysis, data-science/data-visualisation, data-science/statistics
tracks: sql, experiments, probability, python, interview-craft
lessons: relational-algebra-and-sql, hypothesis-testing-and-confidence, data-interpretation
role: data-analyst
videos:
refs:
  - Microsoft Learn: Power BI training, free | https://learn.microsoft.com/en-us/training/powerplatform/power-bi
  - Kaggle Learn: short courses in pandas, SQL and visualisation | https://www.kaggle.com/learn
  - Mode SQL tutorial, with practice data | https://mode.com/sql-tutorial
  - Open Government Data Platform India, real data for projects | https://www.data.gov.in/
  - Storytelling with data, examples of clear charts | https://www.storytellingwithdata.com/
---
## What the work is like

Someone asks "why did sales fall in Pune last month?" You find the right tables, check that the numbers can be trusted, compare fairly, and come back with an answer, how sure you are, and what to do next. About half the job is asking better questions and explaining results in plain words.

| Title | Leans towards |
|---|---|
| Data analyst | SQL, dashboards, analysis for several teams |
| Product analyst | How people use an app: funnels, retention, experiments |
| Business analyst | Requirements, processes and stakeholders. Some postings need little code, others mean a data analyst |
| BI developer | Data models and dashboards in Power BI, Tableau or Looker |
| MIS executive | Regular reports, mostly in Excel. A common first job in India |

Read each description for the verbs. "Gather requirements" and "write SQL" are two different jobs that may share one title.

## What to learn, in order

1. **Excel or Google Sheets.** Pivot tables, XLOOKUP, SUMIFS, cleaning text and dates, clear charts.
2. **SQL, thoroughly.** Joins, GROUP BY, CASE, subqueries, common table expressions and window functions. It is the skill most interviews test.
3. **Statistics you will use.** Average and median, spread, percentages and percentage points, sampling, confidence, correlation and cause.
4. **One dashboard tool.** Power BI is asked for very often in India. Tableau is close behind. Learn a star schema and, for Power BI, basic DAX.
5. **Python with pandas.** For what a spreadsheet can't hold, and for work you repeat.
6. **The business.** Revenue, margin, conversion, retention, churn, and how your company earns.
7. **Explaining.** One message for each chart, and the answer first.

## Answer a question like an analyst

"Orders fell 12% last week. Why?"

1. **Is it real?** Did a tracking change or a late data load cause it? Is last week comparable, or was there a holiday?
2. **Where is it?** Split by city, device, new and returning customers, and product. Look for the part that fell much more than the rest.
3. **Which step?** Visits, product views, basket, payment, order. A fall at one step points to its owner.
4. **When exactly?** If it began on Tuesday at 3 PM, ask what was released on Tuesday at 3 PM.
5. **Say it simply.** "Orders fell 12%. Nearly all of it is Android customers paying by UPI, since Tuesday's release. The payment step fails for them. Rolling back the release should bring it back."

Window functions answer many of these questions. This one shows each day beside the day before:

```sql
SELECT day, orders,
       orders - LAG(orders) OVER (ORDER BY day) AS change,
       ROUND(100.0 * (orders - LAG(orders) OVER (ORDER BY day)) / LAG(orders) OVER (ORDER BY day), 1) AS change_pct
FROM daily_orders
ORDER BY day;
```

Try it, and others like it, in the [coding lab](/interview/lab).

## A path for freshers: 12 weeks, two hours a day

- **Weeks 1 and 2:** Excel, on a real file from data.gov.in.
- **Weeks 3 to 6:** SQL every day. Finish with window functions.
- **Week 7:** statistics for decisions.
- **Weeks 8 and 9:** Power BI or Tableau. Build one dashboard that answers three questions, not thirty.
- **Weeks 10 and 11:** pandas, on the same data.
- **Week 12:** two written case studies, and the questions below, aloud.

**What to show:** two or three projects, each one page long: the question, the data and its faults, what you found, what you would do, and what you can't be sure of. Use Indian data that an interviewer will recognise, such as rainfall, trains, prices or elections.

## A path for experienced people

- **From reporting to analysis:** stop at "what happened" less often. Add why, how sure, and what next.
- **Towards product analysis:** learn experiments, funnels and retention. Follow the lessons on [experiments](/interview/experiments).
- **Towards data science or engineering:** add modelling, or pipelines and dbt. Your knowledge of the business is the part that others lack.
- **Towards lead:** show decisions that changed because of your work, and dashboards that you removed because nobody used them.

## How hiring usually goes

1. An online test in SQL, Excel and reasoning.
2. A live SQL round, usually with two to four tables.
3. A case: a falling number, or "how would you measure the success of this feature?"
4. A take-home task or a talk about your dashboard.
5. The manager: working with people who disagree about a number.
=== questions
## SQL and data
Q: What is the difference between WHERE and HAVING?
A: WHERE filters rows before they are grouped. HAVING filters the groups afterwards. "Cities with more than 100 delivered orders" needs both: `WHERE status = 'delivered' GROUP BY city HAVING COUNT(*) > 100`.
Q: Explain INNER, LEFT and FULL joins. What mistake is common with a LEFT JOIN?
A: INNER keeps only the matches. LEFT keeps every row on the left, with NULL where there is no match. FULL keeps everything from both sides.

The common mistake is a condition on the right table in WHERE. `LEFT JOIN orders o ON … WHERE o.status = 'paid'` drops the customers with no order, and so turns into an INNER JOIN. Put the condition in the ON part.
Q: Write a query for the second highest salary in each department.
A: ```sql
WITH ranked AS (
  SELECT name, department, salary,
         DENSE_RANK() OVER (PARTITION BY department ORDER BY salary DESC) AS r
  FROM employees
)
SELECT name, department, salary FROM ranked WHERE r = 2;
```

`DENSE_RANK` handles ties: if two people share the highest salary, the next amount is still number 2. `ROW_NUMBER` would call one of those two people second.
Q: How do you find and remove duplicates?
A: First decide what makes two rows "the same", because that is a business question. Find them with `GROUP BY` on those columns and `HAVING COUNT(*) > 1`. Keep one with `ROW_NUMBER() OVER (PARTITION BY … ORDER BY updated_at DESC)` and take number 1. Then look for the cause, or they will be back tomorrow.
Q: A join doubled your revenue total. What happened?
A: One side had several rows for each key, such as several payments for an order, so each order was repeated. Check how many rows each key has before joining, and bring the detailed table down to one row per key first. Compare the total before and after every join. It is a cheap habit that prevents embarrassing mistakes.
Q: How do you deal with missing values?
A: Ask why they are missing. A blank may mean zero, not applicable, not recorded or lost, and each needs a different treatment. Then choose: leave them out and say how many, fill them with a stated rule, or keep "unknown" as a group of its own. Never fill silently.
## Statistics and metrics
Q: When is the median better than the average?
A: When a few values are far from the rest. If nine people earn ₹30,000 a month and one earns ₹10 lakh, the average is ₹1,27,000, which describes nobody. The median, ₹30,000, does. Averages suit totals and fairly even data.
Q: Conversion rose from 4% to 5%. Is that 1% or 25%?
A: It rose by 1 **percentage point**, which is 25% more than before. Say both, because people hear the one that suits them.
Q: What is the difference between correlation and causation? Give an example from work.
A: Two things may move together because one causes the other, because a third thing moves both, or by chance. Customers who use the wish list spend more. That doesn't show that the wish list makes them spend: keen shoppers do both. An experiment that shows it to a random half would tell.
Q: Explain a p-value to a manager.
A: "If the change really made no difference, a gap this big would turn up by luck about 3 times in 100." It isn't the chance that we are right, and it says nothing about whether the gap is big enough to matter. So I also show the size of the effect and its likely range.
Q: How would you measure the success of a new "reorder" button?
A: Start from its purpose: making a repeat purchase easier. Main measure: repeat orders per customer within 30 days. Supporting: how many see it, press it and finish. Guard rails: cancellations, returns, and orders from the normal route, in case the button only moves orders across. Test it on a random half, for at least two full weeks.
Q: What is a cohort analysis, and what does it show that a total hides?
A: It groups customers by when they started and follows each group over time. The total number of active users may rise because many new people arrive, while each month's group leaves faster than the one before. The total looks healthy just before it isn't.
## Dashboards and people
Q: What is a star schema?
A: One table of events in the middle, such as sales, with numbers and keys, and around it tables that describe things: date, product, customer, store. It keeps filters simple and quick, and it is the shape that Power BI works best with.
Q: In Power BI, what is the difference between a calculated column and a measure?
A: A calculated column is worked out row by row when the data is refreshed, and it is stored. A measure is worked out when someone looks, for whatever filters are on. Ratios must be measures: an average of each row's margin is not the margin of the total.
Q: Two teams report different numbers for the same metric. What do you do?
A: Put the definitions side by side before the numbers: which orders count, which time zone, before or after returns, which date. It is nearly always there. Agree on one definition with both teams, write it down where everyone can see it, and build it once in the data model.
Q: How do you tell a senior person that their favourite idea isn't supported by the data?
A: Privately first, if I can, and with the question that they care about. "We wanted more repeat orders. The test shows no change, and here is how sure we are. This smaller group did respond, so here is what I would try next." Facts, no surprise in front of others, and a way forward.
Q: For a business analyst: how do you gather requirements?
A: Talk to the people who do the work, not only to those who ask for the change. Watch the process once. Ask why until you reach the real need. Write it as short user stories with a clear test of "done", draw the process before and after, and have it confirmed in writing. List what is out of scope as well.
=== quiz
? You want cities with more than 50 orders. Where does the condition on the count go?
- WHERE
+ HAVING
- ORDER BY
- SELECT
= Counts exist only after grouping, and HAVING filters groups.
? Salaries are 20, 20, 30 and 1,000 thousand. What is the median?
- 20
+ 25
- 30
- 267.5
= It is the middle of the two central values, 20 and 30. The average is 267.5, pulled up by one person.
? A left join to a table with three matches for one customer gives how many rows for that customer?
- 0
- 1
+ 3
- 4
= Every match makes a row, which is how totals get doubled by accident.
? A rate goes from 10% to 12%. Which is right?
- It rose 2%
+ It rose 2 percentage points, or 20%
- It rose 12%
- It rose 120%
= Points describe the difference, per cent describes the change relative to the start.
? Which chart best shows one number over 24 months?
- Pie chart
+ Line chart
- 3D bar chart
- Word cloud
= A line shows direction and turns over time.
? Ice cream sales and drownings rise together. What is the likeliest reason?
- Ice cream causes drowning
- Drowning causes ice cream sales
+ Hot weather raises both
- The data must be wrong
= A third thing drives the two of them.
? Which function gives the previous row's value?
- RANK
+ LAG
- LEAD
- SUM
= LAG looks back, LEAD looks ahead.
? Which is the best first step when a number suddenly falls?
- Blame the last release
- Build a new dashboard
+ Check whether the data is complete and comparable
- Email everyone
= Many sudden falls are late data, changed tracking or a holiday.
