---
slug: ipv4-arp-dhcp-icmp-nat
title: IPv4 in practice: the header, fragmentation, ARP, DHCP, ICMP, NAT and routing
subject: Computer networks
unit: Network layer
exams: gate, iiith
level: Beginner to exam level
summary: Read every field of the IPv4 header, solve fragmentation numericals without slips, see how ARP, DHCP, ICMP and NAT quietly keep a network working, and run distance vector and link state routing by hand.
refs:
  - Kurose and Ross, Computer Networking: A Top-Down Approach (authors' site, free lectures) | https://gaia.cs.umass.edu/kurose_ross/index.php
  - RFC 791: Internet Protocol | https://www.rfc-editor.org/rfc/rfc791
  - RFC 2131: Dynamic Host Configuration Protocol | https://www.rfc-editor.org/rfc/rfc2131
  - NPTEL: Computer Networks and Internet Protocol (IIT Kharagpur) | https://nptel.ac.in/courses/106105183
  - Wikipedia: Distance-vector routing protocol | https://en.wikipedia.org/wiki/Distance-vector_routing_protocol
---

## Joining a café Wi-Fi, step by step

You open your laptop in a café and type a web address. Before a single byte of the page arrives, four small protocols have already done their work, and you never saw any of them:

1. Your laptop has no IP address yet. It shouts on the local network, "Is there a DHCP server?" and gets back an address, a subnet mask, the router's address and a DNS server. That is **DHCP**.
2. To send anything off the local network it must hand the frame to the router, but frames need a **MAC** address, and it only knows the router's IP. It broadcasts, "Who has 192.168.1.1?" and the router answers with its MAC. That is **ARP**.
3. The café has one public IP address for everyone. The router rewrites your private address and port into its public address and a fresh port, and remembers the mapping so replies can find their way back. That is **NAT**.
4. If something goes wrong (a router can't reach the destination, or a packet has looped too long), a router sends back a short error report. That is **ICMP**, which also powers `ping` and `traceroute`.

Underneath all of them is IPv4 itself, and above them routers that must decide where each packet goes. This lesson covers all of that. Addresses, masks, CIDR and longest prefix match have their own lesson, [IP addressing and subnetting](/lessons/ip-subnetting); the layering picture is in [How computer networks work](/lessons/computer-networks).

## The IPv4 header, field by field

```figure The IPv4 header, 32 bits per row. Without options it is exactly 20 bytes.
<svg viewBox="0 0 560 290" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="IPv4 header laid out in 32-bit rows: version, IHL, type of service, total length; identification, flags, fragment offset; TTL, protocol, checksum; source; destination; options">
<rect width="560" height="290" fill="#f7f8fe"/>
<g font-family="sans-serif" font-size="13" fill="#1b2160" text-anchor="middle">
<text x="32.0" y="30" font-size="12" fill="#64748b">0</text>
<text x="160.0" y="30" font-size="12" fill="#64748b">8</text>
<text x="288.0" y="30" font-size="12" fill="#64748b">16</text>
<text x="416.0" y="30" font-size="12" fill="#64748b">24</text>
<text x="528.0" y="30" font-size="12" fill="#64748b">31</text>
<rect x="24" y="40" width="64" height="36" fill="#dfe5ff" stroke="#2a3bd1"/>
<text x="56.0" y="63">Version</text>
<rect x="88" y="40" width="64" height="36" fill="#dfe5ff" stroke="#2a3bd1"/>
<text x="120.0" y="63">IHL</text>
<rect x="152" y="40" width="128" height="36" fill="#dfe5ff" stroke="#2a3bd1"/>
<text x="216.0" y="63">Type of service</text>
<rect x="280" y="40" width="256" height="36" fill="#dfe5ff" stroke="#2a3bd1"/>
<text x="408.0" y="63">Total length</text>
<rect x="24" y="76" width="256" height="36" fill="#dcfce7" stroke="#15803d"/>
<text x="152.0" y="99">Identification</text>
<rect x="280" y="76" width="48" height="36" fill="#dcfce7" stroke="#15803d"/>
<text x="304.0" y="99">Flags</text>
<rect x="328" y="76" width="208" height="36" fill="#dcfce7" stroke="#15803d"/>
<text x="432.0" y="99">Fragment offset</text>
<rect x="24" y="112" width="128" height="36" fill="#ffd7cc" stroke="#e8553a"/>
<text x="88.0" y="135">TTL</text>
<rect x="152" y="112" width="128" height="36" fill="#dfe5ff" stroke="#2a3bd1"/>
<text x="216.0" y="135">Protocol</text>
<rect x="280" y="112" width="256" height="36" fill="#ffd7cc" stroke="#e8553a"/>
<text x="408.0" y="135">Header checksum</text>
<rect x="24" y="148" width="512" height="36" fill="#dfe5ff" stroke="#2a3bd1"/>
<text x="280.0" y="171">Source IP address</text>
<rect x="24" y="184" width="512" height="36" fill="#dfe5ff" stroke="#2a3bd1"/>
<text x="280.0" y="207">Destination IP address</text>
<rect x="24" y="220" width="512" height="36" fill="#e2e8f0" stroke="#64748b"/>
<text x="280.0" y="243">Options (0 to 40 bytes), if IHL > 5</text>
<text x="280" y="278" font-size="13">rows 1 to 5 = 20 bytes (IHL = 5); coral changes at every router, green is used for fragmentation</text>
</g></svg>
```

| Field | Bits | What it means |
|---|---|---|
| Version | 4 | 4 for IPv4 |
| IHL (header length) | 4 | header length in **4-byte words**: 5 (20 bytes) to 15 (60 bytes) |
| Type of service | 8 | priority and congestion marks (DSCP, ECN) |
| Total length | 16 | header **plus** data, in bytes; at most 65,535 |
| Identification | 16 | same value in every fragment of one datagram |
| Flags | 3 | reserved, **DF** (don't fragment), **MF** (more fragments) |
| Fragment offset | 13 | where this fragment's data starts, in **8-byte units** |
| TTL | 8 | decremented by every router; at 0 the packet is dropped |
| Protocol | 8 | what is inside: 1 = ICMP, 6 = TCP, 17 = UDP |
| Header checksum | 16 | covers the header only |
| Source, destination | 32 each | IP addresses |

Three units hide in this table and exams love to mix them: IHL counts 4-byte words, total length counts bytes, and the offset counts 8-byte blocks.

**Worked example.** A header has IHL = 7 and total length = 1000. How much data does it carry?

Header $= 7 \times 4 = 28$ bytes (8 bytes of options). Data $= 1000 - 28 = $ **972 bytes**.

**What changes at every router?** The TTL goes down by one, so the checksum must be **recomputed at every hop**. If the router fragments the packet, total length, flags and offset change too. Source and destination stay fixed (unless NAT rewrites them, see below).

## Fragmentation, and how to never get it wrong

Each link has a **maximum transmission unit (MTU)**: the largest IP datagram its frames can carry (1500 bytes on Ethernet). A router that must send a bigger datagram onto a smaller-MTU link cuts it into fragments. Each fragment is a full IP datagram with its own header, and only the **destination** puts them back together. Routers on the way never reassemble.

The rules:

1. Each fragment carries a copy of the header (20 bytes unless there are options).
2. The data in every fragment **except the last** must be a multiple of 8 bytes, because the offset is counted in 8-byte units. So the data per fragment is $\left\lfloor \dfrac{\text{MTU} - \text{header}}{8} \right\rfloor \times 8$.
3. Offset $=$ (position of the fragment's first data byte in the original payload) $/ 8$.
4. MF $= 1$ on every fragment except the very last piece of the original datagram.
5. All fragments keep the original Identification.

**Worked example 1.** A 5000-byte datagram (20-byte header, so 4980 bytes of data) must cross a link with MTU 1500.

- Data per fragment: $1500 - 20 = 1480$, already a multiple of 8.
- Fragments: 1480, 1480, 1480, and $4980 - 3 \times 1480 = 540$.
- Offsets: $0$, $1480/8 = 185$, $2960/8 = 370$, $4440/8 = 555$.
- Total lengths: 1500, 1500, 1500, 560. MF: 1, 1, 1, 0.

So **4 fragments**, with offsets **0, 185, 370, 555**. The network now carries $4 \times 20 = 80$ header bytes instead of 20: fragmentation costs extra headers.

**Worked example 2 (the trap).** The first fragment above (1480 data bytes, offset 0, MF = 1) meets a second link with MTU 620.

- Data per piece: $\lfloor (620-20)/8 \rfloor \times 8 = 600$.
- Pieces: 600, 600, 280, with offsets $0$, $75$, $150$.
- MF is **1 on all three**, even the last one, because more of the original datagram follows (fragments 2 to 4 from the first cut).

```figure Fragmentation at two links. Offsets are always measured from the start of the original payload, and MF is 0 only on the piece that ends the original datagram.
<svg viewBox="0 0 560 250" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="A 4980-byte payload cut into four fragments with offsets 0, 185, 370 and 555, and the first fragment cut again into three with offsets 0, 75 and 150">
<rect width="560" height="250" fill="#f7f8fe"/>
<g font-family="sans-serif" font-size="13" fill="#1b2160" text-anchor="middle">
<text x="30" y="28" text-anchor="start">MTU 1500 link: a 4980-byte payload becomes four fragments</text>
<rect x="30.0" y="40" width="148.6" height="44" fill="#dfe5ff" stroke="#2a3bd1" stroke-width="2"/>
<text x="104.3" y="58">1480 B</text><text x="104.3" y="76" font-size="13">off 0, MF 1</text>
<rect x="178.6" y="40" width="148.6" height="44" fill="#dcfce7" stroke="#15803d" stroke-width="2"/>
<text x="252.9" y="58">1480 B</text><text x="252.9" y="76" font-size="13">off 185, MF 1</text>
<rect x="327.2" y="40" width="148.6" height="44" fill="#fde68a" stroke="#b7791f" stroke-width="2"/>
<text x="401.5" y="58">1480 B</text><text x="401.5" y="76" font-size="13">off 370, MF 1</text>
<rect x="475.8" y="40" width="54.2" height="44" fill="#ffd7cc" stroke="#e8553a" stroke-width="2"/>
<text x="502.9" y="66">540</text><text x="530" y="102" text-anchor="end" fill="#e8553a">last: 540 B, off 555, MF 0</text>
<text x="42" y="112" text-anchor="start" fill="#64748b">offsets in units of 8 bytes</text>
<line x1="30.0" y1="86" x2="30.0" y2="150" stroke="#2a3bd1" stroke-dasharray="4 4"/><line x1="178.6" y1="86" x2="530.0" y2="150" stroke="#2a3bd1" stroke-dasharray="4 4"/>
<rect x="30.0" y="150" width="202.7" height="44" fill="#dfe5ff" stroke="#2a3bd1" stroke-width="2"/>
<text x="131.4" y="168">600 B</text><text x="131.4" y="186">off 0, MF 1</text>
<rect x="232.7" y="150" width="202.7" height="44" fill="#dfe5ff" stroke="#2a3bd1" stroke-width="2"/>
<text x="334.1" y="168">600 B</text><text x="334.1" y="186">off 75, MF 1</text>
<rect x="435.4" y="150" width="94.6" height="44" fill="#dfe5ff" stroke="#2a3bd1" stroke-width="2"/>
<text x="482.7" y="168">280 B</text><text x="482.7" y="186">off 150, MF 1</text>
<text x="30" y="222" text-anchor="start">next link MTU 620: the first fragment is cut again; every piece keeps MF = 1</text>
<text x="30" y="240" text-anchor="start" fill="#64748b">offsets stay relative to the original payload, so the destination can put it all back</text>
</g></svg>
```

**Worked example 3 (reading a fragment).** A fragment arrives with offset 300, IHL 5, total length 1000 and MF = 1. Which bytes of the original payload does it hold?

First byte $= 300 \times 8 = 2400$. Data $= 1000 - 20 = 980$ bytes, so the last byte is $2400 + 980 - 1 = 3379$. It holds **bytes 2400 to 3379**, and because MF = 1 there is more after it. If MF were 0 and the offset 0, it would not be a fragment at all.

```python
def fragment(data, mtu, header=20, start=0, mf_at_end=0):
    per = (mtu - header) // 8 * 8
    out, pos = [], 0
    while pos < data:
        d = min(per, data - pos)
        last = pos + d >= data
        out.append({"data": d, "total": d + header,
                    "offset": (start + pos) // 8, "MF": mf_at_end if last else 1})
        pos += d
    return out

for f in fragment(4980, 1500):
    print(f)
print(fragment(1480, 620, mf_at_end=1))   # re-fragmenting the first piece
```

**DF and path MTU discovery.** If DF = 1 and the datagram is too big, the router drops it and sends back an ICMP "fragmentation needed" message giving the next link's MTU. Hosts use this on purpose to learn the smallest MTU on a path and send datagrams that never need cutting. IPv6 routers never fragment at all.

## ARP: from an IP address to a MAC address

Frames on a LAN are delivered by MAC address, but programs know only IP addresses. **ARP** (Address Resolution Protocol) bridges the gap:

1. Host A wants to send to IP address X on its own subnet and has no cache entry for it.
2. A broadcasts an **ARP request** (destination MAC `ff:ff:ff:ff:ff:ff`): "Who has X? Tell A", including A's own IP and MAC.
3. Every host receives it; only the owner of X replies, with a **unicast ARP reply** containing its MAC.
4. A caches the answer for a few minutes (and X usually caches A's mapping from the request).

The key question: **what if the destination is on another network?** A does not ARP for the far-away host; it compares the destination with its own subnet mask, sees it is off-link, and ARPs for its **default gateway** (the router). The frame goes to the router's MAC, carrying the far host's IP. At every hop the router strips the frame and builds a new one, so:

> Across a path, the IP addresses in a packet stay the same; the MAC addresses change at every hop.

ARP runs directly over Ethernet (EtherType `0x0806`), not inside IP. A **gratuitous ARP** is a host announcing its own mapping, used to detect duplicate addresses and to update caches after a change. The same openness is a weakness: anyone can send fake replies (**ARP spoofing**), since ARP has no authentication.

## DHCP: getting an address

A new machine has no IP address, so it cannot simply ask a server by unicast. DHCP runs over **UDP**, with the server on **port 67** and the client on **port 68**, and starts with broadcasts. The four messages spell **DORA**:

1. **Discover**: client broadcasts from `0.0.0.0` to `255.255.255.255`, "Any DHCP servers?"
2. **Offer**: a server offers an address (and mask, gateway, DNS server, lease time).
3. **Request**: the client broadcasts which offer it takes (broadcast, so other servers know they lost).
4. **Acknowledge**: the chosen server confirms.

The address is a **lease**: the client must renew it, normally at half the lease time. A router can act as a **DHCP relay** so that one server serves many subnets (broadcasts don't cross routers on their own).

## ICMP: the network's error reports

ICMP messages travel **inside IP datagrams** (protocol number 1), so ICMP sits at the network layer but is carried like a transport protocol. The ones to know:

| Type | Name | Who sends it, and why |
|---|---|---|
| 8 / 0 | Echo request / echo reply | `ping` |
| 3 | Destination unreachable | network, host, protocol or port unreachable; code 4 = fragmentation needed but DF set |
| 11 | Time exceeded | TTL reached 0 (code 0), or reassembly timed out (code 1) |
| 5 | Redirect | a router tells a host there is a better first hop |

**How traceroute works.** It sends probes with TTL = 1, 2, 3, and so on. The router where the TTL hits zero drops the probe and returns *time exceeded*, revealing its address. When a probe finally reaches the destination, the destination answers instead (with *port unreachable* for the UDP probes Unix traceroute uses, or an echo reply for Windows `tracert`, which sends pings). One hop is learnt per TTL value.

ICMP never reports errors about ICMP error messages (that could cascade), and only reports on the **first** fragment of a datagram.

## NAT: many machines behind one address

There are about 4.3 billion IPv4 addresses ($2^{32}$), far too few for every device. **Network address translation** lets a whole home or office use **private addresses** (10.0.0.0/8, 172.16.0.0/12, 192.168.0.0/16, which never appear on the public Internet) behind one public address.

The common form, **NAPT** (port translation), rewrites the source IP **and** port of each outgoing packet and records the pair in a table:

```figure NAT with port translation. Two laptops use the same private port; the router tells them apart by giving each a different public port, and uses the table to send replies back.
<svg viewBox="0 0 560 250" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Two private hosts connect through a NAT router that rewrites their addresses to one public address with different ports">
<rect width="560" height="250" fill="#f7f8fe"/>
<g font-family="sans-serif" font-size="13" fill="#1b2160" text-anchor="middle">
<rect x="12" y="30" width="138" height="44" rx="6" fill="#dfe5ff" stroke="#2a3bd1"/><text x="81" y="49">Laptop 1</text><text x="81" y="66">192.168.1.10</text>
<rect x="12" y="110" width="138" height="44" rx="6" fill="#dfe5ff" stroke="#2a3bd1"/><text x="81" y="129">Laptop 2</text><text x="81" y="146">192.168.1.11</text>
<rect x="200" y="62" width="120" height="60" rx="8" fill="#2a3bd1"/><text x="260" y="88" fill="#fff" font-weight="bold">NAT router</text><text x="260" y="106" fill="#fff">203.0.113.5</text>
<rect x="410" y="62" width="138" height="60" rx="8" fill="#dcfce7" stroke="#15803d"/><text x="479" y="88">Web server</text><text x="479" y="106">198.51.100.7:443</text>
<line x1="150" y1="52" x2="200" y2="80" stroke="#1b2160" stroke-width="2"/><line x1="150" y1="132" x2="200" y2="104" stroke="#1b2160" stroke-width="2"/>
<line x1="320" y1="92" x2="410" y2="92" stroke="#1b2160" stroke-width="2"/>
<text x="365" y="56" font-size="12">public side</text>
<rect x="200" y="166" width="348" height="74" fill="#fff" stroke="#64748b"/>
<text x="290" y="186" font-weight="bold">private side</text><text x="460" y="186" font-weight="bold">public side</text>
<text x="290" y="208">192.168.1.10 : 3345</text><text x="460" y="208">203.0.113.5 : 5001</text>
<text x="290" y="228">192.168.1.11 : 3345</text><text x="460" y="228">203.0.113.5 : 5002</text>
<line x1="375" y1="170" x2="375" y2="236" stroke="#64748b"/>
<text x="100" y="208" font-size="13">translation</text><text x="100" y="226" font-size="13">table</text>
</g></svg>
```

A reply arriving at 203.0.113.5:5002 is looked up, rewritten to 192.168.1.11:3345 and delivered. Since the port field is 16 bits, one public address can carry roughly 60,000 simultaneous connections per remote endpoint.

NAT changes the IP header, so the router must recompute the IP checksum, and the TCP/UDP checksum too (it covers the addresses through a pseudo-header). Its drawbacks: an outside machine cannot start a connection to an inside one unless the router is told to forward a port, and it breaks the end-to-end idea that an address names a machine. IPv6, with $2^{128}$ addresses, removes the need for it.

## Routing: distance vector and link state

A router forwards by looking up its table (longest prefix match, see [the subnetting lesson](/lessons/ip-subnetting)). **Routing** is how those tables get filled. The simplest method, **flooding** (send every packet out of every other link), needs no table but floods the network with copies; it is used only to spread routing information itself, with sequence numbers or hop counts to stop it.

### Distance vector (Bellman-Ford)

Each router knows only the cost to its neighbours. It keeps a **distance vector**: its best known cost to every destination. Periodically, and whenever its vector changes, it sends the vector to its neighbours. On receiving them it applies the Bellman-Ford equation:

$$D_x(y) = \min_{v \in \text{neighbours}(x)} \big( c(x,v) + D_v(y) \big).$$

**Worked example (GATE style).** Router A has links to B (cost 4) and C (cost 1). Their vectors arrive:

| to | A | B | C | D | E |
|---|---|---|---|---|---|
| B's vector | 3 | 0 | 2 | 2 | 5 |
| C's vector | 1 | 2 | 0 | 4 | 4 |

A computes each destination:

- to B: $\min(4 + 0,\ 1 + 2) = 3$ via C (going round through C beats the direct link);
- to C: $\min(4 + 2,\ 1 + 0) = 1$ via C;
- to D: $\min(4 + 2,\ 1 + 4) = 5$ via C;
- to E: $\min(4 + 5,\ 1 + 4) = 5$ via C.

A's new vector: **B 3, C 1, D 5, E 5, every next hop C**.

**Count to infinity.** Good news travels fast; bad news travels slowly. Take a chain A–B–C with cost 1 per link: A reaches C at cost 2 via B. Now the B–C link breaks. B looks for another route and sees A advertising "C at 2", not knowing that route goes through B itself. B sets C to 3 via A; A then updates to 4 via B; B to 5; and so on, one step per exchange, until the cost reaches whatever the protocol treats as infinity. **RIP** uses hop counts and sets infinity at 16, so the climb stops there, which also limits RIP networks to 15 hops.

Fixes: **split horizon** (don't advertise a route back to the neighbour you learnt it from) and **poisoned reverse** (advertise it back with cost infinity). Both cure loops between two routers, not loops through three or more.

### Link state (Dijkstra)

Each router floods a **link state advertisement** listing its neighbours and link costs to every router. Soon every router has the whole map, and each runs **Dijkstra's algorithm** on it to build its own shortest-path tree. **OSPF** works this way.

```figure Link state routing from A. Every router knows the whole map; A runs Dijkstra and keeps the green shortest-path tree, then reads off the first hop for each destination.
<svg viewBox="0 0 560 270" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Graph of five routers A to E with link costs; the shortest path tree from A uses links A-B, B-C, C-D and D-E">
<rect width="560" height="270" fill="#f7f8fe"/>
<g font-family="sans-serif" font-size="14" fill="#1b2160" text-anchor="middle">
<g stroke-width="2.5" stroke="#94a3b8"><line x1="70" y1="140" x2="220" y2="225"/><line x1="220" y1="55" x2="390" y2="140"/><line x1="220" y1="225" x2="500" y2="225"/></g>
<g stroke-width="5" stroke="#15803d"><line x1="70" y1="140" x2="220" y2="55"/><line x1="220" y1="55" x2="220" y2="225"/><line x1="220" y1="225" x2="390" y2="140"/><line x1="390" y1="140" x2="500" y2="225"/></g>
<g font-weight="bold"><text x="132" y="86">2</text><text x="132" y="208">5</text><text x="207" y="145">1</text><text x="316" y="88">4</text><text x="296" y="172">1</text><text x="458" y="174">2</text><text x="360" y="245">6</text></g>
<g fill="#fff" stroke="#2a3bd1" stroke-width="2.5"><circle cx="70" cy="140" r="22"/><circle cx="220" cy="55" r="22"/><circle cx="220" cy="225" r="22"/><circle cx="390" cy="140" r="22"/><circle cx="500" cy="225" r="22"/></g>
<g font-weight="bold"><text x="70" y="145">A</text><text x="220" y="60">B</text><text x="220" y="230">C</text><text x="390" y="145">D</text><text x="500" y="230">E</text></g>
<g font-size="13" fill="#15803d"><text x="70" y="180">0</text><text x="262" y="40">2</text><text x="258" y="256">3</text><text x="430" y="120">4</text><text x="536" y="200">6</text></g>
<text x="440" y="40" font-size="13" fill="#15803d">green number = distance from A</text>
</g></svg>
```

**Worked example.** Dijkstra from A on the figure. Start: A = 0, everything else $\infty$.

1. Fix A (0). Update B = 2, C = 5.
2. Fix B (2). Through B: C = $\min(5, 2+1) = 3$, D = $2+4 = 6$.
3. Fix C (3). Through C: D = $\min(6, 3+1) = 4$, E = $3 + 6 = 9$.
4. Fix D (4). Through D: E = $\min(9, 4+2) = 6$.
5. Fix E (6).

Distances **B 2, C 3, D 4, E 6**, and every route from A starts with the hop to B, so A's forwarding table sends everything to B.

| | Distance vector (RIP) | Link state (OSPF) |
|---|---|---|
| What a router knows | costs to neighbours, neighbours' vectors | the whole topology |
| What it sends | its vector, to neighbours only | its links, flooded to everyone |
| Algorithm | Bellman-Ford, distributed | Dijkstra, run locally |
| Convergence | slow; count to infinity possible | fast; no counting to infinity |
| Cost | little memory and CPU | more memory and CPU, more messages at start |

## Shortcuts and traps

- **Three units in one header.** IHL × 4 bytes, total length in bytes, offset × 8 bytes. Write the unit beside every number.
- **Fragment data must be a multiple of 8**, except the last. With MTU 1000 and a 20-byte header, data per fragment is 976, not 980.
- **Offset counts data, never headers.** Offset of fragment $k$ = (data bytes before it) / 8.
- **MF on a re-fragmented middle piece stays 1 on all its parts.**
- **Only the destination reassembles.** If one fragment is lost, the whole datagram is lost.
- **ARP for the gateway, not the remote host.** IP addresses stay; MACs change hop by hop.
- **DHCP uses UDP 67 (server) and 68 (client)**, starts with broadcasts from 0.0.0.0.
- **ICMP is inside IP** (protocol 1); ARP is not inside IP.
- **Distance vector update: add the link cost to each neighbour's entry, then take the minimum.** Never use a neighbour's distance to *you* when computing your route through it.
- **Split horizon does not cure loops of three routers or more.**

## Test yourself

<details><summary>1. A 2400-byte datagram with a 20-byte header crosses a link with MTU 820. How many fragments, and what are their offsets?</summary>

Data $= 2380$. Per fragment: $\lfloor 800/8 \rfloor \times 8 = 800$. Pieces 800, 800, 780. Offsets **0, 100, 200**, so **3 fragments**, with MF = 1, 1, 0.
</details>

<details><summary>2. An IP header has IHL 6. How many bytes of options does it carry?</summary>

$6 \times 4 = 24$ bytes of header, so **4 bytes** of options.
</details>

<details><summary>3. A fragment has offset 120, total length 500, IHL 5 and MF 0. How long was the original payload?</summary>

This is the last fragment. It starts at byte $120 \times 8 = 960$ and carries $500 - 20 = 480$ bytes, ending at byte 1439. The original payload was **1440 bytes** (a 1460-byte datagram with a 20-byte header).
</details>

<details><summary>4. Host 10.0.0.5/24 sends a packet to 10.0.1.9. Whose MAC address does it ask for with ARP?</summary>

10.0.1.9 is outside 10.0.0.0/24, so it ARPs for its **default gateway's** IP address and sends the frame to the router's MAC.
</details>

<details><summary>5. Traceroute shows 12 routers before the destination. How many TTL values did it need, at least?</summary>

TTL 1 to 12 reveal the 12 routers; TTL 13 reaches the destination. **13**.
</details>

<details><summary>6. Router X has neighbours Y (cost 2) and Z (cost 6). Y reports distance 7 to W; Z reports 2. What is X's distance to W and its next hop?</summary>

$\min(2 + 7, 6 + 2) = \min(9, 8) = $ **8, via Z**.
</details>

<details><summary>7. Why does a NAT router have to change the TCP checksum, even though it changes only IP header fields?</summary>

The TCP checksum covers a pseudo-header that includes the source and destination IP addresses, and NAPT also changes the source port, which is inside the TCP header. Both make the old checksum wrong.
</details>
