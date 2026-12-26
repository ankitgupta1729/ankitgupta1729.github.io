---
slug: molecular-basis-of-inheritance
title: Molecular basis of inheritance: DNA, replication, transcription and translation
subject: Biology
unit: Cells, genes and evolution
exams: neet, iiser-nest
level: Class 12 to NEET level
summary: How DNA was proved to be the genetic material, how it is built and packed, how it copies itself, how genes are read into RNA and protein, how the lac operon switches genes on and off, and what the Human Genome Project and DNA fingerprinting showed, with every experiment and number NEET asks about.
refs:
  - NCERT Biology Class 12, Chapter 5: Molecular Basis of Inheritance | https://ncert.nic.in/textbook.php?lebo1=0-13
  - OpenStax Biology 2e, Chapters 14 to 16: DNA, Genes and Proteins, Gene Expression | https://openstax.org/books/biology-2e/pages/14-introduction
  - National Human Genome Research Institute: The Human Genome Project | https://www.genome.gov/human-genome-project
  - Wikipedia: Meselson-Stahl experiment | https://en.wikipedia.org/wiki/Meselson%E2%80%93Stahl_experiment
sims:
  - dna | Unzip a DNA double helix in 3D
  - translation | Watch a ribosome build a protein from mRNA
---

## A molecule that must do three jobs

Whatever carries inheritance has to do three things. It must **store** a huge amount of information in a tiny space. It must **copy** itself almost perfectly every time a cell divides. And it must be **read**, so that the information becomes the working parts of a cell. Your genome (about 6.6 billion base pairs in a diploid cell) would stretch about 2.2 m if laid end to end, yet it fits in a nucleus a few micrometres across, is copied in hours, and is read all the time.

$$6.6 \times 10^{9} \text{ bp} \times 0.34 \times 10^{-9} \text{ m per bp} \approx 2.2 \text{ m}.$$

This lesson follows those three jobs: what the molecule is, how it copies itself, and how it is read. The flow of information, DNA to RNA to protein, is Francis Crick's **central dogma**. (Some viruses, such as retroviruses, run part of it backwards, RNA to DNA, using **reverse transcriptase**.)

## Proving DNA is the genetic material

In the 1920s, most scientists bet on **protein** as the genetic material: proteins have twenty building blocks, DNA only four. Three experiments changed their minds.

### Griffith (1928): something transforms bacteria

Frederick Griffith worked with *Streptococcus pneumoniae*. The **S strain** has a smooth, shiny capsule and kills mice; the **R strain** has rough colonies and is harmless.

- S strain injected: mouse dies. R strain: mouse lives.
- Heat-killed S strain: mouse lives.
- **Heat-killed S plus live R: mouse dies**, and live S bacteria are recovered from it.

Some "transforming principle" from the dead S cells had changed R cells into S cells. Griffith did not know what it was.

### Avery, MacLeod and McCarty (1933 to 1944): it is DNA

They purified the parts of heat-killed S cells. Protein-digesting enzymes (proteases) and RNA-digesting enzymes (RNases) **did not** stop transformation; **DNase did**. So the transforming principle was DNA. Not everyone was convinced.

### Hershey and Chase (1952): the clinching experiment

A bacteriophage is a virus made of a protein coat round DNA. When it infects a bacterium, only part of it goes in. Hershey and Chase labelled two batches of phage:

- one grown with **radioactive phosphorus (³²P)**, which goes into DNA (protein has no phosphorus);
- one grown with **radioactive sulphur (³⁵S)**, which goes into protein (DNA has no sulphur).

After infection they shook off the empty coats in a blender and spun the mixture in a centrifuge, which sends the heavy bacteria to the bottom. The bacteria infected with ³²P phage were radioactive; those infected with ³⁵S phage were not (the radioactivity stayed in the liquid with the coats). **DNA entered the bacteria and directed the making of new phage; protein did not.**

### What makes a good genetic material, and why DNA beat RNA

A genetic material must be able to replicate, be chemically and structurally **stable**, allow slow changes (mutation) for evolution, and express itself as Mendelian characters. Both DNA and RNA can replicate, but:

- RNA's **2′-OH group** on every ribose makes it reactive and easily broken; DNA lacks it.
- **Uracil** in RNA is replaced by **thymine** (5-methyl uracil) in DNA, which adds stability (and lets the cell spot cytosine that has decayed to uracil).
- RNA mutates faster; viruses with RNA genomes evolve quickly.

So **DNA is better for storage, and RNA better for expression**. RNA was probably the first genetic material (the **RNA world** idea), since RNA can both carry information and act as a catalyst (ribozymes), and essential life processes (metabolism, translation, splicing) still run on RNA catalysts.

## The structure of DNA

### Building the double helix

A nucleotide is a base, a deoxyribose sugar and a phosphate. The base joins the 1′ carbon of the sugar by an **N-glycosidic bond**; the phosphate joins the 5′ carbon by a **phosphoester bond**; nucleotides chain together by **3′-5′ phosphodiester bonds**. A chain has a free phosphate at its **5′ end** and a free OH at its **3′ end**.

Evidence that went into the model:

- **Chargaff's rules** (Erwin Chargaff): in double-stranded DNA, A = T and G = C, so the purines equal the pyrimidines. The ratio (A+T)/(G+C) varies between species.
- **X-ray diffraction** pictures by **Maurice Wilkins and Rosalind Franklin**.

**James Watson and Francis Crick (1953)** proposed the double helix:

- two **antiparallel** polynucleotide chains (one runs 5′ to 3′, the other 3′ to 5′), with a sugar-phosphate backbone outside and bases inside;
- **A pairs with T by two hydrogen bonds; G pairs with C by three**. A purine always faces a pyrimidine, so the distance between the strands is uniform;
- a **right-handed** helix with a pitch of **3.4 nm** and about **10 bp per turn**, so 0.34 nm between neighbouring pairs;
- the bases are stacked, which adds stability.

The pairing rule is the key to copying: each strand fixes the sequence of the other.

### Packing the DNA

In prokaryotes the DNA is held in the **nucleoid** by positively charged proteins. In eukaryotes, positively charged proteins called **histones** (rich in the basic amino acids lysine and arginine) form an **octamer**. Negatively charged DNA wraps round it to form a **nucleosome**, which holds about **200 bp** of DNA. Nucleosomes look like **beads on a string** under the electron microscope (the 10 nm fibre); they coil further into the 30 nm chromatin fibre, which condenses more in metaphase chromosomes. Higher packing needs **non-histone chromosomal (NHC) proteins**.

- **Euchromatin**: loosely packed, stains light, transcriptionally **active**.
- **Heterochromatin**: densely packed, stains dark, **inactive**.

## Replication: copying the code

### Semi-conservative, as the structure predicted

Watson and Crick suggested each strand acts as a template, so each new molecule keeps one old strand and gets one new one: **semi-conservative** replication.

**Meselson and Stahl (1958)** proved it in *E. coli*. They grew bacteria for many generations in medium with **¹⁵NH₄Cl** (¹⁵N is a heavy, non-radioactive isotope), so all the DNA became heavy. Then they moved the cells to normal ¹⁴N medium and took samples every 20 minutes (one generation). DNA was separated by density in a **caesium chloride (CsCl) density gradient**.

- Generation 0: all heavy (¹⁵N/¹⁵N).
- After one generation: **all hybrid** (¹⁵N/¹⁴N, intermediate density). This rules out conservative replication, which would give separate heavy and light bands.
- After two generations: **half hybrid, half light**. This rules out dispersive replication, which would give one band moving gradually lighter.

```figure The Meselson-Stahl result, computed for semi-conservative copying: the fraction of DNA molecules in each density band after each generation in light medium. The hybrid band appears at once, then is diluted by light DNA.
<svg viewBox="0 0 580 295" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Stacked bars for generations 0 to 3: generation 0 all heavy, generation 1 all hybrid, generation 2 half hybrid half light, generation 3 a quarter hybrid and three quarters light">
<rect width="580" height="295" fill="#f7f8fe"/>
<g font-family="sans-serif" font-size="14" fill="#1b2160">
<line x1="90.0" y1="240.0" x2="540.0" y2="240.0" stroke="#1b2160" stroke-width="1.5"/>
<line x1="90.0" y1="240.0" x2="90.0" y2="50.0" stroke="#1b2160" stroke-width="1.5"/>
<line x1="85.0" y1="240.0" x2="90.0" y2="240.0" stroke="#1b2160" stroke-width="1.5"/>
<text x="81" y="245" font-size="13" text-anchor="end" fill="#1b2160">0%</text>
<line x1="85.0" y1="145.0" x2="90.0" y2="145.0" stroke="#1b2160" stroke-width="1.5"/>
<text x="81" y="150" font-size="13" text-anchor="end" fill="#1b2160">50%</text>
<line x1="85.0" y1="50.0" x2="90.0" y2="50.0" stroke="#1b2160" stroke-width="1.5"/>
<text x="81" y="55" font-size="13" text-anchor="end" fill="#1b2160">100%</text>
<text x="45" y="145" font-size="14" text-anchor="middle" fill="#1b2160" transform="rotate(-90 45 145)">fraction of molecules</text>
<rect x="111.2" y="50.0" width="70.0" height="190.0" rx="0" fill="#7c3aed" stroke="#fff" stroke-width="1"/>
<text x="146" y="150" font-size="13" text-anchor="middle" fill="#fff" font-weight="bold">100%</text>
<text x="146" y="260" font-size="13" text-anchor="middle" fill="#1b2160">gen 0</text>
<rect x="223.8" y="50.0" width="70.0" height="190.0" rx="0" fill="#b7791f" stroke="#fff" stroke-width="1"/>
<text x="259" y="150" font-size="13" text-anchor="middle" fill="#fff" font-weight="bold">100%</text>
<text x="259" y="260" font-size="13" text-anchor="middle" fill="#1b2160">gen 1</text>
<rect x="336.2" y="145.0" width="70.0" height="95.0" rx="0" fill="#b7791f" stroke="#fff" stroke-width="1"/>
<text x="371" y="198" font-size="13" text-anchor="middle" fill="#fff" font-weight="bold">50%</text>
<rect x="336.2" y="50.0" width="70.0" height="95.0" rx="0" fill="#2a3bd1" stroke="#fff" stroke-width="1"/>
<text x="371" y="102" font-size="13" text-anchor="middle" fill="#fff" font-weight="bold">50%</text>
<text x="371" y="260" font-size="13" text-anchor="middle" fill="#1b2160">gen 2</text>
<rect x="448.8" y="192.5" width="70.0" height="47.5" rx="0" fill="#b7791f" stroke="#fff" stroke-width="1"/>
<text x="484" y="221" font-size="13" text-anchor="middle" fill="#fff" font-weight="bold">25%</text>
<rect x="448.8" y="50.0" width="70.0" height="142.5" rx="0" fill="#2a3bd1" stroke="#fff" stroke-width="1"/>
<text x="484" y="126" font-size="13" text-anchor="middle" fill="#fff" font-weight="bold">75%</text>
<text x="484" y="260" font-size="13" text-anchor="middle" fill="#1b2160">gen 3</text>
<text x="315" y="282" font-size="14" text-anchor="middle" fill="#1b2160">generations of growth in 14N medium</text>
<rect x="110.0" y="16.0" width="16.0" height="16.0" rx="2" fill="#7c3aed" stroke="#7c3aed" stroke-width="1"/>
<text x="132" y="29" font-size="13" text-anchor="start" fill="#1b2160">heavy 15N/15N</text>
<rect x="260.0" y="16.0" width="16.0" height="16.0" rx="2" fill="#b7791f" stroke="#b7791f" stroke-width="1"/>
<text x="282" y="29" font-size="13" text-anchor="start" fill="#1b2160">hybrid 15N/14N</text>
<rect x="410.0" y="16.0" width="16.0" height="16.0" rx="2" fill="#2a3bd1" stroke="#2a3bd1" stroke-width="1"/>
<text x="432" y="29" font-size="13" text-anchor="start" fill="#1b2160">light 14N/14N</text>
</g></svg>
```

Taylor and colleagues showed the same in the chromosomes of *Vicia faba* (faba beans) using radioactive thymidine.

### The machinery

- Replication starts at a definite point, the **origin of replication (ori)**, and the opened region is the **replication fork**. Unwinding the whole molecule at once would cost too much energy, so it opens a little at a time.
- The main enzyme is **DNA-dependent DNA polymerase**. It can add nucleotides **only to a 3′ end**, so new DNA grows **5′ to 3′**. It uses deoxynucleoside triphosphates, which supply both the building block and the energy.
- On the template running 3′ to 5′, the new strand grows **continuously** towards the fork: the **leading strand**.
- On the other template, the new strand must be made backwards, away from the fork, in short pieces, the **Okazaki fragments**: the **lagging strand**. **DNA ligase** joins them.
- In eukaryotes, replication happens in the **S phase**. A failure to divide after replication gives polyploidy.

```figure A replication fork. DNA polymerase can only extend a 3′ end, so the leading strand (blue) is made continuously towards the fork, while the lagging strand (coral) is made away from it in Okazaki fragments that ligase later joins.
<svg viewBox="0 0 580 290" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="A replication fork opening to the right: the leading strand is made continuously towards the fork along the upper template; the lagging strand is made in short Okazaki fragments pointing away from the fork along the lower template">
<rect width="580" height="290" fill="#f7f8fe"/>
<g font-family="sans-serif" font-size="14" fill="#1b2160">
<line x1="30.0" y1="140.0" x2="220.0" y2="140.0" stroke="#1b2160" stroke-width="2"/>
<line x1="30.0" y1="152.0" x2="220.0" y2="152.0" stroke="#1b2160" stroke-width="2"/>
<text x="60" y="128" font-size="13" text-anchor="start" fill="#1b2160">parent DNA</text>
<path d="M220 140 Q300 110 540 60" fill="none" stroke="#1b2160" stroke-width="2.5"/>
<path d="M220 152 Q300 182 540 232" fill="none" stroke="#1b2160" stroke-width="2.5"/>
<text x="540" y="48" font-size="13" text-anchor="end" fill="#1b2160">3′</text>
<text x="540" y="254" font-size="13" text-anchor="end" fill="#1b2160">5′</text>
<text x="30" y="170" font-size="13" text-anchor="middle" fill="#1b2160"></text>
<polyline points="540.0,74.0 528.1,76.5 516.4,79.0 504.9,81.4 493.6,83.8 482.5,86.2 471.6,88.5 460.9,90.9 450.4,93.2 440.1,95.5 430.0,97.8 420.1,100.0 410.4,102.2 400.9,104.4 391.6,106.5 382.5,108.7 373.6,110.8 364.9,112.9 356.4,115.0 348.1,117.0 340.0,119.0 332.1,121.0 324.4,123.0 316.9,124.9 309.6,126.8 302.5,128.7 295.6,130.6 288.9,132.4 282.4,134.2 276.1,136.0 270.0,137.8 264.1,139.5 258.4,141.2 252.9,142.9 247.6,144.5 242.5,146.2 237.6,147.8 232.9,149.4 228.4,150.9" fill="none" stroke="#2a3bd1" stroke-width="4"/>
<line x1="237.6" y1="147.8" x2="233.9" y2="149.0" stroke="#2a3bd1" stroke-width="4"/><polygon points="224.4,151.9 235.4,153.7 232.4,144.2" fill="#2a3bd1"/>
<text x="330" y="62" font-size="14" text-anchor="middle" fill="#2a3bd1" font-weight="bold">leading strand (continuous)</text>
<polyline points="241.5,145.5 245.9,146.9 250.4,148.3 255.1,149.8 259.9,151.3 264.9,152.7 270.0,154.2 275.3,155.8 280.7,157.3 286.3,158.9 292.0,160.5 297.9,162.1 303.9,163.7" fill="none" stroke="#e8553a" stroke-width="4"/>
<line x1="292.0" y1="160.5" x2="294.3" y2="161.1" stroke="#e8553a" stroke-width="4"/><polygon points="303.9,163.7 295.6,156.2 292.9,165.9" fill="#e8553a"/>
<polyline points="321.4,168.3 328.0,170.0 334.7,171.7 341.6,173.4 348.6,175.1 355.8,176.9 363.2,178.7 370.7,180.5 378.3,182.3 386.1,184.2 394.1,186.0 402.2,187.9 410.4,189.8" fill="none" stroke="#e8553a" stroke-width="4"/>
<line x1="394.1" y1="186.0" x2="400.7" y2="187.5" stroke="#e8553a" stroke-width="4"/><polygon points="410.4,189.8 401.8,182.7 399.5,192.4" fill="#e8553a"/>
<polyline points="434.0,195.2 441.5,196.8 449.0,198.5 456.7,200.2 464.4,201.9 472.3,203.6 480.3,205.3 488.4,207.1 496.6,208.8 504.9,210.6 513.3,212.4 521.8,214.2 530.5,216.0" fill="none" stroke="#e8553a" stroke-width="4"/>
<line x1="513.3" y1="212.4" x2="520.7" y2="213.9" stroke="#e8553a" stroke-width="4"/><polygon points="530.5,216.0 521.7,209.1 519.6,218.8" fill="#e8553a"/>
<text x="330" y="240" font-size="14" text-anchor="middle" fill="#e8553a" font-weight="bold">lagging strand: Okazaki fragments</text>
<text x="300" y="276" font-size="13" text-anchor="middle" fill="#64748b">each fragment is made 5′ → 3′, away from the fork; ligase joins them</text>
<text x="222" y="98" font-size="13" text-anchor="middle" fill="#64748b">fork moves</text>
<line x1="250.0" y1="104.0" x2="208.0" y2="104.0" stroke="#64748b" stroke-width="2"/><polygon points="200.0,104.0 208.0,108.0 208.0,100.0" fill="#64748b"/>
<circle cx="222.0" cy="146.0" r="11.0" fill="#fdecc8" stroke="#b7791f" stroke-width="2"/>
<text x="222" y="124" font-size="13" text-anchor="middle" fill="#1b2160"></text>
</g></svg>
```

NCERT's numbers for *E. coli*: about 4.6 million bp copied in about 18 minutes, an average rate of about **2,000 bp per second**. The polymerase must also be very accurate; mistakes would cause mutations.

## Transcription: DNA to RNA

### The transcription unit

Only one strand of a gene is copied into RNA. The strand read by the enzyme, running **3′ to 5′**, is the **template strand**. The other strand has the same sequence as the RNA (with T for U) and is called the **coding strand**. By convention a gene's sequence is written as its coding strand, 5′ to 3′. Why not copy both strands? Two complementary RNAs would pair up into double-stranded RNA and block translation, and the two would code for different proteins.

A **transcription unit** has three parts:

1. a **promoter**, upstream (towards the 5′ end of the coding strand), where RNA polymerase binds;
2. the **structural gene**;
3. a **terminator**, downstream, where transcription stops.

In eukaryotes, genes are **split**: coding sequences (**exons**) are interrupted by non-coding **introns**. Bacteria have mostly **polycistronic** units (one mRNA for several genes); eukaryotes mostly **monocistronic**.

### The enzymes

In bacteria, one **DNA-dependent RNA polymerase** makes all three kinds of RNA (mRNA, tRNA, rRNA). It needs the **sigma (σ) factor** to start at a promoter, and the **rho (ρ) factor** to stop at some terminators. Because bacteria have no nucleus, translation can begin on an mRNA that is still being made: **transcription and translation are coupled**.

Eukaryotes have three RNA polymerases in the nucleus:

| Enzyme | Makes |
|---|---|
| RNA polymerase I | rRNAs (28S, 18S, 5.8S) |
| RNA polymerase II | the precursor of mRNA, **heterogeneous nuclear RNA (hnRNA)** |
| RNA polymerase III | tRNA, 5S rRNA and snRNAs |

hnRNA is processed before it leaves the nucleus:

- **Splicing**: introns are removed and exons joined (by a complex that uses small nuclear RNAs).
- **Capping**: an unusual nucleotide (**methyl guanosine triphosphate**) is added to the **5′ end**.
- **Tailing**: 200 to 300 adenylate residues (**poly-A tail**) are added to the **3′ end**, without a template.

Split genes are thought to be an ancient feature, a sign of the RNA world; their presence lets exons be shuffled into new combinations.

## The genetic code and translation

### Cracking the code

There are 20 amino acids and only 4 bases. One base per amino acid gives 4 words, two bases give $4^2 = 16$, too few; three bases give $4^3 = 64$, enough. **George Gamow** argued for a triplet code. **Har Gobind Khorana** made RNA molecules with defined repeating sequences chemically; **Marshall Nirenberg** used a cell-free system for protein synthesis (UUU makes phenylalanine); **Severo Ochoa's** enzyme (**polynucleotide phosphorylase**) helped make RNA with defined sequences without a template.

Properties of the code:

- **Triplet**: 61 codons code for amino acids; **3 are stop codons** (UAA, UAG, UGA) that code for none.
- **Unambiguous and specific**: one codon, one amino acid.
- **Degenerate**: most amino acids have more than one codon. Only methionine (AUG) and tryptophan (UGG) have one each.
- **Read in a continuous frame, without punctuation** (commaless).
- **Nearly universal**: UUU means phenylalanine from bacteria to humans; mitochondria and some protozoans have small exceptions.
- **AUG** codes for methionine and is also the **start codon**.

A deletion or insertion of one or two bases shifts the reading frame (**frameshift**); inserting or deleting three bases adds or removes one amino acid without shifting. NCERT's sentence "RAM HAS RED CAP" illustrates this: delete one letter and every word after it reads as nonsense.

### tRNA, the adapter

Crick predicted an **adapter** molecule that would read the code and carry an amino acid. That is **tRNA** (once called soluble RNA, sRNA). It has an **anticodon loop** with bases complementary to the codon, and an **amino acid acceptor end** (3′ end) to which its amino acid binds. Each tRNA is specific to one amino acid. Drawn flat it looks like a **clover leaf**; in reality it is a compact **inverted L**. There is a special initiator tRNA; there are no tRNAs for stop codons.

### Translation, step by step

1. **Charging (aminoacylation)**: each amino acid is activated with ATP and attached to its tRNA. Two charged tRNAs close together make peptide bond formation energetically favourable.
2. **Initiation**: the small ribosomal subunit meets the mRNA; the initiator tRNA carrying methionine pairs with **AUG**; the large subunit joins. The large subunit has two sites for tRNAs. The mRNA also has untranslated regions (**UTRs**) before the start codon (5′ UTR) and after the stop codon (3′ UTR), needed for efficient translation.
3. **Elongation**: the next charged tRNA binds its codon; a peptide bond forms between the amino acids, catalysed by the **23S rRNA** in bacteria, which acts as a **ribozyme**; the ribosome moves along one codon.
4. **Termination**: at a stop codon, a **release factor** binds and the polypeptide is freed.

Try it in the translation model listed with this lesson: the default mRNA, GCAUGGCUUACGAUUGGAAACUGUAA, starts at AUG and reads Met-Ala-Tyr-Asp-Trp-Lys-Leu before stopping at UAA.

```python
B = "UCAG"; AA = "FFLLSSSSYY**CC*WLLLLPPPPHHQQRRRRIIIMTTTTNNKKSSRRVVVVAAAADDEEGGGG"
code = {a+b+c: AA[16*i+4*j+k] for i, a in enumerate(B) for j, b in enumerate(B) for k, c in enumerate(B)}
def translate(m):
    s, out = m.find("AUG"), ""
    for i in range(s, len(m) - 2, 3):
        if code[m[i:i+3]] == "*": break
        out += code[m[i:i+3]]
    return out
print(translate("GCAUGGCUUACGAUUGGAAACUGUAA"))   # MAYDWKL
print(sum(v != "*" for v in code.values()))      # 61 sense codons
```

## Switching genes on and off: the lac operon

A cell does not make every protein all the time. In bacteria the control is mainly at the start of transcription. Genes for one pathway are often grouped under one promoter and one switch: an **operon**. **François Jacob and Jacques Monod** described the first, the **lac operon** of *E. coli*, which handles the sugar lactose.

- **i gene** (inhibitor): makes the **repressor** protein, all the time. (The *i* gene has its own promoter and is not part of the operon proper.)
- **Operator**: a stretch of DNA next to the promoter where the repressor binds.
- **Structural genes**, transcribed as one polycistronic mRNA:
  - **z** for **β-galactosidase**, which splits lactose into galactose and glucose;
  - **y** for **permease**, which raises the cell's permeability to lactose;
  - **a** for **transacetylase**.

**No lactose**: the repressor binds the operator and blocks RNA polymerase. The genes are off.

**Lactose present**: a little lactose enters (some permease is always made, because repression is slightly leaky) and is turned into the inducer (strictly, allolactose, a form of lactose). The **inducer binds the repressor**, which changes shape and falls off the operator. RNA polymerase transcribes z, y and a. As the lactose is used up, the repressor rebinds. Lactose is therefore the **inducer**, and this is **negative regulation** (the repressor switches genes off).

```figure The lac operon. Without lactose the repressor sits on the operator and blocks transcription. With lactose, the inducer binds the repressor, which lets go, and the three structural genes are transcribed as one mRNA.
<svg viewBox="0 0 580 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Two rows of the lac operon genes i, promoter, operator, z, y and a: in the top row the repressor sits on the operator; in the bottom row the inducer has bound the repressor, which has left, and one mRNA covers z, y and a">
<rect width="580" height="300" fill="#f7f8fe"/>
<g font-family="sans-serif" font-size="14" fill="#1b2160">
<text x="20" y="30" font-size="15" text-anchor="start" fill="#e8553a" font-weight="bold">No lactose: genes off</text>
<line x1="20.0" y1="80.0" x2="560.0" y2="80.0" stroke="#1b2160" stroke-width="3"/>
<rect x="30.0" y="64.0" width="60.0" height="32.0" rx="3" fill="#eef0f6" stroke="#64748b" stroke-width="2"/>
<text x="60" y="85" font-size="15" text-anchor="middle" fill="#64748b" font-weight="bold">i</text>
<rect x="110.0" y="64.0" width="40.0" height="32.0" rx="3" fill="#fff" stroke="#1b2160" stroke-width="2"/>
<text x="130" y="85" font-size="15" text-anchor="middle" fill="#1b2160" font-weight="bold">p</text>
<rect x="150.0" y="64.0" width="40.0" height="32.0" rx="3" fill="#fff" stroke="#1b2160" stroke-width="2"/>
<text x="170" y="85" font-size="15" text-anchor="middle" fill="#1b2160" font-weight="bold">o</text>
<rect x="190.0" y="64.0" width="130.0" height="32.0" rx="3" fill="#dfe5ff" stroke="#2a3bd1" stroke-width="2"/>
<text x="255" y="85" font-size="15" text-anchor="middle" fill="#2a3bd1" font-weight="bold">z</text>
<rect x="320.0" y="64.0" width="110.0" height="32.0" rx="3" fill="#dcfce7" stroke="#15803d" stroke-width="2"/>
<text x="375" y="85" font-size="15" text-anchor="middle" fill="#15803d" font-weight="bold">y</text>
<rect x="430.0" y="64.0" width="110.0" height="32.0" rx="3" fill="#fdecc8" stroke="#b7791f" stroke-width="2"/>
<text x="485" y="85" font-size="15" text-anchor="middle" fill="#b7791f" font-weight="bold">a</text>
<path d="M150 56 Q170 30 190 56 Z" fill="#ffd7cc" stroke="#e8553a" stroke-width="2"/>
<text x="205" y="42" font-size="13" text-anchor="start" fill="#e8553a">repressor on operator</text>
<text x="30" y="122" font-size="13" text-anchor="start" fill="#64748b">i makes the repressor all the time</text>
<text x="20" y="170" font-size="15" text-anchor="start" fill="#15803d" font-weight="bold">Lactose present: genes on</text>
<line x1="20.0" y1="220.0" x2="560.0" y2="220.0" stroke="#1b2160" stroke-width="3"/>
<rect x="30.0" y="204.0" width="60.0" height="32.0" rx="3" fill="#eef0f6" stroke="#64748b" stroke-width="2"/>
<text x="60" y="225" font-size="15" text-anchor="middle" fill="#64748b" font-weight="bold">i</text>
<rect x="110.0" y="204.0" width="40.0" height="32.0" rx="3" fill="#fff" stroke="#1b2160" stroke-width="2"/>
<text x="130" y="225" font-size="15" text-anchor="middle" fill="#1b2160" font-weight="bold">p</text>
<rect x="150.0" y="204.0" width="40.0" height="32.0" rx="3" fill="#fff" stroke="#1b2160" stroke-width="2"/>
<text x="170" y="225" font-size="15" text-anchor="middle" fill="#1b2160" font-weight="bold">o</text>
<rect x="190.0" y="204.0" width="130.0" height="32.0" rx="3" fill="#dfe5ff" stroke="#2a3bd1" stroke-width="2"/>
<text x="255" y="225" font-size="15" text-anchor="middle" fill="#2a3bd1" font-weight="bold">z</text>
<rect x="320.0" y="204.0" width="110.0" height="32.0" rx="3" fill="#dcfce7" stroke="#15803d" stroke-width="2"/>
<text x="375" y="225" font-size="15" text-anchor="middle" fill="#15803d" font-weight="bold">y</text>
<rect x="430.0" y="204.0" width="110.0" height="32.0" rx="3" fill="#fdecc8" stroke="#b7791f" stroke-width="2"/>
<text x="485" y="225" font-size="15" text-anchor="middle" fill="#b7791f" font-weight="bold">a</text>
<path d="M60 270 Q80 246 100 270 Z" fill="#ffd7cc" stroke="#e8553a" stroke-width="2"/>
<circle cx="80.0" cy="262.0" r="5.0" fill="#7c3aed" stroke="#7c3aed" stroke-width="1.5"/>
<text x="110" y="272" font-size="13" text-anchor="start" fill="#7c3aed">inducer + repressor: falls off</text>
<polyline points="190.0,252.0 540.0,252.0" fill="none" stroke="#7c3aed" stroke-width="3" stroke-dasharray="8 5"/>
<text x="365" y="290" font-size="13" text-anchor="middle" fill="#7c3aed" font-weight="bold">one mRNA for z, y and a</text>
<text x="130" y="250" font-size="13" text-anchor="middle" fill="#1b2160"></text>
</g></svg>
```

Modern biology adds a positive switch NCERT leaves out: when glucose is scarce, a protein called CAP (with cyclic AMP) helps RNA polymerase bind, so the operon is fully on only when lactose is present **and** glucose is absent.

In eukaryotes, gene expression can be regulated at four levels: transcription (the primary transcript), processing (splicing), transport of mRNA from nucleus to cytoplasm, and translation.

## The Human Genome Project and DNA fingerprinting

### The Human Genome Project (HGP)

Launched in **1990** and declared complete in **2003**, the HGP aimed to identify all human genes, determine the sequence of the roughly 3 billion base pairs, store the information in databases, improve analysis tools, transfer the technology to industry and address the ethical, legal and social issues (ELSI). It was coordinated by the US Department of Energy and National Institutes of Health, with the UK's Wellcome Trust and partners in Japan, France, Germany, China and elsewhere.

Two approaches: **expressed sequence tags (ESTs)**, which find the genes that are expressed as RNA, and **sequence annotation**, which sequences everything and then assigns functions. DNA was broken into random fragments, cloned in hosts using vectors such as **BAC** (bacterial artificial chromosomes) and **YAC** (yeast artificial chromosomes), sequenced by automated sequencers (based on Frederick Sanger's method) and assembled by computer using overlaps.

Salient features, as given in NCERT:

- about **3164.7 million bp**;
- an average gene has about 3,000 bases; the largest known gene, **dystrophin**, has about 2.4 million bases;
- NCERT gives the total number of genes as about **30,000**;
- **99.9%** of bases are the same in all people;
- functions were unknown for over 50% of the discovered genes;
- **less than 2%** of the genome codes for proteins;
- large parts are repeated sequences;
- chromosome 1 has the most genes (2,968) and Y the fewest (231);
- about **1.4 million single-base differences (SNPs)** were located.

> **Modern science differs:** later work puts the number of protein-coding genes nearer **20,000**, and the 2003 sequence still had gaps. The Telomere-to-Telomere (T2T) Consortium published the first truly complete human sequence in 2022 (about 3.05 billion bp). For NEET, quote NCERT's figures.

Genomes of many other organisms have also been sequenced, including bacteria, yeast, *Caenorhabditis elegans*, *Drosophila*, rice, *Arabidopsis* and others.

### DNA fingerprinting

99.9% of our DNA is identical, so to tell people apart we look at the 0.1% that varies, especially **repetitive DNA**. When DNA is spun in a density gradient, bulk DNA forms a major peak and repetitive DNA forms small **satellite** peaks. Satellite DNA has highly repeated short sequences whose number of copies varies between people, and it is inherited. Since variation at a DNA site that is common (above 1%) is called a **polymorphism**, these sites are useful markers.

**Alec Jeffreys** developed DNA fingerprinting using a satellite DNA probe for **VNTRs** (variable number tandem repeats; mini-satellites). Steps:

1. isolate DNA;
2. digest it with **restriction endonucleases**;
3. separate fragments by **gel electrophoresis**;
4. transfer (**blot**) them to a membrane such as nitrocellulose or nylon (**Southern blotting**);
5. **hybridise** with a labelled VNTR probe;
6. detect the bands by **autoradiography**.

VNTR sizes range from about 0.1 to 20 kb, so each person gives a different band pattern (identical twins excepted). Polymerase chain reaction (PCR) now makes the method sensitive enough for a single cell. Uses: forensic identification, paternity testing, studying population and genetic diversity.

## Worked examples

**Example 1 (easy).** A double-stranded DNA has 20% adenine. Find the percentages of the other bases.

A = T = 20%, so A + T = 40%, leaving 60% for G + C: **G = C = 30%**.

**Example 2.** A DNA segment of 1,000 bp has 300 G-C pairs. How many hydrogen bonds hold the two strands together?

700 A-T pairs × 2 + 300 G-C pairs × 3 $= 1400 + 900 = $ **2,300 hydrogen bonds**.

**Example 3 (Meselson-Stahl).** ¹⁵N-labelled *E. coli* is grown in ¹⁴N medium for three generations. What fraction of DNA molecules is hybrid?

Two heavy strands survive forever, one in each of two hybrid molecules. After 3 generations there are $2^3 = 8$ molecules: **2/8 = 25% hybrid**, 75% light, none heavy.

**Example 4 (template and coding).** The coding strand of a gene reads 5′-ATGCCTTGA-3′. Write the mRNA and the template strand.

mRNA = coding strand with U for T: **5′-AUGCCUUGA-3′** (Met-Pro-stop). Template: complementary and antiparallel, **3′-TACGGAACT-5′**.

**Example 5 (frameshift).** In the mRNA AUG UUU GGC AAA UGG UAG, the fourth base (U) is deleted. What protein is made?

Original: Met-Phe-Gly-Lys-Trp-stop. After deletion: AUG UUG GCA AAU GGU AG..., read as **Met-Leu-Ala-Asn-Gly**, and no in-frame stop is left in this fragment. One deleted base changes every amino acid after it.

**Example 6 (lac operon, exam level).** Predict expression of β-galactosidase in a mutant whose repressor cannot bind the inducer, when lactose is present.

The repressor stays on the operator whether or not lactose is present: **β-galactosidase is not made** (the operon is permanently off). By contrast, a mutant whose repressor cannot bind the operator makes the enzyme all the time.

## Shortcuts and traps

- **³²P labels DNA, ³⁵S labels protein.** Hershey and Chase used phage; Griffith used pneumococcus in mice; Avery used enzymes (DNase stopped transformation).
- **Chargaff's rule is only for double-stranded DNA.** Single-stranded DNA (φX174) need not follow it.
- **Pitch 3.4 nm, 10 bp per turn, 0.34 nm per bp; 2 H-bonds for A-T, 3 for G-C.**
- **Nucleosome ≈ 200 bp; histones are positive** (lysine and arginine).
- **Meselson-Stahl**: CsCl gradient, ¹⁵N (not radioactive); one generation = 20 minutes in their setup.
- **DNA polymerase works 5′ to 3′**; the lagging strand is discontinuous; ligase joins Okazaki fragments.
- **Template strand is 3′ to 5′**; the coding strand has the same sequence as mRNA (T for U) and is not read.
- **Bacterial RNA polymerase: σ to start, ρ to stop. Eukaryotic: I for rRNA, II for hnRNA, III for tRNA, 5S rRNA, snRNA.**
- **Cap at 5′, poly-A at 3′, splicing removes introns.**
- **AUG = start + Met; UAA, UAG, UGA = stop**; 61 sense codons; code is degenerate but unambiguous.
- **Peptidyl transferase is the 23S rRNA**, a ribozyme.
- **Lac operon**: z (β-galactosidase), y (permease), a (transacetylase); i makes repressor; lactose (allolactose) is the inducer; negative control.
- **HGP figures**: 3164.7 million bp, dystrophin largest, chromosome 1 most genes, Y fewest, 1.4 million SNPs, under 2% coding.

## Test yourself

<details><summary>1. In the Hershey-Chase experiment, where was the radioactivity found when phage labelled with sulphur-35 was used, and why?</summary>

In the **supernatant** with the empty phage coats, because ³⁵S labels protein, and the protein coat did not enter the bacteria.
</details>

<details><summary>2. A DNA molecule has 1,200 bp. How long is it, and how many complete turns does its helix make?</summary>

Length $= 1200 \times 0.34 = $ **408 nm**. Turns $= 1200/10 = $ **120**.
</details>

<details><summary>3. Why is one strand of the replicating DNA made in short fragments?</summary>

DNA polymerase can only add to a **3′ end**, so it can only build in the 5′ to 3′ direction. On one template that direction points **away** from the opening fork, so the new strand must be started again and again as the fork opens: the Okazaki fragments of the lagging strand.
</details>

<details><summary>4. Which eukaryotic RNA polymerase makes the 5S rRNA, and which makes the 18S rRNA?</summary>

**RNA polymerase III** makes 5S rRNA (with tRNA and snRNAs); **RNA polymerase I** makes 28S, 18S and 5.8S rRNA.
</details>

<details><summary>5. After two generations of Meselson and Stahl's experiment, what bands are seen in the CsCl gradient?</summary>

**Two bands of equal intensity**: one hybrid (¹⁵N/¹⁴N) and one light (¹⁴N/¹⁴N).
</details>

<details><summary>6. What happens to the lac operon if the operator is mutated so that the repressor cannot bind it?</summary>

The genes are transcribed **all the time** (constitutively), whether or not lactose is present.
</details>

<details><summary>7. Give two features of the human genome that were surprises from the Human Genome Project.</summary>

Any two: **less than 2%** codes for proteins; about **99.9%** of the sequence is shared by all people; repeated sequences make up a large part; functions were unknown for over half of the genes found; far fewer genes than expected (NCERT gives about 30,000; modern estimates are about 20,000 protein-coding).
</details>
