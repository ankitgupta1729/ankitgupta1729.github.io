---
slug: er-model
title: The ER model and turning it into tables
subject: Databases
unit: Databases
exams: gate, iiith
level: Beginner to exam level
summary: Draw an entity-relationship diagram for a real situation, read cardinality and participation off it correctly, handle weak entities, multivalued attributes and specialisation, and convert any diagram into the fewest tables, including the 1:1 cases exams love to twist.
refs:
  - CMU 15-445/645: Database Systems (free lectures) | https://15445.courses.cs.cmu.edu/
  - NPTEL: Database Management System (IIT Kharagpur) | https://nptel.ac.in/courses/106105175
  - Wikipedia: Entity-relationship model | https://en.wikipedia.org/wiki/Entity%E2%80%93relationship_model
  - Wikipedia: Weak entity | https://en.wikipedia.org/wiki/Weak_entity
---

## Before the tables: a college office on paper

Imagine you are asked to computerise a college office. Before anyone writes SQL, someone has to sit with the clerk and find out what the office actually keeps track of. "We have students. Each has a roll number, a name and one or more phone numbers. Students enrol in courses, and when they finish we record a grade. Each course belongs to one department. Every department has a head, who is a teacher."

Notice what kind of words come out. Some are **things** (student, course, department, teacher). Some are **facts about things** (name, roll number). Some are **connections between things** (enrols, belongs to, heads). The entity-relationship (ER) model, proposed by Peter Chen in 1976, is nothing more than a disciplined way of writing these three kinds of words down as a picture, so that the picture can later be turned mechanically into tables.

The order matters: you design in the ER model because it talks the clerk's language, and you implement in the relational model because that is what the database runs. This lesson covers both halves, and the bridge between them.

## Entities, attributes and keys

An **entity** is one thing you want to store, such as the student with roll number 21CS014. An **entity set** (often loosely called an entity type) is the collection of all such things: all students. In a diagram an entity set is a **rectangle**.

An **attribute** is a property of every entity in the set, drawn as an **oval** attached to the rectangle. Attributes come in several kinds, and each kind changes how the table is built:

| Kind | Example | Drawn as | In the table |
|---|---|---|---|
| Simple | name | oval | one column |
| Composite | address = (street, city, pin) | oval with child ovals | one column per part; the whole has no column |
| Multivalued | phone (a student may have several) | double oval | a **separate table** (owner key, value) |
| Derived | age, from date of birth | dashed oval | usually not stored |
| Key | roll_no | underlined name | primary key |

A **key** of an entity set is a set of attributes whose values are different for every entity. The one we choose is the **primary key**, underlined in the diagram.

A **relationship** connects entities, for example "student 21CS014 enrols in course CS301". The **relationship set** Enrols, drawn as a **diamond**, is the set of all such pairs. A relationship can have its own attributes: the grade belongs neither to the student alone nor to the course alone, but to the pair, so it hangs off the diamond.

```figure Chen notation for the college office. Rectangles are entity sets, the diamond is a relationship set, ovals are attributes. Grade belongs to the pair (student, course), so it hangs off the diamond.
<svg viewBox="0 0 560 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="ER diagram: Student and Course connected by the Enrols relationship, many to many, with attributes roll number, name, phone as multivalued, age as derived, code, title and grade">
<rect width="560" height="300" fill="#f7f8fe"/>
<g font-family="sans-serif" font-size="14" fill="#1b2160" text-anchor="middle">
<g stroke="#1b2160" stroke-width="1.5">
<line x1="65" y1="68" x2="80" y2="130"/><line x1="160" y1="68" x2="110" y2="130"/>
<line x1="65" y1="222" x2="80" y2="174"/><line x1="160" y1="222" x2="110" y2="174"/>
<line x1="420" y1="68" x2="455" y2="130"/><line x1="510" y1="68" x2="490" y2="130"/>
<line x1="280" y1="186" x2="280" y2="217"/>
<line x1="150" y1="152" x2="220" y2="152"/><line x1="340" y1="152" x2="410" y2="152"/>
</g>
<rect x="30" y="130" width="120" height="44" fill="#dfe5ff" stroke="#2a3bd1" stroke-width="2"/><text x="90" y="157" font-weight="bold">STUDENT</text>
<rect x="410" y="130" width="120" height="44" fill="#dfe5ff" stroke="#2a3bd1" stroke-width="2"/><text x="470" y="157" font-weight="bold">COURSE</text>
<polygon points="220,152 280,118 340,152 280,186" fill="#ffd7cc" stroke="#e8553a" stroke-width="2"/><text x="280" y="157" font-weight="bold">ENROLS</text>
<text x="185" y="144" fill="#e8553a" font-weight="bold">M</text><text x="375" y="144" fill="#e8553a" font-weight="bold">N</text>
<g fill="#fff" stroke="#15803d" stroke-width="1.5">
<ellipse cx="65" cy="50" rx="46" ry="18"/><ellipse cx="160" cy="50" rx="40" ry="18"/>
<ellipse cx="420" cy="50" rx="40" ry="18"/><ellipse cx="510" cy="50" rx="40" ry="18"/>
<ellipse cx="280" cy="235" rx="40" ry="18"/>
<ellipse cx="65" cy="240" rx="44" ry="18"/><ellipse cx="65" cy="240" rx="38" ry="13"/>
<ellipse cx="160" cy="240" rx="38" ry="18" stroke-dasharray="5 4"/>
</g>
<text x="65" y="55" text-decoration="underline">roll_no</text><text x="160" y="55">name</text>
<text x="420" y="55" text-decoration="underline">code</text><text x="510" y="55">title</text>
<text x="280" y="240">grade</text><text x="65" y="245">phone</text><text x="160" y="245">age</text>
<g text-anchor="start" font-size="13" fill="#55608f">
<text x="370" y="222">underlined: key</text><text x="370" y="242">double oval: multivalued</text><text x="370" y="262">dashed oval: derived</text><text x="370" y="282">M, N: many on each side</text>
</g>
</g></svg>
```

## Cardinality and participation: two separate questions

Every binary relationship answers two questions, and students mix them up all the time.

**Cardinality ratio (the maximum)**: how many entities on the other side can one entity be connected to?

- **One-to-one (1:1)**: a department has at most one head, and a teacher heads at most one department.
- **One-to-many (1:N)**: a department offers many courses, but each course belongs to at most one department.
- **Many-to-many (M:N)**: a student takes many courses and a course has many students.

**Participation (the minimum)**: must every entity take part at all?

- **Total participation** (minimum 1): every course must belong to some department. Drawn as a **double line** between the rectangle and the diamond. It becomes a NOT NULL foreign key.
- **Partial participation** (minimum 0): a teacher need not head anything. A single line.

So "1:N with total participation of Course" says: each department has any number of courses (0 or more), and each course has exactly one department.

### How to read the 1 and the N

In Chen notation, the label next to an entity says how many of **that** entity one entity from the other side can meet. DEPARTMENT 1 , OFFERS , N COURSE means one department offers N courses, and one course is offered by 1 department. Read it as a sentence across the diamond.

Some books use **(min, max)** pairs instead, written next to each entity, and these are read the other way: (1,1) next to COURSE means each course takes part in at least 1 and at most 1 OFFERS relationship. The same fact, Course has exactly one department, appears as "N next to Course" in Chen notation and "(1,1) next to Course" in min-max notation. When a question mixes notations, translate to plain sentences first.

### Degree of a relationship

The **degree** is the number of entity sets it connects. Binary (two) is the common case. A **unary** or **recursive** relationship connects a set to itself, like "teacher supervises teacher", where each end gets a **role name** (supervisor, supervisee). A **ternary** relationship connects three: "supplier supplies part to project". A ternary relationship is not the same as three binary ones: knowing who supplies which parts, which projects use which parts and which suppliers serve which projects does not tell you which supplier sent which part to which project.

## Weak entities

Some things cannot be identified on their own. A college insurance scheme stores each teacher's dependents by name: "Riya, daughter of teacher T07". Two different teachers may both have a dependent called Riya, so the name is not a key. A dependent is only unique **within its teacher**.

Such a set is a **weak entity set**. It has:

- an **owner** (identifying) entity set, here TEACHER;
- an **identifying relationship**, drawn as a **double diamond**;
- a **partial key** (discriminator), here dep_name, underlined with a **dashed** line;
- a double rectangle, and **always total participation** in the identifying relationship, because a dependent without a teacher cannot even be named.

The key of a weak entity is (owner's key, partial key). The cardinality from owner to weak entity is 1:N (one teacher, many dependents) or occasionally 1:1.

```figure A weak entity and its table. DEPENDENT has no key of its own, so its table borrows the owner's key: the primary key is (tid, dep_name), and tid is also a foreign key. The identifying relationship gets no table.
<svg viewBox="0 0 560 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Teacher entity connected by a double diamond Has to a double rectangle Dependent with a dashed partial key, and below the two resulting tables">
<rect width="560" height="300" fill="#f7f8fe"/>
<g font-family="sans-serif" font-size="14" fill="#1b2160" text-anchor="middle">
<g stroke="#1b2160" stroke-width="1.5">
<line x1="150" y1="62" x2="220" y2="62"/>
<line x1="340" y1="58" x2="400" y2="58"/><line x1="340" y1="66" x2="400" y2="66"/>
<line x1="470" y1="84" x2="470" y2="112"/>
</g>
<rect x="30" y="40" width="120" height="44" fill="#dfe5ff" stroke="#2a3bd1" stroke-width="2"/><text x="90" y="67" font-weight="bold">TEACHER</text>
<rect x="400" y="36" width="140" height="52" fill="#dfe5ff" stroke="#2a3bd1" stroke-width="2"/><rect x="405" y="41" width="130" height="42" fill="none" stroke="#2a3bd1" stroke-width="1.5"/><text x="470" y="67" font-weight="bold">DEPENDENT</text>
<polygon points="220,62 280,30 340,62 280,94" fill="#ffd7cc" stroke="#e8553a" stroke-width="2"/><polygon points="232,62 280,37 328,62 280,87" fill="none" stroke="#e8553a" stroke-width="1.5"/><text x="280" y="67" font-weight="bold">HAS</text>
<text x="185" y="54" fill="#e8553a" font-weight="bold">1</text><text x="370" y="50" fill="#e8553a" font-weight="bold">N</text>
<ellipse cx="470" cy="130" rx="52" ry="18" fill="#fff" stroke="#15803d" stroke-width="1.5"/><text x="470" y="135">dep_name</text><line x1="436" y1="139" x2="504" y2="139" stroke="#1b2160" stroke-dasharray="4 3"/>
<text x="370" y="120" font-size="13" fill="#55608f">double line:</text><text x="370" y="137" font-size="13" fill="#55608f">total</text>
<text x="30" y="190" text-anchor="start" font-weight="bold">Teacher</text>
<rect x="30" y="198" width="70" height="30" fill="#fff" stroke="#2a3bd1"/><rect x="100" y="198" width="80" height="30" fill="#fff" stroke="#2a3bd1"/>
<text x="65" y="218" text-decoration="underline">tid</text><text x="140" y="218">name</text>
<text x="280" y="190" text-anchor="start" font-weight="bold">Dependent</text>
<rect x="280" y="198" width="70" height="30" fill="#ffd7cc" stroke="#e8553a"/><rect x="350" y="198" width="100" height="30" fill="#ffd7cc" stroke="#e8553a"/><rect x="450" y="198" width="80" height="30" fill="#fff" stroke="#2a3bd1"/>
<text x="315" y="218" text-decoration="underline">tid</text><text x="400" y="218" text-decoration="underline">dep_name</text><text x="490" y="218">relation</text>
<path d="M315 232 C315 270, 65 270, 65 232" fill="none" stroke="#e8553a" stroke-width="2"/><polygon points="59,240 71,240 65,230" fill="#e8553a"/>
<text x="190" y="285" fill="#e8553a" font-size="13">foreign key, ON DELETE CASCADE</text>
</g></svg>
```

## From diagram to tables: the rules

Here is the whole procedure. Apply it in this order.

1. **Strong entity set**: one table, its simple attributes as columns (composite attributes flattened into their parts), its key as the primary key. Derived attributes are left out.
2. **Weak entity set**: one table with its own attributes plus the owner's primary key; primary key = (owner key, partial key); the owner key is also a foreign key. The identifying relationship gets **no table** of its own.
3. **Multivalued attribute**: a separate table (owner key, value), with both together as the primary key. A student with three phones has three rows there.
4. **M:N relationship**: its own table, holding the primary keys of both sides (each a foreign key) plus the relationship's own attributes. The primary key is the pair of keys.
5. **1:N relationship**: no table needed. Put the key of the "one" side into the table of the "many" side as a foreign key, along with any attributes of the relationship. If the many side's participation is total, the foreign key is NOT NULL.
6. **1:1 relationship**: no table needed. Put either side's key into the other side's table as a foreign key, declared UNIQUE. If one side has total participation, put the foreign key **on that side**, so it is never NULL. (Whether the two entity tables can go further and become a single table is the subject of the next section.)
7. **n-ary relationship** (degree 3 or more): its own table with the keys of all participants. The primary key is the keys of the "many" sides.
8. **Recursive relationship**: treat it like a binary one between two copies of the same set. A 1:N "supervises" becomes a column supervisor_tid in the Teacher table that refers back to Teacher's own key.

Why does rule 5 put the key on the many side? Because a course has only one department, so one column can hold it. If you tried to put the course key in the Department table, a department with ten courses would need ten values in one cell, which breaks first normal form.

### Specialisation and generalisation (ISA)

When Teacher and Clerk are both kinds of Employee, the diagram shows an ISA triangle. There are three standard ways to make tables:

- **One table per entity set**: Employee(eid, name), Teacher(eid, subject), Clerk(eid, desk). Subclass tables share the superclass key. Always works.
- **Tables for the subclasses only**: Teacher(eid, name, subject), Clerk(eid, name, desk). Works only when the specialisation is **total** (every employee is a teacher or a clerk); if it is also **overlapping**, a person who is both is stored twice.
- **One single table** with all attributes and a type column: Employee(eid, name, type, subject, desk). Simple, but lots of NULLs.

**Aggregation** treats a relationship as if it were an entity, so that another relationship can point at it (for example, a "monitors" relationship between a Manager and the pair (Teacher, Project) in Works_on). In tables, the aggregated relationship's key is just its own table's primary key, which the new relationship refers to.

## The minimum number of tables

Exams strip the problem to its bones: two entity sets E1 (key $a$) and E2 (key $b$), with only simple single-valued attributes, joined by one relationship R. How few tables can hold all of it, without losing information and without storing one fact twice?

```figure The minimum number of tables for two entity sets joined by one binary relationship R, assuming simple single-valued attributes. Only the 1:1 rows depend on participation.
<svg viewBox="0 0 560 290" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Table of cases: many to many needs 3 tables, one to many needs 2, one to one with partial participation on both sides needs 2, one to one with total participation on one side needs 1 with nulls, one to one with total on both sides needs 1">
<rect width="560" height="290" fill="#f7f8fe"/>
<g font-family="sans-serif" font-size="14" fill="#1b2160">
<rect x="15" y="15" width="530" height="34" fill="#2a3bd1"/>
<g fill="#fff" font-weight="bold"><text x="25" y="37">R is</text><text x="140" y="37">participation</text><text x="300" y="37">min</text><text x="355" y="37">tables</text></g>
<g fill="#fff" stroke="#c9d2ff"><rect x="15" y="49" width="530" height="44"/><rect x="15" y="93" width="530" height="44"/><rect x="15" y="137" width="530" height="44"/><rect x="15" y="181" width="530" height="44"/><rect x="15" y="225" width="530" height="50"/></g>
<text x="25" y="76" font-weight="bold">M : N</text><text x="140" y="76">any</text><text x="305" y="77" font-size="18" font-weight="bold" fill="#e8553a">3</text><text x="355" y="76" font-size="13">E1(a), E2(b), R(a, b)</text>
<text x="25" y="120" font-weight="bold">1 : N</text><text x="140" y="120">any</text><text x="305" y="121" font-size="18" font-weight="bold" fill="#e8553a">2</text><text x="355" y="120" font-size="13">E1(a), E2(b, a) on many side</text>
<text x="25" y="164" font-weight="bold">1 : 1</text><text x="140" y="164">both partial</text><text x="305" y="165" font-size="18" font-weight="bold" fill="#e8553a">2</text><text x="355" y="164" font-size="13">E1(a), E2(b, a unique)</text>
<text x="25" y="208" font-weight="bold">1 : 1</text><text x="140" y="208">one side total</text><text x="305" y="209" font-size="18" font-weight="bold" fill="#e8553a">1</text><text x="355" y="208" font-size="13">key a of partial side; NULLs</text>
<text x="25" y="255" font-weight="bold">1 : 1</text><text x="140" y="255">both total</text><text x="305" y="256" font-size="18" font-weight="bold" fill="#e8553a">1</text><text x="355" y="255" font-size="13">(a, b, ...), a and b both keys</text>
</g></svg>
```

The first two rows are settled. The 1:1 rows need care, so here is the reasoning case by case. Say R pairs heads with departments: each teacher heads at most one department and each department has at most one head.

**Both sides total.** Every teacher heads exactly one department and every department has exactly one head. The pairs match up perfectly, so one table (tid, name, dno, dname) holds everything with no NULLs, and both tid and dno are candidate keys. **1 table.**

**Only one side total**, say Department (every department has a head, but most teachers head nothing). Build one table with one row per *teacher*: (tid, name, dno, dname), with tid as the primary key. Every department appears, in the row of its head; teachers who head nothing have NULL in dno and dname. Nothing is lost and nothing is repeated, so **1 table**, the answer most GATE solution sets give. The cost is NULLs, and dno is now only a "unique but nullable" column, not a true candidate key. Notice the key **must** come from the partial side: a table keyed by dno would have nowhere to put the teachers who head nothing. If a question insists that no attribute may be NULL, the answer becomes 2: Teacher(tid, name) and Department(dno, dname, head_tid NOT NULL UNIQUE).

**Both sides partial.** Some teachers head nothing and some departments have no head. A table keyed by tid has no room for a headless department, and a table keyed by dno has no room for a teacher who heads nothing. No single column can be a non-null primary key for every row, so **2 tables**: put the relationship into either side as a UNIQUE nullable foreign key.

> For 1:1, the number of tables is 1 when at least one side is total (if NULLs are allowed), and 2 when both sides are partial.

Why can't 1:N ever squeeze to one table? Put departments and their courses in one table and every department's name is repeated once per course: redundancy, and the update anomalies of [normal forms](/lessons/normal-forms). And a department with no courses would need a row with NULL course key. So 1:N stays at 2, whatever the participation.

## Worked examples

### Example 1 (easy): a plain M:N

Student(roll_no, name), Course(code, title), Enrols M:N with attribute grade, both partial. Tables:

- Student(<u>roll_no</u>, name)
- Course(<u>code</u>, title)
- Enrols(<u>roll_no, code</u>, grade), roll_no references Student, code references Course

**3 tables.** Enrols can't be folded into Student, because a student with five courses would need five codes in one row.

### Example 2 (GATE style): two relationships between the same pair

E1 and E2 have simple single-valued attributes. R1 is one-to-many and R2 is many-to-many between them; neither has attributes. Minimum tables?

1. E1 and E2 each need a table: 2.
2. R1 (1:N) merges into the many side's table as a foreign key: no new table.
3. R2 (M:N) needs its own table of key pairs: 1 more.

**3 tables.** A common wrong answer is 4 (giving R1 a table) or 2 (trying to merge R2).

### Example 3 (GATE style): when can R be merged into A's table?

A and B are joined by R, which has no attributes. R's table can be merged with A's when R is **many-to-one from A to B** (each A meets at most one B, so B's key fits in one column of A) and A's participation is **total** (so that column is never NULL). That pairing, many-to-one with A total, is the answer the official key chose. With partial participation the merge is still possible but leaves NULLs, which the question treats as worse design. If R is one-to-many from A to B, merging into A is impossible: an A with several B's would need several values in one cell.

### Example 4 (medium): count the tables in a bigger design

A company stores:

- Employee(eid, name, phone), where phone is **multivalued**;
- Department(dno, dname); each employee works in exactly one department (1:N, Employee total);
- Dependent, a weak entity owned by Employee, partial key dep_name, attribute age;
- Project(pid, pname); Works_on is M:N between Employee and Project with attribute hours.

Count:

| Table | Columns | Why |
|---|---|---|
| Employee | <u>eid</u>, name, dno (NOT NULL) | strong entity; Works_in (1:N) folded in |
| Emp_phone | <u>eid, phone</u> | multivalued attribute |
| Department | <u>dno</u>, dname | strong entity |
| Dependent | <u>eid, dep_name</u>, age | weak entity, borrows owner key |
| Project | <u>pid</u>, pname | strong entity |
| Works_on | <u>eid, pid</u>, hours | M:N relationship |

**6 tables.** Works_in and the identifying relationship Has add none.

### Example 5 (hard): ternary and recursive together

Supplier(sid), Part(pno) and Project(jno) are joined by a ternary Supplies with attribute qty, many on all three sides. Also, a part may be made of other parts (Contains, recursive M:N with attribute count). Minimum tables?

1. Three strong entity sets: 3 tables.
2. Supplies is M:N:P, so it needs its own table Supplies(<u>sid, pno, jno</u>, qty): 1.
3. Contains is a recursive M:N, so it needs Contains(<u>whole_pno, part_pno</u>, count), both columns referring to Part: 1.

**5 tables.** If Contains were 1:N (each part is inside at most one bigger part), it would shrink to one extra column in Part, and the answer would be 4.

## Shortcuts and traps

- **Count quickly**: one table per strong entity, one per weak entity, one per multivalued attribute, one per M:N (or n-ary) relationship. 1:N and 1:1 relationships add nothing.
- **Participation never changes the count for M:N or 1:N.** It changes NULL versus NOT NULL, and, only for 1:1, whether the two entity tables can merge.
- **The foreign key goes to the many side** in 1:N, and to the total side in 1:1.
- **Weak entity keys**: (owner key, partial key). The identifying relationship needs no table, and the weak entity's participation in it is always total.
- **Multivalued attributes always cost a table**, even in a "minimum tables" question; composite attributes cost none.
- **Notation flip**: the N in Chen notation and the (min, max) pair sit at opposite ends for the same fact. Translate to a sentence before answering.
- **Ternary is not three binaries**: you lose which triples actually occurred.
- **A relationship's attributes travel with it**: in 1:N they go into the many side's table; in M:N they live in the relationship table.

## Test yourself

<details><summary>1. Entity sets A and B are joined by a 1:N relationship (one A to many B) with total participation of B. How many tables are needed, and where does the relationship go?</summary>

**2 tables.** A(a, ...) and B(b, ..., a), with a in B as a NOT NULL foreign key. Total participation of B makes the column NOT NULL; it does not change the count.
</details>

<details><summary>2. Two entity sets with a 1:1 relationship, partial participation on both sides. What is the minimum number of tables, and why can't it be one?</summary>

**2.** A single table needs a primary key that is non-null in every row. If it is keyed by A's key, there is no row for a B that has no partner; keyed by B's key, no row for an unpaired A.
</details>

<details><summary>3. Same as question 2, but now every B must be paired with an A (A's side stays partial). What changes?</summary>

One table becomes possible: one row per A, keyed by A's key, with B's columns NULL for unpaired A's. Every B appears exactly once, in its partner's row. So the minimum is **1** if NULLs are allowed, **2** if they are not.
</details>

<details><summary>4. A Student entity has roll number, a composite attribute address (street, city), a multivalued attribute email and a derived attribute age. How many tables does Student alone produce, and what columns?</summary>

**2.** Student(roll_no, street, city) and Student_email(roll_no, email) with primary key (roll_no, email). Age is derived and not stored; the composite address becomes its parts.
</details>

<details><summary>5. A weak entity Room (partial key room_no) is owned by Building (key bid). What is the primary key of Room's table, and does the relationship Located_in get a table?</summary>

Primary key **(bid, room_no)**, with bid also a foreign key to Building. The identifying relationship gets **no table**: it is already captured by the bid column.
</details>

<details><summary>6. Entity sets E1, E2 and E3 have simple attributes. R12 is M:N between E1 and E2, R23 is 1:N from E2 to E3, and R13 is 1:1 between E1 and E3 with partial participation on both sides. Minimum number of tables?</summary>

Three entity tables, plus one for R12 (M:N). R23 goes into E3 as a foreign key, R13 goes into either E1 or E3 as a unique nullable foreign key. Merging E1 and E3 is not possible because both sides of R13 are partial. **4 tables.**
</details>

<details><summary>7. Why is the foreign key for a 1:N relationship put on the many side and not the one side?</summary>

Each entity on the many side has **at most one** partner, so a single column holds it. On the one side, an entity may have many partners, which would need several values in one cell (not allowed in first normal form) or repeated rows (redundancy).
</details>
