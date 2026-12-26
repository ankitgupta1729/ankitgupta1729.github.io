---
slug: io-interrupts-dma
title: I/O: programmed I/O, interrupts and DMA
subject: Computer architecture
unit: Computer organisation and architecture
exams: gate, iiith
level: Beginner to exam level
summary: How a processor talks to devices that are thousands of times slower than it, the three ways of moving data (polling, interrupts, DMA), how interrupts are recognised and prioritised, and how to work out the share of processor time each method costs, the numericals GATE asks.
refs:
  - NPTEL: Computer Architecture and Organization (IIT Kharagpur) | https://nptel.ac.in/courses/106105163
  - MIT OpenCourseWare 6.004: Computation Structures | https://ocw.mit.edu/courses/6-004-computation-structures-spring-2017/
  - Wikipedia: Direct memory access | https://en.wikipedia.org/wiki/Direct_memory_access
  - Wikipedia: Interrupt | https://en.wikipedia.org/wiki/Interrupt
  - Wikipedia: Polling (computer science) | https://en.wikipedia.org/wiki/Polling_(computer_science)
sims:
  - computer | Inside a computer in 3D
---

## Waiting for a parcel

You are expecting a parcel. You could walk to the front door every two minutes to check: you get nothing else done, and most trips are wasted. You could carry on working and let the **doorbell** tell you when it arrives: far better, though you still stop to sign for each box. Or, if a dozen boxes are coming, you could ask a neighbour to take them all in and stack them in your hall, and ring you once when the last one is in.

These are the three ways a processor handles input and output:

1. **Programmed I/O** (polling): the processor keeps checking the device.
2. **Interrupt-driven I/O**: the device signals when it needs attention.
3. **Direct memory access** (DMA): a helper circuit moves a whole block between the device and memory, and interrupts once at the end.

The reason any of this matters is the speed gap. A 1 GHz processor does a billion cycles a second; a person types perhaps ten keys a second, and even a fast disk delivers its data in chunks that arrive many cycles apart. The whole topic is about not wasting the processor while it waits.

## The I/O interface

A device is not wired straight onto the processor's bus. It sits behind an **interface** (a device controller) with a few registers:

- a **data register** that holds the byte or word being transferred,
- a **status register** with bits such as "ready" or "busy" and error flags,
- a **control register** the processor writes to give commands.

How does the processor name these registers?

- **Memory-mapped I/O**: device registers occupy some memory addresses. Ordinary load and store instructions reach them, and every addressing mode works. Most RISC systems do this.
- **Isolated (port-mapped) I/O**: devices have a separate address space reached by special instructions, such as `IN` and `OUT` on x86. Memory addresses are not used up.

## Programmed I/O: polling

The processor runs a loop:

```text
wait:  read the status register
       if not ready, go back to wait
       read (or write) the data register
```

It is simple and needs no extra hardware, and it is perfectly good when the device is fast compared with the loop, or when the processor has nothing else to do. Its cost is that **every check takes processor time, whether or not there is data**.

### Worked example 1: what does polling cost?

A 1 GHz processor needs 500 cycles for one poll (the call, the status read, the return).

- **A mouse** must be polled 50 times a second so that no movement is missed: $50 \times 500 = 25{,}000$ cycles a second, which is $25{,}000 / 10^9 = $ **0.0025%** of the processor. Harmless.
- **A disk** delivers $8 \times 10^6$ bytes a second, 4 bytes per poll. It needs $2 \times 10^6$ polls a second, costing $2 \times 10^6 \times 500 = 10^9$ cycles a second: **100%** of the processor. Impossible.

The lesson: polling is fine for slow devices and hopeless for fast ones.

## Interrupt-driven I/O

Here the device raises an **interrupt request** (IRQ) line when it is ready. The processor carries on with useful work until then.

### What happens on an interrupt

1. The device asserts its interrupt request.
2. The processor **finishes the current instruction** (it checks for interrupts between instructions, not in the middle of one).
3. If interrupts are enabled, it **acknowledges** the request and **saves** the PC and the status register (on the stack or in special registers), then disables further interrupts, at least of the same or lower priority.
4. It finds the right **interrupt service routine** (ISR) and jumps to it.
5. The ISR saves any registers it will use, does the transfer, tells the device the request has been handled, and restores the registers.
6. A **return-from-interrupt** instruction restores the PC and status, and the interrupted program carries on as if nothing had happened.

The time from the request to the first instruction of the ISR is the **interrupt latency**.

### Finding out who interrupted

- **Polled (software) identification**: one common ISR reads every device's status register in turn to find the one that interrupted. The order of checking sets the priority. Simple, slow.
- **Vectored interrupts**: the device puts an identifying number, the **vector**, on the bus during the acknowledge; the processor uses it to index a table of ISR addresses (the interrupt vector table). Fast.

### Priority: who goes first?

When two devices interrupt together, one must wait. Two hardware schemes:

- **Daisy chaining**: one shared request line, and the acknowledge signal passes from device to device in a chain. A device that requested keeps the acknowledge and puts its vector on the bus; one that didn't passes it on. **Priority is fixed by position**: the device nearest the processor wins. It needs very few wires, but a busy device near the front can starve the ones behind it.
- **Independent request lines** with a **priority encoder** (or a programmable interrupt controller): each device has its own line, and the encoder reports the highest-priority one. Priorities can be changed in software.

```figure A daisy chain. All devices share the request line. The processor's acknowledge enters device 1 first; a device that has not requested passes it along, so device 1 always has the highest priority.
<svg viewBox="0 0 560 220" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Processor connected to three devices by a shared interrupt request line and a chained acknowledge line">
<rect width="560" height="220" fill="#f7f8fe"/>
<defs><marker id="dc" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto"><path d="M0,0 L7,3.5 L0,7 z" fill="#1b2160"/></marker></defs>
<g font-family="sans-serif" font-size="13" fill="#1b2160" text-anchor="middle">
<rect x="20" y="60" width="100" height="100" fill="#fff" stroke="#2a3bd1" stroke-width="2"/><text x="70" y="115" font-weight="bold">processor</text>
<rect x="190" y="120" width="90" height="56" fill="#fff" stroke="#15803d" stroke-width="2"/><text x="235" y="146">device 1</text><text x="235" y="164" fill="#15803d">highest</text>
<rect x="320" y="120" width="90" height="56" fill="#fff" stroke="#b7791f" stroke-width="2"/><text x="365" y="152">device 2</text>
<rect x="450" y="120" width="90" height="56" fill="#fff" stroke="#e8553a" stroke-width="2"/><text x="495" y="146">device 3</text><text x="495" y="164" fill="#e8553a">lowest</text>
<g stroke="#e8553a" stroke-width="2" fill="none"><path d="M500,120 L500,80 L120,80" marker-end="url(#dc)"/><path d="M235,120 L235,80"/><path d="M365,120 L365,80"/></g>
<text x="300" y="70" fill="#e8553a">interrupt request (shared, wired-OR)</text>
<g stroke="#2a3bd1" stroke-width="2" fill="none"><path d="M120,148 L190,148" marker-end="url(#dc)"/><path d="M280,148 L320,148" marker-end="url(#dc)"/><path d="M410,148 L450,148" marker-end="url(#dc)"/></g>
<text x="155" y="200" fill="#2a3bd1">acknowledge in</text><text x="300" y="200" fill="#2a3bd1">passed on</text><text x="430" y="200" fill="#2a3bd1">passed on</text>
</g></svg>
```

Related ideas:

- **Masking**: the processor can disable (mask) some or all interrupts, for example while it updates a shared data structure. A **non-maskable interrupt** (NMI) can't be disabled; it is kept for emergencies such as a power failure or a memory parity error.
- **Nested interrupts**: a higher-priority request may interrupt a running ISR of lower priority.
- **Exceptions and traps** use the same machinery but are caused by the program itself (divide by zero, page fault, a system call), not by a device.

### Worked example 2: the cost of interrupts

A printer prints 1000 characters a second and interrupts once per character; each ISR takes 50 μs in all. The processor spends $1000 \times 50\ \mu\text{s} = 0.05$ s of every second in the ISR: **5%**.

Now the disk from example 1, interrupting once per 16 bytes, with 500 cycles per interrupt. It interrupts $8 \times 10^6 / 16 = 500{,}000$ times a second: $500{,}000 \times 500 = 2.5 \times 10^8$ cycles, **25%** of the processor, and that is only while the disk is transferring. If the disk is busy 10% of the time, the average cost is 2.5%. Better than polling's 100%, but a quarter of the machine during a transfer is still a lot.

A related question: if an ISR takes 10 μs, how many transfers a second can interrupts handle at most? At best one per 10 μs, so **100,000** a second, and then the processor does nothing else. A device faster than that needs DMA.

## Direct memory access

For block devices (disks, network cards, cameras), the processor shouldn't touch every byte at all. A **DMA controller** does the copying.

The processor programs the controller with:

- the **starting memory address** (address register),
- the **number of bytes or words** to move (count register),
- the **direction** (read or write) and mode (control register).

Then it goes back to other work. The controller asks for the system bus (**bus request**, sometimes called HOLD), the processor finishes its current bus cycle and grants it (**bus grant**, HLDA), and the controller moves data directly between the device and memory, incrementing the address and decrementing the count. When the count reaches zero it **interrupts once** to say the block is done.

```figure The DMA controller shares the system bus with the processor. After a short request–grant handshake it moves words straight between the device and memory; the processor is involved only at the start and at the final interrupt.
<svg viewBox="0 0 560 250" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Processor, memory, DMA controller and disk on a shared bus, with bus request and grant lines and an interrupt line">
<rect width="560" height="250" fill="#f7f8fe"/>
<defs><marker id="dm" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto"><path d="M0,0 L7,3.5 L0,7 z" fill="#1b2160"/></marker></defs>
<g font-family="sans-serif" font-size="13" fill="#1b2160" text-anchor="middle">
<rect x="20" y="20" width="520" height="22" fill="#e2e8f0" stroke="#64748b"/><text x="280" y="36">system bus (address, data, control)</text>
<rect x="30" y="80" width="110" height="60" fill="#fff" stroke="#2a3bd1" stroke-width="2"/><text x="85" y="115" font-weight="bold">processor</text>
<rect x="180" y="80" width="100" height="60" fill="#fff" stroke="#2a3bd1" stroke-width="2"/><text x="230" y="115">memory</text>
<rect x="320" y="80" width="120" height="80" fill="#fff" stroke="#e8553a" stroke-width="2"/><text x="380" y="102" font-weight="bold">DMA</text><text x="380" y="120">address reg</text><text x="380" y="137">count reg</text><text x="380" y="154">control reg</text>
<rect x="470" y="85" width="70" height="50" fill="#fff" stroke="#15803d" stroke-width="2"/><text x="505" y="115">disk</text>
<g stroke="#64748b" stroke-width="2"><line x1="85" y1="42" x2="85" y2="80"/><line x1="230" y1="42" x2="230" y2="80"/><line x1="380" y1="42" x2="380" y2="80"/><line x1="505" y1="42" x2="505" y2="85"/></g>
<g stroke="#e8553a" stroke-width="1.6" fill="none"><path d="M320,175 L140,175 L140,140" marker-end="url(#dm)"/></g>
<g stroke="#2a3bd1" stroke-width="1.6" fill="none"><path d="M110,140 L110,200 L350,200 L350,160" marker-end="url(#dm)"/></g>
<g stroke="#7c3aed" stroke-width="1.6" fill="none"><path d="M410,160 L410,228 L60,228 L60,140" marker-end="url(#dm)"/></g>
<text x="235" y="170" fill="#e8553a">bus request</text><text x="235" y="195" fill="#2a3bd1">bus grant</text><text x="235" y="223" fill="#7c3aed">interrupt when count = 0</text>
<g stroke="#15803d" stroke-width="1.6" fill="none"><path d="M470,120 L440,120" marker-end="url(#dm)"/></g>
</g></svg>
```

### The three DMA modes

- **Burst (block) mode**: the controller keeps the bus until the whole block is moved. Fastest for the transfer, but the processor can't use the bus (and so can't fetch from memory, cache misses aside) for that whole time.
- **Cycle stealing**: the controller takes the bus for **one word**, gives it back, and asks again for the next word. The processor is slowed slightly but never locked out for long.
- **Transparent (interleaved) mode**: the controller uses the bus only in cycles when the processor isn't using it. No slowdown at all, but the transfer is slowest and the hardware must detect the free cycles.

### Worked example 3: the processor's share with DMA

The same disk ($8 \times 10^6$ bytes a second) now uses DMA with blocks of 16,000 bytes. Setting up a transfer costs 1000 processor cycles and the completion interrupt 1500 cycles, on a 1 GHz processor. What share of processor time goes on the disk while it transfers continuously?

1. Time to move one block: $16{,}000 / (8 \times 10^6) = 2$ ms.
2. Processor time per block: $2500$ cycles $= 2.5\ \mu$s.
3. Share: $2.5\ \mu\text{s} / 2\ \text{ms} = $ **0.125%**.

From 100% (polling) to 25% (interrupts) to 0.125% (DMA): that is why every disk and network card uses DMA. (This ignores the bus cycles the DMA controller takes from the processor, which example 4 counts.)

### Worked example 4: cycle stealing

A device sends $2 \times 10^6$ bytes a second over a 4-byte-wide bus in cycle-stealing mode, and each stolen memory cycle is 50 ns, during which the processor can't use memory. What fraction of time is the processor held off the bus?

Words per second $= 2 \times 10^6 / 4 = 5 \times 10^5$. Stolen time per second $= 5 \times 10^5 \times 50\ \text{ns} = 0.025$ s: **2.5%**.

### Worked example 5: how often must DMA take the bus?

A DMA controller has a 16-bit byte-count register. A file of 10,000 KB (1 KB = 1024 bytes) must be copied from disk to memory, with the controller holding the bus for as many bytes as one programming allows. How many times must it get control of the bus?

One programming moves at most $2^{16} = 65{,}536$ bytes. The file is $10{,}000 \times 1024 = 10{,}240{,}000$ bytes, and $10{,}240{,}000 / 65{,}536 = 156.25$, so **157** times (always round up: the last part-block still needs its own turn).

```figure What the processor does while 4 blocks of data arrive, under each method. Green is useful work, coral is time spent on I/O, grey is idle waiting. Polling wastes the gaps, interrupts cost a little per item, DMA costs a little per block.
<svg viewBox="0 0 560 210" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Three timelines comparing processor time under polling, interrupts and DMA">
<rect width="560" height="210" fill="#f7f8fe"/>
<g font-family="sans-serif" font-size="13" fill="#1b2160">
<g text-anchor="end" font-weight="bold"><text x="105" y="58">polling</text><text x="105" y="108">interrupts</text><text x="105" y="158">DMA</text></g>
<rect x="115" y="40" width="420" height="28" fill="#cbd5e1"/>
<g fill="#e8553a"><rect x="190" y="40" width="14" height="28"/><rect x="290" y="40" width="14" height="28"/><rect x="390" y="40" width="14" height="28"/><rect x="490" y="40" width="14" height="28"/></g>
<rect x="115" y="90" width="420" height="28" fill="#15803d"/>
<g fill="#e8553a"><rect x="190" y="90" width="20" height="28"/><rect x="290" y="90" width="20" height="28"/><rect x="390" y="90" width="20" height="28"/><rect x="490" y="90" width="20" height="28"/></g>
<rect x="115" y="140" width="420" height="28" fill="#15803d"/>
<g fill="#e8553a"><rect x="115" y="140" width="10" height="28"/><rect x="505" y="140" width="12" height="28"/></g>
<line x1="115" y1="185" x2="535" y2="185" stroke="#1b2160"/><text x="320" y="202" text-anchor="middle">time →</text>
<rect x="125" y="15" width="12" height="12" fill="#15803d"/><text x="142" y="26">useful work</text>
<rect x="240" y="15" width="12" height="12" fill="#e8553a"/><text x="257" y="26">I/O handling</text>
<rect x="360" y="15" width="12" height="12" fill="#cbd5e1"/><text x="377" y="26">busy-waiting</text>
<text x="125" y="202" fill="#64748b">set-up</text><text x="455" y="202" fill="#64748b">end interrupt</text>
</g></svg>
```

## Comparing the three

| | Programmed I/O | Interrupt-driven | DMA |
|---|---|---|---|
| Who moves each byte | processor | processor (in the ISR) | DMA controller |
| Processor waits? | yes, busy-waits | no | no |
| Processor cost | the whole wait | one ISR per item | set-up plus one interrupt per block |
| Extra hardware | none | interrupt logic | DMA controller, bus arbitration |
| Good for | simple or very slow devices | keyboards, mice, low-rate devices | disks, network cards, video |

## Shortcuts and traps

- **Units.** Exams mix KB as 1000 or 1024 bytes and Mbps (bits) with MBps (bytes). Write down which one you use and convert bits to bytes by dividing by 8.
- **Share of processor time** $=$ (processor time spent per unit of work) $\div$ (real time that unit of work takes). Compute both in the same unit, per byte, per block or per second.
- **Polling cost is paid even when there is no data.** Interrupt cost is paid per item. DMA cost is paid per block.
- **Round up** counts of transfers and bus requests.
- **Interrupts are checked between instructions**, so an interrupt arriving mid-instruction waits for it to finish. (Long string instructions are the exception: they can be interrupted and resumed.)
- **Daisy chain priority is by position**, nearest the processor highest. It cannot be changed without rewiring.
- In **burst mode** the processor may be locked off the bus for the whole block: work out block size $\div$ bus width $\times$ bus-cycle time.

## Test yourself

<details><summary>1. A processor at 500 MHz polls a device 200 times a second at 400 cycles per poll. What share of the processor does polling take?</summary>

$200 \times 400 = 80{,}000$ cycles a second; $80{,}000 / (5 \times 10^8) = 1.6 \times 10^{-4}$, that is **0.016%**.
</details>

<details><summary>2. A device transfers 64,000 bytes a second, one byte per interrupt, and the interrupt overhead is 5 microseconds. What fraction of time goes on interrupts?</summary>

$64{,}000 \times 5\ \mu\text{s} = 0.32$ s per second: **32%**.
</details>

<details><summary>3. A disk at 10 million bytes a second uses DMA with 20,000-byte blocks; set-up and completion cost 1200 cycles together on a 600 MHz processor. What share of the processor is used?</summary>

Block time $= 20{,}000 / 10^7 = 2$ ms. Processor time $= 1200 / (6 \times 10^8) = 2\ \mu$s. Share $= 2\ \mu\text{s} / 2\ \text{ms} = $ **0.1%**.
</details>

<details><summary>4. A DMA controller in burst mode moves a 512-byte block over a 4-byte bus with a 20 ns bus cycle. For how long is the processor kept off the bus?</summary>

$512 / 4 = 128$ bus cycles, $128 \times 20 = $ **2.56 μs**.
</details>

<details><summary>5. Why does a daisy chain give device 1 a permanent advantage, and what is the risk?</summary>

The acknowledge reaches device 1 first; if it has requested, it keeps the acknowledge and the others never see it. If device 1 interrupts very often, devices further down may wait a long time (**starvation**).
</details>

<details><summary>6. Memory-mapped or isolated I/O: which lets you test a device's status bit with any ordinary instruction?</summary>

**Memory-mapped I/O**: device registers are memory addresses, so any load, compare or bit-test instruction with any addressing mode can reach them.
</details>
