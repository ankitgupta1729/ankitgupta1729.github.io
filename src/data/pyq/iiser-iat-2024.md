---
id: iiser-iat-2024
exam: iiser-nest
year: 2024
subject: Biology, Chemistry, Mathematics and Physics
title: IISER Aptitude Test (IAT) 2024
paper: https://docs.aglasem.com/view/b61ba656-3d4d-11f0-a1b9-0a5e36bc6706
source: unofficial
status: verified
key: Every answer was checked against IISER's Final Answer Key for IAT 2024 (released on 21 June 2024 after the objection window of 12 to 14 June), in the copy that Careerpower hosts; that document prints each question with the correct option first and says the committee considered every objection before fixing it.
marking: 60 multiple-choice questions in four sections of 15 (Biology, Chemistry, Mathematics, Physics), 3 hours, computer based. +4 for a right answer, −1 for a wrong one, 0 for a blank; 240 marks in all.
notes: The exam was held on 9 June 2024, 9 am to 12 noon. IISER's admission site now shows only the current year's test, so the paper link is a public copy (AglaSem) of IISER's own question document, which matches the final key question for question. In that document the correct choice is always printed first; in the exam the options were shuffled, so learn the answer, not the letter. Questions are restated in our own words with their exact data; figures, graphs, structures and circuits are described in words. We number the sections B1 to B15, C1 to C15, M1 to M15 and P1 to P15. The source document lists the right option first for every question, so the options here are shown in a fixed shuffled order, as in the exam itself; the letters in the solutions follow this order.
---

## B1 | mcq | Molecular biology · transcription | c | m=4 neg=1 part=Biology
A DNA template strand reads 5′-GTCTAGGCTTCTC-3′. What RNA is made by transcribing it?
- 5′-CAGAUCCGAAGAG-3′
- 5′-GUCUAGGCUUCUC-3′
- 5′-GAGAAGCCUAGAC-3′
- 5′-CUCUUCGGAUCUG-3′

### Method 1: Shortcut, reverse the template, then complement it with U for T
1. RNA polymerase reads the template 3′→5′ and builds RNA 5′→3′, so the RNA is antiparallel and complementary to the template.
2. Read the template backwards (that is, 3′→5′): C T C T T C G G A T C T G.
3. Pair each base: C→G, T→A, G→C, A→U. This gives 5′-GAGAAGCCUAGAC-3′. **Answer (c).**
4. Option (b) is the template itself with U for T: that is the coding-strand rule applied to the wrong strand. Option (a) complements without reversing, so its 5′ and 3′ ends are swapped. Option (d) only reverses the template.

### Check it by computer
```python
template = "GTCTAGGCTTCTC"          # written 5' to 3'
pair = {"A": "U", "T": "A", "G": "C", "C": "G"}
rna = "".join(pair[b] for b in reversed(template))
print("5'-" + rna + "-3'")        # 5'-GAGAAGCCUAGAC-3'
```

### Sources
- [Lesson: Molecular basis of inheritance](/lessons/molecular-basis-of-inheritance)
- [NCERT Biology Class 12, Molecular basis of inheritance](https://ncert.nic.in/textbook.php)

## B2 | mcq | Genetics · reading a pedigree | d | m=4 neg=1 part=Biology
A pedigree of a rare disorder (filled symbols are affected) has four generations. Generation I: an affected woman and an unaffected man. Their children: an affected daughter, an unaffected son, an unaffected daughter and an affected son. The affected daughter marries an unaffected man; their children are an affected son, an affected daughter, an unaffected son and an unaffected daughter. The affected son marries an unaffected woman; their children are an unaffected son, an affected daughter and an unaffected son. In generation IV, the affected grandson (from the affected daughter) marries an unaffected woman; their children are two affected daughters and two unaffected sons. What is the most likely mode of inheritance?
- X-linked recessive
- Autosomal dominant
- Autosomal recessive
- X-linked dominant

### Method 1: Shortcut, watch what affected fathers pass on
1. Every affected person has an affected parent, and the trait appears in every generation: a dominant pattern, not a recessive one.
2. Look at the two affected men who married unaffected women. Every daughter they have is affected and every son is unaffected (1 of 1 daughter, 0 of 2 sons; then 2 of 2 daughters, 0 of 2 sons).
3. A father gives his X to all daughters and his Y to all sons. A dominant allele on his X therefore reaches every daughter and no son. **Answer (d).**
4. Autosomal dominant (b) would give sons of affected fathers a half chance too; five sons in a row escaping, with every daughter hit, is very unlikely. X-linked recessive (a) and autosomal recessive (c) would not appear in every generation of a rare disorder with unaffected spouses.

### Sources
- [Lesson: Genetics and inheritance](/lessons/genetics-and-inheritance)
- [NCERT Biology Class 12, Principles of inheritance and variation](https://ncert.nic.in/textbook.php)

## B3 | mcq | Human health · disorders and their causes | d | m=4 neg=1 part=Biology
Match each condition with the process it involves. P: allergy. Q: uraemia. R: myasthenia gravis. S: acromegaly. Processes: (i) too much growth hormone; (ii) an exaggerated immune response to substances in the surroundings; (iii) an autoimmune disease of the neuromuscular junction; (iv) kidney failure that lets urea build up in the blood.
- P-(ii); Q-(i); R-(iv); S-(iii)
- P-(iv); Q-(iii); R-(i); S-(ii)
- P-(iii); Q-(iv); R-(i); S-(ii)
- P-(ii); Q-(iv); R-(iii); S-(i)

### Method 1: Shortcut, the names give each one away
1. Allergy is the immune system overreacting to harmless things like pollen or dust: P-(ii).
2. Uraemia means "urea in the blood", which happens when the kidneys fail: Q-(iv).
3. Myasthenia gravis is an autoimmune disease in which antibodies block acetylcholine receptors at the neuromuscular junction: R-(iii).
4. Acromegaly is caused by excess growth hormone in adults, which enlarges hands, feet and face: S-(i). **Answer (d).**
5. Only (d) and (a) put allergy with the immune response; (a) then sends uraemia to growth hormone, which is wrong.

### Sources
- [Lesson: Human physiology II](/lessons/human-physiology-2)
- [NCERT Biology Class 11, Locomotion and movement](https://ncert.nic.in/textbook.php)

## B4 | mcq | Human physiology · muscle contraction | c | m=4 neg=1 part=Biology
Which of these proteins takes a direct part in muscle contraction?
- Insulin
- Myoglobin
- Troponin
- Trypsin

### Method 1: Shortcut, the thin filament has three proteins
1. A thin filament is made of actin, tropomyosin and troponin. When Ca²⁺ binds troponin, tropomyosin moves off the myosin-binding sites on actin and cross-bridges can form. **Answer (c).**
2. Insulin is a hormone that controls blood sugar. Myoglobin stores oxygen in muscle but does not make it contract. Trypsin is a digestive enzyme.

### Sources
- [Lesson: Human physiology II](/lessons/human-physiology-2)
- [NCERT Biology Class 11, Locomotion and movement](https://ncert.nic.in/textbook.php)

## B5 | mcq | Plant anatomy · epidermal tissue system | a | m=4 neg=1 part=Biology
Which of these structures does NOT come from the epidermis of a plant?
- The Casparian strip in a rice root
- Bulliform cells of a grass leaf
- Subsidiary cells of a rice leaf
- Trichomes on a maize leaf

### Method 1: Shortcut, the Casparian strip belongs to the endodermis
1. The Casparian strip is a band of suberin in the walls of the endodermis, the innermost layer of the root cortex. It is not on the surface at all. **Answer (a).**
2. Trichomes are epidermal hairs. Subsidiary cells are specialised epidermal cells beside guard cells. Bulliform cells are large, empty epidermal cells on the upper surface of grass leaves that let the leaf roll up in dry weather.

### Sources
- [Lesson: Plant physiology](/lessons/plant-physiology)
- [NCERT Biology Class 11, Anatomy of flowering plants](https://ncert.nic.in/textbook.php)

## B6 | mcq | Plant reproduction · meiosis in plants | a | m=4 neg=1 part=Biology
In flowering plants that reproduce sexually, which statement about meiosis is INCORRECT?
- Meiosis II ends in haploid gametes.
- In most flowering plants only one of the four female meiotic products survives.
- The four products of meiosis differ from one another genetically.
- Meiotic recombination happens in both male and female lines.

### Method 1: Shortcut, plants make spores by meiosis, gametes by mitosis
1. In plants meiosis produces haploid spores (microspores and megaspores). These grow into the tiny gametophytes, which then make gametes by mitosis. So meiosis II does not end in gametes. **Answer (a).**
2. The other statements are true: crossing over and independent assortment make the four products different; recombination happens in both anthers and ovules; and in the common Polygonum type of embryo sac three of the four megaspores degenerate.

### Sources
- [Lesson: The cell cycle, mitosis and meiosis](/lessons/cell-cycle-and-division)
- [NCERT Biology Class 12, Sexual reproduction in flowering plants](https://ncert.nic.in/textbook.php)

## B7 | mcq | Photosynthesis · effect of light intensity | b | m=4 neg=1 part=Biology
Which graph best shows the rate of photosynthesis (y-axis) against light intensity (x-axis)? The four graphs: one rises in a straight line from the origin and then levels off into a flat plateau; one starts flat, rises steeply in an S shape and then levels off; one rises to a peak and falls back to zero; one is a straight line rising from the origin without levelling off.
- An S-shaped curve that starts flat and then levels off
- A straight rise from the origin that then levels off
- A straight line rising for ever
- A rise to a peak followed by a fall to zero

### Method 1: Shortcut, light limits at first, then something else does
1. At low light, light is the limiting factor: more light gives proportionally more photosynthesis, so the graph starts as a straight line from the origin.
2. At higher light, CO₂ and the enzymes of the Calvin cycle become limiting, so extra light does nothing and the curve flattens (Blackman's law of limiting factors). **Answer (b).**
3. The straight line (c) ignores saturation. The S-curve (a) wrongly shows almost no response to dim light. The peak-and-fall curve (d) describes temperature, where enzymes denature, not light.

### Sources
- [Lesson: Plant physiology](/lessons/plant-physiology)
- [NCERT Biology Class 11, Photosynthesis in higher plants](https://ncert.nic.in/textbook.php)

## B8 | mcq | Cell biology · where enzymes work | d | m=4 neg=1 part=Biology
Match each enzyme with its compartment. P: succinate dehydrogenase. Q: pyruvate dehydrogenase. R: lactate dehydrogenase. S: ATP synthase. Compartments: (i) cytoplasm; (ii) inner mitochondrial membrane; (iii) mitochondrial matrix; (iv) thylakoid membrane; (v) inner chloroplast membrane.
- P-(iii); Q-(i); R-(iv); S-(ii)
- P-(iii); Q-(ii); R-(i); S-(v)
- P-(iv); Q-(i); R-(iii); S-(ii)
- P-(ii); Q-(iii); R-(i); S-(iv)

### Method 1: Shortcut, start from succinate dehydrogenase
1. Succinate dehydrogenase is the only Krebs-cycle enzyme bound to the inner mitochondrial membrane (it is complex II of the electron transport chain): P-(ii). Only (d) has this.
2. Check the rest: pyruvate dehydrogenase works in the matrix (Q-(iii)); lactate dehydrogenase works in the cytoplasm during fermentation (R-(i)); ATP synthase sits in the thylakoid membrane of chloroplasts (S-(iv)), as well as in the inner mitochondrial membrane, which here is already taken by P. **Answer (d).**
3. Options (c), (b) and (a) put succinate dehydrogenase in the thylakoid or the matrix, or put pyruvate dehydrogenase in the cytoplasm.

### Sources
- [Lesson: Plant physiology (respiration)](/lessons/plant-physiology)
- [NCERT Biology Class 11, Respiration in plants](https://ncert.nic.in/textbook.php)

## B9 | mcq | Plant reproduction · ploidy of seed tissues | d | m=4 neg=1 part=Biology
Species P has 2n = 20 and species Q has 2n = 30. They are crossed both ways (P as mother with Q as father, and Q as mother with P as father), giving F1 seeds R and S. Which seed tissue has the same chromosome number in R and S?
- Endosperm
- Embryo and endosperm
- Embryo and seed coat
- Embryo

### Method 1: Shortcut, count what each parent gives to each tissue
1. Gametes: P gives 10 chromosomes, Q gives 15.
2. Embryo = egg + sperm = 10 + 15 = 25 in both crosses.
3. Endosperm = two polar nuclei from the mother + one sperm: P as mother gives 10 + 10 + 15 = 35; Q as mother gives 15 + 15 + 10 = 40. Different.
4. Seed coat is the mother's own tissue: 20 in one seed, 30 in the other. **Answer (d).**

### Check it by computer
```python
gP, gQ = 20 // 2, 30 // 2
for mother, father, name in [(gP, gQ, "R"), (gQ, gP, "S")]:
    print(name, "embryo", mother + father, "endosperm", 2 * mother + father, "seed coat", 2 * mother)
```

### Sources
- [Lesson: The cell cycle, mitosis and meiosis](/lessons/cell-cycle-and-division)
- [NCERT Biology Class 12, Sexual reproduction in flowering plants](https://ncert.nic.in/textbook.php)

## B10 | mcq | Human health · diagnosing typhoid | a | m=4 neg=1 part=Biology
Which test is routinely used to confirm typhoid fever?
- Widal test
- Gel electrophoresis
- RT-PCR
- ELISA

### Method 1: Shortcut, the textbook pairing
1. The Widal test looks for antibodies against Salmonella typhi antigens in the patient's serum, by agglutination. It is the standard textbook test for typhoid. **Answer (a).**
2. ELISA is best known for HIV. RT-PCR detects RNA viruses (for example SARS-CoV-2). Gel electrophoresis separates DNA fragments and is not a diagnostic test by itself.

### Sources
- [Lesson: Immunity, health and disease](/lessons/immunity-and-disease)
- [NCERT Biology Class 12, Human health and disease](https://ncert.nic.in/textbook.php)

## B11 | mcq | Biotechnology · choosing a cloning vector | a | m=4 neg=1 part=Biology
A gene is to be cloned using BamHI and EcoRI, and transformed cells are to be picked on agar containing ampicillin. Each candidate plasmid has an origin of replication (Ori) and an ampicillin-resistance gene (AmpR). Which plasmid can be used?
- BamHI and EcoRI sites both lie outside Ori and AmpR
- The BamHI site lies inside the AmpR gene; the EcoRI site lies outside
- The BamHI site lies inside Ori; the EcoRI site lies outside
- The BamHI site lies at the edge of Ori; the EcoRI site lies outside

### Method 1: Shortcut, never cut what you need
1. Cutting with both enzymes and putting the gene in between removes whatever lies between the sites. The plasmid must still replicate (needs Ori) and still let cells grow on ampicillin (needs AmpR).
2. Only the plasmid with both sites in a region free of Ori and AmpR keeps both. **Answer (a).**
3. A cut inside AmpR (b) destroys the selection marker, so no transformed cell survives on ampicillin. A cut in or at Ori (c, d) stops the plasmid replicating.

### Sources
- [Lesson: Biotechnology](/lessons/biotechnology)
- [NCERT Biology Class 12, Biotechnology: principles and processes](https://ncert.nic.in/textbook.php)

## B12 | mcq | Biotechnology · PCR doubling | d | m=4 neg=1 part=Biology
After 30 cycles of PCR there are 1 billion copies of a gene. About how many copies were there at the end of cycle 20?
- 10 million
- 0.1 billion
- 0.66 billion
- 1 million

### Method 1: Shortcut, ten doublings is a factor of about a thousand
1. Each ideal cycle doubles the number of copies, so cycles 21 to 30 multiply by 2¹⁰ = 1024 ≈ 10³.
2. Copies after cycle 20 ≈ 10⁹ / 10³ = 10⁶, one million. **Answer (d).**
3. Option (c) treats the growth as linear (20/30 of the final count); options (a) and (b) divide by only 100 or 10.

### Method 2: Exact division
1. 10⁹ / 1024 = 976,562.5, which rounds to about 1 million.

### Check it by computer
```python
print(1e9 / 2**10)
```

### Sources
- [Lesson: Biotechnology](/lessons/biotechnology)
- [Wikipedia: Polymerase chain reaction](https://en.wikipedia.org/wiki/Polymerase_chain_reaction)

## B13 | mcq | Ecology · logistic growth | b | m=4 neg=1 part=Biology
A population grows logistically towards a carrying capacity K = 500, with intrinsic rate of increase r = 0.01. What is its growth rate dN/dt when N = 400?
- 0.4
- 0.8
- 0.05
- 1

### Method 1: Shortcut, plug into the logistic equation
1. Logistic growth: $\dfrac{dN}{dt} = rN\left(\dfrac{K-N}{K}\right)$.
2. $= 0.01 \times 400 \times \dfrac{100}{500} = 4 \times 0.2 = 0.8$. **Answer (b).**
3. Without the brake term (K − N)/K you would get rN = 4, which is not offered. Note that 0.8 is also N/K, a coincidence of these numbers: the method above is what gives it. The value 0.4 is half the right answer, and 1 and 0.05 do not follow from the formula.

### Check it by computer
```python
r, K, N = 0.01, 500, 400
print(r * N * (K - N) / K)
```

### Sources
- [Lesson: Ecology](/lessons/ecology)
- [NCERT Biology Class 12, Organisms and populations](https://ncert.nic.in/textbook.php)

## B14 | mcq | Diversity of life · hemichordates | a | m=4 neg=1 part=Biology
Which statement about Hemichordata is correct?
- It is not counted as a subphylum of Chordata, and it has a notochord-like structure called the stomochord.
- It is not counted as a chordate subphylum because it has a water vascular system.
- It is a subphylum of Chordata and has a notochord-like stomochord.
- It is a subphylum of Chordata and has a true notochord and gill slits like chordates.

### Method 1: Shortcut, hemichordates are now a phylum of their own
1. Hemichordates (Balanoglossus, Saccoglossus) were once placed under Chordata because of their stomochord, a short outgrowth of the gut in the proboscis. The stomochord is not a true notochord, so they are now a separate phylum among the non-chordates. **Answer (a).**
2. Options (c) and (d) call it a subphylum of Chordata, which is the old view; (d) also claims a true notochord. A water vascular system (b) is the mark of echinoderms, not hemichordates.

### Sources
- [Lesson: Diversity of life](/lessons/diversity-of-life)
- [NCERT Biology Class 11, Animal kingdom](https://ncert.nic.in/textbook.php)

## B15 | mcq | Human physiology · oxygen dissociation curve shifts | d | m=4 neg=1 part=Biology
Three oxygen dissociation curves of haemoglobin (percentage saturation against pO₂) are drawn: curve B in the middle, curve A shifted to the left of B and curve C shifted to the right of B. Which statement about A and C, compared with B, is correct?
- Curve A shows oxygen binding favoured at low pH.
- Curve C shows oxygen binding favoured at high pO₂.
- Curve C shows oxygen binding favoured at low pCO₂.
- Curve A shows oxygen binding favoured at low [H⁺].

### Method 1: Shortcut, left means "holds on", right means "lets go"
1. A curve shifted left reaches high saturation at a lower pO₂: haemoglobin binds O₂ more tightly. This happens at low [H⁺] (high pH), low pCO₂ and low temperature, as in the lungs.
2. So curve A is the favourable-binding curve at low [H⁺]. **Answer (d).**
3. Low pH (high [H⁺]) shifts the curve right (the Bohr effect), so (a) is wrong. Curve C is the right shift that releases O₂, which happens at high pCO₂, not low (c). Every curve is a plot against pO₂; "at high pO₂" (b) does not describe a shift.

### Sources
- [Lesson: Human physiology I](/lessons/human-physiology-1)
- [NCERT Biology Class 11, Breathing and exchange of gases](https://ncert.nic.in/textbook.php)

## C1 | mcq | Periodic table · predicting the group of a new element | d | m=4 neg=1 part=Chemistry
To which group would the element with atomic number 120 belong?
- Halogens
- Noble gases
- Alkali metals
- Alkaline earth metals

### Method 1: Shortcut, count past the last noble gas
1. Period 7 ends with oganesson, Z = 118, a noble gas.
2. Element 119 then starts period 8 with 8s¹ (an alkali metal), and element 120 has 8s², just as radium (Z = 88) has 7s². **Answer (d).**
3. Group 1 is element 119, the halogen of period 7 is tennessine (117), and the noble gas is oganesson (118).

### Sources
- [Lesson: Periodic trends, the d-block and coordination compounds](/lessons/periodic-table-and-coordination-compounds)
- [NCERT Chemistry Class 11, Classification of elements and periodicity](https://ncert.nic.in/textbook.php)

## C2 | mcq | Chemical bonding · isoelectronic species and bond order | a | m=4 neg=1 part=Chemistry
Which statement about N₂, CO and NO⁺ is correct?
- They are isoelectronic and have the same bond order.
- They are isoelectronic but have different bond orders.
- They are neither isoelectronic nor of the same bond order.
- They are not isoelectronic but have the same bond order.

### Method 1: Shortcut, count electrons, then fill the same MO diagram
1. Electrons: N₂ = 7 + 7 = 14; CO = 6 + 8 = 14; NO⁺ = 7 + 8 − 1 = 14. All three are isoelectronic.
2. With 14 electrons the MO filling is the same: 10 bonding and 4 antibonding, so bond order = (10 − 4)/2 = 3 for each (a triple bond). **Answer (a).**
3. Isoelectronic diatomics from the second period with the same electron count share the same MO configuration, so a difference in bond order (b) cannot arise.

### Sources
- [Lesson: Chemical bonding](/lessons/chemical-bonding)
- [NCERT Chemistry Class 11, Chemical bonding and molecular structure](https://ncert.nic.in/textbook.php)

## C3 | mcq | Coordination chemistry · spin-only magnetic moment | d | m=4 neg=1 part=Chemistry
Which of these complexes have a magnetic moment close to 2 Bohr magnetons: [Fe(H₂O)₆](NO₃)₂, K₂[MnCl₄], K₄[Mn(CN)₆] and [Ni(CO)₄]?
- K₂[MnCl₄] and K₄[Mn(CN)₆]
- K₄[Mn(CN)₆] and [Ni(CO)₄]
- [Fe(H₂O)₆](NO₃)₂ and K₂[MnCl₄]
- Only K₄[Mn(CN)₆]

### Method 1: Shortcut, about 2 BM means exactly one unpaired electron
1. Spin-only moment $\mu = \sqrt{n(n+2)}$ BM: n = 1 gives 1.73 BM, n = 2 gives 2.83 BM. So we need one unpaired electron.
2. [Fe(H₂O)₆]²⁺: Fe²⁺ is d⁶, water is a weak field, high spin, 4 unpaired (4.9 BM).
3. [MnCl₄]²⁻: Mn²⁺ is d⁵, chloride is weak, 5 unpaired (5.9 BM).
4. [Mn(CN)₆]⁴⁻: Mn²⁺ d⁵ with strong-field cyanide, low spin t₂g⁵, 1 unpaired (1.73 BM).
5. [Ni(CO)₄]: Ni(0) is d¹⁰, no unpaired electrons, 0 BM. **Answer (d).**

### Check it by computer
```python
from math import sqrt
for name, n in [("[Fe(H2O)6]2+", 4), ("[MnCl4]2-", 5), ("[Mn(CN)6]4-", 1), ("[Ni(CO)4]", 0)]:
    print(name, round(sqrt(n * (n + 2)), 2))
```

### Sources
- [Lesson: Periodic trends, the d-block and coordination compounds](/lessons/periodic-table-and-coordination-compounds)
- [NCERT Chemistry Class 12, Coordination compounds](https://ncert.nic.in/textbook.php)

## C4 | mcq | Chemical bonding · VSEPR shapes | d | m=4 neg=1 part=Chemistry
What are the shapes of XeF₄ and SF₄, in that order, according to VSEPR theory?
- See-saw and square planar
- Square planar and square planar
- See-saw and see-saw
- Square planar and see-saw

### Method 1: Shortcut, count bond pairs and lone pairs
1. XeF₄: Xe has 8 valence electrons; 4 go into bonds and 4 stay as 2 lone pairs. Six electron pairs are octahedral; the two lone pairs sit opposite each other, leaving a square planar molecule.
2. SF₄: S has 6 valence electrons; 4 bonds and 1 lone pair. Five pairs are trigonal bipyramidal; the lone pair takes an equatorial position, giving a see-saw. **Answer (d).**
3. Option (a) swaps them. Both have four bonded atoms, but the different number of lone pairs gives different shapes, so (c) and (b) fail.

### Sources
- [Lesson: Chemical bonding](/lessons/chemical-bonding)
- [NCERT Chemistry Class 11, Chemical bonding and molecular structure](https://ncert.nic.in/textbook.php)

## C5 | mcq | Coordination chemistry · colour and the spectrochemical series | a | m=4 neg=1 part=Chemistry
Which of these cobalt(III) complex ions is violet: [CoCl(NH₃)₅]²⁺, [Co(H₂O)(NH₃)₅]³⁺, [Co(NH₃)₆]³⁺ or [Co(CN)₆]³⁻?
- [CoCl(NH₃)₅]²⁺
- [Co(CN)₆]³⁻
- [Co(NH₃)₆]³⁺
- [Co(H₂O)(NH₃)₅]³⁺

### Method 1: Shortcut, weakest ligand field absorbs the longest wavelength
1. All four are low-spin d⁶ Co(III). The colour we see is the complement of the light absorbed, and the absorbed energy is the splitting Δ₀.
2. Field strength of the sixth ligand: Cl⁻ < H₂O < NH₃ < CN⁻. The chloro complex has the smallest Δ₀, so it absorbs the lowest-energy light of these four (yellow-green) and looks violet. **Answer (a).**
3. With water the absorption moves to blue-green and the ion looks red; with six ammonias it absorbs blue-violet and looks yellow-orange; cyanide pushes the absorption into the near ultraviolet and the ion is pale yellow.

### Sources
- [Lesson: Periodic trends, the d-block and coordination compounds](/lessons/periodic-table-and-coordination-compounds)
- [NCERT Chemistry Class 12, Coordination compounds (table of Co(III) colours)](https://ncert.nic.in/textbook.php)

## C6 | mcq | Organic chemistry · conformations | c | m=4 neg=1 part=Chemistry
Two sawhorse drawings of FCH₂–CH(OH)–CH₃ are given, viewed along the C1–C2 bond with C2 in front. In the first, the front carbon has H to the left, CH₃ to the right and OH pointing down, and the back carbon has F pointing up with its two H atoms to the sides. In the second, the front carbon has OH to the left, H to the right and CH₃ pointing down, and the back carbon has H pointing up, F to the left and H to the right. How are the two structures related?
- Enantiomers
- Structural isomers
- Conformational isomers
- Positional isomers

### Method 1: Shortcut, same connectivity, same configuration, different twist
1. Both drawings are 1-fluoropropan-2-ol with the same atoms joined in the same order, so they are not structural or positional isomers.
2. C2 is the only stereocentre. Going from the first drawing to the second, its three groups move round in a cycle (H to OH, CH₃ to H, OH to CH₃ at the same three positions). A cyclic shift of three groups is a rotation about the C2–C1 bond, not a reflection, so the configuration at C2 is unchanged and the two are not enantiomers.
3. What changes is the relative twist of the front and back carbons about the C1–C2 single bond. Structures that differ only by rotation about a single bond are conformers. **Answer (c).**

### Sources
- [Lesson: Organic chemistry basics](/lessons/organic-chemistry-basics)
- [NCERT Chemistry Class 11, Hydrocarbons (conformations of ethane)](https://ncert.nic.in/textbook.php)

## C7 | mcq | Organic chemistry · acidity of phenols and acids | a | m=4 neg=1 part=Chemistry
Arrange in order of acidity: M = phenol, N = benzoic acid, P = 2,4,6-trinitrophenol (picric acid), Q = 4-nitrophenol.
- P > N > Q > M
- N > P > M > Q
- P > Q > N > M
- N > P > Q > M

### Method 1: Shortcut, place each on the pKa ladder
1. Phenol (M), pKa about 10, is the weakest. One para-nitro group pulls charge out of the phenoxide ion by resonance, lowering the pKa of 4-nitrophenol (Q) to about 7.2.
2. Benzoic acid (N), pKa about 4.2, is stronger than either: its carboxylate spreads the charge over two oxygens.
3. Three nitro groups (ortho, ortho, para) make picric acid (P) far stronger, pKa about 0.4, stronger even than benzoic acid. **Answer (a).**
4. The trap is to assume every carboxylic acid beats every phenol, which gives (d); and (c) puts 4-nitrophenol above benzoic acid, which reverses their pKa values.

### Sources
- [Lesson: Organic chemistry basics](/lessons/organic-chemistry-basics)
- [NCERT Chemistry Class 12, Alcohols, phenols and ethers](https://ncert.nic.in/textbook.php)

## C8 | mcq | Organic chemistry · named reactions to benzaldehyde | c | m=4 neg=1 part=Chemistry
Sequence 1: benzenediazonium chloride is treated with H₃PO₂ and water to give M; M is treated with CO and HCl over anhydrous AlCl₃ to give N. Sequence 2: benzonitrile is treated with SnCl₂ and HCl to give P; P is hydrolysed with H₃O⁺ to give Q. What are N and Q?
- N is 2-hydroxybenzaldehyde (salicylaldehyde) and Q is benzaldehyde
- N and Q are both benzoic acid
- N and Q are both benzaldehyde
- N is benzyl alcohol and Q is benzoic acid

### Method 1: Shortcut, recognise the three named steps
1. Hypophosphorous acid replaces the diazonium group by H, so M is benzene.
2. CO + HCl with AlCl₃ on benzene is the Gattermann–Koch formylation: N is benzaldehyde.
3. SnCl₂/HCl reduces a nitrile to an iminium salt (Stephen reduction), and water hydrolyses it to the aldehyde: Q is benzaldehyde too. **Answer (c).**
4. None of the steps oxidises to an acid or reduces to an alcohol, ruling out (d) and (b), and nothing puts an OH on the ring, ruling out (a).

### Sources
- [Lesson: Organic reactions](/lessons/organic-reactions)
- [NCERT Chemistry Class 12, Aldehydes, ketones and carboxylic acids](https://ncert.nic.in/textbook.php)

## C9 | mcq | Organic chemistry · hydration of alkynes and aldol condensation | a | m=4 neg=1 part=Chemistry
X is warmed with HgSO₄ in dilute H₂SO₄ to give Y. Y is then heated with Z in dilute NaOH to give Ph–CH=CH–CO–CH₃ (4-phenylbut-3-en-2-one). What are X and Z?
- X = propyne (CH₃–C≡CH), Z = PhCHO
- X = but-2-yne (CH₃–C≡C–CH₃), Z = PhCHO
- X = phenylacetylene (Ph–C≡CH), Z = CH₃CHO
- X = 1-phenylpropyne (Ph–C≡C–CH₃), Z = CH₃CHO

### Method 1: Shortcut, cut the product at the C=C
1. A C=C conjugated to a C=O made in base is the mark of an aldol (Claisen–Schmidt) condensation. Cutting at the double bond gives PhCHO and CH₃COCH₃ (acetone).
2. Acetone (Y) comes from Markovnikov hydration of propyne with HgSO₄/H₂SO₄. So X = propyne and Z = benzaldehyde. **Answer (a).**
3. But-2-yne gives butanone, which would add an extra carbon. Phenylacetylene gives acetophenone, whose condensation with acetaldehyde puts the C=O next to the ring (Ph–CO–CH=CH–CH₃), not the product shown. 1-Phenylpropyne gives a ketone with the wrong skeleton as well.

### Sources
- [Lesson: Organic reactions](/lessons/organic-reactions)
- [NCERT Chemistry Class 12, Aldehydes, ketones and carboxylic acids](https://ncert.nic.in/textbook.php)

## C10 | mcq | Biomolecules · anomers of glucose and fructose | b | m=4 neg=1 part=Chemistry
Two Haworth structures are drawn. M is a six-membered ring (five carbons and one oxygen) with CH₂OH above the ring at C5 and the OH on the anomeric carbon C1 pointing down. N is a five-membered ring (four carbons and one oxygen) with CH₂OH above the ring at C5, and at the anomeric carbon C2 the OH pointing up and the CH₂OH pointing down. What are M and N?
- M is α-D-(+)-glucofuranose; N is β-D-(−)-fructopyranose
- M is α-D-(+)-glucopyranose; N is β-D-(−)-fructofuranose
- M is β-D-(+)-glucopyranose; N is β-D-(−)-fructofuranose
- M is α-D-(+)-glucopyranose; N is α-D-(−)-fructofuranose

### Method 1: Shortcut, ring size first, then the anomeric OH
1. Ring size: six-membered with one oxygen is a pyranose; five-membered is a furanose. So M is glucopyranose and N is fructofuranose, which rules out (a).
2. For a D-sugar drawn the usual way (terminal CH₂OH up), the anomer is α when the anomeric OH is on the opposite side (down) and β when it is on the same side (up).
3. M's anomeric OH is down: α. N's anomeric OH is up: β. **Answer (b).** This pair is exactly the two halves of sucrose.

### Sources
- [Lesson: The cell and the molecules it is made of](/lessons/cell-structure-and-biomolecules)
- [NCERT Chemistry Class 12, Biomolecules](https://ncert.nic.in/textbook.php)

## C11 | mcq | Thermodynamics · sign of ΔG | a | m=4 neg=1 part=Chemistry
The reaction 2A(s) → B(s) + C(g) + D(g) is exothermic. Which statement about its spontaneity is correct?
- It is spontaneous at all temperatures.
- It is spontaneous only at very high temperatures.
- It is non-spontaneous at all temperatures.
- It is spontaneous only at very low temperatures.

### Method 1: Shortcut, read the signs of ΔH and ΔS
1. Exothermic: ΔH < 0.
2. A solid turns into one solid plus two moles of gas, so disorder rises sharply: ΔS > 0.
3. ΔG = ΔH − TΔS is then negative minus a positive amount, negative at every temperature. **Answer (a).**
4. "Only at high T" (b) fits ΔH > 0, ΔS > 0; "only at low T" (d) fits ΔH < 0, ΔS < 0; "never" (c) fits ΔH > 0, ΔS < 0.

### Sources
- [Lesson: Chemical thermodynamics and equilibrium](/lessons/chemical-thermodynamics-and-equilibrium)
- [NCERT Chemistry Class 11, Thermodynamics](https://ncert.nic.in/textbook.php)

## C12 | mcq | Atomic structure · photoelectric effect | d | m=4 neg=1 part=Chemistry
A 100 W lamp gives light of wavelength 300 nm, which falls on a metal of threshold wavelength 500 nm. Taking h = 6.6 × 10⁻³⁴ J s and c = 3 × 10⁸ m s⁻¹, what is the total kinetic energy of all the photoelectrons ejected each second? (Assume every photon ejects one electron.)
- 2.6 × 10⁻¹⁹ J
- 1.6 × 10⁻¹⁹ J
- 80 J
- 40 J

### Method 1: Shortcut, the fraction of each photon's energy that is left over
1. Each photon spends a fraction λ/λ₀ = 300/500 = 0.6 of its energy on the work function and keeps 0.4 as kinetic energy.
2. Total kinetic energy per second = 0.4 × 100 J = 40 J. **Answer (d).**

### Method 2: Photon by photon
1. Photon energy $E = hc/\lambda = (6.6\times10^{-34})(3\times10^{8})/(300\times10^{-9}) = 6.6\times10^{-19}$ J.
2. Work function $W = hc/\lambda_0 = 3.96\times10^{-19}$ J, so each electron gets $2.64\times10^{-19}$ J.
3. Photons per second $= 100/(6.6\times10^{-19}) = 1.52\times10^{20}$.
4. Total $= 1.52\times10^{20}\times 2.64\times10^{-19} = 40$ J. Option (a) is the energy of one electron, not of all of them per second.

### Check it by computer
```python
h, c = 6.6e-34, 3e8
E, W = h * c / 300e-9, h * c / 500e-9
print((100 / E) * (E - W))   # 40.0 J
```

### Sources
- [Lesson: The hydrogen atom, from Bohr to wavefunctions](/lessons/hydrogen-atom)
- [NCERT Chemistry Class 11, Structure of atom](https://ncert.nic.in/textbook.php)

## C13 | mcq | Chemical kinetics · order from the units of k | a | m=4 neg=1 part=Chemistry
For R → P the rate constant is 3 × 10⁻³ mol L⁻¹ s⁻¹. Which plot is correct? The four plots: [R] against t, a straight line falling with time; [R] against t, a curve falling steeply and then flattening; ln[R] against t, a straight line falling; log([R]₀/[R]) against t, a straight line rising from the origin.
- [R] against t, falling in a straight line
- [R] against t, a curve that flattens out
- log([R]₀/[R]) against t, rising in a straight line from the origin
- ln[R] against t, falling in a straight line

### Method 1: Shortcut, mol L⁻¹ s⁻¹ means zero order
1. The units of k for order n are (mol L⁻¹)¹⁻ⁿ s⁻¹. Units of mol L⁻¹ s⁻¹ need n = 0.
2. For a zero-order reaction the rate is constant: [R] = [R]₀ − kt, a straight line with slope −k. **Answer (a).**
3. The other three plots are the signatures of a first-order reaction (exponential decay of [R], straight-line ln[R] and log([R]₀/[R])), whose k would have units of s⁻¹.

### Sources
- [Lesson: Chemical kinetics and electrochemistry](/lessons/chemical-kinetics-and-electrochemistry)
- [NCERT Chemistry Class 12, Chemical kinetics](https://ncert.nic.in/textbook.php)

## C14 | mcq | Solutions · osmotic pressure and volume | b | m=4 neg=1 part=Chemistry
A fixed amount of solute is dissolved and the volume V of the solution is varied at constant temperature. Which plot shows osmotic pressure Π against V? The four plots: a curve that shoots up near V = 0 and falls towards the V-axis without touching either axis; a curve that starts at a finite value on the Π-axis and falls towards the V-axis; a straight line rising with V; a straight line falling with V.
- A straight line rising with V
- A curve rising without limit as V → 0 and falling towards zero at large V, touching neither axis
- A falling curve that starts from a finite value on the Π-axis
- A straight line falling with V

### Method 1: Shortcut, Π is inversely proportional to V
1. Van 't Hoff: $\Pi = \dfrac{n}{V}RT$. With n and T fixed, $\Pi V$ is a constant.
2. The graph of Π against V is then a rectangular hyperbola: it grows without limit as V → 0 and falls towards zero as V grows, never meeting either axis. **Answer (b).**
3. Plot (c) has a finite intercept at V = 0, which would need a finite Π with no solvent at all. The straight lines (a) and (d) are not inverse proportion.

### Sources
- [Lesson: Chemical thermodynamics and equilibrium](/lessons/chemical-thermodynamics-and-equilibrium)
- [NCERT Chemistry Class 12, Solutions (osmotic pressure)](https://ncert.nic.in/textbook.php)

## C15 | mcq | Electrochemistry · Kohlrausch's square-root law | c | m=4 neg=1 part=Chemistry
For KCl at a fixed temperature, the molar conductivity is 149.1 S cm² mol⁻¹ at 1 × 10⁻⁴ mol L⁻¹ and 147.1 S cm² mol⁻¹ at 9 × 10⁻⁴ mol L⁻¹. What is the limiting molar conductivity?
- 152.1 S cm² mol⁻¹
- 149.2 S cm² mol⁻¹
- 150.1 S cm² mol⁻¹
- 151.1 S cm² mol⁻¹

### Method 1: Shortcut, the square roots are 0.01 and 0.03
1. For a strong electrolyte, $\Lambda_m = \Lambda_m^\circ - A\sqrt{c}$.
2. $\sqrt{c}$ goes from 0.01 to 0.03 (a step of 0.02) while $\Lambda_m$ drops by 2.0, so A = 100.
3. Going back from 0.01 to 0: $\Lambda_m^\circ = 149.1 + 100 \times 0.01 = 150.1$ S cm² mol⁻¹. **Answer (c).**
4. A linear fit against c instead of √c would give about 149.4, and the other options do not follow from the data.

### Check it by computer
```python
from math import sqrt
c1, c2, L1, L2 = 1e-4, 9e-4, 149.1, 147.1
A = (L1 - L2) / (sqrt(c2) - sqrt(c1))
print(round(A, 6), round(L1 + A * sqrt(c1), 6))   # 100.0 150.1
```

### Sources
- [Lesson: Chemical kinetics and electrochemistry](/lessons/chemical-kinetics-and-electrochemistry)
- [NCERT Chemistry Class 12, Electrochemistry](https://ncert.nic.in/textbook.php)

## M1 | mcq | Coordinate geometry · intersections of three lines | a | m=4 neg=1 part=Mathematics
In the plane, $L_1: 5x - 2y = 1$; $L_2$ is the line through $(0,1)$ and $(100,101)$; $L_3$ is the line through $(1,11)$ parallel to the vector $-\hat{i} + 2\hat{j}$. Let $A = (L_1\cap L_2)\cup(L_2\cap L_3)\cup(L_3\cap L_1)$. How many elements does $A$ have?
- 3
- 1
- 0
- 2

### Method 1: Shortcut, three different slopes, then check they are not concurrent
1. Slopes: $L_1$ has $5/2$, $L_2$ has $1$ (it is $y = x+1$), $L_3$ has $2/(-1) = -2$ (it is $y = -2x + 13$). All different, so each pair meets in exactly one point.
2. The answer is 3 unless all three lines pass through one point. $L_1\cap L_2$: $5x - 2(x+1) = 1$ gives $(1, 2)$. This point is not on $L_3$, since $-2(1)+13 = 11 \ne 2$.
3. So the three intersection points are different: $(1,2)$, $(4,5)$ and $(3,7)$. **Answer (a).**
4. Options (c) and (b) would need parallel or concurrent lines; (d) would need exactly two of the points to coincide, which is impossible for three distinct lines.

### Check it by computer
```python
import sympy as sp
x, y = sp.symbols("x y")
L1, L2, L3 = 5*x - 2*y - 1, y - x - 1, y + 2*x - 13
pts = {tuple(sp.solve([a, b], [x, y]).values()) for a, b in [(L1, L2), (L2, L3), (L3, L1)]}
print(pts, len(pts))
```

### Sources
- [Lesson: Coordinate geometry and conics](/lessons/coordinate-geometry-conics)
- [NCERT Mathematics Class 11, Straight lines](https://ncert.nic.in/textbook.php)

## M2 | mcq | Coordinate geometry · locus as a parabola | b | m=4 neg=1 part=Mathematics
Let $A$ be the set of points of the plane equidistant from $P(-1,0)$ and $Q(1,0)$, and let $B$ be the set of points equidistant from the set $A$ and the point $Q$. If $(5, y) \in B$, what is $y^2$?
- 1
- 9
- 16
- 4

### Method 1: Shortcut, A is a line, so B is a parabola with focus Q
1. Points equidistant from $(-1,0)$ and $(1,0)$ form the perpendicular bisector, the line $x = 0$. So $A$ is the y-axis.
2. $B$ is the set of points as far from the line $x = 0$ as from the point $(1,0)$: a parabola with focus $Q$ and directrix $x=0$.
3. $|x| = \sqrt{(x-1)^2 + y^2}$ gives $y^2 = 2x - 1$. At $x = 5$: $y^2 = 9$. **Answer (b).**

### Check it by computer
```python
from math import hypot
y = 3
print(abs(5), hypot(5 - 1, y))   # both 5, so (5, 3) is on B
```

### Sources
- [Lesson: Coordinate geometry and conics](/lessons/coordinate-geometry-conics)
- [NCERT Mathematics Class 11, Conic sections](https://ncert.nic.in/textbook.php)

## M3 | mcq | Three-dimensional geometry · common perpendicular of skew lines | c | m=4 neg=1 part=Mathematics
$L_1$: $(x,y,z) = (2+\lambda,\ 3+2\lambda,\ 4+3\lambda)$ and $L_2$: $(x,y,z) = (4+\mu,\ 4,\ 4+\mu)$. The point of $L_1$ closest to $L_2$ is $(2,3,4)$. Which point of $L_2$ is closest to $L_1$?
- $(3,4,4)$
- $(4,4,4)$
- $(3,4,3)$
- $(5,4,5)$

### Method 1: Shortcut, drop the perpendicular from (2, 3, 4) to L₂
1. The segment joining the two closest points is perpendicular to both lines. From $(2,3,4)$ to a point of $L_2$ the vector is $(2+\mu,\ 1,\ \mu)$.
2. Perpendicular to $L_2$'s direction $(1,0,1)$: $2 + \mu + \mu = 0$, so $\mu = -1$, and the point is $(3,4,3)$. **Answer (c).**
3. Check it is perpendicular to $L_1$'s direction too: $(1,1,-1)\cdot(1,2,3) = 1 + 2 - 3 = 0$. Of the other options, $(3,4,4)$ is not even on $L_2$, and $(5,4,5)$ and $(4,4,4)$ fail the perpendicularity test.

### Check it by computer
```python
import numpy as np
p1, d1 = np.array([2, 3, 4]), np.array([1, 2, 3])
p2, d2 = np.array([4, 4, 4]), np.array([1, 0, 1])
M = np.array([[d1 @ d1, -d1 @ d2], [d1 @ d2, -d2 @ d2]])
lam, mu = np.linalg.solve(M, [-(p1 - p2) @ d1, -(p1 - p2) @ d2])
print(p1 + lam * d1, p2 + mu * d2)
```

### Sources
- [Lesson: Inner products and projections](/lessons/inner-products-and-projections)
- [NCERT Mathematics Class 12, Three dimensional geometry](https://ncert.nic.in/textbook.php)

## M4 | mcq | Sequences · recognising an AP from its sums | d | m=4 neg=1 part=Mathematics
Real numbers $a_1, a_2, \dots$ have partial sums $s_n = a_1 + \dots + a_n$, and for some real $c$, $2s_n = n(c + a_n)$ for every $n \ge 1$. Which is true?
- $a_1, 2a_2, 3a_3, \dots$ is an arithmetic progression.
- $a_1, 2a_2, 3a_3, \dots$ is a geometric progression.
- $a_1, a_2, a_3, \dots$ is a geometric progression.
- $a_1, a_2, a_3, \dots$ is an arithmetic progression.

### Method 1: Shortcut, it is the AP sum formula in disguise
1. For an AP, $s_n = \dfrac{n}{2}(a_1 + a_n)$, that is $2s_n = n(a_1 + a_n)$. The given rule has exactly this shape with $c = a_1$; putting $n = 1$ indeed gives $2a_1 = c + a_1$, so $c = a_1$.
2. Show the converse: subtract the rule for $n-1$ from that for $n$: $2a_n = c + n a_n - (n-1)a_{n-1}$, so $(n-2)a_n = (n-1)a_{n-1} - c$.
3. The same rule one step on reads $(n-1)a_{n+1} = n a_n - c$. Subtract the two: $(n-1)a_{n+1} - (n-2)a_n = n a_n - (n-1)a_{n-1}$, which simplifies to $a_{n+1} = 2a_n - a_{n-1}$ for $n \ge 2$. Equal steps: an AP. **Answer (d).**
4. The AP $1, 2, 3, \dots$ (with $c = 1$) fits the rule. It is not a GP, which rules out (c), and $a_n \cdot n$ gives $1, 4, 9, \dots$, neither an AP nor a GP, which rules out (a) and (b).

### Check it by computer
```python
import sympy as sp
c, a2 = sp.symbols("c a2")
a = {1: c, 2: a2}
for n in range(3, 8):                     # (n-2) a_n = (n-1) a_{n-1} - c
    a[n] = sp.simplify(((n - 1) * a[n - 1] - c) / (n - 2))
print([sp.simplify(a[n + 1] - a[n]) for n in range(1, 7)])   # all equal a2 - c
```

### Sources
- [Lesson: Sequences and series](/lessons/sequences-and-series)
- [NCERT Mathematics Class 11, Sequences and series](https://ncert.nic.in/textbook.php)

## M5 | mcq | Calculus · monotonicity of a composite function | b | m=4 neg=1 part=Mathematics
$f:\mathbb{R}\to\mathbb{R}$ is strictly decreasing and $|f(t)| < \pi/2$ for every $t$. Define $g:[0,\pi]\to\mathbb{R}$ by $g(t) = \sin(f(t))$. Which is true?
- $g$ decreases on $(0,\pi/2)$ and increases on $(\pi/2,\pi)$.
- $g$ is decreasing on $[0,\pi]$.
- $g$ increases on $(0,\pi/2)$ and decreases on $(\pi/2,\pi)$.
- $g$ is increasing on $[0,\pi]$.

### Method 1: Shortcut, increasing after decreasing is decreasing
1. On $(-\pi/2, \pi/2)$ the sine function is strictly increasing, and $f$ only takes values there.
2. If $t_1 < t_2$ then $f(t_1) > f(t_2)$, and sine keeps this order: $\sin f(t_1) > \sin f(t_2)$. So $g$ is decreasing on the whole interval. **Answer (b).**
3. The trap in (c) and (a) is to think of $\sin t$ itself, which peaks at $t = \pi/2$; here sine is applied to $f(t)$, not to $t$.

### Sources
- [Lesson: Limits, continuity and differentiability](/lessons/limits-continuity-differentiability)
- [NCERT Mathematics Class 12, Application of derivatives](https://ncert.nic.in/textbook.php)

## M6 | mcq | Continuity · when g continuous forces f continuous | b | m=4 neg=1 part=Mathematics
$f, g:\mathbb{R}\to\mathbb{R}$ and $g$ is continuous. In which case must $f$ also be continuous?
- $g(x) = (f(x))^2$
- $g(x) = (f(x))^3$
- $g(x) = |f(x)|$
- $g(x) = \sin(f(x))$

### Method 1: Shortcut, can you undo the outer function continuously?
1. Cubing is a bijection of $\mathbb{R}$ with a continuous inverse, the cube root. So $f(x) = \sqrt[3]{g(x)}$ is continuous whenever $g$ is. **Answer (b).**
2. The others lose information. Let $f(x) = 1$ for $x \ge 0$ and $-1$ for $x < 0$: then $|f|$ and $f^2$ are the constant 1, continuous, while $f$ jumps.
3. For sine, let $f(x) = 0$ for $x < 0$ and $\pi$ for $x \ge 0$: $\sin f$ is identically 0, yet $f$ jumps.

### Sources
- [Lesson: Limits, continuity and differentiability](/lessons/limits-continuity-differentiability)
- [NCERT Mathematics Class 12, Continuity and differentiability](https://ncert.nic.in/textbook.php)

## M7 | mcq | Maxima and minima · rectangle under a parabola | a | m=4 neg=1 part=Mathematics
A rectangle with sides parallel to the axes sits above the x-axis and under the curve $y = 1 - x^2$, with its top corners on the curve. What is its largest possible area?
- $\dfrac{4}{3\sqrt3}$
- $\dfrac{1}{3}$
- $\dfrac{4}{3}$
- $\dfrac{2}{3\sqrt3}$

### Method 1: Shortcut, use symmetry and differentiate once
1. By symmetry put the corners at $(\pm a, 0)$ and $(\pm a, 1 - a^2)$. Area $A(a) = 2a(1 - a^2) = 2a - 2a^3$ for $0 < a < 1$.
2. $A'(a) = 2 - 6a^2 = 0$ gives $a = 1/\sqrt3$, and $A''(a) = -12a < 0$, so it is a maximum.
3. $A = \dfrac{2}{\sqrt3}\left(1 - \dfrac13\right) = \dfrac{4}{3\sqrt3}$. **Answer (a).**
4. Option (d) uses the half-width $a$ instead of $2a$; option (c) is the whole area under the curve, which no rectangle can fill.

### Check it by computer
```python
import sympy as sp
a = sp.symbols("a", positive=True)
A = 2 * a * (1 - a**2)
best = sp.solve(sp.diff(A, a), a)[0]
print(best, sp.simplify(A.subs(a, best)), sp.N(4 / (3 * sp.sqrt(3))))
```

### Sources
- [Lesson: Maxima and minima](/lessons/maxima-and-minima)
- [NCERT Mathematics Class 12, Application of derivatives](https://ncert.nic.in/textbook.php)

## M8 | mcq | Relations · determinant of a difference | a | m=4 neg=1 part=Mathematics
On the set $M$ of real $3\times3$ matrices, define $A \mathrel{R} B$ when $\det(A - B)$ is an integer. Which is true?
- $R$ is reflexive and symmetric but not transitive.
- $R$ is an equivalence relation.
- $R$ is reflexive but neither symmetric nor transitive.
- $R$ is symmetric and transitive but not reflexive.

### Method 1: Shortcut, test each property with one line
1. Reflexive: $\det(A - A) = \det 0 = 0$, an integer.
2. Symmetric: $\det(B - A) = \det(-(A-B)) = (-1)^3\det(A-B)$, an integer whenever $\det(A-B)$ is.
3. Not transitive: take $A = \mathrm{diag}(1,1,0)$, $B = 0$ and $C = \mathrm{diag}(0,0,-\tfrac12)$. Then $\det(A-B) = 0$ and $\det(B-C) = 0$, both integers, but $\det(A - C) = \det\mathrm{diag}(1,1,\tfrac12) = \tfrac12$. **Answer (a).**
4. So (b) fails because transitivity fails, and (c) and (d) fail because $R$ is both reflexive and symmetric.

### Check it by computer
```python
import numpy as np
A, B, C = np.diag([1, 1, 0]), np.zeros((3, 3)), np.diag([0, 0, -0.5])
print(np.linalg.det(A - B), np.linalg.det(B - C), np.linalg.det(A - C))
```

### Sources
- [Lesson: Sets, relations and lattices](/lessons/sets-relations-lattices)
- [NCERT Mathematics Class 12, Relations and functions](https://ncert.nic.in/textbook.php)

## M9 | mcq | Binomial theorem · sum of alternate coefficients | c | m=4 neg=1 part=Mathematics
Find $\binom{23}{0} + \binom{23}{2} + \binom{23}{4} + \dots + \binom{23}{22}$.
- $2^{23}$
- $2^{22} - 1$
- $2^{22}$
- $2^{23} + 1$

### Method 1: Shortcut, even and odd halves are equal
1. $(1+1)^{23} = \sum_k \binom{23}{k} = 2^{23}$ and $(1-1)^{23} = \sum_k (-1)^k\binom{23}{k} = 0$.
2. Adding the two kills the odd terms and doubles the even ones: $2\times(\text{even sum}) = 2^{23}$, so the even sum is $2^{22}$. **Answer (c).**
3. Option (a) is the sum of all the coefficients; (b) and (d) adjust it by 1 for no reason.

### Check it by computer
```python
from math import comb
print(sum(comb(23, k) for k in range(0, 24, 2)) == 2**22)
```

### Sources
- [Lesson: Counting and recurrences](/lessons/counting-and-recurrences)
- [NCERT Mathematics Class 11, Binomial theorem](https://ncert.nic.in/textbook.php)

## M10 | mcq | Functions · additive functions on the rationals | b | m=4 neg=1 part=Mathematics
$f:\mathbb{Q}\to\mathbb{Q}$ satisfies $f(x+y) = f(x) + f(y)$ for all rational $x, y$, and $f(1) = 10$. Which is true?
- $f$ is neither one-one nor onto.
- $f$ is a bijection.
- $f$ is one-one but not onto.
- $f$ is onto but not one-one.

### Method 1: Shortcut, additivity on Q forces a straight line
1. From additivity, $f(n) = 10n$ for whole numbers $n$, $f(0) = 0$ and $f(-x) = -f(x)$.
2. For $x = p/q$: $q\,f(p/q) = f(p) = 10p$, so $f(p/q) = 10p/q$. Hence $f(x) = 10x$ for every rational $x$.
3. $x \mapsto 10x$ is one-one, and every rational $r$ is hit by $r/10$, which is rational. **Answer (b).**
4. The trap is to think "onto" can fail; it would only fail if the multiplier were irrational, which $f(1) = 10$ rules out.

### Sources
- [Lesson: Equations, inequalities and functions](/lessons/equations-inequalities-functions)
- [Wikipedia: Cauchy's functional equation](https://en.wikipedia.org/wiki/Cauchy%27s_functional_equation)

## M11 | mcq | Definite integrals · spotting a derivative | a | m=4 neg=1 part=Mathematics
Evaluate $I = \displaystyle\int_{e^{-\pi/2}}^{e^{\pi/2}} \left(\sin^2(\log x) + \sin(\log x^2)\right)dx$, where log is the natural logarithm.
- $e^{\pi/2} - e^{-\pi/2}$
- $e^{\pi} - 1$
- $\dfrac{\pi e^{\pi/2}}{2}$
- $0$

### Method 1: Shortcut, the integrand is the derivative of x sin²(log x)
1. $\dfrac{d}{dx}\left[x\sin^2(\log x)\right] = \sin^2(\log x) + x\cdot 2\sin(\log x)\cos(\log x)\cdot\dfrac1x = \sin^2(\log x) + \sin(2\log x)$.
2. And $2\log x = \log x^2$, so this is exactly the integrand.
3. $I = \left[x\sin^2(\log x)\right]_{e^{-\pi/2}}^{e^{\pi/2}} = e^{\pi/2}\sin^2(\pi/2) - e^{-\pi/2}\sin^2(-\pi/2) = e^{\pi/2} - e^{-\pi/2}$. **Answer (a).**

### Method 2: Substitute x = eᵗ
1. With $x = e^t$, $dx = e^t dt$ and the limits become $-\pi/2$ to $\pi/2$: $I = \int_{-\pi/2}^{\pi/2} e^t(\sin^2 t + \sin 2t)\,dt$.
2. Since $\dfrac{d}{dt}(e^t\sin^2 t) = e^t(\sin^2 t + \sin 2t)$, again $I = e^{\pi/2} - e^{-\pi/2}$. The integrand is not odd (because of $e^t$), so 0 is a trap.

### Check it by computer
```python
from scipy.integrate import quad
from math import sin, log, exp, pi
val, _ = quad(lambda x: sin(log(x))**2 + sin(log(x**2)), exp(-pi/2), exp(pi/2))
print(val, exp(pi/2) - exp(-pi/2))
```

### Sources
- [Lesson: Integration techniques](/lessons/integration-techniques)
- [NCERT Mathematics Class 12, Integrals](https://ncert.nic.in/textbook.php)

## M12 | mcq | Complex numbers · a locus in disguise | b | m=4 neg=1 part=Mathematics
Let $S = \{(|z - iz|,\ |z|^2) : z \in \mathbb{C}\}$, a subset of the plane. Which statement is correct?
- $S$ is an ellipse but not a circle.
- $S$ is a parabola.
- $S$ is a circle.
- $S$ is a hyperbola.

### Method 1: Shortcut, both coordinates depend only on |z|
1. $|z - iz| = |1 - i|\,|z| = \sqrt2\,|z|$. Write $r = |z| \ge 0$.
2. The points are $(X, Y) = (\sqrt2\,r,\ r^2)$, so $Y = X^2/2$. This is the parabola $X^2 = 2Y$. **Answer (b).**
3. Strictly, since $X \ge 0$, $S$ is the right half of that parabola (from its vertex outwards); the key counts this as a parabola, and it is certainly not a circle, ellipse or hyperbola, which are the other options.

### Sources
- [Lesson: Complex numbers and quadratics](/lessons/complex-numbers-quadratics)
- [NCERT Mathematics Class 11, Complex numbers](https://ncert.nic.in/textbook.php)

## M13 | mcq | Probability · at least two of three | a | m=4 neg=1 part=Mathematics
A ship has three engines A, B and C that work independently, and it finishes its voyage if at least two of them work. The probabilities of failure are $1/4$ for A, $1/4$ for B and $1/2$ for C. What is the probability that the voyage is completed?
- $\dfrac34$
- $\dfrac1{32}$
- $\dfrac14$
- $\dfrac12$

### Method 1: Shortcut, add the four good cases
1. Working probabilities: A $3/4$, B $3/4$, C $1/2$.
2. All three work: $\frac34\cdot\frac34\cdot\frac12 = \frac{9}{32}$.
3. Exactly two: A, B only $= \frac{9}{32}$; A, C only $= \frac34\cdot\frac14\cdot\frac12 = \frac{3}{32}$; B, C only $= \frac{3}{32}$.
4. Total $= \frac{9+9+3+3}{32} = \frac{24}{32} = \frac34$. **Answer (a).**
5. Option (c) is the chance of failure; option (b) is the chance that all three fail.

### Check it by computer
```python
from itertools import product
from fractions import Fraction as F
work = [F(3, 4), F(3, 4), F(1, 2)]
p = sum((work[0] if a else 1 - work[0]) * (work[1] if b else 1 - work[1]) * (work[2] if c else 1 - work[2])
        for a, b, c in product([0, 1], repeat=3) if a + b + c >= 2)
print(p)
```

### Sources
- [Lesson: Conditional probability and Bayes](/lessons/conditional-probability-bayes)
- [NCERT Mathematics Class 12, Probability](https://ncert.nic.in/textbook.php)

## M14 | mcq | Differential equations · linear in sin y | d | m=4 neg=1 part=Mathematics
Solve $\cos y\,\dfrac{dy}{dx} + \dfrac1x\sin y = x$ for $x > 0$, with $y = \pi/2$ at $x = \sqrt3$. What is $y$ at $x = \sqrt{3/2}$?
- $\dfrac{\pi}{4}$
- $\dfrac{\pi}{2}$
- $\dfrac{\pi}{3}$
- $\dfrac{\pi}{6}$

### Method 1: Shortcut, put u = sin y
1. With $u = \sin y$, $\dfrac{du}{dx} = \cos y\dfrac{dy}{dx}$, so the equation becomes $\dfrac{du}{dx} + \dfrac{u}{x} = x$.
2. Multiply by $x$: $\dfrac{d}{dx}(xu) = x^2$, so $xu = \dfrac{x^3}{3} + C$.
3. At $x = \sqrt3$, $u = 1$: $\sqrt3 = \sqrt3 + C$, so $C = 0$ and $\sin y = x^2/3$.
4. At $x = \sqrt{3/2}$: $\sin y = \dfrac{3/2}{3} = \dfrac12$, so $y = \pi/6$ (taking the value continuous with the solution, which stays in $(0, \pi/2]$). **Answer (d).**

### Check it by computer
```python
from scipy.integrate import solve_ivp
from math import cos, sin, sqrt, pi
f = lambda x, y: (x - sin(y[0]) / x) / cos(y[0])
# start just below x = sqrt(3), where cos y = 0, using sin y = x^2/3 there
x0 = sqrt(3) - 1e-3
from math import asin
sol = solve_ivp(f, [x0, sqrt(1.5)], [asin(x0**2 / 3)], rtol=1e-10, atol=1e-12)
print(sol.y[0][-1], pi / 6)
```

### Sources
- [Lesson: Differential equations](/lessons/differential-equations)
- [NCERT Mathematics Class 12, Differential equations](https://ncert.nic.in/textbook.php)

## M15 | mcq | Geometry · similar right triangles | c | m=4 neg=1 part=Mathematics
In a figure, Q, P and A lie on a horizontal line with QA = 3. From A a vertical segment AB = 4 rises, so ∠BAQ is a right angle. Q is joined to B. At B a segment BC = 1 is drawn perpendicular to QB, going up and to the left, so ∠CBQ is a right angle. From C a perpendicular CP drops to the line QA, meeting it at P between Q and A, so ∠CPQ is a right angle. Find PQ.
- $3 - \sqrt2$
- $\sqrt2$
- 2.2
- 2

### Method 1: Shortcut, coordinates do it in two lines
1. Put Q = (0, 0), A = (3, 0), B = (3, 4). Then QB has length 5 and direction $(3,4)/5$.
2. A unit vector perpendicular to QB, pointing up and left, is $(-4, 3)/5$. So C = B + 1·(−0.8, 0.6) = (2.2, 4.6).
3. P is directly below C, at (2.2, 0), so PQ = 2.2. **Answer (c).**

### Method 2: Similar triangles
1. The step from B to C, of length 1, is perpendicular to QB, so it makes the same angles with the axes as QB does, turned through 90°. Its horizontal part is $1\times\frac{AB}{QB} = \frac45 = 0.8$ to the left.
2. So P lies 0.8 to the left of A: PQ = 3 − 0.8 = 2.2. Options (d), (b) and (a) do not use the tilt of QB correctly.

### Check it by computer
```python
import numpy as np
Q, B = np.array([0, 0]), np.array([3, 4])
u = (B - Q) / np.linalg.norm(B - Q)
C = B + np.array([-u[1], u[0]]) * 1
print(C, "PQ =", C[0])
```

### Sources
- [Lesson: Geometry and mensuration](/lessons/geometry-and-mensuration)
- [NCERT Mathematics Class 10, Triangles](https://ncert.nic.in/textbook.php)

## P1 | mcq | Kinematics · uniform speed against uniform acceleration | a | m=4 neg=1 part=Physics
Two cyclists, Abhijit and Vani, leave the same point of a circular track in opposite directions. Abhijit rides at a constant speed; Vani starts from rest with constant acceleration. When they next meet, they have the same speed. How do the distances they have covered compare?
- Abhijit covered twice Vani's distance.
- Abhijit covered half Vani's distance.
- Abhijit covered 4/3 of Vani's distance.
- They covered the same distance.

### Method 1: Shortcut, average speed from rest is half the final speed
1. Both ride for the same time $t$. Vani's speed grows evenly from 0 to $u$ (Abhijit's speed), so her average speed is $u/2$.
2. Distances: Abhijit $ut$, Vani $\tfrac12 ut$. Abhijit covered twice as far. **Answer (a).**
3. Option (b) swaps them; (d) would need Vani's average speed to equal $u$, which is impossible starting from rest.

### Method 2: Equations of motion
1. Vani: $v = at = u$ and $s_V = \tfrac12 at^2 = \tfrac12 ut$. Abhijit: $s_A = ut$. So $s_A = 2s_V$, whatever the size of the track.

### Sources
- [Lesson: Kinematics and Newton's laws](/lessons/kinematics-and-newtons-laws)
- [NCERT Physics Class 11, Motion in a straight line](https://ncert.nic.in/textbook.php)

## P2 | mcq | Oscillations · angular momentum of a pendulum | b | m=4 neg=1 part=Physics
A simple pendulum of period $T$ always swings with the same angular amplitude $\theta_0$. Its angular momentum about the point of suspension oscillates with amplitude $A$. How does $A$ depend on $T$ (for pendulums of different lengths)?
- $A \propto T$
- $A \propto T^3$
- $A \propto T^2$
- $A \propto T^4$

### Method 1: Shortcut, write A in terms of l, then l in terms of T
1. Angular momentum about the pivot: $L = m l^2 \dot\theta$. For small oscillations $\theta = \theta_0\sin\omega t$, so the amplitude is $A = m l^2\theta_0\omega$.
2. $\omega = 2\pi/T$ and $T = 2\pi\sqrt{l/g}$ give $l = gT^2/4\pi^2$, so $l^2 \propto T^4$.
3. $A \propto T^4 \times T^{-1} = T^3$. **Answer (b).**
4. Option (d) forgets that $\omega$ falls as $T$ grows; options (c) and (a) treat $l$ as if it were proportional to $T$.

### Check it by computer
```python
from math import pi, log
g, m, th0 = 9.8, 1.0, 0.1
A = lambda T: m * (g * T**2 / (4 * pi**2))**2 * th0 * (2 * pi / T)
print(log(A(2) / A(1)) / log(2))   # exponent 3
```

### Sources
- [Lesson: Work, energy and rotation](/lessons/work-energy-rotation)
- [NCERT Physics Class 11, Oscillations](https://ncert.nic.in/textbook.php)

## P3 | mcq | Rotation · Atwood machine with a massive pulley | a | m=4 neg=1 part=Physics
A light, inextensible cord runs over a uniform solid disc (mass $M$, radius $R$) that turns freely on its axis, without slipping. Blocks of mass $M$ and $M/2$ hang from the two ends. What is the angular acceleration of the disc?
- $\dfrac{g}{4R}$
- $\dfrac{g}{3R}$
- $\dfrac{g}{2R}$
- $\dfrac{g}{R}$

### Method 1: Shortcut, driving force over effective mass
1. The net driving force is the weight difference, $(M - M/2)g = Mg/2$.
2. The mass to be accelerated is $M + M/2$ plus the disc's effective mass $I/R^2 = M/2$, total $2M$.
3. $a = \dfrac{Mg/2}{2M} = \dfrac g4$, and $\alpha = a/R = \dfrac{g}{4R}$. **Answer (a).**
4. Ignoring the disc gives $a = g/3$, which is option (b) after dividing by $R$; that is the usual trap.

### Method 2: Newton's laws for each body
1. Heavy block: $Mg - T_1 = Ma$. Light block: $T_2 - \tfrac M2 g = \tfrac M2 a$. Disc: $(T_1 - T_2)R = \tfrac12 MR^2\cdot\dfrac aR$.
2. Add the three (after dividing the last by $R$): $\tfrac M2 g = 2Ma$, so $a = g/4$ as before.

### Check it by computer
```python
import sympy as sp
M, g, R, a, T1, T2 = sp.symbols("M g R a T1 T2", positive=True)
sol = sp.solve([M*g - T1 - M*a, T2 - M*g/2 - M*a/2, (T1 - T2)*R - M*R**2/2 * a/R], [a, T1, T2])
print(sp.simplify(sol[a] / R))
```

### Sources
- [Lesson: Work, energy and rotation](/lessons/work-energy-rotation)
- [NCERT Physics Class 11, Systems of particles and rotational motion](https://ncert.nic.in/textbook.php)

## P4 | mcq | Circular motion · vertical circle under water | b | m=4 neg=1 part=Physics
A small solid bob of density twice that of water hangs on a light inextensible string of length $L$ in a tank of still water. At the lowest point A it is given a horizontal speed $V_0$. It goes round a semicircle in the vertical plane, and the string just goes slack at the top point C and nowhere earlier. Ignore viscosity and currents. Find $V_0$.
- $\sqrt{5gL}$
- $\sqrt{\dfrac52 gL}$
- $\sqrt{2gL}$
- $\sqrt{\dfrac32 gL}$

### Method 1: Shortcut, replace g by the effective g in water
1. Weight minus buoyancy is $mg - \tfrac12 mg = \tfrac12 mg$ for a body twice as dense as water. So the bob moves as if in a gravity field $g' = g/2$ (ignoring the extra mass of water dragged along).
2. For a string that just goes slack at the top of a vertical circle, the known result is $V_0 = \sqrt{5g'L}$.
3. $V_0 = \sqrt{5\cdot\tfrac g2\cdot L} = \sqrt{\tfrac52 gL}$. **Answer (b).**
4. Option (a) is the answer in air, forgetting buoyancy.

### Method 2: Energy and the top condition
1. At C the tension is zero, so the net downward force $\tfrac12 mg$ alone provides the centripetal force: $m v_C^2/L = \tfrac12 mg$, so $v_C^2 = \tfrac12 gL$.
2. From A to C the bob rises $2L$ against the net force: $\tfrac12 m V_0^2 = \tfrac12 m v_C^2 + \tfrac12 mg\cdot 2L$, giving $V_0^2 = \tfrac12 gL + 2gL = \tfrac52 gL$.

### Sources
- [Lesson: Work, energy and rotation](/lessons/work-energy-rotation)
- [NCERT Physics Class 11, Work, energy and power](https://ncert.nic.in/textbook.php)

## P5 | mcq | Fluids · bobbing of a floating sphere | a | m=4 neg=1 part=Physics
A solid sphere of radius $R$ floats in a pond with exactly half its volume under water. It is pushed down slightly at the top and released, and it bobs up and down in simple harmonic motion. What is the period?
- $T = 2\pi\sqrt{\dfrac{2R}{3g}}$
- $T = 2\pi\sqrt{\dfrac{R}{g}}$
- $T = 2\pi\sqrt{\dfrac{3R}{2g}}$
- $T = 2\pi\sqrt{\dfrac{2R}{g}}$

### Method 1: Shortcut, spring constant from the waterline area
1. Floating half-submerged means the sphere's density is half that of water: $m = \tfrac12\rho_w\cdot\tfrac43\pi R^3 = \tfrac23\pi R^3\rho_w$.
2. The waterline is the sphere's equator, a circle of area $\pi R^2$. Pushing down by a small $x$ adds buoyancy $\rho_w g\pi R^2 x$, so $k = \rho_w g\pi R^2$.
3. $T = 2\pi\sqrt{m/k} = 2\pi\sqrt{\dfrac{\tfrac23\pi R^3\rho_w}{\pi R^2\rho_w g}} = 2\pi\sqrt{\dfrac{2R}{3g}}$. **Answer (a).**
4. Option (c) inverts the fraction. The motion is simple harmonic only for small pushes, and the drag of the water is ignored, as the question intends.

### Check it by computer
```python
from math import pi, sqrt
rho, g, R = 1000, 9.8, 0.1
m = 0.5 * rho * 4 / 3 * pi * R**3
k = rho * g * pi * R**2
print(2 * pi * sqrt(m / k), 2 * pi * sqrt(2 * R / (3 * g)))
```

### Sources
- [Lesson: Oscillations, waves, heat and fluids](/lessons/waves-heat-and-fluids)
- [NCERT Physics Class 11, Mechanical properties of fluids](https://ncert.nic.in/textbook.php)

## P6 | mcq | Thermodynamics · free expansion | c | m=4 neg=1 part=Physics
One mole of an ideal gas at volume $V$ and temperature $T$ expands adiabatically to volume $2V$ without doing any external work. What is its final pressure?
- $\dfrac{RT}{V}$
- $\dfrac{RT}{4V}$
- $\dfrac{RT}{2V}$
- $\dfrac{2RT}{V}$

### Method 1: Shortcut, free expansion keeps T fixed
1. Adiabatic means $Q = 0$, and no external work means $W = 0$, so $\Delta U = 0$. For an ideal gas $U$ depends only on $T$, so $T$ does not change.
2. Final state: $P\cdot 2V = RT$, so $P = \dfrac{RT}{2V}$. **Answer (c).**
3. The trap is to use $PV^\gamma = \text{const}$, which holds only for a slow (quasi-static) adiabatic process; free expansion is not one. Option (a) is the starting pressure.

### Sources
- [Lesson: The laws of thermodynamics](/lessons/thermodynamics-laws)
- [NCERT Physics Class 11, Thermodynamics](https://ncert.nic.in/textbook.php)

## P7 | mcq | Oscillations · period of a product of powers | c | m=4 neg=1 part=Physics
A particle moves on the x-axis with $x(t) = \sin^2(\omega t)\cos^3(\omega t)$, $\omega$ constant. What is the period of the motion?
- $\dfrac{2\pi}{15\omega}$
- $\dfrac{2\pi}{5\omega}$
- $\dfrac{2\pi}{\omega}$
- $\dfrac{2\pi}{3\omega}$

### Method 1: Shortcut, the odd power of cosine sets the period
1. $\sin^2$ repeats every $\pi/\omega$, but $\cos^3$ only every $2\pi/\omega$.
2. Shifting $t$ by $\pi/\omega$ keeps $\sin^2$ and flips the sign of $\cos^3$, so $x \to -x$: not yet a period. Shifting by $2\pi/\omega$ restores everything, and no smaller shift works (x is zero only at $t$ = multiples of $\pi/2\omega$, and the pattern between zeros alternates in sign). **Answer (c).**
3. The other options come from treating the powers as if they multiplied the frequency.

### Check it by computer
```python
import numpy as np
w = 1.0
t = np.linspace(0, 4 * np.pi, 20001)
x = np.sin(w * t)**2 * np.cos(w * t)**3
for T in [2*np.pi/15, 2*np.pi/5, 2*np.pi/3, np.pi, 2*np.pi]:
    print(round(T, 4), np.allclose(np.sin(w*(t+T))**2 * np.cos(w*(t+T))**3, x))
```

### Sources
- [Lesson: Oscillations, waves, heat and fluids](/lessons/waves-heat-and-fluids)
- [NCERT Physics Class 11, Oscillations](https://ncert.nic.in/textbook.php)

## P8 | mcq | Kinetic theory · mixing two gases | c | m=4 neg=1 part=Physics
Two identical, thermally insulated boxes hold the same ideal gas: box 1 has number density $n_1$, mean free path $\lambda_1$ and temperature $T_1$; box 2 has $n_2$, $\lambda_2$, $T_2$. All the gas of one box is moved into the other. What are the new mean free path $\lambda$ and temperature $T$?
- $\lambda = \dfrac{\lambda_1\lambda_2}{\lambda_1+\lambda_2}$, $T = \sqrt{T_1T_2}$
- $\lambda = \dfrac{n_1\lambda_1+n_2\lambda_2}{n_1+n_2}$, $T = \dfrac{n_1T_1+n_2T_2}{n_1+n_2}$
- $\lambda = \dfrac{\lambda_1\lambda_2}{\lambda_1+\lambda_2}$, $T = \dfrac{n_1T_1+n_2T_2}{n_1+n_2}$
- $\lambda = \dfrac{n_1\lambda_1+n_2\lambda_2}{n_1+n_2}$, $T = \sqrt{T_1T_2}$

### Method 1: Shortcut, λ goes as 1/n and energy is shared
1. Mean free path $\lambda = \dfrac{1}{\sqrt2\,\pi d^2 n}$ depends only on number density, so $1/\lambda \propto n$.
2. The same volume now holds $n_1 + n_2$ per unit volume: $\dfrac1\lambda = \dfrac1{\lambda_1} + \dfrac1{\lambda_2}$, so $\lambda = \dfrac{\lambda_1\lambda_2}{\lambda_1+\lambda_2}$.
3. No heat or work is exchanged with the outside, so the total internal energy, proportional to $n_1T_1 + n_2T_2$, is conserved: $T = \dfrac{n_1T_1+n_2T_2}{n_1+n_2}$. **Answer (c).**
4. A number-weighted average of λ (b, c) would make the mean free path stay between the two, but adding molecules can only shorten it; the geometric mean of temperatures (c, d) does not conserve energy.

### Sources
- [Lesson: The laws of thermodynamics](/lessons/thermodynamics-laws)
- [NCERT Physics Class 11, Kinetic theory](https://ncert.nic.in/textbook.php)

## P9 | mcq | Electrostatics · force from two charges | c | m=4 neg=1 part=Physics
Charges $+q$ and $+2q$ are fixed at $(-\ell/2, 0)$ and $(\ell/2, 0)$. A charge $-q$ of mass $m$ is released from rest at $(0, \sqrt3\,\ell/2)$. What is its acceleration at the moment of release?
- $\dfrac{q^2}{8\pi\epsilon_0 m\ell^2}\left(3\hat i - \sqrt3\,\hat j\right)$
- $\dfrac{q^2}{8\pi\epsilon_0 m\ell^2}\left(3\sqrt3\,\hat i - \hat j\right)$
- $\dfrac{q^2}{8\pi\epsilon_0 m\ell^2}\left(\hat i - 3\sqrt3\,\hat j\right)$
- $\dfrac{q^2}{8\pi\epsilon_0 m\ell^2}\left(\hat i - \sqrt3\,\hat j\right)$

### Method 1: Shortcut, an equilateral triangle of side ℓ
1. The three charges sit at the corners of an equilateral triangle of side $\ell$. Let $F_0 = \dfrac{q^2}{4\pi\epsilon_0\ell^2}$.
2. The pull towards $+q$ has size $F_0$ along $(-\tfrac12, -\tfrac{\sqrt3}2)$; the pull towards $+2q$ has size $2F_0$ along $(\tfrac12, -\tfrac{\sqrt3}2)$.
3. Sum: $F_0\left(-\tfrac12 + 1,\ -\tfrac{\sqrt3}2 - \sqrt3\right) = \dfrac{F_0}{2}\left(1,\ -3\sqrt3\right)$.
4. Divide by $m$: $\vec a = \dfrac{q^2}{8\pi\epsilon_0 m\ell^2}(\hat i - 3\sqrt3\,\hat j)$. **Answer (c).**
5. Option (d) treats both charges as equal; the others mix up the x and y parts.

### Check it by computer
```python
import numpy as np
P = np.array([0, np.sqrt(3) / 2])
F = sum(Q * (S - P) / np.linalg.norm(S - P)**3 for Q, S in [(1, np.array([-0.5, 0])), (2, np.array([0.5, 0]))])
print(F * 2)   # in units of q^2/(8 pi eps0 l^2): [1, -3*sqrt(3)] = [1, -5.196]
```

### Sources
- [Lesson: Electrostatics, current electricity and magnetism](/lessons/electrostatics-current-magnetism)
- [NCERT Physics Class 12, Electric charges and fields](https://ncert.nic.in/textbook.php)

## P10 | mcq | AC circuits · current in phase with the source | c | m=4 neg=1 part=Physics
An AC source $V_0\sin\omega t$ is connected across two nodes, call them top (T) and bottom (G). From T, resistor A and capacitor C in series lead to a node N; resistor B (equal in value to A, call it $R$) also joins T directly to N; and an inductor L joins N to G. For one frequency the current through A is in phase with the source voltage. Find $\omega$.
- $\dfrac{1}{2\sqrt{LC}}$
- $\dfrac{1}{\sqrt{LC}}$
- $\dfrac{1}{\sqrt{2LC}}$
- $\dfrac{1}{\sqrt{3LC}}$

### Method 1: Shortcut, write the current in A as V over one complex number
1. With impedances, the branch A–C is $Z_1 = R + \dfrac{1}{j\omega C}$, in parallel with B ($R$), and that pair is in series with $j\omega L$.
2. The source current divides between the two branches, so $I_A = \dfrac{V R}{Z_1 R + j\omega L(Z_1 + R)}$.
3. Expand the denominator: $R^2 + \dfrac LC + j\left(2\omega LR - \dfrac{R}{\omega C}\right)$.
4. $I_A$ is in phase with $V$ when the imaginary part vanishes: $2\omega L = \dfrac{1}{\omega C}$, so $\omega = \dfrac{1}{\sqrt{2LC}}$. **Answer (c).**
5. Option (b) is the plain series-resonance answer, which ignores that the inductor carries the current of both branches.

### Check it by computer
```python
import sympy as sp
w, R, C, L = sp.symbols("omega R C L", positive=True)
Z1 = R + 1 / (sp.I * w * C)
D = sp.expand(Z1 * R + sp.I * w * L * (Z1 + R))
print(sp.solve(sp.im(D), w))   # [sqrt(2)/(2*sqrt(C)*sqrt(L))] = 1/sqrt(2LC)
```

### Sources
- [Lesson: Electrostatics, current electricity and magnetism](/lessons/electrostatics-current-magnetism)
- [NCERT Physics Class 12, Alternating current](https://ncert.nic.in/textbook.php)

## P11 | mcq | Magnetism · moment of a bent loop | c | m=4 neg=1 part=Physics
A wire carrying current $I$ is bent along the edges of an "L"-shaped open box: take $\hat i$ to the right, $\hat j$ up and $\hat k$ towards the viewer. The path runs along the front bottom edge from $(0,0,a)$ to $(b,0,a)$, back along the floor to $(b,0,0)$, up to $(b,a,0)$, left to $(0,a,0)$, down to $(0,0,0)$ and forward along the floor to $(0,0,a)$. So it covers a vertical $b\times a$ rectangle in the back wall and a horizontal $b\times a$ rectangle on the floor, all corners right angles. What is the magnetic moment of the loop?
- $Iab(\hat j - \hat k)$
- $\sqrt2\,Iab(\hat j + \hat k)$
- $Iab(\hat j + \hat k)$
- $Iab(\hat k - \hat j)$

### Method 1: Shortcut, split into two flat loops
1. Add a wire along the shared edge from $(0,0,0)$ to $(b,0,0)$ and another back again: the two currents cancel, so nothing changes, but the loop now splits into two rectangles.
2. The back-wall loop $(0,0,0)\to(b,0,0)\to(b,a,0)\to(0,a,0)$ runs anticlockwise as seen from $+\hat k$: moment $Iab\,\hat k$.
3. The floor loop $(0,0,0)\to(0,0,a)\to(b,0,a)\to(b,0,0)$: its area vector is $(0,0,a)\times(b,0,0) = ab\,\hat j$, so the moment is $Iab\,\hat j$.
4. Total $Iab(\hat j + \hat k)$. **Answer (c).**
5. Option (b) wrongly multiplies by $\sqrt2$ (that would be its length, not its components); (a) and (d) get one sense of circulation wrong.

### Check it by computer
```python
import numpy as np
a, b = 1.0, 2.0
pts = [(0,0,a), (b,0,a), (b,0,0), (b,a,0), (0,a,0), (0,0,0)]
P = [np.array(p) for p in pts]
m = 0.5 * sum(np.cross(P[i], P[(i + 1) % len(P)]) for i in range(len(P)))
print(m / (a * b))   # [0, 1, 1]
```

### Sources
- [Lesson: Electrostatics, current electricity and magnetism](/lessons/electrostatics-current-magnetism)
- [NCERT Physics Class 12, Moving charges and magnetism](https://ncert.nic.in/textbook.php)

## P12 | mcq | Capacitors · sharing charge | d | m=4 neg=1 part=Physics
Capacitor C1 = 2 μF has one plate joined to the switch's common point X and the other to a common bottom wire. Position Y connects X through a battery to the bottom wire; position Z connects X through capacitor C2 = 8 μF (initially uncharged) to the bottom wire. The switch is first held at Y until C1 is fully charged, then moved to Z. If the final charges are $Q_1$ on C1 and $Q_2$ on C2, find $\dfrac{Q_2}{Q_1+Q_2}$.
- $\dfrac12$
- $\dfrac14$
- $\dfrac15$
- $\dfrac45$

### Method 1: Shortcut, parallel capacitors share charge in proportion to C
1. At Z the battery is out of the circuit and C1, C2 are joined plate to plate: in parallel. The total charge $Q_1 + Q_2$ is the charge C1 had, and both end at the same voltage.
2. Same voltage means $Q \propto C$: $\dfrac{Q_2}{Q_1+Q_2} = \dfrac{C_2}{C_1+C_2} = \dfrac{8}{10} = \dfrac45$. **Answer (d).**
3. Option (c) is C1's share; (b) is $C_1/C_2$; (a) assumes an equal split.

### Sources
- [Lesson: Electrostatics, current electricity and magnetism](/lessons/electrostatics-current-magnetism)
- [NCERT Physics Class 12, Electrostatic potential and capacitance](https://ncert.nic.in/textbook.php)

## P13 | mcq | Nuclear physics · binding energy of two isotopes | b | m=4 neg=1 part=Physics
The atomic masses of ¹⁶O and ¹⁸O are 15.99491 u and 17.99916 u. The proton mass is 1.00727 u and the neutron mass is 1.00866 u. What is the binding energy of ¹⁸O minus that of ¹⁶O, in units of u·c²?
- 3.01291
- 0.01307
- 0.99559
- 2.00425

### Method 1: Shortcut, the extra two neutrons are all that differ
1. Binding energy = (mass of separate nucleons and electrons) − (atomic mass), times $c^2$. Both atoms have 8 protons and 8 electrons, so those cancel in the difference.
2. ¹⁸O has two more neutrons: $\Delta BE = 2m_n - (M_{18} - M_{16}) = 2(1.00866) - (17.99916 - 15.99491)$.
3. $= 2.01732 - 2.00425 = 0.01307$ u·c². **Answer (b).**
4. Option (d) is just the difference of the atomic masses, forgetting the added neutrons.

### Check it by computer
```python
mn, M16, M18 = 1.00866, 15.99491, 17.99916
print(round(2 * mn - (M18 - M16), 5))
```

### Sources
- [NCERT Physics Class 12, Nuclei](https://ncert.nic.in/textbook.php)
- [Wikipedia: Nuclear binding energy](https://en.wikipedia.org/wiki/Nuclear_binding_energy)

## P14 | mcq | Ray optics · zero lateral shift through two slabs | c | m=4 neg=1 part=Physics
Two transparent slabs are stuck together and placed in a medium of refractive index $\sqrt2$. The upper slab has index 2 and thickness 1 cm; the lower slab has index $2/\sqrt3$. A ray strikes the upper slab at 45° from the medium above. How thick must the lower slab be for the ray leaving the bottom to have no lateral shift?
- $\dfrac1{\sqrt2}$ cm
- $\dfrac12$ cm
- $\dfrac1{\sqrt3}$ cm
- $\dfrac{\sqrt3}{2}$ cm

### Method 1: Shortcut, the sideways drifts must match a straight 45° ray
1. Snell: $n\sin\theta$ is the same in every layer, here $\sqrt2\sin45° = 1$. So the ray travels at 30° in the upper slab ($\sin = 1/2$), at 60° in the lower slab ($\sin = \sqrt3/2$), and leaves at 45° again.
2. No lateral shift means the ray comes out where an undeviated 45° ray would: the sideways drift through both slabs equals the total thickness times tan 45°.
3. $1\cdot\tan30° + t\tan60° = (1 + t)\tan45°$, so $\dfrac1{\sqrt3} + \sqrt3\,t = 1 + t$, giving $t(\sqrt3 - 1) = 1 - \dfrac1{\sqrt3} = \dfrac{\sqrt3-1}{\sqrt3}$.
4. $t = \dfrac1{\sqrt3}$ cm. **Answer (c).**
5. The upper slab bends the ray towards the normal and the lower slab bends it away, so the lower one can undo the shift; it must be thinner because it deflects more per centimetre.

### Check it by computer
```python
from math import tan, radians, sqrt
t = (1 - tan(radians(30))) / (tan(radians(60)) - 1)
print(t, 1 / sqrt(3))
```

### Sources
- [Lesson: Optics: rays, lenses, interference and diffraction](/lessons/optics-ray-and-wave)
- [NCERT Physics Class 12, Ray optics and optical instruments](https://ncert.nic.in/textbook.php)

## P15 | mcq | Modern physics · work function from two stopping potentials | b | m=4 neg=1 part=Physics
Light of wavelength $\lambda$ gives a stopping potential of 1 V on a photosensitive surface, and light of wavelength $\lambda/2$ gives 3 V on the same surface. What is the work function?
- 1.5 eV
- 1 eV
- 1.25 eV
- 2 eV

### Method 1: Shortcut, halving λ doubles the photon energy
1. Einstein's equation: $eV_s = E - \phi$, with $E = hc/\lambda$.
2. $1 = E - \phi$ and $3 = 2E - \phi$ (in eV). Subtract: $E = 2$ eV, so $\phi = 1$ eV. **Answer (b).**
3. Option (d) is the photon energy at $\lambda$, not the work function.

### Check it by computer
```python
import numpy as np
E, phi = np.linalg.solve([[1, -1], [2, -1]], [1, 3])
print(E, phi)
```

### Sources
- [Lesson: The hydrogen atom, from Bohr to wavefunctions](/lessons/hydrogen-atom)
- [NCERT Physics Class 12, Dual nature of radiation and matter](https://ncert.nic.in/textbook.php)
