---
slug: application-layer
title: The application layer: DNS, HTTP, email and FTP
subject: Computer networks
unit: Application layer
exams: gate, iiith
level: Beginner to exam level
summary: Follow a web address from name to page: how DNS finds the server, how HTTP fetches a page and its objects (with the persistent and non-persistent timing numericals GATE asks), how email moves with SMTP, POP3 and IMAP, how FTP uses two connections, and which port and transport each protocol uses.
refs:
  - Kurose and Ross, Computer Networking: A Top-Down Approach (authors' site, free lectures) | https://gaia.cs.umass.edu/kurose_ross/index.php
  - RFC 1034: Domain Names, Concepts and Facilities | https://www.rfc-editor.org/rfc/rfc1034
  - RFC 9110: HTTP Semantics | https://www.rfc-editor.org/rfc/rfc9110
  - RFC 5321: Simple Mail Transfer Protocol | https://www.rfc-editor.org/rfc/rfc5321
  - Cloudflare Learning Center: What is DNS? | https://www.cloudflare.com/learning/dns/what-is-dns/
---

## What happens when you type a web address

Type `www.example.com/news` and press Enter. In the half second before the page appears, three conversations take place:

1. **A name becomes a number.** Your computer cannot connect to a name, only to an IP address. It asks the **Domain Name System** for the address of `www.example.com`.
2. **A connection opens.** It sets up a TCP connection to that address on port 443 (or 80 for plain HTTP).
3. **Pages are requested.** It sends an **HTTP** request for `/news`, gets back an HTML file, discovers that the file needs 30 more pictures, scripts and style sheets, and fetches those too.

These are **application-layer** protocols: they are what programs (browsers, mail clients, file transfer tools) speak to each other, and they ride on the transport layer below. They do not care how packets are routed; they care about message formats and who says what, in what order. The layers underneath are explained in [How computer networks work](/lessons/computer-networks).

Most of these protocols are **client-server**: a server with a fixed address waits on a **well-known port**, and clients connect to it. (Peer-to-peer systems such as BitTorrent let every machine act as both.) A program talks to the network through a **socket**, identified by an IP address and a port; a TCP connection is identified by the four numbers (source IP, source port, destination IP, destination port).

## Ports and transports at a glance

| Protocol | Port | Transport | Purpose |
|---|---|---|---|
| FTP | 21 (control), 20 (data, active mode) | TCP | file transfer |
| SSH | 22 | TCP | secure remote login |
| Telnet | 23 | TCP | remote login, unencrypted |
| SMTP | 25 (server to server), 587 (submission) | TCP | sending mail |
| DNS | 53 | UDP (TCP for large replies and zone transfers) | names to addresses |
| DHCP | 67 server, 68 client | UDP | getting an IP address |
| HTTP | 80 | TCP (HTTP/3 uses QUIC over UDP) | the web |
| POP3 | 110 | TCP | downloading mail |
| IMAP | 143 | TCP | reading mail kept on the server |
| SNMP | 161 | UDP | network management |
| HTTPS | 443 | TCP or QUIC | the web, encrypted |

Why UDP for DNS? A lookup is one small question and one small answer. A TCP handshake would triple the time for no gain, and if the answer is lost the client just asks again.

## DNS: the Internet's phone book

### A distributed hierarchy

No single computer could answer every name lookup in the world, so DNS is a tree of servers, each responsible for part of the namespace:

- **Root servers** know where the top-level domains live. There are 13 root server identities (named a to m), each run as many copies around the world.
- **Top-level domain (TLD) servers** know the servers for each domain under `.com`, `.org`, `.in`, and so on.
- **Authoritative servers** hold the actual records for a domain such as `example.com`.
- A **local DNS server** (run by your ISP, your college or a public provider) is not part of the tree; it does the lookups for its clients and caches the answers.

### Iterative and recursive queries

```figure Resolving www.example.com with no cached answers. The host asks its local server recursively (step 1); the local server then asks root, TLD and authoritative servers iteratively, each pointing it to the next. Eight messages in all.
<svg viewBox="0 0 560 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="DNS resolution: host to local DNS server, local server to root, TLD and authoritative servers in turn, answer back to host">
<rect width="560" height="280" fill="#f7f8fe"/>
<defs><marker id="ar" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 z" fill="#1b2160"/></marker></defs>
<g font-family="sans-serif" font-size="13" fill="#1b2160" text-anchor="middle">
<rect x="20" y="200" width="110" height="50" rx="8" fill="#dfe5ff" stroke="#2a3bd1" stroke-width="2"/><text x="75" y="222">your laptop</text><text x="75" y="240">(resolver)</text>
<rect x="200" y="200" width="130" height="50" rx="8" fill="#2a3bd1"/><text x="265" y="222" fill="#fff">local DNS</text><text x="265" y="240" fill="#fff">server (caches)</text>
<rect x="410" y="20" width="130" height="44" rx="8" fill="#fde68a" stroke="#b7791f" stroke-width="2"/><text x="475" y="47">root server</text>
<rect x="410" y="110" width="130" height="44" rx="8" fill="#dcfce7" stroke="#15803d" stroke-width="2"/><text x="475" y="137">.com TLD server</text>
<rect x="410" y="200" width="130" height="50" rx="8" fill="#ffd7cc" stroke="#e8553a" stroke-width="2"/><text x="475" y="222">example.com</text><text x="475" y="240">authoritative</text>
<g stroke="#1b2160" stroke-width="1.6" marker-end="url(#ar)">
<line x1="130" y1="212" x2="196" y2="212"/><line x1="200" y1="238" x2="134" y2="238"/>
<line x1="300" y1="198" x2="406" y2="44"/><line x1="410" y1="58" x2="318" y2="196"/>
<line x1="330" y1="205" x2="406" y2="130"/><line x1="410" y1="148" x2="336" y2="214"/>
<line x1="330" y1="222" x2="406" y2="222"/><line x1="410" y1="238" x2="334" y2="238"/>
</g>
<g font-size="13" font-weight="bold" fill="#e8553a"><text x="163" y="205">1</text><text x="163" y="256">8</text><text x="338" y="110">2</text><text x="378" y="100">3</text><text x="355" y="160">4</text><text x="390" y="182">5</text><text x="370" y="216">6</text><text x="370" y="256">7</text></g>
<text x="190" y="40" font-size="13">2, 3: "ask the .com servers"</text>
<text x="190" y="60" font-size="13">4, 5: "ask example.com's server"</text>
<text x="190" y="80" font-size="13">6, 7: "it is 192.0.2.10"</text>
<text x="190" y="100" font-size="13">8: the answer, now cached</text>
</g></svg>
```

In an **iterative** query, a server replies "I don't know, but ask this server". In a **recursive** query, the server takes on the job and returns the final answer. Normally the host-to-local step is recursive and the rest are iterative, which keeps the busy root and TLD servers from holding state for millions of half-finished lookups.

**Caching** makes all this fast. Every record comes with a **TTL** (time to live) saying how long it may be cached. Once the local server has learnt the `.com` TLD servers, it skips the root for every `.com` name until that entry expires.

**Worked example.** Your laptop is 1 ms (round trip) from its local DNS server, and the local server is 30 ms round trip from each of the root, TLD and authoritative servers.

- Nothing cached: $1 + 30 + 30 + 30 = $ **91 ms**.
- TLD servers cached (the usual case): $1 + 30 = $ **31 ms**, only the authoritative server is asked.
- Answer itself cached at the local server: **1 ms**.

### Resource records

DNS stores **resource records** of the form (name, value, type, TTL):

| Type | Name | Value |
|---|---|---|
| A | a host name | its IPv4 address |
| AAAA | a host name | its IPv6 address |
| NS | a domain | the host name of its authoritative server |
| CNAME | an alias | the canonical (real) name |
| MX | a domain | its mail server, with a preference number |
| PTR | an address (in `in-addr.arpa`) | the host name, for reverse lookup |
| SOA | a zone | administrative data about the zone |

A mail server delivering to `someone@example.com` looks up the **MX** record of `example.com`, then the **A** record of the host it names.

## HTTP: fetching the page

HTTP is a request-response protocol over TCP. A request names a **method** and a resource:

```text
GET /news HTTP/1.1
Host: www.example.com
User-Agent: Mozilla/5.0
Accept-Language: en-IN
```

and the reply starts with a **status code**:

```text
HTTP/1.1 200 OK
Content-Type: text/html
Content-Length: 18342

<html>...
```

Methods: **GET** (fetch), **POST** (send data, such as a form), **HEAD** (headers only), **PUT** (store at a URL), **DELETE**. Status codes come in classes: 1xx information, **2xx success** (200 OK), **3xx redirection** (301 moved permanently, 304 not modified), **4xx client error** (400 bad request, 403 forbidden, 404 not found), **5xx server error** (500, 503).

HTTP is **stateless**: the server keeps no memory of earlier requests. Sites that need memory (logins, shopping carts) use **cookies**: the server sends a `Set-Cookie` header, and the browser returns the value with every later request. **Caching** cuts traffic: a browser or proxy cache sends a **conditional GET** with `If-Modified-Since`, and the server answers **304 Not Modified** with no body if the copy is still fresh.

### Persistent and non-persistent connections

A page is one base HTML file plus many referenced objects. The question is how many TCP connections we open.

- **Non-persistent** (HTTP/1.0 default): one TCP connection per object, closed after the response. Each object costs **2 RTT**: one for the TCP handshake, one for request and response.
- **Persistent** (HTTP/1.1 default): one connection, kept open, carries many requests.
  - *Without pipelining*: send a request, wait for the response, send the next: **1 RTT per object** after the first handshake.
  - *With pipelining*: send all requests back to back; all objects arrive in about **1 RTT**.

Ignoring transmission times, for a base file plus $N$ objects:

| Scheme | Time |
|---|---|
| Non-persistent, serial | $2(N+1)\,\text{RTT}$ |
| Non-persistent, $k$ parallel connections | $2\,\text{RTT} + \lceil N/k \rceil \cdot 2\,\text{RTT}$ |
| Persistent, no pipelining | $2\,\text{RTT} + N\,\text{RTT}$ |
| Persistent, pipelining | $2\,\text{RTT} + 1\,\text{RTT} = 3\,\text{RTT}$ |

The first $2\,\text{RTT}$ is always the same: a handshake and the request for the base file. You cannot ask for the pictures until you have read the HTML that names them.

```figure A base page plus 10 objects at RTT = 20 ms, computed from the table. Grey is a TCP handshake, blue a request and its response. Reusing one connection, and not waiting between requests, is what saves the time.
<svg viewBox="0 0 560 250" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Timelines for fetching a page with 10 objects at RTT 20 ms: 440 ms non-persistent serial, 120 ms with 5 parallel connections, 240 ms persistent without pipelining, 60 ms with pipelining">
<rect width="560" height="250" fill="#f7f8fe"/>
<g font-family="sans-serif" font-size="13" fill="#1b2160">
<text x="192" y="47" text-anchor="end">Non-persistent, serial</text>
<rect x="200.0" y="30" width="13.6" height="24" fill="#94a3b8" stroke="#f7f8fe" stroke-width="1"/>
<rect x="213.6" y="30" width="13.6" height="24" fill="#2a3bd1" stroke="#f7f8fe" stroke-width="1"/>
<rect x="227.3" y="30" width="13.6" height="24" fill="#94a3b8" stroke="#f7f8fe" stroke-width="1"/>
<rect x="240.9" y="30" width="13.6" height="24" fill="#2a3bd1" stroke="#f7f8fe" stroke-width="1"/>
<rect x="254.5" y="30" width="13.6" height="24" fill="#94a3b8" stroke="#f7f8fe" stroke-width="1"/>
<rect x="268.2" y="30" width="13.6" height="24" fill="#2a3bd1" stroke="#f7f8fe" stroke-width="1"/>
<rect x="281.8" y="30" width="13.6" height="24" fill="#94a3b8" stroke="#f7f8fe" stroke-width="1"/>
<rect x="295.5" y="30" width="13.6" height="24" fill="#2a3bd1" stroke="#f7f8fe" stroke-width="1"/>
<rect x="309.1" y="30" width="13.6" height="24" fill="#94a3b8" stroke="#f7f8fe" stroke-width="1"/>
<rect x="322.7" y="30" width="13.6" height="24" fill="#2a3bd1" stroke="#f7f8fe" stroke-width="1"/>
<rect x="336.4" y="30" width="13.6" height="24" fill="#94a3b8" stroke="#f7f8fe" stroke-width="1"/>
<rect x="350.0" y="30" width="13.6" height="24" fill="#2a3bd1" stroke="#f7f8fe" stroke-width="1"/>
<rect x="363.6" y="30" width="13.6" height="24" fill="#94a3b8" stroke="#f7f8fe" stroke-width="1"/>
<rect x="377.3" y="30" width="13.6" height="24" fill="#2a3bd1" stroke="#f7f8fe" stroke-width="1"/>
<rect x="390.9" y="30" width="13.6" height="24" fill="#94a3b8" stroke="#f7f8fe" stroke-width="1"/>
<rect x="404.5" y="30" width="13.6" height="24" fill="#2a3bd1" stroke="#f7f8fe" stroke-width="1"/>
<rect x="418.2" y="30" width="13.6" height="24" fill="#94a3b8" stroke="#f7f8fe" stroke-width="1"/>
<rect x="431.8" y="30" width="13.6" height="24" fill="#2a3bd1" stroke="#f7f8fe" stroke-width="1"/>
<rect x="445.5" y="30" width="13.6" height="24" fill="#94a3b8" stroke="#f7f8fe" stroke-width="1"/>
<rect x="459.1" y="30" width="13.6" height="24" fill="#2a3bd1" stroke="#f7f8fe" stroke-width="1"/>
<rect x="472.7" y="30" width="13.6" height="24" fill="#94a3b8" stroke="#f7f8fe" stroke-width="1"/>
<rect x="486.4" y="30" width="13.6" height="24" fill="#2a3bd1" stroke="#f7f8fe" stroke-width="1"/>
<text x="506.0" y="47" font-weight="bold">440 ms</text>
<text x="192" y="91" text-anchor="end">Non-persistent, 5 parallel</text>
<rect x="200.0" y="74" width="13.6" height="24" fill="#94a3b8" stroke="#f7f8fe" stroke-width="1"/>
<rect x="213.6" y="74" width="13.6" height="24" fill="#2a3bd1" stroke="#f7f8fe" stroke-width="1"/>
<rect x="227.3" y="74" width="13.6" height="24" fill="#94a3b8" stroke="#f7f8fe" stroke-width="1"/>
<rect x="240.9" y="74" width="13.6" height="24" fill="#2a3bd1" stroke="#f7f8fe" stroke-width="1"/>
<rect x="254.5" y="74" width="13.6" height="24" fill="#94a3b8" stroke="#f7f8fe" stroke-width="1"/>
<rect x="268.2" y="74" width="13.6" height="24" fill="#2a3bd1" stroke="#f7f8fe" stroke-width="1"/>
<text x="287.8" y="91" font-weight="bold">120 ms</text>
<text x="192" y="135" text-anchor="end">Persistent, no pipelining</text>
<rect x="200.0" y="118" width="13.6" height="24" fill="#94a3b8" stroke="#f7f8fe" stroke-width="1"/>
<rect x="213.6" y="118" width="13.6" height="24" fill="#2a3bd1" stroke="#f7f8fe" stroke-width="1"/>
<rect x="227.3" y="118" width="13.6" height="24" fill="#2a3bd1" stroke="#f7f8fe" stroke-width="1"/>
<rect x="240.9" y="118" width="13.6" height="24" fill="#2a3bd1" stroke="#f7f8fe" stroke-width="1"/>
<rect x="254.5" y="118" width="13.6" height="24" fill="#2a3bd1" stroke="#f7f8fe" stroke-width="1"/>
<rect x="268.2" y="118" width="13.6" height="24" fill="#2a3bd1" stroke="#f7f8fe" stroke-width="1"/>
<rect x="281.8" y="118" width="13.6" height="24" fill="#2a3bd1" stroke="#f7f8fe" stroke-width="1"/>
<rect x="295.5" y="118" width="13.6" height="24" fill="#2a3bd1" stroke="#f7f8fe" stroke-width="1"/>
<rect x="309.1" y="118" width="13.6" height="24" fill="#2a3bd1" stroke="#f7f8fe" stroke-width="1"/>
<rect x="322.7" y="118" width="13.6" height="24" fill="#2a3bd1" stroke="#f7f8fe" stroke-width="1"/>
<rect x="336.4" y="118" width="13.6" height="24" fill="#2a3bd1" stroke="#f7f8fe" stroke-width="1"/>
<rect x="350.0" y="118" width="13.6" height="24" fill="#2a3bd1" stroke="#f7f8fe" stroke-width="1"/>
<text x="369.6" y="135" font-weight="bold">240 ms</text>
<text x="192" y="179" text-anchor="end">Persistent, pipelining</text>
<rect x="200.0" y="162" width="13.6" height="24" fill="#94a3b8" stroke="#f7f8fe" stroke-width="1"/>
<rect x="213.6" y="162" width="13.6" height="24" fill="#2a3bd1" stroke="#f7f8fe" stroke-width="1"/>
<rect x="227.3" y="162" width="13.6" height="24" fill="#2a3bd1" stroke="#f7f8fe" stroke-width="1"/>
<text x="246.9" y="179" font-weight="bold">60 ms</text>
<line x1="200.0" y1="204" x2="200.0" y2="210" stroke="#1b2160"/><text x="200.0" y="224" text-anchor="middle" font-size="12">0</text>
<line x1="268.2" y1="204" x2="268.2" y2="210" stroke="#1b2160"/><text x="268.2" y="224" text-anchor="middle" font-size="12">100</text>
<line x1="336.4" y1="204" x2="336.4" y2="210" stroke="#1b2160"/><text x="336.4" y="224" text-anchor="middle" font-size="12">200</text>
<line x1="404.5" y1="204" x2="404.5" y2="210" stroke="#1b2160"/><text x="404.5" y="224" text-anchor="middle" font-size="12">300</text>
<line x1="472.7" y1="204" x2="472.7" y2="210" stroke="#1b2160"/><text x="472.7" y="224" text-anchor="middle" font-size="12">400</text>
<line x1="200" y1="207" x2="500.0" y2="207" stroke="#1b2160"/>
<rect x="20" y="234" width="16" height="12" fill="#94a3b8"/><text x="42" y="245">TCP handshake (1 RTT)</text><rect x="220" y="234" width="16" height="12" fill="#2a3bd1"/><text x="242" y="245">request and response (1 RTT)</text><text x="540" y="245" text-anchor="end" font-size="12">time (ms)</text>
</g></svg>
```

**Worked example 1.** Base page plus 10 small objects, RTT 20 ms, transmission times negligible.

- Non-persistent serial: $2 \times 11 \times 20 = $ **440 ms**.
- Non-persistent, 5 parallel: $40 + 2 \times 40 = $ **120 ms**.
- Persistent without pipelining: $40 + 10 \times 20 = $ **240 ms**.
- Persistent with pipelining: $3 \times 20 = $ **60 ms**.

**Worked example 2 (with transmission time).** A 10 kB HTML file references 4 images of 100 kB each (1 kB = 1000 bytes). The link is 10 Mbps and the RTT is 50 ms. Ignore DNS and header sizes.

Transmission times: HTML $= 80{,}000 / 10^7 = 8$ ms; each image $= 800{,}000 / 10^7 = 80$ ms.

- Persistent without pipelining: handshake 50, HTML $50 + 8$, then each image $50 + 80$:
  $50 + 58 + 4 \times 130 = $ **628 ms**.
- Non-persistent serial: five objects, each $2 \times 50$ plus its transmission:
  $5 \times 100 + 8 + 4 \times 80 = $ **828 ms**.

```python
rtt, rate = 0.050, 10e6
html, img, n = 10_000 * 8, 100_000 * 8, 4
persistent = rtt + (rtt + html / rate) + n * (rtt + img / rate)
nonpersistent = (n + 1) * 2 * rtt + html / rate + n * img / rate
print(round(persistent * 1000), round(nonpersistent * 1000))   # 628 828
```

Later versions changed the picture again. **HTTP/2** sends many requests and responses as interleaved streams over one TCP connection, so a large object no longer blocks small ones behind it. **HTTP/3** runs over **QUIC**, a transport built on UDP that combines the connection and encryption handshakes and avoids one lost packet stalling every stream. Exams still ask mostly about HTTP/1.0 and 1.1 timing.

## Email: SMTP, POP3 and IMAP

```figure The path of an email. SMTP pushes the mail from the sender's client to the sender's server and from server to server; the receiver pulls it with POP3, IMAP or a web page over HTTP.
<svg viewBox="0 0 560 200" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Sender's mail client to sender's mail server to receiver's mail server by SMTP, then receiver's client fetches by POP3 or IMAP">
<rect width="560" height="200" fill="#f7f8fe"/>
<defs><marker id="am" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 z" fill="#1b2160"/></marker></defs>
<g font-family="sans-serif" font-size="13" fill="#1b2160" text-anchor="middle">
<rect x="10" y="70" width="100" height="56" rx="8" fill="#dfe5ff" stroke="#2a3bd1" stroke-width="2"/><text x="60" y="94">Asha's</text><text x="60" y="112">mail client</text>
<rect x="155" y="70" width="110" height="56" rx="8" fill="#2a3bd1"/><text x="210" y="94" fill="#fff">Asha's</text><text x="210" y="112" fill="#fff">mail server</text>
<rect x="305" y="70" width="110" height="56" rx="8" fill="#2a3bd1"/><text x="360" y="94" fill="#fff">Ravi's</text><text x="360" y="112" fill="#fff">mail server</text>
<rect x="450" y="70" width="100" height="56" rx="8" fill="#dfe5ff" stroke="#2a3bd1" stroke-width="2"/><text x="500" y="94">Ravi's</text><text x="500" y="112">mail client</text>
<g stroke="#1b2160" stroke-width="2" marker-end="url(#am)"><line x1="110" y1="98" x2="151" y2="98"/><line x1="265" y1="98" x2="301" y2="98"/><line x1="446" y1="98" x2="419" y2="98"/></g>
<text x="132" y="60" font-weight="bold" fill="#15803d">SMTP</text><text x="283" y="60" font-weight="bold" fill="#15803d">SMTP</text><text x="432" y="60" font-weight="bold" fill="#e8553a">POP3 / IMAP</text>
<text x="132" y="150" font-size="12">push</text><text x="283" y="150" font-size="12">push, port 25</text><text x="432" y="150" font-size="12">pull</text>
<text x="360" y="176" font-size="12" fill="#64748b">mail waits in Ravi's mailbox on the server until Ravi fetches it</text>
</g></svg>
```

**SMTP** (Simple Mail Transfer Protocol) moves mail from a sender's server to the receiver's server over a TCP connection, directly, with no intermediate mail servers in the usual case. It is a **push** protocol: the sending side opens the connection. A session is plain text commands and three-digit replies:

```text
S: 220 mail.example.org ready
C: HELO mail.example.com
S: 250 Hello
C: MAIL FROM:<asha@example.com>
S: 250 OK
C: RCPT TO:<ravi@example.org>
S: 250 OK
C: DATA
S: 354 End data with a line containing only a dot
C: (headers, blank line, message body)
C: .
S: 250 Queued
C: QUIT
S: 221 Bye
```

SMTP was designed for 7-bit ASCII text. Attachments and non-English text are encoded by **MIME** (for example base64), with headers such as `Content-Type: image/jpeg`. If the receiving server is down, the sending server queues the message and retries later.

The receiver's client cannot use SMTP to fetch mail, because SMTP only pushes. It uses a **mail access protocol**:

| | POP3 | IMAP |
|---|---|---|
| Port | 110 (995 with TLS) | 143 (993 with TLS) |
| Model | download, often then delete from the server | mail stays on the server |
| Folders | on your device only | on the server, same on every device |
| State across sessions | none | keeps folders, read flags |

Webmail (opening mail in a browser) uses **HTTP** between you and your server, and SMTP still carries the mail between servers.

**HTTP versus SMTP.** HTTP is a pull protocol (the client asks for what it wants); SMTP is push. HTTP puts each object in its own response message; SMTP puts all of a message's parts into one message. SMTP requires 7-bit ASCII; HTTP does not.

## FTP: two connections

**FTP** (File Transfer Protocol) is unusual: it opens **two** TCP connections.

- The **control connection** (server port **21**) carries commands such as `USER`, `PASS`, `LIST`, `RETR file`, `STOR file`. It stays open for the whole session, so FTP is **stateful**: the server remembers who you are and your current directory.
- A **data connection** is opened for **each** file transfer (or directory listing) and closed when it ends. In **active mode** the server opens it from its port **20** to a port the client named; in **passive mode** the client opens it to a port the server named, which works better through firewalls and NAT.

Because commands travel on a separate connection from the data, FTP is said to send control information **out of band**. HTTP, which sends headers and data on the same connection, sends it **in band**.

Plain FTP sends passwords unencrypted; SFTP (over SSH) and FTPS (over TLS) are the secure replacements.

## Shortcuts and traps

- **DNS uses UDP port 53**, but switches to TCP for zone transfers and for replies too big for UDP.
- **The first 2 RTTs are fixed** in every HTTP timing question: handshake, then the base file. Pipelining saves on the objects, never on the base file.
- **Non-persistent with parallel connections:** count rounds, $\lceil N/k \rceil$, and each round costs 2 RTT.
- **Add transmission time once per object**, separately from RTTs, when the question gives sizes and rates.
- **HTTP/1.0 non-persistent, HTTP/1.1 persistent** by default.
- **SMTP pushes, POP3 and IMAP pull.** SMTP is used twice: client to its server, and server to server.
- **FTP: control on 21 stays open (stateful); data on 20 opens per file (non-persistent).**
- **HTTP is stateless.** Cookies add state at the application level; the protocol itself stays stateless.
- **DHCP (67/68), SNMP (161), DNS (53) use UDP**; HTTP, SMTP, FTP, POP3, IMAP, SSH, Telnet use TCP.

## Test yourself

<details><summary>1. A page has a base file and 6 small objects; RTT is 30 ms. How long does a browser using persistent HTTP without pipelining take, ignoring transmission?</summary>

$2 \times 30 + 6 \times 30 = $ **240 ms**.
</details>

<details><summary>2. Same page, non-persistent HTTP with up to 3 parallel connections. How long?</summary>

Base: $2 \times 30 = 60$ ms. Objects: $\lceil 6/3 \rceil = 2$ rounds of $60$ ms. Total **180 ms**.
</details>

<details><summary>3. Which DNS record does a mail server look up to deliver to user@college.ac.in?</summary>

The **MX** record of `college.ac.in`, which names the mail server; then that server's A (or AAAA) record for its address.
</details>

<details><summary>4. Why does a mail client use IMAP or POP3 to read mail instead of SMTP?</summary>

SMTP is a push protocol: the side that has mail opens the connection and sends it. Reading mail means **pulling** it from your server when you choose, which needs a different protocol.
</details>

<details><summary>5. A browser downloads 3 files over FTP in one session. How many TCP connections does FTP open?</summary>

One control connection plus one data connection per file: **4**.
</details>

<details><summary>6. A local DNS server has nothing cached. How many DNS messages are exchanged to resolve one name with the usual recursive-then-iterative pattern?</summary>

Host to local and back (2), local to root and back (2), to TLD and back (2), to authoritative and back (2): **8 messages**.
</details>

<details><summary>7. Match each to UDP or TCP: DNS lookup, SMTP, DHCP, HTTP/1.1, SNMP.</summary>

UDP: **DNS lookup, DHCP, SNMP**. TCP: **SMTP, HTTP/1.1**.
</details>
