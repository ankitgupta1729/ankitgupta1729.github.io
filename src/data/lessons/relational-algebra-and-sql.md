---
slug: relational-algebra-and-sql
title: Relational algebra, tuple calculus and SQL
subject: Databases
unit: Databases
exams: gate, iiith
level: Beginner to exam level
summary: Ask questions of a database three ways (relational algebra, tuple relational calculus and SQL), and get the hard parts right: joins and their sizes, division, grouping, NULLs and three-valued logic, and nested and correlated subqueries, with every query run on real data.
refs:
  - CMU 15-445/645: Database Systems (free lectures) | https://15445.courses.cs.cmu.edu/
  - NPTEL: Database Management System (IIT Kharagpur) | https://nptel.ac.in/courses/106105175
  - SQLite documentation: SELECT | https://www.sqlite.org/lang_select.html
  - Wikipedia: Relational algebra | https://en.wikipedia.org/wiki/Relational_algebra
  - Wikipedia: Tuple relational calculus | https://en.wikipedia.org/wiki/Tuple_relational_calculus
---

## One small database, three languages

Every query in this lesson runs on the same three tables, so you can check each answer by eye. A department keeps its students, its courses and who enrolled in what:

**Student**

| roll | name | dept | cgpa |
|---|---|---|---|
| 1 | Asha | CS | 9.1 |
| 2 | Bilal | CS | 7.4 |
| 3 | Chitra | EE | 8.2 |
| 4 | Dev | EE | NULL |
| 5 | Esha | ME | 6.9 |

**Course**

| code | title | dept | credits |
|---|---|---|---|
| CS101 | Programming | CS | 4 |
| CS201 | Databases | CS | 4 |
| EE101 | Circuits | EE | 3 |

**Enrol** (primary key roll, code)

| roll | code | marks |
|---|---|---|
| 1 | CS101 | 92 |
| 1 | CS201 | 85 |
| 1 | EE101 | 78 |
| 2 | CS101 | 64 |
| 2 | CS201 | NULL |
| 3 | EE101 | 88 |
| 3 | CS101 | 71 |
| 4 | EE101 | 55 |

Dev's CGPA is not yet known and Bilal's Databases marks are not yet entered, so both are NULL. Those two NULLs will cause most of the surprises later.

Now take one question: *which students took every CS course?* You could answer it in three ways.

- **Relational algebra** says *how*: a recipe of operations applied to tables, each producing a new table.
- **Relational calculus** says *what*: a logical description of the answer ("all students $s$ such that for every CS course $c$, there is an enrolment of $s$ in $c$").
- **SQL** is the practical language, a mix of both, with extra features (duplicates, NULLs, aggregates) that the pure theories lack.

Codd's theorem says relational algebra and **safe** relational calculus can express exactly the same queries. SQL can express all of them and more (aggregation, sorting).

## Relational algebra: the operators

In relational algebra a relation is a **set** of tuples, so duplicates never exist. Each operator takes one or two relations and returns a relation, so operators can be nested freely.

| Operator | Symbol | What it does | Example |
|---|---|---|---|
| Selection | $\sigma_{p}(R)$ | keep rows satisfying $p$ | $\sigma_{cgpa > 8}(Student)$ |
| Projection | $\pi_{A,B}(R)$ | keep columns, remove duplicate rows | $\pi_{dept}(Student)$ gives 3 rows |
| Rename | $\rho_{S}(R)$ | give a relation (or its columns) a new name | needed for self-joins |
| Union | $R \cup S$ | rows in either | needs compatible schemas |
| Difference | $R - S$ | rows in $R$ but not $S$ | needs compatible schemas |
| Cartesian product | $R \times S$ | every pair of rows | $5 \times 3 = 15$ rows for Student × Course |

These six are the **basic** operators: none can be built from the others. Everything else is shorthand:

- **Intersection**: $R \cap S = R - (R - S)$.
- **Theta join**: $R \bowtie_{\theta} S = \sigma_{\theta}(R \times S)$. An **equijoin** is a theta join whose condition uses only $=$.
- **Natural join** $R \bowtie S$: equijoin on **all** columns with the same name, keeping one copy of each. Student ⋈ Course matches on dept and gives 6 rows (each CS student with each CS course, each EE student with the EE course; Esha's ME has no course).
- **Division** $R \div S$: explained below.
- **Outer joins** (⟕, ⟖, ⟗): keep the unmatched rows too, padding with NULL.

**Union compatibility** means the same number of columns with matching domains. $\pi_{roll}(Student) - \pi_{roll}(Enrol) = \{5\}$: the only student with no enrolment is Esha.

### Joins at a glance

```figure The four joins on two tiny tables that share column k. Inner join keeps only matching k; each outer join also keeps the unmatched rows from one or both sides, padding the missing columns with NULL.
<svg viewBox="0 0 560 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Two tables L and R sharing column k, and the results of inner, left outer, right outer and full outer joins, with NULL padding shown">
<rect width="560" height="300" fill="#f7f8fe"/>
<g font-family="sans-serif" fill="#1b2160">
<text x="20" y="24" font-weight="bold" font-size="13">L</text>
<rect x="20" y="30" width="40" height="22" fill="#2a3bd1" stroke="#fff"/>
<text x="40.0" y="45" text-anchor="middle" fill="#fff" font-size="13" font-weight="bold">k</text>
<rect x="60" y="30" width="40" height="22" fill="#2a3bd1" stroke="#fff"/>
<text x="80.0" y="45" text-anchor="middle" fill="#fff" font-size="13" font-weight="bold">l</text>
<rect x="20" y="52" width="40" height="22" fill="#fff" stroke="#c9d2ff"/>
<text x="40.0" y="67" text-anchor="middle" fill="#1b2160" font-size="13">1</text>
<rect x="60" y="52" width="40" height="22" fill="#fff" stroke="#c9d2ff"/>
<text x="80.0" y="67" text-anchor="middle" fill="#1b2160" font-size="13">a</text>
<rect x="20" y="74" width="40" height="22" fill="#fff" stroke="#c9d2ff"/>
<text x="40.0" y="89" text-anchor="middle" fill="#1b2160" font-size="13">2</text>
<rect x="60" y="74" width="40" height="22" fill="#fff" stroke="#c9d2ff"/>
<text x="80.0" y="89" text-anchor="middle" fill="#1b2160" font-size="13">b</text>
<rect x="20" y="96" width="40" height="22" fill="#fff" stroke="#c9d2ff"/>
<text x="40.0" y="111" text-anchor="middle" fill="#1b2160" font-size="13">3</text>
<rect x="60" y="96" width="40" height="22" fill="#fff" stroke="#c9d2ff"/>
<text x="80.0" y="111" text-anchor="middle" fill="#1b2160" font-size="13">c</text>
<text x="150" y="24" font-weight="bold" font-size="13">R</text>
<rect x="150" y="30" width="40" height="22" fill="#2a3bd1" stroke="#fff"/>
<text x="170.0" y="45" text-anchor="middle" fill="#fff" font-size="13" font-weight="bold">k</text>
<rect x="190" y="30" width="40" height="22" fill="#2a3bd1" stroke="#fff"/>
<text x="210.0" y="45" text-anchor="middle" fill="#fff" font-size="13" font-weight="bold">r</text>
<rect x="150" y="52" width="40" height="22" fill="#fff" stroke="#c9d2ff"/>
<text x="170.0" y="67" text-anchor="middle" fill="#1b2160" font-size="13">2</text>
<rect x="190" y="52" width="40" height="22" fill="#fff" stroke="#c9d2ff"/>
<text x="210.0" y="67" text-anchor="middle" fill="#1b2160" font-size="13">x</text>
<rect x="150" y="74" width="40" height="22" fill="#fff" stroke="#c9d2ff"/>
<text x="170.0" y="89" text-anchor="middle" fill="#1b2160" font-size="13">3</text>
<rect x="190" y="74" width="40" height="22" fill="#fff" stroke="#c9d2ff"/>
<text x="210.0" y="89" text-anchor="middle" fill="#1b2160" font-size="13">y</text>
<rect x="150" y="96" width="40" height="22" fill="#fff" stroke="#c9d2ff"/>
<text x="170.0" y="111" text-anchor="middle" fill="#1b2160" font-size="13">4</text>
<rect x="190" y="96" width="40" height="22" fill="#fff" stroke="#c9d2ff"/>
<text x="210.0" y="111" text-anchor="middle" fill="#1b2160" font-size="13">z</text>
<text x="300" y="24" font-weight="bold" font-size="13">L ⋈ R (inner)</text>
<rect x="300" y="30" width="40" height="22" fill="#2a3bd1" stroke="#fff"/>
<text x="320.0" y="45" text-anchor="middle" fill="#fff" font-size="13" font-weight="bold">k</text>
<rect x="340" y="30" width="40" height="22" fill="#2a3bd1" stroke="#fff"/>
<text x="360.0" y="45" text-anchor="middle" fill="#fff" font-size="13" font-weight="bold">l</text>
<rect x="380" y="30" width="40" height="22" fill="#2a3bd1" stroke="#fff"/>
<text x="400.0" y="45" text-anchor="middle" fill="#fff" font-size="13" font-weight="bold">r</text>
<rect x="300" y="52" width="40" height="22" fill="#fff" stroke="#c9d2ff"/>
<text x="320.0" y="67" text-anchor="middle" fill="#1b2160" font-size="13">2</text>
<rect x="340" y="52" width="40" height="22" fill="#fff" stroke="#c9d2ff"/>
<text x="360.0" y="67" text-anchor="middle" fill="#1b2160" font-size="13">b</text>
<rect x="380" y="52" width="40" height="22" fill="#fff" stroke="#c9d2ff"/>
<text x="400.0" y="67" text-anchor="middle" fill="#1b2160" font-size="13">x</text>
<rect x="300" y="74" width="40" height="22" fill="#fff" stroke="#c9d2ff"/>
<text x="320.0" y="89" text-anchor="middle" fill="#1b2160" font-size="13">3</text>
<rect x="340" y="74" width="40" height="22" fill="#fff" stroke="#c9d2ff"/>
<text x="360.0" y="89" text-anchor="middle" fill="#1b2160" font-size="13">c</text>
<rect x="380" y="74" width="40" height="22" fill="#fff" stroke="#c9d2ff"/>
<text x="400.0" y="89" text-anchor="middle" fill="#1b2160" font-size="13">y</text>
<text x="20" y="169" font-weight="bold" font-size="13">left outer ⟕</text>
<rect x="20" y="175" width="40" height="22" fill="#2a3bd1" stroke="#fff"/>
<text x="40.0" y="190" text-anchor="middle" fill="#fff" font-size="13" font-weight="bold">k</text>
<rect x="60" y="175" width="40" height="22" fill="#2a3bd1" stroke="#fff"/>
<text x="80.0" y="190" text-anchor="middle" fill="#fff" font-size="13" font-weight="bold">l</text>
<rect x="100" y="175" width="50" height="22" fill="#2a3bd1" stroke="#fff"/>
<text x="125.0" y="190" text-anchor="middle" fill="#fff" font-size="13" font-weight="bold">r</text>
<rect x="20" y="197" width="40" height="22" fill="#ffece6" stroke="#c9d2ff"/>
<text x="40.0" y="212" text-anchor="middle" fill="#1b2160" font-size="13">1</text>
<rect x="60" y="197" width="40" height="22" fill="#ffece6" stroke="#c9d2ff"/>
<text x="80.0" y="212" text-anchor="middle" fill="#1b2160" font-size="13">a</text>
<rect x="100" y="197" width="50" height="22" fill="#ffece6" stroke="#c9d2ff"/>
<text x="125.0" y="212" text-anchor="middle" fill="#e8553a" font-size="13">NULL</text>
<rect x="20" y="219" width="40" height="22" fill="#fff" stroke="#c9d2ff"/>
<text x="40.0" y="234" text-anchor="middle" fill="#1b2160" font-size="13">2</text>
<rect x="60" y="219" width="40" height="22" fill="#fff" stroke="#c9d2ff"/>
<text x="80.0" y="234" text-anchor="middle" fill="#1b2160" font-size="13">b</text>
<rect x="100" y="219" width="50" height="22" fill="#fff" stroke="#c9d2ff"/>
<text x="125.0" y="234" text-anchor="middle" fill="#1b2160" font-size="13">x</text>
<rect x="20" y="241" width="40" height="22" fill="#fff" stroke="#c9d2ff"/>
<text x="40.0" y="256" text-anchor="middle" fill="#1b2160" font-size="13">3</text>
<rect x="60" y="241" width="40" height="22" fill="#fff" stroke="#c9d2ff"/>
<text x="80.0" y="256" text-anchor="middle" fill="#1b2160" font-size="13">c</text>
<rect x="100" y="241" width="50" height="22" fill="#fff" stroke="#c9d2ff"/>
<text x="125.0" y="256" text-anchor="middle" fill="#1b2160" font-size="13">y</text>
<text x="205" y="169" font-weight="bold" font-size="13">right outer ⟖</text>
<rect x="205" y="175" width="40" height="22" fill="#2a3bd1" stroke="#fff"/>
<text x="225.0" y="190" text-anchor="middle" fill="#fff" font-size="13" font-weight="bold">k</text>
<rect x="245" y="175" width="50" height="22" fill="#2a3bd1" stroke="#fff"/>
<text x="270.0" y="190" text-anchor="middle" fill="#fff" font-size="13" font-weight="bold">l</text>
<rect x="295" y="175" width="40" height="22" fill="#2a3bd1" stroke="#fff"/>
<text x="315.0" y="190" text-anchor="middle" fill="#fff" font-size="13" font-weight="bold">r</text>
<rect x="205" y="197" width="40" height="22" fill="#fff" stroke="#c9d2ff"/>
<text x="225.0" y="212" text-anchor="middle" fill="#1b2160" font-size="13">2</text>
<rect x="245" y="197" width="50" height="22" fill="#fff" stroke="#c9d2ff"/>
<text x="270.0" y="212" text-anchor="middle" fill="#1b2160" font-size="13">b</text>
<rect x="295" y="197" width="40" height="22" fill="#fff" stroke="#c9d2ff"/>
<text x="315.0" y="212" text-anchor="middle" fill="#1b2160" font-size="13">x</text>
<rect x="205" y="219" width="40" height="22" fill="#fff" stroke="#c9d2ff"/>
<text x="225.0" y="234" text-anchor="middle" fill="#1b2160" font-size="13">3</text>
<rect x="245" y="219" width="50" height="22" fill="#fff" stroke="#c9d2ff"/>
<text x="270.0" y="234" text-anchor="middle" fill="#1b2160" font-size="13">c</text>
<rect x="295" y="219" width="40" height="22" fill="#fff" stroke="#c9d2ff"/>
<text x="315.0" y="234" text-anchor="middle" fill="#1b2160" font-size="13">y</text>
<rect x="205" y="241" width="40" height="22" fill="#ffece6" stroke="#c9d2ff"/>
<text x="225.0" y="256" text-anchor="middle" fill="#1b2160" font-size="13">4</text>
<rect x="245" y="241" width="50" height="22" fill="#ffece6" stroke="#c9d2ff"/>
<text x="270.0" y="256" text-anchor="middle" fill="#e8553a" font-size="13">NULL</text>
<rect x="295" y="241" width="40" height="22" fill="#ffece6" stroke="#c9d2ff"/>
<text x="315.0" y="256" text-anchor="middle" fill="#1b2160" font-size="13">z</text>
<text x="390" y="169" font-weight="bold" font-size="13">full outer ⟗</text>
<rect x="390" y="175" width="40" height="22" fill="#2a3bd1" stroke="#fff"/>
<text x="410.0" y="190" text-anchor="middle" fill="#fff" font-size="13" font-weight="bold">k</text>
<rect x="430" y="175" width="50" height="22" fill="#2a3bd1" stroke="#fff"/>
<text x="455.0" y="190" text-anchor="middle" fill="#fff" font-size="13" font-weight="bold">l</text>
<rect x="480" y="175" width="50" height="22" fill="#2a3bd1" stroke="#fff"/>
<text x="505.0" y="190" text-anchor="middle" fill="#fff" font-size="13" font-weight="bold">r</text>
<rect x="390" y="197" width="40" height="22" fill="#ffece6" stroke="#c9d2ff"/>
<text x="410.0" y="212" text-anchor="middle" fill="#1b2160" font-size="13">1</text>
<rect x="430" y="197" width="50" height="22" fill="#ffece6" stroke="#c9d2ff"/>
<text x="455.0" y="212" text-anchor="middle" fill="#1b2160" font-size="13">a</text>
<rect x="480" y="197" width="50" height="22" fill="#ffece6" stroke="#c9d2ff"/>
<text x="505.0" y="212" text-anchor="middle" fill="#e8553a" font-size="13">NULL</text>
<rect x="390" y="219" width="40" height="22" fill="#fff" stroke="#c9d2ff"/>
<text x="410.0" y="234" text-anchor="middle" fill="#1b2160" font-size="13">2</text>
<rect x="430" y="219" width="50" height="22" fill="#fff" stroke="#c9d2ff"/>
<text x="455.0" y="234" text-anchor="middle" fill="#1b2160" font-size="13">b</text>
<rect x="480" y="219" width="50" height="22" fill="#fff" stroke="#c9d2ff"/>
<text x="505.0" y="234" text-anchor="middle" fill="#1b2160" font-size="13">x</text>
<rect x="390" y="241" width="40" height="22" fill="#fff" stroke="#c9d2ff"/>
<text x="410.0" y="256" text-anchor="middle" fill="#1b2160" font-size="13">3</text>
<rect x="430" y="241" width="50" height="22" fill="#fff" stroke="#c9d2ff"/>
<text x="455.0" y="256" text-anchor="middle" fill="#1b2160" font-size="13">c</text>
<rect x="480" y="241" width="50" height="22" fill="#fff" stroke="#c9d2ff"/>
<text x="505.0" y="256" text-anchor="middle" fill="#1b2160" font-size="13">y</text>
<rect x="390" y="263" width="40" height="22" fill="#ffece6" stroke="#c9d2ff"/>
<text x="410.0" y="278" text-anchor="middle" fill="#1b2160" font-size="13">4</text>
<rect x="430" y="263" width="50" height="22" fill="#ffece6" stroke="#c9d2ff"/>
<text x="455.0" y="278" text-anchor="middle" fill="#e8553a" font-size="13">NULL</text>
<rect x="480" y="263" width="50" height="22" fill="#ffece6" stroke="#c9d2ff"/>
<text x="505.0" y="278" text-anchor="middle" fill="#1b2160" font-size="13">z</text>
<text x="440" y="70" font-size="13" fill="#55608f">only matching k</text><text x="440" y="88" font-size="13" fill="#55608f">survive</text>
</g></svg>
```

### Division: the "for all" operator

Division answers questions with **every** in them. If $R(A, B)$ and $S(B)$, then $R \div S$ is the set of $A$ values that are paired in $R$ with **every** $B$ value in $S$.

```figure Students who took every CS course, by division. Only rolls 1 and 2 are paired with both CS101 and CS201.
<svg viewBox="0 0 560 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Division: the roll and code pairs from Enrol divided by the set of CS course codes gives the rolls 1 and 2, the students paired with every CS course">
<rect width="560" height="280" fill="#f7f8fe"/>
<g font-family="sans-serif" fill="#1b2160">
<text x="30" y="34" font-weight="bold" font-size="13">π roll,code (Enrol)</text>
<rect x="30" y="40" width="50" height="24" fill="#2a3bd1" stroke="#fff"/>
<text x="55.0" y="57" text-anchor="middle" fill="#fff" font-size="13" font-weight="bold">roll</text>
<rect x="80" y="40" width="70" height="24" fill="#2a3bd1" stroke="#fff"/>
<text x="115.0" y="57" text-anchor="middle" fill="#fff" font-size="13" font-weight="bold">code</text>
<rect x="30" y="64" width="50" height="24" fill="#dcfce7" stroke="#c9d2ff"/>
<text x="55.0" y="81" text-anchor="middle" fill="#1b2160" font-size="13">1</text>
<rect x="80" y="64" width="70" height="24" fill="#dcfce7" stroke="#c9d2ff"/>
<text x="115.0" y="81" text-anchor="middle" fill="#1b2160" font-size="13">CS101</text>
<rect x="30" y="88" width="50" height="24" fill="#dcfce7" stroke="#c9d2ff"/>
<text x="55.0" y="105" text-anchor="middle" fill="#1b2160" font-size="13">1</text>
<rect x="80" y="88" width="70" height="24" fill="#dcfce7" stroke="#c9d2ff"/>
<text x="115.0" y="105" text-anchor="middle" fill="#1b2160" font-size="13">CS201</text>
<rect x="30" y="112" width="50" height="24" fill="#dcfce7" stroke="#c9d2ff"/>
<text x="55.0" y="129" text-anchor="middle" fill="#1b2160" font-size="13">1</text>
<rect x="80" y="112" width="70" height="24" fill="#dcfce7" stroke="#c9d2ff"/>
<text x="115.0" y="129" text-anchor="middle" fill="#1b2160" font-size="13">EE101</text>
<rect x="30" y="136" width="50" height="24" fill="#dcfce7" stroke="#c9d2ff"/>
<text x="55.0" y="153" text-anchor="middle" fill="#1b2160" font-size="13">2</text>
<rect x="80" y="136" width="70" height="24" fill="#dcfce7" stroke="#c9d2ff"/>
<text x="115.0" y="153" text-anchor="middle" fill="#1b2160" font-size="13">CS101</text>
<rect x="30" y="160" width="50" height="24" fill="#dcfce7" stroke="#c9d2ff"/>
<text x="55.0" y="177" text-anchor="middle" fill="#1b2160" font-size="13">2</text>
<rect x="80" y="160" width="70" height="24" fill="#dcfce7" stroke="#c9d2ff"/>
<text x="115.0" y="177" text-anchor="middle" fill="#1b2160" font-size="13">CS201</text>
<rect x="30" y="184" width="50" height="24" fill="#fff" stroke="#c9d2ff"/>
<text x="55.0" y="201" text-anchor="middle" fill="#1b2160" font-size="13">3</text>
<rect x="80" y="184" width="70" height="24" fill="#fff" stroke="#c9d2ff"/>
<text x="115.0" y="201" text-anchor="middle" fill="#1b2160" font-size="13">EE101</text>
<rect x="30" y="208" width="50" height="24" fill="#fff" stroke="#c9d2ff"/>
<text x="55.0" y="225" text-anchor="middle" fill="#1b2160" font-size="13">3</text>
<rect x="80" y="208" width="70" height="24" fill="#fff" stroke="#c9d2ff"/>
<text x="115.0" y="225" text-anchor="middle" fill="#1b2160" font-size="13">CS101</text>
<rect x="30" y="232" width="50" height="24" fill="#fff" stroke="#c9d2ff"/>
<text x="55.0" y="249" text-anchor="middle" fill="#1b2160" font-size="13">4</text>
<rect x="80" y="232" width="70" height="24" fill="#fff" stroke="#c9d2ff"/>
<text x="115.0" y="249" text-anchor="middle" fill="#1b2160" font-size="13">EE101</text>
<text x="185" y="140" font-size="30" font-weight="bold" fill="#e8553a">÷</text>
<text x="230" y="84" font-weight="bold" font-size="13">CS course codes</text>
<rect x="230" y="90" width="80" height="24" fill="#2a3bd1" stroke="#fff"/>
<text x="270.0" y="107" text-anchor="middle" fill="#fff" font-size="13" font-weight="bold">code</text>
<rect x="230" y="114" width="80" height="24" fill="#fff" stroke="#c9d2ff"/>
<text x="270.0" y="131" text-anchor="middle" fill="#1b2160" font-size="13">CS101</text>
<rect x="230" y="138" width="80" height="24" fill="#fff" stroke="#c9d2ff"/>
<text x="270.0" y="155" text-anchor="middle" fill="#1b2160" font-size="13">CS201</text>
<text x="345" y="140" font-size="30" font-weight="bold" fill="#e8553a">=</text>
<text x="390" y="84" font-weight="bold" font-size="13">result</text>
<rect x="390" y="90" width="60" height="24" fill="#2a3bd1" stroke="#fff"/>
<text x="420.0" y="107" text-anchor="middle" fill="#fff" font-size="13" font-weight="bold">roll</text>
<rect x="390" y="114" width="60" height="24" fill="#dcfce7" stroke="#c9d2ff"/>
<text x="420.0" y="131" text-anchor="middle" fill="#1b2160" font-size="13">1</text>
<rect x="390" y="138" width="60" height="24" fill="#dcfce7" stroke="#c9d2ff"/>
<text x="420.0" y="155" text-anchor="middle" fill="#1b2160" font-size="13">2</text>
<text x="230" y="176" font-size="13" fill="#55608f">divisor = π code (σ dept=CS (Course))</text>
<text x="230" y="200" font-size="13" fill="#55608f">roll 3 has CS101 but not CS201,</text>
<text x="230" y="218" font-size="13" fill="#55608f">roll 4 has neither: both drop out.</text>
<text x="230" y="244" font-size="13" fill="#55608f">A roll survives only if it is paired</text>
<text x="230" y="262" font-size="13" fill="#55608f">with every row of the divisor.</text>
</g></svg>
```

Division is not basic. Its standard expansion, worth understanding rather than memorising, is

$$R \div S = \pi_A(R) - \pi_A\big((\pi_A(R) \times S) - R\big).$$

Read it from the inside: $\pi_A(R) \times S$ is every (student, CS course) pair that *should* exist. Subtracting $R$ leaves the pairs that are **missing**. Projecting gives the students with at least one missing course. Removing them from all students leaves those with no missing course.

### Sizes of results: a favourite numerical

Let $R$ have $m$ tuples and $S$ have $n$.

| Expression | Fewest tuples | Most tuples |
|---|---|---|
| $R \times S$ | $mn$ | $mn$ |
| $R \bowtie S$ (natural) | 0 | $mn$ (no common column, or all values equal) |
| $R \cup S$ | $\max(m, n)$ | $m + n$ |
| $R \cap S$ | 0 | $\min(m, n)$ |
| $R - S$ | $\max(0, m - n)$ | $m$ |
| R ⟕ S (left outer) | $m$ | $mn$ |
| $\sigma_p(R)$ | 0 | $m$ |
| $\pi_A(R)$ | 1 if $m \ge 1$ | $m$ |

The key fact: if the join column is the **primary key of $S$** and a non-null foreign key in $R$, every row of $R$ matches **exactly one** row of $S$, so $|R \bowtie S| = m$. Enrol ⋈ Student has exactly 8 rows for this reason.

## Tuple relational calculus

Tuple relational calculus (TRC) describes the answer by a condition on a **tuple variable**:

$$\{\, t \mid P(t) \,\}$$

means "the set of all tuples $t$ for which $P(t)$ is true". The condition uses $t \in R$, comparisons such as $t.cgpa > 8$, the connectives $\wedge, \vee, \neg, \Rightarrow$, and the quantifiers $\exists$ and $\forall$.

- Students with CGPA above 8: $\{\, t \mid t \in Student \wedge t.cgpa > 8 \,\}$.
- Names only, of students enrolled in CS101:
$$\{\, t \mid \exists s \in Student\ \big(t.name = s.name \wedge \exists e \in Enrol\ (e.roll = s.roll \wedge e.code = \text{'CS101'})\big) \,\}$$
- Division, students who took every CS course:
$$\{\, s \mid s \in Student \wedge \forall c \in Course\ \big(c.dept = \text{'CS'} \Rightarrow \exists e \in Enrol\ (e.roll = s.roll \wedge e.code = c.code)\big) \,\}$$

The last one is exactly how a person would say it, which is the point of calculus.

**Safety.** $\{\, t \mid \neg(t \in Student) \,\}$ is a legal formula, but it describes every tuple in the universe that is *not* a student: an infinite answer. A TRC expression is **safe** if every value in its answer comes from the database (from relations or constants mentioned in the query). Only safe expressions are allowed, and safe TRC has exactly the power of relational algebra. **Domain relational calculus** (DRC) is the same idea with variables ranging over column values instead of whole tuples: $\{\, \langle n \rangle \mid \exists r, d, g\ (\langle r, n, d, g \rangle \in Student \wedge g > 8) \,\}$.

> Algebra is a recipe, calculus is a description, and safe versions of both can ask exactly the same questions.

A useful identity for converting: $\forall x\, P(x) \equiv \neg \exists x\, \neg P(x)$. That is why SQL, which has EXISTS but no FOR ALL, writes division with two NOT EXISTS.

## SQL: what a query really does

An SQL query is written in one order and **evaluated** in another. Knowing the evaluation order explains nearly every rule about where you may write what.

```figure The logical order in which SQL evaluates a query, with the row count after each step for the query on the right. WHERE filters rows before grouping; HAVING filters groups after it.
<svg viewBox="0 0 560 330" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Pipeline of SQL clauses from FROM through WHERE, GROUP BY, HAVING, SELECT and ORDER BY, with row counts 8, 7, 3 groups, 2 groups, 2 rows">
<rect width="560" height="330" fill="#f7f8fe"/>
<g font-family="sans-serif" font-size="14" fill="#1b2160">
<g stroke="#2a3bd1" stroke-width="2" fill="#dfe5ff">
<rect x="20" y="15" width="150" height="38" rx="6"/><rect x="20" y="67" width="150" height="38" rx="6"/><rect x="20" y="119" width="150" height="38" rx="6"/><rect x="20" y="171" width="150" height="38" rx="6"/><rect x="20" y="223" width="150" height="38" rx="6"/><rect x="20" y="275" width="150" height="38" rx="6"/>
</g>
<g font-weight="bold" text-anchor="middle"><text x="95" y="39">1. FROM / JOIN</text><text x="95" y="91">2. WHERE</text><text x="95" y="143">3. GROUP BY</text><text x="95" y="195">4. HAVING</text><text x="95" y="247">5. SELECT</text><text x="95" y="299">6. ORDER BY</text></g>
<g stroke="#64748b" stroke-width="2"><line x1="95" y1="53" x2="95" y2="66"/><line x1="95" y1="105" x2="95" y2="118"/><line x1="95" y1="157" x2="95" y2="170"/><line x1="95" y1="209" x2="95" y2="222"/><line x1="95" y1="261" x2="95" y2="274"/></g>
<g font-size="13" fill="#e8553a" font-weight="bold"><text x="180" y="39">8 rows</text><text x="180" y="91">7 rows</text><text x="180" y="143">3 groups</text><text x="180" y="195">2 groups</text><text x="180" y="247">2 rows</text><text x="180" y="299">sorted</text></g>
<rect x="268" y="15" width="275" height="160" rx="8" fill="#fff" stroke="#c9d2ff"/>
<g font-family="ui-monospace,monospace" font-size="13"><text x="280" y="40">SELECT code,</text><text x="280" y="58">  ROUND(AVG(marks),1) AS avg</text><text x="280" y="76">FROM Enrol</text><text x="280" y="94">WHERE marks IS NOT NULL</text><text x="280" y="112">GROUP BY code</text><text x="280" y="130">HAVING COUNT(*) &gt;= 2</text><text x="280" y="148">ORDER BY avg DESC;</text></g>
<g font-size="13" fill="#55608f"><text x="268" y="205">CS201 is left with one row after</text><text x="268" y="223">WHERE, so HAVING drops it.</text><text x="268" y="251">Result: CS101 75.7, EE101 73.7</text><text x="268" y="279">An alias made in SELECT is not</text><text x="268" y="297">visible in WHERE (step 2 runs first).</text></g>
</g></svg>
```

### Joins in SQL

```sql
-- inner join: students with their courses, marks at least 80
SELECT s.name, e.code
FROM Student s JOIN Enrol e ON s.roll = e.roll
WHERE e.marks >= 80;
-- Asha CS101, Asha CS201, Chitra EE101
```

`FROM Student s, Enrol e WHERE s.roll = e.roll` is the same inner join in the older comma style. `NATURAL JOIN` joins on every same-named column, which is dangerous: Student NATURAL JOIN Course silently joins on dept.

A **LEFT JOIN** keeps every student, with NULLs where there is no enrolment. Esha appears once, as (Esha, NULL). That makes it the tool for "count including zeros":

```sql
SELECT s.name, COUNT(e.code) AS courses
FROM Student s LEFT JOIN Enrol e ON s.roll = e.roll
GROUP BY s.roll;
-- Asha 3, Bilal 2, Chitra 2, Dev 1, Esha 0
```

Replace `COUNT(e.code)` with `COUNT(*)` and Esha gets **1**, because her padded row is still a row. That one-word difference is a classic exam trap.

### Grouping and aggregates

`GROUP BY` splits the rows into groups with equal values in the grouping columns; each group becomes one output row. In the SELECT list you may then use only grouping columns and aggregates (SUM, COUNT, AVG, MIN, MAX). **WHERE** filters rows before grouping and cannot use aggregates; **HAVING** filters groups after grouping and usually does.

```sql
SELECT dept, COUNT(*), COUNT(cgpa), AVG(cgpa)
FROM Student GROUP BY dept;
-- CS 2 2 8.25 | EE 2 1 8.2 | ME 1 1 6.9
```

Look at EE: two students, but `COUNT(cgpa)` is 1 and the average is 8.2, not 4.1. **Every aggregate except COUNT(\*) ignores NULLs.** Over the whole table, `AVG(cgpa)` is $31.6 / 4 = 7.9$, while `SUM(cgpa)/COUNT(*)` is $31.6 / 5 = 6.32$.

## NULL and three-valued logic

NULL means "unknown" (or "not applicable"). Any comparison with NULL, even `NULL = NULL`, gives the third truth value **UNKNOWN**. WHERE and HAVING keep a row only if the condition is **TRUE**; UNKNOWN is thrown away just like FALSE.

| AND | T | U | F |
|---|---|---|---|
| **T** | T | U | F |
| **U** | U | U | F |
| **F** | F | F | F |

| OR | T | U | F |
|---|---|---|---|
| **T** | T | T | T |
| **U** | T | U | U |
| **F** | T | U | F |

NOT U is U. A quick way to remember: treat T = 1, U = ½, F = 0; AND is the minimum, OR is the maximum, NOT is $1 - x$.

Consequences that exams test:

- `WHERE cgpa > 8 OR cgpa <= 8` returns 4 students, not 5. For Dev, both halves are UNKNOWN.
- `WHERE cgpa = NULL` returns nothing. Use `cgpa IS NULL` (Dev).
- In GROUP BY, all NULLs fall into **one** group. In DISTINCT and UNION, NULLs count as equal to each other, even though `=` says UNKNOWN.
- In a primary key, NULL is not allowed. A UNIQUE column may hold NULLs.

## Nested and correlated subqueries

A **subquery** is a SELECT inside another query. It can produce a single value (scalar subquery), a column used with IN, ANY, ALL, or a table tested with EXISTS.

- `x IN (subquery)`: true if $x$ equals some value.
- `x > ANY (subquery)`: true if $x$ beats at least one value (same as `> MIN` when there are no NULLs).
- `x > ALL (subquery)`: true if $x$ beats every value; **true for an empty subquery**.
- `EXISTS (subquery)`: true if the subquery returns at least one row. It never gives UNKNOWN.

A subquery is **correlated** when it refers to a column of the outer query, so it is (logically) re-run for each outer row:

```sql
-- students above their own department's average
SELECT name, cgpa FROM Student s
WHERE cgpa > (SELECT AVG(cgpa) FROM Student t WHERE t.dept = s.dept);
-- Asha 9.1
```

CS's average is 8.25 (only Asha beats it). EE's is 8.2 (Dev's NULL is ignored), and Chitra's 8.2 is not greater. ME's is 6.9, Esha's own. Only **Asha**.

### The NOT IN trap

Find students whose CGPA differs from every EE student's CGPA.

```sql
SELECT name FROM Student
WHERE cgpa NOT IN (SELECT cgpa FROM Student WHERE dept = 'EE');
-- no rows at all
```

The subquery returns {8.2, NULL}. For Asha, `9.1 NOT IN (8.2, NULL)` means `9.1 <> 8.2 AND 9.1 <> NULL`, which is TRUE AND UNKNOWN = UNKNOWN. Every row is UNKNOWN or FALSE, so **nothing** comes back. The NOT EXISTS version behaves differently:

```sql
SELECT s.name FROM Student s
WHERE NOT EXISTS (SELECT * FROM Student t
                  WHERE t.dept = 'EE' AND t.cgpa = s.cgpa);
-- Asha, Bilal, Dev, Esha
```

EXISTS only asks whether some row made the inner WHERE TRUE. So NOT IN and NOT EXISTS are equivalent **only when no NULLs are involved**. The same logic makes `cgpa > ALL (SELECT cgpa ... WHERE dept = 'EE')` return nobody (Asha beats 8.2 but not NULL), while `cgpa > (SELECT MAX(cgpa) ...)` returns Asha, because MAX ignores the NULL.

### Division in SQL

SQL has no division operator and no FOR ALL, so use $\forall \equiv \neg\exists\neg$: "there is no CS course that this student did **not** take."

```sql
SELECT s.name FROM Student s
WHERE NOT EXISTS (
  SELECT * FROM Course c
  WHERE c.dept = 'CS'
    AND NOT EXISTS (SELECT * FROM Enrol e
                    WHERE e.roll = s.roll AND e.code = c.code));
-- Asha, Bilal
```

Bilal counts, even though his CS201 marks are NULL: the enrolment row exists, and the query only checks roll and code.

### Run it yourself

Every result in this lesson was produced by SQLite. This script rebuilds the database and checks four of the trickiest results:

```python
import sqlite3
con = sqlite3.connect(":memory:")
con.executescript("""
CREATE TABLE Student(roll INTEGER PRIMARY KEY, name TEXT, dept TEXT, cgpa REAL);
CREATE TABLE Course(code TEXT PRIMARY KEY, title TEXT, dept TEXT, credits INTEGER);
CREATE TABLE Enrol(roll INTEGER, code TEXT, marks INTEGER, PRIMARY KEY(roll, code));
INSERT INTO Student VALUES (1,'Asha','CS',9.1),(2,'Bilal','CS',7.4),(3,'Chitra','EE',8.2),
                           (4,'Dev','EE',NULL),(5,'Esha','ME',6.9);
INSERT INTO Course VALUES ('CS101','Programming','CS',4),('CS201','Databases','CS',4),
                          ('EE101','Circuits','EE',3);
INSERT INTO Enrol VALUES (1,'CS101',92),(1,'CS201',85),(1,'EE101',78),(2,'CS101',64),
                         (2,'CS201',NULL),(3,'EE101',88),(3,'CS101',71),(4,'EE101',55);
""")
q = lambda s: con.execute(s).fetchall()
print(q("SELECT AVG(cgpa), SUM(cgpa)/COUNT(*) FROM Student"))  # [(7.9, 6.32)]
print(q("SELECT name FROM Student WHERE cgpa NOT IN (SELECT cgpa FROM Student WHERE dept='EE')"))  # []
print(q("""SELECT s.name, COUNT(*) FROM Student s LEFT JOIN Enrol e ON s.roll=e.roll
           WHERE s.name='Esha' GROUP BY s.roll"""))  # [('Esha', 1)]
print(q("""SELECT s.name FROM Student s WHERE NOT EXISTS (SELECT * FROM Course c
           WHERE c.dept='CS' AND NOT EXISTS (SELECT * FROM Enrol e
           WHERE e.roll=s.roll AND e.code=c.code))"""))  # [('Asha',), ('Bilal',)]
```

(SQLite has no ANY or ALL keywords; the ALL and MAX results above follow the SQL standard's rules for comparisons with NULL.)

## Worked examples

### Example 1 (easy): read an algebra expression

What does $\pi_{name}(\sigma_{dept = 'CS' \wedge cgpa > 8}(Student))$ return? Selection keeps Asha only (Bilal's 7.4 fails). Projection keeps her name. **{Asha}.**

### Example 2 (medium): count tuples

$R(A, B)$ has 1000 tuples and $S(B, C)$ has 200, where $B$ is the primary key of $S$ and a foreign key in $R$ that is never NULL. How many tuples in $R \bowtie S$? Every $R$ tuple finds exactly one partner. **1000.** If instead $B$ could be NULL in 50 tuples of $R$, the natural join drops those 50 (**950**) but the left outer join R ⟕ S keeps all **1000**.

### Example 3 (medium): which query is wrong?

"For each department with more than one student, show the number of students."

- `SELECT dept, COUNT(*) FROM Student WHERE COUNT(*) > 1 GROUP BY dept` is **illegal**: WHERE runs before grouping, so no aggregate exists yet.
- `SELECT dept, COUNT(*) FROM Student GROUP BY dept HAVING COUNT(*) > 1` is right: **CS 2, EE 2**.
- `SELECT name, dept, COUNT(*) ... GROUP BY dept` is illegal in standard SQL: name is neither grouped nor aggregated. (SQLite and older MySQL accept it and pick an arbitrary name, which is worse.)

### Example 4 (hard, GATE style): what does this return?

```sql
SELECT DISTINCT e.roll FROM Enrol e
WHERE NOT EXISTS (
  SELECT c.code FROM Course c WHERE c.dept = 'CS'
  EXCEPT
  SELECT e2.code FROM Enrol e2 WHERE e2.roll = e.roll);
```

For each roll, the inner query is "CS courses minus courses this roll took". NOT EXISTS keeps the roll when that difference is empty, so this is division again, written as set difference. Roll 3's difference is {CS201}, roll 4's is {CS101, CS201}. **Rolls 1 and 2.**

### Example 5 (hard): algebra for "second highest"

Find the second-highest CGPA using only basic operators. Rename to compare the table with itself: $S_1 = \rho_{S1}(Student)$, $S_2 = \rho_{S2}(Student)$. The CGPAs that are less than some other CGPA are $A = \pi_{S1.cgpa}(\sigma_{S1.cgpa < S2.cgpa}(S_1 \times S_2))$, which is everything except the maximum: {7.4, 8.2, 6.9} (NULL never satisfies $<$). The maximum of $A$ is found the same way: $A - \pi_{A1.cgpa}(\sigma_{A1.cgpa < A2.cgpa}(\rho_{A1}(A) \times \rho_{A2}(A)))$. **8.2.** The trick "max = all values minus the values that are smaller than something" is the algebra's only way to do MAX.

## Shortcuts and traps

- **Projection removes duplicates in algebra; SELECT does not** unless you write DISTINCT. $\pi_{dept}(Student)$ has 3 rows; `SELECT dept FROM Student` has 5.
- **Six basic operators**: $\sigma, \pi, \rho, \cup, -, \times$. Join, intersection and division are derived.
- **"Every" or "all" means division**, or double NOT EXISTS in SQL, or $\forall$ in calculus.
- **Join size with a key**: joining on the key of $S$ (foreign key in $R$, non-null) gives exactly $|R|$ rows.
- **Aggregates ignore NULL** except COUNT(\*). AVG over a column with NULLs is not SUM/COUNT(\*).
- **NOT IN with a NULL in the list returns nothing.** NOT EXISTS is safe.
- **`> ALL` of an empty set is true; `> ANY` of an empty set is false.**
- **WHERE before GROUP BY before HAVING before SELECT.** Aggregates go in HAVING, aliases cannot be used in WHERE.
- **Correlated subqueries** mention an outer column; spot them by looking for the outer table's alias inside.
- **UNION, INTERSECT, EXCEPT remove duplicates**; add ALL (UNION ALL) to keep them.

## Test yourself

<details><summary>1. R has 4 tuples and S has 6 tuples, with the same schema. What are the smallest and largest possible sizes of R union S, and of R minus S?</summary>

Union: at least $\max(4, 6) = 6$ (R inside S), at most $4 + 6 = 10$ (no overlap). Difference: at least $\max(0, 4 - 6) = 0$, at most 4. **Union 6 to 10, difference 0 to 4.**
</details>

<details><summary>2. On the lesson's data, what does SELECT COUNT(*), COUNT(marks), AVG(marks) FROM Enrol WHERE code = 'CS201' return?</summary>

Two rows match (Asha 85, Bilal NULL). **2, 1, 85.0**: COUNT(marks) and AVG skip the NULL.
</details>

<details><summary>3. Write the relational algebra for the names of students who took no course at all.</summary>

$\pi_{name}\big(Student \bowtie (\pi_{roll}(Student) - \pi_{roll}(Enrol))\big)$. The difference gives {5}, the join brings back the name: **Esha**.
</details>

<details><summary>4. Why does a query with WHERE x NOT IN (subquery) return no rows when the subquery result contains a NULL?</summary>

`x NOT IN (a, b, NULL)` is `x <> a AND x <> b AND x <> NULL`. The last part is UNKNOWN, so the whole condition is at best UNKNOWN, never TRUE, and WHERE keeps only TRUE rows.
</details>

<details><summary>5. Is the TRC expression for all tuples t such that t is not in Student safe? What does safe mean?</summary>

**Not safe.** Its answer contains every possible tuple that is not a student, an infinite set of values that never appear in the database. An expression is safe when every value in its answer comes from the relations or constants in the query.
</details>

<details><summary>6. Rewrite WHERE cgpa > ALL (SELECT cgpa FROM Student WHERE dept = 'EE') with MAX. Do the two always agree?</summary>

`WHERE cgpa > (SELECT MAX(cgpa) FROM Student WHERE dept = 'EE')`. They agree only if the subquery has **no NULLs and is not empty**. With a NULL, ALL gives UNKNOWN for everyone while MAX ignores it (here: ALL returns nobody, MAX returns Asha). With no EE students, ALL is true for everyone but MAX is NULL, so the comparison is UNKNOWN and nobody is returned.
</details>

<details><summary>7. What is the result of SELECT dept FROM Student GROUP BY dept HAVING AVG(cgpa) > 8 on the lesson's data?</summary>

CS: 8.25, EE: 8.2 (Dev's NULL ignored), ME: 6.9. **CS and EE.**
</details>
