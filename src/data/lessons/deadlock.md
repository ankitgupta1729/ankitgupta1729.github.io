---
slug: deadlock
title: Deadlock: conditions, resource graphs, prevention, the banker's algorithm and detection
subject: Operating systems
unit: Operating systems
exams: gate, iiith
level: Beginner to exam level
summary: Recognise a deadlock from its four conditions and from a resource allocation graph, prevent it by breaking a condition, avoid it with the banker's algorithm, detect it and recover, and solve the minimum-resources numericals that GATE sets.
refs:
  - OSTEP: Operating Systems, Three Easy Pieces (free book), chapter on common concurrency problems | https://pages.cs.wisc.edu/~remzi/OSTEP/threads-bugs.pdf
  - NPTEL: Operating System Fundamentals (IIT Kharagpur) | https://nptel.ac.in/courses/106105214
  - E. G. Coffman, M. J. Elphick, A. Shoshani (1971), System Deadlocks, ACM Computing Surveys | https://dl.acm.org/doi/10.1145/356586.356588
  - Wikipedia: Banker's algorithm | https://en.wikipedia.org/wiki/Banker%27s_algorithm
  - Wikipedia: Deadlock | https://en.wikipedia.org/wiki/Deadlock_(computer_science)
---

## Two locks, two threads, no way forward

A bank transfer moves money between two accounts, so it locks both:

```text
transfer(from, to, amount):
    lock(from)
    lock(to)
    from.balance -= amount
    to.balance   += amount
    unlock(to)
    unlock(from)
```

Thread 1 runs `transfer(A, B, 100)` while thread 2 runs `transfer(B, A, 50)`. Thread 1 locks A; thread 2 locks B; thread 1 now waits for B, which thread 2 holds; thread 2 waits for A, which thread 1 holds. Nothing in the program will ever change that. Both threads sleep for ever, and so does every other thread that later needs A or B.

That is a **deadlock**: a set of processes, each waiting for something that only another process in the set can provide. It is different from slowness, and different from starvation:

- **Starvation**: a process waits indefinitely because others keep being preferred, but the system as a whole keeps moving.
- **Livelock**: processes keep changing state in response to each other (two people stepping aside in a corridor, again and again) without any of them making progress.
- **Deadlock**: no process in the set can do anything at all.

The fix for the transfer is easy once you see it: always lock the account with the smaller number first. Why that works is the subject of this lesson. The locks and semaphores themselves are in [the synchronisation lesson](/lessons/synchronisation).

## The four conditions

Coffman and colleagues showed in 1971 that a deadlock can happen only if **all four** of these hold at once:

1. **Mutual exclusion**: at least one resource can be held by only one process at a time.
2. **Hold and wait**: a process holds at least one resource while waiting for another.
3. **No preemption**: a resource cannot be taken away; the holder must release it voluntarily.
4. **Circular wait**: there is a cycle $P_0 \to P_1 \to \dots \to P_k \to P_0$, where each waits for a resource held by the next.

The transfer example has all four: locks are exclusive, each thread holds one lock while waiting for the other, nobody can snatch a lock, and the two threads wait for each other in a circle. Break any one condition and deadlock becomes impossible; that is the whole idea of prevention.

## Resource allocation graphs

A **resource allocation graph** draws the state of the system:

- a circle for each process, a box for each resource type with one dot per instance;
- a **request edge** $P \to R$: $P$ is waiting for an instance of $R$;
- an **assignment edge** $R \to P$: an instance of $R$ is held by $P$ (drawn from a dot).

```figure Left: one instance of each resource and a cycle, so P1 and P2 are deadlocked. Right: a cycle P1 → R1 → P3 → R2 → P1 exists, but R1 and R2 have two instances each, and P2 and P4 can finish and free one of each, so there is no deadlock.
<svg viewBox="0 0 560 290" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Two resource allocation graphs, one with single-instance resources in a cycle and deadlock, one with two-instance resources where a cycle exists without deadlock">
<rect width="560" height="290" fill="#f7f8fe"/>
<defs><marker id="ra" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 z" fill="#1b2160"/></marker><marker id="rr" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 z" fill="#e8553a"/></marker></defs>
<g font-family="sans-serif" font-size="13" fill="#1b2160" text-anchor="middle">
<text x="135" y="24" font-weight="bold">deadlock</text><text x="420" y="24" font-weight="bold">cycle, but no deadlock</text>
<line x1="275" y1="34" x2="275" y2="236" stroke="#cbd5e1"/>
<rect x="95" y="40" width="80" height="40" fill="#fff" stroke="#1b2160" stroke-width="2"/><text x="86" y="65" font-size="12" text-anchor="end">R1</text><circle cx="135" cy="60" r="5" fill="#1b2160"/>
<rect x="95" y="190" width="80" height="40" fill="#fff" stroke="#1b2160" stroke-width="2"/><text x="135" y="246" font-size="12">R2</text><circle cx="135" cy="210" r="5" fill="#1b2160"/>
<circle cx="40" cy="135" r="22" fill="#dfe5ff" stroke="#2a3bd1" stroke-width="2"/><text x="40" y="140">P1</text>
<circle cx="230" cy="135" r="22" fill="#dfe5ff" stroke="#2a3bd1" stroke-width="2"/><text x="230" y="140">P2</text>
<line x1="130" y1="64" x2="56" y2="118" stroke="#1b2160" stroke-width="2" marker-end="url(#ra)"/>
<line x1="54" y1="153" x2="100" y2="190" stroke="#e8553a" stroke-width="2" stroke-dasharray="6 4" marker-end="url(#rr)"/>
<line x1="140" y1="206" x2="214" y2="152" stroke="#1b2160" stroke-width="2" marker-end="url(#ra)"/>
<line x1="216" y1="117" x2="170" y2="80" stroke="#e8553a" stroke-width="2" stroke-dasharray="6 4" marker-end="url(#rr)"/>
<rect x="330" y="40" width="80" height="40" fill="#fff" stroke="#1b2160" stroke-width="2"/><text x="321" y="65" font-size="12" text-anchor="end">R1</text><circle cx="355" cy="60" r="5" fill="#1b2160"/><circle cx="385" cy="60" r="5" fill="#1b2160"/>
<rect x="430" y="190" width="80" height="40" fill="#fff" stroke="#1b2160" stroke-width="2"/><text x="470" y="246" font-size="12">R2</text><circle cx="455" cy="210" r="5" fill="#1b2160"/><circle cx="485" cy="210" r="5" fill="#1b2160"/>
<circle cx="310" cy="160" r="22" fill="#dfe5ff" stroke="#2a3bd1" stroke-width="2"/><text x="310" y="165">P1</text>
<circle cx="500" cy="60" r="22" fill="#dcfce7" stroke="#15803d" stroke-width="2"/><text x="500" y="65">P2</text>
<circle cx="520" cy="130" r="22" fill="#dfe5ff" stroke="#2a3bd1" stroke-width="2"/><text x="520" y="135">P3</text>
<circle cx="350" cy="235" r="22" fill="#dcfce7" stroke="#15803d" stroke-width="2"/><text x="350" y="240">P4</text>
<line x1="314" y1="138" x2="338" y2="84" stroke="#e8553a" stroke-width="2" stroke-dasharray="6 4" marker-end="url(#rr)"/>
<line x1="390" y1="60" x2="474" y2="60" stroke="#1b2160" stroke-width="2" marker-end="url(#ra)"/>
<line x1="360" y1="64" x2="500" y2="118" stroke="#1b2160" stroke-width="2" marker-end="url(#ra)"/>
<line x1="514" y1="152" x2="494" y2="186" stroke="#e8553a" stroke-width="2" stroke-dasharray="6 4" marker-end="url(#rr)"/>
<line x1="450" y1="210" x2="332" y2="168" stroke="#1b2160" stroke-width="2" marker-end="url(#ra)"/>
<line x1="480" y1="214" x2="372" y2="235" stroke="#1b2160" stroke-width="2" marker-end="url(#ra)"/>
<text x="280" y="282" font-size="12" fill="#64748b">solid: assignment (resource held by process) · dashed: request (process waits)</text>
</g></svg>
```

How to read the graph:

- **No cycle: no deadlock.** Always.
- **Cycle, and every resource in it has one instance: deadlock.** The cycle is the circular wait.
- **Cycle with multi-instance resources: maybe.** The cycle is necessary but not sufficient. In the right-hand graph, P2 and P4 are not waiting for anything; when they finish, an instance of R1 goes to P1 and an instance of R2 goes to P3, and everyone completes.

With single-instance resources, we can shrink the graph to a **wait-for graph**: remove the resource boxes and draw $P_i \to P_j$ when $P_i$ waits for a resource that $P_j$ holds. Deadlock exists exactly when the wait-for graph has a cycle, which a depth-first search finds in $O(n^2)$ time for $n$ processes.

## Four ways to deal with deadlock

| Strategy | Idea | Cost |
|---|---|---|
| Prevention | design the system so one of the four conditions can never hold | often wastes resources or is impractical |
| Avoidance | decide at each request whether granting it could lead to deadlock (banker's algorithm) | needs every process's maximum demand in advance |
| Detection and recovery | let deadlocks happen, find them, break them | detection time, lost work on recovery |
| Ignore it | assume deadlocks are rare and let the user restart | nothing, until it happens |

The last one, sometimes called the **ostrich approach**, is what general-purpose systems such as Linux and Windows mostly do for application locks, leaving it to programmers. Databases, by contrast, detect deadlocks between transactions and abort one.

## Prevention: break one condition

**Mutual exclusion.** Make resources shareable where possible: read-only files need no exclusive lock. Some resources (a printer, a mutex) are inherently exclusive, so this rarely helps on its own. Spooling (all print jobs go to a disk queue read by one printer process) is the classic example of removing exclusive access.

**Hold and wait.** Either a process requests **all** its resources at once before starting, or it may request resources only when it holds **none**. Both work, but resources sit idle while held unused, and a process needing many popular resources may **starve**.

**No preemption.** If a process holding resources requests one that is not available, it must release everything it holds and try again later. This works for resources whose state can be saved and restored (CPU registers, memory pages), not for printers or locks in the middle of an update.

**Circular wait.** Number every resource type, and require each process to request resources in **increasing order** of number. A cycle would need some process to hold a higher-numbered resource while waiting for a lower one, which the rule forbids.

**Proof.** Suppose there were a cycle $P_0 \to P_1 \to \dots \to P_k \to P_0$, where $P_i$ waits for resource $R_i$ held by $P_{i+1}$. $P_{i+1}$ holds $R_i$ and is waiting for $R_{i+1}$, so by the rule $\text{num}(R_i) < \text{num}(R_{i+1})$. Going round the cycle gives $\text{num}(R_0) < \text{num}(R_1) < \dots < \text{num}(R_k) < \text{num}(R_0)$, which is impossible.

Resource ordering is the most practical prevention technique and is exactly the fix for the bank transfer: lock the lower-numbered account first.

## Avoidance: safe states and the banker's algorithm

Avoidance needs each process to declare its **maximum** demand for each resource type in advance. The system then grants a request only if the resulting state is **safe**.

A state is **safe** if there is some order of the processes, a **safe sequence** $\langle P_{a}, P_{b}, \dots \rangle$, such that each process in turn can get everything it might still need from the free resources plus what all earlier processes in the sequence will have released. Safe means "the system can certainly finish everyone, if it schedules carefully". An **unsafe** state is not necessarily deadlocked; it only means the system can no longer guarantee to avoid deadlock if processes ask for their full maximum.

### The data

For $n$ processes and $m$ resource types:

- **Available** $[m]$: free instances of each type.
- **Max** $[n][m]$: the declared maximum demand.
- **Allocation** $[n][m]$: what each process holds now.
- **Need** $=$ Max $-$ Allocation: what each may still request.

### The safety algorithm

1. Work $\leftarrow$ Available; mark every process unfinished.
2. Find an unfinished process $P_i$ with Need$_i \le$ Work (component by component). If none, go to step 4.
3. Pretend $P_i$ runs to completion: Work $\leftarrow$ Work $+$ Allocation$_i$, mark it finished, go to step 2.
4. The state is safe if every process is finished.

It takes $O(m n^2)$ time.

### Worked example

Five processes share resource types A, B, C with 9, 6 and 7 instances.

| Process | Allocation (A B C) | Max (A B C) | Need (A B C) |
|---|---|---|---|
| P0 | 1 1 2 | 4 3 3 | 3 2 1 |
| P1 | 2 0 1 | 3 2 2 | 1 2 1 |
| P2 | 3 1 1 | 3 3 4 | 0 2 3 |
| P3 | 0 2 0 | 1 2 1 | 1 0 1 |
| P4 | 1 1 1 | 6 3 3 | 5 2 2 |

**Available** $= (9,6,7) - (7,5,5) = (2,1,2)$.

Run the safety algorithm, scanning P0 to P4 each time and taking the first that fits:

1. Work $= (2,1,2)$. P0 needs $(3,2,1)$: no. P1 needs $(1,2,1)$: no (B). P2 needs $(0,2,3)$: no. **P3** needs $(1,0,1)$: yes. Work $= (2,1,2) + (0,2,0) = (2,3,2)$.
2. **P1** $(1,2,1) \le (2,3,2)$: yes. Work $= (4,3,3)$.
3. **P0** $(3,2,1) \le (4,3,3)$: yes. Work $= (5,4,5)$.
4. **P2** $(0,2,3) \le (5,4,5)$: yes. Work $= (8,5,6)$.
5. **P4** $(5,2,2) \le (8,5,6)$: yes. Work $= (9,6,7)$, all resources back.

The state is **safe**, with safe sequence **⟨P3, P1, P0, P2, P4⟩**. (Other safe sequences exist; any one is enough.)

```figure The safety check as it runs: free resources (Work) grow each time a process finishes and returns what it held. The check succeeds because at every step some unfinished process's need fits.
<svg viewBox="0 0 560 250" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Banker safety check: Work grows from (2,1,2) to (9,6,7) as P3, P1, P0, P2 and P4 finish in turn; each process runs only when its need fits in Work">
<rect width="560" height="250" fill="#f7f8fe"/>
<defs><marker id="bk" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 z" fill="#1b2160"/></marker></defs>
<g font-family="sans-serif" font-size="13" fill="#1b2160" text-anchor="middle">
<rect x="40" y="142" width="16" height="28" fill="#2a3bd1"/>
<text x="48" y="138" font-size="12">2</text>
<rect x="58" y="156" width="16" height="14" fill="#15803d"/>
<text x="66" y="152" font-size="12">1</text>
<rect x="76" y="142" width="16" height="28" fill="#e8553a"/>
<text x="84" y="138" font-size="12">2</text>
<text x="66" y="188" font-weight="bold">start</text>
<text x="66" y="208" font-size="12" fill="#64748b">next: P3</text><text x="66" y="224" font-size="12" fill="#64748b">need 1,0,1</text>
<rect x="124" y="142" width="16" height="28" fill="#2a3bd1"/>
<text x="132" y="138" font-size="12">2</text>
<rect x="142" y="128" width="16" height="42" fill="#15803d"/>
<text x="150" y="124" font-size="12">3</text>
<rect x="160" y="142" width="16" height="28" fill="#e8553a"/>
<text x="168" y="138" font-size="12">2</text>
<text x="150" y="188" font-weight="bold">P3 done</text>
<text x="150" y="208" font-size="12" fill="#64748b">next: P1</text><text x="150" y="224" font-size="12" fill="#64748b">need 1,2,1</text>
<rect x="208" y="114" width="16" height="56" fill="#2a3bd1"/>
<text x="216" y="110" font-size="12">4</text>
<rect x="226" y="128" width="16" height="42" fill="#15803d"/>
<text x="234" y="124" font-size="12">3</text>
<rect x="244" y="128" width="16" height="42" fill="#e8553a"/>
<text x="252" y="124" font-size="12">3</text>
<text x="234" y="188" font-weight="bold">P1 done</text>
<text x="234" y="208" font-size="12" fill="#64748b">next: P0</text><text x="234" y="224" font-size="12" fill="#64748b">need 3,2,1</text>
<rect x="292" y="100" width="16" height="70" fill="#2a3bd1"/>
<text x="300" y="96" font-size="12">5</text>
<rect x="310" y="114" width="16" height="56" fill="#15803d"/>
<text x="318" y="110" font-size="12">4</text>
<rect x="328" y="100" width="16" height="70" fill="#e8553a"/>
<text x="336" y="96" font-size="12">5</text>
<text x="318" y="188" font-weight="bold">P0 done</text>
<text x="318" y="208" font-size="12" fill="#64748b">next: P2</text><text x="318" y="224" font-size="12" fill="#64748b">need 0,2,3</text>
<rect x="376" y="58" width="16" height="112" fill="#2a3bd1"/>
<text x="384" y="54" font-size="12">8</text>
<rect x="394" y="100" width="16" height="70" fill="#15803d"/>
<text x="402" y="96" font-size="12">5</text>
<rect x="412" y="86" width="16" height="84" fill="#e8553a"/>
<text x="420" y="82" font-size="12">6</text>
<text x="402" y="188" font-weight="bold">P2 done</text>
<text x="402" y="208" font-size="12" fill="#64748b">next: P4</text><text x="402" y="224" font-size="12" fill="#64748b">need 5,2,2</text>
<rect x="460" y="44" width="16" height="126" fill="#2a3bd1"/>
<text x="468" y="40" font-size="12">9</text>
<rect x="478" y="86" width="16" height="84" fill="#15803d"/>
<text x="486" y="82" font-size="12">6</text>
<rect x="496" y="72" width="16" height="98" fill="#e8553a"/>
<text x="504" y="68" font-size="12">7</text>
<text x="486" y="188" font-weight="bold">P4 done</text>
<text x="280" y="22">Work = free resources (A, B, C) after each process finishes and returns what it held</text>
<rect x="160" y="234" width="12" height="10" fill="#2a3bd1"/><text x="190" y="243">A</text><rect x="240" y="234" width="12" height="10" fill="#15803d"/><text x="270" y="243">B</text><rect x="320" y="234" width="12" height="10" fill="#e8553a"/><text x="350" y="243">C</text>
</g></svg>
```

### The resource-request algorithm

When $P_i$ requests a vector Request$_i$:

1. If Request$_i >$ Need$_i$: error, it asked for more than it declared.
2. If Request$_i >$ Available: $P_i$ must wait, the resources are not there.
3. Otherwise, **pretend** to grant it: Available $-=$ Request$_i$, Allocation$_i$ $+=$ Request$_i$, Need$_i$ $-=$ Request$_i$. Run the safety algorithm. If safe, grant it; if unsafe, undo and make $P_i$ wait.

**Request 1:** P1 asks for $(1,0,1)$. It is within Need$_1 = (1,2,1)$ and within Available $(2,1,2)$. Pretend: Available $= (1,1,1)$, Need$_1 = (0,2,0)$, Allocation$_1 = (3,0,2)$. Safety: P3 fits ($(1,0,1) \le (1,1,1)$), Work $= (1,3,1)$; P1 fits ($(0,2,0)$), Work $= (4,3,3)$; then P0, P2, P4 as before. **Safe, so grant it.**

**Request 2:** instead, P4 asks for $(2,1,1)$. Within Need$_4 = (5,2,2)$ and within Available $(2,1,2)$. Pretend: Available $= (0,0,1)$. Now no process's need fits: P3 needs $(1,0,1)$ but only $(0,0,1)$ is free, and every other need asks for A or B. **Unsafe: P4 must wait**, even though the resources are physically free.

```python
import numpy as np

def safe_sequence(avail, alloc, need):
    work, done, seq = avail.copy(), [False] * len(alloc), []
    while True:
        for i in range(len(alloc)):
            if not done[i] and (need[i] <= work).all():
                work, done[i] = work + alloc[i], True
                seq.append(f"P{i}")
                break
        else:
            return seq if all(done) else None

total = np.array([9, 6, 7])
alloc = np.array([[1, 1, 2], [2, 0, 1], [3, 1, 1], [0, 2, 0], [1, 1, 1]])
maxd  = np.array([[4, 3, 3], [3, 2, 2], [3, 3, 4], [1, 2, 1], [6, 3, 3]])
need, avail = maxd - alloc, total - alloc.sum(axis=0)
print(avail, safe_sequence(avail, alloc, need))      # [2 1 2] ['P3', 'P1', 'P0', 'P2', 'P4']

def try_request(p, req):
    req = np.array(req)
    a, al, n = avail - req, alloc.copy(), need.copy()
    al[p] += req; n[p] -= req
    return safe_sequence(a, al, n)

print(try_request(1, [1, 0, 1]))   # a safe sequence: grant
print(try_request(4, [2, 1, 1]))   # None: unsafe, P4 waits
```

With a single resource type, the banker's algorithm is easy to run in your head. With single-instance resources, avoidance can instead use a **claim edge** in the resource allocation graph (a dashed $P \to R$ meaning "may request later"), and grant a request only if turning it into an assignment edge creates no cycle.

## Detection and recovery

If we neither prevent nor avoid, we can let the system run and periodically look for deadlock.

**Single instance of each resource:** look for a cycle in the wait-for graph.

**Several instances:** use an algorithm shaped exactly like the safety check, but with each process's **current request** in place of its Need. A process that is not waiting for anything, or whose request fits in Work, is assumed to finish and release everything. Processes left unfinished at the end **are deadlocked**.

The difference matters: avoidance asks "could things go wrong if everyone asks for their maximum?"; detection asks "given what people are asking for right now, are some of them stuck?".

**Worked example.** Resources A, B, C have 4, 2 and 3 instances.

| Process | Allocation | Current request |
|---|---|---|
| P0 | 1 0 1 | 0 0 1 |
| P1 | 2 1 0 | 0 1 1 |
| P2 | 0 1 1 | 1 0 0 |
| P3 | 1 0 0 | 1 1 0 |

Available $= (4,2,3) - (4,2,2) = (0,0,1)$.

1. P0's request $(0,0,1)$ fits. Work $= (0,0,1) + (1,0,1) = (1,0,2)$.
2. P1 wants B: no. P2's request $(1,0,0)$ fits. Work $= (1,1,3)$.
3. P1 $(0,1,1)$ fits. Work $= (3,2,3)$.
4. P3 $(1,1,0)$ fits. Work $= (4,2,3)$.

Everyone finishes: **no deadlock**. Now change P2's request to $(2,0,0)$. After P0, Work $= (1,0,2)$: P1 needs a B, P2 needs two A's, P3 needs a B. Nothing fits, so **P1, P2 and P3 are deadlocked**.

**How often to run detection?** Running it on every request that cannot be granted finds deadlocks immediately and identifies the process that closed the cycle, but costs a lot. Running it every few minutes, or when CPU use drops suspiciously, is cheaper.

**Recovery** breaks the deadlock by force:

- **Terminate processes**: abort all deadlocked processes (simple, loses much work), or abort one at a time and rerun detection after each (slower, loses less).
- **Preempt resources**: take resources from a **victim**, **roll it back** to a safe checkpoint, and restart it later. To avoid starving one unlucky process, count how often each has been chosen and include that in the cost.

The victim is chosen by cost: priority, how long it has run and has left, how many resources it holds, how many more it needs.

## Numericals: how many resources rule out deadlock?

**The question.** $n$ processes share $R$ identical instances of a resource. Each needs at most $k$ instances to finish. What is the smallest $R$ that guarantees no deadlock?

**Reasoning.** The worst case is every process holding $k - 1$ instances and waiting for one more: that uses $n(k-1)$ instances, and if none are left over, everyone waits for ever. One extra instance lets some process finish and release its $k$, which then lets others finish. So

$$R_{\min} = n(k-1) + 1.$$

More generally, if process $i$ needs at most $m_i$ instances, deadlock is impossible exactly when

$$\sum_{i=1}^{n} (m_i - 1) < R, \quad\text{that is}\quad \sum_{i=1}^{n} m_i < R + n.$$

**Worked example 1.** 3 processes each need up to 4 tape drives. Minimum number of drives for guaranteed freedom from deadlock? $3 \times 3 + 1 = $ **10**. With 9 drives, all three can hold 3 and wait.

**Worked example 2.** A system has 6 printers, and every process needs 2 at most. What is the largest number of processes that can never deadlock? Need $n(2-1) + 1 \le 6$, so $n \le $ **5**. With 6 processes, each could hold one printer and wait for a second.

**Worked example 3.** Processes need at most 3, 4 and 5 units. Smallest $R$? $\sum (m_i - 1) = 2 + 3 + 4 = 9$, so $R \ge $ **10**.

## Shortcuts and traps

- **All four conditions are necessary.** "Deadlock has occurred" implies all four hold; four holding does not by itself imply deadlock (it is sufficient only with single-instance resources and a cycle).
- **Cycle in the graph: deadlock only if each resource on it has a single instance.** No cycle: never a deadlock.
- **Unsafe is not deadlocked.** It only means deadlock can no longer be ruled out.
- **Banker's: compute Need first** (Max − Allocation), and Available from the total minus the column sums.
- **A request that fits in Available can still be refused** if granting it leaves an unsafe state.
- **Detection uses current requests; avoidance uses Need.** Same loop, different matrix.
- **Minimum resources: $n(k-1) + 1$.** For different maxima, $\sum (m_i - 1) + 1$.
- **Resource ordering breaks circular wait**, holding everything at once breaks hold and wait, release-on-block breaks no preemption.
- **Starvation is not deadlock.** Prevention schemes can cause starvation even while ruling out deadlock.

## Test yourself

<details><summary>1. A system has 4 processes, each needing at most 3 instances of a resource. What is the minimum number of instances that guarantees no deadlock?</summary>

$4 \times (3 - 1) + 1 = $ **9**.
</details>

<details><summary>2. A resource allocation graph has a cycle through processes P1 and P2 and resources R1 and R2. R1 has 1 instance and R2 has 3. Is there definitely a deadlock?</summary>

**Not necessarily.** R2 has more than one instance; if another holder of R2 outside the cycle can finish, it frees an instance and the cycle can break. A cycle guarantees deadlock only when every resource on it has a single instance.
</details>

<details><summary>3. In the banker's example of this lesson, can P0's request for (0, 1, 0) be granted at once?</summary>

It fits Need$_0 = (3,2,1)$ and Available $(2,1,2)$. After pretending: Available $(2,0,2)$, Need$_0 = (3,1,1)$. P3 needs $(1,0,1)$: fits, Work $= (2,2,2)$; P1 $(1,2,1)$ fits, Work $= (4,2,3)$; P0 $(3,1,1)$ fits, Work $= (5,4,5)$; then P2 and P4. **Safe: grant it.**
</details>

<details><summary>4. Which condition does each scheme break: requesting all resources at start; numbering resources and requesting in order; taking resources from a blocked process?</summary>

**Hold and wait; circular wait; no preemption.**
</details>

<details><summary>5. Processes P1, P2, P3 need at most 2, 3 and 4 units of one resource and the system has 7 units. Can they deadlock?</summary>

$\sum (m_i - 1) = 1 + 2 + 3 = 6 < 7$, so **no deadlock is possible**. With 6 units they could each hold one less than their maximum and wait.
</details>

<details><summary>6. Why is an unsafe state not the same as a deadlock?</summary>

Safety assumes every process may demand its full declared maximum. In reality a process may finish using less, or release resources early, so an unsafe state may still end without deadlock. Unsafe only means the system can no longer **guarantee** that.
</details>

<details><summary>7. Single-instance resources: P1 waits for a resource held by P2, P2 for one held by P3, and P3 for one held by P1. P4 waits for P1. Which processes are deadlocked?</summary>

P1, P2 and P3 form a cycle in the wait-for graph: **deadlocked**. P4 is not on the cycle but waits on a deadlocked process, so it is **stuck too**, though strictly it is blocked rather than part of the deadlock cycle; recovery that breaks the cycle also frees P4.
</details>
