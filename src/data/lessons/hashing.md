---
slug: hashing
title: Hashing: chaining, open addressing and load factor
subject: Programming and data structures
unit: Programming and data structures
exams: gate, iiith
level: Beginner to exam level
summary: How a hash table finds a key in expected constant time, how chaining and open addressing deal with collisions, how linear probing, quadratic probing and double hashing behave, and how to calculate expected probes, collisions and empty slots from the load factor.
refs:
  - MIT OpenCourseWare 6.006: Introduction to Algorithms | https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/
  - NPTEL: Programming, Data Structures and Algorithms (IIT Madras) | https://nptel.ac.in/courses/106106127
  - Wikipedia: Hash table | https://en.wikipedia.org/wiki/Hash_table
  - Wikipedia: Linear probing | https://en.wikipedia.org/wiki/Linear_probing
  - Wikipedia: Double hashing | https://en.wikipedia.org/wiki/Double_hashing
---

## The hostel mailroom

A hostel has 1000 students and a wall of 100 pigeonholes. Sorting letters alphabetically would mean searching for the right place every time. Instead the warden uses the **last two digits of the roll number**: roll number 2026137 goes in hole 37. Putting a letter away and finding it again both take one glance, however many students there are.

Two problems appear at once. Several students share the last two digits, so a hole can receive letters for different people (a **collision**). And if the roll numbers of one branch all end in 00 to 09, a few holes overflow while the rest stay empty, so the rule for choosing a hole matters.

That is hashing in full. A **hash function** $h$ turns a key into a slot number in a table of $m$ slots. If the keys spread evenly, insert, search and delete all take **expected $O(1)$ time**, which no search tree can match. The price: no order. A hash table can't give you the smallest key, or all keys between 40 and 60, without looking at everything. For that you want a search tree ([trees, BSTs and heaps](/lessons/trees-bst-heaps)).

The **load factor** $\alpha = n/m$, keys per slot, controls everything that follows.

## Hash functions

Collisions can't be avoided: as soon as there are more possible keys than slots, the pigeonhole principle forces two keys into one slot. They also come sooner than intuition says. With 23 people and 365 birthdays, the chance that two share one is already about 0.507. A good hash function makes collisions *rare and unpredictable*, never impossible.

- **Division method**: $h(k) = k \bmod m$. Choose $m$ prime and not close to a power of 2. With $m = 2^p$, $h(k)$ is just the lowest $p$ bits of $k$, and keys that differ only in their high bits all collide.
- **Multiplication method**: $h(k) = \lfloor m \cdot (kA \bmod 1) \rfloor$ for a constant $0 < A < 1$, often $A = (\sqrt5 - 1)/2 \approx 0.6180$. Here $m$ can be a power of 2. With $m = 1000$: $12345A = 7629.6295\ldots$, so $h(12345) = \lfloor 629.59\ldots \rfloor = $ **629**, and its neighbour 12346 lands far away, at 247.
- **Universal hashing**: pick the function at random from a family such that any two different keys collide with probability at most $1/m$, for example $h_{a,b}(k) = ((ak + b) \bmod p) \bmod m$ with $p$ a prime larger than every key and random $1 \le a < p$, $0 \le b < p$. Then no fixed set of keys can be bad for every choice, which defeats an adversary who knows your table.

The analysis below assumes **simple uniform hashing**: each key is equally likely to go to any slot, independently of the others. Real functions only approximate this.

## Separate chaining

Each slot holds a **linked list** of all the keys that hash to it. Insert puts the key in its slot's list ($O(1)$ at the head; this lesson's examples add at the tail, which changes no count below). Search and delete walk one list.

```figure Ten keys in seven slots with chaining. The load factor is above 1, which chaining allows: lists just get longer. Note how uneven the lists are even with an honest hash function.
<svg viewBox="0 0 560 275" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Hash table with seven slots and separate chaining, slot 1 holding a list of four keys and slots 0 and 2 empty">
<rect width="560" height="275" fill="#f7f8fe"/>
<g font-family="sans-serif" font-size="13" fill="#1b2160" text-anchor="middle">
<defs><marker id="ah" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 z" fill="#1b2160"/></marker></defs>
<text x="40" y="52" fill="#64748b" font-weight="bold">0</text>
<rect x="55" y="34" width="40" height="28" fill="#dfe5ff" stroke="#2a3bd1" stroke-width="1.5"/>
<text x="75" y="53" fill="#64748b">∅</text>
<text x="40" y="86" fill="#64748b" font-weight="bold">1</text>
<rect x="55" y="68" width="40" height="28" fill="#dfe5ff" stroke="#2a3bd1" stroke-width="1.5"/>
<line x1="75.0" y1="82.0" x2="123.0" y2="82.0" stroke="#1b2160" stroke-width="1.8" marker-end="url(#ah)"/>
<rect x="125" y="69" width="44" height="26" rx="5" fill="#fff" stroke="#e8553a" stroke-width="1.6"/>
<text x="147" y="87" font-weight="bold">15</text>
<line x1="169.0" y1="82.0" x2="197.0" y2="82.0" stroke="#1b2160" stroke-width="1.8" marker-end="url(#ah)"/>
<rect x="199" y="69" width="44" height="26" rx="5" fill="#fff" stroke="#e8553a" stroke-width="1.6"/>
<text x="221" y="87" font-weight="bold">8</text>
<line x1="243.0" y1="82.0" x2="271.0" y2="82.0" stroke="#1b2160" stroke-width="1.8" marker-end="url(#ah)"/>
<rect x="273" y="69" width="44" height="26" rx="5" fill="#fff" stroke="#e8553a" stroke-width="1.6"/>
<text x="295" y="87" font-weight="bold">22</text>
<line x1="317.0" y1="82.0" x2="345.0" y2="82.0" stroke="#1b2160" stroke-width="1.8" marker-end="url(#ah)"/>
<rect x="347" y="69" width="44" height="26" rx="5" fill="#fff" stroke="#e8553a" stroke-width="1.6"/>
<text x="369" y="87" font-weight="bold">36</text>
<text x="40" y="120" fill="#64748b" font-weight="bold">2</text>
<rect x="55" y="102" width="40" height="28" fill="#dfe5ff" stroke="#2a3bd1" stroke-width="1.5"/>
<text x="75" y="121" fill="#64748b">∅</text>
<text x="40" y="154" fill="#64748b" font-weight="bold">3</text>
<rect x="55" y="136" width="40" height="28" fill="#dfe5ff" stroke="#2a3bd1" stroke-width="1.5"/>
<line x1="75.0" y1="150.0" x2="123.0" y2="150.0" stroke="#1b2160" stroke-width="1.8" marker-end="url(#ah)"/>
<rect x="125" y="137" width="44" height="26" rx="5" fill="#fff" stroke="#e8553a" stroke-width="1.6"/>
<text x="147" y="155" font-weight="bold">31</text>
<text x="40" y="188" fill="#64748b" font-weight="bold">4</text>
<rect x="55" y="170" width="40" height="28" fill="#dfe5ff" stroke="#2a3bd1" stroke-width="1.5"/>
<line x1="75.0" y1="184.0" x2="123.0" y2="184.0" stroke="#1b2160" stroke-width="1.8" marker-end="url(#ah)"/>
<rect x="125" y="171" width="44" height="26" rx="5" fill="#fff" stroke="#e8553a" stroke-width="1.6"/>
<text x="147" y="189" font-weight="bold">11</text>
<line x1="169.0" y1="184.0" x2="197.0" y2="184.0" stroke="#1b2160" stroke-width="1.8" marker-end="url(#ah)"/>
<rect x="199" y="171" width="44" height="26" rx="5" fill="#fff" stroke="#e8553a" stroke-width="1.6"/>
<text x="221" y="189" font-weight="bold">4</text>
<text x="40" y="222" fill="#64748b" font-weight="bold">5</text>
<rect x="55" y="204" width="40" height="28" fill="#dfe5ff" stroke="#2a3bd1" stroke-width="1.5"/>
<line x1="75.0" y1="218.0" x2="123.0" y2="218.0" stroke="#1b2160" stroke-width="1.8" marker-end="url(#ah)"/>
<rect x="125" y="205" width="44" height="26" rx="5" fill="#fff" stroke="#e8553a" stroke-width="1.6"/>
<text x="147" y="223" font-weight="bold">12</text>
<line x1="169.0" y1="218.0" x2="197.0" y2="218.0" stroke="#1b2160" stroke-width="1.8" marker-end="url(#ah)"/>
<rect x="199" y="205" width="44" height="26" rx="5" fill="#fff" stroke="#e8553a" stroke-width="1.6"/>
<text x="221" y="223" font-weight="bold">19</text>
<text x="40" y="256" fill="#64748b" font-weight="bold">6</text>
<rect x="55" y="238" width="40" height="28" fill="#dfe5ff" stroke="#2a3bd1" stroke-width="1.5"/>
<line x1="75.0" y1="252.0" x2="123.0" y2="252.0" stroke="#1b2160" stroke-width="1.8" marker-end="url(#ah)"/>
<rect x="125" y="239" width="44" height="26" rx="5" fill="#fff" stroke="#e8553a" stroke-width="1.6"/>
<text x="147" y="257" font-weight="bold">27</text>
<text x="55" y="22" text-anchor="start" fill="#64748b">slot</text>
<text x="420" y="160" font-weight="bold">h(k) = k mod 7</text>
<text x="420" y="184">10 keys, 7 slots, α = 10/7</text>
<text x="420" y="212" fill="#e8553a">longest chain: 4</text>
<text x="420" y="234" fill="#64748b">empty slots: 0 and 2</text>
<text x="420" y="262">new keys join the end of a list</text>
</g></svg>
```

### How long is a search?

With $n$ keys in $m$ slots, the expected list length is $\alpha$.

- **Unsuccessful search**: hash, then walk a whole list of expected length $\alpha$. Expected cost $\Theta(1 + \alpha)$; counting only key comparisons, $\alpha$.
- **Successful search** for a key $x$: you compare with $x$ itself and with every key ahead of it in its list. If keys join at the tail, those are the keys inserted before $x$ into the same slot. If $x$ was the $i$-th key inserted, the expected number ahead of it is $(i - 1)/m$. Averaging over $i = 1, \ldots, n$:

$$1 + \frac{1}{n}\sum_{i=1}^{n} \frac{i - 1}{m} = 1 + \frac{n - 1}{2m} = 1 + \frac{\alpha}{2} - \frac{\alpha}{2n}.$$

So if $m$ grows in step with $n$ (keep $\alpha$ bounded), every operation is $O(1)$ on average. The **worst case** is all keys in one list: $\Theta(n)$.

### Worked example 1: a chained table

Insert 15, 11, 27, 8, 12, 22, 31, 4, 19, 36 with $h(k) = k \bmod 7$, appending to each list.

1. Remainders: 15 → 1, 11 → 4, 27 → 6, 8 → 1, 12 → 5, 22 → 1, 31 → 3, 4 → 4, 19 → 5, 36 → 1.
2. Lists: slot 1 holds 15, 8, 22, 36; slot 3 holds 31; slot 4 holds 11, 4; slot 5 holds 12, 19; slot 6 holds 27; slots 0 and 2 are empty (as in the figure).
3. Successful search, comparisons averaged over the 10 keys: a list of length $L$ contributes $1 + 2 + \dots + L$. Total $10 + 1 + 3 + 3 + 1 = 18$, average **1.8**. The formula above gives $1 + \frac{9}{14} \approx 1.64$; this particular set of keys is a little clumpier than the average.
4. Unsuccessful search, averaged over the 7 slots it could hash to: $(0 + 4 + 0 + 1 + 2 + 2 + 1)/7 = 10/7 \approx$ **1.43** comparisons, exactly $\alpha$.

## Open addressing

Here every key lives in the table itself, so $\alpha \le 1$ always. On a collision you try other slots in a fixed order, the **probe sequence** $h(k, 0), h(k, 1), h(k, 2), \ldots$, until you find an empty one. A search follows the same sequence and stops at the key, or at an empty slot (the key would have been put there).

With $h'(k)$ a basic hash function and $m$ slots:

| Method | $h(k, i)$ | Distinct probe sequences | Weakness |
|---|---|---|---|
| linear probing | $(h'(k) + i) \bmod m$ | $m$ | **primary clustering**: occupied runs grow and merge |
| quadratic probing | $(h'(k) + c_1 i + c_2 i^2) \bmod m$ | $m$ | **secondary clustering**: keys with the same start follow the same path; may miss empty slots |
| double hashing | $(h_1(k) + i \cdot h_2(k)) \bmod m$ | about $m^2$ | $h_2(k)$ must never be 0 and must be coprime to $m$ |

**Primary clustering** is the real problem with linear probing. A run of $r$ filled slots catches any key that hashes into it or just before it, so it grows next with probability about $(r + 1)/m$: long runs get longer. Quadratic probing breaks runs up, but two keys with the same home slot still follow identical paths. Double hashing gives each key its own step size.

**Quadratic probing can fail with free slots left.** With $h(k, i) = (h'(k) + i^2) \bmod m$, only about half the slots are reachable: $i^2 \bmod 11$ takes only the values 0, 1, 3, 4, 5, 9. If $m$ is prime and $\alpha < 1/2$, an empty slot is always found (the first $\lceil m/2 \rceil$ probes are all different). Above half full, there is no guarantee.

**Double hashing needs $\gcd(h_2(k), m) = 1$**, or the sequence cycles through only part of the table. The usual choices: $m$ prime and $1 \le h_2(k) < m$, or $m$ a power of 2 and $h_2(k)$ always odd.

### Worked example 2: the same keys, three ways

Insert 22, 1, 13, 11, 24, 33, 18, 42, 31 into a table of size 11, with $h'(k) = h_1(k) = k \bmod 11$ and, for double hashing, $h_2(k) = 7 - (k \bmod 7)$. Home slots: 0, 1, 2, 0, 2, 0, 7, 9, 9.

**Linear probing.**

1. 22, 1, 13 go home to 0, 1, 2.
2. 11 (home 0): tries 0, 1, 2, finds 3. Four probes.
3. 24 (home 2): tries 2, 3, finds 4. Three probes.
4. 33 (home 0): tries 0 to 4, finds 5. **Six probes**: it pays for the cluster built by everyone else.
5. 18 → 7 and 42 → 9 at once; 31 (home 9) tries 9 and finds 10.
6. Total **20** probes.

**Quadratic probing** ($i^2$ steps). 11 tries 0, 1, then $0 + 4 = 4$: slot 4. 24 tries 2, then 3: slot 3. 33 tries 0, 1, 4, then 9: slot 9. 18 → 7. 42 tries 9, then 10. Then 31, home 9, tries 9, 10, $9 + 4 = 13 \equiv 2$, $9 + 9 \equiv 7$, $9 + 16 \equiv 3$, $9 + 25 \equiv 1$, and from then on repeats those six slots. **31 cannot be inserted**, although slots 5, 6 and 8 are free. The table is $8/11 \approx 0.73$ full, well past one half.

**Double hashing.** 11 has $h_2 = 7 - 4 = 3$: tries 0, then 3. 24 has $h_2 = 4$: tries 2, then 6. 33 has $h_2 = 2$: tries 0, 2, then 4. 18 → 7, 42 → 9. 31 has $h_2 = 4$: tries 9, $13 \equiv 2$, $17 \equiv 6$, then 10. Total **16** probes, and the keys that shared a home slot went off in different directions.

```figure The three final tables from worked example 2. Linear probing piles 11, 24 and 33 into one long run; quadratic probing strands 31 with three empty slots left; double hashing spreads the colliding keys out.
<svg viewBox="0 0 560 388" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Three hash tables of size 11 after inserting the same nine keys with linear probing, quadratic probing and double hashing, with the probes each key needed">
<rect width="560" height="388" fill="#f7f8fe"/>
<g font-family="sans-serif" font-size="13" fill="#1b2160" text-anchor="middle">
<text x="40" y="52" fill="#64748b">slot</text>
<text x="40" y="78" fill="#64748b" font-weight="bold">0</text>
<text x="40" y="100" fill="#64748b" font-weight="bold">1</text>
<text x="40" y="122" fill="#64748b" font-weight="bold">2</text>
<text x="40" y="144" fill="#64748b" font-weight="bold">3</text>
<text x="40" y="166" fill="#64748b" font-weight="bold">4</text>
<text x="40" y="188" fill="#64748b" font-weight="bold">5</text>
<text x="40" y="210" fill="#64748b" font-weight="bold">6</text>
<text x="40" y="232" fill="#64748b" font-weight="bold">7</text>
<text x="40" y="254" fill="#64748b" font-weight="bold">8</text>
<text x="40" y="276" fill="#64748b" font-weight="bold">9</text>
<text x="40" y="298" fill="#64748b" font-weight="bold">10</text>
<text x="140" y="24" font-weight="bold">linear</text>
<text x="140" y="42" fill="#64748b">(h + i) mod 11</text>
<rect x="80" y="62" width="120" height="22" fill="#fff" stroke="#2a3bd1" stroke-width="1"/>
<text x="132" y="78" font-weight="bold">22</text>
<text x="190" y="78" text-anchor="end" fill="#e8553a">1</text>
<rect x="80" y="84" width="120" height="22" fill="#fff" stroke="#2a3bd1" stroke-width="1"/>
<text x="132" y="100" font-weight="bold">1</text>
<text x="190" y="100" text-anchor="end" fill="#e8553a">1</text>
<rect x="80" y="106" width="120" height="22" fill="#fff" stroke="#2a3bd1" stroke-width="1"/>
<text x="132" y="122" font-weight="bold">13</text>
<text x="190" y="122" text-anchor="end" fill="#e8553a">1</text>
<rect x="80" y="128" width="120" height="22" fill="#fff" stroke="#2a3bd1" stroke-width="1"/>
<text x="132" y="144" font-weight="bold">11</text>
<text x="190" y="144" text-anchor="end" fill="#e8553a">4</text>
<rect x="80" y="150" width="120" height="22" fill="#fff" stroke="#2a3bd1" stroke-width="1"/>
<text x="132" y="166" font-weight="bold">24</text>
<text x="190" y="166" text-anchor="end" fill="#e8553a">3</text>
<rect x="80" y="172" width="120" height="22" fill="#fff" stroke="#2a3bd1" stroke-width="1"/>
<text x="132" y="188" font-weight="bold">33</text>
<text x="190" y="188" text-anchor="end" fill="#e8553a">6</text>
<rect x="80" y="194" width="120" height="22" fill="#eef0f7" stroke="#2a3bd1" stroke-width="1"/>
<rect x="80" y="216" width="120" height="22" fill="#fff" stroke="#2a3bd1" stroke-width="1"/>
<text x="132" y="232" font-weight="bold">18</text>
<text x="190" y="232" text-anchor="end" fill="#e8553a">1</text>
<rect x="80" y="238" width="120" height="22" fill="#eef0f7" stroke="#2a3bd1" stroke-width="1"/>
<rect x="80" y="260" width="120" height="22" fill="#fff" stroke="#2a3bd1" stroke-width="1"/>
<text x="132" y="276" font-weight="bold">42</text>
<text x="190" y="276" text-anchor="end" fill="#e8553a">1</text>
<rect x="80" y="282" width="120" height="22" fill="#fff" stroke="#2a3bd1" stroke-width="1"/>
<text x="132" y="298" font-weight="bold">31</text>
<text x="190" y="298" text-anchor="end" fill="#e8553a">2</text>
<text x="140" y="326" font-weight="bold">20 probes in all</text>
<text x="300" y="24" font-weight="bold">quadratic</text>
<text x="300" y="42" fill="#64748b">(h + i²) mod 11</text>
<rect x="240" y="62" width="120" height="22" fill="#fff" stroke="#2a3bd1" stroke-width="1"/>
<text x="292" y="78" font-weight="bold">22</text>
<text x="350" y="78" text-anchor="end" fill="#e8553a">1</text>
<rect x="240" y="84" width="120" height="22" fill="#fff" stroke="#2a3bd1" stroke-width="1"/>
<text x="292" y="100" font-weight="bold">1</text>
<text x="350" y="100" text-anchor="end" fill="#e8553a">1</text>
<rect x="240" y="106" width="120" height="22" fill="#fff" stroke="#2a3bd1" stroke-width="1"/>
<text x="292" y="122" font-weight="bold">13</text>
<text x="350" y="122" text-anchor="end" fill="#e8553a">1</text>
<rect x="240" y="128" width="120" height="22" fill="#fff" stroke="#2a3bd1" stroke-width="1"/>
<text x="292" y="144" font-weight="bold">24</text>
<text x="350" y="144" text-anchor="end" fill="#e8553a">2</text>
<rect x="240" y="150" width="120" height="22" fill="#fff" stroke="#2a3bd1" stroke-width="1"/>
<text x="292" y="166" font-weight="bold">11</text>
<text x="350" y="166" text-anchor="end" fill="#e8553a">3</text>
<rect x="240" y="172" width="120" height="22" fill="#eef0f7" stroke="#2a3bd1" stroke-width="1"/>
<rect x="240" y="194" width="120" height="22" fill="#eef0f7" stroke="#2a3bd1" stroke-width="1"/>
<rect x="240" y="216" width="120" height="22" fill="#fff" stroke="#2a3bd1" stroke-width="1"/>
<text x="292" y="232" font-weight="bold">18</text>
<text x="350" y="232" text-anchor="end" fill="#e8553a">1</text>
<rect x="240" y="238" width="120" height="22" fill="#eef0f7" stroke="#2a3bd1" stroke-width="1"/>
<rect x="240" y="260" width="120" height="22" fill="#fff" stroke="#2a3bd1" stroke-width="1"/>
<text x="292" y="276" font-weight="bold">33</text>
<text x="350" y="276" text-anchor="end" fill="#e8553a">4</text>
<rect x="240" y="282" width="120" height="22" fill="#fff" stroke="#2a3bd1" stroke-width="1"/>
<text x="292" y="298" font-weight="bold">42</text>
<text x="350" y="298" text-anchor="end" fill="#e8553a">2</text>
<text x="300" y="326" fill="#e8553a" font-weight="bold">31 never finds a slot</text>
<text x="300" y="346" fill="#e8553a">(tries only 9, 10, 2, 7, 3, 1)</text>
<text x="460" y="24" font-weight="bold">double hashing</text>
<text x="460" y="42" fill="#64748b">(h + i·h₂) mod 11</text>
<rect x="400" y="62" width="120" height="22" fill="#fff" stroke="#2a3bd1" stroke-width="1"/>
<text x="452" y="78" font-weight="bold">22</text>
<text x="510" y="78" text-anchor="end" fill="#e8553a">1</text>
<rect x="400" y="84" width="120" height="22" fill="#fff" stroke="#2a3bd1" stroke-width="1"/>
<text x="452" y="100" font-weight="bold">1</text>
<text x="510" y="100" text-anchor="end" fill="#e8553a">1</text>
<rect x="400" y="106" width="120" height="22" fill="#fff" stroke="#2a3bd1" stroke-width="1"/>
<text x="452" y="122" font-weight="bold">13</text>
<text x="510" y="122" text-anchor="end" fill="#e8553a">1</text>
<rect x="400" y="128" width="120" height="22" fill="#fff" stroke="#2a3bd1" stroke-width="1"/>
<text x="452" y="144" font-weight="bold">11</text>
<text x="510" y="144" text-anchor="end" fill="#e8553a">2</text>
<rect x="400" y="150" width="120" height="22" fill="#fff" stroke="#2a3bd1" stroke-width="1"/>
<text x="452" y="166" font-weight="bold">33</text>
<text x="510" y="166" text-anchor="end" fill="#e8553a">3</text>
<rect x="400" y="172" width="120" height="22" fill="#eef0f7" stroke="#2a3bd1" stroke-width="1"/>
<rect x="400" y="194" width="120" height="22" fill="#fff" stroke="#2a3bd1" stroke-width="1"/>
<text x="452" y="210" font-weight="bold">24</text>
<text x="510" y="210" text-anchor="end" fill="#e8553a">2</text>
<rect x="400" y="216" width="120" height="22" fill="#fff" stroke="#2a3bd1" stroke-width="1"/>
<text x="452" y="232" font-weight="bold">18</text>
<text x="510" y="232" text-anchor="end" fill="#e8553a">1</text>
<rect x="400" y="238" width="120" height="22" fill="#eef0f7" stroke="#2a3bd1" stroke-width="1"/>
<rect x="400" y="260" width="120" height="22" fill="#fff" stroke="#2a3bd1" stroke-width="1"/>
<text x="452" y="276" font-weight="bold">42</text>
<text x="510" y="276" text-anchor="end" fill="#e8553a">1</text>
<rect x="400" y="282" width="120" height="22" fill="#fff" stroke="#2a3bd1" stroke-width="1"/>
<text x="452" y="298" font-weight="bold">31</text>
<text x="510" y="298" text-anchor="end" fill="#e8553a">4</text>
<text x="460" y="326" font-weight="bold">16 probes in all</text>
<text x="280" y="374" fill="#64748b">coral number: probes the key needed when it was inserted</text>
</g></svg>
```

### Deleting from an open-addressed table

You cannot simply empty a slot. A later search for a key that had to probe past that slot would stop at the new hole and wrongly report "not found". The standard fix is a **tombstone** (a "deleted" marker): searches walk past it, insertions may reuse it.

```c
#include <stdio.h>

#define M 11
#define EMPTY   -1
#define DELETED -2                 /* tombstone: "keep looking past me" */
int T[M];

int insert(int k) {                /* returns the number of probes */
    for (int i = 0; i < M; i++) {
        int s = (k % M + i) % M;
        if (T[s] == EMPTY || T[s] == DELETED) { T[s] = k; return i + 1; }
    }
    return -1;                     /* table full */
}

int search(int k) {                /* returns the slot, or -1 */
    for (int i = 0; i < M; i++) {
        int s = (k % M + i) % M;
        if (T[s] == EMPTY) return -1;      /* a truly empty slot ends the search */
        if (T[s] == k) return s;
    }
    return -1;
}

void erase(int k) { int s = search(k); if (s >= 0) T[s] = DELETED; }

int main(void) {
    int keys[] = {22, 1, 13, 11, 24, 33, 18, 42, 31};
    for (int s = 0; s < M; s++) T[s] = EMPTY;
    for (int i = 0; i < 9; i++) printf("%d:%d ", keys[i], insert(keys[i]));
    printf("\n");
    for (int s = 0; s < M; s++) printf("%d ", T[s]);
    printf("\n");
    erase(24);
    printf("33 found in slot %d after deleting 24\n", search(33));
    T[4] = EMPTY;                  /* what goes wrong without a tombstone */
    printf("33 found in slot %d if slot 4 is simply emptied\n", search(33));
    return 0;
}
```

Output:

```text
22:1 1:1 13:1 11:4 24:3 33:6 18:1 42:1 31:2
22 1 13 11 24 33 -1 18 -1 42 31
33 found in slot 5 after deleting 24
33 found in slot -1 if slot 4 is simply emptied
```

Tombstones pile up and slow searches, so tables with many deletions are rebuilt from time to time, or use chaining instead. (Insert here reuses the first tombstone without checking that the key isn't already further along; a real table would search first.)

## Load factor analysis

For open addressing the clean model is **uniform hashing**: each key's probe sequence is equally likely to be any of the $m!$ orderings of the slots. Double hashing comes close to it; linear probing does not.

**Unsuccessful search (or insertion) costs at most $\dfrac{1}{1 - \alpha}$ expected probes.** The first probe is always made. A second is needed only if the first slot is full, probability $n/m = \alpha$. A third only if the first two are full, probability $\frac{n}{m} \cdot \frac{n-1}{m-1} \le \alpha^2$. In general the $i$-th probe happens with probability at most $\alpha^{i-1}$, so

$$E[\text{probes}] = \sum_{i \ge 1} P(\text{probe } i \text{ happens}) \le 1 + \alpha + \alpha^2 + \cdots = \frac{1}{1 - \alpha}.$$

Half full: at most 2 probes. 90% full: up to 10.

**Successful search costs at most $\dfrac{1}{\alpha}\ln\dfrac{1}{1-\alpha}$.** Searching for a key repeats the probes made when it was inserted. The $(i + 1)$-th key went in when the load was $i/m$, costing at most $m/(m - i)$ probes; averaging over the $n$ keys gives $\frac{1}{n}\sum_{i=0}^{n-1} \frac{m}{m-i} \le \frac{1}{\alpha}\ln\frac{1}{1-\alpha}$.

**Linear probing** is worse because of clustering. Knuth's analysis gives, for large tables,

$$\text{successful} \approx \frac12\left(1 + \frac{1}{1-\alpha}\right), \qquad \text{unsuccessful} \approx \frac12\left(1 + \frac{1}{(1-\alpha)^2}\right).$$

These are easy to check by simulation. The program fills a table of 100003 slots with random hash values and measures both costs:

```python
import random

def linear_probing_costs(m, alpha, seed=1):
    rng = random.Random(seed)
    table = [False] * m
    n = int(alpha * m)
    total = 0
    for _ in range(n):                      # insert n keys with random hash values
        s, probes = rng.randrange(m), 1
        while table[s]:
            s, probes = (s + 1) % m, probes + 1
        table[s] = True
        total += probes                     # later searches for this key cost the same
    succ = total / n
    miss = 0
    for s in range(m):                      # unsuccessful search from every start slot
        probes = 1
        while table[s]:
            s, probes = (s + 1) % m, probes + 1
        miss += probes
    return succ, miss / m

for a in (0.5, 0.75, 0.9):
    succ, miss = linear_probing_costs(100003, a)
    knuth_s = 0.5 * (1 + 1 / (1 - a))
    knuth_u = 0.5 * (1 + 1 / (1 - a) ** 2)
    print(f"alpha {a}: hit {succ:.2f} (formula {knuth_s:.2f}), miss {miss:.2f} (formula {knuth_u:.2f})")
```

```text
alpha 0.5: hit 1.51 (formula 1.50), miss 2.51 (formula 2.50)
alpha 0.75: hit 2.50 (formula 2.50), miss 8.50 (formula 8.50)
alpha 0.9: hit 5.71 (formula 5.50), miss 52.79 (formula 50.50)
```

At 0.9 one random run wanders a little from the formula, because a few huge clusters dominate; the trend is unmistakable.

```figure Expected probes for an unsuccessful search as the table fills. Chaining grows gently (and keeps working past α = 1); open addressing blows up near α = 1, linear probing first.
<svg viewBox="0 0 560 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Expected probes for an unsuccessful search against load factor for chaining, uniform hashing and linear probing; the open addressing curves shoot up as the table fills">
<rect width="560" height="300" fill="#f7f8fe"/>
<g font-family="sans-serif" font-size="13" fill="#1b2160" text-anchor="middle">
<rect x="70" y="40" width="440" height="215" fill="#fff" stroke="#c7cde6"/>
<line x1="70" y1="255.0" x2="510" y2="255.0" stroke="#e3e7f5"/>
<text x="62" y="260" text-anchor="end" fill="#64748b">0</text>
<line x1="70" y1="201.2" x2="510" y2="201.2" stroke="#e3e7f5"/>
<text x="62" y="206.25" text-anchor="end" fill="#64748b">5</text>
<line x1="70" y1="147.5" x2="510" y2="147.5" stroke="#e3e7f5"/>
<text x="62" y="152.5" text-anchor="end" fill="#64748b">10</text>
<line x1="70" y1="93.8" x2="510" y2="93.8" stroke="#e3e7f5"/>
<text x="62" y="98.75" text-anchor="end" fill="#64748b">15</text>
<line x1="70" y1="40.0" x2="510" y2="40.0" stroke="#e3e7f5"/>
<text x="62" y="45" text-anchor="end" fill="#64748b">20</text>
<text x="70" y="275" fill="#64748b">0</text>
<text x="158" y="275" fill="#64748b">0.2</text>
<text x="246" y="275" fill="#64748b">0.4</text>
<text x="334" y="275" fill="#64748b">0.6</text>
<text x="422" y="275" fill="#64748b">0.8</text>
<text x="510" y="275" fill="#64748b">1</text>
<text x="290" y="297">load factor α</text>
<text x="62" y="28" text-anchor="start">expected probes, unsuccessful search</text>
<path d="M70.0,244.2 L71.4,244.2 L72.9,244.2 L74.3,244.1 L75.7,244.1 L77.1,244.1 L78.6,244.0 L80.0,244.0 L81.4,244.0 L82.8,243.9 L84.3,243.9 L85.7,243.9 L87.1,243.8 L88.6,243.8 L90.0,243.8 L91.4,243.7 L92.8,243.7 L94.3,243.7 L95.7,243.6 L97.1,243.6 L98.5,243.6 L100.0,243.5 L101.4,243.5 L102.8,243.4 L104.3,243.4 L105.7,243.4 L107.1,243.3 L108.5,243.3 L110.0,243.3 L111.4,243.2 L112.8,243.2 L114.3,243.2 L115.7,243.1 L117.1,243.1 L118.5,243.1 L120.0,243.0 L121.4,243.0 L122.8,243.0 L124.2,242.9 L125.7,242.9 L127.1,242.9 L128.5,242.8 L130.0,242.8 L131.4,242.8 L132.8,242.7 L134.2,242.7 L135.7,242.6 L137.1,242.6 L138.5,242.6 L139.9,242.5 L141.4,242.5 L142.8,242.5 L144.2,242.4 L145.7,242.4 L147.1,242.4 L148.5,242.3 L149.9,242.3 L151.4,242.3 L152.8,242.2 L154.2,242.2 L155.6,242.2 L157.1,242.1 L158.5,242.1 L159.9,242.1 L161.4,242.0 L162.8,242.0 L164.2,241.9 L165.6,241.9 L167.1,241.9 L168.5,241.8 L169.9,241.8 L171.3,241.8 L172.8,241.7 L174.2,241.7 L175.6,241.7 L177.1,241.6 L178.5,241.6 L179.9,241.6 L181.3,241.5 L182.8,241.5 L184.2,241.5 L185.6,241.4 L187.0,241.4 L188.5,241.4 L189.9,241.3 L191.3,241.3 L192.8,241.3 L194.2,241.2 L195.6,241.2 L197.0,241.1 L198.5,241.1 L199.9,241.1 L201.3,241.0 L202.8,241.0 L204.2,241.0 L205.6,240.9 L207.0,240.9 L208.5,240.9 L209.9,240.8 L211.3,240.8 L212.7,240.8 L214.2,240.7 L215.6,240.7 L217.0,240.7 L218.5,240.6 L219.9,240.6 L221.3,240.6 L222.7,240.5 L224.2,240.5 L225.6,240.4 L227.0,240.4 L228.4,240.4 L229.9,240.3 L231.3,240.3 L232.7,240.3 L234.2,240.2 L235.6,240.2 L237.0,240.2 L238.4,240.1 L239.9,240.1 L241.3,240.1 L242.7,240.0 L244.1,240.0 L245.6,240.0 L247.0,239.9 L248.4,239.9 L249.9,239.9 L251.3,239.8 L252.7,239.8 L254.1,239.8 L255.6,239.7 L257.0,239.7 L258.4,239.6 L259.8,239.6 L261.3,239.6 L262.7,239.5 L264.1,239.5 L265.6,239.5 L267.0,239.4 L268.4,239.4 L269.8,239.4 L271.3,239.3 L272.7,239.3 L274.1,239.3 L275.5,239.2 L277.0,239.2 L278.4,239.2 L279.8,239.1 L281.3,239.1 L282.7,239.1 L284.1,239.0 L285.5,239.0 L287.0,238.9 L288.4,238.9 L289.8,238.9 L291.3,238.8 L292.7,238.8 L294.1,238.8 L295.5,238.7 L297.0,238.7 L298.4,238.7 L299.8,238.6 L301.2,238.6 L302.7,238.6 L304.1,238.5 L305.5,238.5 L307.0,238.5 L308.4,238.4 L309.8,238.4 L311.2,238.4 L312.7,238.3 L314.1,238.3 L315.5,238.3 L316.9,238.2 L318.4,238.2 L319.8,238.1 L321.2,238.1 L322.7,238.1 L324.1,238.0 L325.5,238.0 L326.9,238.0 L328.4,237.9 L329.8,237.9 L331.2,237.9 L332.6,237.8 L334.1,237.8 L335.5,237.8 L336.9,237.7 L338.4,237.7 L339.8,237.7 L341.2,237.6 L342.6,237.6 L344.1,237.6 L345.5,237.5 L346.9,237.5 L348.3,237.4 L349.8,237.4 L351.2,237.4 L352.6,237.3 L354.1,237.3 L355.5,237.3 L356.9,237.2 L358.3,237.2 L359.8,237.2 L361.2,237.1 L362.6,237.1 L364.0,237.1 L365.5,237.0 L366.9,237.0 L368.3,237.0 L369.8,236.9 L371.2,236.9 L372.6,236.9 L374.0,236.8 L375.5,236.8 L376.9,236.8 L378.3,236.7 L379.8,236.7 L381.2,236.6 L382.6,236.6 L384.0,236.6 L385.5,236.5 L386.9,236.5 L388.3,236.5 L389.7,236.4 L391.2,236.4 L392.6,236.4 L394.0,236.3 L395.5,236.3 L396.9,236.3 L398.3,236.2 L399.7,236.2 L401.2,236.2 L402.6,236.1 L404.0,236.1 L405.4,236.1 L406.9,236.0 L408.3,236.0 L409.7,235.9 L411.2,235.9 L412.6,235.9 L414.0,235.8 L415.4,235.8 L416.9,235.8 L418.3,235.7 L419.7,235.7 L421.1,235.7 L422.6,235.6 L424.0,235.6 L425.4,235.6 L426.9,235.5 L428.3,235.5 L429.7,235.5 L431.1,235.4 L432.6,235.4 L434.0,235.4 L435.4,235.3 L436.8,235.3 L438.3,235.3 L439.7,235.2 L441.1,235.2 L442.6,235.1 L444.0,235.1 L445.4,235.1 L446.8,235.0 L448.3,235.0 L449.7,235.0 L451.1,234.9 L452.5,234.9 L454.0,234.9 L455.4,234.8 L456.8,234.8 L458.3,234.8 L459.7,234.7 L461.1,234.7 L462.5,234.7 L464.0,234.6 L465.4,234.6 L466.8,234.6 L468.3,234.5 L469.7,234.5 L471.1,234.5 L472.5,234.4 L474.0,234.4 L475.4,234.3 L476.8,234.3 L478.2,234.3 L479.7,234.2 L481.1,234.2 L482.5,234.2 L484.0,234.1 L485.4,234.1 L486.8,234.1 L488.2,234.0 L489.7,234.0 L491.1,234.0 L492.5,233.9 L493.9,233.9 L495.4,233.9 L496.8,233.8" fill="none" stroke="#15803d" stroke-width="2.5"/>
<path d="M70.0,244.2 L71.4,244.2 L72.9,244.2 L74.3,244.1 L75.7,244.1 L77.1,244.1 L78.6,244.0 L80.0,244.0 L81.4,244.0 L82.8,243.9 L84.3,243.9 L85.7,243.9 L87.1,243.8 L88.6,243.8 L90.0,243.7 L91.4,243.7 L92.8,243.7 L94.3,243.6 L95.7,243.6 L97.1,243.5 L98.5,243.5 L100.0,243.5 L101.4,243.4 L102.8,243.4 L104.3,243.3 L105.7,243.3 L107.1,243.3 L108.5,243.2 L110.0,243.2 L111.4,243.1 L112.8,243.1 L114.3,243.0 L115.7,243.0 L117.1,243.0 L118.5,242.9 L120.0,242.9 L121.4,242.8 L122.8,242.8 L124.2,242.7 L125.7,242.7 L127.1,242.6 L128.5,242.6 L130.0,242.6 L131.4,242.5 L132.8,242.5 L134.2,242.4 L135.7,242.4 L137.1,242.3 L138.5,242.3 L139.9,242.2 L141.4,242.2 L142.8,242.1 L144.2,242.1 L145.7,242.0 L147.1,242.0 L148.5,241.9 L149.9,241.9 L151.4,241.8 L152.8,241.8 L154.2,241.7 L155.6,241.7 L157.1,241.6 L158.5,241.5 L159.9,241.5 L161.4,241.4 L162.8,241.4 L164.2,241.3 L165.6,241.3 L167.1,241.2 L168.5,241.1 L169.9,241.1 L171.3,241.0 L172.8,241.0 L174.2,240.9 L175.6,240.9 L177.1,240.8 L178.5,240.7 L179.9,240.7 L181.3,240.6 L182.8,240.5 L184.2,240.5 L185.6,240.4 L187.0,240.4 L188.5,240.3 L189.9,240.2 L191.3,240.2 L192.8,240.1 L194.2,240.0 L195.6,240.0 L197.0,239.9 L198.5,239.8 L199.9,239.7 L201.3,239.7 L202.8,239.6 L204.2,239.5 L205.6,239.5 L207.0,239.4 L208.5,239.3 L209.9,239.2 L211.3,239.2 L212.7,239.1 L214.2,239.0 L215.6,238.9 L217.0,238.9 L218.5,238.8 L219.9,238.7 L221.3,238.6 L222.7,238.5 L224.2,238.5 L225.6,238.4 L227.0,238.3 L228.4,238.2 L229.9,238.1 L231.3,238.0 L232.7,237.9 L234.2,237.9 L235.6,237.8 L237.0,237.7 L238.4,237.6 L239.9,237.5 L241.3,237.4 L242.7,237.3 L244.1,237.2 L245.6,237.1 L247.0,237.0 L248.4,236.9 L249.9,236.8 L251.3,236.7 L252.7,236.6 L254.1,236.5 L255.6,236.4 L257.0,236.3 L258.4,236.2 L259.8,236.1 L261.3,236.0 L262.7,235.9 L264.1,235.8 L265.6,235.6 L267.0,235.5 L268.4,235.4 L269.8,235.3 L271.3,235.2 L272.7,235.1 L274.1,234.9 L275.5,234.8 L277.0,234.7 L278.4,234.6 L279.8,234.4 L281.3,234.3 L282.7,234.2 L284.1,234.1 L285.5,233.9 L287.0,233.8 L288.4,233.7 L289.8,233.5 L291.3,233.4 L292.7,233.2 L294.1,233.1 L295.5,232.9 L297.0,232.8 L298.4,232.6 L299.8,232.5 L301.2,232.3 L302.7,232.2 L304.1,232.0 L305.5,231.9 L307.0,231.7 L308.4,231.5 L309.8,231.4 L311.2,231.2 L312.7,231.0 L314.1,230.9 L315.5,230.7 L316.9,230.5 L318.4,230.3 L319.8,230.1 L321.2,229.9 L322.7,229.8 L324.1,229.6 L325.5,229.4 L326.9,229.2 L328.4,229.0 L329.8,228.8 L331.2,228.5 L332.6,228.3 L334.1,228.1 L335.5,227.9 L336.9,227.7 L338.4,227.4 L339.8,227.2 L341.2,227.0 L342.6,226.7 L344.1,226.5 L345.5,226.2 L346.9,226.0 L348.3,225.7 L349.8,225.5 L351.2,225.2 L352.6,224.9 L354.1,224.7 L355.5,224.4 L356.9,224.1 L358.3,223.8 L359.8,223.5 L361.2,223.2 L362.6,222.9 L364.0,222.6 L365.5,222.3 L366.9,221.9 L368.3,221.6 L369.8,221.3 L371.2,220.9 L372.6,220.6 L374.0,220.2 L375.5,219.8 L376.9,219.5 L378.3,219.1 L379.8,218.7 L381.2,218.3 L382.6,217.9 L384.0,217.5 L385.5,217.0 L386.9,216.6 L388.3,216.1 L389.7,215.7 L391.2,215.2 L392.6,214.7 L394.0,214.2 L395.5,213.7 L396.9,213.2 L398.3,212.7 L399.7,212.1 L401.2,211.5 L402.6,211.0 L404.0,210.4 L405.4,209.8 L406.9,209.1 L408.3,208.5 L409.7,207.8 L411.2,207.1 L412.6,206.4 L414.0,205.7 L415.4,205.0 L416.9,204.2 L418.3,203.4 L419.7,202.6 L421.1,201.8 L422.6,200.9 L424.0,200.0 L425.4,199.1 L426.9,198.1 L428.3,197.1 L429.7,196.1 L431.1,195.0 L432.6,193.9 L434.0,192.8 L435.4,191.6 L436.8,190.3 L438.3,189.1 L439.7,187.7 L441.1,186.3 L442.6,184.9 L444.0,183.3 L445.4,181.8 L446.8,180.1 L448.3,178.4 L449.7,176.6 L451.1,174.7 L452.5,172.7 L454.0,170.6 L455.4,168.4 L456.8,166.0 L458.3,163.6 L459.7,161.0 L461.1,158.2 L462.5,155.3 L464.0,152.2 L465.4,149.0 L466.8,145.4 L468.3,141.7 L469.7,137.7 L471.1,133.4 L472.5,128.8 L474.0,123.8 L475.4,118.3 L476.8,112.5 L478.2,106.1 L479.7,99.0 L481.1,91.3 L482.5,82.8 L484.0,73.4 L485.4,62.9 L486.8,51.1 L488.0,40.0" fill="none" stroke="#2a3bd1" stroke-width="2.5"/>
<path d="M70.0,244.2 L71.4,244.2 L72.9,244.2 L74.3,244.1 L75.7,244.1 L77.1,244.1 L78.6,244.0 L80.0,244.0 L81.4,244.0 L82.8,243.9 L84.3,243.9 L85.7,243.8 L87.1,243.8 L88.6,243.8 L90.0,243.7 L91.4,243.7 L92.8,243.6 L94.3,243.6 L95.7,243.6 L97.1,243.5 L98.5,243.5 L100.0,243.4 L101.4,243.4 L102.8,243.3 L104.3,243.3 L105.7,243.3 L107.1,243.2 L108.5,243.2 L110.0,243.1 L111.4,243.1 L112.8,243.0 L114.3,243.0 L115.7,242.9 L117.1,242.9 L118.5,242.8 L120.0,242.8 L121.4,242.7 L122.8,242.7 L124.2,242.6 L125.7,242.6 L127.1,242.5 L128.5,242.5 L130.0,242.4 L131.4,242.4 L132.8,242.3 L134.2,242.3 L135.7,242.2 L137.1,242.1 L138.5,242.1 L139.9,242.0 L141.4,242.0 L142.8,241.9 L144.2,241.8 L145.7,241.8 L147.1,241.7 L148.5,241.7 L149.9,241.6 L151.4,241.5 L152.8,241.5 L154.2,241.4 L155.6,241.3 L157.1,241.3 L158.5,241.2 L159.9,241.1 L161.4,241.1 L162.8,241.0 L164.2,240.9 L165.6,240.8 L167.1,240.8 L168.5,240.7 L169.9,240.6 L171.3,240.6 L172.8,240.5 L174.2,240.4 L175.6,240.3 L177.1,240.2 L178.5,240.2 L179.9,240.1 L181.3,240.0 L182.8,239.9 L184.2,239.8 L185.6,239.7 L187.0,239.6 L188.5,239.6 L189.9,239.5 L191.3,239.4 L192.8,239.3 L194.2,239.2 L195.6,239.1 L197.0,239.0 L198.5,238.9 L199.9,238.8 L201.3,238.7 L202.8,238.6 L204.2,238.5 L205.6,238.4 L207.0,238.3 L208.5,238.2 L209.9,238.1 L211.3,238.0 L212.7,237.8 L214.2,237.7 L215.6,237.6 L217.0,237.5 L218.5,237.4 L219.9,237.3 L221.3,237.1 L222.7,237.0 L224.2,236.9 L225.6,236.8 L227.0,236.6 L228.4,236.5 L229.9,236.4 L231.3,236.2 L232.7,236.1 L234.2,235.9 L235.6,235.8 L237.0,235.7 L238.4,235.5 L239.9,235.4 L241.3,235.2 L242.7,235.1 L244.1,234.9 L245.6,234.7 L247.0,234.6 L248.4,234.4 L249.9,234.2 L251.3,234.1 L252.7,233.9 L254.1,233.7 L255.6,233.6 L257.0,233.4 L258.4,233.2 L259.8,233.0 L261.3,232.8 L262.7,232.6 L264.1,232.4 L265.6,232.2 L267.0,232.0 L268.4,231.8 L269.8,231.6 L271.3,231.4 L272.7,231.1 L274.1,230.9 L275.5,230.7 L277.0,230.5 L278.4,230.2 L279.8,230.0 L281.3,229.7 L282.7,229.5 L284.1,229.2 L285.5,229.0 L287.0,228.7 L288.4,228.4 L289.8,228.2 L291.3,227.9 L292.7,227.6 L294.1,227.3 L295.5,227.0 L297.0,226.7 L298.4,226.4 L299.8,226.1 L301.2,225.7 L302.7,225.4 L304.1,225.1 L305.5,224.7 L307.0,224.4 L308.4,224.0 L309.8,223.7 L311.2,223.3 L312.7,222.9 L314.1,222.5 L315.5,222.1 L316.9,221.7 L318.4,221.3 L319.8,220.9 L321.2,220.4 L322.7,220.0 L324.1,219.5 L325.5,219.1 L326.9,218.6 L328.4,218.1 L329.8,217.6 L331.2,217.1 L332.6,216.5 L334.1,216.0 L335.5,215.5 L336.9,214.9 L338.4,214.3 L339.8,213.7 L341.2,213.1 L342.6,212.5 L344.1,211.8 L345.5,211.2 L346.9,210.5 L348.3,209.8 L349.8,209.1 L351.2,208.4 L352.6,207.6 L354.1,206.8 L355.5,206.0 L356.9,205.2 L358.3,204.4 L359.8,203.5 L361.2,202.6 L362.6,201.7 L364.0,200.8 L365.5,199.8 L366.9,198.8 L368.3,197.8 L369.8,196.7 L371.2,195.6 L372.6,194.5 L374.0,193.3 L375.5,192.1 L376.9,190.9 L378.3,189.6 L379.8,188.3 L381.2,186.9 L382.6,185.5 L384.0,184.0 L385.5,182.5 L386.9,181.0 L388.3,179.3 L389.7,177.7 L391.2,175.9 L392.6,174.1 L394.0,172.3 L395.5,170.3 L396.9,168.3 L398.3,166.2 L399.7,164.0 L401.2,161.8 L402.6,159.4 L404.0,157.0 L405.4,154.4 L406.9,151.8 L408.3,149.0 L409.7,146.1 L411.2,143.1 L412.6,140.0 L414.0,136.7 L415.4,133.3 L416.9,129.7 L418.3,125.9 L419.7,122.0 L421.1,117.8 L422.6,113.5 L424.0,108.9 L425.4,104.1 L426.9,99.1 L428.3,93.8 L429.7,88.2 L431.1,82.3 L432.6,76.1 L434.0,69.5 L435.4,62.5 L436.8,55.2 L438.3,47.3 L439.5,40.0" fill="none" stroke="#e8553a" stroke-width="2.5"/>
<line x1="88.0" y1="58.0" x2="114.0" y2="58.0" stroke="#15803d" stroke-width="2.5"/>
<text x="120" y="63" text-anchor="start" fill="#15803d" font-weight="bold">chaining: 1 + α</text>
<line x1="88.0" y1="80.0" x2="114.0" y2="80.0" stroke="#2a3bd1" stroke-width="2.5"/>
<text x="120" y="85" text-anchor="start" fill="#2a3bd1" font-weight="bold">uniform hashing: 1/(1 − α)</text>
<line x1="88.0" y1="102.0" x2="114.0" y2="102.0" stroke="#e8553a" stroke-width="2.5"/>
<text x="120" y="107" text-anchor="start" fill="#e8553a" font-weight="bold">linear probing: ½(1 + 1/(1 − α)²)</text>
<line x1="400.0" y1="40" x2="400.0" y2="255" stroke="#64748b" stroke-dasharray="4 4"/>
<text x="88" y="129" text-anchor="start" fill="#64748b">dashed line α = 0.75: 1.75, 4 and 8.5 probes</text>
</g></svg>
```

### Worked example 3: comparing at α = 0.75

A table of 1000 slots holds 750 keys.

| Scheme | Unsuccessful | Successful |
|---|---|---|
| chaining (comparisons) | $\alpha = 0.75$ | $1 + \alpha/2 \approx 1.375$ |
| open addressing, uniform hashing | $\le 1/(1 - 0.75) = 4$ | $\le \frac{1}{0.75}\ln 4 \approx 1.85$ |
| linear probing (Knuth) | $\frac12(1 + 16) = 8.5$ | $\frac12(1 + 4) = 2.5$ |

This is why real open-addressed tables **rehash** (allocate a table about twice as big and reinsert everything) once $\alpha$ passes a threshold like 0.5 to 0.75. A rehash costs $\Theta(n)$, but doubling makes it rare enough that insertion stays $O(1)$ amortised, the same argument as for dynamic arrays in [arrays, stacks, queues and lists](/lessons/arrays-stacks-queues-lists).

## Probability questions

Under simple uniform hashing, with $n$ keys and $m$ slots:

- **Expected number of colliding pairs**: each of the $\binom{n}{2}$ pairs collides with probability $1/m$, so $\binom{n}{2}/m$. For 10 keys in 100 slots, $45/100 = 0.45$.
- **Probability of no collision at all**: $\prod_{i=0}^{n-1}\left(1 - \frac{i}{m}\right)$. For 10 keys in 100 slots, about **0.628**, so a collision happens more than a third of the time even at $\alpha = 0.1$.
- **Probability that a given slot stays empty**: $(1 - 1/m)^n$, so the expected number of empty slots is $m(1 - 1/m)^n \approx m e^{-\alpha}$. 10 keys in 10 slots leave about $10 \times 0.9^{10} \approx 3.49$ slots empty.
- **Expected number of keys in a slot**: $\alpha$, by linearity, whatever the other slots hold.

### Worked example 4: where does the next key land?

A linear-probing table has $m = 10$ slots, with slots 2, 3, 4 and 7 filled and the rest empty. A new key's hash value is uniform over 0 to 9. What is the probability that it ends up in slot 5?

1. A key lands in slot 5 if it hashes to 5, or hashes into the run 2, 3, 4 and slides down to the first free slot, which is 5.
2. Hash values 2, 3, 4, 5 all give slot 5: probability $4/10 = $ **0.4**.
3. Likewise slot 8 receives hash values 7 and 8 ($0.2$), and slots 0, 1, 6 and 9 receive one value each ($0.1$ each). The six probabilities add to 1, as they must.

This is primary clustering in numbers: the slot just after a run is four times as likely to be filled as an isolated slot, and filling it makes the run longer still.

## Shortcuts and traps

- **Chaining allows $\alpha > 1$**; open addressing needs $\alpha \le 1$, and in practice well below.
- **Count what the question counts.** "Probes" usually includes the final probe that finds the key or the empty slot; "comparisons" with keys may not count probing an empty slot. Unsuccessful search in chaining is "$1 + \alpha$" if hashing counts, "$\alpha$" if only key comparisons do.
- **Linear probing traces**: watch for wrap-around from slot $m - 1$ to slot 0.
- **Quadratic probing** is guaranteed to find a slot only when $m$ is prime and the table is under half full.
- **Double hashing**: $h_2(k) = 0$ would probe one slot forever; $\gcd(h_2(k), m) > 1$ visits only part of the table.
- **Deletion in open addressing** needs tombstones; in chaining it is an ordinary list deletion.
- **"Which order of insertion could give this table?"** With linear probing, a key sitting away from its home slot means every slot from its home up to its position was already full when it arrived. Use that to order the keys.
- **Worst case** for any hash table is $\Theta(n)$ per operation; $O(1)$ is an expected or average figure under an assumption about the hash function.
- **Division method**: avoid $m$ a power of 2 or 10 when the low digits of keys are patterned.

## Test yourself

<details><summary>1. Keys 12, 18, 13, 2, 3, 23, 5 and 15 go into a table of size 10 with h(k) = k mod 10 and linear probing. What is the final table?</summary>

12 → 2, 18 → 8, 13 → 3, 2 → 2, 3 full, 4 free: slot 4. 3 → 3, 4, 5: slot 5. 23 → 3, 4, 5, 6: slot 6. 5 → 5, 6, 7: slot 7. 15 → 5, 6, 7, 8, 9: slot 9. Table, slots 0 to 9: **empty, empty, 12, 13, 2, 3, 23, 5, 18, 15**.
</details>

<details><summary>2. A chained hash table has 100 slots and holds 300 keys. Under simple uniform hashing, what is the expected number of key comparisons for a successful search?</summary>

$1 + \frac{n - 1}{2m} = 1 + \frac{299}{200} = $ **2.495**, roughly $1 + \alpha/2 = 2.5$.
</details>

<details><summary>3. In an open-addressed table under uniform hashing, what is the largest load factor that keeps the expected number of probes for an unsuccessful search at most 5?</summary>

$1/(1 - \alpha) \le 5$ gives $\alpha \le$ **0.8**.
</details>

<details><summary>4. 20 keys are hashed into 50 slots. What is the expected number of pairs of keys that collide, and the expected number of empty slots?</summary>

Pairs: $\binom{20}{2}/50 = 190/50 = $ **3.8**. Empty slots: $50 \times (49/50)^{20} \approx$ **33.4**.
</details>

<details><summary>5. With m = 13 and double hashing h(k, i) = (k mod 13 + i times h2(k)) mod 13, which of these second functions are safe: h2(k) = k mod 13, h2(k) = 1 + (k mod 11), h2(k) = 2 times (k mod 6)?</summary>

Only **$1 + (k \bmod 11)$**. It takes values 1 to 11, never 0, and every value is coprime to the prime 13. $k \bmod 13$ is 0 for multiples of 13, which would probe one slot forever; $2(k \bmod 6)$ is 0 when $k$ is a multiple of 6.
</details>

<details><summary>6. A linear-probing table of size 8 has keys in slots 0, 1, 5 and 6. With a uniform hash value, what is the probability that the next key goes into slot 2? Into slot 7?</summary>

Slot 2 receives hash values 0, 1 and 2: **3/8**. Slot 7 receives 5, 6 and 7: **3/8**. Slots 3 and 4 get $1/8$ each, and the total is 1.
</details>

<details><summary>7. Why is it wrong to delete a key from a linear-probing table by marking its slot empty? Give a two-key example.</summary>

Take $m = 10$, $h(k) = k \bmod 10$: insert 5 (slot 5) and then 15 (collides, goes to slot 6). Delete 5 by emptying slot 5. A search for 15 starts at slot 5, sees it empty and stops: **15 is lost** though it is still in slot 6. A tombstone in slot 5 would let the search continue.
</details>
