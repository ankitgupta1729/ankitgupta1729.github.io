---
slug: cpu-and-disk-scheduling
title: CPU and disk scheduling, with Gantt charts you can check
subject: Operating systems
unit: Operating systems
exams: gate, iiith
level: Beginner to exam level
summary: Work out waiting, turnaround and response times for FCFS, SJF, SRTF, round robin, priority, HRRN and multilevel feedback queues with Gantt charts (and a simulator that checks them), predict burst lengths, handle I/O and context-switch overheads, and compute head movement for FCFS, SSTF, SCAN, C-SCAN, LOOK and C-LOOK disk scheduling.
refs:
  - OSTEP: Operating Systems, Three Easy Pieces (free book), scheduling chapters | https://pages.cs.wisc.edu/~remzi/OSTEP/cpu-sched.pdf
  - OSTEP: the multilevel feedback queue | https://pages.cs.wisc.edu/~remzi/OSTEP/cpu-sched-mlfq.pdf
  - OSTEP: hard disk drives | https://pages.cs.wisc.edu/~remzi/OSTEP/file-disks.pdf
  - NPTEL: Operating System Fundamentals (IIT Kharagpur) | https://nptel.ac.in/courses/106105214
  - Wikipedia: Scheduling (computing) | https://en.wikipedia.org/wiki/Scheduling_(computing)
---

## The trolley in front of you

You reach the supermarket checkout holding one carton of milk. In front of you is a trolley piled high: twenty minutes of scanning. Behind you, four more people each hold one or two items. If the cashier serves strictly in arrival order, five people wait twenty minutes for one person. If the cashier served the quick customers first, the trolley would be delayed by a few minutes and everyone else would leave almost at once.

That is CPU scheduling in one picture. Processes take turns on the processor; each needs a **burst** of CPU time before it blocks for I/O or finishes. The **scheduler** decides who goes next, and the choice changes how long everyone waits, even though the total work is the same. This lesson works through the standard algorithms on one set of processes, checks every chart with a simulator, and then does the same for the read head of a hard disk. What a process is, and what a context switch involves, is in [Processes, threads and system calls](/lessons/processes-and-threads).

## The measures

For each process:

- **Arrival time** (AT): when it becomes ready.
- **Burst time** (BT): how much CPU it needs.
- **Completion time** (CT): when it finishes.
- **Turnaround time** $= \text{CT} - \text{AT}$: total time in the system.
- **Waiting time** $= \text{TAT} - \text{BT}$: time spent ready but not running (with no I/O in the picture).
- **Response time** $=$ (first time it runs) $-$ AT: what an interactive user feels.

For the system: **CPU utilisation** (fraction of time busy) and **throughput** (processes finished per unit time).

A scheduler is **non-preemptive** if a running process keeps the CPU until it blocks or finishes, and **preemptive** if the OS can take the CPU away (on a timer interrupt, or when a more deserving process arrives). Operating systems also distinguish the **long-term** scheduler (which jobs are admitted), the **medium-term** scheduler (which processes are swapped out of memory) and the **short-term** scheduler (who runs next, many times a second). The **dispatcher** performs the switch, and the time it takes is **dispatch latency**.

## One set of processes, many schedules

Every example below uses these five processes (lower priority number = higher priority):

| Process | Arrival | Burst | Priority |
|---|---|---|---|
| P1 | 0 | 7 | 3 |
| P2 | 1 | 4 | 1 |
| P3 | 2 | 9 | 4 |
| P4 | 3 | 2 | 2 |
| P5 | 5 | 3 | 5 |

### First come, first served (FCFS)

Run in arrival order, never preempt. Gantt chart: P1 0–7, P2 7–11, P3 11–20, P4 20–22, P5 22–25.

| Process | CT | TAT = CT − AT | WT = TAT − BT |
|---|---|---|---|
| P1 | 7 | 7 | 0 |
| P2 | 11 | 10 | 6 |
| P3 | 20 | 18 | 9 |
| P4 | 22 | 19 | 17 |
| P5 | 25 | 20 | 17 |

Average waiting time $= (0+6+9+17+17)/5 = $ **9.8**. P4, needing only 2 units, waits 17 behind the long P3: the **convoy effect**, the supermarket trolley.

### Shortest job first (SJF), non-preemptive

Whenever the CPU becomes free, pick the ready process with the shortest burst. At time 0 only P1 is there, so it runs to 7. At 7 the ready bursts are P2 4, P3 9, P4 2, P5 3: run P4 (7–9), then P5 (9–12), then P2 (12–16), then P3 (16–25). Average waiting time **6.6**.

**Why SJF is optimal** (for average waiting time, when all jobs are present at time 0). Take any order in which a longer job $L$ runs immediately before a shorter job $S$. Swap them. Jobs before and after the pair are unaffected. Before the swap $S$ waited $L$ longer than $L$ waited; after the swap $L$ waits $S$ longer than $S$ waits. The pair's total waiting changes by $S - L < 0$. So any order that is not shortest-first can be improved, and shortest-first is optimal. With arrivals spread out, the preemptive version below is the optimal one.

The catch: the OS does not know burst lengths in advance. It predicts them (see below). And long jobs can **starve** if short ones keep arriving.

### Shortest remaining time first (SRTF)

The preemptive form of SJF: when a process arrives, if its burst is shorter than the **remaining** time of the running process, it takes over.

1. t = 0: P1 starts.
2. t = 1: P2 arrives with 4; P1 has 6 left. **P2 preempts.**
3. t = 3: P4 arrives with 2; P2 has 2 left. A tie: by the usual convention the running process keeps the CPU.
4. t = 5: P2 finishes. Remaining: P1 6, P3 9, P4 2, P5 3. P4 runs 5–7, P5 7–10, P1 10–16, P3 16–25.

Average waiting time **5.4**, the best of all the schedules here.

### Round robin (RR)

Each process gets a **time quantum** $q$; when it runs out, the process goes to the back of the ready queue. With $q = 2$:

```text
P1 0-2 | P2 2-4 | P3 4-6 | P1 6-8 | P4 8-10 | P2 10-12 | P5 12-14 | P3 14-16 | P1 16-18 | P5 18-19 | P3 19-21 | P1 21-22 | P3 22-25
```

**The convention that decides RR answers:** when a quantum ends at the same moment a new process arrives, the new arrival joins the queue **before** the preempted process. At t = 2, P2 (arrived 1) and P3 (arrived 2) join before P1 goes to the back, giving the queue P2, P3, P1.

Average waiting time **10.4**, the worst here, but the average **response** time is only 3.0: everyone gets the CPU soon after arriving. That is why RR suits interactive systems.

- **Large $q$**: RR becomes FCFS.
- **Small $q$**: response time improves, but context switches eat the CPU. If each switch costs $s$ and every quantum is used in full, the useful fraction is $q/(q+s)$: with $q = 4$ ms and $s = 1$ ms, only **80%** of CPU time does real work.
- A rule of thumb: choose $q$ so that most CPU bursts (say 80%) finish within one quantum.

```figure Gantt charts for four schedulers on the same five processes, drawn from the simulator's output. Labels under the bars are (arrival, burst). Shortest-first schedules cut the average wait; round robin has the worst average wait but the quickest first response.
<svg viewBox="0 0 560 270" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Gantt charts for FCFS, SJF, SRTF and round robin with quantum 2 on five processes, computed by the simulator">
<rect width="560" height="270" fill="#f7f8fe"/>
<g font-family="sans-serif" font-size="13" fill="#1b2160">
<text x="100" y="46" text-anchor="end" font-weight="bold">FCFS</text><text x="100" y="62" text-anchor="end" font-size="12" fill="#64748b">avg wait 9.8</text>
<rect x="110" y="28" width="119" height="30" fill="#2a3bd1" stroke="#f7f8fe" stroke-width="1.5"/>
<text x="169.5" y="48" fill="#fff" text-anchor="middle" font-size="12">P1</text>
<rect x="229" y="28" width="68" height="30" fill="#e8553a" stroke="#f7f8fe" stroke-width="1.5"/>
<text x="263.0" y="48" fill="#fff" text-anchor="middle" font-size="12">P2</text>
<rect x="297" y="28" width="153" height="30" fill="#15803d" stroke="#f7f8fe" stroke-width="1.5"/>
<text x="373.5" y="48" fill="#fff" text-anchor="middle" font-size="12">P3</text>
<rect x="450" y="28" width="34" height="30" fill="#b7791f" stroke="#f7f8fe" stroke-width="1.5"/>
<text x="467.0" y="48" fill="#fff" text-anchor="middle" font-size="12">P4</text>
<rect x="484" y="28" width="51" height="30" fill="#7c3aed" stroke="#f7f8fe" stroke-width="1.5"/>
<text x="509.5" y="48" fill="#fff" text-anchor="middle" font-size="12">P5</text>
<text x="100" y="98" text-anchor="end" font-weight="bold">SJF</text><text x="100" y="114" text-anchor="end" font-size="12" fill="#64748b">avg wait 6.6</text>
<rect x="110" y="80" width="119" height="30" fill="#2a3bd1" stroke="#f7f8fe" stroke-width="1.5"/>
<text x="169.5" y="100" fill="#fff" text-anchor="middle" font-size="12">P1</text>
<rect x="229" y="80" width="34" height="30" fill="#b7791f" stroke="#f7f8fe" stroke-width="1.5"/>
<text x="246.0" y="100" fill="#fff" text-anchor="middle" font-size="12">P4</text>
<rect x="263" y="80" width="51" height="30" fill="#7c3aed" stroke="#f7f8fe" stroke-width="1.5"/>
<text x="288.5" y="100" fill="#fff" text-anchor="middle" font-size="12">P5</text>
<rect x="314" y="80" width="68" height="30" fill="#e8553a" stroke="#f7f8fe" stroke-width="1.5"/>
<text x="348.0" y="100" fill="#fff" text-anchor="middle" font-size="12">P2</text>
<rect x="382" y="80" width="153" height="30" fill="#15803d" stroke="#f7f8fe" stroke-width="1.5"/>
<text x="458.5" y="100" fill="#fff" text-anchor="middle" font-size="12">P3</text>
<text x="100" y="150" text-anchor="end" font-weight="bold">SRTF</text><text x="100" y="166" text-anchor="end" font-size="12" fill="#64748b">avg wait 5.4</text>
<rect x="110" y="132" width="17" height="30" fill="#2a3bd1" stroke="#f7f8fe" stroke-width="1.5"/>
<text x="118.5" y="152" fill="#fff" text-anchor="middle" font-size="10">1</text>
<rect x="127" y="132" width="68" height="30" fill="#e8553a" stroke="#f7f8fe" stroke-width="1.5"/>
<text x="161.0" y="152" fill="#fff" text-anchor="middle" font-size="12">P2</text>
<rect x="195" y="132" width="34" height="30" fill="#b7791f" stroke="#f7f8fe" stroke-width="1.5"/>
<text x="212.0" y="152" fill="#fff" text-anchor="middle" font-size="12">P4</text>
<rect x="229" y="132" width="51" height="30" fill="#7c3aed" stroke="#f7f8fe" stroke-width="1.5"/>
<text x="254.5" y="152" fill="#fff" text-anchor="middle" font-size="12">P5</text>
<rect x="280" y="132" width="102" height="30" fill="#2a3bd1" stroke="#f7f8fe" stroke-width="1.5"/>
<text x="331.0" y="152" fill="#fff" text-anchor="middle" font-size="12">P1</text>
<rect x="382" y="132" width="153" height="30" fill="#15803d" stroke="#f7f8fe" stroke-width="1.5"/>
<text x="458.5" y="152" fill="#fff" text-anchor="middle" font-size="12">P3</text>
<text x="100" y="202" text-anchor="end" font-weight="bold">RR, q = 2</text><text x="100" y="218" text-anchor="end" font-size="12" fill="#64748b">avg wait 10.4</text>
<rect x="110" y="184" width="34" height="30" fill="#2a3bd1" stroke="#f7f8fe" stroke-width="1.5"/>
<text x="127.0" y="204" fill="#fff" text-anchor="middle" font-size="12">P1</text>
<rect x="144" y="184" width="34" height="30" fill="#e8553a" stroke="#f7f8fe" stroke-width="1.5"/>
<text x="161.0" y="204" fill="#fff" text-anchor="middle" font-size="12">P2</text>
<rect x="178" y="184" width="34" height="30" fill="#15803d" stroke="#f7f8fe" stroke-width="1.5"/>
<text x="195.0" y="204" fill="#fff" text-anchor="middle" font-size="12">P3</text>
<rect x="212" y="184" width="34" height="30" fill="#2a3bd1" stroke="#f7f8fe" stroke-width="1.5"/>
<text x="229.0" y="204" fill="#fff" text-anchor="middle" font-size="12">P1</text>
<rect x="246" y="184" width="34" height="30" fill="#b7791f" stroke="#f7f8fe" stroke-width="1.5"/>
<text x="263.0" y="204" fill="#fff" text-anchor="middle" font-size="12">P4</text>
<rect x="280" y="184" width="34" height="30" fill="#e8553a" stroke="#f7f8fe" stroke-width="1.5"/>
<text x="297.0" y="204" fill="#fff" text-anchor="middle" font-size="12">P2</text>
<rect x="314" y="184" width="34" height="30" fill="#7c3aed" stroke="#f7f8fe" stroke-width="1.5"/>
<text x="331.0" y="204" fill="#fff" text-anchor="middle" font-size="12">P5</text>
<rect x="348" y="184" width="34" height="30" fill="#15803d" stroke="#f7f8fe" stroke-width="1.5"/>
<text x="365.0" y="204" fill="#fff" text-anchor="middle" font-size="12">P3</text>
<rect x="382" y="184" width="34" height="30" fill="#2a3bd1" stroke="#f7f8fe" stroke-width="1.5"/>
<text x="399.0" y="204" fill="#fff" text-anchor="middle" font-size="12">P1</text>
<rect x="416" y="184" width="17" height="30" fill="#7c3aed" stroke="#f7f8fe" stroke-width="1.5"/>
<text x="424.5" y="204" fill="#fff" text-anchor="middle" font-size="10">5</text>
<rect x="433" y="184" width="34" height="30" fill="#15803d" stroke="#f7f8fe" stroke-width="1.5"/>
<text x="450.0" y="204" fill="#fff" text-anchor="middle" font-size="12">P3</text>
<rect x="467" y="184" width="17" height="30" fill="#2a3bd1" stroke="#f7f8fe" stroke-width="1.5"/>
<text x="475.5" y="204" fill="#fff" text-anchor="middle" font-size="10">1</text>
<rect x="484" y="184" width="51" height="30" fill="#15803d" stroke="#f7f8fe" stroke-width="1.5"/>
<text x="509.5" y="204" fill="#fff" text-anchor="middle" font-size="12">P3</text>
<line x1="110" y1="230" x2="110" y2="236" stroke="#1b2160"/><text x="110" y="250" text-anchor="middle" font-size="12">0</text>
<line x1="195" y1="230" x2="195" y2="236" stroke="#1b2160"/><text x="195" y="250" text-anchor="middle" font-size="12">5</text>
<line x1="280" y1="230" x2="280" y2="236" stroke="#1b2160"/><text x="280" y="250" text-anchor="middle" font-size="12">10</text>
<line x1="365" y1="230" x2="365" y2="236" stroke="#1b2160"/><text x="365" y="250" text-anchor="middle" font-size="12">15</text>
<line x1="450" y1="230" x2="450" y2="236" stroke="#1b2160"/><text x="450" y="250" text-anchor="middle" font-size="12">20</text>
<line x1="535" y1="230" x2="535" y2="236" stroke="#1b2160"/><text x="535" y="250" text-anchor="middle" font-size="12">25</text>
<line x1="110" y1="233" x2="535" y2="233" stroke="#1b2160"/>
<text x="535" y="266" text-anchor="end" font-size="12">time</text>
<text x="110" y="266" font-size="12" fill="#64748b">P1 (0, 7) · P2 (1, 4) · P3 (2, 9) · P4 (3, 2) · P5 (5, 3)</text>
</g></svg>
```

### Priority scheduling

Run the highest-priority ready process. **Non-preemptive**: P1 runs 0–7 (alone at 0); then P2 (priority 1) 7–11, P4 (2) 11–13, P3 (4) 13–22, P5 (5) 22–25; average wait **8.4**. **Preemptive**: P2 preempts P1 at 1 and runs to 5; P4 (2) beats P1 (3) and runs 5–7; then P1 7–13, P3 13–22, P5 22–25; average wait **7.2**.

Low-priority processes can **starve**. The cure is **aging**: raise a process's priority the longer it waits. SJF is priority scheduling with priority = (predicted) burst length.

### Highest response ratio next (HRRN)

A non-preemptive compromise that favours short jobs but lets long jobs age:

$$\text{response ratio} = \frac{\text{waiting time} + \text{burst}}{\text{burst}}.$$

At t = 7 the ratios are P2 $(6+4)/4 = 2.5$, P3 $(5+9)/9 = 1.56$, P4 $(4+2)/2 = 3$, P5 $(2+3)/3 = 1.67$: run **P4** (7–9). At 9: P2 $(8+4)/4 = 3$, P3 $1.78$, P5 $2.33$: run **P2** (9–13). At 13: P3 $2.22$, P5 $(8+3)/3 = 3.67$: run **P5** (13–16), then P3. Average wait **6.8**. A job's ratio grows the longer it waits, so no job starves.

### Check it all by computer

The simulator steps one time unit at a time, so it handles preemption and ties exactly as described (ties go to the earlier arrival, then the lower process number):

```python
from collections import deque

procs = {  # name: (arrival, burst, priority); smaller number = higher priority
    "P1": (0, 7, 3), "P2": (1, 4, 1), "P3": (2, 9, 4), "P4": (3, 2, 2), "P5": (5, 3, 5)}

def run(pick, preemptive):
    """Simulate one time unit at a time; pick(ready, left) chooses who runs."""
    t, left, chart, cur = 0, {p: b for p, (a, b, _) in procs.items()}, [], None
    while any(left.values()):
        ready = [p for p in procs if procs[p][0] <= t and left[p] > 0]
        if not ready:
            chart.append("-"); t += 1; continue
        if cur is None or preemptive or left[cur] == 0:
            cur = pick(ready, left)
        chart.append(cur); left[cur] -= 1; t += 1
        if left[cur] == 0: cur = None
    return chart

def round_robin(q):
    t, left, chart, queue = 0, {p: b for p, (a, b, _) in procs.items()}, [], deque()
    arrived = set()
    def admit(upto):
        for p in sorted(procs, key=lambda p: procs[p][0]):
            if procs[p][0] <= upto and p not in arrived:
                arrived.add(p); queue.append(p)
    admit(0)
    while any(left.values()):
        if not queue:
            chart.append("-"); t += 1; admit(t); continue
        p = queue.popleft()
        for _ in range(min(q, left[p])):
            chart.append(p); left[p] -= 1; t += 1
        admit(t)                      # arrivals join before the preempted process
        if left[p] > 0: queue.append(p)
    return chart

fcfs = lambda r, l: min(r, key=lambda p: (procs[p][0], p))
sjf  = lambda r, l: min(r, key=lambda p: (l[p], procs[p][0], p))
prio = lambda r, l: min(r, key=lambda p: (procs[p][2], procs[p][0], p))

def report(name, chart):
    done = {p: max(i for i, x in enumerate(chart) if x == p) + 1 for p in procs}
    first = {p: chart.index(p) for p in procs}
    tat = {p: done[p] - procs[p][0] for p in procs}
    wt = {p: tat[p] - procs[p][1] for p in procs}
    rt = {p: first[p] - procs[p][0] for p in procs}
    blocks, i = [], 0
    while i < len(chart):
        j = i
        while j < len(chart) and chart[j] == chart[i]: j += 1
        blocks.append(f"{chart[i]}[{i}-{j}]"); i = j
    n = len(procs)
    print(f"{name:12s} avg WT {sum(wt.values())/n:5.2f}  avg TAT {sum(tat.values())/n:5.2f}  avg RT {sum(rt.values())/n:5.2f}")
    print("   ", " ".join(blocks))
    return wt, tat

report("FCFS", run(fcfs, False))
report("SJF", run(sjf, False))
report("SRTF", run(sjf, True))
report("Priority NP", run(prio, False))
report("Priority P", run(prio, True))
report("RR q=2", round_robin(2))
```

| Algorithm | Avg waiting | Avg turnaround | Avg response |
|---|---|---|---|
| FCFS | 9.8 | 14.8 | 9.8 |
| SJF | 6.6 | 11.6 | 6.6 |
| SRTF | 5.4 | 10.4 | 3.6 |
| Priority, non-preemptive | 8.4 | 13.4 | 8.4 |
| Priority, preemptive | 7.2 | 12.2 | 6.0 |
| HRRN | 6.8 | 11.8 | 6.8 |
| Round robin, q = 2 | 10.4 | 15.4 | 3.0 |

## Predicting the next burst

SJF needs burst lengths it cannot know. The usual guess is an **exponential average** of past bursts:

$$\tau_{n+1} = \alpha\, t_n + (1 - \alpha)\, \tau_n,$$

where $t_n$ is the length of the $n$-th burst, $\tau_n$ was its prediction and $0 \le \alpha \le 1$. With $\alpha = 0$ history never changes the guess; with $\alpha = 1$ only the last burst counts. Expanding shows that older bursts count with weights $\alpha(1-\alpha)^k$, fading geometrically.

**Worked example.** $\alpha = 0.5$, $\tau_1 = 10$, actual bursts 6, 4, 6, 4.

$\tau_2 = 0.5(6) + 0.5(10) = 8$, $\tau_3 = 0.5(4) + 0.5(8) = 6$, $\tau_4 = 0.5(6) + 0.5(6) = 6$, $\tau_5 = 0.5(4) + 0.5(6) = $ **5**.

## Multilevel queues and the multilevel feedback queue

A **multilevel queue** splits processes into fixed classes (say system, interactive, batch), each with its own queue and algorithm, and schedules between queues by fixed priority or by time slices. A process never changes queue.

A **multilevel feedback queue (MLFQ)** lets processes move, so the scheduler *learns* who is interactive without being told:

1. A new process enters the top (highest-priority) queue, which has a short quantum.
2. If it uses its whole quantum, it is CPU-hungry: move it **down** one level (longer quantum, lower priority).
3. If it gives up the CPU before the quantum ends (waiting for a keypress, say), it stays where it is.
4. Higher queues always run before lower ones; the bottom queue is often FCFS or RR with a long quantum.
5. Every so often, **boost** every process back to the top, so long-running jobs cannot starve and a job whose behaviour changes is re-learnt.

Short interactive jobs stay near the top and get quick responses; long computations sink and run when nothing urgent is waiting. Versions of this idea run in Windows and in many Unix systems; Linux uses a different, "fair share" design that tracks how much CPU time each task has received.

## CPU bursts with I/O in between

Real processes alternate: CPU, I/O, CPU. While one waits for I/O, another can use the processor.

**Worked example.** Three processes arrive at time 0 and are scheduled FCFS. Each does a CPU burst, an I/O operation (each on its own device, so I/O can overlap), then a final CPU burst:

| Process | CPU | I/O | CPU |
|---|---|---|---|
| P1 | 3 | 10 | 2 |
| P2 | 2 | 8 | 3 |
| P3 | 1 | 6 | 1 |

1. P1 runs 0–3, then does I/O 3–13.
2. P2 runs 3–5, then I/O 5–13.
3. P3 runs 5–6, then I/O 6–12.
4. From 6 to 12 nobody is ready: the CPU is **idle for 6 units**.
5. P3 returns at 12 and runs 12–13. At 13 both P1 and P2 return; P1 runs 13–15 and P2 15–18.

Everything finishes at 18; the CPU was busy for $3+2+1+1+2+3 = 12$ units, so utilisation is $12/18 = $ **66.7%**. Exams ask for exactly these numbers: the idle time, the finish time, the utilisation.

## Disk scheduling

### Where the time goes on a hard disk

A hard disk is a stack of spinning platters; tracks at the same radius on every surface form a **cylinder**. Reading a sector costs:

- **Seek time**: moving the arm to the right cylinder (milliseconds, the biggest cost).
- **Rotational latency**: waiting for the sector to come round. On average **half a rotation**.
- **Transfer time**: the sector passing under the head.

**Worked example.** A 7200 rpm disk with 5 ms average seek and 400 sectors per track. One rotation takes $60/7200$ s $= 8.33$ ms, so average latency is $4.17$ ms, and one sector passes in $8.33/400 = 0.021$ ms. Reading one random sector takes about $5 + 4.17 + 0.02 = $ **9.19 ms**. The transfer is almost free; seeking and waiting are everything. That is why the order of requests matters.

Solid-state drives have no arm and no rotation, so these algorithms matter far less for them.

### The algorithms

The disk has cylinders 0 to 199, the head is at **50** and was last moving towards **higher** numbers, and the queue holds 82, 170, 43, 140, 24, 16, 190.

- **FCFS**: serve in order. 50 → 82 → 170 → 43 → 140 → 24 → 16 → 190: **642** cylinders.
- **SSTF** (shortest seek time first): always go to the nearest request. 50 → 43 → 24 → 16 → 82 → 140 → 170 → 190: $7 + 19 + 8 + 66 + 58 + 30 + 20 = $ **208**. Good on average but, like SJF, it can starve requests far from a busy region.
- **SCAN** (elevator): sweep in the current direction to the **end of the disk**, then reverse. 50 → 82 → 140 → 170 → 190 → **199** → 43 → 24 → 16: $149 + 183 = $ **332**.
- **LOOK**: like SCAN, but reverse at the last request instead of the disk's end. 50 → … → 190 → 43 → … → 16: $140 + 174 = $ **314**.
- **C-SCAN** (circular SCAN): sweep up to 199, jump back to 0, sweep up again. 50 → … → 199 → 0 → 16 → 24 → 43: $149 + 199 + 43 = $ **391** counting the return, **192** if the return is not counted.
- **C-LOOK**: sweep up to the last request, jump to the lowest request, sweep up. 50 → … → 190 → 16 → 24 → 43: $140 + 174 + 27 = $ **341** counting the jump, **167** without.

The circular versions give more uniform waiting times: a request just behind the head does not have to wait for a full sweep there and back.

```figure Head paths for three algorithms, computed from the request list. SSTF happens to win here by clearing the low cylinders first; SCAN goes all the way to 199 before turning; C-LOOK jumps back (dashed) and serves the low requests on a second upward sweep.
<svg viewBox="0 0 560 290" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Disk head paths over cylinders 0 to 199 for SSTF, SCAN and C-LOOK, starting at cylinder 50, with total movement 208, 332 and 341 cylinders">
<rect width="560" height="290" fill="#f7f8fe"/>
<g font-family="sans-serif" font-size="13" fill="#1b2160">
<text x="100.0" y="24" text-anchor="middle" font-weight="bold" fill="#2a3bd1">SSTF: 208</text>
<line x1="20" y1="36" x2="180" y2="36" stroke="#1b2160"/>
<line x1="20.0" y1="33" x2="20.0" y2="39" stroke="#1b2160"/><text x="20.0" y="266" text-anchor="middle" font-size="12" fill="#64748b">0</text>
<line x1="20.0" y1="40" x2="20.0" y2="252" stroke="#dde1f3"/>
<line x1="100.4" y1="33" x2="100.4" y2="39" stroke="#1b2160"/><text x="100.4" y="266" text-anchor="middle" font-size="12" fill="#64748b">100</text>
<line x1="100.4" y1="40" x2="100.4" y2="252" stroke="#dde1f3"/>
<line x1="180.0" y1="33" x2="180.0" y2="39" stroke="#1b2160"/><text x="180.0" y="266" text-anchor="middle" font-size="12" fill="#64748b">199</text>
<line x1="180.0" y1="40" x2="180.0" y2="252" stroke="#dde1f3"/>
<line x1="60.2" y1="50" x2="54.6" y2="74" stroke="#2a3bd1" stroke-width="2.5"/>
<line x1="54.6" y1="74" x2="39.3" y2="98" stroke="#2a3bd1" stroke-width="2.5"/>
<line x1="39.3" y1="98" x2="32.9" y2="122" stroke="#2a3bd1" stroke-width="2.5"/>
<line x1="32.9" y1="122" x2="85.9" y2="146" stroke="#2a3bd1" stroke-width="2.5"/>
<line x1="85.9" y1="146" x2="132.6" y2="170" stroke="#2a3bd1" stroke-width="2.5"/>
<line x1="132.6" y1="170" x2="156.7" y2="194" stroke="#2a3bd1" stroke-width="2.5"/>
<line x1="156.7" y1="194" x2="172.8" y2="218" stroke="#2a3bd1" stroke-width="2.5"/>
<circle cx="60.2" cy="50" r="4" fill="#2a3bd1"/>
<text x="67.2" y="54" font-size="12" text-anchor="start">50</text>
<circle cx="54.6" cy="74" r="4" fill="#2a3bd1"/>
<text x="61.6" y="78" font-size="12" text-anchor="start">43</text>
<circle cx="39.3" cy="98" r="4" fill="#2a3bd1"/>
<text x="46.3" y="102" font-size="12" text-anchor="start">24</text>
<circle cx="32.9" cy="122" r="4" fill="#2a3bd1"/>
<text x="39.9" y="126" font-size="12" text-anchor="start">16</text>
<circle cx="85.9" cy="146" r="4" fill="#2a3bd1"/>
<text x="92.9" y="150" font-size="12" text-anchor="start">82</text>
<circle cx="132.6" cy="170" r="4" fill="#2a3bd1"/>
<text x="125.6" y="174" font-size="12" text-anchor="end">140</text>
<circle cx="156.7" cy="194" r="4" fill="#2a3bd1"/>
<text x="149.7" y="198" font-size="12" text-anchor="end">170</text>
<circle cx="172.8" cy="218" r="4" fill="#2a3bd1"/>
<text x="165.8" y="222" font-size="12" text-anchor="end">190</text>
<text x="282.0" y="24" text-anchor="middle" font-weight="bold" fill="#e8553a">SCAN: 332</text>
<line x1="202" y1="36" x2="362" y2="36" stroke="#1b2160"/>
<line x1="202.0" y1="33" x2="202.0" y2="39" stroke="#1b2160"/><text x="202.0" y="266" text-anchor="middle" font-size="12" fill="#64748b">0</text>
<line x1="202.0" y1="40" x2="202.0" y2="252" stroke="#dde1f3"/>
<line x1="282.4" y1="33" x2="282.4" y2="39" stroke="#1b2160"/><text x="282.4" y="266" text-anchor="middle" font-size="12" fill="#64748b">100</text>
<line x1="282.4" y1="40" x2="282.4" y2="252" stroke="#dde1f3"/>
<line x1="362.0" y1="33" x2="362.0" y2="39" stroke="#1b2160"/><text x="362.0" y="266" text-anchor="middle" font-size="12" fill="#64748b">199</text>
<line x1="362.0" y1="40" x2="362.0" y2="252" stroke="#dde1f3"/>
<line x1="242.2" y1="50" x2="267.9" y2="74" stroke="#e8553a" stroke-width="2.5"/>
<line x1="267.9" y1="74" x2="314.6" y2="98" stroke="#e8553a" stroke-width="2.5"/>
<line x1="314.6" y1="98" x2="338.7" y2="122" stroke="#e8553a" stroke-width="2.5"/>
<line x1="338.7" y1="122" x2="354.8" y2="146" stroke="#e8553a" stroke-width="2.5"/>
<line x1="354.8" y1="146" x2="362.0" y2="170" stroke="#e8553a" stroke-width="2.5"/>
<line x1="362.0" y1="170" x2="236.6" y2="194" stroke="#e8553a" stroke-width="2.5"/>
<line x1="236.6" y1="194" x2="221.3" y2="218" stroke="#e8553a" stroke-width="2.5"/>
<line x1="221.3" y1="218" x2="214.9" y2="242" stroke="#e8553a" stroke-width="2.5"/>
<circle cx="242.2" cy="50" r="4" fill="#e8553a"/>
<text x="249.2" y="54" font-size="12" text-anchor="start">50</text>
<circle cx="267.9" cy="74" r="4" fill="#e8553a"/>
<text x="274.9" y="78" font-size="12" text-anchor="start">82</text>
<circle cx="314.6" cy="98" r="4" fill="#e8553a"/>
<text x="307.6" y="102" font-size="12" text-anchor="end">140</text>
<circle cx="338.7" cy="122" r="4" fill="#e8553a"/>
<text x="331.7" y="126" font-size="12" text-anchor="end">170</text>
<circle cx="354.8" cy="146" r="4" fill="#e8553a"/>
<text x="347.8" y="150" font-size="12" text-anchor="end">190</text>
<circle cx="362.0" cy="170" r="4" fill="#e8553a"/>
<text x="355.0" y="164" font-size="12" text-anchor="end">199</text>
<circle cx="236.6" cy="194" r="4" fill="#e8553a"/>
<text x="243.6" y="198" font-size="12" text-anchor="start">43</text>
<circle cx="221.3" cy="218" r="4" fill="#e8553a"/>
<text x="228.3" y="222" font-size="12" text-anchor="start">24</text>
<circle cx="214.9" cy="242" r="4" fill="#e8553a"/>
<text x="221.9" y="246" font-size="12" text-anchor="start">16</text>
<text x="464.0" y="24" text-anchor="middle" font-weight="bold" fill="#15803d">C-LOOK: 341</text>
<line x1="384" y1="36" x2="544" y2="36" stroke="#1b2160"/>
<line x1="384.0" y1="33" x2="384.0" y2="39" stroke="#1b2160"/><text x="384.0" y="266" text-anchor="middle" font-size="12" fill="#64748b">0</text>
<line x1="384.0" y1="40" x2="384.0" y2="252" stroke="#dde1f3"/>
<line x1="464.4" y1="33" x2="464.4" y2="39" stroke="#1b2160"/><text x="464.4" y="266" text-anchor="middle" font-size="12" fill="#64748b">100</text>
<line x1="464.4" y1="40" x2="464.4" y2="252" stroke="#dde1f3"/>
<line x1="544.0" y1="33" x2="544.0" y2="39" stroke="#1b2160"/><text x="544.0" y="266" text-anchor="middle" font-size="12" fill="#64748b">199</text>
<line x1="544.0" y1="40" x2="544.0" y2="252" stroke="#dde1f3"/>
<line x1="424.2" y1="50" x2="449.9" y2="74" stroke="#15803d" stroke-width="2.5"/>
<line x1="449.9" y1="74" x2="496.6" y2="98" stroke="#15803d" stroke-width="2.5"/>
<line x1="496.6" y1="98" x2="520.7" y2="122" stroke="#15803d" stroke-width="2.5"/>
<line x1="520.7" y1="122" x2="536.8" y2="146" stroke="#15803d" stroke-width="2.5"/>
<line x1="536.8" y1="146" x2="396.9" y2="170" stroke="#15803d" stroke-width="2.5" stroke-dasharray="5 4"/>
<line x1="396.9" y1="170" x2="403.3" y2="194" stroke="#15803d" stroke-width="2.5"/>
<line x1="403.3" y1="194" x2="418.6" y2="218" stroke="#15803d" stroke-width="2.5"/>
<circle cx="424.2" cy="50" r="4" fill="#15803d"/>
<text x="431.2" y="54" font-size="12" text-anchor="start">50</text>
<circle cx="449.9" cy="74" r="4" fill="#15803d"/>
<text x="456.9" y="78" font-size="12" text-anchor="start">82</text>
<circle cx="496.6" cy="98" r="4" fill="#15803d"/>
<text x="489.6" y="102" font-size="12" text-anchor="end">140</text>
<circle cx="520.7" cy="122" r="4" fill="#15803d"/>
<text x="513.7" y="126" font-size="12" text-anchor="end">170</text>
<circle cx="536.8" cy="146" r="4" fill="#15803d"/>
<text x="529.8" y="140" font-size="12" text-anchor="end">190</text>
<circle cx="396.9" cy="170" r="4" fill="#15803d"/>
<text x="403.9" y="174" font-size="12" text-anchor="start">16</text>
<circle cx="403.3" cy="194" r="4" fill="#15803d"/>
<text x="410.3" y="198" font-size="12" text-anchor="start">24</text>
<circle cx="418.6" cy="218" r="4" fill="#15803d"/>
<text x="425.6" y="222" font-size="12" text-anchor="start">43</text>
<text x="280" y="284" text-anchor="middle" font-size="12" fill="#64748b">cylinder (left to right), order of service (top to bottom); dashed: C-LOOK jumps back</text>
</g></svg>
```

```python
def movement(path):
    return sum(abs(a - b) for a, b in zip(path, path[1:]))

head, queue, last = 50, [82, 170, 43, 140, 24, 16, 190], 199
up = sorted(c for c in queue if c >= head)
down = sorted((c for c in queue if c < head), reverse=True)

sstf, left = [head], queue[:]
while left:
    nxt = min(left, key=lambda c: abs(c - sstf[-1]))
    sstf.append(nxt); left.remove(nxt)

paths = {
    "FCFS":   [head] + queue,
    "SSTF":   sstf,
    "SCAN":   [head] + up + [last] + down,
    "LOOK":   [head] + up + down,
    "C-SCAN": [head] + up + [last, 0] + down[::-1],
    "C-LOOK": [head] + up + down[::-1],
}
for name, p in paths.items():
    print(f"{name:7s} {movement(p)}")
```

It prints 642, 208, 332, 314, 391 and 341.

## Shortcuts and traps

- **WT = TAT − BT, TAT = CT − AT.** Compute CT from the Gantt chart first, then everything else in one table.
- **Read the tie rules.** SRTF ties usually keep the running process; RR puts a new arrival ahead of the preempted process. If the question states a rule, follow it.
- **Idle gaps.** If no process has arrived, the chart has a gap; do not start the next process early.
- **SJF minimises average waiting time** (non-preemptive, all present at once); SRTF is optimal in general. Neither is practical without burst prediction.
- **Response time = waiting time for non-preemptive algorithms**, not for preemptive ones.
- **RR with a huge quantum is FCFS**; context switch overhead is $s/(q+s)$ of the CPU.
- **Aging fixes starvation** in priority and SJF scheduling; HRRN has aging built in.
- **SCAN goes to the end of the disk; LOOK stops at the last request.** Check which one the question means, and whether C-SCAN's return sweep is counted.
- **Average rotational latency is half a rotation**: 4.17 ms at 7200 rpm, 3 ms at 10,000 rpm.

## Test yourself

<details><summary>1. Three processes arrive at time 0 with bursts 24, 3 and 3, in that order. What is the average waiting time under FCFS and under SJF?</summary>

FCFS: waits $0, 24, 27$, average **17**. SJF: order 3, 3, 24, waits $0, 3, 6$, average **3**.
</details>

<details><summary>2. Processes A (arrival 0, burst 8), B (1, 4), C (2, 9), D (3, 5) run under SRTF. What is the average waiting time?</summary>

A runs 0–1; B (4 < 7) runs 1–5; then D (5) 5–10; A (7 left) 10–17; C 17–26. Waits: A $17 - 8 = 9$, B $0$, C $26 - 2 - 9 = 15$, D $10 - 3 - 5 = 2$. Average $= 26/4 = $ **6.5**.

```python
procs = {"A": (0, 8), "B": (1, 4), "C": (2, 9), "D": (3, 5)}
left, t, done = {p: b for p, (a, b) in procs.items()}, 0, {}
while left:
    ready = [p for p in left if procs[p][0] <= t]
    p = min(ready, key=lambda p: (left[p], procs[p][0]))
    left[p] -= 1; t += 1
    if left[p] == 0: del left[p]; done[p] = t
print(sum(done[p] - a - b for p, (a, b) in procs.items()) / 4)   # 6.5
```
</details>

<details><summary>3. With exponential averaging, alpha = 0.25, the previous prediction was 12 ms and the last burst was 8 ms. What is the next prediction?</summary>

$0.25 \times 8 + 0.75 \times 12 = 2 + 9 = $ **11 ms**.
</details>

<details><summary>4. A round robin scheduler uses a 10 ms quantum and a context switch takes 2 ms. If every process uses its full quantum, what fraction of CPU time is wasted?</summary>

$2 / (10 + 2) = 1/6 \approx$ **16.7%**.
</details>

<details><summary>5. At time 10 a non-preemptive HRRN scheduler must choose between X (arrived at 2, burst 8) and Y (arrived at 6, burst 2). Which runs?</summary>

X: $(8 + 8)/8 = 2$. Y: $(4 + 2)/2 = 3$. **Y** runs.
</details>

<details><summary>6. A disk head is at cylinder 100 moving towards lower numbers. Requests: 40, 120, 10, 160. What is the total head movement under LOOK?</summary>

Down first: 100 → 40 → 10 (90 cylinders), then reverse: 10 → 120 → 160 (150). Total **240**.
</details>

<details><summary>7. A 10,000 rpm disk has an average seek time of 4 ms. Ignoring transfer time, what is the average time to reach a random sector?</summary>

One rotation $= 60/10000$ s $= 6$ ms; average latency $= 3$ ms. Total **7 ms**.
</details>
