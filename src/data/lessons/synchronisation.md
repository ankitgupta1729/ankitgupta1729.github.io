---
slug: synchronisation
title: Synchronisation: races, critical sections, semaphores and monitors
subject: Operating systems
unit: Operating systems
exams: gate, iiith
level: Beginner to exam level
summary: Why two threads adding to one counter lose updates, the three conditions any lock must meet, Peterson's solution and hardware locks, how semaphores and monitors solve the producer-consumer and readers-writers problems, and how to analyse the code snippets GATE gives.
refs:
  - OSTEP: Operating Systems, Three Easy Pieces (free book), concurrency chapters | https://pages.cs.wisc.edu/~remzi/OSTEP/
  - NPTEL: Operating System Fundamentals (IIT Kharagpur) | https://nptel.ac.in/courses/106105214
  - Allen B. Downey, The Little Book of Semaphores (free book) | https://greenteapress.com/wp/semaphores/
  - Wikipedia: Peterson's algorithm | https://en.wikipedia.org/wiki/Peterson%27s_algorithm
  - Wikipedia: Monitor (synchronization) | https://en.wikipedia.org/wiki/Monitor_(synchronization)
---

## Two threads, one counter, wrong answer

Here is a program that looks impossible to get wrong. Two threads each add 1 to a shared counter a million times. The answer should be 2,000,000.

```c
#include <pthread.h>
#include <stdio.h>

long counter = 0;

void *work(void *arg) {
    for (int i = 0; i < 1000000; i++)
        counter++;              /* load, add 1, store: three steps */
    return NULL;
}

int main(void) {
    pthread_t a, b;
    pthread_create(&a, NULL, work, NULL);
    pthread_create(&b, NULL, work, NULL);
    pthread_join(a, NULL);
    pthread_join(b, NULL);
    printf("counter = %ld\n", counter);
    return 0;
}
```

Compiled with `gcc -O0 -pthread` and run five times on a 4-core machine, it printed 1540018, 1019392, 1025135, 1054466 and 1017051. Never 2,000,000, and a different number each time.

The reason is that `counter++` is not one step. The processor does three:

1. **load** the counter into a register,
2. **add** 1 to the register,
3. **store** the register back.

If thread A loads 5, then thread B loads 5 before A stores, both store 6. Two increments, one lost.

```figure A lost update. Both threads read 5 before either writes, so the counter ends at 6 after two increments. Any order where one thread's three steps are not interrupted by the other's would give 7.
<svg viewBox="0 0 560 250" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Timeline of two threads each loading 5, adding one and storing 6, so the counter ends at 6 instead of 7">
<rect width="560" height="250" fill="#f7f8fe"/>
<g font-family="sans-serif" font-size="13" fill="#1b2160" text-anchor="middle">
<text x="70" y="30" font-weight="bold">time</text><text x="210" y="30" font-weight="bold" fill="#2a3bd1">Thread A</text><text x="370" y="30" font-weight="bold" fill="#e8553a">Thread B</text><text x="500" y="30" font-weight="bold">counter</text>
<line x1="70" y1="42" x2="70" y2="230" stroke="#64748b" stroke-width="2"/><polygon points="64,224 76,224 70,236" fill="#64748b"/>
<rect x="140" y="48" width="140" height="28" rx="5" fill="#dfe5ff" stroke="#2a3bd1"/><text x="210" y="67">load: reg = 5</text><text x="500" y="67">5</text>
<rect x="300" y="84" width="140" height="28" rx="5" fill="#ffd7cc" stroke="#e8553a"/><text x="370" y="103">load: reg = 5</text><text x="500" y="103">5</text>
<rect x="140" y="120" width="140" height="28" rx="5" fill="#dfe5ff" stroke="#2a3bd1"/><text x="210" y="139">add: reg = 6</text><text x="500" y="139">5</text>
<rect x="140" y="156" width="140" height="28" rx="5" fill="#dfe5ff" stroke="#2a3bd1"/><text x="210" y="175">store 6</text><text x="500" y="175">6</text>
<rect x="300" y="192" width="140" height="28" rx="5" fill="#ffd7cc" stroke="#e8553a"/><text x="370" y="211">add, store 6</text><text x="500" y="211" font-weight="bold" fill="#e8553a">6, not 7</text>
</g></svg>
```

This is a **race condition**: the result depends on the exact timing of the threads. Races are nasty because the program works almost always, then fails once a week on a customer's machine. The cure is to make the three steps behave as one: no other thread may touch the counter in between. The rest of this lesson is about how to do that. (What threads are and how they are scheduled is in [Processes, threads and system calls](/lessons/processes-and-threads).)

## The critical section problem

A **critical section** is a piece of code that touches shared data. Each process wraps it in an **entry section** (asking permission) and an **exit section** (giving it back):

```text
while (true) {
    entry section
        critical section
    exit section
        remainder section
}
```

Any correct solution must satisfy three conditions:

1. **Mutual exclusion**: at most one process is in its critical section at a time.
2. **Progress**: if no one is in the critical section and some processes want to enter, the choice of who enters next is made only among those wanting to enter, and it is made in finite time. A process in its remainder section must not block others.
3. **Bounded waiting**: once a process asks to enter, there is a limit on how many times others can enter before it does. No starvation.

Mutual exclusion is about safety. Progress rules out deadlock and needless blocking. Bounded waiting is about fairness. GATE questions often give a code fragment and ask which of the three it violates.

## Software solutions for two processes

### Attempt 1: a lock variable

```c
while (lock == 1) ;   /* spin */
lock = 1;
/* critical section */
lock = 0;
```

**Fails mutual exclusion.** Both processes can see `lock == 0`, both leave the loop, and both set it to 1. Checking and setting are two separate steps: the same race we are trying to cure.

### Attempt 2: strict alternation

```c
/* process i, other process j */
while (turn != i) ;
/* critical section */
turn = j;
```

**Mutual exclusion holds** (turn has one value), **bounded waiting holds** (they alternate), but **progress fails**. If process 0 leaves its critical section, sets `turn = 1`, and wants to enter again while process 1 is busy in its long remainder section, process 0 must wait for a process that does not even want the critical section.

### Attempt 3: flags

```c
flag[i] = true;
while (flag[j]) ;
/* critical section */
flag[i] = false;
```

**Mutual exclusion holds**, but if both set their flags before either tests, each waits for the other for ever: **progress fails** (deadlock).

### Peterson's solution

Peterson combined the flag (I want to enter) with a turn variable (you go first, if you also want to):

```c
/* shared: bool flag[2] = {false, false}; int turn; */
flag[i] = true;          /* I want in */
turn = j;                /* but you go first */
while (flag[j] && turn == j) ;
/* critical section */
flag[i] = false;
```

**Why mutual exclusion holds.** Suppose both are in the critical section. Each passed its loop, so for process 0 either `flag[1]` was false or `turn == 0`, and for process 1 either `flag[0]` was false or `turn == 1`. Both flags are true (each set its own before looping and has not cleared it), so we need `turn == 0` when 0 tested and `turn == 1` when 1 tested. `turn` was written by both; whoever wrote it **last** wrote the other's number and so must have seen it unchanged when testing, meaning that process is still spinning. Contradiction.

**Progress.** If only process $i$ wants in, `flag[j]` is false and it enters at once. If both want in, `turn` has one value, so exactly one of them passes.

**Bounded waiting.** When process $j$ leaves, it clears `flag[j]`. If it tries again it first sets `turn = i`, which lets $i$ in. So $i$ waits at most one turn of $j$.

A brute-force check is a good habit for such arguments. This program explores every interleaving of the two processes, statement by statement, assuming each statement is atomic and memory is sequentially consistent:

```python
"""Explore every interleaving of two processes and test an entry protocol."""
def check(make):
    progs = [make(0), make(1)]
    start = ((0, 0), (("flag0", 0), ("flag1", 0), ("lock", 0), ("turn", 0)))
    seen, todo, edges = {start}, [start], {}
    while todo:
        pcs, mem = todo.pop()
        m = dict(mem)
        if all(progs[i][pcs[i]][0] == "cs" for i in (0, 1)):
            return "mutual exclusion FAILS"
        nxt = []
        for i in (0, 1):
            op = progs[i][pcs[i]]
            m2, pc = dict(m), pcs[i] + 1
            if op[0] == "set":
                m2[op[1]] = op[2]
            elif op[0] == "spin" and op[1](m):
                pc = pcs[i]              # condition still true: keep spinning
            pc %= len(progs[i])
            new = list(pcs); new[i] = pc
            nxt.append((tuple(new), tuple(sorted(m2.items()))))
        edges[(pcs, mem)] = nxt
        for s in nxt:
            if s not in seen:
                seen.add(s); todo.append(s)
    # can some process still reach its critical section from every state?
    good = {s for s in seen if any(progs[i][s[0][i]][0] == "cs" for i in (0, 1))}
    changed = True
    while changed:
        changed = False
        for s, nx in edges.items():
            if s not in good and any(t in good for t in nx):
                good.add(s); changed = True
    return "safe" if good == seen else "can get stuck (deadlock)"

def naive_flags(i):
    j = 1 - i
    return [("set", f"flag{i}", 1), ("spin", lambda m: m[f"flag{j}"] == 1),
            ("cs",), ("set", f"flag{i}", 0)]

def lock_variable(i):
    return [("spin", lambda m: m["lock"] == 1), ("set", "lock", 1),
            ("cs",), ("set", "lock", 0)]

def peterson(i):
    j = 1 - i
    return [("set", f"flag{i}", 1), ("set", "turn", j),
            ("spin", lambda m: m[f"flag{j}"] == 1 and m["turn"] == j),
            ("cs",), ("set", f"flag{i}", 0)]

for name, alg in [("lock variable", lock_variable), ("naive flags", naive_flags), ("Peterson", peterson)]:
    print(f"{name:14s} {check(alg)}")
```

It prints `lock variable  mutual exclusion FAILS`, `naive flags    can get stuck (deadlock)` and `Peterson       safe`.

> **A modern caveat.** Real processors and compilers reorder memory operations for speed, so Peterson's algorithm as written can fail on today's multicore machines unless memory barriers are added. It remains the standard exam example because it shows the logic so clearly.

## Hardware help: atomic instructions

Disabling interrupts during the critical section works on a single processor (no other thread can run), but it is dangerous to let user programs do it and useless on multiprocessors. Instead, processors provide instructions that read and modify a memory word **atomically**, in one indivisible step.

```c
/* executed atomically by the hardware */
bool test_and_set(bool *target) {
    bool old = *target;
    *target = true;
    return old;
}

/* spinlock */
while (test_and_set(&lock)) ;   /* spin while it was already true */
/* critical section */
lock = false;
```

The first process to call `test_and_set` gets back `false` and enters; everyone else gets `true` and spins. Mutual exclusion and progress hold, but **bounded waiting does not**: an unlucky process may lose every race. (A slightly longer algorithm, which passes the lock to the next waiting process in round-robin order, fixes that.) **Compare-and-swap** (`CAS(addr, expected, new)`: write `new` only if the word still equals `expected`) is the other common primitive and is the basis of lock-free data structures.

Spinlocks **busy-wait**: a spinning thread burns processor time. That is fine for very short critical sections on a multiprocessor, wasteful otherwise. For longer waits we want a thread to sleep, which is what semaphores give.

## Semaphores

A **semaphore** $S$ is an integer with two atomic operations (Dijkstra's P and V):

```c
wait(S):    /* also called P or down */
    S.value--;
    if (S.value < 0) { add this process to S.queue; block(); }

signal(S):  /* also called V or up */
    S.value++;
    if (S.value <= 0) { remove a process P from S.queue; wakeup(P); }
```

In this implementation, a negative value $-k$ means $k$ processes are waiting. (Textbooks also give the busy-waiting definition, `while (S <= 0); S--;`, where the value never goes negative. The final value after a sequence of operations is the same.)

- A **binary semaphore** (values 0 and 1), initialised to 1, is a lock: `wait(mutex); critical section; signal(mutex);`.
- A **counting semaphore** initialised to $n$ lets up to $n$ processes in at once: $n$ identical printers, $n$ buffer slots.

**Worked example 1.** A counting semaphore starts at 4. Processes perform 9 wait operations and 7 signal operations, in some order, and all of them eventually complete. What is the final value?

Each wait subtracts 1, each signal adds 1: $4 - 9 + 7 = $ **2**. The order changes who blocks along the way, not the final value.

**Worked example 2 (ordering).** Statement $S_1$ must run before $S_2$ and $S_3$, and $S_4$ only after both $S_2$ and $S_3$. Use semaphores `a, b, c, d`, all starting at 0:

```text
P1: S1; signal(a); signal(b);
P2: wait(a); S2; signal(c);
P3: wait(b); S3; signal(d);
P4: wait(c); wait(d); S4;
```

The rule: **signal after** the statement that must come first, **wait before** the statement that must come later, one semaphore per arrow of the precedence graph.

### Producer and consumer with a bounded buffer

A producer puts items into a buffer of $N$ slots; a consumer takes them out. The producer must wait when the buffer is full, the consumer when it is empty, and the two must not corrupt the buffer by updating it at once. Three semaphores:

```figure The bounded buffer with N = 8 slots, 3 of them full. The semaphores count exactly this: full = 3 items to take, empty = 5 free slots, and mutex guards the buffer itself.
<svg viewBox="0 0 560 230" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Eight-slot buffer with three full slots between a producer and a consumer, with semaphore values full 3, empty 5, mutex 1">
<rect width="560" height="230" fill="#f7f8fe"/>
<defs><marker id="bb" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 z" fill="#1b2160"/></marker></defs>
<g font-family="sans-serif" font-size="13" fill="#1b2160" text-anchor="middle">
<rect x="10" y="60" width="100" height="56" rx="8" fill="#dfe5ff" stroke="#2a3bd1" stroke-width="2"/><text x="60" y="93">Producer</text>
<rect x="450" y="60" width="100" height="56" rx="8" fill="#ffd7cc" stroke="#e8553a" stroke-width="2"/><text x="500" y="93">Consumer</text>
<g stroke="#1b2160" stroke-width="1.5">
<rect x="140" y="68" width="35" height="40" fill="#fff"/><rect x="175" y="68" width="35" height="40" fill="#fff"/><rect x="210" y="68" width="35" height="40" fill="#fff"/><rect x="245" y="68" width="35" height="40" fill="#fff"/><rect x="280" y="68" width="35" height="40" fill="#fff"/>
<rect x="315" y="68" width="35" height="40" fill="#15803d"/><rect x="350" y="68" width="35" height="40" fill="#15803d"/><rect x="385" y="68" width="35" height="40" fill="#15803d"/>
</g>
<line x1="110" y1="88" x2="136" y2="88" stroke="#1b2160" stroke-width="2" marker-end="url(#bb)"/><line x1="420" y1="88" x2="446" y2="88" stroke="#1b2160" stroke-width="2" marker-end="url(#bb)"/>
<text x="280" y="52">buffer, N = 8 (new items enter on the left, old ones leave on the right)</text>
<rect x="60" y="150" width="130" height="50" rx="6" fill="#fff" stroke="#15803d" stroke-width="2"/><text x="125" y="171" font-weight="bold" fill="#15803d">full = 3</text><text x="125" y="189" font-size="12">consumer waits on it</text>
<rect x="215" y="150" width="130" height="50" rx="6" fill="#fff" stroke="#2a3bd1" stroke-width="2"/><text x="280" y="171" font-weight="bold" fill="#2a3bd1">empty = 5</text><text x="280" y="189" font-size="12">producer waits on it</text>
<rect x="370" y="150" width="130" height="50" rx="6" fill="#fff" stroke="#b7791f" stroke-width="2"/><text x="435" y="171" font-weight="bold" fill="#b7791f">mutex = 1</text><text x="435" y="189" font-size="12">guards the buffer</text>
<text x="280" y="222" font-size="12" fill="#64748b">full + empty = N whenever no one is between its wait and its signal</text>
</g></svg>
```

```text
semaphore mutex = 1, empty = N, full = 0;

producer:                       consumer:
  while (true) {                  while (true) {
    item = produce();               wait(full);
    wait(empty);                    wait(mutex);
    wait(mutex);                    item = remove();
    insert(item);                   signal(mutex);
    signal(mutex);                  signal(empty);
    signal(full);                   consume(item);
  }                               }
```

**The trap: the order of the two waits.** Suppose the producer did `wait(mutex)` first, then `wait(empty)`. If the buffer is full, the producer takes the mutex and then sleeps on `empty`, still holding the mutex. The consumer, which would free a slot, blocks on `wait(mutex)`. Neither can move: **deadlock**. The order of the two *signals* does not matter, since a signal never blocks.

### Readers and writers

Many threads may **read** a shared record at the same time, but a **writer** needs it alone. The first readers-writers solution gives readers priority:

```text
semaphore rw = 1, mutex = 1;  int readcount = 0;

writer:                         reader:
  wait(rw);                       wait(mutex);
  write();                        readcount++;
  signal(rw);                     if (readcount == 1) wait(rw);   /* first reader locks out writers */
                                  signal(mutex);
                                  read();
                                  wait(mutex);
                                  readcount--;
                                  if (readcount == 0) signal(rw); /* last reader lets writers in */
                                  signal(mutex);
```

`mutex` protects `readcount`; `rw` is held by a writer, or by the readers as a group. A steady stream of readers keeps `readcount` above zero for ever, so **writers can starve**. The second readers-writers problem gives writers priority instead, and then readers can starve.

### Dining philosophers

Five philosophers sit at a round table with one chopstick between each pair; each needs both neighbouring chopsticks to eat. If each picks up the left chopstick and then waits for the right, all five can wait for ever. Fixes: allow at most four at the table, make one philosopher pick up right then left, or pick up both only when both are free. This is a deadlock in miniature, analysed fully in [the deadlock lesson](/lessons/deadlock).

## Monitors

Semaphores are powerful and easy to misuse: one swapped `wait`, one forgotten `signal`, and the program deadlocks or races. A **monitor** is a language construct that bundles shared data with the procedures that use it and guarantees that **only one process is active inside the monitor at a time**. The programmer never writes the mutual-exclusion code.

For waiting on conditions, a monitor has **condition variables** with two operations:

- `x.wait()`: release the monitor and sleep on $x$'s queue;
- `x.signal()`: wake one process sleeping on $x$; if none is sleeping, **nothing happens** (unlike a semaphore's signal, it is not remembered).

```figure A monitor. Processes queue at the entry; one at a time runs a procedure inside. A process that calls x.wait() leaves the inside and joins x's queue until someone calls x.signal().
<svg viewBox="0 0 560 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Monitor box with entry queue on the left, shared data and procedures inside, and condition variable queues x and y on the right">
<rect width="560" height="240" fill="#f7f8fe"/>
<defs><marker id="mm" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 z" fill="#1b2160"/></marker></defs>
<g font-family="sans-serif" font-size="13" fill="#1b2160" text-anchor="middle">
<text x="70" y="40" font-weight="bold">entry queue</text>
<g fill="#dfe5ff" stroke="#2a3bd1"><circle cx="30" cy="110" r="13"/><circle cx="62" cy="110" r="13"/><circle cx="94" cy="110" r="13"/></g>
<line x1="110" y1="110" x2="166" y2="110" stroke="#1b2160" stroke-width="2" marker-end="url(#mm)"/>
<rect x="170" y="30" width="220" height="180" rx="12" fill="#fff" stroke="#1b2160" stroke-width="2.5"/>
<text x="280" y="54" font-weight="bold">monitor</text>
<rect x="190" y="66" width="180" height="40" rx="6" fill="#fde68a" stroke="#b7791f"/><text x="280" y="91">shared data</text>
<rect x="190" y="116" width="180" height="40" rx="6" fill="#dcfce7" stroke="#15803d"/><text x="280" y="141">procedures put(), get()</text>
<circle cx="280" cy="184" r="13" fill="#2a3bd1"/><text x="335" y="189" font-size="12">one active</text>
<text x="475" y="40" font-weight="bold">condition queues</text>
<text x="420" y="88" text-anchor="start">x</text><g fill="#ffd7cc" stroke="#e8553a"><circle cx="450" cy="84" r="12"/><circle cx="480" cy="84" r="12"/></g>
<text x="420" y="148" text-anchor="start">y</text><g fill="#ffd7cc" stroke="#e8553a"><circle cx="450" cy="144" r="12"/></g>
<path d="M390 100 Q405 92 414 88" stroke="#e8553a" stroke-width="1.6" fill="none" marker-end="url(#mm)"/>
<text x="470" y="186" font-size="12">x.wait() sends one here;</text><text x="470" y="203" font-size="12">x.signal() lets one back</text>
</g></svg>
```

**Who runs after a signal?** If P signals Q, both cannot be inside. In **Hoare** semantics Q runs at once and P waits; in **Mesa** semantics (used by Java, pthreads and Python) P carries on and Q merely becomes ready. Under Mesa, by the time Q runs the condition may have changed again, so waits must sit in a **while** loop, never an `if`. Here is the bounded buffer as a monitor in Python, whose `Condition` objects follow Mesa semantics:

```python
import threading

class BoundedBuffer:
    """A monitor: one lock guards everything, condition variables for waiting."""
    def __init__(self, n):
        self.items, self.n = [], n
        self.lock = threading.Lock()
        self.not_full = threading.Condition(self.lock)
        self.not_empty = threading.Condition(self.lock)

    def put(self, x):
        with self.lock:
            while len(self.items) == self.n:      # while, not if
                self.not_full.wait()
            self.items.append(x)
            self.not_empty.notify()

    def get(self):
        with self.lock:
            while not self.items:
                self.not_empty.wait()
            x = self.items.pop(0)
            self.not_full.notify()
            return x

buf, total = BoundedBuffer(3), []
producer = threading.Thread(target=lambda: [buf.put(i) for i in range(1, 101)])
consumer = threading.Thread(target=lambda: total.append(sum(buf.get() for _ in range(100))))
producer.start(); consumer.start(); producer.join(); consumer.join()
print(total[0])   # 5050: every item arrived exactly once
```

It prints **5050**, the sum of 1 to 100, every time.

## Talking between processes

Threads share memory; separate processes do not, so the operating system offers **inter-process communication**:

- **Shared memory**: the kernel maps the same physical pages into both address spaces. Fast (no copying once set up), but the processes must synchronise themselves, with exactly the tools above.
- **Message passing**: `send(dest, msg)` and `receive(src, msg)` through the kernel. Slower (each message is copied), but synchronisation comes built in. Sends and receives may be **blocking** (synchronous) or **non-blocking**; messages may go **directly** to a named process or **indirectly** through a mailbox. A blocking send with a blocking receive is a **rendezvous**.
- **Pipes**: a one-way byte stream between related processes, as in `ls | wc -l`. A full pipe blocks the writer and an empty one blocks the reader, so a pipe is a bounded buffer that the kernel manages for you.

## A harder worked example: how low can the counter go?

**Question.** Two processes each run `for (i = 0; i < 5; i++) x = x + 1;` on a shared `x` that starts at 0, where each `x = x + 1` is a separate load and store. What are the smallest and largest final values of `x`?

**Largest:** no interleaving loses anything: **10**.

**Smallest:** the trick most students miss. The answer is **2**, not 5:

1. P loads 0 (holds it in a register) and pauses.
2. Q runs four full iterations: `x` = 4.
3. P stores 1, wiping out Q's work. `x` = 1.
4. Q loads 1 for its fifth iteration and pauses.
5. P runs its remaining four iterations: `x` = 5.
6. Q stores 2. **Final value 2.**

**Why not 1?** The final value is whatever the last store wrote, which is (the value its load read) + 1. Every store writes at least 1, so a load reads 0 only if no store has happened yet. The last store belongs to some process's fifth iteration, and that iteration's load comes after the same process's own first store, so it reads at least 1. Hence the final value is at least 2. A brute-force search over all interleavings agrees: for any number of iterations $n \ge 2$ per process, the final value ranges over 2 to $2n$.

## Shortcuts and traps

- **Name the violated property precisely.** Strict alternation: progress fails. Naive flags: progress fails (deadlock). Lock variable: mutual exclusion fails. Test-and-set spinlock: bounded waiting fails.
- **Semaphore final value = initial − waits + signals**, whatever the order (if all complete).
- **Negative semaphore value $-k$**: $k$ processes are waiting (in the blocking implementation).
- **Producer-consumer: wait on the counting semaphore before the mutex.** Reversed, it deadlocks. Signals can go in either order.
- **First readers-writers starves writers**; the second starves readers.
- **Monitor signal with nobody waiting is lost**; a semaphore signal is remembered in the count.
- **Mesa semantics needs `while` around `wait`.**
- **Peterson for two processes, with three properties.** It fails without memory barriers on real multicore hardware.
- **`x++` race between two processes each looping $n$ times: the minimum is 2**, not $n$.

## Test yourself

<details><summary>1. Two processes use: while (turn != i); critical section; turn = 1 - i. Which of the three properties fail?</summary>

Mutual exclusion and bounded waiting hold. **Progress fails**: a process that wants to re-enter must wait for the other to take its turn, even if the other is not interested.
</details>

<details><summary>2. A counting semaphore starts at 7. Then 20 wait and 15 signal operations complete. Final value?</summary>

$7 - 20 + 15 = $ **2**.
</details>

<details><summary>3. In the bounded-buffer solution, the consumer does wait(mutex) before wait(full). What can happen?</summary>

When the buffer is empty, the consumer takes the mutex and sleeps on `full`. The producer then blocks on `wait(mutex)` and can never add an item: **deadlock**.
</details>

<details><summary>4. Why does a test-and-set spinlock not satisfy bounded waiting?</summary>

When the lock is released, whichever spinning process happens to execute `test_and_set` first wins. Nothing stops the same fast process winning every time, so a slow one can wait for ever.
</details>

<details><summary>5. Write semaphores so that statement A in process P1 runs before statement B in process P2, and B before C in process P3.</summary>

Two semaphores `s = 0`, `t = 0`. P1: `A; signal(s);`. P2: `wait(s); B; signal(t);`. P3: `wait(t); C;`.
</details>

<details><summary>6. In the first readers-writers solution, why is wait(rw) done only by the first reader?</summary>

The readers hold `rw` as a group: the first reader in locks writers out, and later readers just join without touching `rw`. The last reader out releases it. If every reader waited on `rw`, readers would exclude each other, losing the point of concurrent reading.
</details>

<details><summary>7. Three processes each run x = x + 1 once (load, then store) on x = 0. What final values are possible?</summary>

The last store writes (its load) + 1. Loads can see 0, 1 or 2 depending on the interleaving, and every value is reachable: **1, 2 or 3**.
</details>
