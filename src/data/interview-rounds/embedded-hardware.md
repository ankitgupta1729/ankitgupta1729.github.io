name: Hardware, chips and embedded systems
icon: cpu
role:
prep: hardware-embedded
order: 14
line: C close to the machine, digital design, verification and boards.

=== fresher
> C, digital basics and one thing you've built that blinked, moved or failed.
- Written test | C, digital logic, aptitude | /interview/cs-fundamentals
- Technical round | bits, pointers, timing, your project | /interview/dsa
- HR | learning, place | /interview/hr-round
~ cs-fundamentals/operating-systems, cs-fundamentals/other-languages, dsa/linear-structures, interview-craft/tell-your-project
## concepts
Q: What is the size of this struct, and why: a char, an int, a char?
A: Usually 12 bytes and not 6. The processor reads an int fastest at an address that is a multiple of four, so the compiler puts three empty bytes after the first char, and three at the end so that an array of such structs stays aligned. With the int first, then both chars, it's 8. In small devices this order saves real memory. I don't send such a struct over a wire as it is, because the other side may pad differently.
Q: What is the difference between a microcontroller and a microprocessor?
A: A microcontroller has processor, memory and ports on one chip, needs little power and does one job: a washing machine. A microprocessor is mainly the computing part, needs memory outside, and usually runs an operating system: a phone or a gateway. I choose by need: seconds of start-up, power from a small battery and a low price speak for the first. A display with a network and large programs speaks for the second.
Q: What does `volatile` mean in C, and when do you need it?
A: It tells the compiler that a value can change without the program doing it, so it must read it from memory every time and may not keep an old copy. I need it for hardware registers, and for a flag that an interrupt sets and the main loop reads. Without it, `while (!ready);` can become an endless loop, because the compiler sees nobody changing `ready`. What it doesn't do: it doesn't make reading, changing and writing one step, and it doesn't protect data that two tasks share.
Q: Compare UART, SPI and I2C.
A: **UART:** two wires, no shared clock, two devices that agree on a speed. Good for a debug line or a GPS module. **SPI:** clock, two data lines and a select line for each device. Fast, sends both ways at once, for displays and memory. **I2C:** only two wires for many devices, each with an address, slower, with pull-up resistors. Good for sensors. If I2C doesn't answer, I check the pull-ups and the address first. I choose by speed, number of devices and free pins.
## code
Q: Count the ones in a number, and set, clear and flip bit 3.
A: Take away the lowest one until nothing is left. The masks are daily work.
```c
int ones(unsigned x) { int n = 0; while (x) { x &= x - 1; n++; } return n; }
reg |=  (1u << 3);   /* set   */
reg &= ~(1u << 3);   /* clear */
reg ^=  (1u << 3);   /* flip  */
```
The loop runs once per one and not once per bit. On a real register I'd add that read, change and write are three steps, so an interrupt between them can lose a change.
Q: Write a ring buffer for bytes that an interrupt fills and the main loop empties.
A: One side only moves `head`, the other only `tail`, so they don't disturb each other. One place stays empty to tell "full" from "empty".
```c
#include <stdbool.h>
#include <stdint.h>
#define N 64u                       /* a power of two */
static volatile uint8_t buf[N];
static volatile uint8_t head, tail;
bool put(uint8_t b) {               /* called by the interrupt */
    uint8_t next = (head + 1u) & (N - 1u);
    if (next == tail) return false; /* full: the byte is lost, so count it */
    buf[head] = b; head = next; return true;
}
bool get(uint8_t *b) {              /* called by the main loop */
    if (head == tail) return false;
    *b = buf[tail]; tail = (tail + 1u) & (N - 1u); return true;
}
```
It holds 63 bytes. The index is one byte, so small processors read and write it in one step. On a chip with several cores I'd also need memory barriers.

=== mid
> You've brought a board or a block to life and found faults that weren't in the book.
- Technical depth | drivers, timing, verification | /interview/cs-fundamentals/operating-systems
- Practical | read a waveform or a data sheet | /interview/interview-craft/tell-your-project
- Manager | schedule, suppliers | /interview/leading/managerial-round
~ cs-fundamentals/operating-systems, leading/managerial-round, testing/test-design
## concepts
Q: A new board comes back from the factory and does nothing. What are your first steps?
A: No power yet: I look for solder faults and measure for shorts between supply and ground. Then power with a current limit, and each supply voltage in turn. Then clock and reset. Then can I reach the chip with the debugger? A tiny program that blinks a light comes before any real software. I change one thing at a time and write it down. If one board fails, I test a second, to know whether it's the design or this piece.
Q: How do you make a battery device last for two years?
A: I make a budget. A 2,000 mAh battery over 17,500 hours allows about 114 microamps on average. So the device must sleep nearly always: deep sleep at a few microamps, wake by timer, measure, send in bundles, sleep. Radio costs the most, so send less often. I switch off sensors, check for current through pull-up resistors, and measure the real current over a full cycle, as data sheets promise the best case. And batteries lose charge by themselves, so I keep a reserve.
Q: What happens when an interrupt arrives, and what belongs in its handler?
A: The processor finishes or stops the current instruction, saves where it was and some registers, finds the handler's address in a table and jumps there. Afterwards it restores everything and goes on. In the handler I do only what can't wait: read the byte, clear the flag, set a marker. The work itself is done outside. No waiting, no printing, no memory from the heap. If I forget to clear the flag, the handler runs again and again and the main program stands still. I measure the longest time with a pin and an oscilloscope.
Q: In digital design, what are setup and hold time, and how do you repair a violation?
A: Data must be stable for a short time before the clock edge (setup) and after it (hold). If setup fails, the path is too slow: I shorten the logic between two registers, add a pipeline stage, use faster cells, or lower the clock. If hold fails, the path is too fast: I add delay. A slower clock doesn't help there, which is why a hold fault in a finished chip is so bad. Between two different clocks I use two registers in a row for a single signal, and a FIFO or a handshake for several bits.
## design
Q: How do you update the software of devices in the field safely?
A: Two places for the program. The new one is loaded into the free place, in parts, so that a break can go on later. Its signature is checked, so that nobody can slip in a false one. Then a restart into the new one, which must report itself healthy. If it doesn't, the watchdog returns to the old one. I release to 1% first. Old versions with known holes must not be installable again. The case I test most is losing power at every moment.

=== senior
> Architecture, trade-offs, and faults that took weeks.
- Design | a product from requirement to test | /interview/leading/planning-delivery
- Depth | your hardest fault | /interview/interview-craft/tell-your-project
~ leading/tech-lead, leading/planning-delivery, leading/incidents-decisions
## concepts
Q: A device in the field restarts about once a week, and you can't reproduce it. What do you do?
A: I make the device tell me more. After each start it stores why it restarted: watchdog, low voltage, fault or command. Before a fault restart it saves the program counter, the running task and the lowest free stack in memory that survives. Then I look for a pattern: temperature, a radio signal, a long time without restart, one batch of boards. I try to make it worse in the laboratory with heat, noisy supply and heavy traffic. Typical causes are a full stack, a counter that overflows after 49.7 days or less, memory in small pieces, and dips in the supply.
## design
Q: Real-time operating system or a simple loop: how do you decide?
A: A loop with interrupts is enough when there are few jobs and the slowest pass still meets every deadline. It's easy to understand and to prove. When several jobs with different deadlines, a network stack and waiting come together, an RTOS keeps them apart. The price: memory for each task's stack, and new faults such as priority inversion and shared data without protection. I calculate the worst-case times first. "Everyone uses an RTOS" isn't a reason.
## manager
Q: The hardware team says it's the firmware, and the firmware team says it's the hardware. How do you lead that?
A: I put both at one table with one board and one oscilloscope. We write down what we know, what we believe, and one test that would tell the two apart, for example old firmware on the new board and new firmware on the old one. Each test has a name and a time. I don't allow "it can't be us". When the cause is found, I speak about the gap between us, such as an interface that nobody had written down, and not about who was right. Most such faults live exactly at the border.

=== lead
> Lead of a hardware, firmware or verification group.
- Leadership | plan, risk, suppliers | /interview/leading/planning-delivery
~ leading/tech-lead, leading/planning-delivery
## design
Q: How would you set up automatic testing for firmware?
A: In three layers. Logic without hardware runs on a normal computer on each change, in seconds, with the hardware behind a thin layer that can be replaced. Then a few real boards in a rack: the build is loaded every night, power is switched by a relay, signals are fed in and measured. Last, long tests over days with restarts and lost connections. I begin with the first layer and one board, since a large rack that fails by itself is trusted by nobody. Each fault from the field becomes a test, in the lowest layer that can show it.
## manager
Q: The chip must be finished in eight weeks, and verification is at 80%. What do you do?
A: I ask what the missing 20% is. Empty corners of little use are another matter than the power-down sequence. We rank by harm and by whether software could work round it later. I move people to the riskiest blocks, stop new features, and add formal checks where simulation is slow. Each week I show what is open. A new chip run costs crores and months, so I'd say clearly before the date if a real risk remains.
Q: How do you review the work of an engineer who knows the chip better than you do?
A: I ask, and don't pretend. "What could go wrong here that I wouldn't see? How would we notice?" I look at what I can judge: limits, error paths, units, what happens at power loss, whether the test would fail if the code were wrong. For the rest I bring in a second expert. I also ask them to explain it to a younger colleague, because then the knowledge isn't in one head only. That person becomes a risk for us on the day they leave, and it's my task to see that early.

=== manager
> Engineering manager for hardware.
- People and delivery | long cycles, scarce skills | /interview/leading/people-manager
~ leading/people-manager, leading/planning-delivery
## design
Q: Make or buy: should your team develop its own wireless module?
A: I count everything. Buying a certified module costs more per piece, but it saves a year, radio approval in each country, and rare people. Our own gets cheaper only above a certain number. With ₹2 crore of development and ₹150 saved per piece, that's about 1.33 lakh pieces, before the cost of a later launch. So I'd buy for the first product, keep the connection on the board so that it can be exchanged, and look again when the numbers are sure. If the radio itself is what makes us special, the answer changes.
## manager
Q: A part you depend on is suddenly unavailable for 40 weeks. What now?
A: First how long our stock lasts, and which customers come first. At the same time: other sellers (with care about forgeries), a part that fits without change, and a redesign with a common part. Engineering tests the replacement as if it were new. I tell sales the true dates. Afterwards we go through the whole list of parts for those with only one source, and for the important ones choose a second from the beginning.
Q: The team is used to long projects, and the company wants something to show every two weeks. How do you bring this together?
A: I separate what can move quickly from what can't. Firmware, tests and drawings can show something every two weeks. A board takes weeks to make, and a chip months. So we show what we've learned: a measured value, a simulated block, a risk that is gone. For hardware there are fixed points where stopping is possible, before money is spent. I explain to the management that a change after the board is ordered costs six weeks, with the last example. Then they see why we ask for decisions early, and the team sees why others want to look in.
