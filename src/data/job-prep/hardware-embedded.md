---
name: Hardware, chips and embedded systems
icon: cpu
order: 14
kinds: hardware
line: Make electronics that do their job for years, from a sensor in a pump to a chip with billions of transistors.
titles: embedded software engineer, firmware engineer, VLSI design engineer, verification engineer, physical design engineer, hardware engineer, PCB designer and IoT engineer
topics: technology/computer-architecture, technology/operating-systems
tracks: cs-fundamentals, interview-craft
lessons: c-programming-and-recursion, number-representation, boolean-algebra-k-maps, combinational-circuits, sequential-circuits, basic-electronics, io-interrupts-dma, pipelining-hazards
role:
videos:
  - nJ5LycpVOWI | Introduction to embedded system design | Dhananjay Gadre
  - Y8FvvzcocT4 | Introduction to VLSI design, first lecture | NPTEL
refs:
  - NPTEL, free courses from the IITs in electronics, VLSI and embedded systems | https://nptel.ac.in/
  - HDLBits, practise Verilog in the browser | https://hdlbits.01xz.net/
  - Zephyr, an open real-time operating system, with guides | https://docs.zephyrproject.org/
  - FreeRTOS documentation | https://www.freertos.org/
  - All About Circuits textbook, free | https://www.allaboutcircuits.com/textbook/
---
## What the work is like

Here a mistake can't always be put right with an update. A wrong board costs weeks, and a wrong chip costs crores. So people in this field measure, simulate and check far more than in most software. In return, you can hold what you made in your hand.

| Role | Does |
|---|---|
| Embedded or firmware engineer | Software in C or C++ that runs on a small processor and talks with hardware |
| Design engineer (RTL) | Describes circuits in Verilog, SystemVerilog or VHDL |
| Verification engineer | Proves that the design does what was asked. The largest group in most chip teams |
| Physical design engineer | Turns the design into a layout that meets its timing, area and power |
| Hardware or PCB engineer | Circuits, boards, first samples, measuring |
| Validation engineer | Tests the finished chip or device in the laboratory |

Chip design in India is strongest in Bengaluru, Hyderabad, Noida and Chennai. Cars, medical devices, defence, telecom and home appliances need embedded engineers in many more places.

## Choose one of two paths

**Embedded.** C first and properly: pointers, bits, memory, `volatile`. Then a microcontroller, such as an STM32 or ESP32: pins, timers, interrupts, the buses UART, I2C and SPI. Then a real-time operating system, low power, and finding faults with a debugger and a logic analyser. Linux on boards comes after that.

**Chips.** Digital logic until it is second nature. Then Verilog or SystemVerilog, state machines, timing with setup and hold, and crossing between clocks. For verification: SystemVerilog classes, random tests with constraints, coverage, assertions and UVM. Some Python or Tcl for the daily chores.

Both need the basics: number systems, digital circuits, how a processor works, and reading a datasheet without fear.

## Work with single bits

Almost every interview in embedded work begins here:

```python
reg = 0b0000_0000
reg |= 1 << 3            # set bit 3
reg |= 1 << 0            # set bit 0
print(f"after setting  {reg:08b}")
reg &= ~(1 << 0) & 0xFF  # clear bit 0
print(f"after clearing {reg:08b}")
reg ^= 1 << 7            # flip bit 7
print(f"after flipping {reg:08b}, bit 3 is {(reg >> 3) & 1}")
```

In C the lines are the same: `reg |= (1u << 3);` and `reg &= ~(1u << 0);`. Say why they matter: a register holds several settings, and you must change yours without touching the others.

## A path for freshers: 16 weeks, two hours a day

**Embedded**

- **Weeks 1 to 4:** C. Write a ring buffer, a string copy and a linked list without help.
- **Weeks 5 to 8:** a board for under a thousand rupees. Blink, button with debouncing, a sensor over I2C, a log over UART.
- **Weeks 9 to 12:** interrupts, timers and a small real-time system with two tasks and a queue.
- **Weeks 13 to 16:** one device that runs for a week without a restart, and a written report of its faults.

**Chips**

- **Weeks 1 to 4:** digital logic, number systems, state machines on paper.
- **Weeks 5 to 9:** Verilog with free tools (Icarus Verilog, Verilator, GTKWave): counter, FIFO, UART, small processor.
- **Weeks 10 to 13:** testbenches that check themselves, then coverage and assertions.
- **Weeks 14 to 16:** timing questions, and one project written up with waveforms.

**What to show:** code, a short video of the device, a block diagram, and one fault that took you days, with the way you found it. [GATE](/exams/gate) in electronics opens M.Tech places and public sector posts as well.

## A path for experienced people

- Embedded people move towards Linux drivers, safety in cars (ISO 26262, AUTOSAR) or machine learning on small devices.
- Chip people go deeper into one area: verification plans for a whole chip, timing closure, low power, or design for test.
- Be ready for your own project in detail: its clock, size, power, your part, and the worst fault.

## How hiring usually goes

1. A written or online test: C, digital logic, aptitude.
2. Technical rounds with pen and paper: bits, pointers, circuits, state machines, timing.
3. Your project, taken apart.
4. A talk with the manager.
=== questions
## C and embedded
Q: What does volatile mean in C, and when do you need it?
A: It tells the compiler that a value can change without the program doing it, so it must be read from memory each time. You need it for hardware registers, for variables that an interrupt changes, and for some memory shared between tasks. It does **not** make an operation atomic. For that you need to switch interrupts off for a moment, or use a lock.
Q: What may you do in an interrupt routine, and what not?
A: Keep it short: read the data, clear the flag, put the data into a buffer, signal a task, and leave. Don't wait, print, allocate memory or take a lock that could block. Do the long work in the main loop or in a task. Long interrupts delay other ones, and then data gets lost.
Q: Explain UART, I2C and SPI.
A: **UART:** two data wires, no clock, both sides agree on a speed. Good between two devices. **I2C:** two wires for many devices, each with an address, slower, and it needs pull-up resistors. **SPI:** a clock, two data wires and one select wire per device. Fast, and both directions at once, but more pins. So: sensors on I2C, displays and flash on SPI, logs over UART.
Q: How do you find out whether a processor is little-endian?
A: Store 1 in an integer and look at its first byte: `unsigned x = 1; if (*(unsigned char *)&x == 1)` means little-endian, since the smallest byte comes first. It matters when data goes over a network or between two processors: use fixed byte orders there, not the memory layout of a struct.
Q: A device restarts now and then in the field. How do you look for the cause?
A: First the reset reason register: watchdog, supply voltage too low, or software. Save the last state in memory that survives a reset. For the watchdog: which task hung? For low voltage: measure the supply when the motor or radio starts. Also check the stack for overflow with a pattern. Then try to make it happen in the laboratory with heat, load and poor supply.
Q: What is priority inversion?
A: A low task holds a lock that a high task needs. A middle task, which needs no lock, keeps the low one from running. So the high task waits for the middle one. The cure is priority inheritance: for as long as it holds the lock, the low task gets the high priority. And hold locks briefly.
## Digital design
Q: What are setup time and hold time?
A: The input of a flip-flop must be steady for some time **before** the clock edge (setup) and **after** it (hold). If setup is violated, a slower clock helps. If hold is violated, it doesn't: the path is too fast, and needs delay added. After the chip is made, a setup fault costs speed, but a hold fault can make it useless.
Q: How do you take a signal from one clock domain to another?
A: A single bit: through two flip-flops in the new domain, so that an undecided state can settle. Several bits that belong together: never with a synchroniser for each bit, since they may arrive apart. Use a handshake, or a FIFO whose pointers are in Gray code, where only one bit changes at a time.
Q: What is the difference between blocking and non-blocking assignment in Verilog?
A: Blocking (`=`) takes effect at once, in order. Non-blocking (`<=`) reads all the right sides first and changes the left sides together at the end of the step, as real flip-flops do. So use `<=` in clocked blocks and `=` for combinational logic. Mixing them gives simulations that differ from the hardware.
Q: How do you get an unwanted latch, and how do you avoid it?
A: In combinational logic, when an output isn't given a value on some path: an `if` without `else`, or a `case` with missing values. The circuit must then remember the old value. Give every output a default value at the start of the block, and use `always_comb`, which warns you.
Q: Design a circuit that shows 1 when the last three bits of a stream were 101.
A: A state machine with overlap. States: nothing, seen 1, seen 10. In "nothing", a 1 leads to "seen 1". In "seen 1", a 0 leads to "seen 10", and a 1 stays. In "seen 10", a 1 gives the output and goes to "seen 1", because that 1 can begin the next pattern, and a 0 goes back to "nothing". Draw it, then say whether the output depends on the input as well (Mealy) or only on the state (Moore, one state more).
## Verification and boards
Q: When is verification finished?
A: It is never finished, only good enough, measured against a plan. Every feature in the plan has a test, code and functional coverage have reached their goals, and the gaps are explained. The rate of new faults has fallen close to zero over weeks of random tests, and no serious one is open. Full code coverage alone says only that lines were run, not that results were right.
Q: Why does a board need decoupling capacitors?
A: When a chip switches, it wants current in a few nanoseconds. The wires to the supply are too slow for that, so the voltage dips and causes strange faults. A small capacitor close to each supply pin gives that current. Usually 100 nF at each pin and a few larger ones for the board. Their place matters as much as their value.
=== quiz
? Which line sets bit 5 and leaves the others alone?
- reg = 1 << 5;
+ reg |= 1 << 5;
- reg &= 1 << 5;
- reg = 5;
= OR with a mask changes only the masked bit.
? A chip has a hold violation. Running it at a slower clock will:
- Put it right
+ Not help
- Double the speed
- Save power and put it right
= Hold concerns the same clock edge, so the period doesn't matter.
? Which assignment belongs in a clocked always block?
- =
+ <=
- ==
- :=
= Non-blocking assignment models flip-flops that change together.
? What is −5 in 8-bit two's complement?
- 00000101
- 10000101
+ 11111011
- 11111010
= Invert 00000101 to get 11111010, and add 1.
? Which bus lets many sensors share two wires by address?
- UART
- SPI
+ I2C
- HDMI
= Every I2C device answers to its own address.
? An interrupt routine should be:
- Long and complete
+ Short, with the long work done later
- Full of print statements
- Waiting for the user
= Long routines delay other interrupts.
? How many flip-flops does a counter from 0 to 99 need at least?
- 6
+ 7
- 10
- 100
= 2⁶ is 64, too few, and 2⁷ is 128.
? Why are FIFO pointers between two clocks kept in Gray code?
- It uses fewer bits
+ Only one bit changes at a time
- It is easier to read
- It is faster to add
= A pointer read in the middle of a change is then either the old or the new value.
