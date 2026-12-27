---
slug: periodic-table-and-coordination-compounds
title: Periodic trends, the d-block and coordination compounds
subject: Chemistry
unit: Inorganic chemistry
exams: iit-jee, neet
level: NCERT to JEE Advanced
summary: How atomic size, ionisation enthalpy, electron gain enthalpy and electronegativity change across the periodic table and why the exceptions happen, what makes transition metals coloured and magnetic, and how to name coordination compounds, count their isomers and explain their colour and magnetism with crystal field theory.
refs:
  - NCERT Chemistry Class 11, Chapter 3: Classification of Elements and Periodicity in Properties | https://ncert.nic.in/textbook.php
  - NCERT Chemistry Class 12, Chapters 4 and 5: The d- and f-Block Elements, Coordination Compounds | https://ncert.nic.in/textbook.php
  - OpenStax Chemistry 2e, Chapter 19: Transition Metals and Coordination Chemistry | https://openstax.org/books/chemistry-2e/pages/19-introduction
  - Wikipedia: Crystal field theory | https://en.wikipedia.org/wiki/Crystal_field_theory
sims:
  - orbitals | Atomic orbitals in 3D
  - molecules | Molecules and their shapes in 3D
  - crystals | Crystal lattices in 3D
---

## A puzzle in a graph

Here is the energy needed to pull the outermost electron off each of the first twenty atoms. If you only knew that electrons are held more tightly as nuclear charge grows, you would expect a steady climb across each row. Instead there are sharp cliffs and two small dips per row.

```figure First ionisation enthalpies of elements 1 to 20. Noble gases sit at the peaks and alkali metals at the bottoms. The small dips at boron and aluminium, and at oxygen and sulphur, are the exceptions exams ask about.
<svg viewBox="0 0 560 320" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="First ionisation enthalpy of elements 1 to 20 in kilojoules per mole: peaks at the noble gases helium, neon and argon, sudden drops at the alkali metals lithium, sodium and potassium, and small dips at boron and aluminium and at oxygen and sulphur">
<defs><marker id="ar1b2160" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#1b2160"/></marker></defs>
<rect width="560" height="320" fill="#f7f8fe"/>
<g font-family="sans-serif">
<line x1="60" y1="222.9" x2="535" y2="222.9" stroke="#e1e5f5" stroke-width="1"/>
<line x1="60" y1="175.8" x2="535" y2="175.8" stroke="#e1e5f5" stroke-width="1"/>
<line x1="60" y1="128.7" x2="535" y2="128.7" stroke="#e1e5f5" stroke-width="1"/>
<line x1="60" y1="81.5" x2="535" y2="81.5" stroke="#e1e5f5" stroke-width="1"/>
<line x1="60" y1="34.4" x2="535" y2="34.4" stroke="#e1e5f5" stroke-width="1"/>
<polyline points="71.9,146.4 95.6,46.5 119.4,221 143.1,185.3 166.9,194.5 190.6,167.7 214.4,137.9 238.1,146.2 261.9,111.6 285.6,73.9 309.4,223.3 333.1,200.5 356.9,215.5 380.6,195.8 404.4,174.6 428.1,175.8 451.9,152.1 475.6,126.7 499.4,230.5 523.1,214.4" fill="none" stroke="#2a3bd1" stroke-width="2.2" stroke-linejoin="round"/>
<circle cx="71.9" cy="146.4" r="4.5" fill="#2a3bd1" stroke="#2a3bd1" stroke-width="1"/>
<text x="59.9" y="136.4" font-size="13" text-anchor="middle" fill="#2a3bd1">H</text>
<circle cx="95.6" cy="46.5" r="4.5" fill="#15803d" stroke="#15803d" stroke-width="1"/>
<text x="95.6" y="36.5" font-size="13" text-anchor="middle" fill="#15803d">He</text>
<circle cx="119.4" cy="221" r="4.5" fill="#2a3bd1" stroke="#2a3bd1" stroke-width="1"/>
<text x="119.4" y="241" font-size="13" text-anchor="middle" fill="#2a3bd1">Li</text>
<circle cx="143.1" cy="185.3" r="4.5" fill="#2a3bd1" stroke="#2a3bd1" stroke-width="1"/>
<text x="143.1" y="175.3" font-size="13" text-anchor="middle" fill="#2a3bd1">Be</text>
<circle cx="166.9" cy="194.5" r="4.5" fill="#e8553a" stroke="#e8553a" stroke-width="1"/>
<text x="166.9" y="214.5" font-size="13" text-anchor="middle" fill="#e8553a">B</text>
<circle cx="190.6" cy="167.7" r="4.5" fill="#2a3bd1" stroke="#2a3bd1" stroke-width="1"/>
<text x="190.6" y="157.7" font-size="13" text-anchor="middle" fill="#2a3bd1">C</text>
<circle cx="214.4" cy="137.9" r="4.5" fill="#2a3bd1" stroke="#2a3bd1" stroke-width="1"/>
<text x="214.4" y="127.9" font-size="13" text-anchor="middle" fill="#2a3bd1">N</text>
<circle cx="238.1" cy="146.2" r="4.5" fill="#e8553a" stroke="#e8553a" stroke-width="1"/>
<text x="238.1" y="166.2" font-size="13" text-anchor="middle" fill="#e8553a">O</text>
<circle cx="261.9" cy="111.6" r="4.5" fill="#2a3bd1" stroke="#2a3bd1" stroke-width="1"/>
<text x="261.9" y="101.6" font-size="13" text-anchor="middle" fill="#2a3bd1">F</text>
<circle cx="285.6" cy="73.9" r="4.5" fill="#15803d" stroke="#15803d" stroke-width="1"/>
<text x="285.6" y="63.9" font-size="13" text-anchor="middle" fill="#15803d">Ne</text>
<circle cx="309.4" cy="223.3" r="4.5" fill="#2a3bd1" stroke="#2a3bd1" stroke-width="1"/>
<text x="309.4" y="243.3" font-size="13" text-anchor="middle" fill="#2a3bd1">Na</text>
<circle cx="333.1" cy="200.5" r="4.5" fill="#2a3bd1" stroke="#2a3bd1" stroke-width="1"/>
<text x="333.1" y="190.5" font-size="13" text-anchor="middle" fill="#2a3bd1">Mg</text>
<circle cx="356.9" cy="215.5" r="4.5" fill="#e8553a" stroke="#e8553a" stroke-width="1"/>
<text x="356.9" y="235.5" font-size="13" text-anchor="middle" fill="#e8553a">Al</text>
<circle cx="380.6" cy="195.8" r="4.5" fill="#2a3bd1" stroke="#2a3bd1" stroke-width="1"/>
<text x="380.6" y="185.8" font-size="13" text-anchor="middle" fill="#2a3bd1">Si</text>
<circle cx="404.4" cy="174.6" r="4.5" fill="#2a3bd1" stroke="#2a3bd1" stroke-width="1"/>
<text x="404.4" y="164.6" font-size="13" text-anchor="middle" fill="#2a3bd1">P</text>
<circle cx="428.1" cy="175.8" r="4.5" fill="#e8553a" stroke="#e8553a" stroke-width="1"/>
<text x="428.1" y="195.8" font-size="13" text-anchor="middle" fill="#e8553a">S</text>
<circle cx="451.9" cy="152.1" r="4.5" fill="#2a3bd1" stroke="#2a3bd1" stroke-width="1"/>
<text x="451.9" y="142.1" font-size="13" text-anchor="middle" fill="#2a3bd1">Cl</text>
<circle cx="475.6" cy="126.7" r="4.5" fill="#15803d" stroke="#15803d" stroke-width="1"/>
<text x="475.6" y="116.7" font-size="13" text-anchor="middle" fill="#15803d">Ar</text>
<circle cx="499.4" cy="230.5" r="4.5" fill="#2a3bd1" stroke="#2a3bd1" stroke-width="1"/>
<text x="499.4" y="250.5" font-size="13" text-anchor="middle" fill="#2a3bd1">K</text>
<circle cx="523.1" cy="214.4" r="4.5" fill="#2a3bd1" stroke="#2a3bd1" stroke-width="1"/>
<text x="523.1" y="204.4" font-size="13" text-anchor="middle" fill="#2a3bd1">Ca</text>
<line x1="60" y1="270" x2="543" y2="270" stroke="#1b2160" stroke-width="1.5" marker-end="url(#ar1b2160)"/>
<line x1="60" y1="270" x2="60" y2="17" stroke="#1b2160" stroke-width="1.5" marker-end="url(#ar1b2160)"/>
<line x1="55" y1="270" x2="60" y2="270" stroke="#1b2160" stroke-width="1.5"/>
<text x="51" y="275" font-size="13" text-anchor="end" fill="#1b2160">0</text>
<line x1="55" y1="222.9" x2="60" y2="222.9" stroke="#1b2160" stroke-width="1.5"/>
<text x="51" y="227.9" font-size="13" text-anchor="end" fill="#1b2160">500</text>
<line x1="55" y1="175.8" x2="60" y2="175.8" stroke="#1b2160" stroke-width="1.5"/>
<text x="51" y="180.8" font-size="13" text-anchor="end" fill="#1b2160">1000</text>
<line x1="55" y1="128.7" x2="60" y2="128.7" stroke="#1b2160" stroke-width="1.5"/>
<text x="51" y="133.7" font-size="13" text-anchor="end" fill="#1b2160">1500</text>
<line x1="55" y1="81.5" x2="60" y2="81.5" stroke="#1b2160" stroke-width="1.5"/>
<text x="51" y="86.5" font-size="13" text-anchor="end" fill="#1b2160">2000</text>
<line x1="55" y1="34.4" x2="60" y2="34.4" stroke="#1b2160" stroke-width="1.5"/>
<text x="51" y="39.4" font-size="13" text-anchor="end" fill="#1b2160">2500</text>
<text x="68" y="23" font-size="14" text-anchor="start" fill="#1b2160" font-style="italic">kJ/mol</text>
<text x="535" y="290" font-size="13" text-anchor="end" fill="#1b2160" font-style="italic">atomic number 1 to 20</text>
<text x="309.4" y="48.6" font-size="13" text-anchor="middle" fill="#e8553a">coral: dips at B, Al (new p subshell) and O, S (first paired p electron)</text>
</g></svg>
```

Everything in that graph is explained by three ideas (the orbital picture behind them is in [the hydrogen atom](/lessons/hydrogen-atom)), which also explain the rest of the periodic table:

1. **Effective nuclear charge** $Z_{eff}$: the pull an outer electron feels after inner electrons screen part of the nucleus. It rises across a period (more protons, poor screening by same-shell electrons) and changes little down a group.
2. **Distance**: each new period adds a shell, so outer electrons sit further out.
3. **Subshell stability**: filled ($s^2$, $p^6$, $d^{10}$) and half-filled ($p^3$, $d^5$) subshells are extra stable, and an electron in a new, higher subshell is easier to remove.

## Periodic trends and their exceptions

| Property | Across a period (left to right) | Down a group |
|---|---|---|
| Atomic radius | decreases | increases |
| Ionisation enthalpy | increases (with exceptions) | decreases |
| Electron gain enthalpy | becomes more negative (with exceptions) | becomes less negative |
| Electronegativity | increases | decreases |
| Metallic character | decreases | increases |

**The ionisation exceptions.**

- **Be > B and Mg > Al**: boron's outer electron is in a 2p orbital, which is higher in energy and better screened than the 2s pair beneath it.
- **N > O and P > S**: oxygen's fourth 2p electron must pair up in an already occupied orbital. The repulsion between the paired electrons makes it easier to remove, and nitrogen's half-filled $2p^3$ is especially stable.

**The electron-gain exceptions.** Chlorine, not fluorine, has the most negative electron gain enthalpy (about −349 against −328 kJ/mol). Fluorine is so small that an added electron is crowded by the other electrons already in the compact 2p shell. The same holds for O versus S. Noble gases and the group 2 metals have positive electron gain enthalpies, and nitrogen's is close to zero (half-filled shell).

**Ionic size.** A cation is smaller than its atom (an electron shell may be lost, and the remaining electrons are pulled in harder); an anion is larger. In an **isoelectronic series** the one with the most protons is smallest:

$$\text{N}^{3-} > \text{O}^{2-} > \text{F}^- > \text{Na}^+ > \text{Mg}^{2+} > \text{Al}^{3+} \quad (\text{all } 10 \text{ electrons}).$$

**Diagonal relationship.** Li resembles Mg, Be resembles Al, and B resembles Si, because moving one step right and one step down changes the charge-to-size ratio very little.

**Successive ionisation enthalpies** show where the core starts. Magnesium's first two are 738 and 1451 kJ/mol, its third about 7733: after two electrons are gone, the next must come from the neon core. A jump by a large factor after the $n$-th ionisation means the element has $n$ valence electrons.

## The d-block: transition metals

A **transition element** has an incompletely filled d subshell in the atom or in a common ion. The general configuration is $(n-1)d^{1-10}\,ns^{0-2}$. Two configurations break the simple filling order, both because half-filled and filled d subshells are particularly stable:

$$\text{Cr}: [\text{Ar}]\,3d^5 4s^1, \qquad \text{Cu}: [\text{Ar}]\,3d^{10}4s^1.$$

When transition metals form ions, **the 4s electrons leave first**, even though 4s filled first: Fe is $3d^64s^2$, Fe²⁺ is $3d^6$, Fe³⁺ is $3d^5$. Zinc, cadmium and mercury ($d^{10}$ in atom and ion) are d-block but not transition elements by the strict definition, and Sc ($3d^1$ in the atom, $3d^0$ in Sc³⁺) is a transition element through its atom.

What makes the d-block special:

- **Variable oxidation states**, because the $(n-1)d$ and $ns$ energies are close. Manganese shows every state from +2 to +7; the maximum rises to Mn and then falls.
- **Colour.** Partly filled d orbitals allow electrons to jump between d levels by absorbing visible light (crystal field theory below). Sc³⁺, Ti⁴⁺ ($d^0$) and Zn²⁺, Cu⁺ ($d^{10}$) are colourless.
- **Paramagnetism.** Unpaired d electrons give a magnetic moment. The **spin-only formula** is
  $$\mu = \sqrt{n(n+2)}\ \text{BM},$$
  with $n$ unpaired electrons: 1.73, 2.83, 3.87, 4.90, 5.92 BM for $n = 1$ to 5. Mn²⁺ and Fe³⁺ ($d^5$) have the largest, 5.92 BM.
- **Catalysis** (Fe in the Haber process, V₂O₅ in the contact process, Ni in hydrogenation), using variable oxidation states and surfaces that can hold reactants.
- **Interstitial compounds and alloys**, because small atoms (H, C, N) fit into the metal lattice.

**Lanthanoid contraction.** Across the lanthanoids (4f filling), the 4f electrons screen each other poorly, so atomic and ionic radii shrink steadily. The result shows up in the next row: zirconium (period 5) and hafnium (period 6) have nearly the same radius (about 160 and 159 pm), so they are chemically almost twins and very hard to separate.

**Two oxidising agents to know.** Potassium dichromate, K₂Cr₂O₇, has Cr in +6; in acid, $\text{Cr}_2\text{O}_7^{2-} + 14\text{H}^+ + 6e^- \to 2\text{Cr}^{3+} + 7\text{H}_2\text{O}$ (orange to green). Potassium permanganate, KMnO₄, has Mn in +7; in acid it takes 5 electrons to Mn²⁺ (purple to colourless), in neutral or weakly alkaline solution 3 electrons to MnO₂. The dichromate–chromate equilibrium shifts with pH: $\text{Cr}_2\text{O}_7^{2-}$ (orange) in acid, $\text{CrO}_4^{2-}$ (yellow) in base.

## Coordination compounds: ligands and names

Add ammonia to blue copper sulphate solution and it turns deep blue, because Cu²⁺ is now surrounded by four NH₃ molecules: $[\text{Cu(NH}_3)_4]^{2+}$. That is a **complex**: a central metal atom or ion bonded to a set of **ligands**, each donating a lone pair (a coordinate bond, as in [chemical bonding](/lessons/chemical-bonding)). Werner worked out the idea in 1893 by counting how many chloride ions in cobalt ammine chlorides could be precipitated by silver nitrate: in $[\text{Co(NH}_3)_5\text{Cl}]\text{Cl}_2$, two chlorides are outside the bracket (ionisable, precipitated at once) and one is bonded to cobalt.

Vocabulary:

- **Coordination number**: the number of donor atoms bonded to the metal (commonly 4 or 6).
- **Denticity**: how many donor atoms one ligand uses. Monodentate: Cl⁻, H₂O, NH₃, CN⁻, CO. Bidentate: ethane-1,2-diamine (en), oxalate (ox²⁻). Hexadentate: EDTA⁴⁻.
- **Chelate**: a polydentate ligand that grips the metal in a ring. Chelates are much more stable than complexes of similar monodentate ligands (the **chelate effect**, largely an entropy gain: one en releases two water molecules).
- **Ambidentate** ligands can bind through either of two atoms: NO₂⁻ (through N, nitrito-N, or O, nitrito-O), SCN⁻ (thiocyanato-S or isothiocyanato-N), CN⁻.
- **Homoleptic** (one kind of ligand) versus **heteroleptic**.

**Naming (IUPAC).** Cation first, then anion. Inside the complex, ligands in alphabetical order (ignoring multiplying prefixes), then the metal, with its oxidation state in Roman numerals. Anionic ligands end in -o (chlorido, cyanido, hydroxido, oxalato); neutral ones keep their names except aqua (H₂O), ammine (NH₃), carbonyl (CO), nitrosyl (NO). If the complex is an anion, the metal takes -ate, sometimes from its Latin name (ferrate, cuprate, argentate, aurate, plumbate, stannate).

| Formula | Name |
|---|---|
| $[\text{Co(NH}_3)_5\text{Cl}]\text{Cl}_2$ | pentaamminechloridocobalt(III) chloride |
| $\text{K}_4[\text{Fe(CN)}_6]$ | potassium hexacyanidoferrate(II) |
| $[\text{Pt(NH}_3)_2\text{Cl}_2]$ | diamminedichloridoplatinum(II) |
| $[\text{Ni(CO)}_4]$ | tetracarbonylnickel(0) |
| $[\text{CoCl}_2(\text{en})_2]^+$ | dichloridobis(ethane-1,2-diamine)cobalt(III) ion |

(Ligands whose names already contain a number prefix, like en, take bis-, tris- instead of di-, tri-.)

## Isomerism in complexes

**Structural isomers** have different bonds:

- **Ionisation**: $[\text{Co(NH}_3)_5\text{SO}_4]\text{Br}$ and $[\text{Co(NH}_3)_5\text{Br}]\text{SO}_4$ give different ions in solution (one precipitates with Ag⁺, the other with Ba²⁺).
- **Hydrate (solvate)**: $[\text{Cr(H}_2\text{O)}_6]\text{Cl}_3$ (violet) and $[\text{CrCl(H}_2\text{O)}_5]\text{Cl}_2\cdot\text{H}_2\text{O}$ (green).
- **Linkage**: an ambidentate ligand bonds through different atoms, as in $[\text{Co(NH}_3)_5(\text{NO}_2)]^{2+}$ versus $[\text{Co(NH}_3)_5(\text{ONO})]^{2+}$.
- **Coordination**: ligands swap between cationic and anionic complexes, as in $[\text{Co(NH}_3)_6][\text{Cr(CN)}_6]$ and $[\text{Cr(NH}_3)_6][\text{Co(CN)}_6]$.

**Stereoisomers** have the same bonds arranged differently in space.

```figure Geometrical isomers. Cis and trans differ in whether two identical ligands are neighbours or opposite; fac and mer differ in whether three identical ligands share a face of the octahedron or run around it. Tetrahedral MA₂B₂ has no such isomers, since every corner is next to every other.
<svg viewBox="0 0 560 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Geometrical isomers. Left: square planar diamminedichloridoplatinum(II) as cis, with the two chlorides next to each other (cisplatin, an anticancer drug), and trans, with them opposite. Right: octahedral MA3B3 as fac, with the three B ligands on one face, and mer, with them around a meridian">
<rect width="560" height="300" fill="#f7f8fe"/>
<g font-family="sans-serif">
<polygon points="25,75 115,75 115,165 25,165" fill="none" stroke="#c5cbe8" stroke-width="1.2" stroke-linejoin="round" stroke-dasharray="4 3"/>
<line x1="70" y1="120" x2="25" y2="75" stroke="#1b2160" stroke-width="3"/>
<circle cx="25" cy="75" r="16" fill="#15803d" stroke="#15803d" stroke-width="1"/>
<text x="25" y="80" font-size="13" text-anchor="middle" fill="#fff" font-weight="bold">Cl</text>
<line x1="70" y1="120" x2="115" y2="75" stroke="#1b2160" stroke-width="3"/>
<circle cx="115" cy="75" r="16" fill="#15803d" stroke="#15803d" stroke-width="1"/>
<text x="115" y="80" font-size="13" text-anchor="middle" fill="#fff" font-weight="bold">Cl</text>
<line x1="70" y1="120" x2="115" y2="165" stroke="#1b2160" stroke-width="3"/>
<circle cx="115" cy="165" r="16" fill="#64748b" stroke="#64748b" stroke-width="1"/>
<text x="115" y="170" font-size="12" text-anchor="middle" fill="#fff" font-weight="bold">NH₃</text>
<line x1="70" y1="120" x2="25" y2="165" stroke="#1b2160" stroke-width="3"/>
<circle cx="25" cy="165" r="16" fill="#64748b" stroke="#64748b" stroke-width="1"/>
<text x="25" y="170" font-size="12" text-anchor="middle" fill="#fff" font-weight="bold">NH₃</text>
<circle cx="70" cy="120" r="17" fill="#2a3bd1" stroke="#2a3bd1" stroke-width="1"/>
<text x="70" y="125" font-size="13" text-anchor="middle" fill="#fff" font-weight="bold">Pt</text>
<text x="70" y="205" font-size="14" text-anchor="middle" fill="#1b2160" font-weight="bold">cis</text>
<polygon points="155,75 245,75 245,165 155,165" fill="none" stroke="#c5cbe8" stroke-width="1.2" stroke-linejoin="round" stroke-dasharray="4 3"/>
<line x1="200" y1="120" x2="155" y2="75" stroke="#1b2160" stroke-width="3"/>
<circle cx="155" cy="75" r="16" fill="#15803d" stroke="#15803d" stroke-width="1"/>
<text x="155" y="80" font-size="13" text-anchor="middle" fill="#fff" font-weight="bold">Cl</text>
<line x1="200" y1="120" x2="245" y2="75" stroke="#1b2160" stroke-width="3"/>
<circle cx="245" cy="75" r="16" fill="#64748b" stroke="#64748b" stroke-width="1"/>
<text x="245" y="80" font-size="12" text-anchor="middle" fill="#fff" font-weight="bold">NH₃</text>
<line x1="200" y1="120" x2="245" y2="165" stroke="#1b2160" stroke-width="3"/>
<circle cx="245" cy="165" r="16" fill="#15803d" stroke="#15803d" stroke-width="1"/>
<text x="245" y="170" font-size="13" text-anchor="middle" fill="#fff" font-weight="bold">Cl</text>
<line x1="200" y1="120" x2="155" y2="165" stroke="#1b2160" stroke-width="3"/>
<circle cx="155" cy="165" r="16" fill="#64748b" stroke="#64748b" stroke-width="1"/>
<text x="155" y="170" font-size="12" text-anchor="middle" fill="#fff" font-weight="bold">NH₃</text>
<circle cx="200" cy="120" r="17" fill="#2a3bd1" stroke="#2a3bd1" stroke-width="1"/>
<text x="200" y="125" font-size="13" text-anchor="middle" fill="#fff" font-weight="bold">Pt</text>
<text x="200" y="205" font-size="14" text-anchor="middle" fill="#1b2160" font-weight="bold">trans</text>
<text x="135" y="30" font-size="13" text-anchor="middle" fill="#1b2160" font-weight="bold">[Pt(NH₃)₂Cl₂], square planar</text>
<line x1="352" y1="120" x2="352" y2="68" stroke="#1b2160" stroke-width="3"/>
<line x1="352" y1="120" x2="352" y2="172" stroke="#1b2160" stroke-width="3"/>
<line x1="352" y1="120" x2="304" y2="120" stroke="#1b2160" stroke-width="3"/>
<line x1="352" y1="120" x2="400" y2="120" stroke="#1b2160" stroke-width="3"/>
<polygon points="352,120 329,152 319,142" fill="#1b2160" stroke="#1b2160" stroke-width="1" stroke-linejoin="round"/>
<line x1="356.8" y1="113.8" x2="358.4" y2="115.4" stroke="#1b2160" stroke-width="2"/>
<line x1="360.6" y1="108.8" x2="363.5" y2="111.7" stroke="#1b2160" stroke-width="2"/>
<line x1="364.5" y1="103.9" x2="368.6" y2="108" stroke="#1b2160" stroke-width="2"/>
<line x1="368.3" y1="98.9" x2="373.8" y2="104.4" stroke="#1b2160" stroke-width="2"/>
<line x1="372.2" y1="94" x2="378.9" y2="100.7" stroke="#1b2160" stroke-width="2"/>
<line x1="376" y1="89" x2="384" y2="97" stroke="#1b2160" stroke-width="2"/>
<circle cx="352" cy="68" r="13" fill="#e8553a" stroke="#e8553a" stroke-width="1"/>
<text x="352" y="73" font-size="13" text-anchor="middle" fill="#fff" font-weight="bold">B</text>
<circle cx="352" cy="172" r="13" fill="#64748b" stroke="#64748b" stroke-width="1"/>
<text x="352" y="177" font-size="13" text-anchor="middle" fill="#fff" font-weight="bold">A</text>
<circle cx="304" cy="120" r="13" fill="#64748b" stroke="#64748b" stroke-width="1"/>
<text x="304" y="125" font-size="13" text-anchor="middle" fill="#fff" font-weight="bold">A</text>
<circle cx="400" cy="120" r="13" fill="#e8553a" stroke="#e8553a" stroke-width="1"/>
<text x="400" y="125" font-size="13" text-anchor="middle" fill="#fff" font-weight="bold">B</text>
<circle cx="324" cy="147" r="13" fill="#64748b" stroke="#64748b" stroke-width="1"/>
<text x="324" y="152" font-size="13" text-anchor="middle" fill="#fff" font-weight="bold">A</text>
<circle cx="380" cy="93" r="13" fill="#e8553a" stroke="#e8553a" stroke-width="1"/>
<text x="380" y="98" font-size="13" text-anchor="middle" fill="#fff" font-weight="bold">B</text>
<circle cx="352" cy="120" r="15" fill="#2a3bd1" stroke="#2a3bd1" stroke-width="1"/>
<text x="352" y="125" font-size="13" text-anchor="middle" fill="#fff" font-weight="bold">M</text>
<text x="352" y="210" font-size="14" text-anchor="middle" fill="#1b2160" font-weight="bold">fac</text>
<line x1="492" y1="120" x2="492" y2="68" stroke="#1b2160" stroke-width="3"/>
<line x1="492" y1="120" x2="492" y2="172" stroke="#1b2160" stroke-width="3"/>
<line x1="492" y1="120" x2="444" y2="120" stroke="#1b2160" stroke-width="3"/>
<line x1="492" y1="120" x2="540" y2="120" stroke="#1b2160" stroke-width="3"/>
<polygon points="492,120 469,152 459,142" fill="#1b2160" stroke="#1b2160" stroke-width="1" stroke-linejoin="round"/>
<line x1="496.8" y1="113.8" x2="498.4" y2="115.4" stroke="#1b2160" stroke-width="2"/>
<line x1="500.6" y1="108.8" x2="503.5" y2="111.7" stroke="#1b2160" stroke-width="2"/>
<line x1="504.5" y1="103.9" x2="508.6" y2="108" stroke="#1b2160" stroke-width="2"/>
<line x1="508.3" y1="98.9" x2="513.8" y2="104.4" stroke="#1b2160" stroke-width="2"/>
<line x1="512.2" y1="94" x2="518.9" y2="100.7" stroke="#1b2160" stroke-width="2"/>
<line x1="516" y1="89" x2="524" y2="97" stroke="#1b2160" stroke-width="2"/>
<circle cx="492" cy="68" r="13" fill="#e8553a" stroke="#e8553a" stroke-width="1"/>
<text x="492" y="73" font-size="13" text-anchor="middle" fill="#fff" font-weight="bold">B</text>
<circle cx="492" cy="172" r="13" fill="#e8553a" stroke="#e8553a" stroke-width="1"/>
<text x="492" y="177" font-size="13" text-anchor="middle" fill="#fff" font-weight="bold">B</text>
<circle cx="444" cy="120" r="13" fill="#e8553a" stroke="#e8553a" stroke-width="1"/>
<text x="444" y="125" font-size="13" text-anchor="middle" fill="#fff" font-weight="bold">B</text>
<circle cx="540" cy="120" r="13" fill="#64748b" stroke="#64748b" stroke-width="1"/>
<text x="540" y="125" font-size="13" text-anchor="middle" fill="#fff" font-weight="bold">A</text>
<circle cx="464" cy="147" r="13" fill="#64748b" stroke="#64748b" stroke-width="1"/>
<text x="464" y="152" font-size="13" text-anchor="middle" fill="#fff" font-weight="bold">A</text>
<circle cx="520" cy="93" r="13" fill="#64748b" stroke="#64748b" stroke-width="1"/>
<text x="520" y="98" font-size="13" text-anchor="middle" fill="#fff" font-weight="bold">A</text>
<circle cx="492" cy="120" r="15" fill="#2a3bd1" stroke="#2a3bd1" stroke-width="1"/>
<text x="492" y="125" font-size="13" text-anchor="middle" fill="#fff" font-weight="bold">M</text>
<text x="492" y="210" font-size="14" text-anchor="middle" fill="#1b2160" font-weight="bold">mer</text>
<text x="425" y="30" font-size="13" text-anchor="middle" fill="#1b2160" font-weight="bold">[MA₃B₃], octahedral</text>
<text x="280" y="265" font-size="13" text-anchor="middle" fill="#1b2160">fac: the three B ligands share one triangular face (all B–M–B angles 90°)</text>
<text x="280" y="285" font-size="13" text-anchor="middle" fill="#1b2160">mer: they lie on a meridian, one B–M–B angle is 180°</text>
</g></svg>
```

| Type | Geometrical isomers | Optical isomers |
|---|---|---|
| square planar $[\text{MA}_2\text{B}_2]$ | 2 (cis, trans) | none (the plane is a mirror) |
| tetrahedral $[\text{MA}_2\text{B}_2]$ | none | none |
| octahedral $[\text{MA}_4\text{B}_2]$ | 2 (cis, trans) | none |
| octahedral $[\text{MA}_3\text{B}_3]$ | 2 (fac, mer) | none |
| octahedral $[\text{M(AA)}_2\text{B}_2]$ | 2 (cis, trans) | the cis form exists as a pair: 3 stereoisomers in all |
| octahedral $[\text{M(AA)}_3]$ | none | 2 (a pair of enantiomers) |

The cis form of $[\text{CoCl}_2(\text{en})_2]^+$ has no mirror plane, so it is chiral; the trans form has one and isn't. Cisplatin, cis-$[\text{Pt(NH}_3)_2\text{Cl}_2]$, is an anticancer drug; the trans isomer is not effective.

## Bonding in complexes: valence bond and crystal field theory

**Valence bond theory** treats the metal's empty orbitals as hybridising to accept ligand lone pairs. Six pairs use $d^2sp^3$ (inner $3d$ orbitals: an **inner orbital** or low-spin complex) or $sp^3d^2$ (outer $4d$: **outer orbital**, high-spin). Four pairs use $sp^3$ (tetrahedral) or $dsp^2$ (square planar). VBT gets shapes and magnetism right if you are told which electrons pair, but it can't explain colour or predict which way they pair.

**Crystal field theory** treats ligands as point charges (or dipoles) that repel the metal's d electrons. In an **octahedral** field, ligands approach along the $x$, $y$, $z$ axes. The $d_{x^2-y^2}$ and $d_{z^2}$ orbitals point straight at them and rise in energy (the $e_g$ set); $d_{xy}$, $d_{yz}$, $d_{xz}$ point between the axes and fall (the $t_{2g}$ set). The gap is $\Delta_o$; the average energy is unchanged, so $t_{2g}$ sits at $-0.4\Delta_o$ and $e_g$ at $+0.6\Delta_o$.

```figure Crystal field splitting. Octahedral: three t2g orbitals below, two eg above, separated by Δo. Tetrahedral: the order flips and the gap is smaller, about 4/9 of Δo for the same metal and ligands, so tetrahedral complexes are almost always high spin.
<svg viewBox="0 0 560 320" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Crystal field splitting of the five d orbitals: in an octahedral field they split into a lower set t2g of three orbitals at minus 0.4 delta o and an upper set eg of two at plus 0.6 delta o; in a tetrahedral field the order is reversed, e below t2, and the splitting delta t is about four ninths of delta o">
<defs><marker id="ar1b2160" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#1b2160"/></marker></defs>
<rect width="560" height="320" fill="#f7f8fe"/>
<g font-family="sans-serif">
<line x1="208" y1="165" x2="232" y2="165" stroke="#1b2160" stroke-width="3"/>
<line x1="238" y1="165" x2="262" y2="165" stroke="#1b2160" stroke-width="3"/>
<line x1="268" y1="165" x2="292" y2="165" stroke="#1b2160" stroke-width="3"/>
<line x1="298" y1="165" x2="322" y2="165" stroke="#1b2160" stroke-width="3"/>
<line x1="328" y1="165" x2="352" y2="165" stroke="#1b2160" stroke-width="3"/>
<text x="280" y="195" font-size="13" text-anchor="middle" fill="#1b2160">free ion: 5 equal d orbitals</text>
<text x="280" y="213" font-size="13" text-anchor="middle" fill="#64748b">(dashed: average energy)</text>
<line x1="64" y1="75" x2="96" y2="75" stroke="#e8553a" stroke-width="3"/>
<line x1="104" y1="75" x2="136" y2="75" stroke="#e8553a" stroke-width="3"/>
<line x1="44" y1="225" x2="76" y2="225" stroke="#2a3bd1" stroke-width="3"/>
<line x1="84" y1="225" x2="116" y2="225" stroke="#2a3bd1" stroke-width="3"/>
<line x1="124" y1="225" x2="156" y2="225" stroke="#2a3bd1" stroke-width="3"/>
<line x1="30" y1="165" x2="200" y2="165" stroke="#64748b" stroke-width="1" stroke-dasharray="4 3"/>
<line x1="165" y1="225" x2="165" y2="75" stroke="#1b2160" stroke-width="1.5" marker-end="url(#ar1b2160)"/>
<line x1="165" y1="75" x2="165" y2="225" stroke="#1b2160" stroke-width="1.5" marker-end="url(#ar1b2160)"/>
<text x="172" y="155" font-size="14" text-anchor="start" fill="#1b2160" font-weight="bold">Δo</text>
<text x="100" y="61" font-size="13" text-anchor="middle" fill="#e8553a">eg: dx²−y², dz²   (+0.6Δo)</text>
<text x="100" y="249" font-size="13" text-anchor="middle" fill="#2a3bd1">t2g: dxy, dyz, dxz   (−0.4Δo)</text>
<text x="100" y="30" font-size="14" text-anchor="middle" fill="#1b2160" font-weight="bold">octahedral</text>
<line x1="208" y1="165" x2="136" y2="75" stroke="#b9c0e3" stroke-width="1" stroke-dasharray="3 3"/>
<line x1="208" y1="165" x2="156" y2="225" stroke="#b9c0e3" stroke-width="1" stroke-dasharray="3 3"/>
<line x1="424" y1="138.3" x2="456" y2="138.3" stroke="#e8553a" stroke-width="3"/>
<line x1="464" y1="138.3" x2="496" y2="138.3" stroke="#e8553a" stroke-width="3"/>
<line x1="504" y1="138.3" x2="536" y2="138.3" stroke="#e8553a" stroke-width="3"/>
<line x1="444" y1="205" x2="476" y2="205" stroke="#2a3bd1" stroke-width="3"/>
<line x1="484" y1="205" x2="516" y2="205" stroke="#2a3bd1" stroke-width="3"/>
<line x1="360" y1="165" x2="545" y2="165" stroke="#64748b" stroke-width="1" stroke-dasharray="4 3"/>
<line x1="410" y1="205" x2="410" y2="138.3" stroke="#1b2160" stroke-width="1.5" marker-end="url(#ar1b2160)"/>
<line x1="410" y1="138.3" x2="410" y2="205" stroke="#1b2160" stroke-width="1.5" marker-end="url(#ar1b2160)"/>
<text x="403" y="176.7" font-size="14" text-anchor="end" fill="#1b2160" font-weight="bold">Δt</text>
<text x="480" y="124.3" font-size="13" text-anchor="middle" fill="#e8553a">t2 (+0.4Δt)</text>
<text x="480" y="229" font-size="13" text-anchor="middle" fill="#2a3bd1">e (−0.6Δt)</text>
<text x="480" y="30" font-size="14" text-anchor="middle" fill="#1b2160" font-weight="bold">tetrahedral</text>
<line x1="352" y1="165" x2="424" y2="138.3" stroke="#b9c0e3" stroke-width="1" stroke-dasharray="3 3"/>
<line x1="352" y1="165" x2="444" y2="205" stroke="#b9c0e3" stroke-width="1" stroke-dasharray="3 3"/>
<text x="480" y="265" font-size="14" text-anchor="middle" fill="#1b2160">Δt ≈ (4/9) Δo</text>
<text x="100" y="287" font-size="13" text-anchor="middle" fill="#64748b">ligands on the axes push up</text>
<text x="100" y="304" font-size="13" text-anchor="middle" fill="#64748b">the orbitals that point at them</text>
</g></svg>
```

**High spin or low spin?** For $d^4$ to $d^7$ there is a choice. The fourth electron can go up into $e_g$ (costing $\Delta_o$) or pair in $t_{2g}$ (costing the pairing energy $P$):

- **weak-field ligands**, $\Delta_o < P$: electrons spread out first, **high spin**, more unpaired electrons;
- **strong-field ligands**, $\Delta_o > P$: electrons pair in $t_{2g}$ first, **low spin**.

The ligands' field strength follows the **spectrochemical series** (from weak to strong):

$$\text{I}^- < \text{Br}^- < \text{SCN}^- < \text{Cl}^- < \text{S}^{2-} < \text{F}^- < \text{OH}^- < \text{C}_2\text{O}_4^{2-} < \text{H}_2\text{O} < \text{NCS}^- < \text{edta}^{4-} < \text{NH}_3 < \text{en} < \text{CN}^- < \text{CO}.$$

$\Delta_o$ also grows with the metal's charge, and by roughly 30 to 50% going from 3d to 4d metals, so 4d and 5d complexes are nearly always low spin.

The **crystal field stabilisation energy** (CFSE) for an octahedral $t_{2g}^x e_g^y$ configuration is $(-0.4x + 0.6y)\Delta_o$ (plus pairing energy for any extra pairs).

**Colour.** A $d^1$ ion like $[\text{Ti(H}_2\text{O)}_6]^{3+}$ absorbs light to promote its electron from $t_{2g}$ to $e_g$. It absorbs most strongly around 498 nm (blue-green) and so looks violet, the complementary colour. That absorption puts $\Delta_o$ at about $1/(498 \text{ nm}) = 20{,}100$ cm⁻¹, or 240 kJ/mol.

### Example 1: [Co(NH₃)₆]³⁺ versus [CoF₆]³⁻

1. Co³⁺ is $3d^6$.
2. NH₃ is a fairly strong-field ligand for Co³⁺: low spin, $t_{2g}^6$. No unpaired electrons, **diamagnetic**. VBT: $d^2sp^3$, inner orbital. CFSE $= -2.4\Delta_o$ (plus pairing energy).
3. F⁻ is weak-field: high spin, $t_{2g}^4e_g^2$. **Four unpaired electrons**, $\mu = \sqrt{24} = 4.90$ BM. VBT: $sp^3d^2$, outer orbital. CFSE $= -0.4\Delta_o$.

### Example 2: nickel(II) in three geometries

Ni²⁺ is $3d^8$.

1. $[\text{NiCl}_4]^{2-}$: weak-field Cl⁻, **tetrahedral**, $sp^3$, two unpaired electrons, paramagnetic (2.83 BM).
2. $[\text{Ni(CN)}_4]^{2-}$: strong-field CN⁻ forces pairing, **square planar**, $dsp^2$, diamagnetic.
3. $[\text{Ni(CO)}_4]$: nickel is in the 0 state ($3d^84s^2$, which rearranges to $3d^{10}$), **tetrahedral**, $sp^3$, diamagnetic.

### Example 3: counting unpaired electrons fast

How many unpaired electrons in $[\text{Fe(CN)}_6]^{3-}$ and $[\text{Fe(H}_2\text{O)}_6]^{3+}$?

1. Fe³⁺ is $3d^5$.
2. CN⁻ is strong-field: low spin $t_{2g}^5$, **1 unpaired** (1.73 BM).
3. H₂O is weak-field for Fe³⁺: high spin $t_{2g}^3e_g^2$, **5 unpaired** (5.92 BM).

**Uses worth knowing**: EDTA titrations measure the hardness of water (Ca²⁺, Mg²⁺); haemoglobin (Fe), chlorophyll (Mg) and vitamin B₁₂ (Co) are coordination compounds; silver and gold are extracted as cyanide complexes; cisplatin treats some cancers.

## Shortcuts and traps

- **Ionisation enthalpy order in period 2**: Li < B < Be < C < O < N < F < Ne. The two swaps (B < Be, O < N) are the most asked question in this topic.
- **Electron gain**: Cl is most negative, not F. Noble gases and Be, Mg, N have zero or positive values.
- **Remove 4s before 3d** when forming transition-metal ions.
- **Spin-only moments**: memorise 1.73, 2.83, 3.87, 4.90, 5.92. Given a moment, invert to find $n$.
- **Oxidation state of the metal**: total charge minus the ligand charges. In $\text{K}_3[\text{Fe(C}_2\text{O}_4)_3]$, the complex is 3−, three oxalates are 6−, so Fe is +3.
- **Coordination number counts donor atoms**, not ligands: $[\text{Co(en)}_3]^{3+}$ has CN 6.
- **Tetrahedral complexes are high spin**, because $\Delta_t \approx \tfrac49\Delta_o$ is almost always less than $P$.
- **$d^8$ with strong ligands goes square planar** (Ni²⁺ with CN⁻, and Pd²⁺, Pt²⁺ with almost anything).
- **Optical activity**: look for a mirror plane. $[\text{M(AA)}_3]$ and cis-$[\text{M(AA)}_2\text{B}_2]$ are chiral; square planar complexes with simple ligands never are.
- **Colour you see is complementary** to the colour absorbed. A stronger-field ligand raises $\Delta_o$, so the absorption shifts to shorter wavelength.

## Test yourself

<details><summary>1. Arrange Na, Mg, Al and Si in order of increasing first ionisation enthalpy.</summary>

**Na < Al < Mg < Si.** Aluminium's 3p electron is easier to remove than magnesium's 3s pair.
</details>

<details><summary>2. Which of Ti3+, V2+, Cr3+, Mn2+ has the highest spin-only magnetic moment, and what is it?</summary>

Ti³⁺ $d^1$, V²⁺ $d^3$, Cr³⁺ $d^3$, Mn²⁺ $d^5$. **Mn²⁺, with 5 unpaired electrons: 5.92 BM.**
</details>

<details><summary>3. Name K3[Fe(C2O4)3] and give the oxidation state and coordination number of iron.</summary>

**Potassium trioxalatoferrate(III).** Fe is +3; each oxalate is bidentate, so the coordination number is **6**.
</details>

<details><summary>4. How many stereoisomers does [CoCl2(en)2]+ have?</summary>

**Three**: the trans isomer (achiral) and a pair of enantiomers of the cis isomer.
</details>

<details><summary>5. Predict whether [Mn(CN)6]4− is high spin or low spin, its number of unpaired electrons and its CFSE.</summary>

Mn²⁺ is $d^5$; CN⁻ is strong-field, so low spin $t_{2g}^5$: **1 unpaired electron**, CFSE $= 5 \times (-0.4)\Delta_o = -2.0\Delta_o$ (plus pairing energy).
</details>

<details><summary>6. Why are Zr and Hf so similar in their properties?</summary>

The **lanthanoid contraction**: poor screening by the 4f electrons pulls hafnium's radius down to about that of zirconium (around 160 pm), so the two have almost the same size and the same outer configuration.
</details>

<details><summary>7. [Ni(H2O)6]2+ is green while [Ni(en)3]2+ is violet. Explain using the spectrochemical series.</summary>

en is a stronger-field ligand than H₂O, so $\Delta_o$ is larger and the complex absorbs at shorter wavelength (higher energy). The colour transmitted, complementary to the absorbed light, shifts from green towards violet.
</details>
