---
slug: processes-and-threads
title: Processes, threads and system calls
subject: Operating systems
unit: Operating systems
exams: gate, iiith
level: Beginner to exam level
summary: What a process is and what the operating system keeps about it, how a program asks the kernel for help through system calls, how fork, exec and wait work (with fork puzzles you can run), the life cycle of a process, what a context switch costs, and how threads differ from processes at user and kernel level.
refs:
  - OSTEP: Operating Systems, Three Easy Pieces (free book), chapters on processes and the process API | https://pages.cs.wisc.edu/~remzi/OSTEP/
  - NPTEL: Operating System Fundamentals (IIT Kharagpur) | https://nptel.ac.in/courses/106105214
  - MIT OpenCourseWare 6.828: Operating System Engineering | https://ocw.mit.edu/courses/6-828-operating-system-engineering-fall-2012/
  - Linux man-pages: fork(2) | https://man7.org/linux/man-pages/man2/fork.2.html
  - Wikipedia: Thread (computing) | https://en.wikipedia.org/wiki/Thread_(computing)
---

## Eight lines from one program

Compile and run this.

```c
#include <stdio.h>
#include <unistd.h>
#include <sys/wait.h>
int main(void) {
    fork(); fork(); fork();
    printf("hi\n");
    while (wait(NULL) > 0) ;     /* wait for all my children */
    return 0;
}
```

It prints `hi` **eight** times. There is one `printf` in the source, but by the time it runs there are eight copies of the program running, each about to execute it. Each `fork()` takes the process that calls it and makes a second, almost identical one. One process becomes 2, then 4, then 8.

To understand why, and to answer every fork puzzle an exam can set, you need to know what a **process** is. That is where we start.

## What a process is

A **program** is a file: instructions and data sitting on disk. A **process** is a program **in execution**: the instructions plus everything needed to run them right now. Run the same program twice and you get two processes.

A process has:

- an **address space**: its code (text), global data, heap and stack (the same layout described in [runtime environments](/lessons/runtime-environments));
- the **CPU state**: the program counter, the stack pointer and the other registers;
- **operating-system resources**: open files, the current directory, signal handlers, its user ID.

The kernel keeps all of this, except the memory contents themselves, in a **process control block** (PCB) for each process: process ID, state, saved registers and program counter, scheduling information (priority, time used), memory-management information (page table), open-file table, and accounting data. The PCB is how the kernel can stop a process and later restart it as though nothing happened.

## Asking the kernel: system calls

A user program cannot touch the disk, the network or another process's memory directly. The processor enforces this with a **mode bit**:

- in **user mode**, privileged instructions (I/O, changing page tables, disabling interrupts) are refused;
- in **kernel mode**, everything is allowed.

So to read a file, a program makes a **system call**. The library function (`read` in C) puts a call number and the arguments in agreed places and executes a special **trap** instruction (`syscall` on x86-64). The trap switches to kernel mode and jumps to a fixed kernel entry point, which looks up the call number in a table, does the work, and returns to user mode at the instruction after the trap.

Typical system calls: process control (`fork`, `exec`, `exit`, `wait`), files (`open`, `read`, `write`, `close`), devices (`ioctl`), information (`getpid`, `time`), communication (`pipe`, `socket`, `mmap`).

Not everything that looks like one is one. `printf` is a library function: it formats text into a buffer in user space and calls `write` only when the buffer is flushed. `strlen` and `sqrt` never enter the kernel at all.

> A system call is a deliberate trap into the kernel. It costs a mode switch, but not necessarily a context switch.

## fork, exec and wait

### fork

`fork()` creates a **child** that is a copy of the parent: same code, same values in every variable, same open files, same program counter (both continue from the line after `fork`). The only difference is the return value:

- in the **child**, `fork()` returns **0**;
- in the **parent**, it returns the child's process ID (a positive number);
- on failure, it returns $-1$ in the parent and no child is made.

After the copy, the two address spaces are **separate**. A change in one is invisible to the other:

```c
#include <stdio.h>
#include <unistd.h>
#include <sys/wait.h>
int main(void) {
    int x = 10;
    pid_t p = fork();
    if (p == 0) { x = x + 5; printf("child  x = %d at %p\n", x, (void *)&x); }
    else { wait(NULL); x = x - 5; printf("parent x = %d at %p\n", x, (void *)&x); }
    return 0;
}
```

One run printed `child  x = 15 at 0x7ffe174fbb70` and `parent x = 5 at 0x7ffe174fbb70`. The **same virtual address**, two **different values**. Each process has its own page table, so the same virtual address maps to different physical memory. GATE has asked exactly this: after `fork`, a variable's virtual address is the same in parent and child, its physical address is not. (Modern kernels use **copy-on-write**: the pages are shared until one side writes, and only then copied. The effect is the same.)

### exec

`exec` (the family `execl`, `execvp`, ...) **replaces** the calling process's program with a new one: new code, new data, new stack, same process ID and open files. If it succeeds it never returns, so nothing after it runs. The shell runs a command by `fork`, then `exec` in the child, while the parent `wait`s.

### wait, exit, zombies and orphans

`exit` ends a process. Its memory is freed at once, but its PCB entry stays until the parent collects the exit status with `wait`. In between, the process is a **zombie**. If the parent dies first, the child is an **orphan** and is adopted by a system process (`init` or `systemd`, process ID 1 on Linux), which waits for it.

## Fork puzzles, solved

The rule that solves them all: **every process alive at a `fork()` makes one child, and both continue from the same point with different return values.**

### Straight-line forks

$n$ forks in a row give $2^n$ processes, so $2^n - 1$ **children** (the original is not a child). Three forks: 8 processes, 7 children, 8 lines of `hi`.

### Forks in a loop

```c
for (int i = 0; i < n; i++) fork();
```

Each iteration doubles the number of processes: $2^n$ in total, $2^n - 1$ created. The same count as straight-line forks, because the loop is just $n$ forks in a row.

### Forks inside conditions

`&&` and `||` are **short-circuit**: the right side is evaluated only when needed. So the second `fork()` runs only in some processes.

```c
if (fork() || fork()) fork();
printf("x\n");
```

Trace it. Write P for the original.

1. P's first `fork()` makes C1. In P it returned non-zero, so `||` is already true: P skips the second fork and enters the `if`.
2. In C1 the first fork returned 0, so C1 must evaluate the second `fork()`, making C3. In C1 that returned non-zero: true. In C3 it returned 0: false.
3. Those for which the condition is true (P and C1) run the inner `fork()`, making C2 and C4.
4. Everyone prints: P, C1, C2, C3, C4. **5 lines.**

```figure The process tree for if (fork() || fork()) fork(). Each edge is one fork, labelled with which fork() made it. C3 is the only process whose condition was false.
<svg viewBox="0 0 560 270" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Process tree: P makes C1 by the first fork and C2 by the inner fork; C1 makes C3 by the second fork and C4 by the inner fork">
<rect width="560" height="270" fill="#f7f8fe"/>
<g stroke="#64748b" stroke-width="2"><line x1="280" y1="50" x2="170" y2="130"/><line x1="280" y1="50" x2="420" y2="130"/><line x1="170" y1="130" x2="90" y2="215"/><line x1="170" y1="130" x2="250" y2="215"/></g>
<g font-family="sans-serif" font-size="14" text-anchor="middle">
<rect x="245" y="30" width="70" height="36" rx="8" fill="#dfe5ff" stroke="#2a3bd1" stroke-width="2"/><text x="280" y="53" fill="#1b2160" font-weight="bold">P</text>
<rect x="135" y="112" width="70" height="36" rx="8" fill="#dfe5ff" stroke="#2a3bd1" stroke-width="2"/><text x="170" y="135" fill="#1b2160" font-weight="bold">C1</text>
<rect x="385" y="112" width="70" height="36" rx="8" fill="#dcfce7" stroke="#15803d" stroke-width="2"/><text x="420" y="135" fill="#1b2160" font-weight="bold">C2</text>
<rect x="55" y="197" width="70" height="36" rx="8" fill="#ffd7cc" stroke="#e8553a" stroke-width="2"/><text x="90" y="220" fill="#1b2160" font-weight="bold">C3</text>
<rect x="215" y="197" width="70" height="36" rx="8" fill="#dcfce7" stroke="#15803d" stroke-width="2"/><text x="250" y="220" fill="#1b2160" font-weight="bold">C4</text>
<text x="200" y="82" fill="#1b2160" font-size="13">1st fork</text><text x="380" y="82" fill="#15803d" font-size="13">inner fork</text>
<text x="100" y="170" fill="#e8553a" font-size="13">2nd fork</text><text x="245" y="170" fill="#15803d" font-size="13">inner fork</text>
<text x="90" y="255" fill="#e8553a" font-size="13">condition false</text>
<text x="470" y="210" fill="#1b2160" font-size="13">5 processes</text><text x="470" y="230" fill="#1b2160" font-size="13">5 lines printed</text>
</g></svg>
```

With `&&` instead, `if (fork() && fork()) fork();` gives **4** processes: the child of the first fork gets 0 and skips everything; the parent forks again; only the parent (true on both) does the inner fork. Both counts were checked by running the programs with gcc.

### A hard one: what does each process print?

```c
#include <stdio.h>
#include <unistd.h>
#include <sys/wait.h>
int main(void) {
    setbuf(stdout, NULL);                 /* print immediately, no buffering */
    int n = 0;
    for (int i = 0; i < 4; i++) if (fork() == 0) n++;
    printf("%d\n", n);
    while (wait(NULL) > 0) ;
    return 0;
}
```

There are $2^4 = 16$ processes. Each process is decided by four choices: at each of the four forks, it was either the child (and did `n++`) or the parent. So `n` counts how many times this process was "the child". The number of processes printing $k$ is $\binom{4}{k}$: one prints 0, four print 1, six print 2, four print 3, one prints 4. Running it and counting the lines gives exactly **1, 4, 6, 4, 1**.

### The buffering trap

```c
#include <stdio.h>
#include <unistd.h>
#include <sys/wait.h>
int main(void) {
    printf("A");            /* no newline: stays in the stdio buffer */
    fork();
    printf("B\n");
    while (wait(NULL) > 0) ;
    return 0;
}
```

You might expect `A` once and `B` twice. It prints `AB` **twice**. `printf("A")` only put `A` into a buffer in user memory; `fork` copied that buffer into the child; each process later flushed its own copy. If output goes to a file or a pipe, stdout is fully buffered and even text with a newline is duplicated: piping the loop `for (i = 0; i < 3; i++) if (fork() == 0) printf(...)` into `uniq -c` showed 4 copies of every line instead of 1, 2 and 4. Exam questions assume output appears the moment `printf` runs; real programs call `fflush(stdout)` before `fork` to make that true.

## The life of a process

A process moves through a small set of **states**.

```figure The five-state model. Only one process per CPU can be Running. A process waiting for I/O goes to Waiting, never straight back to Running: when the I/O finishes it joins the Ready queue.
<svg viewBox="0 0 560 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="State diagram with New, Ready, Running, Waiting and Terminated and labelled transitions between them">
<rect width="560" height="260" fill="#f7f8fe"/>
<g font-family="sans-serif" font-size="14" text-anchor="middle">
<ellipse cx="70" cy="70" rx="50" ry="24" fill="#fff" stroke="#64748b" stroke-width="2"/><text x="70" y="75" fill="#1b2160">New</text>
<ellipse cx="200" cy="140" rx="55" ry="26" fill="#dfe5ff" stroke="#2a3bd1" stroke-width="2"/><text x="200" y="145" fill="#1b2160" font-weight="bold">Ready</text>
<ellipse cx="380" cy="140" rx="60" ry="26" fill="#dcfce7" stroke="#15803d" stroke-width="2"/><text x="380" y="145" fill="#1b2160" font-weight="bold">Running</text>
<ellipse cx="290" cy="225" rx="60" ry="24" fill="#ffd7cc" stroke="#e8553a" stroke-width="2"/><text x="290" y="230" fill="#1b2160" font-weight="bold">Waiting</text>
<ellipse cx="490" cy="60" rx="60" ry="24" fill="#fff" stroke="#64748b" stroke-width="2"/><text x="490" y="65" fill="#1b2160">Terminated</text>
</g>
<g stroke="#1b2160" stroke-width="2" fill="none">
<path d="M105 88 L160 120"/>
<path d="M245 124 C280 100 310 100 335 120"/>
<path d="M335 160 C305 182 275 182 245 158"/>
<path d="M395 165 L340 205"/>
<path d="M240 205 L210 167"/>
<path d="M415 118 L455 80"/>
</g>
<g fill="#1b2160">
<polygon points="166,124 154,123 160,114"/><polygon points="340,124 328,122 333,112"/><polygon points="240,154 252,156 247,166"/>
<polygon points="334,209 339,198 346,207"/><polygon points="206,162 216,168 208,174"/><polygon points="460,75 456,86 448,79"/>
</g>
<g font-family="sans-serif" font-size="13" fill="#1b2160">
<text x="78" y="118">admitted</text><text x="290" y="95" text-anchor="middle">dispatch</text>
<text x="290" y="196" text-anchor="middle">interrupt / time-out</text>
<text x="380" y="200">I/O or event wait</text><text x="130" y="200">I/O done</text>
<text x="440" y="110">exit</text>
</g></svg>
```

- **New**: being created; the PCB is being set up.
- **Ready**: could run, waiting for a CPU. Ready processes sit in the ready queue.
- **Running**: executing on a CPU.
- **Waiting** (blocked): waiting for an event, such as I/O completing or a lock becoming free. It cannot run even if a CPU is free.
- **Terminated**: finished; a zombie until the parent waits.

Many systems add **suspended ready** and **suspended waiting**: the process has been swapped out of memory to disk by the medium-term scheduler, and must be swapped in before it can run.

Exam favourites: Running to Ready happens only with **preemption** (a timer interrupt or a higher-priority arrival); in a non-preemptive system a running process leaves the CPU only by blocking or exiting. Waiting to Running is **not** a transition. With $n$ CPUs, at most $n$ processes are Running; any number can be Ready or Waiting.

### Context switches

When the CPU moves from one process to another, the kernel performs a **context switch**:

1. Save the running process's registers and program counter in its PCB, and set its state (Ready or Waiting).
2. Choose the next process (the scheduler's job, see [CPU and disk scheduling](/lessons/cpu-and-disk-scheduling)).
3. Load the new process's registers, switch the address space (load its page table base; this usually makes the TLB's old entries useless), set its state to Running, and resume it.

This is pure overhead: no user work is done during it, typically microseconds. Hidden costs (cold caches and TLB) are often larger than the switch itself. Do not confuse it with a **mode switch** (user to kernel and back, as in every system call), which keeps the same process and is much cheaper.

## Threads

A process with one program counter can do one thing at a time. A **thread** is a separate flow of control *inside* a process. All threads of a process share the address space and resources; each has only what it needs to run on its own.

```figure One process with three threads. The code, global data, heap and open files are shared. Each thread has its own registers, program counter and stack.
<svg viewBox="0 0 560 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="A process box containing shared code, data, heap and files across the top and three thread columns each with registers, program counter and stack">
<rect width="560" height="260" fill="#f7f8fe"/>
<rect x="20" y="15" width="520" height="232" rx="10" fill="none" stroke="#1b2160" stroke-width="2"/>
<g font-family="sans-serif" font-size="14" text-anchor="middle">
<text x="280" y="38" fill="#1b2160" font-weight="bold">Process: one address space</text>
<rect x="40" y="50" width="110" height="40" fill="#dfe5ff" stroke="#2a3bd1" stroke-width="2"/><text x="95" y="75" fill="#1b2160">code</text>
<rect x="165" y="50" width="110" height="40" fill="#dfe5ff" stroke="#2a3bd1" stroke-width="2"/><text x="220" y="75" fill="#1b2160">global data</text>
<rect x="290" y="50" width="110" height="40" fill="#dfe5ff" stroke="#2a3bd1" stroke-width="2"/><text x="345" y="75" fill="#1b2160">heap</text>
<rect x="415" y="50" width="105" height="40" fill="#dfe5ff" stroke="#2a3bd1" stroke-width="2"/><text x="467" y="75" fill="#1b2160">open files</text>
<text x="280" y="112" fill="#2a3bd1" font-size="13">shared by all threads</text>
<rect x="55" y="125" width="130" height="110" rx="6" fill="#fff" stroke="#e8553a" stroke-width="2"/><text x="120" y="146" fill="#1b2160" font-weight="bold">thread 1</text><text x="120" y="172" fill="#1b2160">registers, PC</text><rect x="75" y="185" width="90" height="38" fill="#ffd7cc" stroke="#e8553a"/><text x="120" y="209" fill="#1b2160">stack</text>
<rect x="215" y="125" width="130" height="110" rx="6" fill="#fff" stroke="#e8553a" stroke-width="2"/><text x="280" y="146" fill="#1b2160" font-weight="bold">thread 2</text><text x="280" y="172" fill="#1b2160">registers, PC</text><rect x="235" y="185" width="90" height="38" fill="#ffd7cc" stroke="#e8553a"/><text x="280" y="209" fill="#1b2160">stack</text>
<rect x="375" y="125" width="130" height="110" rx="6" fill="#fff" stroke="#e8553a" stroke-width="2"/><text x="440" y="146" fill="#1b2160" font-weight="bold">thread 3</text><text x="440" y="172" fill="#1b2160">registers, PC</text><rect x="395" y="185" width="90" height="38" fill="#ffd7cc" stroke="#e8553a"/><text x="440" y="209" fill="#1b2160">stack</text>
</g></svg>
```

| | Shared by threads of a process | Private to each thread |
|---|---|---|
| Memory | code, global and static data, heap | stack (local variables) |
| CPU state | | program counter, registers, stack pointer |
| OS resources | open files, signal handlers, process ID, current directory | thread ID, scheduling state |

Why threads? Creating a thread and switching between threads of the same process is much cheaper than for processes (no new address space, no page-table switch). Threads communicate through shared memory for free. And a multi-threaded process can use several CPUs at once. The price: shared memory means **race conditions**, the subject of [synchronisation](/lessons/synchronisation).

### User-level and kernel-level threads

Who manages the threads?

- **User-level threads** are managed by a library inside the process; the kernel sees one process. Creating and switching them needs no system call, so it is very fast. But if one thread makes a blocking system call, the kernel blocks the whole process, and all its threads stop. And since the kernel schedules only the process, two user threads can never run on two CPUs at the same moment.
- **Kernel-level threads** are known to and scheduled by the kernel. Each can block independently and they run in parallel on several CPUs, but creating and switching them needs the kernel, so it is slower.

The mapping between them gives three models:

- **Many-to-one**: many user threads on one kernel thread. Fast, but one blocking call blocks all, and there is no parallelism.
- **One-to-one**: each user thread is a kernel thread. Linux (NPTL) and Windows work this way.
- **Many-to-many**: $m$ user threads multiplexed over $n \le m$ kernel threads, getting much of both benefits at the cost of complexity.

## Shortcuts and traps

- **$n$ forks executed by everyone give $2^n$ processes and $2^n - 1$ children.** Count "child processes created" and "total processes" separately.
- **Short-circuit operators cut the tree.** Trace `&&` and `||` one process at a time, remembering the child gets 0 (false) and the parent a positive ID (true).
- **`fork` in the child returns 0**, not the child's own ID. The child gets its own ID with `getpid()`.
- **After `fork`, same virtual addresses, different physical memory.** Changes to variables are not shared.
- **Code after a successful `exec` never runs.**
- **Buffered output is copied by `fork`.** Text printed without a newline before a fork appears twice.
- **Waiting goes to Ready, never straight to Running.** Running to Ready needs preemption.
- **A system call is a mode switch, not necessarily a context switch.**
- **Threads share the heap and globals, not the stack.** A local variable in one thread is not visible by name to another.
- **User-level threads**: fast switching, kernel unaware, one blocking call blocks all, no true parallelism.

## Test yourself

<details><summary>1. A program runs fork() four times in a row, and every process reaches every fork. How many child processes are created?</summary>

$2^4 - 1 =$ **15** children (16 processes in total).
</details>

<details><summary>2. How many times is the line printed? if (fork() and-and fork()) fork(); printf a line. (and-and means the C operator for logical and.)</summary>

**4.** The first child gets 0 and skips the rest. The parent forks again; that child gets 0 and stops. The parent, true on both, makes one more child. Processes: parent and three children, each printing once.
</details>

<details><summary>3. In a process, x is a global variable at virtual address V. After fork, the child changes x. Is the parent's x changed? Is x at virtual address V in the child?</summary>

The parent's `x` is **not** changed: the child has its own copy. And yes, the child's `x` is at the **same virtual address V**, mapped to a different physical page (copied on write).
</details>

<details><summary>4. Which of these are shared by all threads of a process: the stack, the heap, the program counter, global variables, open files?</summary>

**Heap, global variables and open files** are shared. Each thread has its own **stack** and **program counter**.
</details>

<details><summary>5. Which transition is not possible in the five-state model: Ready to Running, Waiting to Ready, Waiting to Running, Running to Waiting?</summary>

**Waiting to Running.** A process whose I/O completes becomes Ready and must be chosen by the scheduler before it runs.
</details>

<details><summary>6. A user-level thread library maps all threads of a process onto one kernel thread. One thread calls read() on a slow disk. What happens to the other threads, and why?</summary>

They all **stop** until the read completes. The kernel sees only one schedulable entity; when it blocks in the system call, the whole process blocks, and the thread library never gets the CPU to switch to another thread.
</details>

<details><summary>7. What does this print, assuming output appears immediately? int i; for (i = 0; i lt 3; i++) if (fork() == 0) print i. (lt means less than.)</summary>

At $i = 0$, one process forks and its child prints 0. At $i = 1$, two processes fork and two children print 1. At $i = 2$, four children print 2. Total **7 lines**: one 0, two 1s, four 2s (in some interleaved order). Run with `setbuf(stdout, NULL)` this is exactly what appears.
</details>
