---
slug: normal-forms
title: Functional dependencies and normal forms
subject: Databases
unit: Databases
exams: gate, iiith
level: Beginner to exam level
summary: Spot redundancy in a table, describe it with functional dependencies, compute closures, candidate keys and minimal covers, decide the highest normal form from 1NF to BCNF, and split a table without losing data or dependencies.
refs:
  - CMU 15-445/645: Database Systems (free lectures) | https://15445.courses.cs.cmu.edu/
  - NPTEL: Database Management System (IIT Kharagpur) | https://nptel.ac.in/courses/106105175
  - Wikipedia: Database normalization | https://en.wikipedia.org/wiki/Database_normalization
  - Wikipedia: Boyce–Codd normal form | https://en.wikipedia.org/wiki/Boyce%E2%80%93Codd_normal_form
  - Wikipedia: Armstrong's axioms | https://en.wikipedia.org/wiki/Armstrong%27s_axioms
---

## A table that keeps lying to you

A department stores marks in one wide table:

| roll | code | name | dept | hod | marks |
|---|---|---|---|---|---|
| 1 | CS101 | Asha | CS | Rao | 92 |
| 1 | CS201 | Asha | CS | Rao | 85 |
| 2 | CS101 | Bilal | CS | Rao | 64 |
| 3 | EE101 | Chitra | EE | Iyer | 88 |

It looks harmless, but try to use it.

- **Update anomaly.** The CS department gets a new head. You must change "Rao" in three rows; miss one and the table now says CS has two heads.
- **Insertion anomaly.** A new student joins but has not enrolled in any course. The key is (roll, code), and code can't be NULL, so the student cannot be stored at all.
- **Deletion anomaly.** Chitra drops EE101. Deleting that row also deletes the only record that Iyer heads EE.

All three come from one cause: **facts about different things are stored in the same row**, so they get repeated. Asha's name is a fact about roll 1, not about (roll 1, CS101). The HOD is a fact about the department. Normalisation is the systematic way to find such misplaced facts and move them into their own tables. The tool for finding them is the functional dependency.

## Functional dependencies and their closure

A **functional dependency** (FD) $X \to Y$ on a relation $R$ says: any two rows that agree on all attributes of $X$ must agree on all attributes of $Y$. "$X$ determines $Y$." In the marks table:

- roll → name, dept (a roll number fixes the student's name and department);
- dept → hod;
- roll, code → marks.

An FD is a statement about **every legal instance**, not just today's rows. You can use an instance to prove an FD *fails* (two rows agree on $X$ but differ on $Y$), but never to prove it holds.

An FD is **trivial** if $Y \subseteq X$ (like roll, code → roll): it holds in every table.

### Armstrong's axioms

From a set $F$ of FDs, others follow. Three rules generate all of them:

1. **Reflexivity**: if $Y \subseteq X$ then $X \to Y$.
2. **Augmentation**: if $X \to Y$ then $XZ \to YZ$.
3. **Transitivity**: if $X \to Y$ and $Y \to Z$ then $X \to Z$.

They are **sound** (they never derive a false FD) and **complete** (they derive every FD that follows). Useful derived rules: **union** ($X \to Y$ and $X \to Z$ give $X \to YZ$), **decomposition** ($X \to YZ$ gives $X \to Y$) and **pseudo-transitivity** ($X \to Y$ and $WY \to Z$ give $WX \to Z$). The set of all FDs implied by $F$ is the **closure** $F^+$.

Beware a rule that does **not** exist: $XY \to Z$ does not give $X \to Z$.

### Attribute closure: the one algorithm you need

$F^+$ is huge, so we never list it. Instead, for a set of attributes $X$, compute $X^+$, everything $X$ determines:

1. Start with $X^+ = X$.
2. For each FD $A \to B$ in $F$: if $A \subseteq X^+$, add $B$ to $X^+$.
3. Repeat until nothing changes.

Then $X \to Y$ is in $F^+$ exactly when $Y \subseteq X^+$. Example: $R(A,B,C,D,E)$ with $F = \{A \to B,\ B \to C,\ C \to D\}$. $A^+$: start {A}; A → B adds B; B → C adds C; C → D adds D. $A^+ = \{A, B, C, D\}$, which lacks E, so A alone is not a key. $(AE)^+ = \{A,B,C,D,E\}$, so AE is a key.

## Keys, prime attributes and counting superkeys

- A **superkey** is a set $X$ with $X^+ = R$ (all attributes).
- A **candidate key** is a minimal superkey: remove any attribute and it stops being one.
- A **prime attribute** belongs to at least one candidate key; the rest are **non-prime**.

### Finding all candidate keys quickly

Sort the attributes into three groups:

- attributes that appear on **no right-hand side** must be in **every** key (nothing can determine them);
- attributes that appear **only on right-hand sides** are in **no** key;
- the rest might be.

Start from the "must" group. If its closure is everything, it is the only key. Otherwise add the "maybe" attributes one at a time, then two at a time, keeping only minimal sets.

**GATE-style example.** $R(A,B,C,D,E,F,G,H)$ with $F = \{CH \to G,\ A \to BC,\ B \to CFH,\ E \to A,\ F \to EG\}$.

1. D appears on no right side, so D is in every key. $D^+ = \{D\}$: not enough.
2. G appears only on the right side, so it is in no key.
3. Try D with one more attribute. $(AD)^+$: A → BC, B → CFH, F → EG, so $\{A,B,C,D,E,F,G,H\}$. A key. The FDs form a cycle A → B → F → E → A, so likewise BD, FD and ED are keys. CD and HD give only {C,D,H,G}.

**Four candidate keys: AD, BD, DE, DF.** Prime attributes: A, B, D, E, F.

### Counting superkeys

If $R$ has $n$ attributes and a single candidate key of $k$ attributes, every superset of that key is a superkey: the other $n - k$ attributes can be in or out freely, so there are $2^{n-k}$ superkeys. With two candidate keys $K_1$ and $K_2$, use inclusion and exclusion:

$$\#\text{superkeys} = 2^{n - |K_1|} + 2^{n - |K_2|} - 2^{n - |K_1 \cup K_2|}.$$

For $R(A,B,C,D,E)$ with candidate keys A and B: $2^4 + 2^4 - 2^3 = 24$.

## The normal forms, one rule each

```figure Each normal form adds one rule to the one outside it, so every BCNF table is also in 3NF, 2NF and 1NF. Most design work aims for BCNF, or 3NF when BCNF would lose a dependency.
<svg viewBox="0 0 560 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Nested boxes: 4NF inside BCNF inside 3NF inside 2NF inside 1NF, each labelled with the rule it adds">
<rect width="560" height="300" fill="#f7f8fe"/>
<g font-family="sans-serif" font-size="13">
<rect x="15" y="12" width="530" height="276" rx="10" fill="#fff" fill-opacity="0.55" stroke="#64748b" stroke-width="2.5"/>
<text x="27" y="36" fill="#64748b" font-weight="bold" font-size="15">1NF</text><text x="77" y="36" fill="#1b2160">every value atomic, no repeating groups</text>
<rect x="37" y="62" width="486" height="214" rx="10" fill="#fff" fill-opacity="0.55" stroke="#2a3bd1" stroke-width="2.5"/>
<text x="49" y="86" fill="#2a3bd1" font-weight="bold" font-size="15">2NF</text><text x="99" y="86" fill="#1b2160">no non-prime attribute depends on part of a key</text>
<rect x="59" y="112" width="442" height="152" rx="10" fill="#fff" fill-opacity="0.55" stroke="#15803d" stroke-width="2.5"/>
<text x="71" y="136" fill="#15803d" font-weight="bold" font-size="15">3NF</text><text x="121" y="136" fill="#1b2160">for X → A: X superkey, or A prime</text>
<rect x="81" y="162" width="398" height="90" rx="10" fill="#fff" fill-opacity="0.55" stroke="#b7791f" stroke-width="2.5"/>
<text x="93" y="186" fill="#b7791f" font-weight="bold" font-size="15">BCNF</text><text x="143" y="186" fill="#1b2160">for X → A: X is a superkey, always</text>
<rect x="103" y="212" width="354" height="28" rx="10" fill="#fff" fill-opacity="0.55" stroke="#7c3aed" stroke-width="2.5"/>
<text x="115" y="236" fill="#7c3aed" font-weight="bold" font-size="15">4NF</text><text x="165" y="236" fill="#1b2160">BCNF, and every MVD X →→ Y has X superkey</text>
</g></svg>
```

- **1NF**: every attribute holds a single atomic value; no lists or repeating groups. (A "phones" column holding "98..., 99..." breaks it.) In exam questions, every relation is assumed to be in 1NF.
- **2NF**: 1NF, and **no non-prime attribute depends on a proper subset of a candidate key** (no partial dependency). A table whose candidate keys are all single attributes is automatically in 2NF.
- **3NF**: for every non-trivial FD $X \to A$ in $F^+$, **either $X$ is a superkey or $A$ is prime**. Equivalently, 2NF and no non-prime attribute depends transitively on a key.
- **BCNF** (Boyce-Codd): for every non-trivial FD $X \to A$ in $F^+$, **$X$ is a superkey**. Every determinant is a superkey, no exceptions.

The only difference between 3NF and BCNF is the escape clause "or $A$ is prime". A table can be in 3NF but not BCNF only when some non-key attribute set determines part of a key.

```figure The marks table's dependencies. The key is (roll, code). roll alone determines name and dept (a partial dependency), and dept determines hod (a transitive one).
<svg viewBox="0 0 560 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="The columns roll, code, name, dept, hod and marks with arrows: roll and code together determine marks, roll alone determines name and dept, and dept determines hod">
<rect width="560" height="300" fill="#f7f8fe"/>
<g font-family="sans-serif" font-size="14" fill="#1b2160">
<rect x="20" y="110" width="85" height="40" fill="#dfe5ff" stroke="#2a3bd1" stroke-width="2"/>
<text x="62.5" y="135" text-anchor="middle" font-weight="bold" text-decoration="underline">roll</text>
<rect x="105" y="110" width="85" height="40" fill="#dfe5ff" stroke="#2a3bd1" stroke-width="2"/>
<text x="147.5" y="135" text-anchor="middle" font-weight="bold" text-decoration="underline">code</text>
<rect x="190" y="110" width="85" height="40" fill="#fff" stroke="#2a3bd1" stroke-width="2"/>
<text x="232.5" y="135" text-anchor="middle" font-weight="bold">name</text>
<rect x="275" y="110" width="85" height="40" fill="#fff" stroke="#2a3bd1" stroke-width="2"/>
<text x="317.5" y="135" text-anchor="middle" font-weight="bold">dept</text>
<rect x="360" y="110" width="85" height="40" fill="#fff" stroke="#2a3bd1" stroke-width="2"/>
<text x="402.5" y="135" text-anchor="middle" font-weight="bold">hod</text>
<rect x="445" y="110" width="85" height="40" fill="#fff" stroke="#2a3bd1" stroke-width="2"/>
<text x="487.5" y="135" text-anchor="middle" font-weight="bold">marks</text>
<path d="M62 110 V62 H492 V100 M147 110 V62" fill="none" stroke="#2a3bd1" stroke-width="2.5"/><polygon points="486,99 498,99 492,109" fill="#2a3bd1"/>
<text x="200" y="50" fill="#2a3bd1" font-weight="bold">full: (roll, code) → marks</text>
<path d="M62 150 V185 H305 V162 M228 185 V162" fill="none" stroke="#e8553a" stroke-width="2.5"/><polygon points="299,161 311,161 305,151" fill="#e8553a"/><polygon points="222,161 234,161 228,151" fill="#e8553a"/>
<text x="80" y="205" fill="#e8553a" font-weight="bold">partial: roll → name, dept</text>
<path d="M332 150 V235 H405 V162" fill="none" stroke="#b7791f" stroke-width="2.5"/><polygon points="399,161 411,161 405,151" fill="#b7791f"/>
<text x="300" y="258" fill="#b7791f" font-weight="bold">transitive: dept → hod</text>
<text x="20" y="288" font-size="13" fill="#55608f">Key: (roll, code). Partial breaks 2NF; transitive breaks 3NF.</text>
</g></svg>
```

### Normalising the marks table

1. **2NF**: the partial dependency roll → name, dept moves out. Student(<u>roll</u>, name, dept, hod) and Marks(<u>roll, code</u>, marks). (hod comes along because roll → dept → hod.)
2. **3NF**: in Student, roll → dept → hod is transitive, with dept not a superkey and hod non-prime. Split: Student(<u>roll</u>, name, dept) and Dept(<u>dept</u>, hod).
3. Now every determinant is a key of its table: **BCNF**. All three anomalies are gone: a new HOD is one row, a student with no course is a row in Student, and dropping a course keeps the department.

## Splitting tables safely: lossless join and dependency preservation

A decomposition replaces $R$ by $R_1, \dots, R_k$ (each a set of attributes, together covering $R$). Two properties matter.

### Lossless join

Joining the pieces must give back exactly the original table, not more. (Joins of projections always give *at least* the original rows; a lossy decomposition gives **extra, spurious** rows, so "lossy" means you lose information about which rows were real.)

**Binary test.** $\{R_1, R_2\}$ is lossless if and only if the common attributes determine one side:

$$R_1 \cap R_2 \to R_1 \quad \text{or} \quad R_1 \cap R_2 \to R_2 \quad (\text{in } F^+).$$

In words: the shared columns must be a key of one of the pieces. Student and Dept share dept, and dept → hod, so dept is a key of Dept: lossless.

**More than two pieces: the chase.** Build a table with a row for each piece and a column for each attribute. Put "a" where the piece has the attribute, "b" elsewhere. Then apply each FD $X \to Y$: whenever two rows agree on $X$, make them agree on $Y$ (an "a" wins over a "b"). If some row becomes all "a", the decomposition is lossless; if the process stops without one, it is lossy.

```figure The chase for R(A, B, C, D, E) with A → B, B → C, C → D, split into ABE, BC and CD. The first row ends with "a" everywhere, so joining the three pieces gives back R exactly.
<svg viewBox="0 0 560 270" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Chase tableau for decomposing ABCDE into ABE, BC and CD under A to B, B to C, C to D: the first row becomes all a, so the decomposition is lossless">
<rect width="560" height="270" fill="#f7f8fe"/>
<g font-family="sans-serif" font-size="14" fill="#1b2160">
<text x="15" y="40" font-weight="bold">start</text>
<rect x="65" y="52" width="38" height="28" fill="#2a3bd1" stroke="#fff"/><text x="84" y="71" text-anchor="middle" fill="#fff" font-weight="bold">A</text>
<rect x="103" y="52" width="38" height="28" fill="#2a3bd1" stroke="#fff"/><text x="122" y="71" text-anchor="middle" fill="#fff" font-weight="bold">B</text>
<rect x="141" y="52" width="38" height="28" fill="#2a3bd1" stroke="#fff"/><text x="160" y="71" text-anchor="middle" fill="#fff" font-weight="bold">C</text>
<rect x="179" y="52" width="38" height="28" fill="#2a3bd1" stroke="#fff"/><text x="198" y="71" text-anchor="middle" fill="#fff" font-weight="bold">D</text>
<rect x="217" y="52" width="38" height="28" fill="#2a3bd1" stroke="#fff"/><text x="236" y="71" text-anchor="middle" fill="#fff" font-weight="bold">E</text>
<text x="57" y="100" text-anchor="end" fill="#55608f">ABE</text>
<rect x="65" y="80" width="38" height="30" fill="#fff" stroke="#c9d2ff"/><text x="84" y="100" text-anchor="middle" fill="#15803d" font-weight="bold">a</text>
<rect x="103" y="80" width="38" height="30" fill="#fff" stroke="#c9d2ff"/><text x="122" y="100" text-anchor="middle" fill="#15803d" font-weight="bold">a</text>
<rect x="141" y="80" width="38" height="30" fill="#fff" stroke="#c9d2ff"/><text x="160" y="100" text-anchor="middle" fill="#94a3b8" font-weight="bold">b</text>
<rect x="179" y="80" width="38" height="30" fill="#fff" stroke="#c9d2ff"/><text x="198" y="100" text-anchor="middle" fill="#94a3b8" font-weight="bold">b</text>
<rect x="217" y="80" width="38" height="30" fill="#fff" stroke="#c9d2ff"/><text x="236" y="100" text-anchor="middle" fill="#15803d" font-weight="bold">a</text>
<text x="57" y="130" text-anchor="end" fill="#55608f">BC</text>
<rect x="65" y="110" width="38" height="30" fill="#fff" stroke="#c9d2ff"/><text x="84" y="130" text-anchor="middle" fill="#94a3b8" font-weight="bold">b</text>
<rect x="103" y="110" width="38" height="30" fill="#fff" stroke="#c9d2ff"/><text x="122" y="130" text-anchor="middle" fill="#15803d" font-weight="bold">a</text>
<rect x="141" y="110" width="38" height="30" fill="#fff" stroke="#c9d2ff"/><text x="160" y="130" text-anchor="middle" fill="#15803d" font-weight="bold">a</text>
<rect x="179" y="110" width="38" height="30" fill="#fff" stroke="#c9d2ff"/><text x="198" y="130" text-anchor="middle" fill="#94a3b8" font-weight="bold">b</text>
<rect x="217" y="110" width="38" height="30" fill="#fff" stroke="#c9d2ff"/><text x="236" y="130" text-anchor="middle" fill="#94a3b8" font-weight="bold">b</text>
<text x="57" y="160" text-anchor="end" fill="#55608f">CD</text>
<rect x="65" y="140" width="38" height="30" fill="#fff" stroke="#c9d2ff"/><text x="84" y="160" text-anchor="middle" fill="#94a3b8" font-weight="bold">b</text>
<rect x="103" y="140" width="38" height="30" fill="#fff" stroke="#c9d2ff"/><text x="122" y="160" text-anchor="middle" fill="#94a3b8" font-weight="bold">b</text>
<rect x="141" y="140" width="38" height="30" fill="#fff" stroke="#c9d2ff"/><text x="160" y="160" text-anchor="middle" fill="#15803d" font-weight="bold">a</text>
<rect x="179" y="140" width="38" height="30" fill="#fff" stroke="#c9d2ff"/><text x="198" y="160" text-anchor="middle" fill="#15803d" font-weight="bold">a</text>
<rect x="217" y="140" width="38" height="30" fill="#fff" stroke="#c9d2ff"/><text x="236" y="160" text-anchor="middle" fill="#94a3b8" font-weight="bold">b</text>
<text x="300" y="40" font-weight="bold">after B → C, then C → D</text>
<rect x="350" y="52" width="38" height="28" fill="#2a3bd1" stroke="#fff"/><text x="369" y="71" text-anchor="middle" fill="#fff" font-weight="bold">A</text>
<rect x="388" y="52" width="38" height="28" fill="#2a3bd1" stroke="#fff"/><text x="407" y="71" text-anchor="middle" fill="#fff" font-weight="bold">B</text>
<rect x="426" y="52" width="38" height="28" fill="#2a3bd1" stroke="#fff"/><text x="445" y="71" text-anchor="middle" fill="#fff" font-weight="bold">C</text>
<rect x="464" y="52" width="38" height="28" fill="#2a3bd1" stroke="#fff"/><text x="483" y="71" text-anchor="middle" fill="#fff" font-weight="bold">D</text>
<rect x="502" y="52" width="38" height="28" fill="#2a3bd1" stroke="#fff"/><text x="521" y="71" text-anchor="middle" fill="#fff" font-weight="bold">E</text>
<text x="342" y="100" text-anchor="end" fill="#55608f">ABE</text>
<rect x="350" y="80" width="38" height="30" fill="#dcfce7" stroke="#c9d2ff"/><text x="369" y="100" text-anchor="middle" fill="#15803d" font-weight="bold">a</text>
<rect x="388" y="80" width="38" height="30" fill="#dcfce7" stroke="#c9d2ff"/><text x="407" y="100" text-anchor="middle" fill="#15803d" font-weight="bold">a</text>
<rect x="426" y="80" width="38" height="30" fill="#dcfce7" stroke="#c9d2ff"/><text x="445" y="100" text-anchor="middle" fill="#15803d" font-weight="bold">a</text>
<rect x="464" y="80" width="38" height="30" fill="#dcfce7" stroke="#c9d2ff"/><text x="483" y="100" text-anchor="middle" fill="#15803d" font-weight="bold">a</text>
<rect x="502" y="80" width="38" height="30" fill="#dcfce7" stroke="#c9d2ff"/><text x="521" y="100" text-anchor="middle" fill="#15803d" font-weight="bold">a</text>
<text x="342" y="130" text-anchor="end" fill="#55608f">BC</text>
<rect x="350" y="110" width="38" height="30" fill="#fff" stroke="#c9d2ff"/><text x="369" y="130" text-anchor="middle" fill="#94a3b8" font-weight="bold">b</text>
<rect x="388" y="110" width="38" height="30" fill="#fff" stroke="#c9d2ff"/><text x="407" y="130" text-anchor="middle" fill="#15803d" font-weight="bold">a</text>
<rect x="426" y="110" width="38" height="30" fill="#fff" stroke="#c9d2ff"/><text x="445" y="130" text-anchor="middle" fill="#15803d" font-weight="bold">a</text>
<rect x="464" y="110" width="38" height="30" fill="#fff" stroke="#c9d2ff"/><text x="483" y="130" text-anchor="middle" fill="#15803d" font-weight="bold">a</text>
<rect x="502" y="110" width="38" height="30" fill="#fff" stroke="#c9d2ff"/><text x="521" y="130" text-anchor="middle" fill="#94a3b8" font-weight="bold">b</text>
<text x="342" y="160" text-anchor="end" fill="#55608f">CD</text>
<rect x="350" y="140" width="38" height="30" fill="#fff" stroke="#c9d2ff"/><text x="369" y="160" text-anchor="middle" fill="#94a3b8" font-weight="bold">b</text>
<rect x="388" y="140" width="38" height="30" fill="#fff" stroke="#c9d2ff"/><text x="407" y="160" text-anchor="middle" fill="#94a3b8" font-weight="bold">b</text>
<rect x="426" y="140" width="38" height="30" fill="#fff" stroke="#c9d2ff"/><text x="445" y="160" text-anchor="middle" fill="#15803d" font-weight="bold">a</text>
<rect x="464" y="140" width="38" height="30" fill="#fff" stroke="#c9d2ff"/><text x="483" y="160" text-anchor="middle" fill="#15803d" font-weight="bold">a</text>
<rect x="502" y="140" width="38" height="30" fill="#fff" stroke="#c9d2ff"/><text x="521" y="160" text-anchor="middle" fill="#94a3b8" font-weight="bold">b</text>
<path d="M262 120 H292" stroke="#e8553a" stroke-width="3"/><polygon points="290,113 300,120 290,127" fill="#e8553a"/>
<text x="15" y="205" font-size="13" fill="#55608f">a = the row has that column (green); b = it does not (grey).</text>
<text x="15" y="227" font-size="13" fill="#55608f">B → C: rows 1 and 2 agree on B, so row 1 gets a under C.</text>
<text x="15" y="249" font-size="13" fill="#55608f">C → D: all rows now agree on C, so all get a under D. Row 1 is all a: lossless.</text>
</g></svg>
```

### Dependency preservation

Each FD should be checkable inside one piece, without joining. Formally, if $F_i$ is the set of FDs in $F^+$ that use only attributes of $R_i$, the decomposition preserves dependencies when $(F_1 \cup \dots \cup F_k)^+ = F^+$.

To test whether one FD $X \to Y$ is preserved, without computing $F^+$: set $Z = X$, then repeat for each piece $R_i$: $Z = Z \cup ((Z \cap R_i)^+ \cap R_i)$. It is preserved if $Y \subseteq Z$ at the end.

A surprising example: $R(A,B,C,D)$ with $F = \{A \to B,\ B \to C,\ C \to D,\ D \to A\}$, split into AB, BC, CD. D → A seems lost, since no piece contains both D and A. But inside CD, D → C holds (D determines everything); inside BC, C → B; inside AB, B → A. Chaining them gives D → A. **Preserved.** Always test; don't judge by looking.

### What can and cannot be guaranteed

| Target | Lossless? | Dependency preserving? |
|---|---|---|
| 3NF (synthesis) | always possible | always possible |
| BCNF | always possible | **not always** |

**3NF synthesis**: take a minimal cover; make one table per left-hand side (with all its right-hand sides); if no table contains a candidate key, add one table that is just a key; drop any table contained in another.

**BCNF decomposition**: while some table has a violating FD $X \to Y$ ($X$ not a superkey), split it into $X^+$ (restricted to that table) and the rest plus $X$. Each split is lossless by the binary test, because the shared part $X$ determines the first piece.

**The classic loss.** Each teacher teaches one subject, and for each (student, subject) there is one teacher: $R(S, J, T)$ with $SJ \to T$ and $T \to J$. Keys are SJ and ST, so all attributes are prime: **3NF**. But $T \to J$ has a determinant that is not a superkey: **not BCNF**. The only lossless BCNF split is (T, J) and (S, T), and then $SJ \to T$ cannot be checked without a join. Here you choose: BCNF with a lost dependency, or 3NF with a little redundancy.

## Minimal cover

A **minimal (canonical) cover** of $F$ is an equivalent set with no redundancy. To find one:

1. Split right-hand sides so each FD has a single attribute on the right.
2. Remove **extraneous left-hand attributes**: in $XA \to B$, A is extraneous if $X^+$ (using the current set) already contains B.
3. Remove **redundant FDs**: $X \to B$ is redundant if B is in $X^+$ computed **without** that FD.

Do step 2 before step 3. Example: $F = \{A \to BC,\ B \to C,\ A \to B,\ AB \to C\}$.

1. Split: A → B, A → C, B → C, A → B (repeat), AB → C.
2. In AB → C, B is extraneous since $A^+ \ni C$; it becomes A → C (a repeat).
3. A → C is redundant (A → B → C). Left: **{A → B, B → C}**.

A minimal cover need not be unique, but every minimal cover is equivalent to $F$.

## Integrity constraints and beyond BCNF

Normal forms are one kind of rule a schema enforces. The full list of **integrity constraints**:

- **Domain constraints**: each value comes from its column's type and range (marks between 0 and 100).
- **Key constraints**: no two rows share a candidate key's value (UNIQUE, PRIMARY KEY).
- **Entity integrity**: no part of a primary key is NULL.
- **Referential integrity**: a foreign key value must match some primary key value in the referenced table, or be NULL. When the referenced row is deleted, the foreign key can be set to **CASCADE** (delete the referring rows too), **SET NULL**, **SET DEFAULT** or **RESTRICT** (refuse the delete).
- **General assertions and triggers** for anything else.

### Multivalued dependencies and 4NF

A table Course(course, teacher, book) where each course has a set of teachers and, independently, a set of books, must store every (teacher, book) combination for a course: two teachers and three books mean six rows. It has no non-trivial FDs at all, so it is in BCNF, yet it is redundant. The cause is a **multivalued dependency** course →→ teacher (and course →→ book): the set of teachers depends only on the course. **4NF** requires the left side of every non-trivial MVD to be a superkey. Splitting into (course, teacher) and (course, book) fixes it, and that split is lossless precisely because of the MVD.

## Worked examples

### Example 1 (easy): highest normal form

$R(A,B,C,D)$, $F = \{AB \to C,\ C \to D\}$. Key: AB ($D$ and $C$ follow). Prime: A, B.

- Partial dependency? No FD has a proper part of AB on the left: 2NF holds.
- C → D: C is not a superkey and D is non-prime: 3NF fails.

**Highest normal form: 2NF.**

### Example 2 (medium): partial dependency

$R(A,B,C,D)$, $F = \{AB \to C,\ B \to D\}$. Key AB. B → D has part of the key on the left and D non-prime: **1NF only**. Decompose: (B, D) and (A, B, C), both in BCNF, lossless (they share B, and B → D makes B a key of the first), and both FDs preserved.

### Example 3 (medium): 3NF but not BCNF

$R(A,B,C,D,E,F)$, $F = \{AB \to C,\ C \to D,\ D \to E,\ E \to F,\ F \to B\}$. The right-hand side attributes C, D, E, F, B form a chain that loops back to B. A appears on no right side, so it is in every key. $A^+ = \{A\}$, but A with any one of B, C, D, E, F gives everything. **Candidate keys: AB, AC, AD, AE, AF.** Every attribute is prime, so every FD satisfies "A is prime": **3NF**. But C → D has C not a superkey: **not BCNF**. The number of superkeys is 31: every subset that contains A and at least one other attribute, $2^5 - 1$.

### Example 4 (exam level): lossless or not?

$R(A,B,C,D)$ with $F = \{A \to B,\ C \to D\}$.

- Split into AB and CD: they share nothing, and the empty set determines nothing. **Lossy.** Joining gives every AB row with every CD row.
- Split into AB and ACD: they share A, and A → B, so A is a key of AB. **Lossless**, and both FDs are preserved (A → B in AB, C → D in ACD). But ACD has key AC with C → D partial, so ACD is only in 1NF; a further split into CD and AC finishes the job.

### Example 5 (hard): from scratch to BCNF

$R(A,B,C,D,E)$, $F = \{AB \to C,\ C \to D,\ B \to E\}$.

1. Keys: A and B are on no right side, $(AB)^+ = ABCDE$. **Only key AB.**
2. B → E is partial: **1NF**.
3. 3NF synthesis from the minimal cover (it already is one): tables ABC, CD, BE. ABC contains the key. Each table's only determinant is its key, so all three are **BCNF**.
4. Check: ABC and CD share C (key of CD), then with BE they share B (key of BE): lossless, and every FD sits inside one table.

## Shortcuts and traps

- **Attributes on no right-hand side are in every key**; attributes only on right-hand sides are in none. This alone solves most key questions.
- **All attributes prime means at least 3NF**, automatically.
- **Single-attribute candidate keys only means at least 2NF**, automatically.
- **Two-attribute tables are always in BCNF.** Check it: any non-trivial FD is A → B, and then A is a key.
- **Use $F^+$, not just $F$**, when testing BCNF and 3NF on a decomposed table: an FD that matters inside a piece may only be implied.
- **Lossless binary test**: the shared columns must be a key of one piece. No shared columns means lossy.
- **Dependency preservation needs a test**, not a glance (the A, B, C, D cycle example).
- **BCNF can lose dependencies; 3NF never has to.** Both can always be made lossless.
- **"Lossy" adds rows**; it never removes them. The lost thing is information about which rows were real.
- **Superkeys with one key of size k in n attributes: $2^{n-k}$.**

## Test yourself

<details><summary>1. R(A, B, C, D, E) has F = {A to B, BC to E, ED to A}. List the candidate keys and the highest normal form.</summary>

C and D are on no right side, so both are in every key. $(CD)^+ = CD$. Add A: $(ACD)^+$: A → B, BC → E, so ABCDE. Add B: $(BCD)^+$: BC → E, ED → A, so ABCDE. Add E: $(CDE)^+$: ED → A, A → B, so ABCDE. **Keys: ACD, BCD, CDE.** All attributes are prime, so **3NF**; A → B has A not a superkey, so **not BCNF**.
</details>

<details><summary>2. R(A, B, C) with F = {A to B, B to C} is split into AB and AC. Is the split lossless? Dependency preserving?</summary>

They share A, and A → B makes A a key of AB: **lossless**. B → C is not inside either piece, and from A → B (in AB) and A → C (in AC) you cannot derive B → C: **not preserved**. (Splitting into AB and BC instead is lossless and preserving.)
</details>

<details><summary>3. How many superkeys does R(A, B, C, D, E, F) have if its only candidate key is AB?</summary>

The other four attributes are free: $2^{4} = $ **16**.
</details>

<details><summary>4. Find a minimal cover of F = {A to BC, B to C, AB to D}.</summary>

Split: A → B, A → C, B → C, AB → D. In AB → D, B is extraneous since $A^+ = ABCD$ already contains D: it becomes A → D. A → C is redundant (A → B → C). **{A → B, B → C, A → D}.**
</details>

<details><summary>5. Why is every relation with exactly two attributes in BCNF?</summary>

The only possible non-trivial FDs are A → B and B → A. If A → B holds, A determines both attributes, so A is a superkey; the same for B. If neither holds, there are no non-trivial FDs to violate anything.
</details>

<details><summary>6. R(S, J, T) has SJ to T and T to J. Is it in 3NF? In BCNF? What goes wrong if you decompose it into BCNF?</summary>

Keys SJ and ST make every attribute prime: **3NF**. T → J has T not a superkey: **not BCNF**. The BCNF split (T, J), (S, T) is lossless, but SJ → T can no longer be checked inside one table: **the dependency is lost**.
</details>

<details><summary>7. A table has a foreign key with ON DELETE SET NULL, and that foreign key is also part of the table's primary key. What happens when the referenced row is deleted?</summary>

The delete fails. SET NULL would put NULL into a primary key column, which entity integrity forbids, so the database rejects the operation. Such a foreign key should use CASCADE or RESTRICT instead.
</details>
