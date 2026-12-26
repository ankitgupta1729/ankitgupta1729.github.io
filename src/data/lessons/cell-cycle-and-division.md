---
slug: cell-cycle-and-division
title: The cell cycle, mitosis and meiosis
subject: Biology
unit: Cells, genes and evolution
exams: neet, iiser-nest
level: Class 11 to NEET level
summary: How one cell becomes two, phase by phase; how meiosis halves the chromosome number and shuffles genes; and how to track chromosome number and DNA content through every stage, which is what most exam questions on this chapter test.
refs:
  - NCERT Biology Class 11, Chapter 10: Cell Cycle and Cell Division | https://ncert.nic.in/textbook.php?kebo1=0-19
  - OpenStax Biology 2e, Chapter 10: Cell Reproduction | https://openstax.org/books/biology-2e/pages/10-introduction
  - OpenStax Biology 2e, Chapter 11: Meiosis and Sexual Reproduction | https://openstax.org/books/biology-2e/pages/11-introduction
  - Wikipedia: Cell cycle | https://en.wikipedia.org/wiki/Cell_cycle
sims:
  - cell | The animal cell and its centrioles in 3D
---

## From one cell to tens of trillions

You began as a single fertilised egg. One published estimate (Bianconi and colleagues, 2013) puts an adult human body at about $3.7 \times 10^{13}$ cells. If every cell simply doubled, how many rounds would that take?

$$2^{n} = 3.7 \times 10^{13} \;\Rightarrow\; n = \log_2(3.7\times 10^{13}) \approx 45.$$

Only about 45 doublings. In reality cells die, stop dividing and divide at different speeds, so the true history is far messier, but the lesson stands: a small number of rounds of **cell division** builds a body, and every round must copy the DNA exactly and share it out exactly. The sequence of events by which a cell copies its contents and divides into two is the **cell cycle**.

Two kinds of division matter:

- **Mitosis** (equational division): one cell gives two cells with the same chromosome number as the parent. Used for growth, repair and asexual reproduction.
- **Meiosis** (reductional division): one diploid cell gives four cells with half the chromosome number. Used to make gametes (in animals) or spores (in plants), so that fertilisation restores the number instead of doubling it every generation.

## The phases of the cell cycle

A typical human cell in culture divides about once every **24 hours**; yeast can do it in about **90 minutes**. Of the human cell's day, the visible division (the **M phase**) lasts only about **an hour**. The remaining 95% or so is **interphase**, which looks quiet under the microscope but is when the cell grows and copies its DNA. NCERT calls it the resting phase, but the cell is anything but resting.

Interphase has three parts:

- **G₁ (gap 1)**: the cell is metabolically active and grows, but does not copy its DNA.
- **S (synthesis)**: DNA is replicated. The **amount** of DNA per cell doubles (2C to 4C) but the **number of chromosomes stays the same**: each chromosome now has two sister chromatids joined at the centromere. In animal cells the **centriole also duplicates**, in the cytoplasm.
- **G₂ (gap 2)**: proteins are made for mitosis and growth continues.

Some cells leave the cycle after G₁ and enter a quiescent stage called **G₀**: they stay metabolically active but no longer divide, unless called on to do so. Mature heart muscle cells are the textbook example. In animals, mitosis is usually seen only in diploid somatic cells; plants can divide by mitosis in both haploid and diploid cells.

```figure The cell cycle of a human cell that divides every 24 hours, drawn to scale with typical durations. M phase is the thin slice; G0 is a side exit for cells that stop dividing.
<svg viewBox="0 0 580 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Ring diagram of a 24 hour cell cycle: G1 11 hours, S 8 hours, G2 4 hours, M 1 hour, with a side exit to G0">
<rect width="580" height="300" fill="#f7f8fe"/>
<g font-family="sans-serif" font-size="14" fill="#1b2160">
<path d="M210.0 40.0 A120 120 0 0 1 241.1 275.9 L228.1 227.6 A70 70 0 0 0 210.0 90.0 Z" fill="#dfe5ff" stroke="#2a3bd1" stroke-width="2"/>
<text x="304" y="153" font-size="16" text-anchor="middle" fill="#2a3bd1" font-weight="bold">G₁</text>
<path d="M241.1 275.9 A120 120 0 0 1 94.1 128.9 L142.4 141.9 A70 70 0 0 0 228.1 227.6 Z" fill="#dcfce7" stroke="#15803d" stroke-width="2"/>
<text x="143" y="232" font-size="16" text-anchor="middle" fill="#15803d" font-weight="bold">S</text>
<path d="M94.1 128.9 A120 120 0 0 1 178.9 44.1 L191.9 92.4 A70 70 0 0 0 142.4 141.9 Z" fill="#fdecc8" stroke="#b7791f" stroke-width="2"/>
<text x="143" y="98" font-size="16" text-anchor="middle" fill="#b7791f" font-weight="bold">G₂</text>
<path d="M178.9 44.1 A120 120 0 0 1 210.0 40.0 L210.0 90.0 A70 70 0 0 0 191.9 92.4 Z" fill="#ffd7cc" stroke="#e8553a" stroke-width="2"/>
<text x="210" y="156" font-size="14" text-anchor="middle" fill="#1b2160" font-weight="bold">interphase</text>
<text x="210" y="174" font-size="13" text-anchor="middle" fill="#64748b">about 23 h</text>
<line x1="194.3" y1="41.0" x2="300.0" y2="22.0" stroke="#e8553a" stroke-width="1.5"/>
<text x="304" y="26" font-size="14" text-anchor="start" fill="#e8553a" font-weight="bold">M phase, about 1 h</text>
<line x1="313.9" y1="100.0" x2="376.2" y2="82.2" stroke="#64748b" stroke-width="2"/><polygon points="383.9,80.0 375.1,78.4 377.3,86.0" fill="#64748b"/>
<circle cx="405.9" cy="74.0" r="22.0" fill="#eef0f6" stroke="#64748b" stroke-width="1.5"/>
<text x="406" y="79" font-size="15" text-anchor="middle" fill="#64748b" font-weight="bold">G₀</text>
<text x="406" y="114" font-size="13" text-anchor="middle" fill="#64748b">quiescent: alive,</text>
<text x="406" y="130" font-size="13" text-anchor="middle" fill="#64748b">not dividing</text>
<rect x="400.0" y="187.0" width="16.0" height="16.0" rx="3" fill="#dfe5ff" stroke="#2a3bd1" stroke-width="1.5"/>
<text x="424" y="200" font-size="13" text-anchor="start" fill="#2a3bd1">G₁ growth, 11 h</text>
<rect x="400.0" y="213.0" width="16.0" height="16.0" rx="3" fill="#dcfce7" stroke="#15803d" stroke-width="1.5"/>
<text x="424" y="226" font-size="13" text-anchor="start" fill="#15803d">S DNA copied, 8 h</text>
<rect x="400.0" y="239.0" width="16.0" height="16.0" rx="3" fill="#fdecc8" stroke="#b7791f" stroke-width="1.5"/>
<text x="424" y="252" font-size="13" text-anchor="start" fill="#b7791f">G₂ prepare, 4 h</text>
<rect x="400.0" y="265.0" width="16.0" height="16.0" rx="3" fill="#ffd7cc" stroke="#e8553a" stroke-width="1.5"/>
<text x="424" y="278" font-size="13" text-anchor="start" fill="#e8553a">M division, 1 h</text>
</g></svg>
```

> Modern biology adds what NCERT only hints at: **checkpoints** (at the end of G₁, at G₂/M and during metaphase) where proteins called **cyclins** and **cyclin-dependent kinases** decide whether the cycle may continue. Cancer cells are cells that ignore these checkpoints.

## Mitosis, stage by stage

The M phase has two parts: **karyokinesis** (division of the nucleus) and **cytokinesis** (division of the cytoplasm). Karyokinesis is described in four stages, but it is one continuous process.

### Prophase

- Chromatin condenses into visible chromosomes, each of two chromatids joined at the centromere.
- In animal cells the two centrosomes (each with a pair of centrioles, already duplicated in S phase) move to opposite poles and radiate microtubules (**asters**); together with the spindle fibres they form the **mitotic apparatus**.
- By the end of prophase the **Golgi complex, ER, nucleolus and nuclear envelope are no longer visible**.

### Metaphase

- Spindle fibres attach to the **kinetochores** (small discs on the centromeres). Each sister chromatid's kinetochore connects to the opposite pole.
- Chromosomes line up at the **metaphase plate**, the equator.
- Chromosomes are most condensed here, so **metaphase is the best stage to study chromosome shape and count** (karyotypes are made from metaphase cells).

### Anaphase

- Centromeres split; the sister chromatids, now called **daughter chromosomes**, move to opposite poles, centromere first, arms trailing.
- This is the only stage in which the number of chromosomes in the cell is momentarily doubled (each chromatid now counts as a chromosome).

### Telophase

- Chromosomes reach the poles and decondense into chromatin.
- The **nuclear envelope reforms** round each set; the nucleolus, Golgi and ER reappear.

### Cytokinesis

- **Animal cells**: a furrow in the plasma membrane deepens until it pinches the cell in two.
- **Plant cells**: the wall cannot furrow, so a **cell plate** forms in the centre and grows outward to the walls. It becomes the **middle lamella** between the two new walls. Organelles such as mitochondria and plastids are shared out between the daughters.
- When karyokinesis is **not** followed by cytokinesis, one cell ends up with many nuclei, a **syncytium**. Example: the **liquid endosperm of coconut**.

### Why mitosis matters

It produces genetically identical daughter cells, keeps the chromosome number constant, restores the **nucleo-cytoplasmic ratio** when a cell has grown too big, replaces cells (the upper skin, the gut lining, blood cells) and drives continuous growth at plant **meristems** (apical and lateral cambium).

## Meiosis: halving and shuffling

Meiosis is two divisions after one round of DNA replication: **meiosis I** and **meiosis II**. The first separates **homologous chromosomes** (one from the mother, one from the father); the second separates sister chromatids, much like mitosis.

### Prophase I, the long and complicated one

Prophase I is longer than the prophase of mitosis and is split into five sub-stages. One mnemonic: **L**ittle **Z**ebras **P**lay **D**own **D**ale (leptotene, zygotene, pachytene, diplotene, diakinesis).

1. **Leptotene**: chromosomes become visible and keep condensing.
2. **Zygotene**: homologous chromosomes pair, a process called **synapsis**, held by a protein lattice called the **synaptonemal complex**. A pair of synapsed homologues is a **bivalent** or **tetrad** (four chromatids).
3. **Pachytene**: the tetrads are clear. **Recombination nodules** appear where **crossing over** happens: non-sister chromatids of homologous chromosomes exchange segments. The enzyme involved is **recombinase**. Crossing over ends with the chromatids recombined.
4. **Diplotene**: the synaptonemal complex dissolves and the homologues pull apart, except at the crossover points, which look like X shapes called **chiasmata**. In the oocytes of some vertebrates this stage can last **months or years**.
5. **Diakinesis**: the chiasmata slide to the ends (**terminalisation**), the chromosomes are fully condensed, the spindle assembles, and by the end the **nucleolus and nuclear envelope disappear**.

```figure The five sub-stages of prophase I, for one pair of homologous chromosomes (blue from one parent, coral from the other). Crossing over happens at pachytene; the X-shaped chiasmata are seen at diplotene.
<svg viewBox="0 0 580 252" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Five panels of prophase I for one homologous pair: separate threads in leptotene, paired in zygotene, four chromatids exchanging segments in pachytene, pulled apart but joined at a chiasma in diplotene, short and condensed with the chiasma at the end in diakinesis">
<rect width="580" height="252" fill="#f7f8fe"/>
<g font-family="sans-serif" font-size="14" fill="#1b2160">
<text x="60" y="30" font-size="14" text-anchor="middle" fill="#1b2160" font-weight="bold">leptotene</text>
<text x="60" y="200" font-size="13" text-anchor="middle" fill="#64748b">threads condense</text>
<text x="170" y="30" font-size="14" text-anchor="middle" fill="#1b2160" font-weight="bold">zygotene</text>
<text x="170" y="200" font-size="13" text-anchor="middle" fill="#64748b">synapsis</text>
<text x="280" y="30" font-size="14" text-anchor="middle" fill="#1b2160" font-weight="bold">pachytene</text>
<text x="280" y="200" font-size="13" text-anchor="middle" fill="#64748b">crossing over</text>
<text x="390" y="30" font-size="14" text-anchor="middle" fill="#1b2160" font-weight="bold">diplotene</text>
<text x="390" y="200" font-size="13" text-anchor="middle" fill="#64748b">chiasmata</text>
<text x="500" y="30" font-size="14" text-anchor="middle" fill="#1b2160" font-weight="bold">diakinesis</text>
<text x="500" y="200" font-size="13" text-anchor="middle" fill="#64748b">terminalisation</text>
<path d="M40 60 Q35 110 45 170" fill="none" stroke="#2a3bd1" stroke-width="3"/>
<path d="M80 60 Q88 110 76 170" fill="none" stroke="#e8553a" stroke-width="3"/>
<path d="M163 60 Q160 115 163 170" fill="none" stroke="#2a3bd1" stroke-width="4"/>
<path d="M177 60 Q180 115 177 170" fill="none" stroke="#e8553a" stroke-width="4"/>
<line x1="170.0" y1="62.0" x2="170.0" y2="168.0" stroke="#64748b" stroke-width="1" stroke-dasharray="2 3"/>
<line x1="268.0" y1="60.0" x2="268.0" y2="170.0" stroke="#2a3bd1" stroke-width="4"/>
<line x1="275.0" y1="60.0" x2="275.0" y2="110.0" stroke="#2a3bd1" stroke-width="4"/>
<line x1="275.0" y1="110.0" x2="275.0" y2="135.0" stroke="#e8553a" stroke-width="4"/>
<line x1="275.0" y1="135.0" x2="275.0" y2="170.0" stroke="#2a3bd1" stroke-width="4"/>
<line x1="285.0" y1="60.0" x2="285.0" y2="110.0" stroke="#e8553a" stroke-width="4"/>
<line x1="285.0" y1="110.0" x2="285.0" y2="135.0" stroke="#2a3bd1" stroke-width="4"/>
<line x1="285.0" y1="135.0" x2="285.0" y2="170.0" stroke="#e8553a" stroke-width="4"/>
<line x1="292.0" y1="60.0" x2="292.0" y2="170.0" stroke="#e8553a" stroke-width="4"/>
<circle cx="280.0" cy="122.0" r="5.0" fill="#b7791f" stroke="#b7791f" stroke-width="1.5"/>
<polyline points="356.0,60.0 381.0,118.0 356.0,170.0" fill="none" stroke="#2a3bd1" stroke-width="4"/>
<polyline points="364.0,60.0 387.0,118.0 364.0,170.0" fill="none" stroke="#2a3bd1" stroke-width="4"/>
<polyline points="416.0,60.0 393.0,118.0 416.0,170.0" fill="none" stroke="#e8553a" stroke-width="4"/>
<polyline points="424.0,60.0 399.0,118.0 424.0,170.0" fill="none" stroke="#e8553a" stroke-width="4"/>
<circle cx="390.0" cy="118.0" r="9.0" fill="none" stroke="#b7791f" stroke-width="2"/>
<path d="M480 80 Q488 115 496 140" fill="none" stroke="#2a3bd1" stroke-width="6"/>
<path d="M520 80 Q512 115 504 140" fill="none" stroke="#e8553a" stroke-width="6"/>
<circle cx="500.0" cy="142.0" r="6.0" fill="none" stroke="#b7791f" stroke-width="2"/>
<text x="500" y="170" font-size="13" text-anchor="middle" fill="#64748b">short, thick</text>
<text x="280" y="236" font-size="13" text-anchor="middle" fill="#b7791f" font-weight="bold">gold dot = recombination nodule</text>
</g></svg>
```

### The rest of meiosis I

- **Metaphase I**: bivalents line up at the plate. Spindle fibres from one pole attach to one homologue and from the other pole to the other homologue.
- **Anaphase I**: **homologous chromosomes separate**, while **sister chromatids stay together** at their centromeres. This is the reduction step.
- **Telophase I**: nuclear envelope and nucleolus reappear; cytokinesis gives a **dyad of cells**.
- **Interkinesis**: a short pause before meiosis II, **without DNA replication**. (Sometimes the cell goes straight into meiosis II.)

### Meiosis II

It looks like mitosis. Prophase II: the envelope disappears and chromosomes condense again. Metaphase II: chromosomes line up singly. Anaphase II: centromeres split and sister chromatids move apart. Telophase II: four nuclei form, and cytokinesis gives a **tetrad of cells**, each haploid.

### Why meiosis matters

It keeps the chromosome number constant across generations in sexually reproducing organisms by halving it before fertilisation doubles it. It also creates variation in two ways: **crossing over** (new combinations along a chromosome) and the **independent orientation** of each bivalent at metaphase I (new combinations of whole chromosomes). With $n$ pairs, independent orientation alone gives $2^n$ kinds of gametes: $2^{23} \approx 8.4$ million for humans, before counting crossing over. The [genetics lesson](/lessons/genetics-and-inheritance) shows how this underlies Mendel's laws.

## Following the numbers: chromosomes and DNA content

Exams love one kind of question: "how many chromosomes, chromatids or how much DNA at this stage?" Use two ideas.

- **Chromosome number counts centromeres.** It changes only when centromeres split (anaphase of mitosis and anaphase II) or when cells divide.
- **DNA content (C)** counts copies of the genome. **C** is the DNA content of a haploid set. A diploid cell in G₁ has **2C**; after S it has **4C**.

| Stage (organism with $2n$ chromosomes) | Chromosomes per cell | Chromatids per cell | DNA per cell |
|---|---|---|---|
| G₁ | $2n$ | $2n$ (one each) | 2C |
| G₂ and mitotic prophase, metaphase | $2n$ | $4n$ | 4C |
| Mitotic anaphase (whole cell) | $4n$ | $4n$ | 4C |
| After mitosis (each daughter) | $2n$ | $2n$ | 2C |
| Meiosis I prophase, metaphase | $2n$ ($n$ bivalents) | $4n$ | 4C |
| After meiosis I (each cell) | $n$ | $2n$ | 2C |
| Anaphase II (whole cell) | $2n$ | $2n$ | 2C |
| After meiosis II (each cell) | $n$ | $n$ | 1C |

```figure DNA content per cell through one mitotic cycle (blue) and through meiosis (coral), computed step by step. S phase doubles the DNA; each division halves it. Meiosis has two divisions after one S phase, so it ends at 1C.
<svg viewBox="0 0 580 290" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Step graph of DNA content per cell: 2C in G1, rising to 4C in S, 4C in G2, falling to 2C at the first division, and for meiosis falling again to 1C at the second division">
<rect width="580" height="290" fill="#f7f8fe"/>
<g font-family="sans-serif" font-size="14" fill="#1b2160">
<line x1="80.0" y1="230.0" x2="550.0" y2="230.0" stroke="#1b2160" stroke-width="1.5"/>
<line x1="80.0" y1="230.0" x2="80.0" y2="50.0" stroke="#1b2160" stroke-width="1.5"/>
<line x1="75.0" y1="190.9" x2="80.0" y2="190.9" stroke="#1b2160" stroke-width="1.5"/>
<text x="71" y="196" font-size="13" text-anchor="end" fill="#1b2160">1C</text>
<line x1="75.0" y1="151.7" x2="80.0" y2="151.7" stroke="#1b2160" stroke-width="1.5"/>
<text x="71" y="157" font-size="13" text-anchor="end" fill="#1b2160">2C</text>
<line x1="75.0" y1="73.5" x2="80.0" y2="73.5" stroke="#1b2160" stroke-width="1.5"/>
<text x="71" y="78" font-size="13" text-anchor="end" fill="#1b2160">4C</text>
<text x="315" y="270" font-size="14" text-anchor="middle" fill="#1b2160">time (stages)</text>
<text x="35" y="140" font-size="14" text-anchor="middle" fill="#1b2160" transform="rotate(-90 35 140)">DNA per cell (C)</text>
<polyline points="80.0,149.7 174.0,149.7 244.5,71.5 338.5,71.5 338.5,149.7 550.0,149.7" fill="none" stroke="#2a3bd1" stroke-width="3"/>
<polyline points="80.0,153.7 174.0,153.7 244.5,75.5 338.5,75.5 338.5,153.7 432.5,153.7 432.5,192.9 550.0,192.9" fill="none" stroke="#e8553a" stroke-width="3" stroke-dasharray="7 4"/>
<text x="127" y="58" font-size="14" text-anchor="middle" fill="#1b2160" font-weight="bold">G₁</text>
<text x="209" y="58" font-size="14" text-anchor="middle" fill="#1b2160" font-weight="bold">S</text>
<text x="292" y="58" font-size="14" text-anchor="middle" fill="#1b2160" font-weight="bold">G₂</text>
<text x="338" y="58" font-size="13" text-anchor="middle" fill="#64748b">division</text>
<text x="440" y="176" font-size="13" text-anchor="start" fill="#e8553a">meiosis II</text>
<text x="343" y="113" font-size="13" text-anchor="start" fill="#64748b">mitosis or meiosis I</text>
<text x="545" y="142" font-size="13" text-anchor="end" fill="#2a3bd1" font-weight="bold">mitosis: back to 2C</text>
<text x="545" y="213" font-size="13" text-anchor="end" fill="#e8553a" font-weight="bold">meiosis: ends at 1C</text>
</g></svg>
```

## Worked examples

**Example 1 (easy).** Onion root tip cells have $2n = 16$. How many chromosomes and chromatids are there in a cell at metaphase, and how many chromosomes at anaphase?

Metaphase: **16 chromosomes, 32 chromatids**. Anaphase: centromeres have split, so **32 chromosomes** in the cell (16 moving to each pole).

**Example 2.** A cell in G₁ has 20 pg of DNA. How much is in the same cell in G₂, in each daughter after mitosis, and in each cell after meiosis I and meiosis II?

G₂: 40 pg (S doubled it). After mitosis: 20 pg each. Meiosis: after I, 20 pg each; after II, **10 pg** each. **40, 20, 20, 10 pg.**

**Example 3 (counting divisions).** How many mitotic divisions turn one cell into 128 cells?

Each division adds exactly one cell, so going from 1 to 128 takes **127 divisions**. They happen in $\log_2 128 = 7$ generations (rounds). Read the question: "divisions" or "generations".

**Example 4 (NEET classic).** How many meiotic divisions are needed to form 100 seeds in a flowering plant?

Each seed needs one pollen grain (male) and one ovule (female). One meiosis in a pollen mother cell gives 4 microspores, so 4 pollen grains: 100 pollen grains need **25** meioses. One meiosis in a megaspore mother cell gives only **one** functional megaspore (three degenerate), so 100 ovules need **100** meioses. Total **125**.

**Example 5 (hardest level).** A species has $2n = 6$. Ignoring crossing over, how many genetically different gametes can one individual make, and what is the chance that a gamete carries only maternal chromosomes?

There are $n = 3$ pairs; each orients independently, so $2^3 = $ **8 gamete types**. Only one of these has all three maternal chromosomes: probability $\left(\tfrac12\right)^3 = $ **1/8**. For humans the same chance is $(1/2)^{23}$, about one in 8.4 million.

```python
import math
print(math.log2(3.7e13))         # about 45 doublings
print(2**23, 0.5**3)             # 8388608 gamete types for humans; 0.125
print(100//4 + 100)              # 125 meioses for 100 seeds
```

## Shortcuts and traps

- **S phase doubles DNA, not chromosome number.** G₂ has 4C but still $2n$ chromosomes.
- **The centriole duplicates in S phase** (in the cytoplasm), not in prophase.
- **Metaphase** is for counting and studying chromosomes; **anaphase** is when the count doubles.
- **Anaphase I separates homologues; anaphase II separates chromatids.** The reduction in number happens in meiosis I.
- **Interkinesis has no DNA replication.**
- **Crossing over is at pachytene; chiasmata are seen at diplotene; terminalisation is at diakinesis.** Synapsis is at zygotene.
- **Recombinase** for crossing over; the **synaptonemal complex** holds synapsis.
- **Syncytium**: karyokinesis without cytokinesis, liquid endosperm of coconut.
- **Cell plate** in plants grows from the centre outward; the **furrow** in animals goes from the outside in.
- **G₀ cells are alive and active**; they just don't divide (heart muscle).
- **Seed counting**: female side is one meiosis per ovule; male side is one meiosis per four pollen grains.

## Test yourself

<details><summary>1. At which stage of the cell cycle does the DNA content become 4C without any change in chromosome number?</summary>

**S phase** (it stays 4C through G₂ and up to anaphase).
</details>

<details><summary>2. What distinguishes metaphase I of meiosis from metaphase of mitosis?</summary>

In metaphase I, **bivalents** (paired homologues) line up at the plate, and each homologue is attached to one pole. In mitosis, single chromosomes line up and the two sister chromatids of each are attached to opposite poles.
</details>

<details><summary>3. A cell with 2n equal to 24 undergoes meiosis. How many chromosomes and chromatids does each cell have at the end of telophase I?</summary>

**12 chromosomes, 24 chromatids** (each chromosome still has two chromatids).
</details>

<details><summary>4. Why is the endosperm of coconut, in its liquid stage, multinucleate?</summary>

Its nuclei divide repeatedly by karyokinesis without cytokinesis, giving a **syncytium**: many free nuclei in one cytoplasm.
</details>

<details><summary>5. How many meiotic divisions are needed to produce 40 seeds?</summary>

Male: 40 pollen grains need $40/4 = 10$ meioses. Female: 40 ovules need 40 meioses. Total **50**.
</details>

<details><summary>6. In which sub-stage of prophase I can the cell pause for years in some vertebrate oocytes, and what is visible then?</summary>

**Diplotene**. The synaptonemal complex has dissolved and the homologues are held only at the **chiasmata**.
</details>

<details><summary>7. Give two ways meiosis produces genetic variation.</summary>

**Crossing over** at pachytene (swapping segments between non-sister chromatids) and **independent orientation** of bivalents at metaphase I (each pair lines up either way, giving $2^n$ combinations).
</details>
