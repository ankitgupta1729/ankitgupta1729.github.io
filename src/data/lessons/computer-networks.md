---
slug: computer-networks
title: How computer networks work, layer by layer
subject: Computer networks
unit: Layering, TCP and IP
exams: gate, iiith
level: Beginner to exam level
summary: What really happens when you open a web page, explained through the layers of the internet, with packets, addresses, TCP's handshake and sliding windows, and the delay and throughput formulas GATE asks about.
refs:
  - Kurose and Ross, Computer Networking: A Top-Down Approach (authors' site, free lectures and videos) | https://gaia.cs.umass.edu/kurose_ross/index.php
  - Cloudflare Learning Center: What is TCP/IP? | https://www.cloudflare.com/learning/ddos/glossary/tcp-ip/
  - RFC 9293: Transmission Control Protocol (the TCP standard) | https://www.rfc-editor.org/rfc/rfc9293
  - Cloudflare Learning Center: What is the OSI model? | https://www.cloudflare.com/learning/ddos/glossary/open-systems-interconnection-model-osi/
  - Wikipedia: Sliding window protocol | https://en.wikipedia.org/wiki/Sliding_window_protocol
sims:
  - computer | Inside a computer in 3D
---

## One click, many hands

You type a web address and press Enter. Within a fraction of a second a page arrives from a computer that may be on another continent. Along the way your request is chopped into pieces, wrapped in several envelopes, passed between dozens of machines that know nothing about web pages, and reassembled perfectly at the other end.

The reason this works is **layering**. Each layer solves one problem and trusts the layer below to solve the next one. This is the single idea to hold on to; everything else in networking hangs off it.

## The layers

The internet uses the **TCP/IP model**, five layers in most textbooks. The older **OSI model** has seven; GATE asks about both, so here they are side by side.

```figure The five-layer internet stack, with the OSI names. Each layer adds its own header ("envelope") on the way down and removes it on the way up.
<svg viewBox="0 0 560 330" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Stack of five layers: application, transport, network, link, physical, with the unit of data and an example protocol for each">
<g font-family="sans-serif" font-size="14">
<g text-anchor="middle" font-weight="bold" fill="#fff">
<rect x="20" y="20" width="170" height="52" rx="8" fill="#3b4fd8"/><text x="105" y="51">Application</text>
<rect x="20" y="82" width="170" height="52" rx="8" fill="#4c5fe0"/><text x="105" y="113">Transport</text>
<rect x="20" y="144" width="170" height="52" rx="8" fill="#6070e6"/><text x="105" y="175">Network</text>
<rect x="20" y="206" width="170" height="52" rx="8" fill="#e8553a"/><text x="105" y="237">Link</text>
<rect x="20" y="268" width="170" height="52" rx="8" fill="#c2410c"/><text x="105" y="299">Physical</text></g>
<g fill="#1b2160">
<text x="205" y="44">message · HTTP, DNS, SMTP</text><text x="205" y="62" font-size="12" fill="#55608f">OSI: application + presentation + session</text>
<text x="205" y="106">segment · TCP, UDP</text><text x="205" y="124" font-size="12" fill="#55608f">process to process, uses port numbers</text>
<text x="205" y="168">datagram (packet) · IP, ICMP</text><text x="205" y="186" font-size="12" fill="#55608f">host to host across networks, uses IP addresses</text>
<text x="205" y="230">frame · Ethernet, Wi-Fi, ARP</text><text x="205" y="248" font-size="12" fill="#55608f">one hop, uses MAC addresses</text>
<text x="205" y="292">bits · cables, radio, fibre</text><text x="205" y="310" font-size="12" fill="#55608f">signals on the wire</text></g>
</g></svg>
```

A good way to remember what each layer does is to ask **"who talks to whom?"**

- **Application:** your browser talks to the web server's software, in HTTP.
- **Transport:** one *process* talks to another process. Port numbers say which program: 443 for HTTPS, 53 for DNS.
- **Network:** one *host* talks to another host, anywhere on the internet, through routers. IP addresses name the hosts.
- **Link:** one machine talks to the *next* machine on the same wire or Wi-Fi network. MAC addresses name the network cards.
- **Physical:** bits become voltages, light or radio waves.

Routers work up to the network layer; switches work at the link layer; your laptop and the server use all five.

## Encapsulation: envelopes inside envelopes

On the way down, each layer puts the data from above into its own envelope, adding a **header** with the information it needs. On the way up, each layer opens its envelope and passes the contents up.

```figure Encapsulation: the HTTP message becomes the data of a TCP segment, which becomes the data of an IP datagram, which becomes the data of an Ethernet frame.
<svg viewBox="0 0 560 190" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Nested boxes: Ethernet header, IP header, TCP header, HTTP data, Ethernet trailer">
<g font-family="sans-serif" font-size="13" text-anchor="middle">
<rect x="300" y="20" width="230" height="34" fill="#dfe5ff" stroke="#2a3bd1"/><text x="415" y="42">HTTP: GET /index.html</text>
<rect x="220" y="64" width="80" height="34" fill="#c9d2ff" stroke="#2a3bd1"/><text x="260" y="86">TCP hdr</text><rect x="300" y="64" width="230" height="34" fill="#dfe5ff" stroke="#2a3bd1"/><text x="415" y="86">data</text>
<rect x="140" y="108" width="80" height="34" fill="#b0bcff" stroke="#2a3bd1"/><text x="180" y="130">IP hdr</text><rect x="220" y="108" width="310" height="34" fill="#dfe5ff" stroke="#2a3bd1"/><text x="375" y="130">data (the TCP segment)</text>
<rect x="30" y="152" width="110" height="34" fill="#ffd7cc" stroke="#e8553a"/><text x="85" y="174">Ethernet hdr</text><rect x="140" y="152" width="360" height="34" fill="#dfe5ff" stroke="#2a3bd1"/><text x="320" y="174">data (the IP datagram)</text><rect x="500" y="152" width="50" height="34" fill="#ffd7cc" stroke="#e8553a"/><text x="525" y="174">CRC</text>
</g></svg>
```

That is why a router can forward your packet without understanding the web: it opens only the link-layer envelope, reads the IP header, and puts the packet into a new link-layer envelope for the next hop. The TCP and HTTP parts are just "data" to it.

## IP: getting packets across the world

The network layer gives each host an **IP address** (IPv4 addresses are 32 bits, written like 142.250.183.14) and moves **datagrams** from host to host, one router at a time. Each router looks up the destination in its **forwarding table** using **longest prefix match**: of all the table entries that match the address, use the most specific one.

IP is a **best-effort** service: packets may be lost, duplicated, delayed or arrive out of order, and IP doesn't fix that. That job belongs to the transport layer.

Addresses, masks, subnets and CIDR are a big GATE topic on their own, with their own lesson: [IP addressing and subnetting](/lessons/ip-subnetting).

Other network-layer helpers to know:

- **ARP** finds the MAC address that goes with an IP address on the local network ("who has 192.168.1.1? tell me").
- **DHCP** gives a new device its IP address, mask, router and DNS server.
- **ICMP** carries error and diagnostic messages; `ping` and `traceroute` use it.
- **NAT** lets many devices at home share one public IP address by rewriting addresses and ports.
- **Fragmentation:** if a datagram is bigger than a link's MTU, IPv4 splits it. The fragment offset is counted in units of **8 bytes**, a favourite numerical question.

## TCP: a reliable conversation over an unreliable network

**UDP** is the simple option: it adds port numbers and a checksum and sends each message on its way, with no promises. DNS lookups and live video use it because they would rather be fast than perfect.

**TCP** builds a *reliable, ordered byte stream* on top of IP. It numbers every byte, waits for acknowledgements, resends what is lost, and slows down when the network is busy. First, though, the two sides must agree on their starting numbers: the **three-way handshake**. Step through a whole conversation:

```widget tcp
{}
```

Points that exams test:

- The handshake is **SYN → SYN-ACK → ACK**. A SYN and a FIN each use up one sequence number, even though they carry no data.
- The **acknowledgement number** is the *next byte expected*, not the last one received.
- Closing takes **four** messages (FIN, ACK, FIN, ACK), because each direction closes separately.

## Sliding windows: keeping the pipe full

If the sender waited for an acknowledgement after every packet (**stop-and-wait**), it would spend most of its time idle on a long link. Sliding window protocols let it have up to **W** packets "in flight" before it must wait.

The key quantities, for a link of bandwidth $B$, frame size $L$ and one-way propagation delay $T_p$:

- Transmission time $T_t = L / B$ (time to push the bits onto the wire).
- Round trip $= T_t + 2T_p$ (ignoring the acknowledgement's own transmission time).
- Efficiency of stop-and-wait: $\eta = \dfrac{T_t}{T_t + 2T_p} = \dfrac{1}{1 + 2a}$, where $a = T_p / T_t$.
- With window $W$: $\eta = \min\left(1, \dfrac{W}{1 + 2a}\right)$.
- Window needed for 100% efficiency: $W \ge 1 + 2a$.

### Worked example

A 1 Mbps link, 1000-byte frames, 10 ms one-way delay. Then $T_t = 8000 \text{ bits} / 10^6 \text{ bps} = 8$ ms, $a = 10/8 = 1.25$, so stop-and-wait efficiency is $1/(1 + 2.5) \approx 28.6\%$. To use the link fully we need $W \ge 1 + 2(1.25) = 3.5$, so **4 frames** in flight.

Two flavours of sliding window differ in how they recover from a loss:

| Feature | Go-Back-N | Selective Repeat |
|---|---|---|
| Receiver window | 1 | W |
| On a loss | resend that frame and **all** after it | resend **only** the lost frame |
| Sequence numbers needed (k bits) | $W \le 2^k - 1$ | $W \le 2^{k-1}$ |
| Acknowledgements | cumulative | individual |

## Congestion control in TCP

Flow control protects the *receiver* (its advertised window). **Congestion control** protects the *network*. TCP keeps a congestion window, cwnd:

1. **Slow start:** cwnd starts at 1 segment and **doubles** every round trip, until it reaches the threshold ssthresh.
2. **Congestion avoidance:** after that, cwnd grows by **1 segment** per round trip.
3. **On a timeout:** ssthresh becomes half the current cwnd, and cwnd drops back to 1 (TCP Tahoe). On three duplicate ACKs, TCP Reno halves cwnd instead ("fast recovery").

A typical GATE question: cwnd starts at 1, ssthresh is 16, timeout when cwnd reaches 32. Before the timeout cwnd goes 1, 2, 4, 8, 16, then 17, 18, … up to 32; after it, ssthresh = 16 and cwnd starts again at 1. Track it round trip by round trip, on paper, and you can't go wrong.

## The application layer in one paragraph

**DNS** turns names into IP addresses, using UDP port 53 and a hierarchy of servers (root, top-level domain, authoritative). **HTTP** fetches web pages over TCP (HTTP/1.1 keeps connections open for several requests; HTTPS adds TLS encryption on port 443). **SMTP** sends email between servers (port 25), and **IMAP** or **POP3** let you read it. **FTP** uses two connections: control on port 21 and data on port 20.

## Test yourself

<details><summary>1. Which device works at the network layer: a switch, a hub or a router?</summary>

A **router**. A switch works at the link layer (MAC addresses) and a hub at the physical layer (it just repeats bits).
</details>

<details><summary>2. A TCP segment carries bytes 501 to 1000. What acknowledgement number does the receiver send if it got everything?</summary>

**1001**, the next byte it expects.
</details>

<details><summary>3. With 3-bit sequence numbers, what is the largest window for Go-Back-N? For Selective Repeat?</summary>

Go-Back-N: $2^3 - 1 = 7$. Selective Repeat: $2^{3-1} = 4$.
</details>

<details><summary>4. A 4000-byte datagram (20-byte header) crosses a link with MTU 1500 bytes. How many fragments, and what are their offsets?</summary>

Each fragment can carry at most 1480 bytes of data (a multiple of 8). The 3980 data bytes split as 1480 + 1480 + 1020, so **3 fragments**, with offsets 0, 185 and 370 (in units of 8 bytes: 1480 / 8 = 185).
</details>
