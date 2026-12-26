---
slug: transactions-and-concurrency
title: Transactions, serialisability and concurrency control
subject: Databases
unit: Databases
exams: gate, iiith
level: Beginner to exam level
summary: Know what ACID promises and how a database keeps it, test a schedule for conflict and view serialisability with a precedence graph, classify it as recoverable, cascadeless or strict, and trace two-phase locking and timestamp ordering the way GATE asks.
refs:
  - CMU 15-445/645: Database Systems (free lectures) | https://15445.courses.cs.cmu.edu/
  - NPTEL: Database Management System (IIT Kharagpur) | https://nptel.ac.in/courses/106105175
  - Wikipedia: Serializability | https://en.wikipedia.org/wiki/Serializability
  - Wikipedia: Two-phase locking | https://en.wikipedia.org/wiki/Two-phase_locking
  - Wikipedia: Timestamp-based concurrency control | https://en.wikipedia.org/wiki/Timestamp-based_concurrency_control
---

## Two clerks, one account

Account A holds Rs 1,000. At the same moment, clerk 1 deposits Rs 100 and clerk 2 withdraws Rs 50. Each clerk's program does the obvious thing: read the balance, change it, write it back. Suppose the database runs their steps interleaved like this:

| Time | Clerk 1 (T1) | Clerk 2 (T2) | A on disk |
|---|---|---|---|
| 1 | read A (sees 1000) | | 1000 |
| 2 | | read A (sees 1000) | 1000 |
| 3 | write A = 1100 | | 1100 |
| 4 | | write A = 950 | 950 |

The account should end at 1,050. It ends at 950: the deposit has vanished. This is the **lost update**. Nobody made a mistake in their own program; the damage came purely from the interleaving.

Now a second disaster. A transfer of Rs 500 from A to B is two writes: subtract from A, add to B. If the power fails between them, Rs 500 has left the bank.

A database must let hundreds of programs run at once (for speed) and survive crashes, yet make each program behave as if it ran **alone** and **completely or not at all**. This lesson is about how.

## Transactions and ACID

A **transaction** is a sequence of reads and writes that the database treats as one logical unit. It ends with **commit** (make my changes permanent) or **abort** (undo all of them). The database promises four properties, ACID:

| Property | Promise | Who keeps it |
|---|---|---|
| **Atomicity** | all of the transaction happens, or none of it | recovery manager, using the log to undo |
| **Consistency** | a correct transaction takes a consistent database to a consistent one | the programmer, plus integrity constraints |
| **Isolation** | concurrent transactions do not see each other's half-done work; the result is as if they ran one after another | concurrency control (locking, timestamps) |
| **Durability** | once committed, changes survive crashes | recovery manager, using the log to redo |

Atomicity and durability rest on a **log**. Before a change reaches the data on disk, a log record (transaction, item, old value, new value) is written to stable storage first: the **write-ahead logging** rule. After a crash, the recovery manager **undoes** transactions that had not committed and **redoes** those that had. **Checkpoints** limit how far back in the log it must look.

### The life of a transaction

```figure The states a transaction passes through. A transaction is "terminated" once it reaches committed or aborted; only an aborted one can be restarted.
<svg viewBox="0 0 560 250" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="State diagram: active goes to partially committed on its last statement, then to committed. Active or partially committed can go to failed, and failed goes to aborted.">
<rect width="560" height="250" fill="#f7f8fe"/>
<g font-family="sans-serif" font-size="14" fill="#1b2160" text-anchor="middle">
<g stroke="#1b2160" stroke-width="2" fill="#fff">
<ellipse cx="80" cy="125" rx="58" ry="26"/>
<ellipse cx="270" cy="55" rx="85" ry="26"/>
<ellipse cx="270" cy="195" rx="58" ry="26"/>
</g>
<ellipse cx="470" cy="55" rx="70" ry="26" fill="#dcfce7" stroke="#15803d" stroke-width="2.5"/>
<ellipse cx="470" cy="195" rx="70" ry="26" fill="#ffe4dc" stroke="#e8553a" stroke-width="2.5"/>
<text x="80" y="130" font-weight="bold">active</text>
<text x="270" y="60" font-weight="bold">partially committed</text>
<text x="270" y="200" font-weight="bold">failed</text>
<text x="470" y="60" font-weight="bold" fill="#15803d">committed</text>
<text x="470" y="200" font-weight="bold" fill="#c2410c">aborted</text>
<g stroke="#2a3bd1" stroke-width="2" fill="none">
<line x1="125" y1="108" x2="190" y2="74"/>
<line x1="125" y1="142" x2="207" y2="182"/>
<line x1="355" y1="55" x2="392" y2="55"/>
<line x1="270" y1="81" x2="270" y2="161"/>
<line x1="328" y1="195" x2="392" y2="195"/>
</g>
<g fill="#2a3bd1">
<polygon points="185,70 198,70 190,80"/>
<polygon points="200,183 213,185 203,175"/>
<polygon points="391,50 401,55 391,60"/>
<polygon points="265,160 275,160 270,169"/>
<polygon points="391,190 401,195 391,200"/>
</g>
<g font-size="13" fill="#55608f">
<text x="120" y="70">last statement</text>
<text x="120" y="182">error</text>
<text x="374" y="22">log forced</text>
<text x="300" y="125" text-anchor="start">cannot</text>
<text x="300" y="141" text-anchor="start">finish</text>
<text x="362" y="182">roll back</text>
<text x="470" y="238">restart or kill</text>
</g>
</g></svg>
```

## Schedules and what can go wrong

We write $r_1(A)$ for "T1 reads A", $w_2(B)$ for "T2 writes B", $c_1$ for commit and $a_1$ for abort. A **schedule** is an interleaving of the operations of several transactions that keeps each transaction's own order. A **serial** schedule runs one transaction completely, then the next: always correct, but no concurrency.

Interleaving can cause four classic anomalies:

- **Lost update (write-write):** the clerks above.
- **Dirty read (write-read):** T2 reads a value T1 wrote but has not committed. If T1 then aborts, T2 has used a value that never officially existed.
- **Unrepeatable read (read-write):** T1 reads A, T2 changes A and commits, T1 reads A again and gets a different value.
- **Phantom:** T1 counts the rows matching a condition, T2 inserts a new matching row, and T1's second count differs.

The goal of concurrency control is to allow only schedules that are **equivalent to some serial schedule**: **serialisable** schedules. There are two useful meanings of "equivalent".

## Conflict serialisability

Two operations **conflict** if all three hold:

1. they belong to **different** transactions,
2. they touch the **same** item,
3. **at least one is a write**.

So $r$–$w$, $w$–$r$ and $w$–$w$ on the same item conflict; $r$–$r$ never does. Swapping two adjacent non-conflicting operations cannot change any value read or the final state. Swapping conflicting ones can.

A schedule is **conflict serialisable** if non-conflicting swaps can turn it into a serial schedule. Testing that by swapping is tedious; there is a clean test instead.

> **Precedence graph test.** One node per transaction. Draw an edge $T_i \to T_j$ whenever an operation of $T_i$ conflicts with a *later* operation of $T_j$. The schedule is conflict serialisable **if and only if the graph has no cycle**, and every topological order of the graph is an equivalent serial schedule.

Why it works: an edge $T_i \to T_j$ says "in any equivalent serial schedule, $T_i$ must come before $T_j$", because swapping the two conflicting operations is not allowed. A cycle demands $T_i$ before itself: impossible. With no cycle, a topological order satisfies every demand, and the operations can be slid into that order one non-conflicting swap at a time.

### Worked example 1 (medium): four transactions

$$S_1:\ r_2(A)\ r_1(B)\ w_2(A)\ r_3(B)\ w_1(B)\ r_3(A)\ w_3(A)\ r_4(B)\ w_4(C)$$

Go item by item and look only at pairs where one is a write.

1. **Item A:** operations $r_2, w_2, r_3, w_3$ in that order. $w_2(A)$ comes before $r_3(A)$ and $w_3(A)$, and $r_2(A)$ before $w_3(A)$: edge $T_2 \to T_3$.
2. **Item B:** $r_1, r_3, w_1, r_4$. $r_3(B)$ before $w_1(B)$: edge $T_3 \to T_1$. $w_1(B)$ before $r_4(B)$: edge $T_1 \to T_4$. ($r_1$ and $r_3$ are both reads: no edge.)
3. **Item C:** only $w_4$: nothing.

Edges: $T_2 \to T_3 \to T_1 \to T_4$. No cycle, so $S_1$ is conflict serialisable, equivalent to the serial order **T2, T3, T1, T4**, the only topological order here.

### Worked example 2 (medium): a cycle

$$S_2:\ r_1(A)\ r_2(B)\ w_2(A)\ r_3(B)\ w_1(B)\ w_3(A)\ r_2(C)\ w_3(C)$$

1. **A:** $r_1(A)$ before $w_2(A)$ and $w_3(A)$: $T_1 \to T_2$, $T_1 \to T_3$. $w_2(A)$ before $w_3(A)$: $T_2 \to T_3$.
2. **B:** $r_2(B)$ before $w_1(B)$: $T_2 \to T_1$. $r_3(B)$ before $w_1(B)$: $T_3 \to T_1$.
3. **C:** $r_2(C)$ before $w_3(C)$: $T_2 \to T_3$ again.

$T_1 \to T_2 \to T_1$ is a cycle (so is $T_1 \to T_3 \to T_1$). **Not conflict serialisable.**

```figure Precedence graphs for the two worked examples. Left: a simple chain, so S₁ is equivalent to running T2, T3, T1, T4 in that order. Right: arrows in both directions between T1 and T2 (and between T1 and T3) form cycles, so S₂ is not conflict serialisable.
<svg viewBox="0 0 560 250" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Left graph: T2 to T3 to T1 to T4 in a chain. Right graph: T1 and T2 with arrows both ways, T1 and T3 with arrows both ways, and T2 to T3.">
<rect width="560" height="250" fill="#f7f8fe"/>
<g font-family="sans-serif" font-size="15" fill="#1b2160" text-anchor="middle">
<text x="135" y="28" font-weight="bold">S₁: acyclic</text>
<text x="415" y="28" font-weight="bold">S₂: cycles</text>
<g stroke="#2a3bd1" stroke-width="2" fill="#dfe5ff"><circle cx="60" cy="90" r="22"/><circle cx="210" cy="90" r="22"/><circle cx="210" cy="190" r="22"/><circle cx="60" cy="190" r="22"/></g>
<text x="60" y="95" font-weight="bold">T2</text><text x="210" y="95" font-weight="bold">T3</text><text x="210" y="195" font-weight="bold">T1</text><text x="60" y="195" font-weight="bold">T4</text>
<g stroke="#15803d" stroke-width="2.5"><line x1="82" y1="90" x2="180" y2="90"/><line x1="210" y1="112" x2="210" y2="160"/><line x1="188" y1="190" x2="90" y2="190"/></g>
<g fill="#15803d"><polygon points="178,84 188,90 178,96"/><polygon points="204,158 210,168 216,158"/><polygon points="92,184 82,190 92,196"/></g>
<g font-size="13" fill="#55608f"><text x="135" y="80">A</text><text x="226" y="142" text-anchor="start">B</text><text x="135" y="210">B</text></g>
<g stroke="#e8553a" stroke-width="2" fill="#ffe4dc"><circle cx="415" cy="70" r="22"/><circle cx="335" cy="200" r="22"/><circle cx="495" cy="200" r="22"/></g>
<text x="415" y="75" font-weight="bold">T1</text><text x="335" y="205" font-weight="bold">T2</text><text x="495" y="205" font-weight="bold">T3</text>
<g stroke="#e8553a" stroke-width="2"><line x1="397" y1="85" x2="356" y2="171"/><line x1="366" y1="198" x2="410" y2="102"/><line x1="433" y1="85" x2="474" y2="171"/><line x1="464" y1="198" x2="420" y2="102"/></g>
<g fill="#e8553a"><polygon points="351,166 352,180 362,171"/><polygon points="414,105 413,91 403,100"/><polygon points="468,171 478,180 479,166"/><polygon points="427,100 417,91 416,105"/></g>
<line x1="357" y1="200" x2="463" y2="200" stroke="#64748b" stroke-width="2"/><polygon points="463,194 473,200 463,206" fill="#64748b"/>
<g font-size="13" fill="#55608f"><text x="345" y="125">A</text><text x="398" y="150">B</text><text x="438" y="150">A</text><text x="486" y="125">B</text><text x="415" y="225">A, C</text></g>
</g></svg>
```

### Check it by computer

```python
import re
from graphlib import TopologicalSorter, CycleError

def precedence(schedule):
    ops = re.findall(r'([rw])(\d)\((\w)\)', schedule)
    edges = set()
    for i, (o1, t1, x1) in enumerate(ops):
        for o2, t2, x2 in ops[i + 1:]:
            if t1 != t2 and x1 == x2 and 'w' in (o1, o2):
                edges.add((f"T{t1}", f"T{t2}"))
    return sorted(edges)

def serial_order(edges, txns):
    graph = {t: set() for t in txns}
    for a, b in edges:
        graph[b].add(a)          # b must come after a
    try:
        return list(TopologicalSorter(graph).static_order())
    except CycleError:
        return None

for s in ["r2(A) r1(B) w2(A) r3(B) w1(B) r3(A) w3(A) r4(B) w4(C)",
          "r1(A) r2(B) w2(A) r3(B) w1(B) w3(A) r2(C) w3(C)"]:
    e = precedence(s)
    txns = {t for pair in e for t in pair}
    print(e, "->", serial_order(e, txns) or "cycle: not conflict serialisable")
```

It prints the chain T2, T3, T1, T4 for $S_1$ and reports the cycle for $S_2$.

### Worked example 3 (exam level): counting serialisable schedules

T1 is $r_1(A)\ w_1(A)\ r_1(B)\ w_1(B)$ and T2 is $r_2(A)\ w_2(A)\ r_2(B)\ w_2(B)$. How many interleavings are there, and how many are conflict serialisable?

1. **All interleavings:** choose which 4 of the 8 positions belong to T1: $\binom{8}{4} = 70$.
2. **Equivalent to T1 then T2:** every T1 operation on A must precede every T2 operation on A, so $w_1(A)$ comes before $r_2(A)$; likewise $w_1(B)$ before $r_2(B)$. So the schedule starts $r_1(A)\ w_1(A)$, ends $r_2(B)\ w_2(B)$, and in the middle $r_1(B)\ w_1(B)$ is shuffled with $r_2(A)\ w_2(A)$ in any way: $\binom{4}{2} = 6$ schedules.
3. **Equivalent to T2 then T1:** by symmetry, another 6.
4. No schedule can be in both groups (the first operation on A decides which). Total: **12 of the 70**.

## View serialisability

Conflict serialisability is slightly too strict. Consider

$$S_3:\ r_1(A)\ w_2(A)\ w_1(A)\ w_3(A).$$

Its graph has $T_1 \to T_2$ and $T_2 \to T_1$, a cycle. Yet look at what anyone can observe: T1 reads the initial A, and the final value of A is T3's. The serial schedule T1, T2, T3 gives exactly the same. The writes of T2 and T1 are **blind writes** (written without reading A first), and they are overwritten by T3 before anyone reads them, so their order does not matter.

Two schedules are **view equivalent** if, for every item:

1. **Initial reads:** the same transaction reads the initial value.
2. **Reads-from:** whenever $T_i$ reads a value written by $T_j$ in one schedule, it reads the value written by $T_j$ in the other.
3. **Final writes:** the same transaction performs the final write.

A schedule is **view serialisable** if it is view equivalent to some serial schedule. Facts to remember:

- Every conflict serialisable schedule is view serialisable.
- A view serialisable schedule that is not conflict serialisable **always contains a blind write**. So if a schedule fails the precedence test and has no blind writes, it is not view serialisable either.
- Testing view serialisability is NP-complete in general, which is why real systems enforce conflict serialisability.

**Worked example 4 (hard): finding the serial order by view rules.** For $S_3$: T1 must read the initial A, so T1 comes before T2 and T3 (anyone writing A before T1 would change what it reads). T3 must make the final write, so T3 is last. That forces **T1, T2, T3**, and checking the three rules confirms it.

## Recoverability: surviving an abort

Serialisability assumes everyone commits. Aborts raise a different question: if T1 aborts, can we clean up?

- **Recoverable:** if $T_j$ reads a value written by $T_i$, then $T_i$ commits before $T_j$ commits. Otherwise $T_j$ may commit using data that is later rolled back, and committed work cannot be undone.
- **Cascadeless (avoids cascading aborts):** a transaction reads only values written by **committed** transactions. Then one abort never forces others to abort.
- **Strict:** no transaction reads **or overwrites** an item written by an uncommitted transaction. Undoing an abort is then just restoring old values from the log.

Each class lies inside the one before: strict ⊂ cascadeless ⊂ recoverable.

### Worked example 5 (easy to medium): classify each

| Schedule | Class | Reason |
|---|---|---|
| $w_1(A)\ r_2(A)\ c_2\ c_1$ | not recoverable | T2 read T1's write and committed first |
| $w_1(A)\ r_2(A)\ c_1\ c_2$ | recoverable, not cascadeless | the read is dirty, but commits are in the right order |
| $w_1(A)\ w_2(A)\ c_1\ c_2$ | cascadeless, not strict | no dirty reads, but T2 overwrote uncommitted A |
| $w_1(A)\ c_1\ r_2(A)\ w_2(A)\ c_2$ | strict | T2 touches A only after T1 commits |

```figure Two separate ways of grading schedules. Left: each kind of schedule lies inside the next by serialisability. Right: each lies inside the next by how safely aborts can be handled. A schedule has a place in both pictures.
<svg viewBox="0 0 560 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Left: nested boxes all schedules, view serialisable, conflict serialisable, two-phase locking, serial. Right: nested boxes all schedules, recoverable, cascadeless, strict.">
<rect width="560" height="260" fill="#f7f8fe"/>
<g font-family="sans-serif" font-size="13" fill="#1b2160">
<rect x="15" y="15" width="255" height="230" rx="14" fill="#fff" stroke="#64748b" stroke-width="1.5"/>
<rect x="30" y="45" width="225" height="190" rx="12" fill="#eef1ff" stroke="#7c3aed" stroke-width="1.5"/>
<rect x="45" y="75" width="195" height="150" rx="10" fill="#dfe5ff" stroke="#2a3bd1" stroke-width="1.5"/>
<rect x="60" y="105" width="165" height="110" rx="10" fill="#c9d2ff" stroke="#2a3bd1" stroke-width="1.5"/>
<rect x="85" y="160" width="115" height="44" rx="8" fill="#2a3bd1"/>
<text x="25" y="35">all schedules</text>
<text x="40" y="65" fill="#7c3aed" font-weight="bold">view serialisable</text>
<text x="55" y="95" fill="#2a3bd1" font-weight="bold">conflict serialisable</text>
<text x="70" y="125" fill="#1b2160">possible under 2PL</text>
<text x="142" y="187" fill="#fff" text-anchor="middle" font-weight="bold">serial</text>
<rect x="290" y="15" width="255" height="230" rx="14" fill="#fff" stroke="#64748b" stroke-width="1.5"/>
<rect x="305" y="50" width="225" height="185" rx="12" fill="#fff3e6" stroke="#b7791f" stroke-width="1.5"/>
<rect x="320" y="90" width="195" height="135" rx="10" fill="#ffe4dc" stroke="#e8553a" stroke-width="1.5"/>
<rect x="335" y="130" width="165" height="85" rx="10" fill="#e8553a"/>
<text x="300" y="35">all schedules</text>
<text x="315" y="72" fill="#b7791f" font-weight="bold">recoverable</text>
<text x="330" y="112" fill="#c2410c" font-weight="bold">cascadeless</text>
<text x="417" y="168" fill="#fff" text-anchor="middle" font-weight="bold">strict</text>
<text x="417" y="190" fill="#fff" text-anchor="middle">(strict 2PL gives these)</text>
</g></svg>
```

## Locking and two-phase locking

The most common way to allow only serialisable schedules is **locking**. Before reading an item a transaction takes a **shared (S)** lock; before writing, an **exclusive (X)** lock. A request waits if it is incompatible with a lock another transaction holds:

| Held \ Requested | S | X |
|---|---|---|
| **S** | granted | wait |
| **X** | wait | wait |

Locks alone are not enough. If T1 locks A, writes it, unlocks, then later locks B, another transaction can slip in between and see a mix of states. The fix is a rule on *when* locks may be released.

> **Two-phase locking (2PL):** each transaction has a **growing phase**, in which it only acquires locks, followed by a **shrinking phase**, in which it only releases them. Once it releases any lock, it may never acquire another.

**2PL guarantees conflict serialisability.** The moment a transaction acquires its last lock is its **lock point**. If $T_i \to T_j$ is an edge, $T_j$ had to wait for a lock $T_i$ released, and $T_i$ had passed its lock point by then; so edges always point from earlier lock points to later ones, and a cycle is impossible. The equivalent serial order is the order of lock points.

The converse is false: some conflict serialisable schedules cannot be produced by 2PL. For instance $r_1(A)\ w_2(A)\ w_3(B)\ w_1(B)$ has edges $T_3 \to T_1 \to T_2$, so it is conflict serialisable. Under 2PL, T1 must release A before $w_2(A)$, so it must already hold its X lock on B (no acquiring after releasing); but then $w_3(B)$ could not happen before $w_1(B)$. So 2PL cannot produce it.

### Variants

- **Basic 2PL** can still give cascading aborts: T1 may release an X lock in its shrinking phase, T2 reads the item, then T1 aborts.
- **Strict 2PL:** hold all **X locks until commit or abort**. Schedules are then strict (and so cascadeless and recoverable). This is what most databases implement.
- **Rigorous 2PL:** hold **all** locks until the end. The serial order is then simply the commit order.
- **Conservative (static) 2PL:** acquire every lock before starting. No deadlocks, but you must know the read and write sets in advance.

### Deadlock

Under 2PL, T1 holds X(A) and wants B while T2 holds X(B) and wants A: each waits for the other forever. A **wait-for graph** (edge $T_i \to T_j$ if $T_i$ waits for a lock held by $T_j$) has a cycle exactly when there is a deadlock; the system can detect it and abort a victim. Or it can prevent deadlocks using timestamps (smaller timestamp = older):

| Older wants a lock held by younger | Younger wants a lock held by older |
|---|---|
| **Wait-die:** older waits | **Wait-die:** younger dies (aborts) |
| **Wound-wait:** older wounds (aborts) younger | **Wound-wait:** younger waits |

In both, an aborted transaction restarts with its **original** timestamp, so it eventually becomes the oldest and cannot starve. In wait-die only older transactions ever wait; in wound-wait only younger ones do.

## Timestamp ordering

Instead of locks, give each transaction a timestamp $TS(T)$ when it starts, and insist that the schedule be equivalent to the serial schedule **in timestamp order**. Each item X keeps $RTS(X)$ and $WTS(X)$, the largest timestamps of any transaction that has read or written it.

**T wants to read X:**

- if $TS(T) < WTS(X)$: a younger transaction already overwrote X. T would read a value from "its future": **abort T** (restart it with a new timestamp).
- otherwise read, and set $RTS(X) = \max(RTS(X), TS(T))$.

**T wants to write X:**

- if $TS(T) < RTS(X)$: a younger transaction already read the old value; writing now would change history. **Abort T**.
- if $TS(T) < WTS(X)$: a younger transaction already wrote X. **Abort T** under basic timestamp ordering.
- otherwise write, and set $WTS(X) = TS(T)$.

**Thomas write rule:** in the second write case, instead of aborting, simply **ignore** the write. It is obsolete: in timestamp order it would have been overwritten anyway. This allows some view serialisable schedules that are not conflict serialisable.

Properties: timestamp ordering gives conflict serialisable schedules and is **deadlock-free** (nobody waits), but a long transaction can be aborted again and again (starvation), and the basic protocol does not by itself guarantee recoverable schedules.

### Worked example 6 (GATE style): trace the protocol

$TS(T_1) = 5$, $TS(T_2) = 10$, $TS(T_3) = 15$; all timestamps of A and B start at 0. Operations arrive in this order:

1. $r_1(A)$: $5 \ge WTS(A) = 0$, allowed. $RTS(A) = 5$.
2. $r_2(A)$: allowed. $RTS(A) = 10$.
3. $w_2(A)$: $10 \ge RTS(A) = 10$ and $10 \ge WTS(A) = 0$, allowed. $WTS(A) = 10$.
4. $r_3(B)$: allowed. $RTS(B) = 15$.
5. $w_1(B)$: $5 < RTS(B) = 15$. A younger transaction has already read B. **T1 is aborted.**
6. $w_3(A)$: $15 \ge 10$ on both tests, allowed. $WTS(A) = 15$.

Thomas's rule would not have saved T1 at step 5, because it only forgives the "younger wrote it" case, not "younger read it". It does matter here: with $TS(T_1) = 5$ and $TS(T_2) = 10$, the sequence $r_1(A)\ w_2(A)\ w_1(A)$ aborts T1 under basic timestamp ordering, but under Thomas's rule the last write is just skipped.

## Isolation levels in SQL

Full serialisability costs throughput, so SQL lets a transaction ask for less. The standard defines four levels by which anomalies they allow:

| Level | Dirty read | Unrepeatable read | Phantom |
|---|---|---|---|
| Read uncommitted | possible | possible | possible |
| Read committed | no | possible | possible |
| Repeatable read | no | no | possible |
| Serializable | no | no | no |

Real systems implement these in different ways (several use multiversion schemes, where readers see a snapshot), and their default level differs, so check the documentation of the system you use.

## Shortcuts and traps

- **Build the precedence graph item by item.** For each item, list its operations in order, and draw an edge only for pairs where at least one is a write. Two reads never conflict.
- **Edges go from earlier to later.** Writing them backwards gives the reverse serial order.
- **Cycle but no blind write means not view serialisable either.** Only hunt for view equivalence when there is a write not preceded by a read of the same item in the same transaction.
- **Serial order from a graph** is any topological order; if the question asks "how many serial schedules is it equivalent to", count the topological orders.
- **Recoverable is about commit order, cascadeless about reads, strict about reads and writes.** A schedule with no commits written is usually judged as if each transaction commits right after its last operation; read the question.
- **2PL ⇒ conflict serialisable, not the other way.** And 2PL does not prevent deadlock or cascading aborts; strict 2PL removes cascading aborts, conservative 2PL removes deadlock.
- **Wait-die vs wound-wait:** in both names, the first word is what the **older** transaction does.
- **Timestamp ordering aborts, it never waits.** So no deadlock, but possible starvation. Thomas's rule only ignores obsolete writes; a write after a younger read still aborts.
- **Counting interleavings** of transactions with $n_1, n_2, \dots$ operations: $\frac{(n_1 + n_2 + \cdots)!}{n_1!\, n_2! \cdots}$. Serial schedules of $k$ transactions: $k!$.

The data structures these transactions update are in [indexing and B+ trees](/lessons/indexing-b-plus-trees), and the tables themselves in [normal forms](/lessons/normal-forms) and [relational algebra and SQL](/lessons/relational-algebra-and-sql).

## Test yourself

<details><summary>1. Is the schedule r1(A) r2(A) w1(A) w2(A) conflict serialisable? Is it view serialisable?</summary>

$r_1(A)$ before $w_2(A)$ gives $T_1 \to T_2$; $r_2(A)$ before $w_1(A)$ gives $T_2 \to T_1$. A cycle, so **not conflict serialisable**. There are no blind writes (each writer read A first), so it is **not view serialisable** either. This is the lost update.
</details>

<details><summary>2. Is r1(A) w2(A) w1(A) w3(A) view serialisable? If so, to which serial order?</summary>

Yes. T1 must read the initial A, so it goes first; T3 makes the final write, so it goes last: **T1, T2, T3**. It is not conflict serialisable ($T_1 \leftrightarrow T_2$ cycle); the blind writes are what make the difference.
</details>

<details><summary>3. Classify w1(A) r2(A) w2(B) c1 c2.</summary>

T2 reads A written by uncommitted T1, so it is **not cascadeless**. T1 commits before T2, so it **is recoverable**.
</details>

<details><summary>4. How many interleavings do two transactions of 3 operations each have, and how many serial schedules?</summary>

$\binom{6}{3} = $ **20** interleavings, of which **2** are serial.
</details>

<details><summary>5. Under wound-wait, T5 (older, timestamp 5) requests a lock held by T9 (timestamp 9). What happens? And under wait-die?</summary>

Wound-wait: the older T5 **wounds** T9, which is aborted and later restarted with timestamp 9. Wait-die: the older T5 **waits**.
</details>

<details><summary>6. With TS(T1) = 10 and TS(T2) = 20, the operations arrive as r2(X) then w1(X). What does basic timestamp ordering do? Would the Thomas write rule change it?</summary>

$RTS(X) = 20$ after the read. For $w_1(X)$, $10 < RTS(X)$, so **T1 is aborted**. Thomas's rule does **not** help: it only ignores a write when a younger transaction has *written* X, not when one has read it.
</details>

<details><summary>7. Why does two-phase locking guarantee that the precedence graph has no cycle?</summary>

If there is an edge $T_i \to T_j$, then $T_j$ had to wait for a conflicting lock that $T_i$ released, and $T_i$ releases locks only after its lock point; $T_j$ gets that lock no later than its own lock point. So $T_i$'s lock point is earlier than $T_j$'s. Along a cycle the lock points would have to keep getting strictly earlier and return to the start, which is impossible. **The serial order is the order of lock points.**
</details>
