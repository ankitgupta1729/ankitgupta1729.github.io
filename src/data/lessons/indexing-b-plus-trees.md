---
slug: indexing-b-plus-trees
title: File organisation, indexing, B trees and B+ trees
subject: Databases
unit: Databases
exams: gate, iiith
level: Beginner to exam level
summary: Count how many disk blocks a search really reads, tell dense, sparse, primary, clustering and secondary indexes apart, work out the order of a B or B+ tree from the block size, insert and delete keys by hand, and answer every kind of height and key-count numerical.
refs:
  - CMU 15-445/645: Database Systems (free lectures) | https://15445.courses.cs.cmu.edu/
  - NPTEL: Database Management System (IIT Kharagpur) | https://nptel.ac.in/courses/106105175
  - Wikipedia: B+ tree | https://en.wikipedia.org/wiki/B%2B_tree
  - Wikipedia: B-tree | https://en.wikipedia.org/wiki/B-tree
  - Wikipedia: Database index | https://en.wikipedia.org/wiki/Database_index
---

## One roll number among sixty thousand

A university keeps 60,000 student records on disk, one record per student, 150 bytes each. The disk does not hand out bytes. It hands out **blocks** (pages), here 2,048 bytes each, and reading one block costs a few milliseconds on a hard disk, which is millions of processor cycles. Once a block is in memory, searching inside it is almost free.

So the only cost that matters in this lesson is:

> **Cost of a query = number of disk blocks read.** Work inside a block in memory is treated as free.

How many blocks must we read to find the student with roll number 41,207? It depends entirely on how the file is laid out and what extra structures sit beside it. That is what file organisation and indexing are about. By the end you will see the answer drop from about 2,300 block reads to 3.

## How records sit in blocks

### Blocking factor

If a record does not cross a block boundary (**unspanned** organisation, the default in exam questions), a block holds

$$\text{bfr} = \left\lfloor \frac{B}{R} \right\rfloor$$

records, where $B$ is the block size and $R$ the record size. For our file, $\lfloor 2048/150 \rfloor = 13$ records per block, with $2048 - 13 \times 150 = 98$ bytes wasted in each block. The file needs

$$b = \left\lceil \frac{r}{\text{bfr}} \right\rceil = \left\lceil \frac{60000}{13} \right\rceil = 4616 \text{ blocks}.$$

In a **spanned** organisation a record may start in one block and finish in the next, so nothing is wasted, but reading one record can cost two blocks. Use unspanned unless the question says otherwise.

### Three ways to arrange the file

- **Heap (unordered) file.** New records go at the end. Inserting is cheap, but finding a record means a **linear scan**: on average $b/2$ blocks if the key exists, all $b$ blocks if it doesn't. Here that is 2,308 blocks on average.
- **Sorted (sequential) file.** Records are kept in order of one field, the **ordering field**. Now a **binary search over blocks** works: $\lceil \log_2 b \rceil = \lceil \log_2 4616 \rceil = 13$ block reads. The price: insertions and deletions must keep the order, which usually means overflow blocks and periodic reorganisation.
- **Hashed file.** A hash function on the key picks a **bucket** (one or a few blocks). A lookup by key costs about one block read, plus more if the bucket has overflowed into a chain. But hashing gives no help with range queries such as "roll numbers from 41,000 to 41,500", because neighbouring keys land in unrelated buckets.

Thirteen reads is far better than 2,308, but we can do much better, and we can do it for fields the file is not sorted on.

## Indexes: a small sorted file that points into the big one

An **index** is a separate file of entries $\langle$key, pointer$\rangle$, kept sorted by key. Because an entry is much smaller than a record, many more entries fit in a block, so the index is far shorter than the file. We binary-search the short index and then read one data block.

### Dense and sparse

- A **dense** index has an entry for **every record** (every search-key value that occurs).
- A **sparse** index has entries for **only some** records, usually one per data block: the first key in each block (the **block anchor**).

A sparse index only works if the data file is **sorted on the index key**: you find the last anchor that is not larger than your key, and the record, if it exists, must be in that block.

```figure The same sorted file with two indexes. The sparse index (left) stores only the first key of each block; the dense index (right) has an entry for every record.
<svg viewBox="0 0 560 320" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Left: a sparse index with three entries 101, 104 and 107 pointing to the first record of each of three data blocks. Right: a dense index with nine entries, one pointing to each record.">
<rect width="560" height="320" fill="#f7f8fe"/>
<g font-family="sans-serif" font-size="14" fill="#1b2160">
<text x="140" y="26" text-anchor="middle" font-weight="bold">Sparse: one entry per block</text>
<text x="420" y="26" text-anchor="middle" font-weight="bold">Dense: one entry per record</text>
<text x="60" y="52" text-anchor="middle" fill="#55608f" font-size="13">index</text>
<text x="200" y="52" text-anchor="middle" fill="#55608f" font-size="13">data blocks</text>
<text x="330" y="52" text-anchor="middle" fill="#55608f" font-size="13">index</text>
<text x="470" y="52" text-anchor="middle" fill="#55608f" font-size="13">data blocks</text>
<g stroke="#2a3bd1" stroke-width="1.5" fill="#dfe5ff">
<rect x="30" y="62" width="60" height="22"/><rect x="30" y="142" width="60" height="22"/><rect x="30" y="222" width="60" height="22"/>
</g>
<g text-anchor="middle"><text x="60" y="78">101</text><text x="60" y="158">104</text><text x="60" y="238">107</text></g>
<g stroke="#1b2160" stroke-width="1.5" fill="#fff">
<rect x="150" y="62" width="100" height="66"/><rect x="150" y="142" width="100" height="66"/><rect x="150" y="222" width="100" height="66"/>
<rect x="420" y="62" width="100" height="66"/><rect x="420" y="142" width="100" height="66"/><rect x="420" y="222" width="100" height="66"/>
</g>
<g stroke="#c9d2ff" stroke-width="1"><line x1="150" y1="84" x2="250" y2="84"/><line x1="150" y1="106" x2="250" y2="106"/><line x1="150" y1="164" x2="250" y2="164"/><line x1="150" y1="186" x2="250" y2="186"/><line x1="150" y1="244" x2="250" y2="244"/><line x1="150" y1="266" x2="250" y2="266"/><line x1="420" y1="84" x2="520" y2="84"/><line x1="420" y1="106" x2="520" y2="106"/><line x1="420" y1="164" x2="520" y2="164"/><line x1="420" y1="186" x2="520" y2="186"/><line x1="420" y1="244" x2="520" y2="244"/><line x1="420" y1="266" x2="520" y2="266"/></g>
<g text-anchor="middle" font-size="13"><text x="200" y="78">101 Asha</text><text x="200" y="100">102 Ravi</text><text x="200" y="122">103 Meera</text><text x="200" y="158">104 Kabir</text><text x="200" y="180">105 Divya</text><text x="200" y="202">106 Arjun</text><text x="200" y="238">107 Sana</text><text x="200" y="260">108 Vikram</text><text x="200" y="282">109 Neha</text>
<text x="470" y="78">101 Asha</text><text x="470" y="100">102 Ravi</text><text x="470" y="122">103 Meera</text><text x="470" y="158">104 Kabir</text><text x="470" y="180">105 Divya</text><text x="470" y="202">106 Arjun</text><text x="470" y="238">107 Sana</text><text x="470" y="260">108 Vikram</text><text x="470" y="282">109 Neha</text></g>
<g stroke="#e8553a" stroke-width="2"><line x1="90" y1="73" x2="144" y2="73"/><line x1="90" y1="153" x2="144" y2="153"/><line x1="90" y1="233" x2="144" y2="233"/></g>
<g fill="#e8553a"><polygon points="144,68 152,73 144,78"/><polygon points="144,148 152,153 144,158"/><polygon points="144,228 152,233 144,238"/></g>
<g stroke="#2a3bd1" stroke-width="1.5" fill="#dfe5ff">
<rect x="300" y="62" width="60" height="22"/><rect x="300" y="84" width="60" height="22"/><rect x="300" y="106" width="60" height="22"/><rect x="300" y="142" width="60" height="22"/><rect x="300" y="164" width="60" height="22"/><rect x="300" y="186" width="60" height="22"/><rect x="300" y="222" width="60" height="22"/><rect x="300" y="244" width="60" height="22"/><rect x="300" y="266" width="60" height="22"/>
</g>
<g text-anchor="middle" font-size="13"><text x="330" y="78">101</text><text x="330" y="100">102</text><text x="330" y="122">103</text><text x="330" y="158">104</text><text x="330" y="180">105</text><text x="330" y="202">106</text><text x="330" y="238">107</text><text x="330" y="260">108</text><text x="330" y="282">109</text></g>
<g stroke="#15803d" stroke-width="1.5"><line x1="360" y1="73" x2="414" y2="73"/><line x1="360" y1="95" x2="414" y2="95"/><line x1="360" y1="117" x2="414" y2="117"/><line x1="360" y1="153" x2="414" y2="153"/><line x1="360" y1="175" x2="414" y2="175"/><line x1="360" y1="197" x2="414" y2="197"/><line x1="360" y1="233" x2="414" y2="233"/><line x1="360" y1="255" x2="414" y2="255"/><line x1="360" y1="277" x2="414" y2="277"/></g>
<g fill="#15803d"><polygon points="414,69 421,73 414,77"/><polygon points="414,91 421,95 414,99"/><polygon points="414,113 421,117 414,121"/><polygon points="414,149 421,153 414,157"/><polygon points="414,171 421,175 414,179"/><polygon points="414,193 421,197 414,201"/><polygon points="414,229 421,233 414,237"/><polygon points="414,251 421,255 414,259"/><polygon points="414,273 421,277 414,281"/></g>
<text x="20" y="310" font-size="13" fill="#55608f">To find 105 with the sparse index: last anchor not above 105 is 104, so read that block.</text>
</g></svg>
```

### Primary, clustering and secondary

These three names describe which field the index is on, relative to how the file is sorted.

| Index | Built on | Dense or sparse | Entries |
|---|---|---|---|
| **Primary** | the ordering field, which is a key (unique) | sparse | one per data block |
| **Clustering** | the ordering field, which is not unique (say, dept) | sparse | one per distinct value |
| **Secondary** | any non-ordering field, key or not | dense | one per record (for a key) |

A file can have **at most one** primary or clustering index, because it can be physically sorted in only one way. It can have **many** secondary indexes. A secondary index on a non-key field (many records per value) usually adds a level of indirection: each index entry points to a block of record pointers, one for each matching record.

### Worked example: the sixty-thousand-student file

The file is sorted on roll number. A roll number takes 10 bytes and a block pointer 6 bytes.

**Primary index on roll number.**

1. Entry size $= 10 + 6 = 16$ bytes, so $\text{bfr}_i = \lfloor 2048/16 \rfloor = 128$ entries per index block.
2. Sparse: one entry per data block, so 4,616 entries, filling $\lceil 4616/128 \rceil = 37$ index blocks.
3. Binary search on the index: $\lceil \log_2 37 \rceil = 6$ reads, then 1 data block: **7 block reads**, against 13 without the index.

**Secondary index on email** (26-byte field, 6-byte pointer, file not sorted on it).

1. Entry size 32 bytes, so 64 entries per block.
2. Dense: 60,000 entries, filling $\lceil 60000/64 \rceil = 938$ blocks.
3. Binary search: $\lceil \log_2 938 \rceil = 10$ reads, plus 1 data block: **11 block reads**. Without the index the only option is a linear scan: 2,308 reads on average.

### Multilevel indexes

The index is itself a sorted file, so why binary-search it? Put a sparse index on the index. Each level shrinks by the index blocking factor, which is called the **fan-out** $f_o$:

- primary index: 37 blocks; second level: $\lceil 37/128 \rceil = 1$ block. Two index levels plus the data block: **3 reads**.
- email index: 938 blocks; second level $\lceil 938/64 \rceil = 15$ blocks; third level 1 block. **4 reads**.

In general the number of levels is $\lceil \log_{f_o} (\text{first-level entries}) \rceil$, and the search costs that plus one data block. Fan-out 128 instead of 2 is why the cost falls from $\log_2$ to $\log_{128}$.

A static multilevel index has one weakness: inserting into a full index block forces entries to shift through every block after it. The **B tree** and **B+ tree** are multilevel indexes that stay balanced as keys are inserted and deleted, by leaving room in each node and splitting or merging nodes locally.

## B trees and B+ trees: the structure

Every node of the tree is one disk block. A node has room for at most $p$ child pointers; $p$ is the **order** of the tree.

### B tree of order p

- Each node holds up to $p - 1$ keys and up to $p$ tree pointers. **Every key carries its data (record) pointer**, wherever the key sits, root included.
- Keys in a node are sorted, and the subtree between keys $k_i$ and $k_{i+1}$ holds only keys strictly between them.
- Every node except the root has at least $\lceil p/2 \rceil$ children (so at least $\lceil p/2 \rceil - 1$ keys). The root has at least 2 children unless it is a leaf.
- All leaves are at the same depth. That is the "balanced" in balanced tree.

### B+ tree of order p

The B+ tree changes one design choice: **all data pointers live in the leaves**.

- **Internal nodes** hold only keys and tree pointers: up to $p$ pointers and $p - 1$ keys. They are just signposts.
- **Leaves** hold every key, each with its record pointer, plus one extra pointer to the **next leaf**. So the leaves, read left to right, form a sorted linked list of all keys.
- A key may appear twice: once in a leaf, and again as a signpost in some internal node.
- The occupancy rules are as for the B tree: internal nodes other than the root have at least $\lceil p/2 \rceil$ children; leaves are at least half full.

```figure A B+ tree of order 4 (at most 3 keys per node) holding the keys 1, 3, 5, 6, 7, 8, 9, 10, 11 and 12. Internal nodes only direct the search; every key is in a leaf, and the leaves are chained left to right for range scans.
<svg viewBox="0 0 560 290" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Root with key 9; two internal nodes with keys 5 and 7, and key 11; five leaves 1 3, 5 6, 7 8, 9 10 and 11 12 linked by arrows from left to right">
<rect width="560" height="290" fill="#f7f8fe"/>
<g font-family="sans-serif" font-size="15" fill="#1b2160" text-anchor="middle">
<g stroke="#64748b" stroke-width="1.5">
<line x1="281" y1="60" x2="165" y2="110"/><line x1="311" y1="60" x2="427" y2="110"/>
<line x1="135" y1="140" x2="60" y2="200"/><line x1="165" y1="140" x2="165" y2="200"/><line x1="195" y1="140" x2="270" y2="200"/>
<line x1="412" y1="140" x2="375" y2="200"/><line x1="442" y1="140" x2="480" y2="200"/>
</g>
<rect x="281" y="30" width="30" height="30" fill="#2a3bd1"/><text x="296" y="51" fill="#fff" font-weight="bold">9</text>
<rect x="135" y="110" width="30" height="30" fill="#5b6be0" stroke="#fff"/><rect x="165" y="110" width="30" height="30" fill="#5b6be0" stroke="#fff"/><text x="150" y="131" fill="#fff" font-weight="bold">5</text><text x="180" y="131" fill="#fff" font-weight="bold">7</text>
<rect x="412" y="110" width="30" height="30" fill="#5b6be0"/><text x="427" y="131" fill="#fff" font-weight="bold">11</text>
<g fill="#dcfce7" stroke="#15803d" stroke-width="1.5">
<rect x="30" y="200" width="30" height="30"/><rect x="60" y="200" width="30" height="30"/>
<rect x="135" y="200" width="30" height="30"/><rect x="165" y="200" width="30" height="30"/>
<rect x="240" y="200" width="30" height="30"/><rect x="270" y="200" width="30" height="30"/>
<rect x="345" y="200" width="30" height="30"/><rect x="375" y="200" width="30" height="30"/>
<rect x="450" y="200" width="30" height="30"/><rect x="480" y="200" width="30" height="30"/>
</g>
<text x="45" y="221">1</text><text x="75" y="221">3</text><text x="150" y="221">5</text><text x="180" y="221">6</text><text x="255" y="221">7</text><text x="285" y="221">8</text><text x="360" y="221">9</text><text x="390" y="221">10</text><text x="465" y="221">11</text><text x="495" y="221">12</text>
<g stroke="#e8553a" stroke-width="2"><line x1="90" y1="215" x2="128" y2="215"/><line x1="195" y1="215" x2="233" y2="215"/><line x1="300" y1="215" x2="338" y2="215"/><line x1="405" y1="215" x2="443" y2="215"/></g>
<g fill="#e8553a"><polygon points="127,210 135,215 127,220"/><polygon points="232,210 240,215 232,220"/><polygon points="337,210 345,215 337,220"/><polygon points="442,210 450,215 442,220"/></g>
<g font-size="13" fill="#55608f" text-anchor="start"><text x="330" y="50">root</text><text x="205" y="130">internal: keys only</text><text x="455" y="130">internal</text></g>
<text x="280" y="258" font-size="13" fill="#55608f">leaves: every key with its record pointer, chained in order</text>
<text x="280" y="278" font-size="13" fill="#55608f">search for 8: 8 &lt; 9 go left, 7 ≤ 8 go right of 7, find 8 in the leaf</text>
</g></svg>
```

### Why databases prefer the B+ tree

1. **Bigger fan-out.** Internal nodes carry no data pointers, so more keys fit in a block, the tree is shorter, and every search reads fewer blocks.
2. **Range queries.** Find the first key with one root-to-leaf walk, then follow the leaf chain. In a B tree you would have to wander up and down the tree.
3. **Predictable cost.** Every search ends at a leaf, so every search costs exactly the height. (In a B tree a lucky search can stop at the root; on average this saves little, because most keys are near the bottom.)

## Working out the order from the block size

This is the most common numerical. Write down what one node must hold, and make it fit in a block of $B$ bytes. Let $K$ be the key size, $P$ a block (tree) pointer and $P_r$ a record (data) pointer.

| Node | What it holds | Inequality |
|---|---|---|
| B tree node | $p$ tree pointers, $p-1$ keys, $p-1$ record pointers | $pP + (p-1)(K + P_r) \le B$ |
| B+ internal node | $p$ tree pointers, $p-1$ keys | $pP + (p-1)K \le B$ |
| B+ leaf | $n$ keys with record pointers, 1 next-leaf pointer | $n(K + P_r) + P \le B$ |

Take the largest whole number that satisfies each.

### Worked example: a 4 KB page

$B = 4096$, $K = 16$, $P = 8$, $P_r = 10$ bytes.

1. **B+ internal node:** $8p + 16(p-1) \le 4096$, so $24p \le 4112$, $p \le 171.3$: **order 171** (uses 4,088 bytes).
2. **B+ leaf:** $26n + 8 \le 4096$, so $n \le 157.2$: **157 keys per leaf**.
3. **B tree node, same page:** $8p + 26(p - 1) \le 4096$, so $34p \le 4122$: **order 121**. The record pointers in every node cost the B tree a third of its fan-out.

Now index one million records with this B+ tree, packed full:

1. Leaves: $\lceil 10^6 / 157 \rceil = 6370$.
2. Level above: $\lceil 6370/171 \rceil = 38$ nodes.
3. Level above that: $\lceil 38/171 \rceil = 1$, the root.

Three levels, so a lookup reads 3 index blocks and 1 data block: **4 block reads** for a million records. The plot shows how slowly this grows.

```figure Block reads to find one record among n records (log scale). A binary search on a sorted file (20 records per block) grows with log₂ n; a full B+ tree of order 171 with 157 keys per leaf grows with log₁₇₁ n, and stays at 6 reads even for a billion records.
<svg viewBox="0 0 560 290" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Step plot: binary search climbs from 6 to 26 block reads as n goes from a thousand to a billion, while the B plus tree climbs only from 3 to 6">
<rect width="560" height="290" fill="#f7f8fe"/>
<g font-family="sans-serif" font-size="13" fill="#1b2160">
<g stroke="#dde3f6" stroke-width="1"><line x1="70" y1="205" x2="530" y2="205"/><line x1="70" y1="170" x2="530" y2="170"/><line x1="70" y1="135" x2="530" y2="135"/><line x1="70" y1="100" x2="530" y2="100"/><line x1="70" y1="65" x2="530" y2="65"/><line x1="70" y1="30" x2="530" y2="30"/></g>
<line x1="70" y1="240" x2="530" y2="240" stroke="#1b2160" stroke-width="1.5"/><line x1="70" y1="30" x2="70" y2="240" stroke="#1b2160" stroke-width="1.5"/>
<g text-anchor="end"><text x="62" y="244">0</text><text x="62" y="209">5</text><text x="62" y="174">10</text><text x="62" y="139">15</text><text x="62" y="104">20</text><text x="62" y="69">25</text><text x="62" y="34">30</text></g>
<g text-anchor="middle"><text x="70" y="258">10³</text><text x="146.7" y="258">10⁴</text><text x="223.3" y="258">10⁵</text><text x="300" y="258">10⁶</text><text x="376.7" y="258">10⁷</text><text x="453.3" y="258">10⁸</text><text x="530" y="258">10⁹</text></g>
<text x="300" y="280" text-anchor="middle">number of records n</text>
<text x="16" y="140" transform="rotate(-90 16 140)" text-anchor="middle">block reads</text>
<polyline fill="none" stroke="#e8553a" stroke-width="2.5" points="70.0,198.0 78.3,198.0 78.3,191.0 101.4,191.0 101.4,184.0 124.4,184.0 124.4,177.0 147.6,177.0 147.6,170.0 170.6,170.0 170.6,163.0 193.7,163.0 193.7,156.0 216.7,156.0 216.7,149.0 239.9,149.0 239.9,142.0 262.9,142.0 262.9,135.0 286.0,135.0 286.0,128.0 309.0,128.0 309.0,121.0 332.2,121.0 332.2,114.0 355.2,114.0 355.2,107.0 378.4,107.0 378.4,100.0 401.4,100.0 401.4,93.0 424.5,93.0 424.5,86.0 447.5,86.0 447.5,79.0 470.7,79.0 470.7,72.0 493.7,72.0 493.7,65.0 516.8,65.0 516.8,58.0 530.0,58.0"/>
<polyline fill="none" stroke="#2a3bd1" stroke-width="3" points="70.0,219.0 179.6,219.0 179.6,212.0 350.8,212.0 350.8,205.0 522.0,205.0 522.0,198.0 530.0,198.0"/>
<text x="330" y="96" fill="#e8553a" font-weight="bold" text-anchor="end">binary search on sorted file</text>
<text x="330" y="196" fill="#2a3bd1" font-weight="bold">B+ tree (index levels + 1)</text>
</g></svg>
```

## Inserting into a B+ tree

The rule is: go down to the right leaf and put the key there. If the leaf overflows, **split** it and send a key up. If the parent overflows, split that too. Splits can travel all the way to the root; when the root splits, a new root appears and the tree grows **one level taller, at the top**. That is why all leaves always stay at the same depth.

Conventions differ slightly between books on which half gets the extra key. We use: an overflowing leaf with $n$ keys keeps the first $\lceil n/2 \rceil$ and moves the rest to a new right leaf; the **first key of the new leaf is copied** up. An overflowing internal node sends its **middle key up** (moved, not copied), keeping the keys on either side. GATE questions usually state their convention; follow it if they do.

### Worked example: order 4, keys 8, 5, 1, 7, 3, 12, 9, 6, 10, 11

Order 4 means at most 3 keys in any node. Brackets show nodes; a vertical bar separates levels.

1. Insert 8, 5, 1: one leaf [1 5 8]. It is the root.
2. Insert 7: [1 5 7 8] has 4 keys, too many. Split into [1 5] and [7 8]; copy 7 up into a new root. Tree: root [7] | leaves [1 5] [7 8].
3. Insert 3: [1 3 5]. Insert 12: [7 8 12]. No splits.
4. Insert 9: [7 8 9 12] splits into [7 8] and [9 12]; copy 9 up. Root [7 9] | [1 3 5] [7 8] [9 12].
5. Insert 6: [1 3 5 6] splits into [1 3] and [5 6]; copy 5 up. Root [5 7 9] | [1 3] [5 6] [7 8] [9 12]. The root is now full.
6. Insert 10: [9 10 12]. No split.
7. Insert 11: [9 10 11 12] splits into [9 10] and [11 12]; 11 goes up. The root would become [5 7 9 11], too many, so it splits: [5 7] stays left, **9 moves up** into a new root, [11] goes right.

The result is the tree in the figure above: root [9] | [5 7] [11] | [1 3] [5 6] [7 8] [9 10] [11 12]. Notice 9 now appears only in the root and in a leaf, never in the level between: the middle key of an internal split moves, it is not copied.

**Inserting into a B tree** is the same idea, with one difference: when a node splits, the middle key **moves** up (it is not copied), because a B tree stores each key exactly once.

## Deleting from a B+ tree

Remove the key from its leaf. If the leaf still has at least its minimum (for order 4, $\lceil 3/2 \rceil = 2$ keys), stop. Otherwise the leaf has **underflowed**, and there are two repairs:

- **Borrow (redistribute):** if a sibling under the same parent has more than the minimum, move one key across and fix the separator key in the parent.
- **Merge:** if the siblings are at the minimum, join the leaf with a sibling and delete the separator (and the extra pointer) from the parent. The parent loses a key, so it may underflow in turn, and the repair climbs the tree. If the root ends up with one child, that child becomes the root: the tree gets **one level shorter, at the top**.

### Worked example: borrowing

Take the tree as it stood after step 6 above: root [5 7 9] with leaves [1 3] [5 6] [7 8] [9 10 12]. Delete 8.

1. Leaf [7 8] becomes [7]: one key, below the minimum of 2.
2. Left sibling [5 6] has exactly 2 keys, so it cannot lend. Right sibling [9 10 12] has 3, so it lends its smallest key, 9.
3. The leaves become [7 9] and [10 12], and the separator between them in the root changes from 9 to 10.

Result: root [5 7 10] | [1 3] [5 6] [7 9] [10 12].

### Worked example: merging all the way up

Start from the full tree in the figure: root [9] | [5 7] [11] | [1 3] [5 6] [7 8] [9 10] [11 12].

1. **Delete 6.** Leaf [5] underflows. Its left sibling [1 3] is at the minimum, so merge: [1 3 5]. The separator 5 leaves the parent, which becomes [7]: one key, still legal for an internal node of order 4 (it needs 2 children, and has them).
2. **Delete 12.** Leaf [11] underflows; its left sibling [9 10] is at the minimum, so merge into [9 10 11]. The separator 11 leaves the parent [11], which is now **empty**, with a single child: an internal underflow.
3. That internal node's left sibling [7] has only one key, so they merge too, pulling the root's key 9 down between them: [7 9]. The root is now empty with one child, so [7 9] becomes the new root.

Result: root [7 9] | [1 3 5] [7 8] [9 10 11]. The tree went from three levels to two.

4. **Delete 1.** Leaf [1 3 5] becomes [3 5], which still has 2 keys, so nothing else changes.

One detail surprises students: after a deletion, a separator in an internal node may be a key that no longer exists anywhere in the leaves (delete 7 from this last tree and the root still says 7). That is fine. A separator only has to divide the keys correctly, and 7 still does.

## Height numericals: the most and fewest keys

Count **levels** (a single root that is also a leaf has 1 level). For a B+ tree of order $p$ with $L$ levels, where a leaf holds at most $p - 1$ keys:

- **Most keys:** every node full. The root and internal nodes have $p$ children, so there are $p^{L-1}$ leaves, each with $p - 1$ keys:
$$N_{max} = p^{L-1}(p - 1).$$
- **Fewest keys:** the root has 2 children, every other internal node $\lceil p/2 \rceil$, and every leaf its minimum $\lceil (p-1)/2 \rceil$ keys:
$$N_{min} = 2 \left\lceil \tfrac{p}{2} \right\rceil^{L-2} \left\lceil \tfrac{p-1}{2} \right\rceil \quad (L \ge 2).$$

For a **B tree** of order $p$ with $L$ levels, with $t = \lceil p/2 \rceil$ the minimum number of children:

- **Most keys:** $1 + p + p^2 + \dots + p^{L-1}$ nodes, each with $p - 1$ keys, which telescopes to $N_{max} = p^L - 1$.
- **Fewest keys:** the root has 1 key and 2 children; below it there are $2, 2t, 2t^2, \dots, 2t^{L-2}$ nodes, each with $t - 1$ keys. Summing, $N_{min} = 1 + 2(t-1)\frac{t^{L-1} - 1}{t - 1} = 2t^{L-1} - 1$.

Turned around, these give the range of possible heights for $n$ keys: the **minimum** height is the smallest $L$ with $N_{max}(L) \ge n$, and the **maximum** height is the largest $L$ with $N_{min}(L) \le n$.

### Worked examples

**Easy.** B+ tree of order 4, 3 levels. Most keys: $4^2 \times 3 = $ **48**. Fewest: $2 \times 2 \times 2 = $ **8** (the root's 2 children each have 2 children, giving 4 leaves of 2 keys).

**Medium.** The 4 KB B+ tree above (internal order 171, leaves of up to 157 keys), 3 levels. Most keys: $171^2 \times 157 = $ **4,590,837**. Fewest: $2 \times 86 \times 79 = $ **13,588**. Watch that the leaf capacity (157) and internal order (171) differ here, so the formulas use each in its own place.

**Exam level.** A B tree of order 5 holds 1,000 keys. What are the fewest and most levels it can have?

1. Fewest levels: need $5^L - 1 \ge 1000$. $5^4 - 1 = 624$ is too small; $5^5 - 1 = 3124$ is enough. **5 levels**.
2. Most levels: $t = \lceil 5/2 \rceil = 3$, need $2 \cdot 3^{L-1} - 1 \le 1000$. $L = 6$ gives $2 \cdot 243 - 1 = 485$, fine; $L = 7$ gives $1457$, too many keys for such a sparse tree. **6 levels**.

The tables these indexes sit on come from [the ER model](/lessons/er-model) and [normal forms](/lessons/normal-forms); the queries they speed up are in [relational algebra and SQL](/lessons/relational-algebra-and-sql); and what happens when many users update the same index at once is the subject of [transactions and concurrency control](/lessons/transactions-and-concurrency).

## Shortcuts and traps

- **Read the definition of "order".** This lesson (and most GATE papers) uses the maximum number of children. Some books use the minimum degree $t$ (CLRS), and others use $d$ where a node has between $d$ and $2d$ keys. The same tree can be "order 4", "minimum degree 2" or "order 2" in three books.
- **Leaf order is not internal order.** In a B+ tree the leaf holds (key, record pointer) pairs plus one next-leaf pointer. Compute it separately; it is usually a little smaller than the internal order.
- **Block pointer or record pointer?** Internal nodes use block pointers; data pointers may be record pointers (block plus offset), which are bigger. Use the sizes the question gives for each.
- **Levels or height?** Some questions count edges (a lone root has height 0). Add or subtract one at the end, never in the middle.
- **Access count = index levels + 1** for the data block. For a B+ tree the "+1" is extra; for a B tree whose question says data sits in the nodes, there is no extra read.
- **Sparse needs sorted.** A secondary index is always dense, because the file is not sorted on its field.
- **At most one** primary or clustering index per file; any number of secondary indexes.
- **Splits grow the tree at the root; merges shrink it at the root.** Leaves never change depth.
- **Floors and ceilings.** Blocking factors use floor (a partial record doesn't fit). Counts of blocks and levels use ceiling (a partial block still costs a block).

## Test yourself

<details><summary>1. A file has 10,000 records of 120 bytes on 1,024-byte blocks, unspanned. How many blocks does it use?</summary>

$\text{bfr} = \lfloor 1024/120 \rfloor = 8$, so $\lceil 10000/8 \rceil = $ **1,250 blocks**.
</details>

<details><summary>2. Block size 512 bytes, key 10 bytes, block pointer 6 bytes, record pointer 8 bytes. Find the order of a B+ tree internal node and the number of keys a leaf can hold.</summary>

Internal: $6p + 10(p-1) \le 512$ gives $16p \le 522$, so $p = $ **32** (502 bytes used). Leaf: $18n + 6 \le 512$ gives $n \le 28.1$, so **28 keys** (510 bytes used).
</details>

<details><summary>3. What is the largest number of keys a B+ tree of order 5 can hold in 3 levels, if a leaf holds at most 4 keys?</summary>

$5^2$ leaves of 4 keys each: **100 keys**.
</details>

<details><summary>4. Insert 10, 20, 30, 40, 50 into an empty B+ tree of order 3 (at most 2 keys per node), splitting a full leaf so the left half keeps the extra key. What is the final root?</summary>

[10 20 30] splits into [10 20] and [30], with 30 copied up. Then 40 gives [30 40]. Then 50 gives [30 40 50], which splits into [30 40] and [50], with 50 copied up. The root is **[30 50]** with leaves [10 20] [30 40] [50].
</details>

<details><summary>5. Why can a secondary index not be sparse?</summary>

A sparse entry says "the key you want, if it exists, is in this block or after it, before the next anchor". That only holds if the file is sorted on that field. A secondary index is on a field the file is not sorted on, so matching records can be anywhere, and **every record needs its own entry**.
</details>

<details><summary>6. A B tree of order 7 has 4 levels. What are the fewest and the most keys it can hold?</summary>

Most: $7^4 - 1 = $ **2,400**. Fewest: $t = \lceil 7/2 \rceil = 4$, so $2 \cdot 4^3 - 1 = $ **127**.
</details>

<details><summary>7. In the sixty-thousand-student example, how many block reads does a two-level primary index need, and why not binary search the index instead?</summary>

The first level has 37 blocks and the second 1 block, so **3 reads** (2 index, 1 data). Binary search on the 37 index blocks would cost 6 reads plus the data block, 7 in all. A second level replaces $\log_2$ by $\log_{128}$.
</details>
