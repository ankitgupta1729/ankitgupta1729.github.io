name: Data analyst
icon: chart-column
role: data-analyst
prep: data-analyst
order: 7
line: SQL, metrics, dashboards, experiments and explaining numbers to people who must decide.

=== fresher
> SQL without hesitation, careful thinking about a number, and a clear sentence at the end.
- Online test | SQL, aptitude, reading charts | /interview/aptitude
- Technical round | SQL live, Excel or Power BI, a small case | /interview/sql
- HR or managerial | communication, curiosity | /interview/hr-round
~ aptitude/apt-numbers, sql/select-order, sql/joins, sql/group-null-case, probability/correlation, interview-craft/explaining-simply
## concepts
Q: Here is a chart where sales jump by 50%. What do you ask before you believe it?
A: Does the axis start at zero? Are the periods the same length, and is the last one complete? Did anything change in how it's counted, such as a new source? Is it one large order or many? What was it last year at this time? Most sensational jumps turn out to be a half-filled month, a festival or a changed definition. An analyst who asks this before sending the chart saves everyone a meeting.
Q: What is the difference between a bar chart, a histogram, a line chart and a scatter plot?
A: Bars compare separate things, such as sales by city. A histogram shows how one number is spread, such as ages in groups, so its bars touch. A line shows change over time, where the order matters. A scatter plot shows two numbers for each item, to see whether they move together. I choose by the question. Pie charts I avoid beyond three parts, because eyes compare angles badly.
## code
Q: Show sales by product, with each product's share of the total.
A: A window function without a partition gives the grand total beside each row.
```sql
SELECT product, SUM(amount) AS sales,
       ROUND(100.0 * SUM(amount) / SUM(SUM(amount)) OVER (), 1) AS share
FROM sales GROUP BY product ORDER BY sales DESC;
```
The `SUM(SUM(…)) OVER ()` looks odd: the inner sum belongs to the group, the outer one runs over all groups. I write `100.0` so that whole numbers don't cut off the decimals.
Q: In a spreadsheet, how do you bring a price from one table into another, and what can go wrong?
A: `XLOOKUP(key, keys, prices, "missing")`, or INDEX with MATCH in older versions. VLOOKUP breaks when someone inserts a column, and without `FALSE` at the end it gives a near match that looks right. Other traps: spaces at the end, numbers stored as text, and doubled keys, where only the first is found. I always count how many came back "missing" before I use the result.
## project
Q: Walk me through an analysis you did from start to end.
A: Question, data, what was wrong with the data, method, finding, and what someone did with it. "I asked when our college bus is late. I noted 60 trips. Rain mattered less than I thought, and Mondays mattered most. I showed the office one chart, and they moved the Monday departure by ten minutes." A small, finished story with a decision is stronger than a large course project.

=== mid
> Two to four years. Own a metric, design a dashboard that people open, and question a number before others do.
- SQL round | windows, retention, funnels | /interview/sql/window-functions
- Case | a metric fell, or a feature to judge | /interview/experiments/metrics
- Hiring manager | impact, stakeholders | /interview/leading/managerial-round
~ sql/window-functions, sql/sql-patterns, experiments/metrics, experiments/ab-testing, interview-craft/case-estimation
## concepts
Q: A dashboard with 40 charts isn't used. What do you do?
A: I talk with three people it was made for: which decision do you take on Monday, and with which number? Then I build one page for that: three numbers with last week beside them, one line that says what changed, and a way to go deeper. The other charts go to a second page or away. I watch whether it is opened. A dashboard is a product with users, and most fail because nobody asked them.
Q: Conversion went up in every city, but fell in total. How can that be?
A: The mix changed. If more visitors now come from a city with low conversion, the total falls while each city improves: Simpson's paradox. Example: A goes from 10% to 11%, B from 2% to 3%. Before, half the visitors were from each: 6%. Now nine of ten are from B: 3.8%. I report the change within cities and the change in the mix separately, because they call for different actions.
## code
Q: From an events table, build a funnel: visited, added to basket, paid, in that order.
A: Take the first time of each step for each user, then count those whose times are in order.
```sql
WITH t AS (
  SELECT user_id,
         MIN(CASE WHEN event = 'visit' THEN at END) AS v,
         MIN(CASE WHEN event = 'add'   THEN at END) AS a,
         MIN(CASE WHEN event = 'pay'   THEN at END) AS p
  FROM events GROUP BY user_id)
SELECT COUNT(v) AS visited,
       SUM(CASE WHEN a >= v THEN 1 ELSE 0 END) AS added,
       SUM(CASE WHEN a >= v AND p >= a THEN 1 ELSE 0 END) AS paid
FROM t;
```
I ask whether the steps must fall in one session, and within how many days. Taking the first time can miss someone who paid first by another way, so I say that this is a simple version.
Q: Find users who were active on at least three days in a row.
A: Number each user's days and take the number away from the date. Days in a row then give the same result.
```sql
WITH d AS (SELECT DISTINCT user_id, active_date FROM activity),
g AS (SELECT user_id, date(active_date, '-' || ROW_NUMBER() OVER (PARTITION BY user_id ORDER BY active_date) || ' days') AS run FROM d)
SELECT DISTINCT user_id FROM g GROUP BY user_id, run HAVING COUNT(*) >= 3;
```
This is the "gaps and islands" pattern. The `DISTINCT` in the first step matters, because two visits on one day would break the numbering. Date arithmetic differs between databases.
## design
Q: How would you judge whether a loyalty programme works?
A: Members buy more, but they'd have bought more anyway, which is why they joined. So I need a fair comparison: invite a random part first, or compare people just above and below the limit for joining, or the same people before and after beside similar ones who weren't invited. The result must count the cost of points, and orders that only moved from one month to the next. I'd look at profit per invited person over six months, and say how sure we are.
## manager
Q: A manager asks for numbers that support a decision already taken. What do you do?
A: I give the full picture kindly. "Here is what supports it, and here is the part that doesn't: new customers return less often." I ask what the numbers are for, and offer a way to limit the risk, such as a review after six weeks. I don't leave out what matters, because my numbers are only useful as long as people trust them.

=== senior
> Five years and more. You choose the questions, define the metrics and guide others.
- Case, open | unclear goal, messy data | /interview/interview-craft/case-estimation
- Technical depth | experiments, modelling of data, causes | /interview/experiments
- Leadership | influence on product and money | /interview/leading
~ experiments/causal-inference, experiments/ab-pitfalls, sql/indexes-optimisation, leading/tech-lead
## design
Q: Define the key metrics for a food delivery company, and how they link.
A: At the top: orders delivered well per month, because it serves customer, restaurant and rider. It splits into active customers × orders each × share delivered well. Under each: new customers, return in the second month, time to deliver, cancellations, restaurants open, riders online per hour. Beside them guardrails: cost per order, complaints, rider pay per hour. Each has an owner and one definition. I'd warn of a trap: discounts raise orders at once and may leave customers who come only for discounts.
Q: Three teams ask for your time, and you can help only one. How do you choose?
A: I ask each: which decision, by when, how much is at stake, and could the answer change your mind? Often one of the three has already decided, and one needs only a number that exists. I choose by the size and openness of the decision, tell the others why, and give them something small, such as a query they can run. Every quarter I build what many ask for, so that they can help themselves.
## manager
Q: How do you make sure that analyses by your team are right?
A: Simple habits: the question and the definitions are written down first, a colleague repeats one number in another way, totals are compared with a trusted source, and the query is stored with the report. Large decisions get a review before the slide is made. And we talk openly about mistakes: I tell mine first. One wrong number that someone else finds costs months of trust.

=== lead
> Analytics lead. One truth for the company, and a team that others come to early.
- Strategy | metrics, tools, self-service | /interview/experiments/metrics
- Leadership | team, stakeholders, priorities | /interview/leading/tech-lead
~ leading/tech-lead, leading/planning-delivery, data-engineering/warehouse-lakehouse, experiments/metrics
## design
Q: Every department has its own numbers. How do you reach one truth?
A: I begin with the five numbers that the leadership meets on, not with all. For each I bring the owners together, settle the definition, and write it in code in one place that all dashboards use. Old reports show a notice and a date when they end. Differences that are justified get different names. I need one senior person who says in meetings, "we use this one". Without that, the technical work is wasted.
## manager
Q: Your analysts are overrun with small requests. How do you change that?
A: I count them for two weeks. Usually half are the same ten questions, so those become a page that people can use alone, with a short lesson. Small ones go to a daily hour. Large ones need a line on the decision behind them. Each analyst also belongs to one area, so that they're in the room before the question is asked. I show leadership what we'll stop, and what we'll do with the time.

=== manager
> Head of analytics. Value, people and honest numbers.
- People | hiring, growth | /interview/leading/people-manager
- Value | what analytics changed | /interview/leading/planning-delivery
~ leading/people-manager, leading/planning-delivery, experiments/metrics, leading/incidents-decisions
## manager
Q: How do you decide between hiring an analyst and buying a tool?
A: I look at what is missing. If people wait for the same simple numbers, a tool and better tables help. If nobody asks the right questions, a tool only gives more charts. I count the full cost of a tool: licences, set-up, someone to look after it. And I try it with one team for a month. Good analysts make tools useful. I've rarely seen the reverse.
Q: The chief executive quotes a wrong number from your team in public. What do you do?
A: I tell them at once, with the right number, the size of the error and a proposed correction. I don't wait for someone else to notice. Inside, we find out how it got through, such as an old report without a date, and change that. I stand in front of the analyst who made the mistake, and talk with them in private.
