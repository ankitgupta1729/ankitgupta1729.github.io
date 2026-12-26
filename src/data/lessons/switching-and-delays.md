---
slug: switching-and-delays
title: Circuit, packet and virtual circuit switching, and the four delays
subject: Computer networks
unit: Switching
exams: gate, iiith
level: Beginner to exam level
summary: See why the Internet chops data into packets instead of reserving a line like the old telephone network, compare circuit, datagram and virtual circuit switching, and compute end-to-end delay from its four parts, including pipelining over many hops, the best packet size and bandwidth-delay product.
refs:
  - Kurose and Ross: Computer Networking, a Top-Down Approach (free lectures and slides) | https://gaia.cs.umass.edu/kurose_ross/index.php
  - NPTEL: Computer Networks and Internet Protocol (IIT Kharagpur) | https://nptel.ac.in/courses/106105183
  - Wikipedia: Packet switching | https://en.wikipedia.org/wiki/Packet_switching
  - Wikipedia: Circuit switching | https://en.wikipedia.org/wiki/Circuit_switching
  - Wikipedia: Network delay | https://en.wikipedia.org/wiki/Network_delay
---

## A phone call and a parcel

Think of two ways to move something across the country.

A **landline phone call** first sets up a path: exchanges along the way reserve a channel for you, end to end. Once it is set up, your voice flows with a fixed, tiny delay, and nobody else can use your channel, even during the long silences while you think. When you hang up, the channel is released.

A **courier company** does not reserve anything. You hand over a parcel with an address on it. Each depot looks at the address, puts the parcel in the queue for the next truck, and sends it on. Depots share trucks among thousands of customers. If many parcels arrive at once, they wait.

The first is **circuit switching**; the second is **packet switching**. The Internet chose the courier. This lesson explains why, what it costs in delay, and how to compute that delay to the microsecond, which is what GATE asks.

## Circuit switching

A **circuit** is a path of reserved capacity between two hosts. Using it has three phases: **setup** (signalling reserves a slice of every link on the path), **data transfer**, and **teardown**.

A link is sliced among circuits in one of two ways:

- **Frequency division multiplexing (FDM):** each circuit gets its own frequency band, all the time.
- **Time division multiplexing (TDM):** time is cut into frames, each frame into slots; each circuit gets one slot in every frame, all the frequencies during its slot.

Advantages: guaranteed rate, constant delay, no queueing, no reordering. Disadvantages: setup takes time, and a reserved slice is **wasted when idle**. Bursty traffic, like web browsing, is idle most of the time.

**Worked example 1 (easy).** A 2.048 Mbps link is shared by TDM among 32 circuits. How long does sending a 1.2 Mbit file take over one such circuit, if setup takes 0.4 s?

1. Each circuit gets $2.048 / 32 = 0.064$ Mbps $= 64$ kbps, whether or not others are using their slots.
2. Transfer time $= 1.2 \times 10^6 / (64 \times 10^3) = 18.75$ s.
3. Total $= 0.4 + 18.75 = $ **19.15 s** (plus a little propagation delay, negligible here).

## Packet switching and statistical multiplexing

In **packet switching** the message is cut into **packets**, each with a header carrying the destination address. Each router uses **store-and-forward**: it must receive a whole packet before sending any of it on. Packets of all users share each link on demand, waiting in an **output queue** when the link is busy. If the queue (buffer) is full, arriving packets are **dropped**.

There is no reservation, so no setup and no idle waste. The price is variable delay (queues) and possible loss. The reason the trade is worth it is **statistical multiplexing**: bursty users are rarely all active at once.

**Worked example 2 (medium): how many users fit?** A 1 Mbps link is shared by users who each send at 100 kbps when active, and are active 10% of the time, independently.

1. Circuit switching must reserve 100 kbps for each user: at most $1000/100 = $ **10 users**.
2. With packet switching, let 35 users share it. Trouble only comes when more than 10 are active at once. The number active is binomial with $n = 35$, $p = 0.1$:
$$P(X > 10) = 1 - \sum_{k=0}^{10} \binom{35}{k} (0.1)^k (0.9)^{35-k} \approx 0.00042.$$
3. So 35 users get almost exactly what 10 would get under circuit switching: more than three times the users, and the link is overloaded only about 0.04% of the time.

**Message switching** is the old ancestor: store-and-forward of the whole message as one unit. It has no pipelining, which, as we will see, makes it slow over many hops.

## Virtual circuits: packets that follow a path

**Datagram** networks (like IP) route every packet independently by its destination address; two packets of the same message may take different paths and arrive out of order. **Virtual circuit (VC)** networks mix the two ideas: a **setup** phase picks a path and installs state in every router on it, and then packets carry only a short **VC number** instead of a full address and all follow that path. The capacity is not reserved (packets still queue), unless the network chooses to reserve it.

The VC number is **per link**, not end to end. Each router has a table: (incoming link, incoming VC number) → (outgoing link, outgoing VC number), and rewrites the number as it forwards. Local numbers mean each router can choose free numbers on its own links without asking anyone else. X.25, Frame Relay, ATM and MPLS work this way.

```figure A virtual circuit from host A to host B through two routers. The VC number changes on every link (12, then 22, then 32); each router's table says how to swap it. Every packet of this connection follows the same path.
<svg viewBox="0 0 560 250" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Host A, router R1, router R2 and host B in a row. The links carry VC numbers 12, 22 and 32. Tables under R1 and R2 show in-port and VC mapping to out-port and VC.">
<rect width="560" height="250" fill="#f7f8fe"/>
<g font-family="sans-serif" font-size="14" fill="#1b2160" text-anchor="middle">
<rect x="20" y="50" width="60" height="40" rx="6" fill="#dfe5ff" stroke="#2a3bd1" stroke-width="2"/><text x="50" y="75" font-weight="bold">A</text>
<circle cx="205" cy="70" r="26" fill="#2a3bd1"/><text x="205" y="75" fill="#fff" font-weight="bold">R1</text>
<circle cx="355" cy="70" r="26" fill="#2a3bd1"/><text x="355" y="75" fill="#fff" font-weight="bold">R2</text>
<rect x="480" y="50" width="60" height="40" rx="6" fill="#dfe5ff" stroke="#2a3bd1" stroke-width="2"/><text x="510" y="75" font-weight="bold">B</text>
<g stroke="#64748b" stroke-width="3"><line x1="80" y1="70" x2="179" y2="70"/><line x1="231" y1="70" x2="329" y2="70"/><line x1="381" y1="70" x2="480" y2="70"/></g>
<g fill="#e8553a"><rect x="110" y="34" width="42" height="24" rx="4"/><rect x="259" y="34" width="42" height="24" rx="4"/><rect x="409" y="34" width="42" height="24" rx="4"/></g>
<g fill="#fff" font-weight="bold"><text x="131" y="51">12</text><text x="280" y="51">22</text><text x="430" y="51">32</text></g>
<g font-size="12" fill="#55608f"><text x="160" y="90">port 1</text><text x="252" y="90">port 2</text><text x="310" y="90">port 1</text><text x="402" y="90">port 2</text></g>
<g font-size="12">
<rect x="120" y="125" width="170" height="78" fill="#fff" stroke="#1b2160"/>
<line x1="120" y1="150" x2="290" y2="150" stroke="#1b2160"/><line x1="205" y1="125" x2="205" y2="203" stroke="#c9d2ff"/>
<text x="162" y="142" font-weight="bold">in: port, VC</text><text x="247" y="142" font-weight="bold">out: port, VC</text>
<text x="162" y="170">1, 12</text><text x="247" y="170">2, 22</text>
<text x="162" y="194" fill="#94a3b8">1, 63</text><text x="247" y="194" fill="#94a3b8">3, 7</text>
<rect x="290" y="125" width="170" height="78" fill="#fff" stroke="#1b2160"/>
<line x1="290" y1="150" x2="460" y2="150" stroke="#1b2160"/><line x1="375" y1="125" x2="375" y2="203" stroke="#c9d2ff"/>
<text x="332" y="142" font-weight="bold">in: port, VC</text><text x="417" y="142" font-weight="bold">out: port, VC</text>
<text x="332" y="170">1, 22</text><text x="417" y="170">2, 32</text>
<text x="332" y="194" fill="#94a3b8">4, 5</text><text x="417" y="194" fill="#94a3b8">1, 9</text>
</g>
<text x="205" y="222" font-size="13" fill="#55608f">R1's table</text><text x="375" y="222" font-size="13" fill="#55608f">R2's table</text>
<text x="280" y="244" font-size="13" fill="#55608f">grey rows: other connections through the same routers</text>
</g></svg>
```

| | Circuit switching | Virtual circuit | Datagram |
|---|---|---|---|
| Setup before data | yes | yes | no |
| Header carries | nothing (slot or band identifies it) | short VC number | full destination address |
| State in routers | per circuit | per connection | none per connection |
| Path | fixed | fixed | each packet chosen separately |
| Order kept | yes | yes | not guaranteed |
| Capacity reserved | yes | optional | no |
| A router fails | circuit lost | VC lost, must set up again | packets rerouted |
| Example | old telephone network | ATM, MPLS, Frame Relay | IP |

## The four delays

A packet passing through one router (a **node**) meets four delays:

$$d_{nodal} = d_{proc} + d_{queue} + d_{trans} + d_{prop}.$$

- **Processing** $d_{proc}$: examine the header, check for bit errors, look up the output link. Microseconds or less.
- **Queueing** $d_{queue}$: wait behind packets already queued for that link. Zero on an idle link, large on a busy one.
- **Transmission** $d_{trans} = L/R$: push all $L$ bits of the packet onto a link of rate $R$ bits per second. It depends on the packet size and the link rate, **not on the distance**.
- **Propagation** $d_{prop} = d/s$: time for one bit to travel the length $d$ of the link at signal speed $s$ (about $2 \times 10^8$ m/s in copper or fibre, roughly two-thirds of the speed of light). It depends on the distance, **not on the packet size or the rate**.

> The tollbooth picture: transmission is the time to push the whole convoy of cars through the booth; propagation is the drive along the highway to the next booth.

**Worked example 3 (easy).** A 1,000-byte packet on a 1 Mbps link that is 2,000 km long.

1. $d_{trans} = 8000 / 10^6 = $ **8 ms**.
2. $d_{prop} = 2 \times 10^6 / (2 \times 10^8) = $ **10 ms**.
3. The last bit leaves the sender after 8 ms and arrives 10 ms later: **18 ms** from start to full reception, ignoring processing and queueing.

### Bandwidth-delay product

How many bits are "on the wire" at once? $R \times d_{prop}$. On a 100 Mbps link with 10 ms propagation, that is $10^8 \times 0.01 = 10^6$ bits. Each bit occupies $s/R = 2 \times 10^8 / 10^8 = 2$ m of the link. This product sets how much data a sender must have in flight to keep the pipe full, which is why it decides the window size in sliding-window protocols (see [the TCP section](/lessons/computer-networks)).

### Queueing delay and traffic intensity

If packets of $L$ bits arrive at an average rate of $a$ packets per second on a link of rate $R$, the **traffic intensity** is $I = La/R$. If $I > 1$, bits arrive faster than they leave and the queue grows without limit. **Design rule: keep $I < 1$.** Even below 1, delay climbs steeply as $I$ approaches 1, because random bursts pile up. In the standard random-arrival model (the M/M/1 queue), the average wait in the queue is

$$d_{queue} = \frac{L}{R} \cdot \frac{I}{1 - I}.$$

That is one packet time at $I = 0.5$, four at $0.8$, nine at $0.9$ and nineteen at $0.95$. Real traffic is burstier than this model, so treat it as the shape of the curve rather than an exact prediction.

```figure Average queueing delay, in units of one packet's transmission time L/R, against traffic intensity I, for random (M/M/1) arrivals. Going from 50% to 90% load multiplies the wait by nine.
<svg viewBox="0 0 560 290" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Curve of queueing delay rising slowly up to about 0.7 traffic intensity and then shooting up toward infinity as intensity approaches 1">
<rect width="560" height="290" fill="#f7f8fe"/>
<g font-family="sans-serif" font-size="13" fill="#1b2160">
<g stroke="#dde3f6" stroke-width="1"><line x1="70" y1="187.5" x2="530" y2="187.5"/><line x1="70" y1="135" x2="530" y2="135"/><line x1="70" y1="82.5" x2="530" y2="82.5"/><line x1="70" y1="30" x2="530" y2="30"/></g>
<line x1="530" y1="30" x2="530" y2="240" stroke="#e8553a" stroke-width="1.5" stroke-dasharray="5 4"/>
<line x1="70" y1="240" x2="530" y2="240" stroke="#1b2160" stroke-width="1.5"/><line x1="70" y1="30" x2="70" y2="240" stroke="#1b2160" stroke-width="1.5"/>
<g text-anchor="end"><text x="62" y="244">0</text><text x="62" y="191">5</text><text x="62" y="139">10</text><text x="62" y="86">15</text><text x="62" y="34">20</text></g>
<g text-anchor="middle"><text x="70" y="258">0</text><text x="162" y="258">0.2</text><text x="254" y="258">0.4</text><text x="346" y="258">0.6</text><text x="438" y="258">0.8</text><text x="530" y="258">1</text></g>
<text x="300" y="280" text-anchor="middle">traffic intensity I = La/R</text>
<text x="18" y="140" transform="rotate(-90 18 140)" text-anchor="middle">wait, in packet times</text>
<polyline fill="none" stroke="#2a3bd1" stroke-width="3" points="70.0,240.0 93.0,239.4 116.0,238.8 139.0,238.1 162.0,237.4 185.0,236.5 208.0,235.5 231.0,234.3 254.0,233.0 277.0,231.4 300.0,229.5 323.0,227.2 346.0,224.2 369.0,220.5 392.0,215.5 415.0,208.5 438.0,198.0 447.2,192.2 451.8,188.7 456.4,184.9 461.0,180.5 465.6,175.5 470.2,169.7 474.8,163.0 479.4,155.0 484.0,145.5 488.6,133.8 493.2,119.3 497.8,100.5 502.4,75.5 507.0,40.5"/>
<circle cx="300" cy="229.5" r="5" fill="#15803d"/><circle cx="484" cy="145.5" r="5" fill="#e8553a"/>
<text x="300" y="215" text-anchor="middle" fill="#15803d">I = 0.5: 1</text>
<text x="474" y="140" text-anchor="end" fill="#e8553a">I = 0.9: 9</text>
<text x="520" y="50" text-anchor="end" fill="#e8553a">I = 1: unbounded</text>
</g></svg>
```

## End-to-end delay over many hops

Now send data across $N$ links (so $N - 1$ routers) of rate $R$ and propagation delay $d_{prop}$ each, with no other traffic (no queueing) and negligible processing.

**One packet:** each router must receive it fully before forwarding, so the transmission is paid on every link:

$$T = N \frac{L}{R} + N d_{prop}.$$

**P packets back to back:** this is where packets beat messages. While router 1 forwards packet 1, the source already sends packet 2. The first packet arrives after $N \frac{L}{R}$; after that, one more packet arrives every $\frac{L}{R}$:

$$T = (N + P - 1)\frac{L}{R} + N d_{prop}.$$

```figure Sending the same data over three links, as one message (top) or as three packets (bottom). Each bar is a link busy transmitting. Packets overlap on different links, so they finish in 5 time units instead of 9: that overlap is pipelining.
<svg viewBox="0 0 560 290" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Gantt chart. Message switching: link 1 busy 0 to 3, link 2 busy 3 to 6, link 3 busy 6 to 9. Packet switching with three packets: each link carries packets 1, 2, 3 in consecutive units, starting one unit later on each link, all done at time 5.">
<rect width="560" height="290" fill="#f7f8fe"/>
<g font-family="sans-serif" font-size="13" fill="#1b2160">
<text x="20" y="24" font-weight="bold">One message (3 units per link)</text>
<text x="20" y="146" font-weight="bold">Three packets (1 unit each)</text>
<g text-anchor="end" fill="#55608f"><text x="100" y="53">A → R1</text><text x="100" y="83">R1 → R2</text><text x="100" y="113">R2 → B</text><text x="100" y="175">A → R1</text><text x="100" y="205">R1 → R2</text><text x="100" y="235">R2 → B</text></g>
<g stroke="#dde3f6"><line x1="110" y1="34" x2="110" y2="122"/><line x1="530" y1="34" x2="530" y2="122"/><line x1="110" y1="156" x2="110" y2="244"/><line x1="530" y1="156" x2="530" y2="244"/></g>
<rect x="110" y="38" width="140" height="22" fill="#e8553a"/><rect x="250" y="68" width="140" height="22" fill="#e8553a"/><rect x="390" y="98" width="140" height="22" fill="#e8553a"/>
<g fill="#fff" text-anchor="middle" font-weight="bold"><text x="180" y="54">message</text><text x="320" y="84">message</text><text x="460" y="114">message</text></g>
<g stroke="#fff" stroke-width="1.5">
<rect x="110" y="160" width="46.7" height="22" fill="#2a3bd1"/><rect x="156.7" y="160" width="46.7" height="22" fill="#5b6be0"/><rect x="203.3" y="160" width="46.7" height="22" fill="#7c88ea"/>
<rect x="156.7" y="190" width="46.7" height="22" fill="#2a3bd1"/><rect x="203.3" y="190" width="46.7" height="22" fill="#5b6be0"/><rect x="250" y="190" width="46.7" height="22" fill="#7c88ea"/>
<rect x="203.3" y="220" width="46.7" height="22" fill="#2a3bd1"/><rect x="250" y="220" width="46.7" height="22" fill="#5b6be0"/><rect x="296.7" y="220" width="46.7" height="22" fill="#7c88ea"/>
</g>
<g fill="#fff" text-anchor="middle" font-weight="bold"><text x="133" y="176">1</text><text x="180" y="176">2</text><text x="227" y="176">3</text><text x="180" y="206">1</text><text x="227" y="206">2</text><text x="273" y="206">3</text><text x="227" y="236">1</text><text x="273" y="236">2</text><text x="320" y="236">3</text></g>
<line x1="110" y1="262" x2="530" y2="262" stroke="#1b2160" stroke-width="1.5"/>
<g text-anchor="middle"><text x="110" y="280">0</text><text x="156.7" y="280">1</text><text x="203.3" y="280">2</text><text x="250" y="280">3</text><text x="296.7" y="280">4</text><text x="343.3" y="280">5</text><text x="390" y="280">6</text><text x="436.7" y="280">7</text><text x="483.3" y="280">8</text><text x="530" y="280">9</text></g>
<line x1="343.3" y1="152" x2="343.3" y2="248" stroke="#15803d" stroke-width="2" stroke-dasharray="4 3"/><text x="350" y="236" fill="#15803d" font-weight="bold">done at 5</text>
<text x="520" y="135" text-anchor="end" fill="#e8553a" font-weight="bold">done at 9</text>
</g></svg>
```

**Worked example 4 (medium): message versus packets.** A $10^6$-byte file crosses 3 links of 10 Mbps. Ignore propagation and headers.

1. As one message: $3 \times \frac{8 \times 10^6}{10^7} = 3 \times 0.8 = $ **2.4 s**.
2. As 1,000 packets of 1,000 bytes: $\frac{L}{R} = 8000/10^7 = 0.8$ ms, so $T = (3 + 1000 - 1) \times 0.8 \text{ ms} = $ **0.8016 s**.

Splitting makes the extra hops almost free: only the first packet pays for every link.

### Links of different speeds

If the links have different rates $R_1, \dots, R_N$, the first packet still takes $\sum L/R_i$, but after that the packets come out at the pace of the **slowest link** (the bottleneck):

$$T = \sum_{i=1}^{N} \frac{L}{R_i} + (P - 1)\max_i \frac{L}{R_i} + \sum_i d_{prop,i}.$$

**Worked example 5 (hard).** Ten packets of 10,000 bits cross three links of 10, 5 and 10 Mbps; ignore propagation.

1. Per-packet times: 1 ms, 2 ms, 1 ms.
2. First packet arrives after $1 + 2 + 1 = 4$ ms.
3. The other 9 follow at 2 ms each (the 5 Mbps link): $9 \times 2 = 18$ ms.
4. Total **22 ms**. (A packet-by-packet simulation gives the same; packets queue in front of the slow link but never in front of the fast one after it.)

### The best packet size

Smaller packets pipeline better, but every packet carries a header of $h$ bits. For a message of $M$ bits split into payloads of $p$ bits over $N$ links:

$$T(p) = \left(N + \frac{M}{p} - 1\right)\frac{p + h}{R}.$$

Too big a $p$ loses pipelining; too small a $p$ drowns in headers. Setting $\frac{dT}{dp} = 0$:

$$\frac{d}{dp}\left[(N-1)(p+h) + M + \frac{Mh}{p}\right] = (N - 1) - \frac{Mh}{p^2} = 0 \quad\Rightarrow\quad p^* = \sqrt{\frac{Mh}{N-1}}.$$

**Worked example 6 (exam level).** $M = 20{,}000$ bits, $h = 200$ bits, $N = 5$ links of 1 Mbps.

1. $p^* = \sqrt{20000 \times 200 / 4} = \sqrt{10^6} = 1000$ bits, which divides $M$ exactly: 20 packets of 1,200 bits.
2. $T = (5 + 20 - 1) \times 1.2 \text{ ms} = $ **28.8 ms**.
3. Check the neighbours: $p = 500$ gives $44 \times 0.7 = 30.8$ ms, $p = 2000$ gives $14 \times 2.2 = 30.8$ ms, and one big packet ($p = 20000$) gives $5 \times 20.2 = 101$ ms.

### Circuit and virtual circuit totals

For a circuit-switched transfer: $T = t_{setup} + N d_{prop} + \frac{M}{R_{circuit}}$. The bits flow through the switches without being stored, so the transmission time is paid **once**, not per hop.

For a virtual circuit: setup first (often a round trip of signalling), then the packet formula above. VC packets have smaller headers, which slightly reduces $\frac{p + h}{R}$.

## Shortcuts and traps

- **Transmission vs propagation:** $L/R$ depends on size and rate; $d/s$ on distance and medium. A bigger pipe does not shorten propagation.
- **Units:** network rates use powers of ten (1 Mbps $= 10^6$ bit/s); file sizes are often given in bytes, and sometimes in powers of two (1 KB $= 1024$ bytes). Multiply bytes by 8. State which convention you used.
- **Pipelining formula:** $(N + P - 1)$ transmission times, where $N$ counts **links**, not routers. $N$ links have $N - 1$ routers between the two hosts.
- **Propagation is paid once per link, not once per packet**, because packets propagate in parallel.
- **Circuit switching pays transmission once**, store-and-forward pays it on every hop.
- **Unequal link rates:** the first packet pays every link; the rest pay the bottleneck.
- **Best payload:** $\sqrt{Mh/(N-1)}$; if the options don't include it, compute $T$ for the nearest ones.
- **Traffic intensity above 1** means unbounded delay, not just large delay.
- **Throughput** of a path is the rate of its slowest link (when nobody else shares it), not the sum or the average.

The layers these packets travel through are in [how computer networks work](/lessons/computer-networks); what happens on each single link is in [the data link layer](/lessons/data-link-layer); and how routers choose where to send a datagram is in [IPv4, ARP, DHCP, ICMP, NAT and routing](/lessons/ipv4-arp-dhcp-icmp-nat).

## Test yourself

<details><summary>1. A 1,500-byte packet goes over a 100 Mbps link 30 km long (signal speed 2 x 10^8 m/s). Find the transmission and propagation delays.</summary>

$d_{trans} = 12000 / 10^8 = $ **120 µs**. $d_{prop} = 3 \times 10^4 / (2 \times 10^8) = $ **150 µs**.
</details>

<details><summary>2. A file is sent as 50 packets over 4 links, each packet taking 2 ms to transmit on each link, with 1 ms propagation per link. Total time, with no queueing?</summary>

$(4 + 50 - 1) \times 2 + 4 \times 1 = 106 + 4 = $ **110 ms**.
</details>

<details><summary>3. Why does a virtual circuit packet carry a VC number that changes at every router, rather than one number for the whole path?</summary>

So that each router can pick an unused number on its own link **without coordinating with every other router** on the path. A single end-to-end number would have to be free on every link at once.
</details>

<details><summary>4. A link of 2 Mbps receives on average 150 packets per second of 10,000 bits each. What is the traffic intensity, and what happens?</summary>

$I = 10^4 \times 150 / (2 \times 10^6) = $ **0.75**. The link copes on average, but queues build up during bursts; in the M/M/1 model the average wait is $0.75/0.25 = 3$ packet times (15 ms).
</details>

<details><summary>5. A 1 Gbps link is 4,000 km long. How many bits are in flight, and how long is one bit on the cable?</summary>

$d_{prop} = 4 \times 10^6 / (2 \times 10^8) = 20$ ms, so $10^9 \times 0.02 = $ **2 × 10^7 bits** in flight. Each bit is $2 \times 10^8 / 10^9 = $ **0.2 m** long.
</details>

<details><summary>6. A message of 9,000 bits is sent over 3 links with a 100-bit header per packet. What payload size minimises the delay?</summary>

$p^* = \sqrt{9000 \times 100 / 2} = \sqrt{450000} \approx 671$ bits. In practice choose a nearby size that splits the message well, for example 750 bits (12 packets of 850 bits: $14 \times 850 = 11{,}900$ bit-times) or 600 bits (15 packets of 700 bits: $17 \times 700 = 11{,}900$ bit-times). Both tie, and are better than 1,000 bits ($11 \times 1100 = 12{,}100$) or 500 bits ($20 \times 600 = 12{,}000$).
</details>
