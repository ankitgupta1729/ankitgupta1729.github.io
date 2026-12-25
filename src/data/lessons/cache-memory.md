---
slug: cache-memory
title: Cache memory, mapping and the memory hierarchy
subject: Computer architecture
unit: Memory hierarchy
exams: gate, iiith
level: Exam level
summary: Why a small, fast memory next to the processor makes a slow main memory feel fast, how an address is split into tag, index and offset, how the three mapping schemes differ, and how to work out hit ratios and access times step by step.
refs:
  - NPTEL: Computer Architecture and Organization (IIT Kharagpur) | https://nptel.ac.in/courses/106105163
  - MIT OpenCourseWare 6.004: Computation Structures | https://ocw.mit.edu/courses/6-004-computation-structures-spring-2017/
  - Ulrich Drepper, What Every Programmer Should Know About Memory | https://people.freebsd.org/~lstewart/articles/cpumemory.pdf
  - Wikipedia: CPU cache | https://en.wikipedia.org/wiki/CPU_cache
  - Wikipedia: Cache placement policies | https://en.wikipedia.org/wiki/Cache_placement_policies
sims:
  - computer | Inside a computer in 3D
---

## The problem: the processor is hungry, memory is slow

A modern processor can do an operation in well under a nanosecond, but fetching a value from main memory (DRAM) takes around 60 to 100 nanoseconds. Without help, the processor would spend almost all its time waiting.

The fix is a **cache**: a small, very fast memory close to the processor that keeps copies of the data it is likely to need soon. It works because programs are predictable in two ways:

- **Temporal locality:** something used now will probably be used again soon (a loop counter, a variable in a loop).
- **Spatial locality:** something next to what was just used will probably be used soon (the next element of an array, the next instruction).

So when the processor asks for one byte, the cache fetches a whole **block** (or *line*) of neighbouring bytes, typically 64, betting that the rest will be wanted too.

```figure The memory hierarchy: each level is bigger, slower and cheaper per byte than the one above it.
<svg viewBox="0 0 560 250" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Pyramid from registers at the top through L1, L2, L3 cache and main memory to SSD and disk">
<g font-family="sans-serif" font-size="13" text-anchor="middle">
<polygon points="280,15 320,55 240,55" fill="#2a3bd1"/><text x="280" y="48" fill="#fff" font-weight="bold">Reg</text>
<polygon points="240,58 320,58 352,92 208,92" fill="#3b4fd8"/><text x="280" y="80" fill="#fff">L1 cache</text>
<polygon points="208,95 352,95 386,130 174,130" fill="#5b6be0"/><text x="280" y="117" fill="#fff">L2 cache</text>
<polygon points="174,133 386,133 420,168 140,168" fill="#7c88ea"/><text x="280" y="155" fill="#fff">L3 cache</text>
<polygon points="140,171 420,171 455,206 105,206" fill="#e8553a"/><text x="280" y="193" fill="#fff">Main memory (DRAM)</text>
<polygon points="105,209 455,209 490,244 70,244" fill="#c2410c"/><text x="280" y="231" fill="#fff">SSD / disk</text>
<g text-anchor="start" fill="#1b2160" font-size="12"><text x="335" y="40">~0.3 ns, bytes</text><text x="365" y="80">~1 ns, 32–64 KB</text><text x="398" y="117">~4 ns, ~1 MB</text><text x="432" y="155">~15 ns, tens of MB</text><text x="465" y="193">~80 ns, GBs</text></g>
<text x="40" y="232" font-size="12" text-anchor="start" fill="#1b2160">~0.1 ms</text>
</g></svg>
```

## Measuring how well it works

When the processor asks for data:

- a **hit** means it's in the cache: fast;
- a **miss** means it isn't: the block must be fetched from the level below, which costs the **miss penalty**.

The **hit ratio** $h$ is the fraction of accesses that hit. The **average memory access time** is

$$\text{AMAT} = \text{hit time} + (1 - h) \times \text{miss penalty}.$$

For example, a 1 ns cache with a 95% hit ratio in front of a 100 ns memory: AMAT $= 1 + 0.05 \times 100 = 6$ ns, sixteen times better than going to memory every time.

Exam questions sometimes use a different convention, where a miss costs the memory time *only* (the cache and memory are searched at the same time, "simultaneous access"):

$$T_{avg} = h \cdot t_c + (1 - h) \cdot t_m.$$

Read the question for which one it means. With the numbers above that gives $0.95 \times 1 + 0.05 \times 100 = 5.95$ ns.

## Where does a block go? Splitting the address

Memory is divided into blocks of $B$ bytes, and the cache into **lines** that each hold one block. To find a byte, the address is cut into three fields:

- **offset**: which byte inside the block, $\log_2 B$ bits;
- **index**: which line (or set) of the cache to look in;
- **tag**: the remaining high bits, stored with the line so we can tell *which* block is sitting there.

```figure A 32-bit address for a direct-mapped cache of 1024 lines with 64-byte blocks: 6 offset bits, 10 index bits, 16 tag bits.
<svg viewBox="0 0 560 120" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Address split into tag, index and offset">
<g font-family="sans-serif" font-size="15" text-anchor="middle">
<rect x="20" y="30" width="260" height="46" fill="#dfe5ff" stroke="#2a3bd1" stroke-width="2"/><text x="150" y="59" font-weight="bold" fill="#1b2160">tag: 16 bits</text>
<rect x="280" y="30" width="163" height="46" fill="#ffd7cc" stroke="#e8553a" stroke-width="2"/><text x="361" y="59" font-weight="bold" fill="#7c2d12">index: 10 bits</text>
<rect x="443" y="30" width="97" height="46" fill="#dcfce7" stroke="#15803d" stroke-width="2"/><text x="491" y="59" font-weight="bold" fill="#14532d">offset: 6</text>
<text x="150" y="100" font-size="12" fill="#55608f">is it the right block?</text><text x="361" y="100" font-size="12" fill="#55608f">which line to look in</text><text x="491" y="100" font-size="12" fill="#55608f">which byte</text>
<text x="20" y="22" font-size="12" text-anchor="start" fill="#55608f">bit 31</text><text x="540" y="22" font-size="12" text-anchor="end" fill="#55608f">bit 0</text>
</g></svg>
```

## The three mapping schemes

### Direct-mapped

Each block can go in **exactly one** line: line $=$ block number mod (number of lines). It's simple and fast, but two blocks that map to the same line keep throwing each other out (**conflict misses**), even if the rest of the cache is empty.

- index bits $= \log_2(\text{number of lines})$
- tag bits $= \text{address bits} - \text{index bits} - \text{offset bits}$

### Fully associative

A block can go in **any** line. There is no index field; the whole block number is the tag, and every line's tag is compared at once. No conflict misses, but the hardware (one comparator per line) is expensive, so it is only used for small caches such as TLBs.

### k-way set-associative

The middle ground: lines are grouped into **sets** of $k$, and a block can go in any line of **one** set: set $=$ block number mod (number of sets).

- number of sets $= \text{lines} / k$
- index (set) bits $= \log_2(\text{sets})$
- **tag bits** $= \text{address bits} - \log_2(\text{sets}) - \text{offset bits}$
- comparators needed $= k$, and an extra $k$-to-1 multiplexer chooses the matching line.

Direct-mapped is just 1-way set-associative, and fully associative is "one set with all the lines".

Now try them yourself. The default sequence makes blocks 0 and 8 collide in a 4-line direct-mapped cache. Switch to 2-way and to fully associative and watch the conflict misses disappear:

```widget cache
{"seq":"0 8 0 6 8 0 2 6"}
```

## Replacement and writing

When a set is full, which block leaves? **LRU** (least recently used) is the usual exam answer; **FIFO** and random are alternatives. (Direct-mapped caches have no choice to make.)

When the processor **writes**:

- **Write-through:** update the cache and memory together. Simple, but every write goes to memory (a write buffer helps).
- **Write-back:** update only the cache and mark the line **dirty**; write it to memory only when it is evicted. Fewer memory writes, which is why most real caches use it.
- On a write miss, **write-allocate** brings the block into the cache first; **no-write-allocate** writes straight to memory.

## The three Cs of misses

- **Compulsory (cold):** the first access to a block always misses.
- **Capacity:** the cache is simply too small for everything the program is using.
- **Conflict:** too many blocks map to the same set (none in a fully associative cache).

Bigger blocks reduce compulsory misses (more spatial locality) but, past a point, increase conflict misses and the miss penalty. More associativity reduces conflict misses but makes each access a little slower.

## A complete worked example

A 32-bit byte-addressed machine has a 16 KB, 4-way set-associative cache with 32-byte blocks. Find the tag, set and offset bits, and the total tag storage.

1. Offset bits: $\log_2 32 = 5$.
2. Lines: $16\text{ KB} / 32 = 2^{14} / 2^5 = 2^9 = 512$.
3. Sets: $512 / 4 = 128 = 2^7$, so **7 set bits**.
4. Tag bits: $32 - 7 - 5 = $ **20**.
5. Tag storage: $512 \text{ lines} \times 20 = 10{,}240$ bits. (Add a valid bit per line, and a dirty bit for write-back, if the question asks.)

## Test yourself

<details><summary>1. A direct-mapped cache has 256 lines of 16 bytes on a machine with 24-bit addresses. How many tag bits?</summary>

Offset $= 4$, index $= 8$, tag $= 24 - 8 - 4 = $ **12**.
</details>

<details><summary>2. In a 4-line direct-mapped cache, starting empty, how many misses does the block sequence 0, 4, 0, 4 cause? And with 2-way set associativity?</summary>

Direct-mapped: 0 and 4 both map to line 0 and keep evicting each other: **4 misses**. 2-way with 2 sets: both map to set 0 but can sit together: **2 misses** (the first time each). Try it in the simulator.
</details>

<details><summary>3. Hit time 2 ns, miss penalty 50 ns, hit ratio 0.9. What is the AMAT?</summary>

$2 + 0.1 \times 50 = $ **7 ns**.
</details>

<details><summary>4. Changing a cache from 2-way to 4-way, keeping size and block size fixed, changes the tag by how many bits?</summary>

The number of sets halves, so one fewer set bit and **one more tag bit**.
</details>
