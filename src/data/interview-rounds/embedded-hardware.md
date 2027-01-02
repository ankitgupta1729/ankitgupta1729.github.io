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
## design
Q: How do you update the software of devices in the field safely?
A: Two places for the program. The new one is loaded into the free place, in parts, so that a break can go on later. Its signature is checked, so that nobody can slip in a false one. Then a restart into the new one, which must report itself healthy. If it doesn't, the watchdog returns to the old one. I release to 1% first. Old versions with known holes must not be installable again. The case I test most is losing power at every moment.

=== senior
> Architecture, trade-offs, and faults that took weeks.
- Design | a product from requirement to test | /interview/leading/planning-delivery
- Depth | your hardest fault | /interview/interview-craft/tell-your-project
~ leading/tech-lead, leading/planning-delivery, leading/incidents-decisions
## design
Q: Real-time operating system or a simple loop: how do you decide?
A: A loop with interrupts is enough when there are few jobs and the slowest pass still meets every deadline. It's easy to understand and to prove. When several jobs with different deadlines, a network stack and waiting come together, an RTOS keeps them apart. The price: memory for each task's stack, and new faults such as priority inversion and shared data without protection. I calculate the worst-case times first. "Everyone uses an RTOS" isn't a reason.

=== lead
> Lead of a hardware, firmware or verification group.
- Leadership | plan, risk, suppliers | /interview/leading/planning-delivery
~ leading/tech-lead, leading/planning-delivery
## manager
Q: The chip must be finished in eight weeks, and verification is at 80%. What do you do?
A: I ask what the missing 20% is. Empty corners of little use are another matter than the power-down sequence. We rank by harm and by whether software could work round it later. I move people to the riskiest blocks, stop new features, and add formal checks where simulation is slow. Each week I show what is open. A new chip run costs crores and months, so I'd say clearly before the date if a real risk remains.

=== manager
> Engineering manager for hardware.
- People and delivery | long cycles, scarce skills | /interview/leading/people-manager
~ leading/people-manager, leading/planning-delivery
## manager
Q: A part you depend on is suddenly unavailable for 40 weeks. What now?
A: First how long our stock lasts, and which customers come first. At the same time: other sellers (with care about forgeries), a part that fits without change, and a redesign with a common part. Engineering tests the replacement as if it were new. I tell sales the true dates. Afterwards we go through the whole list of parts for those with only one source, and for the important ones choose a second from the beginning.
