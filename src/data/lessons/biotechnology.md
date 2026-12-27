---
slug: biotechnology
title: Biotechnology: principles, processes, applications and ethics
subject: Biology
unit: Health, technology and environment
exams: neet, iiser-nest
level: Class 12 to NEET level
summary: How DNA is cut, joined, copied and put into living cells (restriction enzymes, gel electrophoresis, vectors like pBR322, PCR, bioreactors), what this has made possible in farming and medicine (Bt crops, RNA interference, recombinant insulin, gene therapy, molecular diagnosis, transgenic animals), and how India regulates it through the GEAC, with the patent and biopiracy debates.
refs:
  - NCERT Biology Class 12, Chapters on Biotechnology: Principles and Processes, and Biotechnology and its Applications | https://ncert.nic.in/textbook.php?lebo1=0-13
  - OpenStax Biology 2e, Chapter 17: Biotechnology and Genomics | https://openstax.org/books/biology-2e/pages/17-introduction
  - Wikipedia: pBR322 | https://en.wikipedia.org/wiki/PBR322
  - PIB (Ministry of Agriculture): India's first genome-edited rice varieties, May 2025 | https://pib.gov.in/PressReleasePage.aspx?PRID=2126802
sims:
  - dna | The DNA double helix in 3D
  - cell | Inside a cell, where recombinant proteins are made, in 3D
  - translation | From mRNA to protein in 3D
---

## Teaching a bacterium to make human insulin

Until the early 1980s, people with diabetes who needed insulin used insulin taken from the pancreases of slaughtered cattle and pigs. It worked, but it was not quite human insulin, it caused allergies in some people, and supply depended on slaughterhouses. Today almost all insulin comes from bacteria or yeast that carry a copy of the human insulin gene. The microbes do not know they are making a human protein; they simply read the DNA they were given.

Getting there needed four abilities: to **cut** DNA at exactly chosen places, to **join** pieces from different sources, to **copy** a piece many times, and to **put it into a cell** that will read it and make the protein in large vats. That is the core of modern **biotechnology**. The European Federation of Biotechnology defines it as the integration of natural science and organisms, cells, parts thereof and molecular analogues for products and services.

This lesson follows NCERT's two chapters: first the tools and steps, then the applications and the ethics. It builds on DNA structure, replication and gene expression from [molecular basis of inheritance](/lessons/molecular-basis-of-inheritance).

## The principles

Modern biotechnology rests on two core techniques:

- **Genetic engineering**: altering the chemistry of the genetic material (DNA and RNA), introducing it into host organisms and so changing the host's phenotype.
- **Bioprocess engineering**: maintaining a **sterile** (microbial contamination-free) environment in chemical engineering processes, so that only the desired microbe or eukaryotic cell grows in large numbers to make products such as antibiotics, vaccines and enzymes.

Why not just add any DNA to a cell? A piece of foreign DNA on its own cannot multiply in the host. It must be joined to a sequence called the **origin of replication (ori)**, which starts replication, so that the foreign DNA is copied along with it. That is why foreign DNA is always carried by a **vector**.

The first recombinant DNA was made in **1972** by **Stanley Cohen and Herbert Boyer**. They cut out a piece of DNA carrying an **antibiotic resistance gene** from a plasmid and linked it to a native plasmid of *Salmonella typhimurium*. Put into *E. coli*, the new plasmid replicated, making many copies: the antibiotic resistance gene had been **cloned**.

So the three basic steps of genetically modifying an organism are: identify DNA with the desirable genes; introduce it into the host; and maintain the introduced DNA in the host and transfer it to its progeny.

## The tools of recombinant DNA technology

### Restriction enzymes: molecular scissors

In 1963 two enzymes that restrict the growth of bacteriophages in *E. coli* were isolated: one added methyl groups to DNA, the other cut DNA. The latter is a **restriction endonuclease**. Five years later, ***Hind* II**, the first restriction endonuclease whose cutting depended on a **specific DNA sequence**, was isolated and characterised. It always cuts at a particular point by recognising a specific sequence of **six base pairs**, its **recognition sequence**. Today more than **900** restriction enzymes have been isolated from over **230 strains** of bacteria (NCERT's figures), each recognising a different sequence.

**Naming**: in ***Eco*RI**, the first letter comes from the genus (*Escherichia*), the next two from the species (*coli*), the next letter from the strain (R, for RY 13), and the Roman numeral gives the order in which enzymes were isolated from that strain.

Restriction enzymes belong to the **nucleases**. **Exonucleases** remove nucleotides from the ends of DNA; **endonucleases** cut at specific positions within it. Each restriction endonuclease inspects the length of a DNA molecule and, on finding its recognition sequence, binds and cuts each of the two strands of the double helix at specific points in their sugar-phosphate backbones.

**Palindromes**: the recognition sequences are **palindromic**: the sequence reads the same on the two strands when both are read in the same orientation ($5' \to 3'$). For *Eco*RI:

$$5'\text{-GAATTC-}3' \qquad 3'\text{-CTTAAG-}5'$$

Restriction enzymes cut the strands **a little away from the centre** of the palindrome, but between the same two bases on both strands. This leaves single-stranded overhangs at each end, called **sticky ends**, because they form hydrogen bonds with their complementary cut counterparts. This stickiness of the ends lets **DNA ligase** join pieces.

```figure EcoRI cuts between G and A on each strand of GAATTC. Because the cuts are staggered, each fragment keeps a single-stranded AATT overhang: a sticky end that will pair with any other DNA cut by EcoRI.
<svg viewBox="0 0 580 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="EcoRI cutting double-stranded DNA at the palindrome GAATTC: it cuts between G and A on both strands, leaving single-stranded AATT overhangs (sticky ends) that can pair with any fragment cut by the same enzyme">
<rect width="580" height="300" fill="#f7f8fe"/>
<g font-family="sans-serif" font-size="14" fill="#1b2160"><text x="20.0" y="22.0" font-size="14" text-anchor="start" fill="#1b2160" font-weight="bold">Before:</text><rect x="51.0" y="36.0" width="22.0" height="24.0" rx="3" fill="#ffffff" stroke="#64748b" stroke-width="1"/><text x="62.0" y="53.0" font-size="14" text-anchor="middle" fill="#1b2160">A</text><rect x="75.0" y="36.0" width="22.0" height="24.0" rx="3" fill="#ffffff" stroke="#64748b" stroke-width="1"/><text x="86.0" y="53.0" font-size="14" text-anchor="middle" fill="#1b2160">T</text><rect x="99.0" y="36.0" width="22.0" height="24.0" rx="3" fill="#ffffff" stroke="#64748b" stroke-width="1"/><text x="110.0" y="53.0" font-size="14" text-anchor="middle" fill="#1b2160">C</text><rect x="123.0" y="36.0" width="22.0" height="24.0" rx="3" fill="#ffffff" stroke="#64748b" stroke-width="1"/><text x="134.0" y="53.0" font-size="14" text-anchor="middle" fill="#1b2160">G</text><rect x="147.0" y="36.0" width="22.0" height="24.0" rx="3" fill="#fde3dc" stroke="#e8553a" stroke-width="1"/><text x="158.0" y="53.0" font-size="14" text-anchor="middle" fill="#1b2160" font-weight="bold">G</text><rect x="171.0" y="36.0" width="22.0" height="24.0" rx="3" fill="#fde3dc" stroke="#e8553a" stroke-width="1"/><text x="182.0" y="53.0" font-size="14" text-anchor="middle" fill="#1b2160" font-weight="bold">A</text><rect x="195.0" y="36.0" width="22.0" height="24.0" rx="3" fill="#fde3dc" stroke="#e8553a" stroke-width="1"/><text x="206.0" y="53.0" font-size="14" text-anchor="middle" fill="#1b2160" font-weight="bold">A</text><rect x="219.0" y="36.0" width="22.0" height="24.0" rx="3" fill="#fde3dc" stroke="#e8553a" stroke-width="1"/><text x="230.0" y="53.0" font-size="14" text-anchor="middle" fill="#1b2160" font-weight="bold">T</text><rect x="243.0" y="36.0" width="22.0" height="24.0" rx="3" fill="#fde3dc" stroke="#e8553a" stroke-width="1"/><text x="254.0" y="53.0" font-size="14" text-anchor="middle" fill="#1b2160" font-weight="bold">T</text><rect x="267.0" y="36.0" width="22.0" height="24.0" rx="3" fill="#fde3dc" stroke="#e8553a" stroke-width="1"/><text x="278.0" y="53.0" font-size="14" text-anchor="middle" fill="#1b2160" font-weight="bold">C</text><rect x="291.0" y="36.0" width="22.0" height="24.0" rx="3" fill="#ffffff" stroke="#64748b" stroke-width="1"/><text x="302.0" y="53.0" font-size="14" text-anchor="middle" fill="#1b2160">C</text><rect x="315.0" y="36.0" width="22.0" height="24.0" rx="3" fill="#ffffff" stroke="#64748b" stroke-width="1"/><text x="326.0" y="53.0" font-size="14" text-anchor="middle" fill="#1b2160">G</text><rect x="339.0" y="36.0" width="22.0" height="24.0" rx="3" fill="#ffffff" stroke="#64748b" stroke-width="1"/><text x="350.0" y="53.0" font-size="14" text-anchor="middle" fill="#1b2160">T</text><rect x="363.0" y="36.0" width="22.0" height="24.0" rx="3" fill="#ffffff" stroke="#64748b" stroke-width="1"/><text x="374.0" y="53.0" font-size="14" text-anchor="middle" fill="#1b2160">A</text><rect x="51.0" y="64.0" width="22.0" height="24.0" rx="3" fill="#ffffff" stroke="#64748b" stroke-width="1"/><text x="62.0" y="81.0" font-size="14" text-anchor="middle" fill="#1b2160">T</text><rect x="75.0" y="64.0" width="22.0" height="24.0" rx="3" fill="#ffffff" stroke="#64748b" stroke-width="1"/><text x="86.0" y="81.0" font-size="14" text-anchor="middle" fill="#1b2160">A</text><rect x="99.0" y="64.0" width="22.0" height="24.0" rx="3" fill="#ffffff" stroke="#64748b" stroke-width="1"/><text x="110.0" y="81.0" font-size="14" text-anchor="middle" fill="#1b2160">G</text><rect x="123.0" y="64.0" width="22.0" height="24.0" rx="3" fill="#ffffff" stroke="#64748b" stroke-width="1"/><text x="134.0" y="81.0" font-size="14" text-anchor="middle" fill="#1b2160">C</text><rect x="147.0" y="64.0" width="22.0" height="24.0" rx="3" fill="#fde3dc" stroke="#e8553a" stroke-width="1"/><text x="158.0" y="81.0" font-size="14" text-anchor="middle" fill="#1b2160" font-weight="bold">C</text><rect x="171.0" y="64.0" width="22.0" height="24.0" rx="3" fill="#fde3dc" stroke="#e8553a" stroke-width="1"/><text x="182.0" y="81.0" font-size="14" text-anchor="middle" fill="#1b2160" font-weight="bold">T</text><rect x="195.0" y="64.0" width="22.0" height="24.0" rx="3" fill="#fde3dc" stroke="#e8553a" stroke-width="1"/><text x="206.0" y="81.0" font-size="14" text-anchor="middle" fill="#1b2160" font-weight="bold">T</text><rect x="219.0" y="64.0" width="22.0" height="24.0" rx="3" fill="#fde3dc" stroke="#e8553a" stroke-width="1"/><text x="230.0" y="81.0" font-size="14" text-anchor="middle" fill="#1b2160" font-weight="bold">A</text><rect x="243.0" y="64.0" width="22.0" height="24.0" rx="3" fill="#fde3dc" stroke="#e8553a" stroke-width="1"/><text x="254.0" y="81.0" font-size="14" text-anchor="middle" fill="#1b2160" font-weight="bold">A</text><rect x="267.0" y="64.0" width="22.0" height="24.0" rx="3" fill="#fde3dc" stroke="#e8553a" stroke-width="1"/><text x="278.0" y="81.0" font-size="14" text-anchor="middle" fill="#1b2160" font-weight="bold">G</text><rect x="291.0" y="64.0" width="22.0" height="24.0" rx="3" fill="#ffffff" stroke="#64748b" stroke-width="1"/><text x="302.0" y="81.0" font-size="14" text-anchor="middle" fill="#1b2160">G</text><rect x="315.0" y="64.0" width="22.0" height="24.0" rx="3" fill="#ffffff" stroke="#64748b" stroke-width="1"/><text x="326.0" y="81.0" font-size="14" text-anchor="middle" fill="#1b2160">C</text><rect x="339.0" y="64.0" width="22.0" height="24.0" rx="3" fill="#ffffff" stroke="#64748b" stroke-width="1"/><text x="350.0" y="81.0" font-size="14" text-anchor="middle" fill="#1b2160">A</text><rect x="363.0" y="64.0" width="22.0" height="24.0" rx="3" fill="#ffffff" stroke="#64748b" stroke-width="1"/><text x="374.0" y="81.0" font-size="14" text-anchor="middle" fill="#1b2160">T</text><text x="46.0" y="55.0" font-size="13" text-anchor="end" fill="#64748b">5′</text><text x="46.0" y="83.0" font-size="13" text-anchor="end" fill="#64748b">3′</text><text x="390.0" y="55.0" font-size="13" text-anchor="start" fill="#64748b">3′</text><text x="390.0" y="83.0" font-size="13" text-anchor="start" fill="#64748b">5′</text><path d="M170.0,32 L170.0,64 L266.0,64 L266.0,96" fill="none" stroke="#e8553a" stroke-width="2.5" stroke-dasharray="5 3"/><text x="170.0" y="28.0" font-size="13" text-anchor="middle" fill="#e8553a" font-weight="bold">cut</text><text x="266.0" y="110.0" font-size="13" text-anchor="middle" fill="#e8553a" font-weight="bold">cut</text><text x="495.0" y="40.0" font-size="13" text-anchor="middle" fill="#64748b">palindrome:</text><text x="495.0" y="58.0" font-size="13" text-anchor="middle" fill="#64748b">GAATTC reads</text><text x="495.0" y="74.0" font-size="13" text-anchor="middle" fill="#64748b">the same 5′→3′</text><text x="495.0" y="90.0" font-size="13" text-anchor="middle" fill="#64748b">on both strands</text><text x="20.0" y="136.0" font-size="14" text-anchor="start" fill="#1b2160" font-weight="bold">After:</text><rect x="11.0" y="146.0" width="22.0" height="24.0" rx="3" fill="#ffffff" stroke="#64748b" stroke-width="1"/><text x="22.0" y="163.0" font-size="14" text-anchor="middle" fill="#1b2160">A</text><rect x="35.0" y="146.0" width="22.0" height="24.0" rx="3" fill="#ffffff" stroke="#64748b" stroke-width="1"/><text x="46.0" y="163.0" font-size="14" text-anchor="middle" fill="#1b2160">T</text><rect x="59.0" y="146.0" width="22.0" height="24.0" rx="3" fill="#ffffff" stroke="#64748b" stroke-width="1"/><text x="70.0" y="163.0" font-size="14" text-anchor="middle" fill="#1b2160">C</text><rect x="83.0" y="146.0" width="22.0" height="24.0" rx="3" fill="#ffffff" stroke="#64748b" stroke-width="1"/><text x="94.0" y="163.0" font-size="14" text-anchor="middle" fill="#1b2160">G</text><rect x="107.0" y="146.0" width="22.0" height="24.0" rx="3" fill="#fde3dc" stroke="#e8553a" stroke-width="1"/><text x="118.0" y="163.0" font-size="14" text-anchor="middle" fill="#1b2160" font-weight="bold">G</text><rect x="11.0" y="174.0" width="22.0" height="24.0" rx="3" fill="#ffffff" stroke="#64748b" stroke-width="1"/><text x="22.0" y="191.0" font-size="14" text-anchor="middle" fill="#1b2160">T</text><rect x="35.0" y="174.0" width="22.0" height="24.0" rx="3" fill="#ffffff" stroke="#64748b" stroke-width="1"/><text x="46.0" y="191.0" font-size="14" text-anchor="middle" fill="#1b2160">A</text><rect x="59.0" y="174.0" width="22.0" height="24.0" rx="3" fill="#ffffff" stroke="#64748b" stroke-width="1"/><text x="70.0" y="191.0" font-size="14" text-anchor="middle" fill="#1b2160">G</text><rect x="83.0" y="174.0" width="22.0" height="24.0" rx="3" fill="#ffffff" stroke="#64748b" stroke-width="1"/><text x="94.0" y="191.0" font-size="14" text-anchor="middle" fill="#1b2160">C</text><rect x="107.0" y="174.0" width="22.0" height="24.0" rx="3" fill="#fde3dc" stroke="#e8553a" stroke-width="1"/><text x="118.0" y="191.0" font-size="14" text-anchor="middle" fill="#1b2160" font-weight="bold">C</text><rect x="131.0" y="174.0" width="22.0" height="24.0" rx="3" fill="#fde3dc" stroke="#e8553a" stroke-width="1"/><text x="142.0" y="191.0" font-size="14" text-anchor="middle" fill="#1b2160" font-weight="bold">T</text><rect x="155.0" y="174.0" width="22.0" height="24.0" rx="3" fill="#fde3dc" stroke="#e8553a" stroke-width="1"/><text x="166.0" y="191.0" font-size="14" text-anchor="middle" fill="#1b2160" font-weight="bold">T</text><rect x="179.0" y="174.0" width="22.0" height="24.0" rx="3" fill="#fde3dc" stroke="#e8553a" stroke-width="1"/><text x="190.0" y="191.0" font-size="14" text-anchor="middle" fill="#1b2160" font-weight="bold">A</text><rect x="203.0" y="174.0" width="22.0" height="24.0" rx="3" fill="#fde3dc" stroke="#e8553a" stroke-width="1"/><text x="214.0" y="191.0" font-size="14" text-anchor="middle" fill="#1b2160" font-weight="bold">A</text><rect x="211.0" y="146.0" width="22.0" height="24.0" rx="3" fill="#fde3dc" stroke="#e8553a" stroke-width="1"/><text x="222.0" y="163.0" font-size="14" text-anchor="middle" fill="#1b2160" font-weight="bold">A</text><rect x="235.0" y="146.0" width="22.0" height="24.0" rx="3" fill="#fde3dc" stroke="#e8553a" stroke-width="1"/><text x="246.0" y="163.0" font-size="14" text-anchor="middle" fill="#1b2160" font-weight="bold">A</text><rect x="259.0" y="146.0" width="22.0" height="24.0" rx="3" fill="#fde3dc" stroke="#e8553a" stroke-width="1"/><text x="270.0" y="163.0" font-size="14" text-anchor="middle" fill="#1b2160" font-weight="bold">T</text><rect x="283.0" y="146.0" width="22.0" height="24.0" rx="3" fill="#fde3dc" stroke="#e8553a" stroke-width="1"/><text x="294.0" y="163.0" font-size="14" text-anchor="middle" fill="#1b2160" font-weight="bold">T</text><rect x="307.0" y="146.0" width="22.0" height="24.0" rx="3" fill="#fde3dc" stroke="#e8553a" stroke-width="1"/><text x="318.0" y="163.0" font-size="14" text-anchor="middle" fill="#1b2160" font-weight="bold">C</text><rect x="331.0" y="146.0" width="22.0" height="24.0" rx="3" fill="#ffffff" stroke="#64748b" stroke-width="1"/><text x="342.0" y="163.0" font-size="14" text-anchor="middle" fill="#1b2160">C</text><rect x="355.0" y="146.0" width="22.0" height="24.0" rx="3" fill="#ffffff" stroke="#64748b" stroke-width="1"/><text x="366.0" y="163.0" font-size="14" text-anchor="middle" fill="#1b2160">G</text><rect x="379.0" y="146.0" width="22.0" height="24.0" rx="3" fill="#ffffff" stroke="#64748b" stroke-width="1"/><text x="390.0" y="163.0" font-size="14" text-anchor="middle" fill="#1b2160">T</text><rect x="403.0" y="146.0" width="22.0" height="24.0" rx="3" fill="#ffffff" stroke="#64748b" stroke-width="1"/><text x="414.0" y="163.0" font-size="14" text-anchor="middle" fill="#1b2160">A</text><rect x="307.0" y="174.0" width="22.0" height="24.0" rx="3" fill="#fde3dc" stroke="#e8553a" stroke-width="1"/><text x="318.0" y="191.0" font-size="14" text-anchor="middle" fill="#1b2160" font-weight="bold">G</text><rect x="331.0" y="174.0" width="22.0" height="24.0" rx="3" fill="#ffffff" stroke="#64748b" stroke-width="1"/><text x="342.0" y="191.0" font-size="14" text-anchor="middle" fill="#1b2160">G</text><rect x="355.0" y="174.0" width="22.0" height="24.0" rx="3" fill="#ffffff" stroke="#64748b" stroke-width="1"/><text x="366.0" y="191.0" font-size="14" text-anchor="middle" fill="#1b2160">C</text><rect x="379.0" y="174.0" width="22.0" height="24.0" rx="3" fill="#ffffff" stroke="#64748b" stroke-width="1"/><text x="390.0" y="191.0" font-size="14" text-anchor="middle" fill="#1b2160">A</text><rect x="403.0" y="174.0" width="22.0" height="24.0" rx="3" fill="#ffffff" stroke="#64748b" stroke-width="1"/><text x="414.0" y="191.0" font-size="14" text-anchor="middle" fill="#1b2160">T</text><text x="70.0" y="225.0" font-size="13" text-anchor="middle" fill="#2a3bd1" font-weight="bold">left fragment</text><text x="366.0" y="225.0" font-size="13" text-anchor="middle" fill="#2a3bd1" font-weight="bold">right fragment</text><text x="218.0" y="250.0" font-size="13" text-anchor="middle" fill="#e8553a" font-weight="bold">single-stranded AATT overhangs = sticky ends</text><text x="290.0" y="276.0" font-size="13" text-anchor="middle" fill="#64748b">Complementary sticky ends from any EcoRI-cut DNA can pair; DNA ligase seals them.</text></g></svg>
```

> The trick: cut the vector and the source DNA with the **same** restriction enzyme, so their sticky ends match; then **DNA ligase** seals them into recombinant DNA.

### Gel electrophoresis: separating the pieces

The fragments are separated by **gel electrophoresis**. DNA is **negatively charged** (its phosphate groups), so in an electric field it moves towards the **anode** (positive electrode). The commonly used matrix is **agarose**, a natural polymer extracted from seaweeds. The gel acts as a sieve, so fragments separate by **size**: the **smaller the fragment, the farther it moves**. The separated DNA is stained with **ethidium bromide** and exposed to UV light, when it shows as bright **orange bands**. The bands are cut out of the gel and the DNA extracted from the gel piece, called **elution**. The purified fragments are then used in constructing recombinant DNA.

### Cloning vectors

Plasmids and bacteriophages can replicate inside bacterial cells independently of the chromosomal DNA. Bacteriophages, because of their high numbers per cell, have very high copy numbers; some plasmids have only one or two copies per cell, others 15 to 100. When we link an alien piece of DNA to them, it is multiplied along with them. A cloning vector needs:

1. **Origin of replication (ori)**: where replication starts. It also controls the **copy number** of the linked DNA, so to get many copies of the target DNA it should be cloned in a vector whose ori supports a high copy number.
2. **Selectable marker**: a gene that helps identify and eliminate **non-transformants** and selectively permit the growth of transformants. Genes for resistance to antibiotics such as **ampicillin, chloramphenicol, tetracycline or kanamycin** are useful markers for *E. coli*. (A normal *E. coli* cell carries no resistance to these.)
3. **Cloning sites**: to link the alien DNA, the vector needs very few, preferably **single**, recognition sites for the commonly used restriction enzymes. More than one site for an enzyme would cut the vector into several pieces.
4. **Vectors for plants and animals**: ***Agrobacterium tumefaciens***, a pathogen of several dicot plants, delivers a piece of DNA called **T-DNA** that transforms normal plant cells into a tumour. Its **tumour-inducing (Ti) plasmid** has been modified so that it is no longer pathogenic but can still deliver genes of interest into plants. Similarly, **retroviruses**, which can turn normal animal cells into cancerous ones, have been **disarmed** and are used to deliver desirable genes into animal cells.

```figure The E. coli cloning vector pBR322, drawn to scale from its published sequence. Two resistance genes (ampR and tetR) act as selectable markers, ori controls replication, rop codes for proteins involved in plasmid replication, and single restriction sites sit inside and outside the two genes.
<svg viewBox="0 0 580 360" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Map of the plasmid vector pBR322, 4361 base pairs, drawn to scale: the ampicillin and tetracycline resistance genes, the origin of replication and rop, and restriction sites EcoRI, ClaI, HindIII, BamHI, SalI, PvuII, PstI and PvuI">
<rect width="580" height="360" fill="#f7f8fe"/>
<g font-family="sans-serif" font-size="14" fill="#1b2160"><circle cx="270" cy="190" r="120" fill="none" stroke="#1b2160" stroke-width="2"/><path d="M284.8,70.9 A120,120 0 0,1 385.7,221.7" fill="none" stroke="#15803d" stroke-width="12"/><path d="M150.1,186.2 A120,120 0 0,1 234.6,75.3" fill="none" stroke="#2a3bd1" stroke-width="12"/><path d="M314.8,301.3 A120,120 0 0,1 282.9,309.3" fill="none" stroke="#7c3aed" stroke-width="12"/><text x="339.8" y="143.3" font-size="15" text-anchor="middle" fill="#15803d" font-weight="bold">tetᴿ</text><text x="203.2" y="139.1" font-size="15" text-anchor="middle" fill="#2a3bd1" font-weight="bold">ampᴿ</text><text x="291.4" y="280.4" font-size="14" text-anchor="middle" fill="#7c3aed" font-weight="bold">rop</text><circle cx="211.5" cy="294.8" r="7" fill="#b7791f"/><text x="224.2" y="277.1" font-size="14" text-anchor="middle" fill="#b7791f" font-weight="bold">ori</text><line x1="269.6" y1="66.0" x2="269.6" y2="54.0" stroke="#1b2160" stroke-width="1.8"/><text x="231.5" y="45.9" font-size="13" text-anchor="middle" fill="#e8553a" font-weight="bold">EcoRI</text><line x1="274.1" y1="66.1" x2="274.5" y2="54.1" stroke="#1b2160" stroke-width="1.8"/><text x="275.7" y="23.1" font-size="13" text-anchor="middle" fill="#e8553a" font-weight="bold">ClaI</text><line x1="275.2" y1="66.1" x2="275.7" y2="54.1" stroke="#1b2160" stroke-width="1.8"/><text x="314.3" y="47.5" font-size="13" text-anchor="middle" fill="#e8553a" font-weight="bold">HindIII</text><line x1="333.8" y1="83.7" x2="340.0" y2="73.4" stroke="#1b2160" stroke-width="1.8"/><text x="349.2" y="62.9" font-size="13" text-anchor="start" fill="#e8553a" font-weight="bold">BamHI</text><line x1="370.0" y1="116.7" x2="379.7" y2="109.6" stroke="#1b2160" stroke-width="1.8"/><text x="394.2" y="103.9" font-size="13" text-anchor="start" fill="#e8553a" font-weight="bold">SalI</text><line x1="290.7" y1="312.3" x2="292.7" y2="324.1" stroke="#1b2160" stroke-width="1.8"/><text x="295.7" y="346.8" font-size="13" text-anchor="middle" fill="#e8553a" font-weight="bold">PvuII</text><line x1="160.3" y1="132.2" x2="149.6" y2="126.7" stroke="#1b2160" stroke-width="1.8"/><text x="133.7" y="123.3" font-size="13" text-anchor="end" fill="#e8553a" font-weight="bold">PstI</text><line x1="172.5" y1="113.4" x2="163.1" y2="106.0" stroke="#1b2160" stroke-width="1.8"/><text x="148.9" y="99.9" font-size="13" text-anchor="end" fill="#e8553a" font-weight="bold">PvuI</text><text x="270.0" y="184.0" font-size="15" text-anchor="middle" fill="#1b2160" font-weight="bold">pBR322</text><text x="270.0" y="204.0" font-size="13" text-anchor="middle" fill="#64748b">4361 bp</text><text x="410.0" y="330.0" font-size="13" text-anchor="start" fill="#15803d">BamHI, SalI: inside tetᴿ</text><text x="410.0" y="348.0" font-size="13" text-anchor="start" fill="#2a3bd1">PstI, PvuI: inside ampᴿ</text></g></svg>
```

### Insertional inactivation: telling recombinants apart

Suppose we insert foreign DNA at the ***Bam*HI** site of pBR322, which lies inside the **tetracycline resistance** gene. Three kinds of cells result: those that took up **no plasmid**, those with the **plain plasmid** (no insert), and those with the **recombinant plasmid**.

- On **ampicillin** medium, only cells with a plasmid (plain or recombinant) grow: the ampicillin gene is untouched.
- On **tetracycline** medium, cells with the plain plasmid grow, but recombinants **do not**, because the insert has broken the tetracycline gene.

So recombinants are the colonies that grow on ampicillin **but not** on tetracycline. Loss of a gene's function because foreign DNA was inserted into it is **insertional inactivation**. Because this needs plating on two media at once (**replica plating**), it is cumbersome.

A neater method uses the gene for the enzyme **β-galactosidase**. Recombinant DNA is inserted within its coding sequence, inactivating it. With a chromogenic substrate in the medium, colonies **without an insert** make the enzyme and turn **blue**; colonies **with an insert** cannot, and stay **colourless (white)**.

### Competent hosts: getting DNA into cells

DNA is a hydrophilic molecule and cannot pass through cell membranes, so the cell must be made **competent** to take it up.

- **Bacteria**: treat with a specific concentration of a divalent cation such as **calcium**, which increases the efficiency of DNA entry through pores in the cell wall. Then incubate the cells with recombinant DNA on ice, place them briefly at **42 °C (heat shock)**, and put them back on ice.
- **Micro-injection**: recombinant DNA is injected directly into the **nucleus** of an animal cell.
- **Biolistics (gene gun)**: plant cells are bombarded with high-velocity micro-particles of **gold or tungsten** coated with DNA.
- **Disarmed pathogen vectors**: allowed to infect the cell, they transfer the recombinant DNA into the host.

## The processes, step by step

### 1. Isolating the DNA

DNA is enclosed within membranes along with other macromolecules (RNA, proteins, polysaccharides, lipids). The cells are broken open with enzymes chosen for the cell wall: **lysozyme** (bacteria), **cellulase** (plant cells) or **chitinase** (fungi). RNA is removed with **ribonuclease**, proteins with **protease**, and other molecules by appropriate treatments. Purified DNA finally precipitates out on adding **chilled ethanol**, and appears as a collection of fine threads in the suspension, which can be spooled.

### 2. Cutting at specific locations

Purified DNA is incubated with the restriction enzyme at its optimal conditions, and the progress of digestion is checked by **agarose gel electrophoresis**. The vector is cut with the **same** enzyme. The cut gene of interest and the cut vector are mixed with **ligase**, forming **recombinant DNA**.

### 3. Amplifying the gene of interest: PCR

**PCR** stands for **polymerase chain reaction** (invented by Kary Mullis). It makes multiple copies of a gene, or DNA, of interest **in vitro** using two sets of **primers** (small chemically synthesised oligonucleotides complementary to regions of the DNA) and a DNA polymerase.

1. **Denaturation**: heat separates the two DNA strands.
2. **Annealing**: on cooling, the primers bind to their complementary sites on each strand.
3. **Extension**: the polymerase extends the primers using the nucleotides provided and the genomic DNA as template.

The enzyme is a **thermostable DNA polymerase** isolated from the bacterium ***Thermus aquaticus*** (**Taq polymerase**), which stays active during the high temperature of the denaturation step. If the process is repeated many times, the segment can be amplified to about **a billion copies**: each cycle doubles the number, and $2^{30} \approx 1.07 \times 10^9$.

```figure One PCR cycle (temperatures are typical values) and how the copy number grows. In the ideal case each cycle doubles the target, so 30 cycles give about a billion copies from a single molecule.
<svg viewBox="0 0 580 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="One PCR cycle in three steps, denaturation at about 94 degrees, primer annealing at about 50 to 65 degrees and extension by Taq polymerase at about 72 degrees, with the number of copies doubling each cycle">
<rect width="580" height="300" fill="#f7f8fe"/>
<g font-family="sans-serif" font-size="14" fill="#1b2160"><rect x="40.0" y="30.0" width="150.0" height="140.0" rx="10" fill="#ffffff" stroke="#e8553a" stroke-width="1.8"/><text x="115.0" y="52.0" font-size="14" text-anchor="middle" fill="#e8553a" font-weight="bold">1. Denaturation</text><text x="115.0" y="70.0" font-size="13" text-anchor="middle" fill="#64748b">about 94 °C</text><line x1="60.0" y1="105.0" x2="170.0" y2="95.0" stroke="#1b2160" stroke-width="3"/><line x1="60.0" y1="130.0" x2="170.0" y2="140.0" stroke="#1b2160" stroke-width="3"/><text x="115.0" y="160.0" font-size="13" text-anchor="middle" fill="#1b2160">strands separate</text><line x1="192.0" y1="100.0" x2="210.0" y2="100.0" stroke="#1b2160" stroke-width="1.8"/><polygon points="218.0,100.0 210.0,96.4 210.0,103.6" fill="#1b2160"/><rect x="220.0" y="30.0" width="150.0" height="140.0" rx="10" fill="#ffffff" stroke="#2a3bd1" stroke-width="1.8"/><text x="295.0" y="52.0" font-size="14" text-anchor="middle" fill="#2a3bd1" font-weight="bold">2. Annealing</text><text x="295.0" y="70.0" font-size="13" text-anchor="middle" fill="#64748b">about 50 to 65 °C</text><line x1="240.0" y1="100.0" x2="350.0" y2="100.0" stroke="#1b2160" stroke-width="3"/><line x1="240.0" y1="135.0" x2="350.0" y2="135.0" stroke="#1b2160" stroke-width="3"/><line x1="320.0" y1="110.0" x2="350.0" y2="110.0" stroke="#2a3bd1" stroke-width="5"/><line x1="240.0" y1="125.0" x2="270.0" y2="125.0" stroke="#2a3bd1" stroke-width="5"/><text x="295.0" y="160.0" font-size="13" text-anchor="middle" fill="#1b2160">primers bind</text><line x1="372.0" y1="100.0" x2="390.0" y2="100.0" stroke="#1b2160" stroke-width="1.8"/><polygon points="398.0,100.0 390.0,96.4 390.0,103.6" fill="#1b2160"/><rect x="400.0" y="30.0" width="150.0" height="140.0" rx="10" fill="#ffffff" stroke="#15803d" stroke-width="1.8"/><text x="475.0" y="52.0" font-size="14" text-anchor="middle" fill="#15803d" font-weight="bold">3. Extension</text><text x="475.0" y="70.0" font-size="13" text-anchor="middle" fill="#64748b">about 72 °C</text><line x1="420.0" y1="100.0" x2="530.0" y2="100.0" stroke="#1b2160" stroke-width="3"/><line x1="420.0" y1="135.0" x2="530.0" y2="135.0" stroke="#1b2160" stroke-width="3"/><line x1="440.0" y1="110.0" x2="530.0" y2="110.0" stroke="#15803d" stroke-width="5"/><line x1="420.0" y1="125.0" x2="510.0" y2="125.0" stroke="#15803d" stroke-width="5"/><text x="475.0" y="160.0" font-size="13" text-anchor="middle" fill="#1b2160">Taq polymerase copies</text><path d="M490,170 C490,205 100,205 100,174" fill="none" stroke="#64748b" stroke-width="1.6" stroke-dasharray="5 4"/><polygon points="100,170 95,180 105,180" fill="#64748b"/><text x="295.0" y="215.0" font-size="13" text-anchor="middle" fill="#64748b" font-weight="bold">repeat: copies double every cycle</text><text x="60.0" y="262.0" font-size="13" text-anchor="middle" fill="#1b2160">start: 1</text><text x="150.0" y="262.0" font-size="13" text-anchor="middle" fill="#1b2160">1 cycle: 2</text><text x="240.0" y="262.0" font-size="13" text-anchor="middle" fill="#1b2160">2: 4</text><text x="330.0" y="262.0" font-size="13" text-anchor="middle" fill="#1b2160">3: 8</text><text x="420.0" y="262.0" font-size="13" text-anchor="middle" fill="#1b2160">10: 1024</text><text x="520.0" y="262.0" font-size="13" text-anchor="middle" fill="#1b2160" font-weight="bold">30: ≈1.07 × 10⁹</text><text x="290.0" y="288.0" font-size="13" text-anchor="middle" fill="#64748b">copies of the target after n cycles = 2ⁿ (per starting molecule, in the ideal case)</text></g></svg>
```

### 4. Inserting the recombinant DNA into the host and selecting transformants

There are several ways to introduce the ligated DNA into recipient cells, described above. The cells take up the DNA present in their surroundings. If the recombinant DNA carries a gene for resistance to an antibiotic (ampicillin, say) and the cells are transferred to agar plates containing ampicillin, only **transformants** grow; the rest die. Selection by insertional inactivation then picks out the recombinants.

### 5. Obtaining the foreign gene product

When a protein-encoding gene is expressed in a heterologous host, it is a **recombinant protein**. To produce it in large quantities, the cells are grown in a continuous culture system, where used medium is drained out from one side while fresh medium is added from the other, keeping the cells in their physiologically most active **log or exponential phase**.

Small volumes of culture cannot yield appreciable quantities, so large vessels called **bioreactors** (about **100 to 1000 litres**) are used, where raw materials are biologically converted into specific products under optimal conditions of temperature, pH, substrate, salts, vitamins and oxygen. The most commonly used is the **stirred-tank bioreactor**, usually cylindrical or with a curved base to help mix the contents. Its **stirrer** mixes the contents and makes oxygen available throughout. A bioreactor has an **agitator system, an oxygen delivery system, a foam control system, a temperature control system, a pH control system, and sampling ports** so that small volumes can be withdrawn periodically.

### 6. Downstream processing

After the biosynthetic stage, the product has to go through a series of processes before it is ready for marketing. These are **separation and purification** (together, **downstream processing**). The product is formulated with suitable preservatives and, for drugs, goes through thorough **clinical trials**. Strict **quality control** testing is required for each product. Downstream processing and quality control vary from product to product.

## Applications in agriculture

There are three options for increasing food production: agrochemical-based agriculture, organic agriculture, and genetically engineered crop-based agriculture. Plants, bacteria, fungi and animals whose genes have been altered by manipulation are **genetically modified organisms (GMOs)**. GM plants have been useful in many ways:

- made crops **more tolerant to abiotic stresses** (cold, drought, salt, heat);
- **reduced reliance on chemical pesticides** (pest-resistant crops);
- helped **reduce post-harvest losses**;
- increased the **efficiency of mineral usage** by plants (preventing early exhaustion of soil fertility);
- **enhanced nutritional value** of food, for example **Golden rice**, rice enriched with vitamin A;
- tailor-made plants to supply alternative resources to industry (starches, fuels, pharmaceuticals).

### Bt crops

**Bt** stands for ***Bacillus thuringiensis***, a soil bacterium. Some strains produce proteins that kill certain insects: **lepidopterans** (tobacco budworm, armyworm), **coleopterans** (beetles) and **dipterans** (flies, mosquitoes).

How the toxin works, and why it does not kill the bacterium itself: *B. thuringiensis* makes the protein crystals during a particular phase of its growth as an **inactive protoxin**. When an insect eats it, the **alkaline pH of the insect gut** solubilises the crystals and converts the protoxin into an **active toxin**. The activated toxin binds to the surface of **midgut epithelial cells** and creates **pores**, causing the cells to swell and burst (**lyse**), and the insect dies.

The toxin is coded by genes named ***cry***. The proteins encoded by ***cryIAc*** and ***cryIIAb*** control **cotton bollworms**; that of ***cryIAb*** controls the **corn borer**. The specific *Bt* toxin genes are isolated and incorporated into crop plants such as cotton (**Bt cotton**), so the plant makes its own insecticide.

### Pest resistance by RNA interference

The nematode ***Meloidogyne incognita*** infects the roots of tobacco plants and causes a great reduction in yield. A strategy based on **RNA interference (RNAi)** prevents this. RNAi takes place in all eukaryotic organisms as a method of cellular defence: it involves **silencing a specific mRNA** because a complementary double-stranded RNA (dsRNA) binds to it and prevents its translation.

Using *Agrobacterium* vectors, nematode-specific genes were introduced into the host plant so that the plant produced **both sense and anti-sense RNA** for them. The two RNAs, being complementary, formed **dsRNA**, which started RNAi and silenced the specific mRNA of the nematode. As a result the parasite **could not survive** in a transgenic host expressing the specific interfering RNA, and the plant was protected.

## Applications in medicine

Recombinant DNA technology lets therapeutic drugs be mass-produced safely and more effectively, and recombinant therapeutics do not induce unwanted immunological responses, as is common with similar products isolated from non-human sources. NCERT notes that about **30 recombinant therapeutics** had been approved for human use worldwide, of which **12** were being marketed in India; these figures date from when the book was written, and the numbers today are far larger.

### Genetically engineered insulin

Insulin in mammals is made as a **pro-hormone** (proinsulin), which contains an extra stretch called the **C peptide**. The C peptide is removed during maturation, leaving the mature hormone of two short polypeptide chains, **chain A and chain B**, linked by disulphide bridges.

The challenge was to get insulin assembled into a mature form. In **1983, Eli Lilly**, an American company, prepared **two DNA sequences corresponding to chains A and B** of human insulin and introduced them into **plasmids of *E. coli*** to produce the chains **separately**. Chains A and B were extracted and **combined by creating disulphide bonds** to form human insulin. (Chain A has 21 amino acids and chain B 30, a detail beyond NCERT.)

### Gene therapy

**Gene therapy** is a collection of methods that allows correction of a gene defect diagnosed in a child or embryo: genes are inserted into a person's cells and tissues to treat a disease, and a normal gene is delivered to compensate for the non-functional one.

The first clinical gene therapy was given in **1990** to a **4-year-old girl with adenosine deaminase (ADA) deficiency**. The ADA enzyme is crucial for the immune system to function; its deficiency is caused by the deletion of the gene for it. Some children can be cured by bone marrow transplantation; others by **enzyme replacement therapy**, in which functional ADA is given by injection, but neither approach is completely curative. In gene therapy, **lymphocytes** from the patient's blood are grown in culture, a functional **ADA cDNA** is introduced into them using a **retroviral vector**, and the cells are returned to the patient. These cells are not immortal, so the patient needs periodic infusions of such genetically engineered lymphocytes. NCERT notes that if the gene isolated from **marrow cells** producing ADA is introduced into cells at **early embryonic stages**, it could be a permanent cure.

### Molecular diagnosis

For effective treatment, early diagnosis and understanding of the pathophysiology are essential. Conventional methods (serum and urine analysis) cannot detect a pathogen early. Three techniques help:

- **PCR**: very low concentrations of a bacterium or virus (when symptoms have not yet appeared) can be detected by amplifying their nucleic acid. PCR is now routinely used to detect **HIV** in suspected AIDS patients, and to detect **mutations in genes** in suspected cancer patients.
- **Probes**: a single-stranded DNA or RNA tagged with a radioactive molecule is allowed to hybridise to its complementary DNA in a clone of cells, followed by detection by **autoradiography**. A clone with a mutated gene will not appear on the photographic film, because the probe does not complement the mutated gene.
- **ELISA**: based on the principle of **antigen-antibody interaction**. Infection by a pathogen can be detected by the presence of antigens (proteins, glycoproteins and so on) or by detecting the antibodies synthesised against the pathogen.

### Transgenic animals

Animals whose DNA has been manipulated to possess and express an extra (foreign) gene are **transgenic animals**: rats, rabbits, pigs, sheep, cows and fish have been made, but over **95%** of all existing transgenic animals are **mice**. Reasons for making them:

- **Normal physiology and development**: studying how genes are regulated and how they affect body functions and development (for example, complex growth factors such as insulin-like growth factor).
- **Study of disease**: many transgenic animals are designed as models for human diseases (cancer, cystic fibrosis, rheumatoid arthritis, Alzheimer's), to investigate new treatments.
- **Biological products**: medicines may be made using transgenic animals. Human protein **α-1-antitrypsin**, used to treat **emphysema**, is one example. In **1997** the first transgenic cow, **Rosie**, produced human protein-enriched milk (**2.4 grams per litre**), containing the human **alpha-lactalbumin**, nutritionally a more balanced product for human babies than natural cow milk.
- **Vaccine safety**: transgenic mice were developed for testing the safety of vaccines before they are used on humans; **polio vaccine** was tested on mice.
- **Chemical safety testing (toxicity testing)**: transgenic animals carrying genes that make them more sensitive to toxic substances give results in less time.

## Ethics, regulation and patents in India

### The GEAC

Manipulating living organisms can cause unpredictable results when such organisms are introduced into an ecosystem. So the Indian Government has set up organisations such as the **GEAC (Genetic Engineering Appraisal Committee)**, which makes decisions regarding the **validity of GM research** and the **safety of introducing GM organisms** for public services. (It sits under the Ministry of Environment, Forest and Climate Change; its name was changed from "Approval" to "Appraisal" in 2010.)

Some milestones, as of December 2026 and in neutral terms:

- **Bt cotton** was approved for commercial cultivation in **2002**, and remains, as far as we could confirm, the only GM food or fibre crop approved for commercial cultivation in India.
- **Bt brinjal** was cleared by the GEAC in 2009, but the government placed a **moratorium** on its release in 2010.
- **GM mustard (DMH-11)** received GEAC approval for environmental release in **October 2022**. The approval was challenged in the Supreme Court, which gave a **split verdict in July 2024**, referring the matter to a larger bench and directing the government to frame a **national policy on GM crops**. Check the latest position before quoting it.
- In **May 2025**, India released its first two **genome-edited rice varieties** (DRR Dhan 100 Kamala and Pusa DST Rice 1), developed by ICAR institutes. They were made by editing the plants' own genes without inserting foreign DNA, a category that Indian rules since 2022 exempt from the GM regulations.

Supporters point to higher yields, lower pesticide use and drought tolerance; critics raise concerns about biosafety, effects on biodiversity, the rise of resistant pests, and farmers' dependence on seed companies. These are live public debates.

### Patents, biopiracy and basmati

Some companies have been granted **patents** for products and technologies that make use of genetic materials, plants and other biological resources that have long been identified, developed and used by farmers and indigenous people of a country.

- **Rice** is an important food grain, and India alone has an estimated **200,000 varieties** of rice (NCERT's figure in this chapter; its biodiversity chapter speaks of more than 50,000 genetically different strains). **Basmati** is distinct for its unique aroma and flavour, and **27 documented varieties** of basmati are grown in India. There is reference to basmati in ancient texts and folklore. In **1997**, an American company got patent rights on basmati rice through the **US Patent and Trademark Office**, allowing it to sell a "new" variety of basmati in the US and abroad. This "new" variety had been derived from Indian farmers' varieties, crossed with semi-dwarf varieties and claimed as an invention.
- Several attempts have also been made to patent uses, products and processes based on Indian traditional herbal medicines, such as **turmeric and neem**.

**Biopiracy** is the use of bio-resources by multinational companies and other organisations without proper authorisation from the countries and people concerned, and without compensatory payment. Most industrialised nations are rich financially but poor in biodiversity and traditional knowledge, while developing countries are rich in both. NCERT notes a growing realisation of the injustice and inadequate compensation, and some nations are developing laws to prevent unauthorised exploitation of their bio-resources and traditional knowledge. The Indian Parliament has cleared the **second amendment of the Indian Patents Bill**, which takes such issues into consideration, including patent terms, emergency provisions, and research and development initiative.

## Worked examples

### Example 1 (easy): reading a restriction enzyme's name

What does each part of the name *Hin*dIII mean, given that it comes from *Haemophilus influenzae* strain Rd?

*Hin* = genus *Haemophilus* (H) + species *influenzae* (in); **d** = strain Rd; **III** = the **third** enzyme isolated from that strain.

### Example 2 (easy): how far does each band run?

Three fragments of 500, 2000 and 5000 base pairs are run on an agarose gel. Which is nearest the wells after the run, and towards which electrode do they all move?

All move towards the **anode** (DNA is negative). The **5000 bp** fragment moves least, so it is **nearest the wells**; the 500 bp fragment moves farthest.

### Example 3 (medium): PCR arithmetic

A sample has 5 copies of a viral DNA target. How many copies are there after 20 ideal cycles of PCR? How many cycles turn one copy into more than a billion?

After 20 cycles: $5 \times 2^{20} = 5 \times 1{,}048{,}576 =$ **5,242,880 copies**. One copy needs $2^n > 10^9$: $2^{30} = 1{,}073{,}741{,}824$, so **30 cycles**. This is why PCR can find an infection before symptoms appear.

### Example 4 (medium): selecting recombinants

Foreign DNA is ligated into the *Pst*I site of pBR322 and put into *E. coli*. On which medium do recombinants grow, and on which do they fail?

*Pst*I lies inside the **ampicillin** resistance gene, so an insert **inactivates amp**ᴿ. Recombinants **grow on tetracycline** but **do not grow on ampicillin**. (For an insert at *Bam*HI or *Sal*I, the pattern is reversed.)

### Example 5 (exam level): fragment sizes from a map

pBR322 is 4361 bp, with a single *Pst*I site at position 3607 and a single *Eco*RI site at 4359. What fragments does a double digest with both enzymes give?

On a circle, two cuts give two fragments: $4359 - 3607 = 752$ bp and $4361 - 752 = 3609$ bp. So **752 bp and 3609 bp**, which would show as two bands on a gel, the 752 bp band running farther.

### Example 6 (exam level): how often does a site occur?

In DNA with all four bases equally common and random, how often would you expect a 6-base recognition sequence like GAATTC, and a 4-base one?

The chance of any particular 6-base sequence at a position is $(1/4)^6$, so on average once every $4^6 =$ **4096 bp**; a 4-base site, once every $4^4 =$ **256 bp**. Six-cutters therefore make fewer, longer fragments, which is why they suit cloning. (Real genomes are not random, so actual counts differ.)

## Shortcuts and traps

- First recombinant DNA: **Cohen and Boyer, 1972**, plasmid of *Salmonella typhimurium*. First sequence-specific restriction enzyme: ***Hind*II** (6 bp recognition).
- *Eco*RI: E = genus, co = species, R = strain, I = order of isolation.
- Restriction enzymes cut the **sugar-phosphate backbone**, a little away from the centre of the palindrome, leaving **sticky ends**. **Ligase** joins.
- Gel electrophoresis: DNA moves to the **anode**; **smaller moves farther**; **agarose** from seaweed; **ethidium bromide** + UV gives orange bands; **elution** recovers DNA.
- Ori controls **copy number**. Selectable markers: antibiotic resistance. Prefer a **single** site per enzyme.
- pBR322: *Bam*HI and *Sal*I in **tet**ᴿ; *Pst*I and *Pvu*I in **amp**ᴿ. Insert in tetᴿ → recombinant grows on ampicillin, not tetracycline.
- β-galactosidase method: **blue = no insert**, **white (colourless) = recombinant**.
- Competence: **Ca²⁺**, ice, **42 °C heat shock**, ice. Plants: **gene gun** (gold or tungsten). Animals: **micro-injection** into the nucleus.
- Enzymes to break cells: lysozyme (bacteria), cellulase (plants), chitinase (fungi). DNA precipitates in **chilled ethanol**.
- PCR: denaturation → annealing → extension; **Taq polymerase** from *Thermus aquaticus*; copies $= 2^n$.
- Bioreactors: 100 to 1000 L; stirred-tank is the commonest. Downstream processing = separation + purification.
- Bt toxin: inactive protoxin, activated by **alkaline** gut pH; *cryIAc*, *cryIIAb* → cotton bollworm; *cryIAb* → corn borer.
- RNAi against *Meloidogyne incognita*: sense + anti-sense RNA → dsRNA → silences nematode mRNA.
- Insulin: Eli Lilly, **1983**, chains A and B made **separately** in *E. coli*, joined by disulphide bonds. C peptide is removed.
- First gene therapy: **1990**, **ADA deficiency**, lymphocytes + retroviral vector.
- Over **95%** of transgenic animals are **mice**. Rosie (1997): human alpha-lactalbumin, 2.4 g/L. α-1-antitrypsin: emphysema.
- **GEAC**: validity of GM research and safety of releasing GMOs in India.

## Test yourself

<details><summary>1. Why must the vector and the foreign DNA be cut with the same restriction enzyme?</summary>

The same enzyme leaves **identical, complementary sticky ends** on both. They can base-pair, and **DNA ligase** then seals the backbone to give recombinant DNA. Different enzymes would usually leave ends that cannot pair.
</details>

<details><summary>2. What is a palindrome in the context of DNA, and why does it matter for restriction enzymes?</summary>

A sequence that reads the **same on both strands** when each is read **5′ to 3′** (for EcoRI, GAATTC). The enzyme recognises such sequences and cuts both strands at the same relative position, which produces matching sticky ends.
</details>

<details><summary>3. List the features a good cloning vector must have and why each is needed.</summary>

**Ori** (so the vector, with its insert, replicates; it also sets copy number); a **selectable marker** (to pick out transformants); **cloning sites**, preferably single for each enzyme (so the vector is cut once, at a known place); and, for plants and animals, the ability to deliver DNA into those cells (disarmed Ti plasmid, disarmed retroviruses).
</details>

<details><summary>4. A colony grows on ampicillin but not on tetracycline after an insert was put into the BamHI site of pBR322. Explain.</summary>

The cell has a plasmid (so it is ampicillin resistant), but the insert at **BamHI**, which lies inside the **tetracycline resistance gene**, has inactivated that gene. So the colony is a **recombinant**: this is insertional inactivation.
</details>

<details><summary>5. Why is Taq polymerase used in PCR instead of an ordinary DNA polymerase?</summary>

Each cycle heats the mixture to about 94 °C to separate the strands. An ordinary polymerase would be denatured. **Taq polymerase**, from the hot-spring bacterium *Thermus aquaticus*, is **thermostable**, so it survives repeated heating and the reaction can cycle automatically.
</details>

<details><summary>6. Why does Bt toxin kill the insect but not the bacterium that makes it, or the plant that carries the gene?</summary>

The protein is made as an **inactive protoxin**. It becomes active only in the **alkaline pH of the insect gut**, where it binds receptors on midgut cells and makes pores. The bacterium and plant keep it in the inactive form, and the toxin binds specific receptors in the target insects.
</details>

<details><summary>7. How was human insulin first made by recombinant DNA technology, and why was the C peptide not a problem?</summary>

In 1983 Eli Lilly made **two DNA sequences for chains A and B**, put each into plasmids of *E. coli*, produced the two chains **separately**, then joined them by **disulphide bonds**. Because the chains were made directly, the proinsulin stage with its **C peptide** was skipped entirely.
</details>

<details><summary>8. What does the GEAC do, and what is biopiracy? Give one Indian example of a patent dispute.</summary>

The **GEAC** decides on the validity of GM research and the safety of introducing GM organisms for public use in India. **Biopiracy** is the use of bio-resources or traditional knowledge without proper authorisation from, or compensation to, the countries and people concerned. Example: the **1997 US patent on a basmati rice** variety derived from Indian varieties (also turmeric and neem).
</details>
