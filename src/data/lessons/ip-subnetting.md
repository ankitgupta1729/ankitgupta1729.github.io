---
slug: ip-subnetting
title: IP addressing and subnetting without fear
subject: Computer networks
unit: IP addressing
exams: gate, iiith
level: Exam level
summary: What the bits of an IPv4 address mean, how masks and CIDR prefixes split them into network and host parts, and a reliable method for every subnetting and routing-table question, with a calculator to check your work.
refs:
  - RFC 4632: Classless Inter-domain Routing (CIDR) | https://www.rfc-editor.org/rfc/rfc4632
  - RFC 1918: Address Allocation for Private Internets | https://www.rfc-editor.org/rfc/rfc1918
  - Cloudflare Learning Center: What is TCP/IP? | https://www.cloudflare.com/learning/ddos/glossary/tcp-ip/
  - Kurose and Ross, Computer Networking: A Top-Down Approach, chapter 4 | https://gaia.cs.umass.edu/kurose_ross/index.php
  - Wikipedia: Subnetwork | https://en.wikipedia.org/wiki/Subnetwork
---

## An address is a street and a house number

An IPv4 address like **192.168.10.77** is just a 32-bit number, written as four bytes in decimal so humans can read it. Like a postal address, it has two parts:

- a **network part** (the street), shared by every machine on the same local network;
- a **host part** (the house number), different for each machine on that network.

Routers on the internet only care about the street. They deliver the packet to the right network, and the last router hands it to the right house. All of subnetting is about one question: **where does the street end and the house number begin?**

## Masks and prefixes

The boundary is given by the **subnet mask**: 32 bits with 1s for the network part, then 0s for the host part. A mask with 26 ones is written **/26** (CIDR notation) or 255.255.255.192.

```figure 192.168.10.77/26: the first 26 bits are the network, the last 6 are the host. AND-ing the address with the mask keeps only the network part.
<svg viewBox="0 0 560 170" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Address bits split into a 26-bit network part and a 6-bit host part">
<g font-family="ui-monospace,monospace" font-size="15">
<text x="20" y="40" font-family="sans-serif" fill="#55608f">address</text><text x="110" y="40" fill="#1b2160">11000000.10101000.00001010.01<tspan fill="#e8553a">001101</tspan></text>
<text x="20" y="75" font-family="sans-serif" fill="#55608f">mask /26</text><text x="110" y="75" fill="#1b2160">11111111.11111111.11111111.11<tspan fill="#e8553a">000000</tspan></text>
<text x="20" y="110" font-family="sans-serif" fill="#55608f">network</text><text x="110" y="110" fill="#1b2160">11000000.10101000.00001010.01<tspan fill="#e8553a">000000</tspan></text>
<rect x="108" y="125" width="320" height="8" fill="#2a3bd1"/><rect x="428" y="125" width="70" height="8" fill="#e8553a"/>
<text x="268" y="155" font-family="sans-serif" font-size="13" text-anchor="middle" fill="#2a3bd1">26 network bits</text><text x="463" y="155" font-family="sans-serif" font-size="13" text-anchor="middle" fill="#e8553a">6 host bits</text>
</g></svg>
```

From the prefix length $n$ you get everything else:

- host bits $h = 32 - n$;
- addresses in the block $= 2^h$;
- **usable hosts** $= 2^h - 2$, because the all-0s host part is the **network address** and the all-1s host part is the **broadcast address**;
- the network address is the address AND the mask; the broadcast address is the network address with all host bits set to 1.

For /26: $h = 6$, so 64 addresses and 62 usable hosts. Try it, and move the slider to see how the split changes:

```widget subnet
{"ip":"192.168.10.77","prefix":26}
```

## The fast method: the "interesting octet"

You don't need to write 32 bits every time. Only one octet is ever "split" by the mask; call it the interesting octet.

1. Find the interesting octet: for /26, the 4th octet (bits 25 to 32).
2. The **block size** is $256 - (\text{mask value in that octet})$. The mask byte for /26 is 192, so block size $= 256 - 192 = 64$.
3. Networks start at multiples of the block size: .0, .64, .128, .192.
4. The address 77 falls in the block starting at **64**. So the network is 192.168.10.64, the broadcast is 192.168.10.127 (just before the next block), and the hosts are .65 to .126.

Mask bytes worth knowing by heart: /25 → 128, /26 → 192, /27 → 224, /28 → 240, /29 → 248, /30 → 252.

## Splitting a network into subnets

**Example.** You have 200.10.20.0/24 and need 6 subnets of equal size. How many hosts can each have?

1. Subnets need $\lceil \log_2 6 \rceil = 3$ extra bits (since $2^3 = 8 \ge 6$).
2. New prefix: /24 + 3 = **/27**. Host bits: $32 - 27 = 5$.
3. Hosts per subnet: $2^5 - 2 = $ **30**.
4. The subnets are .0, .32, .64, …, .224 (block size 32).

**Example, the other way.** Each subnet needs at least 50 hosts. You need $2^h - 2 \ge 50$, so $h = 6$ (62 hosts), prefix /26, and a /24 gives $2^{26-24} = 4$ such subnets.

### Variable-length subnet masks (VLSM)

Real networks rarely need equal-sized pieces. With VLSM you give each group the smallest block that fits, **largest first** so the blocks line up:

| Need | Block | Prefix | Range in 10.0.0.0/24 |
|---|---|---|---|
| 100 hosts | 128 | /25 | 10.0.0.0 – 10.0.0.127 |
| 50 hosts | 64 | /26 | 10.0.0.128 – 10.0.0.191 |
| 20 hosts | 32 | /27 | 10.0.0.192 – 10.0.0.223 |
| 2 hosts (a router link) | 4 | /30 | 10.0.0.224 – 10.0.0.227 |

## Supernetting and route aggregation

CIDR also works in the other direction. Four networks 192.168.0.0/24 to 192.168.3.0/24 share their first 22 bits, so a router can advertise them as one route: **192.168.0.0/22**. This keeps internet routing tables small.

To check whether a set of blocks can be combined: they must be contiguous, there must be a power of two of them, and the first one must start on a boundary of the combined size.

## Longest prefix match

A router's forwarding table may have several entries that match a destination. It always uses the **longest** (most specific) one.

| Prefix | Next hop |
|---|---|
| 10.0.0.0/8 | A |
| 10.1.0.0/16 | B |
| 10.1.2.0/24 | C |
| 0.0.0.0/0 (default) | D |

- 10.1.2.9 matches /8, /16, /24 and /0. Longest is /24, so it goes to **C**.
- 10.1.9.9 matches /8, /16 and /0, so **B**.
- 10.200.0.1 matches /8 and /0, so **A**.
- 11.0.0.1 matches only the default, so **D**.

In an exam, convert just the interesting octets to binary and compare the prefix bits.

## Classful addresses and special ranges

Before CIDR (1993), addresses came in fixed classes. GATE still asks about them:

| Class | First bits | First octet | Default mask |
|---|---|---|---|
| A | 0 | 1–126 | /8 |
| B | 10 | 128–191 | /16 |
| C | 110 | 192–223 | /24 |
| D (multicast) | 1110 | 224–239 | none |
| E (reserved) | 1111 | 240–255 | none |

127.x.x.x is the **loopback** range. The private ranges (RFC 1918), not routed on the public internet, are 10.0.0.0/8, 172.16.0.0/12 and 192.168.0.0/16. A /31 is a special case used for point-to-point links with no broadcast address (RFC 3021), and a /32 names a single host.

## Common mistakes

- **Forgetting the −2** for network and broadcast addresses when counting usable hosts.
- **Using $2^h$ for the number of subnets instead of the number of hosts**, or the other way round. Subnet bits make subnets; host bits make hosts.
- **Starting VLSM with the smallest subnet**, which leaves blocks misaligned.
- **Thinking longest prefix match means "largest network"**: it's the *most specific* match, the smallest network that contains the address.

## Test yourself

<details><summary>1. What are the network and broadcast addresses of 172.16.45.200/20?</summary>

/20 splits the **third** octet; the mask byte is 240, so the block size is 16. 45 lies in the block 32–47. Network **172.16.32.0**, broadcast **172.16.47.255**. Check it with the calculator.
</details>

<details><summary>2. How many usable hosts are there in a /29?</summary>

$2^{3} - 2 = $ **6**.
</details>

<details><summary>3. Can 10.0.4.0/24, 10.0.5.0/24, 10.0.6.0/24 and 10.0.7.0/24 be aggregated into one route?</summary>

**Yes: 10.0.4.0/22.** They are four contiguous /24s, and 4 is a multiple of 4, so 10.0.4.0 lies on a /22 boundary.
</details>

<details><summary>4. Are 200.1.1.65 and 200.1.1.130 on the same subnet with mask 255.255.255.192?</summary>

Block size 64: .65 is in .64–.127 and .130 is in .128–.191. **No**, they are on different subnets.
</details>
