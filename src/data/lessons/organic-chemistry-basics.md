---
slug: organic-chemistry-basics
title: Organic chemistry basics: naming, isomerism, electronic effects and intermediates
subject: Chemistry
unit: Organic chemistry
exams: iit-jee, neet
level: NCERT to JEE Advanced
summary: How to name organic compounds by IUPAC rules, count and classify isomers (including R/S and E/Z), use inductive, resonance and hyperconjugation effects to compare acidity, basicity and stability, and predict which carbocation, carbanion or radical forms, the toolkit every organic reaction question relies on.
refs:
  - NCERT Chemistry Class 11, Chapter 8: Organic Chemistry, Some Basic Principles and Techniques | https://ncert.nic.in/textbook.php
  - OpenStax Organic Chemistry, Chapter 5: Stereochemistry at Tetrahedral Centers | https://openstax.org/books/organic-chemistry/pages/5-introduction
  - IUPAC Blue Book: Nomenclature of Organic Chemistry (2013 recommendations) | https://iupac.qmul.ac.uk/BlueBook/
  - Wikipedia: Cahn-Ingold-Prelog priority rules | https://en.wikipedia.org/wiki/Cahn%E2%80%93Ingold%E2%80%93Prelog_priority_rules
sims:
  - molecules | Molecules in 3D
---

## Same atoms, different molecules

Ethanol and dimethyl ether are both C₂H₆O. One is the alcohol in drinks, a liquid that boils at 78 °C; the other is a gas used as an aerosol propellant, boiling at −24 °C. The difference is only in how the same nine atoms are joined. Your left and right hands are made of the same parts joined the same way, yet a left glove won't fit a right hand; some molecules come in left- and right-handed forms too, and the body treats them differently (one form of a drug can be the medicine, the other inactive).

Organic chemistry is mostly about this: the arrangement of atoms, and how electrons are pushed around by that arrangement. This lesson gives you the four tools every reaction question needs: names, isomers, electronic effects and reactive intermediates. The reactions themselves are in [organic reactions](/lessons/organic-reactions).

Carbon forms so many compounds because it makes four strong bonds, bonds strongly to itself (**catenation**), and forms stable multiple bonds. Its hybridisation sets the shape: sp³ tetrahedral (alkanes), sp² trigonal planar (alkenes, carbonyls, benzene), sp linear (alkynes, nitriles). See [chemical bonding](/lessons/chemical-bonding) for why.

## IUPAC nomenclature

A systematic name has a **parent chain** (or ring), **substituents** as prefixes, and the **principal functional group** as a suffix, with numbers (locants) saying where each sits.

**The rules, in order:**

1. Find the principal functional group (highest in the priority table below). It becomes the suffix.
2. Choose the longest carbon chain that contains it (and as many multiple bonds as possible).
3. Number the chain to give the principal group the lowest locant; then multiple bonds; then all substituents together (**lowest set of locants**: compare term by term at the first difference).
4. Name substituents in alphabetical order (ignoring di-, tri-, but not iso-), each with its locant.
5. If there is still a tie, the substituent that comes first alphabetically gets the lower number. Between a double and a triple bond in a tie, the double bond gets the lower number.

**Priority of functional groups** (highest first, as in NCERT):

| Group | Suffix | Prefix |
|---|---|---|
| carboxylic acid –COOH | -oic acid | carboxy |
| sulphonic acid –SO₃H | -sulphonic acid | sulpho |
| ester –COOR | alkyl -oate | alkoxycarbonyl |
| acid chloride –COCl | -oyl chloride | chlorocarbonyl |
| amide –CONH₂ | -amide | carbamoyl |
| nitrile –CN | -nitrile | cyano |
| aldehyde –CHO | -al | formyl, or oxo |
| ketone >C=O | -one | oxo |
| alcohol –OH | -ol | hydroxy |
| amine –NH₂ | -amine | amino |

Halogens (–X), nitro (–NO₂) and alkoxy (–OR) are always prefixes.

### Example 1: four names

1. CH₃–CH(CH₃)–CH₂–CH(OH)–CH₃. The –OH is principal; the chain is five carbons; numbering from the right gives –OH position 2 (from the left it would be 4). **4-methylpentan-2-ol.**
2. CH₂=CH–CH₂–COOH. The acid carbon is C1, so the double bond is at C3. **But-3-enoic acid.**
3. CH₃–CO–CH₂–CH₂–COOH. The acid outranks the ketone, which becomes the prefix "oxo". **4-oxopentanoic acid.**
4. CH₂=CH–C≡CH. Numbered either way the multiple bonds sit at 1 and 3: a tie, so the double bond gets 1. **But-1-en-3-yne.**

And one tie-break by alphabet: CH₃–CHCl–CH(CH₃)–CH₃ gives locants {2, 3} either way; chloro comes before methyl, so **2-chloro-3-methylbutane**.

**Degree of unsaturation** (rings plus π bonds) from a formula $\text{C}_c\text{H}_h\text{N}_n\text{X}_x$:

$$\text{DU} = c - \frac{h}{2} - \frac{x}{2} + \frac{n}{2} + 1.$$

Benzene, C₆H₆: $6 - 3 + 1 = 4$ (one ring and three π bonds). Oxygen and sulphur don't change it.

## Structural isomerism

```figure The family tree of isomerism. Structural isomers differ in which atoms are joined to which; stereoisomers have the same connections arranged differently in space. Geometrical isomers are a kind of diastereomer.
<svg viewBox="0 0 560 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Tree of isomerism: isomers divide into structural isomers (chain, position, functional group, metamerism, tautomerism) and stereoisomers; stereoisomers divide into geometrical (cis-trans or E-Z) and optical isomers, which include enantiomers and diastereomers">
<rect width="560" height="300" fill="#f7f8fe"/>
<g font-family="sans-serif">
<rect x="210" y="14" width="140" height="32" rx="8" fill="#fff" stroke="#1b2160" stroke-width="2"/>
<text x="280" y="35" font-size="13" text-anchor="middle" fill="#1b2160" font-weight="bold">Isomers</text>
<rect x="40" y="79" width="200" height="32" rx="8" fill="#fff" stroke="#2a3bd1" stroke-width="2"/>
<text x="140" y="100" font-size="13" text-anchor="middle" fill="#1b2160" font-weight="bold">Structural (constitutional)</text>
<rect x="320" y="79" width="200" height="32" rx="8" fill="#fff" stroke="#e8553a" stroke-width="2"/>
<text x="420" y="100" font-size="13" text-anchor="middle" fill="#1b2160" font-weight="bold">Stereoisomers</text>
<path d="M280,46 C280,62.5 140,62.5 140,79" fill="none" stroke="#1b2160" stroke-width="1.8"/>
<path d="M280,46 C280,62.5 420,62.5 420,79" fill="none" stroke="#1b2160" stroke-width="1.8"/>
<line x1="40" y1="150" x2="52" y2="150" stroke="#2a3bd1" stroke-width="1.5"/>
<text x="56" y="155" font-size="13" text-anchor="start" fill="#2a3bd1" font-weight="bold">chain:</text>
<text x="106" y="155" font-size="13" text-anchor="start" fill="#1b2160">butane / isobutane</text>
<line x1="40" y1="178" x2="52" y2="178" stroke="#2a3bd1" stroke-width="1.5"/>
<text x="56" y="183" font-size="13" text-anchor="start" fill="#2a3bd1" font-weight="bold">position:</text>
<text x="128.8" y="183" font-size="13" text-anchor="start" fill="#1b2160">propan-1-ol / -2-ol</text>
<line x1="40" y1="206" x2="52" y2="206" stroke="#2a3bd1" stroke-width="1.5"/>
<text x="56" y="211" font-size="13" text-anchor="start" fill="#2a3bd1" font-weight="bold">functional:</text>
<text x="144" y="211" font-size="13" text-anchor="start" fill="#1b2160">C₂H₅OH / CH₃OCH₃</text>
<line x1="40" y1="234" x2="52" y2="234" stroke="#2a3bd1" stroke-width="1.5"/>
<text x="56" y="239" font-size="13" text-anchor="start" fill="#2a3bd1" font-weight="bold">metamerism:</text>
<text x="144" y="239" font-size="13" text-anchor="start" fill="#1b2160">C₂H₅OC₂H₅ / CH₃OC₃H₇</text>
<line x1="40" y1="111" x2="40" y2="262" stroke="#2a3bd1" stroke-width="1.5"/>
<line x1="40" y1="262" x2="52" y2="262" stroke="#2a3bd1" stroke-width="1.5"/>
<text x="56" y="267" font-size="13" text-anchor="start" fill="#2a3bd1" font-weight="bold">tautomerism:</text>
<text x="151.6" y="267" font-size="13" text-anchor="start" fill="#1b2160">keto / enol</text>
<rect x="275" y="138" width="140" height="44" rx="8" fill="#fff" stroke="#e8553a" stroke-width="2"/>
<text x="345" y="158" font-size="13" text-anchor="middle" fill="#1b2160" font-weight="bold">Geometrical</text>
<text x="345" y="175" font-size="13" text-anchor="middle" fill="#64748b">cis/trans, E/Z</text>
<rect x="435" y="138" width="120" height="44" rx="8" fill="#fff" stroke="#e8553a" stroke-width="2"/>
<text x="495" y="158" font-size="13" text-anchor="middle" fill="#1b2160" font-weight="bold">Optical</text>
<text x="495" y="175" font-size="13" text-anchor="middle" fill="#64748b">chiral centres</text>
<path d="M420,111 C420,124.5 345,124.5 345,138" fill="none" stroke="#e8553a" stroke-width="1.8"/>
<path d="M420,111 C420,124.5 495,124.5 495,138" fill="none" stroke="#e8553a" stroke-width="1.8"/>
<rect x="445" y="218" width="110" height="44" rx="8" fill="#fff" stroke="#7c3aed" stroke-width="2"/>
<text x="500" y="238" font-size="13" text-anchor="middle" fill="#1b2160" font-weight="bold">Enantiomers</text>
<text x="500" y="255" font-size="13" text-anchor="middle" fill="#64748b">mirror images</text>
<rect x="320" y="218" width="0" height="0" rx="0" fill="none" stroke="none" stroke-width="0"/>
<rect x="323" y="218" width="124" height="44" rx="8" fill="#fff" stroke="#7c3aed" stroke-width="2"/>
<text x="385" y="238" font-size="13" text-anchor="middle" fill="#1b2160" font-weight="bold">Diastereomers</text>
<text x="385" y="255" font-size="13" text-anchor="middle" fill="#64748b">not mirror images</text>
<path d="M495,182 C495,200.0 500,200.0 500,218" fill="none" stroke="#7c3aed" stroke-width="1.8"/>
<path d="M495,182 C495,200.0 385,200.0 385,218" fill="none" stroke="#7c3aed" stroke-width="1.8"/>
<line x1="345" y1="182" x2="370" y2="218" stroke="#7c3aed" stroke-width="1.2" stroke-dasharray="4 3"/>
<text x="280" y="288" font-size="13" text-anchor="middle" fill="#64748b">geometrical isomers are diastereomers too (dashed link)</text>
</g></svg>
```

- **Chain**: different carbon skeletons. C₅H₁₂ has three: pentane, 2-methylbutane, 2,2-dimethylpropane. C₆H₁₄ has five.
- **Position**: same skeleton, functional group moved. Propan-1-ol and propan-2-ol.
- **Functional group**: different groups. Ethanol and methoxymethane; propanal and propanone; alcohols and ethers in general.
- **Metamerism**: different alkyl groups on either side of a polyvalent group, like diethyl ether and methyl propyl ether.
- **Tautomerism**: isomers that interconvert by moving a hydrogen and a double bond, usually the keto and enol forms: CH₃–CO–CH₃ ⇌ CH₂=C(OH)–CH₃. It needs an α-hydrogen. For simple ketones the keto form dominates; in 1,3-diketones like acetylacetone the enol is stabilised by conjugation and an intramolecular hydrogen bond and makes up most of the mixture.

### Example 2: counting

How many structural isomers does C₄H₁₀O have?

1. Alcohols: butan-1-ol, butan-2-ol, 2-methylpropan-1-ol, 2-methylpropan-2-ol: 4.
2. Ethers: methoxypropane, 2-methoxypropane, ethoxyethane: 3.
3. **Total 7.**

## Stereoisomerism

### Geometrical (cis-trans, E/Z) isomerism

Rotation about a C=C double bond would break the π bond, so groups on the two ends are locked. If *each* doubly bonded carbon has two different groups, two isomers exist. In but-2-ene, the methyl groups are on the same side (*cis*) or opposite sides (*trans*). Cis isomers are usually more polar (higher boiling point); trans isomers pack better (higher melting point). Rings give cis-trans isomers too.

When the groups are all different, use **E/Z**: rank the two groups on each carbon by the CIP rules below. Higher-priority groups on the same side is **Z** (*zusammen*, together); opposite sides is **E** (*entgegen*). E/Z and cis/trans don't always match.

### Optical isomerism

A molecule that is not superimposable on its mirror image is **chiral**. The commonest cause is a carbon with four different groups, a **stereocentre** (chiral carbon). The two mirror-image forms are **enantiomers**: identical in boiling point, solubility and every reaction with non-chiral reagents, but they rotate plane-polarised light by equal amounts in opposite directions (+, dextrorotatory; −, laevorotatory). A 50:50 mixture, a **racemic** mixture, shows no rotation.

**R/S naming (CIP rules).**

1. Rank the four groups on the stereocentre by atomic number of the atom directly attached: higher number, higher priority. (I > Br > Cl > S > F > O > N > C > H.)
2. If tied, move outward and compare the sets of atoms at the next position, at the first point of difference.
3. Double and triple bonds count as duplicated or triplicated atoms: –CHO counts as C with (O, O, H).
4. Point the lowest-priority group (often H) away from you. If 1 → 2 → 3 runs clockwise, the centre is **R**; anticlockwise, **S**.

In a **Fischer projection**, horizontal bonds come towards you and vertical bonds go away. If the lowest-priority group is on a vertical bond, read the direction directly; if it is on a horizontal bond, read it and then **reverse** the answer.

### Example 3: lactic acid

Draw lactic acid, CH₃–CH(OH)–COOH, as a Fischer projection with COOH at the top, CH₃ at the bottom, OH on the right and H on the left. Is it R or S?

1. Priorities: OH (O) = 1; COOH (C with O, O, O) = 2; CH₃ (C with H, H, H) = 3; H = 4.
2. Going 1 (right) → 2 (top) → 3 (bottom) runs anticlockwise.
3. H is on a horizontal bond, so reverse: **R**. (This is D-lactic acid; the D/L label and the R/S label are different systems that happen to agree here.)

**More than one stereocentre.** A molecule with $n$ stereocentres has at most $2^n$ stereoisomers. Stereoisomers that are not mirror images are **diastereomers**, and they *do* differ in physical properties. If the molecule has an internal mirror plane, one form is **meso**: it has stereocentres but is achiral and optically inactive. Tartaric acid, HOOC–CH(OH)–CH(OH)–COOH, has two stereocentres but only **3** stereoisomers: (R,R), (S,S) and meso.

## Electronic effects

Almost every comparison question (which acid is stronger, which carbocation is more stable, where a reagent attacks) comes down to how a group pushes or pulls electrons.

**Inductive effect (I).** A permanent pull along σ bonds by an electronegative atom, fading fast with distance (almost gone after three bonds).

- −I (electron-withdrawing): –NO₂ > –CN > –COOH > –F > –Cl > –Br > –I > –OH > –OCH₃ > –C₆H₅.
- +I (electron-donating): alkyl groups, (CH₃)₃C– > (CH₃)₂CH– > CH₃CH₂– > CH₃–.

**Resonance (mesomeric) effect (R or M).** Delocalisation of π electrons or lone pairs through a conjugated system. It acts over long distances through conjugation and usually outweighs the inductive effect.

- +R: groups with a lone pair next to the π system, which they donate: –OH, –OR, –NH₂, –NHR, –NHCOR, halogens.
- −R: groups with a π bond to an electronegative atom, which pull electrons out: –NO₂, –CN, –CHO, –COR, –COOH.

Resonance structures differ only in the positions of electrons, never of atoms. The real molecule is lower in energy than any single structure; more (and more equivalent) significant structures mean more stabilisation.

**Hyperconjugation.** σ electrons of a C–H bond on the carbon *next to* a carbocation, radical or double bond spread into the empty or π orbital beside them ("no-bond resonance"). The more such α-hydrogens, the greater the stabilisation. It explains why more substituted alkenes are more stable (heat of hydrogenation of trans-but-2-ene is less than that of but-1-ene) and why tertiary carbocations are more stable than primary ones.

**Electromeric effect (E).** A temporary, complete shift of a π pair to one atom, only when an attacking reagent demands it; it disappears when the reagent is removed.

### Acidity: the test of electronic effects

An acid is stronger when its conjugate base is more stable. So anything that spreads or withdraws the negative charge of the anion strengthens the acid.

```figure pKa values (lower means stronger). Each chlorine on acetic acid pulls electron density from the carboxylate by its −I effect and lowers the pKa. Phenol is a much stronger acid than ethanol because the phenoxide's charge spreads round the ring, and a para-nitro group spreads it further.
<svg viewBox="0 0 560 330" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="pKa values of common acids, lower is stronger: trichloroacetic 0.65, dichloroacetic 1.29, chloroacetic 2.86, formic 3.75, benzoic 4.20, acetic 4.76, p-nitrophenol 7.15, phenol 10.0, ethanol 15.9">
<rect width="560" height="330" fill="#f7f8fe"/>
<g font-family="sans-serif">
<line x1="150" y1="30" x2="150" y2="290" stroke="#e1e5f5" stroke-width="1"/>
<text x="150" y="306" font-size="13" text-anchor="middle" fill="#1b2160">0</text>
<line x1="237.1" y1="30" x2="237.1" y2="290" stroke="#e1e5f5" stroke-width="1"/>
<text x="237.1" y="306" font-size="13" text-anchor="middle" fill="#1b2160">4</text>
<line x1="324.1" y1="30" x2="324.1" y2="290" stroke="#e1e5f5" stroke-width="1"/>
<text x="324.1" y="306" font-size="13" text-anchor="middle" fill="#1b2160">8</text>
<line x1="411.2" y1="30" x2="411.2" y2="290" stroke="#e1e5f5" stroke-width="1"/>
<text x="411.2" y="306" font-size="13" text-anchor="middle" fill="#1b2160">12</text>
<line x1="498.2" y1="30" x2="498.2" y2="290" stroke="#e1e5f5" stroke-width="1"/>
<text x="498.2" y="306" font-size="13" text-anchor="middle" fill="#1b2160">16</text>
<rect x="150" y="40" width="14.1" height="18" rx="0" fill="#e8553a" stroke="none" stroke-width="0"/>
<text x="142" y="54" font-size="13" text-anchor="end" fill="#1b2160">CCl₃COOH</text>
<text x="170.1" y="54" font-size="13" text-anchor="start" fill="#e8553a">0.65</text>
<rect x="150" y="68" width="28.1" height="18" rx="0" fill="#e8553a" stroke="none" stroke-width="0"/>
<text x="142" y="82" font-size="13" text-anchor="end" fill="#1b2160">CHCl₂COOH</text>
<text x="184.1" y="82" font-size="13" text-anchor="start" fill="#e8553a">1.29</text>
<rect x="150" y="96" width="62.2" height="18" rx="0" fill="#e8553a" stroke="none" stroke-width="0"/>
<text x="142" y="110" font-size="13" text-anchor="end" fill="#1b2160">ClCH₂COOH</text>
<text x="218.2" y="110" font-size="13" text-anchor="start" fill="#e8553a">2.86</text>
<rect x="150" y="124" width="81.6" height="18" rx="0" fill="#2a3bd1" stroke="none" stroke-width="0"/>
<text x="142" y="138" font-size="13" text-anchor="end" fill="#1b2160">HCOOH</text>
<text x="237.6" y="138" font-size="13" text-anchor="start" fill="#2a3bd1">3.75</text>
<rect x="150" y="152" width="91.4" height="18" rx="0" fill="#2a3bd1" stroke="none" stroke-width="0"/>
<text x="142" y="166" font-size="13" text-anchor="end" fill="#1b2160">C₆H₅COOH</text>
<text x="247.4" y="166" font-size="13" text-anchor="start" fill="#2a3bd1">4.2</text>
<rect x="150" y="180" width="103.6" height="18" rx="0" fill="#2a3bd1" stroke="none" stroke-width="0"/>
<text x="142" y="194" font-size="13" text-anchor="end" fill="#1b2160">CH₃COOH</text>
<text x="259.6" y="194" font-size="13" text-anchor="start" fill="#2a3bd1">4.76</text>
<rect x="150" y="208" width="155.6" height="18" rx="0" fill="#15803d" stroke="none" stroke-width="0"/>
<text x="142" y="222" font-size="13" text-anchor="end" fill="#1b2160">p-nitrophenol</text>
<text x="311.6" y="222" font-size="13" text-anchor="start" fill="#15803d">7.15</text>
<rect x="150" y="236" width="217.6" height="18" rx="0" fill="#15803d" stroke="none" stroke-width="0"/>
<text x="142" y="250" font-size="13" text-anchor="end" fill="#1b2160">phenol</text>
<text x="373.6" y="250" font-size="13" text-anchor="start" fill="#15803d">10</text>
<rect x="150" y="264" width="346.1" height="18" rx="0" fill="#64748b" stroke="none" stroke-width="0"/>
<text x="142" y="278" font-size="13" text-anchor="end" fill="#1b2160">ethanol</text>
<text x="502.1" y="278" font-size="13" text-anchor="start" fill="#64748b">15.9</text>
<line x1="150" y1="30" x2="150" y2="290" stroke="#1b2160" stroke-width="1.5"/>
<text x="520" y="322" font-size="13" text-anchor="end" fill="#1b2160" font-style="italic">pKa  (smaller = stronger acid)</text>
<text x="400" y="95" font-size="13" text-anchor="start" fill="#e8553a">−I effect of Cl adds up</text>
<text x="400" y="222" font-size="13" text-anchor="start" fill="#15803d">resonance</text>
<text x="400" y="239" font-size="13" text-anchor="start" fill="#15803d">stabilises phenoxide</text>
</g></svg>
```

### Example 4: ranking acids

Arrange in decreasing acid strength: phenol, p-nitrophenol, p-methylphenol (p-cresol), ethanol.

1. Ethanol: ethoxide's charge sits on one oxygen, and the ethyl group's +I effect makes it worse. Weakest.
2. Phenol: the charge is delocalised into the ring (resonance).
3. p-Nitrophenol: the –NO₂ group at the para position takes the charge onto its own oxygens (−R), extra stabilisation.
4. p-Cresol: the methyl group's +I and hyperconjugation push electrons in, destabilising the phenoxide slightly.
5. **p-nitrophenol > phenol > p-cresol > ethanol.**

The same logic gives: FCH₂COOH > ClCH₂COOH > BrCH₂COOH (electronegativity), and CH₃CH₂CHClCOOH (Cl at C2) > CH₃CHClCH₂COOH (Cl at C3), because the inductive effect fades with distance. Formic acid (pKa 3.75) is stronger than acetic acid (4.76) because the methyl group's +I effect destabilises acetate.

**Basicity** is the mirror image: a base is stronger when its lone pair is more available. Alkylamines are stronger bases than ammonia (+I of alkyl groups), but aniline is far weaker (pKb about 9.4 against 4.75 for ammonia), because its lone pair is delocalised into the ring. In water the order for ethylamines is (C₂H₅)₂NH > (C₂H₅)₃N > C₂H₅NH₂ > NH₃, not simply "more alkyl groups, more basic": solvation of the protonated amine and crowding round the nitrogen also matter.

## Bond breaking and reactive intermediates

A covalent bond can break in two ways:

- **Homolytic** cleavage: each atom keeps one electron, giving **free radicals**. Favoured by light, heat or peroxides, and by non-polar bonds.
- **Heterolytic** cleavage: one atom keeps both electrons, giving ions. A carbon left with a positive charge is a **carbocation**; with a negative charge, a **carbanion**.

Reagents are classified by what they seek. **Nucleophiles** ("nucleus-loving") are electron-rich and attack electron-poor carbon: OH⁻, CN⁻, RO⁻, H₂O, NH₃, R–NH₂. **Electrophiles** are electron-poor: H⁺, NO₂⁺, carbocations, BF₃, AlCl₃, the carbon of a carbonyl group.

```figure Carbocation stability. Each alkyl group adds three hyperconjugating C–H bonds (and a +I push), so 3° > 2° > 1° > methyl. Allyl and benzyl cations are stabilised by resonance instead.
<svg viewBox="0 0 560 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Carbocation stability ladder: methyl is least stable, then primary, secondary and tertiary, which have 3, 6 and 9 hyperconjugating C-H bonds next to the positive carbon; allyl and benzyl cations are stabilised by resonance instead">
<defs><marker id="are8553a" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#e8553a"/></marker></defs>
<rect width="560" height="260" fill="#f7f8fe"/>
<g font-family="sans-serif">
<rect x="70" y="202" width="240" height="36" rx="6" fill="#fff" stroke="#64748b" stroke-width="2"/>
<text x="85" y="225" font-size="14" text-anchor="start" fill="#64748b" font-weight="bold">CH₃⁺</text>
<text x="300" y="225" font-size="13" text-anchor="end" fill="#1b2160">methyl</text>
<text x="322" y="225" font-size="13" text-anchor="start" fill="#64748b">0 α-H</text>
<rect x="70" y="150" width="240" height="36" rx="6" fill="#fff" stroke="#2a3bd1" stroke-width="2"/>
<text x="85" y="173" font-size="14" text-anchor="start" fill="#2a3bd1" font-weight="bold">CH₃CH₂⁺</text>
<text x="300" y="173" font-size="13" text-anchor="end" fill="#1b2160">primary (1°)</text>
<text x="322" y="173" font-size="13" text-anchor="start" fill="#2a3bd1">3 α-H</text>
<rect x="70" y="98" width="240" height="36" rx="6" fill="#fff" stroke="#2a3bd1" stroke-width="2"/>
<text x="85" y="121" font-size="14" text-anchor="start" fill="#2a3bd1" font-weight="bold">(CH₃)₂CH⁺</text>
<text x="300" y="121" font-size="13" text-anchor="end" fill="#1b2160">secondary (2°)</text>
<text x="322" y="121" font-size="13" text-anchor="start" fill="#2a3bd1">6 α-H</text>
<rect x="70" y="46" width="240" height="36" rx="6" fill="#fff" stroke="#7c3aed" stroke-width="2"/>
<text x="85" y="69" font-size="14" text-anchor="start" fill="#7c3aed" font-weight="bold">(CH₃)₃C⁺</text>
<text x="300" y="69" font-size="13" text-anchor="end" fill="#1b2160">tertiary (3°)</text>
<text x="322" y="69" font-size="13" text-anchor="start" fill="#7c3aed">9 α-H</text>
<line x1="40" y1="238" x2="40" y2="50" stroke="#e8553a" stroke-width="2.5" marker-end="url(#are8553a)"/>
<text x="30" y="145" font-size="13" text-anchor="middle" fill="#e8553a" transform="rotate(-90 30 145)">more stable</text>
<rect x="385" y="40" width="165" height="130" rx="6" fill="#eefaf1" stroke="#15803d" stroke-width="1.5"/>
<text x="395" y="62" font-size="13" text-anchor="start" fill="#15803d" font-weight="bold">Resonance:</text>
<text x="395" y="81" font-size="13" text-anchor="start" fill="#15803d">CH₂=CH–CH₂⁺ (allyl)</text>
<text x="395" y="100" font-size="13" text-anchor="start" fill="#15803d">C₆H₅CH₂⁺ (benzyl)</text>
<text x="395" y="119" font-size="13" text-anchor="start" fill="#1b2160">spread the + charge;</text>
<text x="395" y="138" font-size="13" text-anchor="start" fill="#1b2160">both beat 1° and 2°,</text>
<text x="395" y="157" font-size="13" text-anchor="start" fill="#1b2160">roughly like 3°</text>
<text x="180" y="252" font-size="13" text-anchor="middle" fill="#64748b">α-H: C–H bonds on carbons next to C⁺ (hyperconjugation)</text>
</g></svg>
```

| Intermediate | Carbon | Shape | Stability order |
|---|---|---|---|
| Carbocation R₃C⁺ | sp², 6 electrons | planar | 3° > 2° > 1° > CH₃⁺; allyl and benzyl strongly stabilised |
| Free radical R₃C• | roughly sp², 7 electrons | nearly planar | 3° > 2° > 1° > CH₃• (same reasons, weaker effect) |
| Carbanion R₃C⁻ | sp³, 8 electrons | pyramidal | CH₃⁻ > 1° > 2° > 3° (alkyl groups push electrons *in*, destabilising); stabilised by −I and −R groups |
| Carbene R₂C: | 6 electrons, neutral | bent | very reactive; singlet and triplet forms |

**Carbocations rearrange.** A carbocation will shift a hydride (H⁻) or an alkyl group from a neighbouring carbon if that makes it more stable: a 2° cation next to a carbon carrying a methyl group can become 3°. This is why reactions through carbocations (S$_\text{N}$1, E1, acid-catalysed additions) often give "unexpected" skeletons.

**Detecting and estimating elements** (NCERT): nitrogen, sulphur and halogens are detected by Lassaigne's test (fusing with sodium). Nitrogen is estimated by Dumas' method or Kjeldahl's method. In Kjeldahl's, the nitrogen is converted to ammonia, which is absorbed in a known amount of acid. For example, if the ammonia from 0.5 g of a compound neutralises 10 mL of 1 M H₂SO₄, that is $2 \times 10 = 20$ mmol of NH₃, or $0.020 \times 14 = 0.28$ g of N: **56% nitrogen**.

## Shortcuts and traps

- **Lowest locants go to the principal group first**, then multiple bonds, then the whole set of substituents. Alphabetical order decides only a complete tie.
- **"Oxo" vs "-one"**: when a higher group is present, a ketone becomes the prefix oxo and an alcohol becomes hydroxy.
- **Geometrical isomerism needs two different groups on *each* end** of the double bond. Propene and 2-methylpropene have none.
- **Chiral carbon test**: four *different* groups. Two identical chains (like two ethyls) don't count.
- **Meso compounds** have stereocentres and a mirror plane, so they are optically inactive. Subtract them from $2^n$.
- **Fischer projection**: lowest priority on a horizontal bond means reverse your answer. Swapping any two groups inverts R/S; swapping twice restores it.
- **Resonance beats induction** when both act (so –OH and –OCH₃ are activating on benzene despite being −I), except for halogens, where −I wins in reactivity but +R still directs ortho and para.
- **Carbanion stability is the reverse** of carbocation stability for alkyl substitution.
- **Acidity order** depends on the stability of the conjugate base, not of the acid.
- **Hyperconjugation counts α-hydrogens**: (CH₃)₃C⁺ has 9, (CH₃)₂CH⁺ 6, CH₃CH₂⁺ 3. For alkene stability, count H atoms on carbons attached to the double bond.

## Test yourself

<details><summary>1. Give the IUPAC name of CH3–CH(C2H5)–CH2–CH(CH3)–CH3.</summary>

The longest chain runs through the ethyl group: six carbons. Numbering gives methyls at 2 and 4: **2,4-dimethylhexane**.
</details>

<details><summary>2. How many stereoisomers does 2,3-dibromobutane have?</summary>

Two stereocentres give at most 4, but (2R,3S) is meso (it has a mirror plane). **3 stereoisomers**: (R,R), (S,S) and meso.
</details>

<details><summary>3. Which is more stable, and why: the tert-butyl cation or the isopropyl cation?</summary>

**tert-Butyl**: 9 α-hydrogens for hyperconjugation (and three alkyl groups' +I) against 6 for isopropyl.
</details>

<details><summary>4. Arrange CH3COOH, ClCH2COOH, FCH2COOH and HCOOH by acid strength.</summary>

**FCH₂COOH > ClCH₂COOH > HCOOH > CH₃COOH.** The halogen's −I effect stabilises the carboxylate (F more than Cl); methyl's +I destabilises acetate relative to formate.
</details>

<details><summary>5. Does pent-2-ene show geometrical isomerism? Does 2-methylbut-2-ene?</summary>

Pent-2-ene (CH₃CH=CHCH₂CH₃): each alkene carbon has H and an alkyl group, so **yes** (cis and trans). 2-Methylbut-2-ene ((CH₃)₂C=CHCH₃): one carbon has two methyls, so **no**.
</details>

<details><summary>6. What is the degree of unsaturation of C7H7NO2, and what could it be?</summary>

$7 - 3.5 + 0.5 + 1 = 5$. Four for a benzene ring and one more for a C=O or N=O, for example nitrotoluene or aminobenzoic acid.
</details>

<details><summary>7. Explain why aniline is a weaker base than cyclohexylamine.</summary>

In aniline the nitrogen lone pair is delocalised into the benzene ring by resonance, so it is less available to accept a proton. Cyclohexylamine's lone pair is localised, and the alkyl group's +I effect makes it more available.
</details>
