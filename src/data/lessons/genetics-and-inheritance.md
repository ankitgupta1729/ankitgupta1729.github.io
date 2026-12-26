---
slug: genetics-and-inheritance
title: Principles of inheritance and variation
subject: Biology
unit: Cells, genes and evolution
exams: neet, iiser-nest
level: Class 12 to NEET level
summary: Mendel's experiments and laws, the exceptions (incomplete dominance, co-dominance, multiple alleles, pleiotropy, polygenes), linkage and gene mapping, sex determination, pedigrees, and the Mendelian and chromosomal disorders NEET expects you to know, with a method for every kind of genetics problem.
refs:
  - NCERT Biology Class 12, Chapter 4: Principles of Inheritance and Variation | https://ncert.nic.in/textbook.php?lebo1=0-13
  - OpenStax Biology 2e, Chapter 12: Mendel's Experiments and Heredity | https://openstax.org/books/biology-2e/pages/12-introduction
  - OpenStax Biology 2e, Chapter 13: Modern Understandings of Inheritance | https://openstax.org/books/biology-2e/pages/13-introduction
  - Wikipedia: Mendelian inheritance | https://en.wikipedia.org/wiki/Mendelian_inheritance
---

## Why children look like their parents, but not exactly

Before Mendel, most people thought inheritance was **blending**: a tall parent and a short parent give a medium child, like mixing paints. Blending makes a prediction that is easy to test. Once mixed, the paint cannot be unmixed, so the tall form should never come back.

Gregor Mendel tested it in garden peas between 1856 and 1863. He crossed a pure-breeding tall plant with a pure-breeding dwarf. Every plant in the first generation (**F₁**) was tall. Then he let the F₁ plants self-pollinate. In the second generation (**F₂**) he counted **787 tall and 277 dwarf**. The dwarf form had not been blended away; it had been hiding.

$$\frac{787}{277} \approx 2.84, \text{ close to } 3:1.$$

Why peas? They have clear contrasting forms of each trait, they self-pollinate naturally but can be crossed by hand, they grow fast and give many seeds. Mendel used **true-breeding lines** (lines that had shown the same trait for many generations of selfing) and studied **seven pairs of contrasting traits**, including stem height, flower colour, flower position, pod shape and colour, and seed shape and colour. Most importantly, he **counted** and used statistics, which no one had done for inheritance before.

> **Mendel's insight:** traits are passed on by discrete units (he called them factors; we call them **genes**) that come in pairs, separate cleanly into gametes and never blend.

## Mendel's laws, from the monohybrid cross

Some words first. The two forms of a gene are **alleles** (T for tall, t for dwarf). An individual with two identical alleles is **homozygous** (TT, tt); with two different ones, **heterozygous** (Tt). The genetic make-up is the **genotype**; what you see is the **phenotype**.

Work the cross with a **Punnett square** (devised by Reginald Punnett):

- Parents TT × tt. Gametes: T and t. F₁: all **Tt**, all tall.
- F₁ selfed: Tt × Tt. Each parent makes T and t gametes in equal numbers. F₂ genotypes: **1 TT : 2 Tt : 1 tt**; phenotypes **3 tall : 1 dwarf**.

From this Mendel drew two laws:

1. **Law of dominance**: characters are controlled by paired factors; in a heterozygote one factor (**dominant**) expresses itself and the other (**recessive**) does not. This explains why F₁ looks like one parent and why the F₂ is 3:1.
2. **Law of segregation**: the two alleles of a pair **separate** during gamete formation, so each gamete gets only one. Alleles never blend. This law holds even when dominance fails.

### The test cross

A tall plant could be TT or Tt. Cross it with the **recessive parent** (tt). If all offspring are tall, it was TT; if half are dwarf, it was Tt (ratio **1:1**). A dihybrid heterozygote test-crossed gives **1:1:1:1**.

## Two genes at once: independent assortment

Cross a pea with round yellow seeds (RRYY) with one with wrinkled green seeds (rryy). F₁ is all RrYy, round and yellow. F₁ makes four kinds of gamete in equal numbers, **RY, Ry, rY, ry**, because the two genes separate independently of each other. The F₂ in a 4 × 4 Punnett square gives **9 round yellow : 3 round green : 3 wrinkled yellow : 1 wrinkled green**.

```figure The dihybrid F2: sixteen equally likely combinations of the four kinds of gamete. Colour shows the phenotype; count the squares to get 9 : 3 : 3 : 1.
<svg viewBox="0 0 580 330" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Four by four Punnett square of RY, Ry, rY and ry gametes, squares coloured by phenotype: 9 round yellow, 3 round green, 3 wrinkled yellow, 1 wrinkled green">
<rect width="580" height="330" fill="#f7f8fe"/>
<g font-family="sans-serif" font-size="14" fill="#1b2160">
<text x="238" y="30" font-size="13" text-anchor="middle" fill="#64748b">pollen (male gametes)</text>
<text x="30" y="188" font-size="13" text-anchor="middle" fill="#64748b" transform="rotate(-90 30 188)">eggs</text>
<text x="142" y="50" font-size="15" text-anchor="middle" fill="#1b2160" font-weight="bold">RY</text>
<text x="92" y="97" font-size="15" text-anchor="middle" fill="#1b2160" font-weight="bold">RY</text>
<text x="206" y="50" font-size="15" text-anchor="middle" fill="#1b2160" font-weight="bold">Ry</text>
<text x="92" y="161" font-size="15" text-anchor="middle" fill="#1b2160" font-weight="bold">Ry</text>
<text x="270" y="50" font-size="15" text-anchor="middle" fill="#1b2160" font-weight="bold">rY</text>
<text x="92" y="225" font-size="15" text-anchor="middle" fill="#1b2160" font-weight="bold">rY</text>
<text x="334" y="50" font-size="15" text-anchor="middle" fill="#1b2160" font-weight="bold">ry</text>
<text x="92" y="289" font-size="15" text-anchor="middle" fill="#1b2160" font-weight="bold">ry</text>
<rect x="110.0" y="60.0" width="64.0" height="64.0" rx="0" fill="#dfe5ff" stroke="#2a3bd1" stroke-width="1.5"/>
<text x="142" y="97" font-size="14" text-anchor="middle" fill="#2a3bd1" font-weight="bold">RRYY</text>
<rect x="174.0" y="60.0" width="64.0" height="64.0" rx="0" fill="#dfe5ff" stroke="#2a3bd1" stroke-width="1.5"/>
<text x="206" y="97" font-size="14" text-anchor="middle" fill="#2a3bd1" font-weight="bold">RRYy</text>
<rect x="238.0" y="60.0" width="64.0" height="64.0" rx="0" fill="#dfe5ff" stroke="#2a3bd1" stroke-width="1.5"/>
<text x="270" y="97" font-size="14" text-anchor="middle" fill="#2a3bd1" font-weight="bold">RrYY</text>
<rect x="302.0" y="60.0" width="64.0" height="64.0" rx="0" fill="#dfe5ff" stroke="#2a3bd1" stroke-width="1.5"/>
<text x="334" y="97" font-size="14" text-anchor="middle" fill="#2a3bd1" font-weight="bold">RrYy</text>
<rect x="110.0" y="124.0" width="64.0" height="64.0" rx="0" fill="#dfe5ff" stroke="#2a3bd1" stroke-width="1.5"/>
<text x="142" y="161" font-size="14" text-anchor="middle" fill="#2a3bd1" font-weight="bold">RRYy</text>
<rect x="174.0" y="124.0" width="64.0" height="64.0" rx="0" fill="#dcfce7" stroke="#15803d" stroke-width="1.5"/>
<text x="206" y="161" font-size="14" text-anchor="middle" fill="#15803d" font-weight="bold">RRyy</text>
<rect x="238.0" y="124.0" width="64.0" height="64.0" rx="0" fill="#dfe5ff" stroke="#2a3bd1" stroke-width="1.5"/>
<text x="270" y="161" font-size="14" text-anchor="middle" fill="#2a3bd1" font-weight="bold">RrYy</text>
<rect x="302.0" y="124.0" width="64.0" height="64.0" rx="0" fill="#dcfce7" stroke="#15803d" stroke-width="1.5"/>
<text x="334" y="161" font-size="14" text-anchor="middle" fill="#15803d" font-weight="bold">Rryy</text>
<rect x="110.0" y="188.0" width="64.0" height="64.0" rx="0" fill="#dfe5ff" stroke="#2a3bd1" stroke-width="1.5"/>
<text x="142" y="225" font-size="14" text-anchor="middle" fill="#2a3bd1" font-weight="bold">RrYY</text>
<rect x="174.0" y="188.0" width="64.0" height="64.0" rx="0" fill="#dfe5ff" stroke="#2a3bd1" stroke-width="1.5"/>
<text x="206" y="225" font-size="14" text-anchor="middle" fill="#2a3bd1" font-weight="bold">RrYy</text>
<rect x="238.0" y="188.0" width="64.0" height="64.0" rx="0" fill="#fdecc8" stroke="#b7791f" stroke-width="1.5"/>
<text x="270" y="225" font-size="14" text-anchor="middle" fill="#b7791f" font-weight="bold">rrYY</text>
<rect x="302.0" y="188.0" width="64.0" height="64.0" rx="0" fill="#fdecc8" stroke="#b7791f" stroke-width="1.5"/>
<text x="334" y="225" font-size="14" text-anchor="middle" fill="#b7791f" font-weight="bold">rrYy</text>
<rect x="110.0" y="252.0" width="64.0" height="64.0" rx="0" fill="#dfe5ff" stroke="#2a3bd1" stroke-width="1.5"/>
<text x="142" y="289" font-size="14" text-anchor="middle" fill="#2a3bd1" font-weight="bold">RrYy</text>
<rect x="174.0" y="252.0" width="64.0" height="64.0" rx="0" fill="#dcfce7" stroke="#15803d" stroke-width="1.5"/>
<text x="206" y="289" font-size="14" text-anchor="middle" fill="#15803d" font-weight="bold">Rryy</text>
<rect x="238.0" y="252.0" width="64.0" height="64.0" rx="0" fill="#fdecc8" stroke="#b7791f" stroke-width="1.5"/>
<text x="270" y="289" font-size="14" text-anchor="middle" fill="#b7791f" font-weight="bold">rrYy</text>
<rect x="302.0" y="252.0" width="64.0" height="64.0" rx="0" fill="#ffd7cc" stroke="#e8553a" stroke-width="1.5"/>
<text x="334" y="289" font-size="14" text-anchor="middle" fill="#e8553a" font-weight="bold">rryy</text>
<rect x="400.0" y="74.0" width="22.0" height="22.0" rx="3" fill="#dfe5ff" stroke="#2a3bd1" stroke-width="1.5"/>
<text x="430" y="90" font-size="14" text-anchor="start" fill="#2a3bd1" font-weight="bold">9  round yellow</text>
<rect x="400.0" y="114.0" width="22.0" height="22.0" rx="3" fill="#dcfce7" stroke="#15803d" stroke-width="1.5"/>
<text x="430" y="130" font-size="14" text-anchor="start" fill="#15803d" font-weight="bold">3  round green</text>
<rect x="400.0" y="154.0" width="22.0" height="22.0" rx="3" fill="#fdecc8" stroke="#b7791f" stroke-width="1.5"/>
<text x="430" y="170" font-size="14" text-anchor="start" fill="#b7791f" font-weight="bold">3  wrinkled yellow</text>
<rect x="400.0" y="194.0" width="22.0" height="22.0" rx="3" fill="#ffd7cc" stroke="#e8553a" stroke-width="1.5"/>
<text x="430" y="210" font-size="14" text-anchor="start" fill="#e8553a" font-weight="bold">1  wrinkled green</text>
</g></svg>
```

3. **Law of independent assortment**: when two pairs of traits are combined in a hybrid, the segregation of one pair is independent of the other.

Notice that $9:3:3:1$ is just $(3:1) \times (3:1)$. This is the shortcut for every multi-gene question: solve each gene separately, then multiply. The genotype ratio of the dihybrid F₂ is $(1:2:1)^2$, nine genotypes in the ratio 1:2:1:2:4:2:1:2:1.

Mendel's work (1865) was ignored until 1900, when de Vries, Correns and von Tschermak independently rediscovered it. Reasons NCERT gives: communication was poor, his idea of discrete factors did not fit the accepted view of continuous variation, using mathematics in biology was new, and he could not show the factors physically.

## When the simple rules bend

None of these break segregation; they change only how genotype becomes phenotype.

### Incomplete dominance

In snapdragon (*Antirrhinum*), red (RR) × white (rr) gives **pink** Rr. The F₂ is **1 red : 2 pink : 1 white**, and the phenotype ratio equals the genotype ratio. Dominance is not a property of the allele alone; it depends on how much product one copy makes. The classic illustration in pea: gene B controls starch grain size. BB seeds have large starch grains and are round; bb seeds have small grains and are wrinkled; Bb seeds are **round** (so for seed shape B is dominant) but have **intermediate** starch grains (so for grain size it is incomplete dominance). The same gene, looked at two ways.

### Co-dominance and multiple alleles: the ABO blood groups

The ABO gene has **three alleles**, $I^A$, $I^B$ and $i$ (more than two alleles in a population is **multiple allelism**; any one person still carries only two). $I^A$ and $I^B$ make two slightly different sugars on the red blood cell surface; $i$ makes none. $I^A$ and $I^B$ are both dominant over $i$, and when together **both are expressed**: that is **co-dominance**, blood group AB.

| Genotype | Blood group |
|---|---|
| $I^AI^A$, $I^Ai$ | A |
| $I^BI^B$, $I^Bi$ | B |
| $I^AI^B$ | AB |
| $ii$ | O |

Three alleles give $\binom{3}{2} + 3 = 6$ genotypes and 4 phenotypes.

### Pleiotropy

One gene affecting several traits. **Phenylketonuria** is the standard example: one mutant gene causes mental retardation and reduced hair and skin pigmentation.

### Polygenic inheritance

Traits like human **skin colour** or height vary continuously because many genes add small effects. Model skin colour with three genes (A, B, C), each dominant allele adding one unit of darkness. AABBCC × aabbcc gives AaBbCc, intermediate. Selfing (or crossing) two such triple heterozygotes, the number of dominant alleles in a child follows a binomial pattern over 6 positions:

$$\binom{6}{k} \text{ for } k = 0, 1, \dots, 6: \quad 1 : 6 : 15 : 20 : 15 : 6 : 1,$$

which is **7 phenotypes**, out of 64 combinations. Add environment and the steps blur into a smooth bell curve.

## Genes on chromosomes: linkage and mapping

In 1902 Walter Sutton and Theodor Boveri noticed that chromosomes behave exactly like Mendel's factors: they come in pairs, the pairs separate at meiosis, and different pairs line up independently. This is the **chromosomal theory of inheritance**: genes sit on chromosomes. Sutton united chromosome segregation with Mendel's principles.

Thomas Hunt Morgan tested it with the fruit fly *Drosophila melanogaster* (short life cycle of about two weeks, many offspring from one mating, easy to grow, clear differences between male and female, many heritable variants). Crossing flies differing in genes on the X chromosome, he found that the F₂ ratios **departed strongly from 9:3:3:1**. Genes on the same chromosome tend to stay together; Morgan called this **linkage**. New combinations, from crossing over, are **recombination**.

- For yellow body and white eye, recombinants were only **1.3%**: the genes are tightly linked.
- For white eye and miniature wing, **37.2%**: loosely linked.

Alfred Sturtevant, Morgan's student, used the recombination frequency as a measure of distance between genes and drew the first **genetic maps**. One map unit (centimorgan) means 1% recombination.

$$\text{Recombination frequency} = \frac{\text{recombinant offspring}}{\text{total offspring}} \times 100\%.$$

```figure A genetic map is a line of genes spaced by recombination frequency. Yellow and white recombine 1.3% of the time, white and miniature 37.2%, using Morgan's data as given in NCERT. The more often two genes separate, the farther apart they are.
<svg viewBox="0 0 580 220" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="A line representing the X chromosome with yellow and white genes 1.3 map units apart and miniature 37.2 units beyond white">
<rect width="580" height="220" fill="#f7f8fe"/>
<g font-family="sans-serif" font-size="14" fill="#1b2160">
<line x1="40.0" y1="120.0" x2="540.0" y2="120.0" stroke="#1b2160" stroke-width="3"/>
<line x1="60.0" y1="108.0" x2="60.0" y2="132.0" stroke="#b7791f" stroke-width="4"/>
<line x1="76.2" y1="108.0" x2="76.2" y2="132.0" stroke="#2a3bd1" stroke-width="4"/>
<line x1="541.2" y1="108.0" x2="541.2" y2="132.0" stroke="#7c3aed" stroke-width="4"/>
<text x="56" y="96" font-size="14" text-anchor="end" fill="#b7791f" font-weight="bold">yellow</text>
<text x="82" y="96" font-size="14" text-anchor="start" fill="#2a3bd1" font-weight="bold">white</text>
<text x="541" y="96" font-size="14" text-anchor="middle" fill="#7c3aed" font-weight="bold">miniature</text>
<path d="M60.0 140 Q68.125 158 76.25 140" fill="none" stroke="#b7791f" stroke-width="2"/>
<text x="68" y="180" font-size="14" text-anchor="middle" fill="#b7791f" font-weight="bold">1.3%</text>
<path d="M76.25 140 Q308.75 200 541.25 140" fill="none" stroke="#7c3aed" stroke-width="2"/>
<text x="309" y="192" font-size="14" text-anchor="middle" fill="#7c3aed" font-weight="bold">37.2% recombination = 37.2 map units</text>
<text x="290" y="40" font-size="14" text-anchor="middle" fill="#1b2160">X chromosome of Drosophila (schematic, distances to scale)</text>
</g></svg>
```

Recombination frequency never exceeds 50% in a single cross, because at 50% two genes behave as if unlinked. That is why distant genes on the same chromosome can look like they assort independently.

## Sex determination

Henking (1891) followed a structure through sperm formation in some insects: half the sperm got it, half did not. He called it the **X body**; it was later found to be a chromosome. The systems:

| System | Female | Male | Example |
|---|---|---|---|
| XX-XO | XX | XO (one fewer chromosome) | grasshopper and many other insects |
| XX-XY | XX | XY | humans, *Drosophila* |
| ZW-ZZ | **ZW** (heterogametic) | ZZ | birds |
| Haplodiploid | diploid, from fertilised eggs | **haploid**, from unfertilised eggs | honey bee |

In humans, the male is **heterogametic** (makes X and Y sperm in equal numbers), so the father's sperm decides the sex of the child, with an equal chance for each. In birds the female is heterogametic. In the honey bee, a male has 16 chromosomes and a female 32; a male makes sperm by **mitosis**, has no father and cannot have sons, but has a grandfather and can have grandsons.

## Mutation, pedigrees and genetic disorders

A **mutation** is a change in DNA sequence. Loss (deletion) or gain (insertion, duplication) of a segment changes the chromosome; a change of a single base pair is a **point mutation** (sickle-cell anaemia). Deletions and insertions of bases cause **frameshift** mutations. Chemical and physical agents that cause mutation are **mutagens** (UV radiation is one).

### Reading a pedigree

Square = male, circle = female, shaded = affected, half-shaded = carrier, a horizontal line joins mates, a vertical line leads to children, a double line marks a consanguineous (related) mating.

Four quick tests:

- **Two unaffected parents have an affected child**: recessive.
- **Two affected parents have an unaffected child**: dominant.
- **Mostly males affected, passed from an unaffected carrier mother to her sons**, never father to son: X-linked recessive.
- **Every affected child has an affected parent and both sexes are hit equally**: autosomal dominant.

```figure A pedigree for an X-linked recessive trait such as haemophilia. A carrier mother (half-shaded) passes the allele to half her sons, who are affected; an affected father passes it to all his daughters (carriers) and none of his sons.
<svg viewBox="0 0 580 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Three generation pedigree: carrier mother and normal father have a carrier daughter, a normal daughter, a normal son and an affected son; the affected son and a normal wife have two carrier daughters and a normal son">
<rect width="580" height="300" fill="#f7f8fe"/>
<g font-family="sans-serif" font-size="14" fill="#1b2160">
<text x="24" y="64" font-size="15" text-anchor="middle" fill="#1b2160" font-weight="bold">I</text>
<text x="24" y="154" font-size="15" text-anchor="middle" fill="#1b2160" font-weight="bold">II</text>
<text x="24" y="244" font-size="15" text-anchor="middle" fill="#1b2160" font-weight="bold">III</text>
<rect x="136.0" y="46.0" width="28.0" height="28.0" rx="0" fill="#fff" stroke="#1b2160" stroke-width="2"/>
<circle cx="230.0" cy="60.0" r="14.0" fill="#fff" stroke="#1b2160" stroke-width="2"/>
<path d="M230 46 A14 14 0 0 1 230 74 Z" fill="#e8553a" stroke="#1b2160" stroke-width="0"/>
<circle cx="230.0" cy="60.0" r="14.0" fill="none" stroke="#1b2160" stroke-width="2"/>
<line x1="164.0" y1="60.0" x2="216.0" y2="60.0" stroke="#1b2160" stroke-width="1.5"/>
<line x1="190.0" y1="60.0" x2="190.0" y2="100.0" stroke="#1b2160" stroke-width="1.5"/>
<line x1="110.0" y1="100.0" x2="350.0" y2="100.0" stroke="#1b2160" stroke-width="1.5"/>
<line x1="110.0" y1="100.0" x2="110.0" y2="136.0" stroke="#1b2160" stroke-width="1.5"/>
<circle cx="110.0" cy="150.0" r="14.0" fill="#fff" stroke="#1b2160" stroke-width="2"/>
<path d="M110 136 A14 14 0 0 1 110 164 Z" fill="#e8553a" stroke="#1b2160" stroke-width="0"/>
<circle cx="110.0" cy="150.0" r="14.0" fill="none" stroke="#1b2160" stroke-width="2"/>
<line x1="190.0" y1="100.0" x2="190.0" y2="136.0" stroke="#1b2160" stroke-width="1.5"/>
<circle cx="190.0" cy="150.0" r="14.0" fill="#fff" stroke="#1b2160" stroke-width="2"/>
<line x1="270.0" y1="100.0" x2="270.0" y2="136.0" stroke="#1b2160" stroke-width="1.5"/>
<rect x="256.0" y="136.0" width="28.0" height="28.0" rx="0" fill="#fff" stroke="#1b2160" stroke-width="2"/>
<line x1="350.0" y1="100.0" x2="350.0" y2="136.0" stroke="#1b2160" stroke-width="1.5"/>
<rect x="336.0" y="136.0" width="28.0" height="28.0" rx="0" fill="#e8553a" stroke="#1b2160" stroke-width="2"/>
<circle cx="440.0" cy="150.0" r="14.0" fill="#fff" stroke="#1b2160" stroke-width="2"/>
<line x1="364.0" y1="150.0" x2="426.0" y2="150.0" stroke="#1b2160" stroke-width="1.5"/>
<line x1="395.0" y1="150.0" x2="395.0" y2="200.0" stroke="#1b2160" stroke-width="1.5"/>
<line x1="335.0" y1="200.0" x2="455.0" y2="200.0" stroke="#1b2160" stroke-width="1.5"/>
<line x1="335.0" y1="200.0" x2="335.0" y2="226.0" stroke="#1b2160" stroke-width="1.5"/>
<circle cx="335.0" cy="240.0" r="14.0" fill="#fff" stroke="#1b2160" stroke-width="2"/>
<path d="M335 226 A14 14 0 0 1 335 254 Z" fill="#e8553a" stroke="#1b2160" stroke-width="0"/>
<circle cx="335.0" cy="240.0" r="14.0" fill="none" stroke="#1b2160" stroke-width="2"/>
<line x1="395.0" y1="200.0" x2="395.0" y2="226.0" stroke="#1b2160" stroke-width="1.5"/>
<rect x="381.0" y="226.0" width="28.0" height="28.0" rx="0" fill="#fff" stroke="#1b2160" stroke-width="2"/>
<line x1="455.0" y1="200.0" x2="455.0" y2="226.0" stroke="#1b2160" stroke-width="1.5"/>
<circle cx="455.0" cy="240.0" r="14.0" fill="#fff" stroke="#1b2160" stroke-width="2"/>
<path d="M455 226 A14 14 0 0 1 455 254 Z" fill="#e8553a" stroke="#1b2160" stroke-width="0"/>
<circle cx="455.0" cy="240.0" r="14.0" fill="none" stroke="#1b2160" stroke-width="2"/>
<rect x="456.0" y="26.0" width="28.0" height="28.0" rx="0" fill="#e8553a" stroke="#1b2160" stroke-width="2"/>
<text x="492" y="45" font-size="13" text-anchor="start" fill="#1b2160">affected male</text>
<circle cx="470.0" cy="76.0" r="14.0" fill="#fff" stroke="#1b2160" stroke-width="2"/>
<path d="M470 62 A14 14 0 0 1 470 90 Z" fill="#e8553a" stroke="#1b2160" stroke-width="0"/>
<circle cx="470.0" cy="76.0" r="14.0" fill="none" stroke="#1b2160" stroke-width="2"/>
<text x="492" y="81" font-size="13" text-anchor="start" fill="#1b2160">carrier</text>
<text x="150" y="210" font-size="13" text-anchor="middle" fill="#64748b">carrier mother:</text>
<text x="150" y="227" font-size="13" text-anchor="middle" fill="#64748b">half her sons affected</text>
<text x="395" y="288" font-size="13" text-anchor="middle" fill="#64748b">affected father: all daughters carriers, no son affected</text>
</g></svg>
```

### Mendelian disorders (single-gene)

| Disorder | Inheritance | What goes wrong |
|---|---|---|
| **Haemophilia** | X-linked recessive | a clotting protein is missing, so a small cut can bleed for long. Affected females are very rare (mother must be at least a carrier and father affected). Famous in Queen Victoria's descendants. |
| **Colour blindness** (red-green) | X-linked recessive | defect in red or green cone pigment. NCERT: about 8% of males and 0.4% of females. |
| **Sickle-cell anaemia** | autosomal recessive | a point mutation (GAG to GUG) puts **valine for glutamic acid at the sixth position** of the β-globin chain. Under low oxygen the haemoglobin polymerises and red cells become sickle-shaped. Carriers ($Hb^AHb^S$) are largely healthy. |
| **Phenylketonuria** | autosomal recessive | the enzyme that converts phenylalanine to tyrosine is missing; phenylalanine and its products build up and damage the brain. |
| **Thalassaemia** | autosomal recessive | too little of one globin chain is made: **α-thalassaemia** (genes HBA1 and HBA2 on chromosome 16) or **β-thalassaemia** (gene HBB on chromosome 11). A **quantitative** problem, whereas sickle-cell is **qualitative** (wrong chain). |

### Chromosomal disorders

Caused by an abnormal number or structure of chromosomes. Failure of chromatids to separate in cell division (**non-disjunction**) gives **aneuploidy** (one chromosome too many or too few); failure of cytokinesis after telophase gives **polyploidy** (whole extra sets, common in plants).

| Disorder | Karyotype | Notes (NCERT level) |
|---|---|---|
| **Down's syndrome** | trisomy 21 (47 chromosomes) | described by Langdon Down (1866); short stature, small round head, furrowed tongue, partly open mouth, broad palm with a characteristic palm crease, retarded physical, psychomotor and mental development |
| **Klinefelter's syndrome** | 47, XXY | male with overall masculine development but some feminine features (development of breasts, gynaecomastia); sterile |
| **Turner's syndrome** | 45, X0 | female, sterile, ovaries rudimentary, lack of secondary sexual characters |

These descriptions are textbook summaries for recognising the conditions; real people with these karyotypes vary widely.

## Worked examples

**Example 1 (easy).** In peas, tall (T) is dominant. A tall plant crossed with a dwarf gives 52 tall and 48 dwarf. What was the tall parent?

A near 1:1 ratio from a cross with the recessive parent is a test cross showing the tall parent was **Tt**.

**Example 2 (ABO).** A man of group A and a woman of group B have a child of group O. What are the parents' genotypes, and what is the chance their next child is AB?

An O child is $ii$, so each parent carries $i$: father $I^Ai$, mother $I^Bi$. AB needs $I^A$ from him ($\tfrac12$) and $I^B$ from her ($\tfrac12$): **1/4**. (All four groups are possible, each with chance 1/4.)

**Example 3 (X-linked).** A woman with normal vision whose father was colour-blind marries a colour-blind man. What fraction of their daughters will be colour-blind?

She must be a carrier, $X^CX^c$ (her father gave her $X^c$). He is $X^cY$. Daughters get his $X^c$ for sure and her $X^c$ half the time: **1/2 of the daughters**. (Half the sons too.)

**Example 4 (trihybrid counting).** How many kinds of gamete does AaBbCC make, and what fraction of offspring of AaBbCc × AaBbCc are aabbcc?

Only heterozygous genes double the gamete count: $2 \times 2 \times 1 = $ **4 gametes**. For the cross, each gene gives $\tfrac14$ homozygous recessive: $\left(\tfrac14\right)^3 = $ **1/64**.

**Example 5 (linkage).** A test cross of a dihybrid gives 455 and 445 offspring of the two parental types and 52 and 48 of the two new combinations. How far apart are the genes?

Recombinants $= 52 + 48 = 100$ out of 1,000, so **10% recombination = 10 map units**. Note the clue: two classes far larger than the other two, instead of the 1:1:1:1 of independent genes.

**Example 6 (hardest level).** Mendel's F₂ for height was 787 tall and 277 dwarf. Is this consistent with 3:1?

Expected for 1,064 plants: 798 and 266. The chi-square statistic is

$$\chi^2 = \frac{(787-798)^2}{798} + \frac{(277-266)^2}{266} \approx 0.61,$$

well below 3.84 (the 5% cut-off for one degree of freedom). **The data fit 3:1 well.**

```python
from scipy.stats import chisquare
from math import comb
print(chisquare([787, 277], [798, 266]).statistic)   # about 0.61
print([comb(6, k) for k in range(7)])                # polygenic 1:6:15:20:15:6:1
print((52 + 48) / 1000 * 100)                        # 10.0 map units
```

## Shortcuts and traps

- **Multiply separate genes**: dihybrid 9:3:3:1 = (3:1)²; gamete types $= 2^{\text{heterozygous genes}}$.
- **F₂ phenotype ratio = genotype ratio** means incomplete dominance or co-dominance (1:2:1).
- **Test cross** uses the recessive homozygote; a **back cross** is with either parent.
- **Dominance doesn't mean common or "stronger"**; segregation still holds when dominance fails.
- **ABO**: $I^A$ and $I^B$ co-dominant; both dominant over $i$; 6 genotypes, 4 phenotypes; it is also multiple allelism.
- **Recombination frequency caps at 50%.**
- **Birds**: female ZW is heterogametic. **Honey bee** drones are haploid, have a grandfather but no father.
- **X-linked recessive**: no father-to-son transmission; affected father makes all daughters carriers.
- **Sickle-cell**: Glu to Val at position **6** of the **β** chain; GAG to GUG; autosomal recessive.
- **Thalassaemia is quantitative, sickle-cell is qualitative.** α on chromosome 16, β on chromosome 11.
- **Klinefelter 47 XXY (male); Turner 45 X0 (female); Down trisomy 21.**

## Test yourself

<details><summary>1. A red-flowered snapdragon is crossed with a pink one. What phenotypes appear and in what ratio?</summary>

RR × Rr gives RR and Rr equally: **1 red : 1 pink**.
</details>

<details><summary>2. Two parents of blood groups AB and O have children. Which groups can the children have?</summary>

$I^AI^B \times ii$ gives $I^Ai$ and $I^Bi$: **A or B only**, each with chance 1/2. Neither AB nor O is possible.
</details>

<details><summary>3. Two unaffected parents have an affected daughter. Can the trait be X-linked recessive?</summary>

**No.** An affected daughter of an X-linked recessive trait needs an affected father. With an unaffected father, the trait must be **autosomal recessive**.
</details>

<details><summary>4. In a cross between two triple heterozygotes for skin colour genes, what fraction of children have exactly three dominant alleles?</summary>

$\binom{6}{3}/64 = 20/64 = $ **5/16**, the most common class.
</details>

<details><summary>5. Genes A and B show 8% recombination, B and C 3%, and A and C 11%. What is the gene order?</summary>

The largest distance spans the ends: **A, B, C**, with B in the middle (8 + 3 = 11).
</details>

<details><summary>6. Why does the father determine the sex of a human child but the mother determine it in birds?</summary>

The **heterogametic** sex decides: human males (XY) make two kinds of sperm, bird females (ZW) make two kinds of eggs.
</details>

<details><summary>7. A haemophilic man marries a woman who is not a carrier. What are the chances for their sons and daughters?</summary>

Sons get his Y and her normal X: **all sons unaffected**. Daughters get his $X^h$: **all daughters carriers**, none affected.
</details>
