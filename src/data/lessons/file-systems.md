---
slug: file-systems
title: File systems: allocation, inodes, free space, directories and journaling
subject: Operating systems
unit: Operating systems
exams: gate, iiith
level: Beginner to exam level
summary: How an operating system turns a disk of numbered blocks into named files and folders: contiguous, linked, FAT and indexed allocation, the Unix inode and how to compute the largest file it allows, free-space bitmaps and lists, directory structures and links, and how journaling keeps the disk consistent after a crash.
refs:
  - OSTEP: Operating Systems, Three Easy Pieces (free book), file system implementation | https://pages.cs.wisc.edu/~remzi/OSTEP/file-implementation.pdf
  - OSTEP: crash consistency, fsck and journaling | https://pages.cs.wisc.edu/~remzi/OSTEP/file-journaling.pdf
  - NPTEL: Operating System Fundamentals (IIT Kharagpur) | https://nptel.ac.in/courses/106105214
  - Wikipedia: Inode pointer structure | https://en.wikipedia.org/wiki/Inode_pointer_structure
  - Wikipedia: Journaling file system | https://en.wikipedia.org/wiki/Journaling_file_system
sims:
  - computer | Inside a computer in 3D (find the storage card)
---

## A disk is just numbered boxes

To the hardware, a disk or SSD is nothing but a long row of **blocks**, each a few kilobytes, numbered 0, 1, 2, … up to a few hundred million. There are no names, no folders, no "file" anywhere. Yet you type `cat ~/notes/physics.txt` and the right bytes appear.

The **file system** is the bookkeeping that makes this work. It must answer four questions:

1. Which blocks hold the data of this file, and in what order? (**allocation**)
2. Which blocks are free for new data? (**free-space management**)
3. How does a name like `notes/physics.txt` lead to the file? (**directories**)
4. What if the power fails halfway through an update? (**consistency** and **journaling**)

Think of a library with numbered shelves. The books are files, the catalogue cards say which shelves each book is spread over, a list says which shelves are empty, and the catalogue drawers are directories. The rest of this lesson builds each of these.

## Files, and what the OS keeps about them

A **file** is a named sequence of bytes with **attributes**: size, owner, permissions, timestamps (created, modified, accessed) and the location of its data. On Unix, all attributes except the name live in an **inode** (index node); the name lives in a directory entry that points to the inode number.

When a process calls `open()`, the OS finds the inode once, copies it into memory, and adds an entry to a **system-wide open-file table**; each process gets a small integer **file descriptor** pointing to that entry, which also holds the current **offset**. After that, `read()` and `write()` work from memory without searching the directory again. That is why `open` is the expensive call.

Files are read either **sequentially** (from the start, the common case) or by **direct (random) access** (jump to byte $n$). The allocation method decides how cheap direct access is.

## Allocating blocks to files

```figure Three ways to lay a five-block file on disk. Contiguous: one run starting at block 4. Linked: each block names the next. Indexed: index block 2 lists the five data blocks in order.
<svg viewBox="0 0 560 330" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Contiguous, linked and indexed allocation of the same five-block file shown on rows of numbered disk blocks">
<rect width="560" height="330" fill="#f7f8fe"/>
<defs><marker id="fa" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 z" fill="#e8553a"/></marker></defs>
<g font-family="sans-serif" font-size="13" fill="#1b2160" text-anchor="middle">
<text x="21" y="22" text-anchor="start" font-weight="bold">contiguous</text><text x="539" y="22" text-anchor="end" font-size="12" fill="#64748b">directory entry: start 4, length 5</text>
<rect x="21" y="32" width="37" height="32" fill="#fff" stroke="#64748b"/>
<rect x="58" y="32" width="37" height="32" fill="#fff" stroke="#64748b"/>
<rect x="95" y="32" width="37" height="32" fill="#fff" stroke="#64748b"/>
<rect x="132" y="32" width="37" height="32" fill="#fff" stroke="#64748b"/>
<rect x="169" y="32" width="37" height="32" fill="#2a3bd1" stroke="#2a3bd1"/>
<rect x="206" y="32" width="37" height="32" fill="#2a3bd1" stroke="#2a3bd1"/>
<rect x="243" y="32" width="37" height="32" fill="#2a3bd1" stroke="#2a3bd1"/>
<rect x="280" y="32" width="37" height="32" fill="#2a3bd1" stroke="#2a3bd1"/>
<rect x="317" y="32" width="37" height="32" fill="#2a3bd1" stroke="#2a3bd1"/>
<rect x="354" y="32" width="37" height="32" fill="#fff" stroke="#64748b"/>
<rect x="391" y="32" width="37" height="32" fill="#fff" stroke="#64748b"/>
<rect x="428" y="32" width="37" height="32" fill="#fff" stroke="#64748b"/>
<rect x="465" y="32" width="37" height="32" fill="#fff" stroke="#64748b"/>
<rect x="502" y="32" width="37" height="32" fill="#fff" stroke="#64748b"/>
<text x="187.5" y="53" fill="#fff" font-size="12">f0</text>
<text x="224.5" y="53" fill="#fff" font-size="12">f1</text>
<text x="261.5" y="53" fill="#fff" font-size="12">f2</text>
<text x="298.5" y="53" fill="#fff" font-size="12">f3</text>
<text x="335.5" y="53" fill="#fff" font-size="12">f4</text>
<text x="39.5" y="78" font-size="11" fill="#64748b">0</text>
<text x="76.5" y="78" font-size="11" fill="#64748b">1</text>
<text x="113.5" y="78" font-size="11" fill="#64748b">2</text>
<text x="150.5" y="78" font-size="11" fill="#64748b">3</text>
<text x="187.5" y="78" font-size="11" fill="#64748b">4</text>
<text x="224.5" y="78" font-size="11" fill="#64748b">5</text>
<text x="261.5" y="78" font-size="11" fill="#64748b">6</text>
<text x="298.5" y="78" font-size="11" fill="#64748b">7</text>
<text x="335.5" y="78" font-size="11" fill="#64748b">8</text>
<text x="372.5" y="78" font-size="11" fill="#64748b">9</text>
<text x="409.5" y="78" font-size="11" fill="#64748b">10</text>
<text x="446.5" y="78" font-size="11" fill="#64748b">11</text>
<text x="483.5" y="78" font-size="11" fill="#64748b">12</text>
<text x="520.5" y="78" font-size="11" fill="#64748b">13</text>
<text x="21" y="112" text-anchor="start" font-weight="bold">linked</text><text x="539" y="112" text-anchor="end" font-size="12" fill="#64748b">directory entry: first 1, last 12</text>
<rect x="21" y="150" width="37" height="32" fill="#fff" stroke="#64748b"/>
<rect x="58" y="150" width="37" height="32" fill="#15803d" stroke="#15803d"/>
<rect x="95" y="150" width="37" height="32" fill="#fff" stroke="#64748b"/>
<rect x="132" y="150" width="37" height="32" fill="#fff" stroke="#64748b"/>
<rect x="169" y="150" width="37" height="32" fill="#15803d" stroke="#15803d"/>
<rect x="206" y="150" width="37" height="32" fill="#fff" stroke="#64748b"/>
<rect x="243" y="150" width="37" height="32" fill="#fff" stroke="#64748b"/>
<rect x="280" y="150" width="37" height="32" fill="#15803d" stroke="#15803d"/>
<rect x="317" y="150" width="37" height="32" fill="#fff" stroke="#64748b"/>
<rect x="354" y="150" width="37" height="32" fill="#fff" stroke="#64748b"/>
<rect x="391" y="150" width="37" height="32" fill="#15803d" stroke="#15803d"/>
<rect x="428" y="150" width="37" height="32" fill="#fff" stroke="#64748b"/>
<rect x="465" y="150" width="37" height="32" fill="#15803d" stroke="#15803d"/>
<rect x="502" y="150" width="37" height="32" fill="#fff" stroke="#64748b"/>
<text x="76.5" y="171" fill="#fff" font-size="12">f0</text>
<text x="187.5" y="171" fill="#fff" font-size="12">f1</text>
<text x="298.5" y="171" fill="#fff" font-size="12">f2</text>
<text x="409.5" y="171" fill="#fff" font-size="12">f3</text>
<text x="483.5" y="171" fill="#fff" font-size="12">f4</text>
<text x="39.5" y="196" font-size="11" fill="#64748b">0</text>
<text x="76.5" y="196" font-size="11" fill="#64748b">1</text>
<text x="113.5" y="196" font-size="11" fill="#64748b">2</text>
<text x="150.5" y="196" font-size="11" fill="#64748b">3</text>
<text x="187.5" y="196" font-size="11" fill="#64748b">4</text>
<text x="224.5" y="196" font-size="11" fill="#64748b">5</text>
<text x="261.5" y="196" font-size="11" fill="#64748b">6</text>
<text x="298.5" y="196" font-size="11" fill="#64748b">7</text>
<text x="335.5" y="196" font-size="11" fill="#64748b">8</text>
<text x="372.5" y="196" font-size="11" fill="#64748b">9</text>
<text x="409.5" y="196" font-size="11" fill="#64748b">10</text>
<text x="446.5" y="196" font-size="11" fill="#64748b">11</text>
<text x="483.5" y="196" font-size="11" fill="#64748b">12</text>
<text x="520.5" y="196" font-size="11" fill="#64748b">13</text>
<path d="M76.5 150 Q132.0 124 187.5 148" stroke="#e8553a" stroke-width="2" fill="none" marker-end="url(#fa)"/>
<path d="M187.5 150 Q243.0 124 298.5 148" stroke="#e8553a" stroke-width="2" fill="none" marker-end="url(#fa)"/>
<path d="M298.5 150 Q354.0 124 409.5 148" stroke="#e8553a" stroke-width="2" fill="none" marker-end="url(#fa)"/>
<path d="M409.5 150 Q446.5 124 483.5 148" stroke="#e8553a" stroke-width="2" fill="none" marker-end="url(#fa)"/>
<text x="21" y="232" text-anchor="start" font-weight="bold">indexed</text><text x="539" y="232" text-anchor="end" font-size="12" fill="#64748b">directory entry: index block 2</text>
<rect x="21" y="272" width="37" height="32" fill="#fff" stroke="#64748b"/>
<rect x="58" y="272" width="37" height="32" fill="#fff" stroke="#64748b"/>
<rect x="95" y="272" width="37" height="32" fill="#b7791f" stroke="#b7791f"/>
<rect x="132" y="272" width="37" height="32" fill="#7c3aed" stroke="#7c3aed"/>
<rect x="169" y="272" width="37" height="32" fill="#fff" stroke="#64748b"/>
<rect x="206" y="272" width="37" height="32" fill="#fff" stroke="#64748b"/>
<rect x="243" y="272" width="37" height="32" fill="#7c3aed" stroke="#7c3aed"/>
<rect x="280" y="272" width="37" height="32" fill="#fff" stroke="#64748b"/>
<rect x="317" y="272" width="37" height="32" fill="#fff" stroke="#64748b"/>
<rect x="354" y="272" width="37" height="32" fill="#7c3aed" stroke="#7c3aed"/>
<rect x="391" y="272" width="37" height="32" fill="#7c3aed" stroke="#7c3aed"/>
<rect x="428" y="272" width="37" height="32" fill="#fff" stroke="#64748b"/>
<rect x="465" y="272" width="37" height="32" fill="#fff" stroke="#64748b"/>
<rect x="502" y="272" width="37" height="32" fill="#7c3aed" stroke="#7c3aed"/>
<text x="150.5" y="293" fill="#fff" font-size="12">f0</text>
<text x="261.5" y="293" fill="#fff" font-size="12">f1</text>
<text x="372.5" y="293" fill="#fff" font-size="12">f2</text>
<text x="409.5" y="293" fill="#fff" font-size="12">f3</text>
<text x="520.5" y="293" fill="#fff" font-size="12">f4</text>
<text x="113.5" y="293" fill="#fff" font-size="12">idx</text>
<text x="39.5" y="318" font-size="11" fill="#64748b">0</text>
<text x="76.5" y="318" font-size="11" fill="#64748b">1</text>
<text x="113.5" y="318" font-size="11" fill="#64748b">2</text>
<text x="150.5" y="318" font-size="11" fill="#64748b">3</text>
<text x="187.5" y="318" font-size="11" fill="#64748b">4</text>
<text x="224.5" y="318" font-size="11" fill="#64748b">5</text>
<text x="261.5" y="318" font-size="11" fill="#64748b">6</text>
<text x="298.5" y="318" font-size="11" fill="#64748b">7</text>
<text x="335.5" y="318" font-size="11" fill="#64748b">8</text>
<text x="372.5" y="318" font-size="11" fill="#64748b">9</text>
<text x="409.5" y="318" font-size="11" fill="#64748b">10</text>
<text x="446.5" y="318" font-size="11" fill="#64748b">11</text>
<text x="483.5" y="318" font-size="11" fill="#64748b">12</text>
<text x="520.5" y="318" font-size="11" fill="#64748b">13</text>
<path d="M113.5 272 Q132.0 258 150.5 270" stroke="#b7791f" stroke-width="2" fill="none" marker-end="url(#fa)" stroke-opacity="0.9"/>
<path d="M113.5 272 Q187.5 251 261.5 270" stroke="#b7791f" stroke-width="2" fill="none" marker-end="url(#fa)" stroke-opacity="0.9"/>
<path d="M113.5 272 Q243.0 244 372.5 270" stroke="#b7791f" stroke-width="2" fill="none" marker-end="url(#fa)" stroke-opacity="0.9"/>
<path d="M113.5 272 Q261.5 237 409.5 270" stroke="#b7791f" stroke-width="2" fill="none" marker-end="url(#fa)" stroke-opacity="0.9"/>
<path d="M113.5 272 Q317.0 230 520.5 270" stroke="#b7791f" stroke-width="2" fill="none" marker-end="url(#fa)" stroke-opacity="0.9"/>
</g></svg>
```

### Contiguous allocation

Each file occupies one run of consecutive blocks; the directory stores the start and length.

- **Good:** logical block $k$ is simply at start $+ k$, so direct access costs **one** disk read; sequential reading barely moves the disk head.
- **Bad:** **external fragmentation**. As files come and go, free space breaks into holes too small to use, and a file cannot grow if the next block is taken. Fixes are compaction (slow) or reserving space in advance (wasteful). Still used where files never change, such as CD-ROMs and DVDs.

### Linked allocation

Each block holds a pointer to the next; the directory stores the first (and often the last) block.

- **Good:** no external fragmentation; a file can grow while any block is free.
- **Bad:** direct access is slow: to reach block $k$ you must read the $k$ blocks before it. Every block loses a few bytes to the pointer (with 512-byte blocks and 4-byte pointers, 508 bytes of data per block). One damaged pointer loses the rest of the file.

### FAT: the links moved into a table

The **file allocation table** (MS-DOS, Windows FAT32, most memory cards) keeps all the "next block" pointers in one table at the start of the disk, one entry per block. A file's directory entry gives its first block; `FAT[b]` gives the block after $b$; a special value marks the end. Free blocks are marked 0 in the same table.

Because the table is small enough to cache in memory, following the chain to block $k$ costs memory lookups, not disk reads, and blocks hold full data.

**Worked example.** A 32 GB disk uses FAT32 with 4 KB clusters. How big is the FAT?

Clusters $= 32 \times 2^{30} / 2^{12} = 2^{23} \approx 8.4$ million. Each entry is 4 bytes, so the FAT is $2^{23} \times 4 = 2^{25}$ bytes $= $ **32 MB**. (FAT32 uses only 28 of its 32 bits for the cluster number.)

### Indexed allocation

Each file has an **index block**: an array of the block numbers holding its data, in order. Logical block $k$ is at `index[k]`.

- **Good:** direct access with one extra read (the index block, often cached); no external fragmentation.
- **Bad:** a tiny file still needs a whole index block, and one index block limits the file size. Big files need either a **linked** chain of index blocks, a **multilevel** index (an index of indexes), or a **combined** scheme, which is what Unix does.

| Method | Direct access to block $k$ | External fragmentation | Growth |
|---|---|---|---|
| Contiguous | 1 read | yes | hard |
| Linked | $k + 1$ reads | no | easy |
| FAT (table cached) | 1 read | no | easy |
| Indexed | 2 reads (1 if index cached) | no | up to index size |

## The Unix inode and the largest possible file

The classic Unix inode (as in ext2 and ext3) holds the attributes plus 15 block pointers:

- **12 direct** pointers, each to a data block;
- **1 single indirect** pointer, to a block full of pointers to data blocks;
- **1 double indirect** pointer, to a block of pointers to single-indirect blocks;
- **1 triple indirect** pointer, one more level.

```figure A classic Unix inode. Small files use only the direct pointers, so they cost no extra reads; each level of indirection multiplies the reach by the number of pointers that fit in a block.
<svg viewBox="0 0 560 290" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Inode with 12 direct pointers to data blocks and single, double and triple indirect pointers leading through pointer blocks to data blocks">
<rect width="560" height="290" fill="#f7f8fe"/>
<g font-family="sans-serif" font-size="13" fill="#1b2160" text-anchor="middle">
<rect x="20" y="20" width="130" height="250" rx="6" fill="#fff" stroke="#1b2160" stroke-width="2"/><text x="85" y="40" font-weight="bold">inode</text>
<text x="85" y="62" font-size="12" fill="#64748b">mode, owner, size,</text><text x="85" y="78" font-size="12" fill="#64748b">times, link count</text>
<rect x="34" y="90" width="102" height="60" fill="#dfe5ff" stroke="#2a3bd1"/><text x="85" y="116">12 direct</text><text x="85" y="134" font-size="12">pointers</text>
<rect x="34" y="160" width="102" height="30" fill="#dcfce7" stroke="#15803d"/><text x="85" y="180" font-size="12">single indirect</text>
<rect x="34" y="196" width="102" height="30" fill="#fde68a" stroke="#b7791f"/><text x="85" y="216" font-size="12">double indirect</text>
<rect x="34" y="232" width="102" height="30" fill="#ffd7cc" stroke="#e8553a"/><text x="85" y="252" font-size="12">triple indirect</text>
<g fill="#2a3bd1"><rect x="470" y="30" width="34" height="22"/><rect x="510" y="30" width="34" height="22"/><rect x="470" y="58" width="34" height="22"/><rect x="510" y="58" width="34" height="22"/></g>
<text x="507" y="96" font-size="12" fill="#2a3bd1">12 data blocks</text>
<line x1="136" y1="110" x2="466" y2="44" stroke="#2a3bd1" stroke-width="1.5"/><line x1="136" y1="130" x2="466" y2="70" stroke="#2a3bd1" stroke-width="1.5"/>
<rect x="220" y="150" width="60" height="40" fill="#dcfce7" stroke="#15803d"/><text x="250" y="174" font-size="12">ptrs</text>
<line x1="136" y1="175" x2="220" y2="170" stroke="#15803d" stroke-width="1.5"/>
<g fill="#15803d"><rect x="470" y="110" width="34" height="22"/><rect x="510" y="110" width="34" height="22"/></g><text x="507" y="148" font-size="12" fill="#15803d">P blocks</text>
<line x1="280" y1="165" x2="466" y2="121" stroke="#15803d" stroke-width="1.5"/>
<rect x="220" y="202" width="60" height="40" fill="#fde68a" stroke="#b7791f"/><text x="250" y="226" font-size="12">ptrs</text>
<rect x="320" y="185" width="60" height="40" fill="#fde68a" stroke="#b7791f"/><text x="350" y="209" font-size="12">ptrs</text>
<line x1="136" y1="211" x2="220" y2="218" stroke="#b7791f" stroke-width="1.5"/><line x1="280" y1="215" x2="320" y2="205" stroke="#b7791f" stroke-width="1.5"/>
<g fill="#b7791f"><rect x="470" y="170" width="34" height="22"/><rect x="510" y="170" width="34" height="22"/></g><text x="507" y="208" font-size="12" fill="#b7791f">P² blocks</text>
<line x1="380" y1="200" x2="466" y2="181" stroke="#b7791f" stroke-width="1.5"/>
<rect x="220" y="248" width="40" height="28" fill="#ffd7cc" stroke="#e8553a"/><rect x="290" y="248" width="40" height="28" fill="#ffd7cc" stroke="#e8553a"/><rect x="360" y="248" width="40" height="28" fill="#ffd7cc" stroke="#e8553a"/>
<line x1="136" y1="247" x2="220" y2="260" stroke="#e8553a" stroke-width="1.5"/><line x1="260" y1="262" x2="290" y2="262" stroke="#e8553a" stroke-width="1.5"/><line x1="330" y1="262" x2="360" y2="262" stroke="#e8553a" stroke-width="1.5"/>
<g fill="#e8553a"><rect x="470" y="240" width="34" height="22"/><rect x="510" y="240" width="34" height="22"/></g><text x="507" y="278" font-size="12" fill="#e8553a">P³ blocks</text>
<line x1="400" y1="262" x2="466" y2="251" stroke="#e8553a" stroke-width="1.5"/>
<text x="320" y="40" font-size="12" fill="#64748b">P = block size / pointer size</text>
</g></svg>
```

If a block holds $P$ pointers ($P = $ block size / pointer size), the largest file has

$$12 + P + P^2 + P^3 \text{ blocks}.$$

**Worked example 1.** Blocks of 4 KB, pointers of 4 bytes, so $P = 1024$.

$$12 + 1024 + 1024^2 + 1024^3 = 1{,}074{,}791{,}436 \text{ blocks},$$

times 4096 bytes $= 4{,}402{,}345{,}721{,}856$ bytes, about **4 TiB**, almost all of it reached through the triple indirect pointer. (In practice another limit, such as a 32-bit count of sectors in the inode, may cap the size lower; modern ext4 uses **extents**, runs of contiguous blocks, instead of block-by-block pointers.)

**Worked example 2 (GATE style).** Blocks of 1 KB, 4-byte addresses, an inode with 8 direct pointers, one single indirect and one double indirect. Largest file?

$P = 1024/4 = 256$. Blocks $= 8 + 256 + 256^2 = 65{,}800$, so the file can be **65,800 KB** (about 64.3 MB).

**Worked example 3 (which pointer, how many reads).** With 4 KB blocks, 4-byte pointers and 12 direct pointers, how many disk reads does it take to read the byte at offset 5,000,000, if the inode is already in memory?

1. Logical block $= \lfloor 5{,}000{,}000 / 4096 \rfloor = 1220$.
2. Direct pointers cover blocks 0 to 11; single indirect covers 12 to 1035; double indirect starts at 1036.
3. $1220 \ge 1036$, so it is in the double indirect range, at position $1220 - 1036 = 184$: entry 0 of the double indirect block, then entry 184 of that single indirect block.
4. Reads: double indirect block, single indirect block, data block: **3**. (4 if the inode itself must be read too.)

```python
def blocks_reachable(block, ptr, direct=12, levels=3):
    p = block // ptr
    return direct + sum(p ** k for k in range(1, levels + 1))

print(blocks_reachable(4096, 4) * 4096)                  # 4402345721856 bytes
print(blocks_reachable(1024, 4, direct=8, levels=2))     # 65800 blocks of 1 KB

def reads_for_offset(offset, block=4096, ptr=4, direct=12):
    k, p = offset // block, block // ptr
    if k < direct:
        return 1
    k -= direct
    for level in (1, 2, 3):
        if k < p ** level:
            return level + 1       # index blocks on the way, then the data block
        k -= p ** level

print(reads_for_offset(5_000_000))                       # 3
```

## Keeping track of free blocks

### Bit vector (bitmap)

One bit per block: 1 for free, 0 for used (or the reverse, depending on the system). Finding a free block is a scan for the first non-zero word, which processors do quickly, and finding *consecutive* free blocks is easy.

**Worked example.** A 1 TB disk ($2^{40}$ bytes) with 4 KB blocks has $2^{28}$ blocks, so the bitmap is $2^{28}$ bits $= 2^{25}$ bytes $= $ **32 MB**. That fits in memory on a modern machine; on a small embedded device it might not.

### Linked list

Chain the free blocks together, each pointing to the next, and keep a pointer to the first. No space is wasted (the free blocks hold the list themselves), but finding many free blocks means reading many blocks. FAT does this implicitly: free blocks are just entries marked 0.

### Grouping and counting

**Grouping**: the first free block stores the addresses of $n$ free blocks, the last of which stores the next $n$, and so on, so one read yields many free addresses. **Counting**: store (first block, count) pairs for runs of consecutive free blocks, which is compact when free space comes in long runs, as it does with extent-based systems.

## Directories and links

A **directory** maps names to files (on Unix, to inode numbers). It is itself stored as a file.

**Structures:**

- **Single-level**: one directory for everyone. Names collide; unusable with many users.
- **Two-level**: one directory per user. Better, but no grouping inside a user's files.
- **Tree**: directories inside directories, with **absolute paths** (`/home/asha/notes`) and **relative paths** from the current directory (`../notes`). The usual structure.
- **Acyclic graph**: a file or directory can appear in more than one directory, through **links**.
- **General graph**: allowing links to directories can create cycles, which confuse searches and make it hard to know when a file is garbage; systems avoid this by forbidding hard links to directories.

**Hard links and symbolic links.** A **hard link** is a second directory entry pointing to the **same inode**; the inode keeps a **link count**, and the file is deleted only when the count reaches zero (and no process has it open). A **symbolic (soft) link** is a small file containing a **path**; if the target is deleted or moved, the symlink dangles. Hard links cannot cross file systems (inode numbers are only unique within one); symlinks can.

**Implementing a directory.** A **linear list** of entries is simple but makes lookups and duplicate-name checks $O(n)$; a **hash table** (or a B-tree, as in ext4's `htree` and NTFS) gives fast lookups in big directories.

**Worked example (path lookup).** Reading the first block of `/home/asha/notes.txt` with nothing cached, and every directory fitting in one block, takes: root inode, root directory block, `home` inode, `home` directory block, `asha` inode, `asha` directory block, `notes.txt` inode, data block: **8 disk reads**. This is why the OS caches inodes and directory entries, and why `open` does the lookup only once.

## Crashes and journaling

### The problem

Appending one block to a file needs **three** writes: the new data block, the inode (new size and pointer) and the free-space bitmap (block now used). The disk writes them one at a time. If power fails between writes:

| Only this reached the disk | Result |
|---|---|
| data block | no harm, but the write is lost (nothing points to it) |
| inode | inode points to garbage; the bitmap still says the block is free, so it may be given to another file |
| bitmap | block marked used but nothing points to it: a **space leak** |
| inode and bitmap | metadata consistent, but the file contains garbage |
| inode and data | bitmap disagrees: the block could be handed out twice |
| bitmap and data | block used, filled, but no inode points to it: leaked |

### fsck: check everything after the crash

Older systems ran **fsck** (file system check) after an unclean shutdown: scan every inode, every directory and the bitmap, and repair inconsistencies (rebuild the bitmap from the inodes, fix link counts, move orphans to `lost+found`). It works, but it reads the entire disk, which takes hours on a big one, and it cannot know what the user's data should have been.

### Journaling: write down what you are about to do

A **journaling** file system borrows the database idea of a **write-ahead log**. Before touching the real structures, it writes a description of the update to a reserved area, the **journal**:

```figure Journaling an update. The transaction is written to the journal and sealed with a commit block; only then are the blocks written to their real places. After a crash, the system replays committed transactions and ignores uncommitted ones.
<svg viewBox="0 0 560 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Timeline of journaling: transaction begin and blocks written to journal, commit block, checkpoint to final locations, journal space freed; crash before commit means discard, after commit means replay">
<rect width="560" height="240" fill="#f7f8fe"/>
<defs><marker id="ja" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 z" fill="#1b2160"/></marker></defs>
<g font-family="sans-serif" font-size="13" fill="#1b2160" text-anchor="middle">
<line x1="20" y1="120" x2="540" y2="120" stroke="#1b2160" stroke-width="2" marker-end="url(#ja)"/><text x="530" y="140" font-size="12">time</text>
<rect x="30" y="60" width="140" height="44" rx="6" fill="#dfe5ff" stroke="#2a3bd1" stroke-width="2"/><text x="100" y="78">1. journal write</text><text x="100" y="96" font-size="12">TxB, inode, bitmap, data</text>
<rect x="190" y="60" width="100" height="44" rx="6" fill="#15803d"/><text x="240" y="78" fill="#fff">2. commit</text><text x="240" y="96" fill="#fff" font-size="12">TxE block</text>
<rect x="310" y="60" width="120" height="44" rx="6" fill="#fde68a" stroke="#b7791f" stroke-width="2"/><text x="370" y="78">3. checkpoint</text><text x="370" y="96" font-size="12">write to real places</text>
<rect x="450" y="60" width="90" height="44" rx="6" fill="#e2e8f0" stroke="#64748b" stroke-width="2"/><text x="495" y="78">4. free</text><text x="495" y="96" font-size="12">journal space</text>
<line x1="180" y1="40" x2="180" y2="200" stroke="#e8553a" stroke-dasharray="5 4"/>
<text x="100" y="160" fill="#e8553a" font-weight="bold">crash here:</text><text x="100" y="178">transaction incomplete,</text><text x="100" y="196">ignore it; disk unchanged</text>
<text x="390" y="160" fill="#15803d" font-weight="bold">crash here:</text><text x="390" y="178">transaction committed,</text><text x="390" y="196">replay it from the journal</text>
<text x="280" y="225" font-size="12" fill="#64748b">either the whole update happens or none of it does</text>
</g></svg>
```

1. **Journal write**: write a transaction-begin block and the new versions of the inode, bitmap (and in full data journaling, the data) to the journal.
2. **Commit**: once those are safely on disk, write a **commit** block. The transaction now counts as done.
3. **Checkpoint**: write the blocks to their real locations.
4. **Free**: mark the journal space reusable.

After a crash, recovery reads only the journal, not the whole disk: transactions with a commit block are **replayed** (writing the same blocks again is harmless), and those without one are **discarded**. Recovery takes seconds.

Writing everything twice is costly, so most systems journal only **metadata**. Linux ext4's default **ordered** mode writes the data block to its final place *before* committing the metadata transaction, so an inode never points to garbage; the **journal** mode logs data too (safest, slowest), and **writeback** mode orders nothing (fastest, can expose stale data after a crash). NTFS, XFS and APFS also journal metadata or use related techniques.

Two other designs avoid in-place updates entirely: **copy-on-write** file systems (ZFS, Btrfs) write new versions of changed blocks elsewhere and switch one root pointer at the end, and **log-structured** file systems write everything sequentially to a log.

## Shortcuts and traps

- **Pointers per block $P$ = block size / pointer size.** 1 KB blocks with 4-byte pointers give 256, not 1024.
- **Max file size $= (\text{direct} + P + P^2 + P^3) \times$ block size.** Watch how many direct pointers and which indirect levels the question gives.
- **Count reads level by level**: direct 1, single indirect 2, double 3, triple 4 (plus the inode if it is not in memory).
- **Linked allocation: block $k$ needs $k+1$ reads**, counting from block 0, and each block loses pointer bytes.
- **FAT size = number of clusters × entry size.** Bitmap size = number of blocks bits; convert to bytes by dividing by 8.
- **Contiguous allocation suffers external fragmentation; indexed and linked do not** (all suffer internal fragmentation in the last block).
- **Hard link: same inode, link count up. Soft link: separate file holding a path.** Deleting the original breaks only the soft link.
- **Journal replay is safe because writes are idempotent**; uncommitted transactions are simply dropped.
- **Ordered mode writes data before committing metadata**; that is what stops an inode from pointing to garbage.

## Test yourself

<details><summary>1. Blocks are 2 KB and pointers 4 bytes. An inode has 10 direct pointers, one single indirect and one double indirect. What is the largest file?</summary>

$P = 2048 / 4 = 512$. Blocks $= 10 + 512 + 512^2 = 262{,}666$. Size $= 262{,}666 \times 2$ KB $= $ **525,332 KB** (about 513 MB).
</details>

<details><summary>2. A file uses linked allocation with 1 KB blocks. How many disk reads does it take to read its 50th block (block 49, counting from 0)?</summary>

Each block must be read to find the next: **50 reads**.
</details>

<details><summary>3. A 500 GB disk (500 x 2^30 bytes) uses 4 KB blocks. How big is its free-space bitmap?</summary>

Blocks $= 500 \times 2^{30} / 2^{12} = 500 \times 2^{18} = 131{,}072{,}000$. Bits $=$ that many; bytes $= 131{,}072{,}000 / 8 = 16{,}384{,}000$, which is **15.625 MB** ($500 \times 2^{15}$ bytes).
</details>

<details><summary>4. With 4 KB blocks, 4-byte pointers and 12 direct pointers, which pointer leads to the byte at offset 100,000?</summary>

Block $\lfloor 100{,}000 / 4096 \rfloor = 24$. Blocks 0 to 11 are direct, so block 24 is entry $24 - 12 = 12$ of the **single indirect** block.
</details>

<details><summary>5. A file has a hard link and a symbolic link pointing to it. The original name is deleted. What happens to each link?</summary>

The **hard link still works**: it names the same inode, whose link count drops from 2 to 1, so the data stays. The **symbolic link dangles**: it holds the deleted path, which no longer exists.
</details>

<details><summary>6. A system crashes after the commit block of a transaction reaches the journal but before the checkpoint. What does recovery do?</summary>

It **replays** the transaction: writes the logged blocks to their real locations. Since the commit block is there, the update counts as done.
</details>

<details><summary>7. Why is FAT better than plain linked allocation for direct access, even though both use chains of next-block pointers?</summary>

In FAT the chain lives in one table that can be cached in memory, so following it to block $k$ costs memory lookups and only **one** disk read for the data. Plain linked allocation stores each pointer inside its data block, so it needs $k+1$ disk reads.
</details>
