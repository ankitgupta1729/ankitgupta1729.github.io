---
slug: data-link-layer
title: The data link layer: framing, error control, sharing the wire and bridging
subject: Computer networks
unit: Data link layer
exams: gate, iiith
level: Beginner to exam level
summary: How two machines on one link find where a frame starts and ends, catch and fix flipped bits with parity, CRC and Hamming codes, share a medium with ALOHA and CSMA/CD, and how Ethernet switches learn addresses and use the spanning tree to live with loops, with the numericals GATE asks.
refs:
  - Kurose and Ross, Computer Networking: A Top-Down Approach (authors' site, free lectures) | https://gaia.cs.umass.edu/kurose_ross/index.php
  - NPTEL: Computer Networks and Internet Protocol (IIT Kharagpur) | https://nptel.ac.in/courses/106105183
  - Wikipedia: Cyclic redundancy check | https://en.wikipedia.org/wiki/Cyclic_redundancy_check
  - Wikipedia: Carrier-sense multiple access with collision detection | https://en.wikipedia.org/wiki/Carrier-sense_multiple_access_with_collision_detection
  - Wikipedia: Spanning Tree Protocol | https://en.wikipedia.org/wiki/Spanning_Tree_Protocol
sims:
  - computer | Inside a computer in 3D (find the network port)
---

## A wire only carries bits

Plug a cable between two laptops. What actually travels down it is a stream of voltages that the receiver turns back into 0s and 1s. That raises three problems at once, and the **data link layer** exists to solve them:

1. **Where does a message start and stop?** The receiver sees `...0110100111010...` with no gaps. It needs a rule for cutting the stream into **frames**.
2. **What if noise flips a bit?** A burst of interference can turn a 1 into a 0. The receiver must at least *notice*, and sometimes *fix* it.
3. **What if several machines share the same medium?** On Wi-Fi, or an old Ethernet cable with many machines tapped onto it, two senders talking at once garble each other. Someone must decide who talks when.

On top of these, the layer gives every network card an address (the **MAC address**) and, with **bridges and switches**, joins many links into one local network. Where this layer sits among the others is in [the layering lesson](/lessons/computer-networks); sliding-window flow control (stop-and-wait, Go-Back-N, Selective Repeat) is also covered there, so this lesson does not repeat it.

> The physical layer moves bits. The data link layer moves **frames** between two neighbours. The network layer moves **packets** across the world.

## Framing: cutting the stream into frames

### Byte count, and why it breaks

The simplest idea: start each frame with a number saying how many bytes follow. It fails badly: if noise damages the count, the receiver loses its place and every later frame is misread. So real protocols mark boundaries with special patterns instead.

### Flag bytes and byte stuffing

Put a special **flag** byte (for example `01111110`) at both ends of each frame. The trouble is that the same byte may appear inside the data. The fix is **byte stuffing**: the sender puts an **escape** byte (ESC) before any flag or ESC that occurs in the data, and the receiver deletes each escape it finds. A flag with no escape before it is a real boundary.

### Bit stuffing

HDLC-style protocols work at the bit level. The flag is `01111110` (six 1s in a row). The sender guarantees that six 1s never appear in the data: **after every five consecutive 1s it inserts a 0**, whether or not a 1 would have come next. The receiver deletes any 0 that follows five 1s.

**Worked example.** Stuff `0111111011111110`.

Scan and count runs of 1s. After the first five 1s, insert 0; the sixth 1 starts a new count. Doing this along the string gives **`011111010111110110`**: two 0s were added, so 16 bits became 18. If a run reaches five 1s exactly where a 0 already follows, a 0 is *still* inserted; the receiver relies on that rule, so the sender cannot skip it.

Ethernet does something different: frames are separated by a silent gap, and each frame begins with a fixed **preamble** that lets the receiver lock on to the clock.

## Catching errors: parity, checksums and CRC

### Parity

Add one bit so that the number of 1s is even (even parity). Any **odd** number of flipped bits is caught; any even number slips through. A **two-dimensional parity** block (a parity bit for each row and each column) can detect all 1, 2 and 3-bit errors and can *correct* a single-bit error, because the bad row and bad column cross at the bad bit.

### Checksums

The Internet checksum adds 16-bit words in ones' complement and sends the complement of the sum. It is cheap in software and is used by IP, TCP and UDP, but it is weak: swapping two words leaves it unchanged. The link layer uses something stronger.

### Cyclic redundancy check (CRC)

Treat the bits as the coefficients of a polynomial over arithmetic mod 2, where addition and subtraction are both XOR. Sender and receiver agree on a **generator** $G(x)$ of degree $r$ (it has $r+1$ bits).

1. Append $r$ zeros to the message $M$.
2. Divide by $G$ using mod-2 long division (XOR, no carries).
3. The $r$-bit remainder is the CRC. Replace the appended zeros by it and send.
4. The receiver divides the whole received frame by $G$. Remainder zero: accept. Anything else: an error.

**Worked example.** Message `11010110`, generator `1011` ($x^3+x+1$, so $r=3$).

Append three zeros: `11010110000`. Now XOR `1011` under every leading 1:

```text
11010110000
1011
-----------
01100110000
 1011
-----------
00111110000
  1011
-----------
00010010000
   1011
-----------
00000100000
     1011
-----------
00000001100
       1011
-----------
00000000111   remainder = 111
```

The transmitted frame is **`11010110111`**. Dividing it by `1011` leaves `000`. If the fourth bit is flipped in transit (`11000110111`), the remainder is `001`, so the error is caught.

```python
def mod2_remainder(bits, gen):
    a, g = [int(b) for b in bits], [int(b) for b in gen]
    for i in range(len(a) - len(g) + 1):
        if a[i]:
            for j in range(len(g)):
                a[i + j] ^= g[j]
    return "".join(map(str, a[-(len(g) - 1):]))

msg, gen = "11010110", "1011"
crc = mod2_remainder(msg + "000", gen)
print(crc)                                    # 111
print(mod2_remainder(msg + crc, gen))         # 000: accepted
print(mod2_remainder("11000110111", gen))     # 001: error detected
```

**What a CRC catches.** An error pattern $E(x)$ slips through only if $G(x)$ divides $E(x)$. From that one fact:

- every **single-bit** error is caught if $G$ has at least two terms;
- every error with an **odd number** of flipped bits is caught if $(x+1)$ is a factor of $G$;
- every **burst of length $\le r$** is caught (a burst is a run of bits whose first and last are wrong), because $G$ of degree $r$ cannot divide $x^i B(x)$ when $B$ has degree below $r$ and $G$ has a constant term.

Ethernet uses a 32-bit CRC (CRC-32).

## Correcting errors: Hamming distance and the Hamming code

The **Hamming distance** between two codewords is the number of positions where they differ. The **minimum distance** $d$ of a code is the smallest distance between any two of its codewords. It decides everything:

$$\text{detect up to } s \text{ errors} \iff d \ge s+1, \qquad \text{correct up to } t \text{ errors} \iff d \ge 2t+1.$$

Why $2t+1$? Draw a ball of radius $t$ around each codeword. If $t$ errors move a word inside its own ball, and balls do not overlap, the nearest codeword is the right one. Balls of radius $t$ stay apart exactly when centres are at least $2t+1$ apart.

**Example.** The code $\{00000, 01011, 10101, 11110\}$ has minimum distance **3** (check all six pairs), so it detects up to 2 errors or corrects 1.

### The Hamming code

To correct one error in $m$ data bits we add $r$ check bits. The syndrome (the pattern of failed checks) must name one of the $m + r$ positions or say "no error", so

$$2^r \ge m + r + 1.$$

For $m = 4$, $r = 3$ (Hamming(7,4)); $m = 8$ needs 4; $m = 16$ needs 5; $m = 32$ needs 6; $m = 64$ needs 7.

Place check bits at positions 1, 2, 4 (powers of two) and data bits at 3, 5, 6, 7. Check bit $p_k$ makes the parity even over every position whose binary number contains $k$:

- $p_1$ covers 1, 3, 5, 7
- $p_2$ covers 2, 3, 6, 7
- $p_4$ covers 4, 5, 6, 7

```figure Hamming(7,4) for the data 1011: check bits sit at positions 1, 2 and 4, and each covers the positions whose binary number contains it. A flip at position 6 fails checks 2 and 4, and 2 + 4 = 6 names the bad bit.
<svg viewBox="0 0 560 250" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Seven bit positions with check bits at 1, 2, 4 and the positions each check bit covers">
<rect width="560" height="250" fill="#f7f8fe"/>
<g font-family="sans-serif" font-size="14" fill="#1b2160" text-anchor="middle">
<text x="40" y="44" text-anchor="start" font-size="13">position</text>
<text x="40" y="84" text-anchor="start" font-size="13">bit</text>
<g font-weight="bold">
<rect x="130" y="56" width="52" height="40" fill="#ffd7cc" stroke="#e8553a"/><rect x="190" y="56" width="52" height="40" fill="#ffd7cc" stroke="#e8553a"/><rect x="250" y="56" width="52" height="40" fill="#dfe5ff" stroke="#2a3bd1"/><rect x="310" y="56" width="52" height="40" fill="#ffd7cc" stroke="#e8553a"/><rect x="370" y="56" width="52" height="40" fill="#dfe5ff" stroke="#2a3bd1"/><rect x="430" y="56" width="52" height="40" fill="#dfe5ff" stroke="#2a3bd1"/><rect x="490" y="56" width="52" height="40" fill="#dfe5ff" stroke="#2a3bd1"/>
<text x="156" y="82">0</text><text x="216" y="82">1</text><text x="276" y="82">1</text><text x="336" y="82">0</text><text x="396" y="82">0</text><text x="456" y="82">1</text><text x="516" y="82">1</text>
</g>
<text x="156" y="44">1 (p1)</text><text x="216" y="44">2 (p2)</text><text x="276" y="44">3</text><text x="336" y="44">4 (p4)</text><text x="396" y="44">5</text><text x="456" y="44">6</text><text x="516" y="44">7</text>
<text x="40" y="132" text-anchor="start" font-size="13" fill="#e8553a">p1 checks</text>
<text x="40" y="167" text-anchor="start" font-size="13" fill="#e8553a">p2 checks</text>
<text x="40" y="202" text-anchor="start" font-size="13" fill="#e8553a">p4 checks</text>
<g fill="#e8553a"><circle cx="156" cy="128" r="7"/><circle cx="276" cy="128" r="7"/><circle cx="396" cy="128" r="7"/><circle cx="516" cy="128" r="7"/>
<circle cx="216" cy="163" r="7"/><circle cx="276" cy="163" r="7"/><circle cx="456" cy="163" r="7"/><circle cx="516" cy="163" r="7"/>
<circle cx="336" cy="198" r="7"/><circle cx="396" cy="198" r="7"/><circle cx="456" cy="198" r="7"/><circle cx="516" cy="198" r="7"/></g>
<text x="280" y="236" font-size="13">blue: data 1 0 1 1 at positions 3, 5, 6, 7 · coral: check bits</text>
</g></svg>
```

**Worked example.** Encode data `1011` (so $d_3=1, d_5=0, d_6=1, d_7=1$).

- $p_1 = d_3 \oplus d_5 \oplus d_7 = 1\oplus0\oplus1 = 0$
- $p_2 = d_3 \oplus d_6 \oplus d_7 = 1\oplus1\oplus1 = 1$
- $p_4 = d_5 \oplus d_6 \oplus d_7 = 0\oplus1\oplus1 = 0$

Codeword, positions 1 to 7: **`0110011`**. Suppose position 6 flips and `0110001` arrives. Recompute each check: $p_1$'s group (1,3,5,7) is fine, $p_2$'s group (2,3,6,7) fails, $p_4$'s group (4,5,6,7) fails. The syndrome is $4 + 2 = 6$, so flip bit 6 back. That is the whole trick: the positions are numbered so that the failed checks *spell* the bad position in binary.

## Sharing one medium: ALOHA, CSMA and CSMA/CD

When many stations share one channel, the **medium access control (MAC)** sublayer decides who sends. There are three families: random access (ALOHA, CSMA), controlled access (polling, token passing: a token circulates and only its holder may send, so there are no collisions) and channel partitioning (TDMA, FDMA). Exams focus on random access.

### Pure and slotted ALOHA

**Pure ALOHA**: send whenever you have a frame; if it collides, wait a random time and resend. Let every frame take time $T$, and let $G$ be the average number of attempts (new plus retries) per $T$, arriving like a Poisson process. A frame sent at time $t$ survives only if no other frame starts in $(t-T,\, t+T)$: a **vulnerable period of $2T$**. The chance of zero arrivals in $2T$ is $e^{-2G}$, so

$$S_{\text{pure}} = G\,e^{-2G}, \quad \text{maximum } \frac{1}{2e} \approx 0.184 \text{ at } G = \tfrac12.$$

**Slotted ALOHA**: time is cut into slots of length $T$ and frames may start only at slot boundaries. Now only frames chosen for the *same* slot collide, so the vulnerable period is $T$:

$$S_{\text{slotted}} = G\,e^{-G}, \quad \text{maximum } \frac{1}{e} \approx 0.368 \text{ at } G = 1.$$

(Set $dS/dG = 0$: $e^{-G}(1-G) = 0$ gives $G = 1$; for pure ALOHA $e^{-2G}(1-2G) = 0$ gives $G = \tfrac12$.)

```figure Throughput against offered load, computed from the two formulas. Slotting doubles the best throughput; push the load past the peak and collisions eat the channel.
<svg viewBox="0 0 560 290" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Throughput S against offered load G for pure and slotted ALOHA; pure peaks at 0.184 when G is 0.5, slotted peaks at 0.368 when G is 1">
<rect width="560" height="290" fill="#f7f8fe"/>
<g font-family="sans-serif" font-size="13" fill="#1b2160">
<line x1="70" y1="230.0" x2="530" y2="230.0" stroke="#dde1f3"/><text x="62" y="234.0" text-anchor="end">0</text>
<line x1="70" y1="180.0" x2="530" y2="180.0" stroke="#dde1f3"/><text x="62" y="184.0" text-anchor="end">0.1</text>
<line x1="70" y1="130.0" x2="530" y2="130.0" stroke="#dde1f3"/><text x="62" y="134.0" text-anchor="end">0.2</text>
<line x1="70" y1="80.0" x2="530" y2="80.0" stroke="#dde1f3"/><text x="62" y="84.0" text-anchor="end">0.3</text>
<line x1="70" y1="30.0" x2="530" y2="30.0" stroke="#dde1f3"/><text x="62" y="34.0" text-anchor="end">0.4</text>
<text x="70.0" y="248" text-anchor="middle">0</text>
<text x="146.7" y="248" text-anchor="middle">0.5</text>
<text x="223.3" y="248" text-anchor="middle">1</text>
<text x="300.0" y="248" text-anchor="middle">1.5</text>
<text x="376.7" y="248" text-anchor="middle">2</text>
<text x="453.3" y="248" text-anchor="middle">2.5</text>
<text x="530.0" y="248" text-anchor="middle">3</text>
<line x1="70" y1="230" x2="530" y2="230" stroke="#1b2160"/><line x1="70" y1="230" x2="70" y2="30" stroke="#1b2160"/>
<path d="M70.0,230.0 L74.6,215.4 L79.2,201.7 L83.8,188.9 L88.4,176.8 L93.0,165.4 L97.6,154.8 L102.2,144.9 L106.8,135.6 L111.4,126.9 L116.0,118.9 L120.6,111.4 L125.2,104.4 L129.8,98.0 L134.4,92.0 L139.0,86.5 L143.6,81.5 L148.2,76.9 L152.8,72.7 L157.4,68.8 L162.0,65.4 L166.6,62.2 L171.2,59.4 L175.8,57.0 L180.4,54.8 L185.0,52.9 L189.6,51.2 L194.2,49.8 L198.8,48.7 L203.4,47.8 L208.0,47.0 L212.6,46.5 L217.2,46.2 L221.8,46.1 L226.4,46.1 L231.0,46.3 L235.6,46.6 L240.2,47.1 L244.8,47.7 L249.4,48.4 L254.0,49.3 L258.6,50.2 L263.2,51.3 L267.8,52.5 L272.4,53.7 L277.0,55.0 L281.6,56.4 L286.2,57.9 L290.8,59.4 L295.4,61.0 L300.0,62.7 L304.6,64.4 L309.2,66.1 L313.8,67.9 L318.4,69.7 L323.0,71.6 L327.6,73.4 L332.2,75.4 L336.8,77.3 L341.4,79.3 L346.0,81.2 L350.6,83.2 L355.2,85.2 L359.8,87.2 L364.4,89.3 L369.0,91.3 L373.6,93.3 L378.2,95.3 L382.8,97.4 L387.4,99.4 L392.0,101.4 L396.6,103.4 L401.2,105.4 L405.8,107.5 L410.4,109.4 L415.0,111.4 L419.6,113.4 L424.2,115.4 L428.8,117.3 L433.4,119.2 L438.0,121.1 L442.6,123.0 L447.2,124.9 L451.8,126.8 L456.4,128.6 L461.0,130.4 L465.6,132.3 L470.2,134.0 L474.8,135.8 L479.4,137.5 L484.0,139.3 L488.6,141.0 L493.2,142.7 L497.8,144.3 L502.4,146.0 L507.0,147.6 L511.6,149.2 L516.2,150.7 L520.8,152.3 L525.4,153.8 L530.0,155.3" fill="none" stroke="#2a3bd1" stroke-width="3"/>
<path d="M70.0,230.0 L74.6,215.9 L79.2,203.4 L83.8,192.4 L88.4,182.8 L93.0,174.4 L97.6,167.2 L102.2,161.0 L106.8,155.7 L111.4,151.3 L116.0,147.7 L120.6,144.7 L125.2,142.4 L129.8,140.6 L134.4,139.3 L139.0,138.5 L143.6,138.1 L148.2,138.0 L152.8,138.3 L157.4,138.9 L162.0,139.6 L166.6,140.6 L171.2,141.8 L175.8,143.2 L180.4,144.7 L185.0,146.3 L189.6,148.0 L194.2,149.9 L198.8,151.7 L203.4,153.6 L208.0,155.6 L212.6,157.6 L217.2,159.6 L221.8,161.7 L226.4,163.7 L231.0,165.7 L235.6,167.7 L240.2,169.7 L244.8,171.7 L249.4,173.6 L254.0,175.6 L258.6,177.5 L263.2,179.3 L267.8,181.1 L272.4,182.9 L277.0,184.6 L281.6,186.3 L286.2,188.0 L290.8,189.6 L295.4,191.1 L300.0,192.7 L304.6,194.1 L309.2,195.6 L313.8,196.9 L318.4,198.3 L323.0,199.6 L327.6,200.8 L332.2,202.0 L336.8,203.2 L341.4,204.3 L346.0,205.4 L350.6,206.5 L355.2,207.5 L359.8,208.4 L364.4,209.4 L369.0,210.3 L373.6,211.1 L378.2,212.0 L382.8,212.8 L387.4,213.5 L392.0,214.3 L396.6,215.0 L401.2,215.6 L405.8,216.3 L410.4,216.9 L415.0,217.5 L419.6,218.1 L424.2,218.6 L428.8,219.1 L433.4,219.6 L438.0,220.1 L442.6,220.6 L447.2,221.0 L451.8,221.4 L456.4,221.8 L461.0,222.2 L465.6,222.6 L470.2,222.9 L474.8,223.3 L479.4,223.6 L484.0,223.9 L488.6,224.2 L493.2,224.5 L497.8,224.7 L502.4,225.0 L507.0,225.2 L511.6,225.5 L516.2,225.7 L520.8,225.9 L525.4,226.1 L530.0,226.3" fill="none" stroke="#e8553a" stroke-width="3"/>
<circle cx="223.3" cy="46.1" r="5" fill="#2a3bd1"/><text x="233.3" y="36.1" fill="#2a3bd1" font-weight="bold">0.368 at G = 1</text>
<circle cx="146.7" cy="138.0" r="5" fill="#e8553a"/><text x="156.7" y="128.0" fill="#e8553a" font-weight="bold">0.184 at G = 0.5</text>
<text x="384.3" y="86.0" fill="#2a3bd1">slotted: S = G e^(−G)</text>
<text x="377.0" y="185.0" fill="#e8553a">pure: S = G e^(−2G)</text>
<text x="300.0" y="270" text-anchor="middle">offered load G (frames tried per frame time)</text>
<text x="20" y="130.0" text-anchor="middle" transform="rotate(-90 20 130.0)">throughput S</text>
</g></svg>
```

**The finite-station version.** With $N$ stations each sending in a slot with probability $p$, a slot succeeds when exactly one sends:

$$P(\text{success}) = N p (1-p)^{N-1}.$$

It is largest at $p = 1/N$, giving $(1 - 1/N)^{N-1}$, which falls towards $1/e$ as $N$ grows ($0.5$ for $N=2$, $0.387$ for $N=10$).

### CSMA: listen before you talk

**Carrier sense multiple access** makes each station listen first and send only if the channel is idle. Collisions still happen because a signal takes time to travel: B may start just before A's signal reaches it. Variants differ in what to do when the channel is busy:

| Variant | Channel busy | Channel idle |
|---|---|---|
| 1-persistent | keep listening, send the moment it goes idle | send at once |
| non-persistent | wait a random time, then listen again | send at once |
| p-persistent (slotted) | wait for the next slot | send with probability $p$, else wait one slot |

1-persistent has the most collisions under load (everyone waiting pounces together); non-persistent wastes idle time.

### CSMA/CD and the minimum frame size

Classic Ethernet adds **collision detection**: while sending, a station keeps listening; if what it hears differs from what it sends, it stops, sends a short jam signal and backs off.

The catch: a station can only detect a collision **while it is still transmitting**. In the worst case A starts, the signal travels almost to the far end (time $\tau$, the one-way propagation delay), B starts just before it arrives, and B's signal needs another $\tau$ to come back. So A must still be sending after $2\tau$:

$$\frac{L}{B} \ge 2\tau \quad\Longrightarrow\quad L_{\min} = 2\tau B = \frac{2 d B}{v}.$$

Classic 10 Mbps Ethernet fixes this at **512 bits (64 bytes)**, a slot time of 51.2 µs.

**Worked example (GATE style).** A 1 Gbps CSMA/CD network uses a 1 km cable with signal speed $2\times10^8$ m/s. Minimum frame size?

$\tau = 1000 / (2\times10^8) = 5$ µs. $L_{\min} = 2 \times 5\times10^{-6} \times 10^9 = $ **10,000 bits (1,250 bytes)**. Faster links need longer frames or shorter cables, which is why gigabit Ethernet in practice runs full duplex on switches with no collisions at all.

**Binary exponential backoff.** After the $n$-th collision of a frame, the station picks $K$ uniformly from $\{0, 1, \dots, 2^{\min(n,10)} - 1\}$ and waits $K$ slot times (512 bit times). After 16 failed attempts it gives up. The range doubles each time, so heavy load spreads stations out.

**Efficiency.** Kurose and Ross give the approximation $\text{efficiency} \approx \dfrac{1}{1 + 5a}$ with $a = d_{\text{prop}}/d_{\text{trans}}$. Other books use a slightly different constant; if an exam question gives its own formula, use that. The message is the same: efficiency is high when frames are long compared with the propagation delay.

## Ethernet frames and MAC addresses

```figure An Ethernet frame. The 64-byte minimum and 1518-byte maximum count from the destination address to the CRC; the preamble is not counted.
<svg viewBox="0 0 560 170" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Ethernet frame fields: preamble 7 bytes, start delimiter 1, destination 6, source 6, type 2, data 46 to 1500, CRC 4">
<rect width="560" height="170" fill="#f7f8fe"/>
<g font-family="sans-serif" font-size="13" fill="#1b2160" text-anchor="middle">
<rect x="10" y="40" width="78" height="56" fill="#e2e8f0" stroke="#64748b"/><text x="49" y="64">Preamble</text><text x="49" y="84">7</text>
<rect x="88" y="40" width="40" height="56" fill="#e2e8f0" stroke="#64748b"/><text x="108" y="64">SFD</text><text x="108" y="84">1</text>
<rect x="128" y="40" width="74" height="56" fill="#dfe5ff" stroke="#2a3bd1"/><text x="165" y="64">Dest MAC</text><text x="165" y="84">6</text>
<rect x="202" y="40" width="74" height="56" fill="#dfe5ff" stroke="#2a3bd1"/><text x="239" y="64">Src MAC</text><text x="239" y="84">6</text>
<rect x="276" y="40" width="56" height="56" fill="#dfe5ff" stroke="#2a3bd1"/><text x="304" y="64">Type</text><text x="304" y="84">2</text>
<rect x="332" y="40" width="150" height="56" fill="#dcfce7" stroke="#15803d"/><text x="407" y="64">Data (+ pad)</text><text x="407" y="84">46 to 1500</text>
<rect x="482" y="40" width="68" height="56" fill="#ffd7cc" stroke="#e8553a"/><text x="516" y="64">CRC-32</text><text x="516" y="84">4</text>
<text x="280" y="26">field sizes in bytes</text>
<line x1="128" y1="112" x2="550" y2="112" stroke="#2a3bd1" stroke-width="2"/><line x1="128" y1="106" x2="128" y2="118" stroke="#2a3bd1" stroke-width="2"/><line x1="550" y1="106" x2="550" y2="118" stroke="#2a3bd1" stroke-width="2"/>
<text x="339" y="134">counted in the frame size: 64 to 1518 bytes</text>
<text x="69" y="134" fill="#64748b">clock sync only</text>
<text x="280" y="158" font-size="13" fill="#64748b">18 bytes of header and CRC + 46 bytes of data = 64</text>
</g></svg>
```

- A **MAC address** is 48 bits, written like `3c:22:fb:10:9a:01`. The first 24 bits identify the maker (the OUI). It is burned into the card and is flat: it says nothing about where the machine is, unlike an IP address.
- `ff:ff:ff:ff:ff:ff` is the **broadcast** address. If the lowest bit of the first byte is 1, the address is a **group (multicast)** address.
- If the data is shorter than 46 bytes, it is **padded** so the frame reaches 64 bytes.
- The **type** field says which network-layer protocol is inside (IPv4 is `0x0800`, ARP `0x0806`). ARP, which finds the MAC address for an IP address, is in [the IPv4 helper protocols lesson](/lessons/ipv4-arp-dhcp-icmp-nat).

## Bridges, switches and learning

A **hub** repeats every bit out of every port: one big collision domain. A **bridge** (a modern **switch** is a bridge with many ports) reads each frame's destination MAC and forwards it only where it needs to go.

### Backward learning

A switch starts knowing nothing. For every frame it receives on port $p$ with source address $S$, it records "$S$ is reachable on port $p$". Then for the destination $D$:

- $D$ in the table on a **different** port: forward on that port only;
- $D$ on the **same** port it came from: drop it (the destination already heard it);
- $D$ unknown, or broadcast: **flood** it out of every port except the one it came in on.

Entries expire after a while (a few minutes) so that machines can move.

**Worked example.** A switch has ports 1, 2, 3 with hosts A on 1, B on 2, C on 3; the table is empty. Frames: A→B, B→A, C→A, A→C.

1. A→B: learn A=1. B unknown, so flood to 2 and 3.
2. B→A: learn B=2. A is on 1: send on 1 only.
3. C→A: learn C=3. Send on 1 only.
4. A→C: C is on 3: send on 3 only.

Only the first frame was flooded.

### Collision and broadcast domains

Each switch port is its own **collision domain**; all ports of a switch are in one **broadcast domain** (broadcasts are flooded). A **router** separates broadcast domains. So a 24-port switch gives 24 collision domains and 1 broadcast domain; a hub gives 1 and 1; a router with 3 interfaces gives 3 broadcast domains.

### Loops and the spanning tree

Redundant links make a network survive a broken cable, but they create loops, and flooding on a loop never stops: a single broadcast circulates and multiplies (a **broadcast storm**). Ethernet frames have no hop limit to kill them. The **Spanning Tree Protocol** (IEEE 802.1D) switches off just enough ports to leave a tree:

1. **Elect a root**: the bridge with the lowest bridge ID (a priority, then the MAC address).
2. **Root port**: every other bridge picks the port with the lowest total cost to the root. Ties go to the neighbour with the lower bridge ID.
3. **Designated port**: on each link (LAN), the bridge closest to the root forwards for that link. Ties again go to the lower bridge ID.
4. Every port that is neither a root port nor a designated port is **blocked**: it still listens to control messages (BPDUs) but forwards no data.

```figure Spanning tree with every link costing 1. B1 is root. The B2 to B3 and B4 to B5 links are ties at equal cost, so the lower ID (B2, B4) becomes designated and the other end blocks.
<svg viewBox="0 0 560 270" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Five bridges in a mesh: B1 root at top, B2 and B3 below it, B4 and B5 at the bottom; links B2 to B3 and B4 to B5 are blocked">
<rect width="560" height="270" fill="#f7f8fe"/>
<g font-family="sans-serif" font-size="13" fill="#1b2160" text-anchor="middle">
<g stroke-width="4" stroke="#15803d"><line x1="280" y1="48" x2="150" y2="125"/><line x1="280" y1="48" x2="410" y2="125"/><line x1="150" y1="125" x2="150" y2="220"/><line x1="410" y1="125" x2="410" y2="220"/></g>
<g stroke-width="3" stroke="#64748b" stroke-dasharray="7 6"><line x1="150" y1="125" x2="410" y2="125"/><line x1="150" y1="220" x2="410" y2="220"/></g>
<rect x="240" y="26" width="80" height="44" rx="8" fill="#2a3bd1"/><text x="280" y="46" fill="#fff" font-weight="bold">B1</text><text x="280" y="62" fill="#fff">root</text>
<rect x="110" y="103" width="80" height="44" rx="8" fill="#fff" stroke="#2a3bd1" stroke-width="2"/><text x="150" y="122" font-weight="bold">B2</text><text x="150" y="139">cost 1</text>
<rect x="370" y="103" width="80" height="44" rx="8" fill="#fff" stroke="#2a3bd1" stroke-width="2"/><text x="410" y="122" font-weight="bold">B3</text><text x="410" y="139">cost 1</text>
<rect x="110" y="198" width="80" height="44" rx="8" fill="#fff" stroke="#2a3bd1" stroke-width="2"/><text x="150" y="217" font-weight="bold">B4</text><text x="150" y="234">cost 2</text>
<rect x="370" y="198" width="80" height="44" rx="8" fill="#fff" stroke="#2a3bd1" stroke-width="2"/><text x="410" y="217" font-weight="bold">B5</text><text x="410" y="234">cost 2</text>
<text x="205" y="116" fill="#15803d" font-weight="bold">D</text><text x="352" y="116" fill="#e8553a" font-weight="bold">✕</text>
<text x="205" y="211" fill="#15803d" font-weight="bold">D</text><text x="352" y="211" fill="#e8553a" font-weight="bold">✕</text>
<text x="196" y="82" fill="#15803d">R at B2</text><text x="366" y="82" fill="#15803d">R at B3</text>
<text x="280" y="160" fill="#64748b">blocked</text><text x="280" y="258" fill="#64748b">blocked</text>
<line x1="462" y1="36" x2="484" y2="36" stroke="#15803d" stroke-width="4"/><text x="490" y="40" fill="#15803d" text-anchor="start" font-size="13">forwarding</text>
<line x1="462" y1="54" x2="484" y2="54" stroke="#64748b" stroke-width="3" stroke-dasharray="5 4"/><text x="490" y="58" fill="#64748b" text-anchor="start" font-size="13">blocked</text>
</g></svg>
```

**Worked example.** In the figure, every link costs 1 and bridge IDs follow their numbers.

1. Root: B1 (lowest ID).
2. Root ports: B2 and B3 reach B1 directly (cost 1). B4 reaches the root through B2 (cost 2), B5 through B3 (cost 2).
3. Link B2–B3: both ends have cost 1 to the root, so the tie goes to the lower ID: B2's port is designated, **B3's port blocks**. Link B4–B5: both cost 2, so B4 is designated and **B5's port blocks**.
4. The active tree is B1–B2, B1–B3, B2–B4, B3–B5: 5 bridges, 4 links, as any tree must have.

If the B1–B3 link breaks, B3 stops hearing the root on that port, and after the protocol reconverges its blocked port towards B2 becomes its new root port.

## Shortcuts and traps

- **Bit stuffing inserts after five 1s, always.** Even if the next data bit is a 0. And counting restarts after the stuffed 0.
- **CRC: append $r$ zeros, where $r$ is the degree**, which is one less than the number of generator bits. `1011` means append 3, not 4.
- **Detect $d-1$, correct $\lfloor (d-1)/2 \rfloor$.** A code with $d=4$ corrects only 1 error (but can detect 3).
- **Hamming check bits: $2^r \ge m + r + 1$**, not $2^r \ge m$. For 8 data bits that is 4, giving a 12-bit codeword.
- **ALOHA maxima: 18.4% pure, 36.8% slotted.** The loads that achieve them are $G = 0.5$ and $G = 1$. Don't mix the two.
- **CSMA/CD needs $2\tau$, not $\tau$.** The round trip is the whole point. Watch units: km, m/s, Mbps.
- **Minimum frame size of Ethernet excludes the preamble.** 64 bytes = 14 header + 46 data + 4 CRC.
- **Switch ports split collision domains, not broadcast domains.** Only routers (or VLANs) split broadcasts.
- **The spanning tree blocks ports, not bridges.** A blocked bridge port still receives BPDUs.

## Test yourself

<details><summary>1. A message 101101 is sent with generator 1101. What is the transmitted frame?</summary>

$r = 3$: divide `101101000` by `1101` with XOR. The remainder is `010`, so the frame is **`101101010`**.

```python
def rem(bits, gen):
    a = [int(b) for b in bits]; g = [int(b) for b in gen]
    for i in range(len(a) - len(g) + 1):
        if a[i]:
            for j in range(len(g)): a[i+j] ^= g[j]
    return "".join(map(str, a[-(len(g)-1):]))
print(rem("101101000", "1101"))
```
</details>

<details><summary>2. How many check bits does a single-error-correcting Hamming code need for 10 data bits?</summary>

Smallest $r$ with $2^r \ge 10 + r + 1$: $r=3$ gives $8 \ge 14$, false; $r=4$ gives $16 \ge 15$, true. **4 check bits**, a 14-bit codeword.
</details>

<details><summary>3. A Hamming(7,4) word 1010110 arrives (positions 1 to 7). Is there an error, and if so where?</summary>

Bits: $b_1=1,b_2=0,b_3=1,b_4=0,b_5=1,b_6=1,b_7=0$. Check 1 (1,3,5,7): $1\oplus1\oplus1\oplus0 = 1$, fails. Check 2 (2,3,6,7): $0\oplus1\oplus1\oplus0 = 0$, passes. Check 4 (4,5,6,7): $0\oplus1\oplus1\oplus0 = 0$, passes. Syndrome $= 1$: **bit 1 is wrong**, and the corrected word is `0010110`.
</details>

<details><summary>4. A slotted ALOHA channel has 5 stations, each sending in a slot with probability 0.2. What fraction of slots carry a successful frame?</summary>

$5 \times 0.2 \times 0.8^4 = $ **0.4096**. This $p$ equals $1/N$, so it is the best possible for 5 stations.
</details>

<details><summary>5. A CSMA/CD LAN runs at 10 Mbps over 2.5 km with signal speed 2 x 10^8 m/s. What is the minimum frame size?</summary>

$\tau = 2500 / (2\times10^8) = 12.5$ µs. $L_{\min} = 2\tau B = 2 \times 12.5\times10^{-6} \times 10^7 = $ **250 bits**.
</details>

<details><summary>6. Two stations collide for the first time and use binary exponential backoff. What is the chance they collide again on the next try?</summary>

After the first collision each picks $K \in \{0, 1\}$ independently. They collide again if they pick the same value: probability **1/2**. (Each of the two orders, A first or B first, has probability 1/4.)
</details>

<details><summary>7. Four PCs are on a hub, the hub is on port 1 of a 4-port switch, three PCs are on the other switch ports, and the switch connects to a router. How many collision and broadcast domains are on the switch side?</summary>

The hub and its four PCs share one collision domain (switch port 1); ports 2, 3, 4 are one each: **4 collision domains**. Everything below the router is **1 broadcast domain**.
</details>

<details><summary>8. Why does Ethernet need a spanning tree, when IP routing can live happily with loops?</summary>

IP packets carry a TTL that is decremented at every router, so a looping packet eventually dies, and routers do not flood by default. Ethernet frames have no hop count and switches flood unknown and broadcast frames, so a loop makes copies circulate and multiply for ever. The spanning tree removes the loops by blocking ports.
</details>
