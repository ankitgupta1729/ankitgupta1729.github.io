---
slug: chemical-bonding
title: Chemical bonding: Lewis structures, VSEPR, hybridisation and molecular orbitals
subject: Chemistry
unit: Physical chemistry
exams: iit-jee, neet
level: NCERT to JEE Advanced
summary: Why atoms bond and how to predict what a molecule looks like: drawing Lewis structures with formal charges, getting shapes from VSEPR, explaining them with hybridisation, and using molecular orbital theory to find bond orders and magnetism, with the shortcuts JEE and NEET reward.
refs:
  - NCERT Chemistry Class 11, Chapter 4: Chemical Bonding and Molecular Structure | https://ncert.nic.in/textbook.php
  - OpenStax Chemistry 2e, Chapter 7: Chemical Bonding and Molecular Geometry | https://openstax.org/books/chemistry-2e/pages/7-introduction
  - OpenStax Chemistry 2e, Chapter 8: Advanced Theories of Covalent Bonding | https://openstax.org/books/chemistry-2e/pages/8-introduction
  - Wikipedia: VSEPR theory | https://en.wikipedia.org/wiki/VSEPR_theory
sims:
  - molecules | Molecules and their shapes in 3D
  - orbitals | Atomic orbitals in 3D
  - crystals | Ionic crystal lattices in 3D
---

## Why water is bent and oxygen sticks to a magnet

Water is H₂O, and carbon dioxide is CO₂. Both have a central atom with two partners, yet CO₂ is a straight line and water is bent at 104.5°. That bend is why water is polar, why ice floats and why salt dissolves. Liquid oxygen, poured between the poles of a strong magnet, hangs there, while liquid nitrogen runs straight through. Simple line-drawings of bonds can't explain that at all.

This lesson builds the tools in the order you'll use them: count electrons (Lewis), push electron pairs apart (VSEPR), explain the geometry with mixed orbitals (hybridisation), and finally treat electrons as spread over the whole molecule (molecular orbital theory), which is what explains the magnet.

The reason atoms bond at all is energy: a bonded arrangement is lower in energy than separate atoms. Atoms of the main groups tend to reach the electron arrangement of a noble gas, eight outer electrons (the **octet**), by transferring electrons (ionic bonding) or sharing them (covalent bonding).

## Ionic bonds, covalent bonds and the line between them

**Ionic bonding** happens between atoms of very different electronegativity: sodium gives an electron to chlorine. Its strength is measured by the **lattice enthalpy**, the energy to separate one mole of a solid into gaseous ions. It grows with ionic charge and falls with ionic size (roughly $\propto q_+q_-/(r_+ + r_-)$), so MgO (charges 2+ and 2−, smaller ions) has a lattice enthalpy about five times that of NaCl (roughly 3,800 against 790 kJ/mol). The Born-Haber cycle finds it from measurable steps by Hess's law (see [chemical thermodynamics](/lessons/chemical-thermodynamics-and-equilibrium)).

No bond is perfectly ionic. **Fajans' rules**: a small, highly charged cation distorts (polarises) the electron cloud of a large anion, giving the bond covalent character. Covalent character is greater for small cations, high charges, large anions, and cations with a non-noble-gas (18-electron) shell like Cu⁺. So LiI is more covalent than NaCl, AlCl₃ is largely covalent, and CuCl is more covalent than NaCl though Cu⁺ and Na⁺ are similar in size.

**Dipole moment** measures the separation of charge: $\mu = q \times d$, in debye (1 D $= 3.336 \times 10^{-30}$ C m). It is a vector, so symmetric molecules can have polar bonds and still have $\mu = 0$: CO₂, BF₃, CH₄, CCl₄, PCl₅, SF₆, XeF₄.

### Example 1: percentage ionic character of HCl

HCl has $\mu = 1.03$ D and bond length 127 pm. If it were fully ionic, $\mu = e \times d = 1.602 \times 10^{-19} \times 1.27 \times 10^{-10}$ C m $= 6.10$ D.

**Ionic character $\approx 1.03/6.10 \approx 17\%$.**

### Example 2: NH₃ versus NF₃

Both are trigonal pyramidal, and fluorine is more electronegative than hydrogen, yet $\mu(\text{NH}_3) = 1.47$ D while $\mu(\text{NF}_3) = 0.24$ D. In NH₃ the N–H bond dipoles point *towards* nitrogen, the same way as the lone pair's contribution, so they add. In NF₃ the N–F bond dipoles point *away* from nitrogen, against the lone pair, so they largely cancel. This is a favourite NEET question.

## Lewis structures, formal charge and resonance

To draw a Lewis structure:

1. Count all valence electrons; add one for each negative charge, subtract one for each positive charge.
2. Put the least electronegative atom in the centre (never hydrogen), join atoms with single bonds.
3. Complete octets on the outer atoms, then put leftover electrons on the central atom.
4. If the central atom lacks an octet, turn outer lone pairs into multiple bonds.

**Formal charge** picks the best structure among several:

$$\text{FC} = (\text{valence electrons}) - (\text{lone-pair electrons}) - \tfrac12(\text{bonding electrons}).$$

The preferred structure has formal charges as small as possible, with any negative charge on the more electronegative atom. In ozone, O=O–O, the central oxygen has FC $= 6 - 2 - 3 = +1$ and the singly bonded end oxygen $6 - 6 - 1 = -1$.

**Resonance.** Ozone could be drawn with the double bond on either side. Neither drawing is true: both O–O bonds are identical, 128 pm, between a single and a double bond. The real molecule is a **resonance hybrid**, one structure that our notation needs two drawings to describe. Bond order in a resonance hybrid is (total bonds between those atoms)/(number of positions): carbonate CO₃²⁻ and nitrate NO₃⁻ have bond order $4/3$, ozone $3/2$.

**Octet exceptions**:

- **Incomplete octet**: BF₃, BeCl₂ (boron has 6, beryllium 4 electrons around it).
- **Odd electrons**: NO, NO₂ (free radicals).
- **Expanded octet**: elements of period 3 and below, like PCl₅ (10 electrons), SF₆ (12), and noble-gas compounds like XeF₂, XeF₄.

## VSEPR: shapes from repelling pairs

Electron pairs around a central atom (bonding pairs and lone pairs) repel each other and spread as far apart as possible. A multiple bond counts as one region. Lone pairs are held only by one nucleus, so they spread wider and repel more:

> lone pair–lone pair > lone pair–bond pair > bond pair–bond pair.

That ranking is why angles shrink as lone pairs are added: CH₄ 109.5°, NH₃ 107°, H₂O 104.5°.

```figure The VSEPR shapes. The electron-pair arrangement depends on the total number of regions; the molecular shape is what the atoms alone trace out once lone pairs are hidden. In five-region shapes lone pairs go to the roomier equatorial positions.
<svg viewBox="0 0 560 450" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Electron-pair geometries and molecular shapes from VSEPR: two pairs linear (CO2), three trigonal planar (BF3), four tetrahedral (CH4), with one lone pair trigonal pyramidal (NH3), with two bent (H2O), five trigonal bipyramidal (PCl5), with one lone pair see-saw (SF4), with two T-shaped (ClF3), with three linear (XeF2), six octahedral (SF6), with two lone pairs square planar (XeF4)">
<rect width="560" height="450" fill="#f7f8fe"/>
<g font-family="sans-serif">
<line x1="70" y1="70" x2="104" y2="70" stroke="#1b2160" stroke-width="3"/>
<circle cx="104" cy="70" r="8" fill="#64748b" stroke="#64748b" stroke-width="1"/>
<text x="104" y="75" font-size="13" text-anchor="middle" fill="#fff" font-weight="bold"></text>
<line x1="70" y1="70" x2="36" y2="70" stroke="#1b2160" stroke-width="3"/>
<circle cx="36" cy="70" r="8" fill="#64748b" stroke="#64748b" stroke-width="1"/>
<text x="36" y="75" font-size="13" text-anchor="middle" fill="#fff" font-weight="bold"></text>
<circle cx="70" cy="70" r="13" fill="#2a3bd1" stroke="#2a3bd1" stroke-width="1"/>
<text x="70" y="75" font-size="13" text-anchor="middle" fill="#fff" font-weight="bold">C</text>
<text x="70" y="128" font-size="13" text-anchor="middle" fill="#1b2160" font-weight="bold">linear</text>
<text x="70" y="145" font-size="13" text-anchor="middle" fill="#64748b">CO₂, 180°</text>
<line x1="200" y1="70" x2="200" y2="36" stroke="#1b2160" stroke-width="3"/>
<circle cx="200" cy="36" r="8" fill="#64748b" stroke="#64748b" stroke-width="1"/>
<text x="200" y="41" font-size="13" text-anchor="middle" fill="#fff" font-weight="bold"></text>
<line x1="200" y1="70" x2="170.6" y2="87" stroke="#1b2160" stroke-width="3"/>
<circle cx="170.6" cy="87" r="8" fill="#64748b" stroke="#64748b" stroke-width="1"/>
<text x="170.6" y="92" font-size="13" text-anchor="middle" fill="#fff" font-weight="bold"></text>
<line x1="200" y1="70" x2="229.4" y2="87" stroke="#1b2160" stroke-width="3"/>
<circle cx="229.4" cy="87" r="8" fill="#64748b" stroke="#64748b" stroke-width="1"/>
<text x="229.4" y="92" font-size="13" text-anchor="middle" fill="#fff" font-weight="bold"></text>
<circle cx="200" cy="70" r="13" fill="#2a3bd1" stroke="#2a3bd1" stroke-width="1"/>
<text x="200" y="75" font-size="13" text-anchor="middle" fill="#fff" font-weight="bold">B</text>
<text x="200" y="128" font-size="13" text-anchor="middle" fill="#1b2160" font-weight="bold">trigonal planar</text>
<text x="200" y="145" font-size="13" text-anchor="middle" fill="#64748b">BF₃, 120°</text>
<line x1="330" y1="70" x2="330" y2="36" stroke="#1b2160" stroke-width="3"/>
<circle cx="330" cy="36" r="8" fill="#64748b" stroke="#64748b" stroke-width="1"/>
<text x="330" y="41" font-size="13" text-anchor="middle" fill="#fff" font-weight="bold"></text>
<line x1="330" y1="70" x2="298.1" y2="81.6" stroke="#1b2160" stroke-width="3"/>
<circle cx="298.1" cy="81.6" r="8" fill="#64748b" stroke="#64748b" stroke-width="1"/>
<text x="298.1" y="86.6" font-size="13" text-anchor="middle" fill="#fff" font-weight="bold"></text>
<polygon points="330,70 352.2,96.5 359.9,87.3" fill="#1b2160" stroke="#1b2160" stroke-width="1" stroke-linejoin="round"/>
<circle cx="356" cy="91.9" r="8" fill="#64748b" stroke="#64748b" stroke-width="1"/>
<text x="356" y="96.9" font-size="13" text-anchor="middle" fill="#fff" font-weight="bold"></text>
<line x1="327.4" y1="74.5" x2="329.1" y2="75.1" stroke="#1b2160" stroke-width="2"/>
<line x1="325" y1="78.7" x2="328.3" y2="79.9" stroke="#1b2160" stroke-width="2"/>
<line x1="322.5" y1="83" x2="327.4" y2="84.7" stroke="#1b2160" stroke-width="2"/>
<line x1="320.1" y1="87.2" x2="326.6" y2="89.6" stroke="#1b2160" stroke-width="2"/>
<line x1="317.6" y1="91.4" x2="325.7" y2="94.4" stroke="#1b2160" stroke-width="2"/>
<line x1="315.2" y1="95.7" x2="324.9" y2="99.2" stroke="#1b2160" stroke-width="2"/>
<line x1="312.7" y1="99.9" x2="324" y2="104" stroke="#1b2160" stroke-width="2"/>
<circle cx="318.4" cy="101.9" r="8" fill="#64748b" stroke="#64748b" stroke-width="1"/>
<text x="318.4" y="106.9" font-size="13" text-anchor="middle" fill="#fff" font-weight="bold"></text>
<circle cx="330" cy="70" r="13" fill="#2a3bd1" stroke="#2a3bd1" stroke-width="1"/>
<text x="330" y="75" font-size="13" text-anchor="middle" fill="#fff" font-weight="bold">C</text>
<text x="330" y="128" font-size="13" text-anchor="middle" fill="#1b2160" font-weight="bold">tetrahedral</text>
<text x="330" y="145" font-size="13" text-anchor="middle" fill="#64748b">CH₄, 109.5°</text>
<line x1="470" y1="70" x2="438.1" y2="81.6" stroke="#1b2160" stroke-width="3"/>
<circle cx="438.1" cy="81.6" r="8" fill="#64748b" stroke="#64748b" stroke-width="1"/>
<text x="438.1" y="86.6" font-size="13" text-anchor="middle" fill="#fff" font-weight="bold"></text>
<polygon points="470,70 492.2,96.5 499.9,87.3" fill="#1b2160" stroke="#1b2160" stroke-width="1" stroke-linejoin="round"/>
<circle cx="496" cy="91.9" r="8" fill="#64748b" stroke="#64748b" stroke-width="1"/>
<text x="496" y="96.9" font-size="13" text-anchor="middle" fill="#fff" font-weight="bold"></text>
<line x1="467.4" y1="74.5" x2="469.1" y2="75.1" stroke="#1b2160" stroke-width="2"/>
<line x1="465" y1="78.7" x2="468.3" y2="79.9" stroke="#1b2160" stroke-width="2"/>
<line x1="462.5" y1="83" x2="467.4" y2="84.7" stroke="#1b2160" stroke-width="2"/>
<line x1="460.1" y1="87.2" x2="466.6" y2="89.6" stroke="#1b2160" stroke-width="2"/>
<line x1="457.6" y1="91.4" x2="465.7" y2="94.4" stroke="#1b2160" stroke-width="2"/>
<line x1="455.2" y1="95.7" x2="464.9" y2="99.2" stroke="#1b2160" stroke-width="2"/>
<line x1="452.7" y1="99.9" x2="464" y2="104" stroke="#1b2160" stroke-width="2"/>
<circle cx="458.4" cy="101.9" r="8" fill="#64748b" stroke="#64748b" stroke-width="1"/>
<text x="458.4" y="106.9" font-size="13" text-anchor="middle" fill="#fff" font-weight="bold"></text>
<ellipse cx="470.0" cy="44.0" rx="13" ry="8" transform="rotate(-90 470.0 44.0)" fill="#ffe1d9" stroke="#e8553a" stroke-width="1.5"/>
<circle cx="470" cy="44" r="0.1" fill="#e8553a" stroke="#e8553a" stroke-width="0"/>
<circle cx="470" cy="70" r="13" fill="#2a3bd1" stroke="#2a3bd1" stroke-width="1"/>
<text x="470" y="75" font-size="13" text-anchor="middle" fill="#fff" font-weight="bold">N</text>
<text x="470" y="128" font-size="13" text-anchor="middle" fill="#1b2160" font-weight="bold">trigonal pyramidal</text>
<text x="470" y="145" font-size="13" text-anchor="middle" fill="#64748b">NH₃, 107°</text>
<line x1="70" y1="210" x2="40.6" y2="227" stroke="#1b2160" stroke-width="3"/>
<circle cx="40.6" cy="227" r="8" fill="#64748b" stroke="#64748b" stroke-width="1"/>
<text x="40.6" y="232" font-size="13" text-anchor="middle" fill="#fff" font-weight="bold"></text>
<line x1="70" y1="210" x2="99.4" y2="227" stroke="#1b2160" stroke-width="3"/>
<circle cx="99.4" cy="227" r="8" fill="#64748b" stroke="#64748b" stroke-width="1"/>
<text x="99.4" y="232" font-size="13" text-anchor="middle" fill="#fff" font-weight="bold"></text>
<ellipse cx="83.0" cy="187.5" rx="13" ry="8" transform="rotate(-60 83.0 187.5)" fill="#ffe1d9" stroke="#e8553a" stroke-width="1.5"/>
<circle cx="83" cy="187.5" r="0.1" fill="#e8553a" stroke="#e8553a" stroke-width="0"/>
<ellipse cx="57.0" cy="187.5" rx="13" ry="8" transform="rotate(-120 57.0 187.5)" fill="#ffe1d9" stroke="#e8553a" stroke-width="1.5"/>
<circle cx="57" cy="187.5" r="0.1" fill="#e8553a" stroke="#e8553a" stroke-width="0"/>
<circle cx="70" cy="210" r="13" fill="#2a3bd1" stroke="#2a3bd1" stroke-width="1"/>
<text x="70" y="215" font-size="13" text-anchor="middle" fill="#fff" font-weight="bold">O</text>
<text x="70" y="268" font-size="13" text-anchor="middle" fill="#1b2160" font-weight="bold">bent</text>
<text x="70" y="285" font-size="13" text-anchor="middle" fill="#64748b">H₂O, 104.5°</text>
<line x1="200" y1="210" x2="200" y2="176" stroke="#1b2160" stroke-width="3"/>
<circle cx="200" cy="176" r="8" fill="#64748b" stroke="#64748b" stroke-width="1"/>
<text x="200" y="181" font-size="13" text-anchor="middle" fill="#fff" font-weight="bold"></text>
<line x1="200" y1="210" x2="200" y2="244" stroke="#1b2160" stroke-width="3"/>
<circle cx="200" cy="244" r="8" fill="#64748b" stroke="#64748b" stroke-width="1"/>
<text x="200" y="249" font-size="13" text-anchor="middle" fill="#fff" font-weight="bold"></text>
<line x1="200" y1="210" x2="166" y2="210" stroke="#1b2160" stroke-width="3"/>
<circle cx="166" cy="210" r="8" fill="#64748b" stroke="#64748b" stroke-width="1"/>
<text x="166" y="215" font-size="13" text-anchor="middle" fill="#fff" font-weight="bold"></text>
<polygon points="200,210 226.4,232.2 232.4,221.8" fill="#1b2160" stroke="#1b2160" stroke-width="1" stroke-linejoin="round"/>
<circle cx="229.4" cy="227" r="8" fill="#64748b" stroke="#64748b" stroke-width="1"/>
<text x="229.4" y="232" font-size="13" text-anchor="middle" fill="#fff" font-weight="bold"></text>
<line x1="204.9" y1="208.2" x2="204" y2="206.7" stroke="#1b2160" stroke-width="2"/>
<line x1="209.5" y1="206.6" x2="207.7" y2="203.5" stroke="#1b2160" stroke-width="2"/>
<line x1="214.1" y1="204.9" x2="211.5" y2="200.4" stroke="#1b2160" stroke-width="2"/>
<line x1="218.7" y1="203.2" x2="215.2" y2="197.2" stroke="#1b2160" stroke-width="2"/>
<line x1="223.3" y1="201.5" x2="219" y2="194.1" stroke="#1b2160" stroke-width="2"/>
<line x1="227.8" y1="199.9" x2="222.7" y2="190.9" stroke="#1b2160" stroke-width="2"/>
<line x1="232.4" y1="198.2" x2="226.4" y2="187.8" stroke="#1b2160" stroke-width="2"/>
<circle cx="229.4" cy="193" r="8" fill="#64748b" stroke="#64748b" stroke-width="1"/>
<text x="229.4" y="198" font-size="13" text-anchor="middle" fill="#fff" font-weight="bold"></text>
<circle cx="200" cy="210" r="13" fill="#2a3bd1" stroke="#2a3bd1" stroke-width="1"/>
<text x="200" y="215" font-size="13" text-anchor="middle" fill="#fff" font-weight="bold">P</text>
<text x="200" y="268" font-size="13" text-anchor="middle" fill="#1b2160" font-weight="bold">trig. bipyramidal</text>
<text x="200" y="285" font-size="13" text-anchor="middle" fill="#64748b">PCl₅</text>
<line x1="330" y1="210" x2="330" y2="176" stroke="#1b2160" stroke-width="3"/>
<circle cx="330" cy="176" r="8" fill="#64748b" stroke="#64748b" stroke-width="1"/>
<text x="330" y="181" font-size="13" text-anchor="middle" fill="#fff" font-weight="bold"></text>
<line x1="330" y1="210" x2="330" y2="244" stroke="#1b2160" stroke-width="3"/>
<circle cx="330" cy="244" r="8" fill="#64748b" stroke="#64748b" stroke-width="1"/>
<text x="330" y="249" font-size="13" text-anchor="middle" fill="#fff" font-weight="bold"></text>
<polygon points="330,210 356.4,232.2 362.4,221.8" fill="#1b2160" stroke="#1b2160" stroke-width="1" stroke-linejoin="round"/>
<circle cx="359.4" cy="227" r="8" fill="#64748b" stroke="#64748b" stroke-width="1"/>
<text x="359.4" y="232" font-size="13" text-anchor="middle" fill="#fff" font-weight="bold"></text>
<line x1="334.9" y1="208.2" x2="334" y2="206.7" stroke="#1b2160" stroke-width="2"/>
<line x1="339.5" y1="206.6" x2="337.7" y2="203.5" stroke="#1b2160" stroke-width="2"/>
<line x1="344.1" y1="204.9" x2="341.5" y2="200.4" stroke="#1b2160" stroke-width="2"/>
<line x1="348.7" y1="203.2" x2="345.2" y2="197.2" stroke="#1b2160" stroke-width="2"/>
<line x1="353.3" y1="201.5" x2="349" y2="194.1" stroke="#1b2160" stroke-width="2"/>
<line x1="357.8" y1="199.9" x2="352.7" y2="190.9" stroke="#1b2160" stroke-width="2"/>
<line x1="362.4" y1="198.2" x2="356.4" y2="187.8" stroke="#1b2160" stroke-width="2"/>
<circle cx="359.4" cy="193" r="8" fill="#64748b" stroke="#64748b" stroke-width="1"/>
<text x="359.4" y="198" font-size="13" text-anchor="middle" fill="#fff" font-weight="bold"></text>
<ellipse cx="304.0" cy="210.0" rx="13" ry="8" transform="rotate(-180 304.0 210.0)" fill="#ffe1d9" stroke="#e8553a" stroke-width="1.5"/>
<circle cx="304" cy="210" r="0.1" fill="#e8553a" stroke="#e8553a" stroke-width="0"/>
<circle cx="330" cy="210" r="13" fill="#2a3bd1" stroke="#2a3bd1" stroke-width="1"/>
<text x="330" y="215" font-size="13" text-anchor="middle" fill="#fff" font-weight="bold">S</text>
<text x="330" y="268" font-size="13" text-anchor="middle" fill="#1b2160" font-weight="bold">see-saw</text>
<text x="330" y="285" font-size="13" text-anchor="middle" fill="#64748b">SF₄</text>
<line x1="470" y1="210" x2="470" y2="176" stroke="#1b2160" stroke-width="3"/>
<circle cx="470" cy="176" r="8" fill="#64748b" stroke="#64748b" stroke-width="1"/>
<text x="470" y="181" font-size="13" text-anchor="middle" fill="#fff" font-weight="bold"></text>
<line x1="470" y1="210" x2="470" y2="244" stroke="#1b2160" stroke-width="3"/>
<circle cx="470" cy="244" r="8" fill="#64748b" stroke="#64748b" stroke-width="1"/>
<text x="470" y="249" font-size="13" text-anchor="middle" fill="#fff" font-weight="bold"></text>
<line x1="470" y1="210" x2="436" y2="210" stroke="#1b2160" stroke-width="3"/>
<circle cx="436" cy="210" r="8" fill="#64748b" stroke="#64748b" stroke-width="1"/>
<text x="436" y="215" font-size="13" text-anchor="middle" fill="#fff" font-weight="bold"></text>
<ellipse cx="492.5" cy="223.0" rx="13" ry="8" transform="rotate(-330 492.5 223.0)" fill="#ffe1d9" stroke="#e8553a" stroke-width="1.5"/>
<circle cx="492.5" cy="223" r="0.1" fill="#e8553a" stroke="#e8553a" stroke-width="0"/>
<ellipse cx="492.5" cy="197.0" rx="13" ry="8" transform="rotate(-30 492.5 197.0)" fill="#ffe1d9" stroke="#e8553a" stroke-width="1.5"/>
<circle cx="492.5" cy="197" r="0.1" fill="#e8553a" stroke="#e8553a" stroke-width="0"/>
<circle cx="470" cy="210" r="13" fill="#2a3bd1" stroke="#2a3bd1" stroke-width="1"/>
<text x="470" y="215" font-size="13" text-anchor="middle" fill="#fff" font-weight="bold">Cl</text>
<text x="470" y="268" font-size="13" text-anchor="middle" fill="#1b2160" font-weight="bold">T-shaped</text>
<text x="470" y="285" font-size="13" text-anchor="middle" fill="#64748b">ClF₃</text>
<line x1="120" y1="345" x2="120" y2="311" stroke="#1b2160" stroke-width="3"/>
<circle cx="120" cy="311" r="8" fill="#64748b" stroke="#64748b" stroke-width="1"/>
<text x="120" y="316" font-size="13" text-anchor="middle" fill="#fff" font-weight="bold"></text>
<line x1="120" y1="345" x2="120" y2="379" stroke="#1b2160" stroke-width="3"/>
<circle cx="120" cy="379" r="8" fill="#64748b" stroke="#64748b" stroke-width="1"/>
<text x="120" y="384" font-size="13" text-anchor="middle" fill="#fff" font-weight="bold"></text>
<ellipse cx="94.0" cy="345.0" rx="13" ry="8" transform="rotate(-180 94.0 345.0)" fill="#ffe1d9" stroke="#e8553a" stroke-width="1.5"/>
<circle cx="94" cy="345" r="0.1" fill="#e8553a" stroke="#e8553a" stroke-width="0"/>
<ellipse cx="142.5" cy="358.0" rx="13" ry="8" transform="rotate(-330 142.5 358.0)" fill="#ffe1d9" stroke="#e8553a" stroke-width="1.5"/>
<circle cx="142.5" cy="358" r="0.1" fill="#e8553a" stroke="#e8553a" stroke-width="0"/>
<ellipse cx="142.5" cy="332.0" rx="13" ry="8" transform="rotate(-30 142.5 332.0)" fill="#ffe1d9" stroke="#e8553a" stroke-width="1.5"/>
<circle cx="142.5" cy="332" r="0.1" fill="#e8553a" stroke="#e8553a" stroke-width="0"/>
<circle cx="120" cy="345" r="13" fill="#2a3bd1" stroke="#2a3bd1" stroke-width="1"/>
<text x="120" y="350" font-size="13" text-anchor="middle" fill="#fff" font-weight="bold">Xe</text>
<text x="120" y="403" font-size="13" text-anchor="middle" fill="#1b2160" font-weight="bold">linear</text>
<text x="120" y="420" font-size="13" text-anchor="middle" fill="#64748b">XeF₂</text>
<line x1="280" y1="345" x2="280" y2="311" stroke="#1b2160" stroke-width="3"/>
<circle cx="280" cy="311" r="8" fill="#64748b" stroke="#64748b" stroke-width="1"/>
<text x="280" y="316" font-size="13" text-anchor="middle" fill="#fff" font-weight="bold"></text>
<line x1="280" y1="345" x2="280" y2="379" stroke="#1b2160" stroke-width="3"/>
<circle cx="280" cy="379" r="8" fill="#64748b" stroke="#64748b" stroke-width="1"/>
<text x="280" y="384" font-size="13" text-anchor="middle" fill="#fff" font-weight="bold"></text>
<line x1="280" y1="345" x2="314" y2="345" stroke="#1b2160" stroke-width="3"/>
<circle cx="314" cy="345" r="8" fill="#64748b" stroke="#64748b" stroke-width="1"/>
<text x="314" y="350" font-size="13" text-anchor="middle" fill="#fff" font-weight="bold"></text>
<line x1="280" y1="345" x2="246" y2="345" stroke="#1b2160" stroke-width="3"/>
<circle cx="246" cy="345" r="8" fill="#64748b" stroke="#64748b" stroke-width="1"/>
<text x="246" y="350" font-size="13" text-anchor="middle" fill="#fff" font-weight="bold"></text>
<polygon points="280,345 251.7,364.8 260.2,373.3" fill="#1b2160" stroke="#1b2160" stroke-width="1" stroke-linejoin="round"/>
<circle cx="256" cy="369" r="8" fill="#64748b" stroke="#64748b" stroke-width="1"/>
<text x="256" y="374" font-size="13" text-anchor="middle" fill="#fff" font-weight="bold"></text>
<line x1="284.2" y1="342" x2="283" y2="340.8" stroke="#1b2160" stroke-width="2"/>
<line x1="288.2" y1="339.2" x2="285.8" y2="336.8" stroke="#1b2160" stroke-width="2"/>
<line x1="292.3" y1="336.4" x2="288.6" y2="332.7" stroke="#1b2160" stroke-width="2"/>
<line x1="296.3" y1="333.6" x2="291.4" y2="328.7" stroke="#1b2160" stroke-width="2"/>
<line x1="300.3" y1="330.8" x2="294.2" y2="324.7" stroke="#1b2160" stroke-width="2"/>
<line x1="304.3" y1="328" x2="297" y2="320.7" stroke="#1b2160" stroke-width="2"/>
<line x1="308.3" y1="325.2" x2="299.8" y2="316.7" stroke="#1b2160" stroke-width="2"/>
<circle cx="304" cy="321" r="8" fill="#64748b" stroke="#64748b" stroke-width="1"/>
<text x="304" y="326" font-size="13" text-anchor="middle" fill="#fff" font-weight="bold"></text>
<circle cx="280" cy="345" r="13" fill="#2a3bd1" stroke="#2a3bd1" stroke-width="1"/>
<text x="280" y="350" font-size="13" text-anchor="middle" fill="#fff" font-weight="bold">S</text>
<text x="280" y="403" font-size="13" text-anchor="middle" fill="#1b2160" font-weight="bold">octahedral</text>
<text x="280" y="420" font-size="13" text-anchor="middle" fill="#64748b">SF₆, 90°</text>
<line x1="440" y1="345" x2="474" y2="345" stroke="#1b2160" stroke-width="3"/>
<circle cx="474" cy="345" r="8" fill="#64748b" stroke="#64748b" stroke-width="1"/>
<text x="474" y="350" font-size="13" text-anchor="middle" fill="#fff" font-weight="bold"></text>
<line x1="440" y1="345" x2="406" y2="345" stroke="#1b2160" stroke-width="3"/>
<circle cx="406" cy="345" r="8" fill="#64748b" stroke="#64748b" stroke-width="1"/>
<text x="406" y="350" font-size="13" text-anchor="middle" fill="#fff" font-weight="bold"></text>
<polygon points="440,345 411.7,364.8 420.2,373.3" fill="#1b2160" stroke="#1b2160" stroke-width="1" stroke-linejoin="round"/>
<circle cx="416" cy="369" r="8" fill="#64748b" stroke="#64748b" stroke-width="1"/>
<text x="416" y="374" font-size="13" text-anchor="middle" fill="#fff" font-weight="bold"></text>
<line x1="444.2" y1="342" x2="443" y2="340.8" stroke="#1b2160" stroke-width="2"/>
<line x1="448.2" y1="339.2" x2="445.8" y2="336.8" stroke="#1b2160" stroke-width="2"/>
<line x1="452.3" y1="336.4" x2="448.6" y2="332.7" stroke="#1b2160" stroke-width="2"/>
<line x1="456.3" y1="333.6" x2="451.4" y2="328.7" stroke="#1b2160" stroke-width="2"/>
<line x1="460.3" y1="330.8" x2="454.2" y2="324.7" stroke="#1b2160" stroke-width="2"/>
<line x1="464.3" y1="328" x2="457" y2="320.7" stroke="#1b2160" stroke-width="2"/>
<line x1="468.3" y1="325.2" x2="459.8" y2="316.7" stroke="#1b2160" stroke-width="2"/>
<circle cx="464" cy="321" r="8" fill="#64748b" stroke="#64748b" stroke-width="1"/>
<text x="464" y="326" font-size="13" text-anchor="middle" fill="#fff" font-weight="bold"></text>
<ellipse cx="440.0" cy="319.0" rx="13" ry="8" transform="rotate(-90 440.0 319.0)" fill="#ffe1d9" stroke="#e8553a" stroke-width="1.5"/>
<circle cx="440" cy="319" r="0.1" fill="#e8553a" stroke="#e8553a" stroke-width="0"/>
<ellipse cx="440.0" cy="371.0" rx="13" ry="8" transform="rotate(-270 440.0 371.0)" fill="#ffe1d9" stroke="#e8553a" stroke-width="1.5"/>
<circle cx="440" cy="371" r="0.1" fill="#e8553a" stroke="#e8553a" stroke-width="0"/>
<circle cx="440" cy="345" r="13" fill="#2a3bd1" stroke="#2a3bd1" stroke-width="1"/>
<text x="440" y="350" font-size="13" text-anchor="middle" fill="#fff" font-weight="bold">Xe</text>
<text x="440" y="403" font-size="13" text-anchor="middle" fill="#1b2160" font-weight="bold">square planar</text>
<text x="440" y="420" font-size="13" text-anchor="middle" fill="#64748b">XeF₄</text>
<text x="280" y="440" font-size="13" text-anchor="middle" fill="#1b2160">grey balls: bonded atoms;  pink lobes: lone pairs;  wedge: towards you;  hashed: away</text>
</g></svg>
```

| Pairs (steric number) | Lone pairs | Shape | Example | Hybridisation |
|---|---|---|---|---|
| 2 | 0 | linear | BeCl₂, CO₂ | sp |
| 3 | 0 | trigonal planar | BF₃ | sp² |
| 3 | 1 | bent | SO₂ | sp² |
| 4 | 0 | tetrahedral | CH₄, NH₄⁺ | sp³ |
| 4 | 1 | trigonal pyramidal | NH₃ | sp³ |
| 4 | 2 | bent | H₂O | sp³ |
| 5 | 0 | trigonal bipyramidal | PCl₅ | sp³d |
| 5 | 1 | see-saw | SF₄ | sp³d |
| 5 | 2 | T-shaped | ClF₃ | sp³d |
| 5 | 3 | linear | XeF₂, I₃⁻ | sp³d |
| 6 | 0 | octahedral | SF₆ | sp³d² |
| 6 | 1 | square pyramidal | BrF₅ | sp³d² |
| 6 | 2 | square planar | XeF₄ | sp³d² |

**The fast count.** For a central atom with $V$ valence electrons bonded to $M$ monovalent atoms (H or halogens), with charge $c$ on the species,

$$\text{steric number} = \tfrac12(V + M - c),$$

where $c$ is negative for anions (so subtracting it adds electrons). For divalent outer atoms like O, count them as 0 in $M$. Examples: XeF₄: $\tfrac12(8 + 4) = 6$, square planar. I₃⁻: $\tfrac12(7 + 2 + 1) = 5$, linear. NH₄⁺: $\tfrac12(5 + 4 - 1) = 4$, tetrahedral. SO₄²⁻: $\tfrac12(6 + 0 + 2) = 4$, tetrahedral.

## Valence bond theory and hybridisation

In **valence bond theory** a covalent bond forms when half-filled orbitals on two atoms overlap and the two electrons pair up. Head-on overlap along the bond axis gives a **σ bond**; sideways overlap of parallel p orbitals gives a **π bond**, which is weaker. A single bond is one σ; a double bond is σ + π; a triple bond σ + 2π.

Carbon's ground state, $2s^22p^2$, has only two unpaired electrons, yet methane has four identical C–H bonds at 109.5°. **Hybridisation** explains it: carbon promotes an electron and mixes its 2s and three 2p orbitals into four equivalent **sp³** hybrids pointing to the corners of a tetrahedron. The energy spent on promotion is repaid by forming two extra bonds.

| Hybrid | Mixed orbitals | Angle | s-character | Example |
|---|---|---|---|---|
| sp | s + p | 180° | 50% | C in C₂H₂ |
| sp² | s + 2p | 120° | 33% | C in C₂H₄ |
| sp³ | s + 3p | 109.5° | 25% | C in CH₄ |
| sp³d | s + 3p + d | 90°, 120° | 20% | P in PCl₅ |
| sp³d² | s + 3p + 2d | 90° | 17% | S in SF₆ |

More s-character holds electrons closer to the nucleus: sp carbon is the most electronegative, which is why ethyne's C–H is acidic enough to react with sodium, and why C–C bonds shorten from 154 pm (sp³) to 134 pm (sp² double bond) to 120 pm (triple bond).

Hybridisation is a bookkeeping model chosen to match the shape VSEPR predicts, not something measured. For hypervalent molecules like SF₆, modern calculations show that d orbitals contribute very little; the sp³d² label still predicts the shape correctly, which is why exams use it.

### Example 3: counting σ and π bonds

How many σ and π bonds are in acrylonitrile, CH₂=CH–C≡N, and what are the carbon hybridisations?

1. Bonds: 3 C–H (σ), C=C (σ + π), C–C (σ), C≡N (σ + 2π).
2. **σ: 6, π: 3.**
3. Carbons, from left: sp², sp², sp.

## Molecular orbital theory

Valence bond theory says O₂ has a double bond with all electrons paired. But O₂ is **paramagnetic**: it has unpaired electrons. Molecular orbital (MO) theory fixes this by letting each electron belong to the whole molecule.

Atomic orbitals combine (the **LCAO** method) into the same number of molecular orbitals. Adding the wavefunctions builds up electron density between the nuclei: a **bonding** orbital, lower in energy. Subtracting them gives a node between the nuclei: an **antibonding** orbital (starred), higher in energy. Orbitals combine well only if they have similar energy and the right symmetry.

$$\text{bond order} = \tfrac12(N_b - N_a),$$

where $N_b$, $N_a$ are electrons in bonding and antibonding orbitals. Bond order 0 means no stable molecule (He₂, Ne₂); higher bond order means a shorter, stronger bond. Any unpaired electron makes the molecule paramagnetic.

```figure The MO diagram for O₂. Twelve valence electrons fill the levels from the bottom; the last two go one each into the two equal-energy π* orbitals (Hund's rule), leaving two unpaired electrons. That is why liquid oxygen is drawn into a magnet.
<svg viewBox="0 0 560 400" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Molecular orbital energy diagram for O2: the 2s and 2p atomic orbitals of two oxygen atoms combine into sigma 2s, sigma star 2s, sigma 2p, two pi 2p, two pi star 2p and sigma star 2p; the twelve valence electrons fill up to the pi star level with one electron in each of the two pi star orbitals, giving bond order 2 and two unpaired electrons">
<defs><marker id="ar1b2160" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#1b2160"/></marker><marker id="are8553a" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#e8553a"/></marker></defs>
<rect width="560" height="400" fill="#f7f8fe"/>
<g font-family="sans-serif">
<line x1="77" y1="330" x2="123" y2="330" stroke="#1b2160" stroke-width="3"/>
<line x1="94" y1="342" x2="94" y2="316" stroke="#e8553a" stroke-width="2" marker-end="url(#are8553a)"/>
<line x1="106" y1="316" x2="106" y2="342" stroke="#e8553a" stroke-width="2" marker-end="url(#are8553a)"/>
<text x="100" y="356" font-size="14" text-anchor="middle" fill="#1b2160">2s</text>
<line x1="437" y1="330" x2="483" y2="330" stroke="#1b2160" stroke-width="3"/>
<line x1="454" y1="342" x2="454" y2="316" stroke="#e8553a" stroke-width="2" marker-end="url(#are8553a)"/>
<line x1="466" y1="316" x2="466" y2="342" stroke="#e8553a" stroke-width="2" marker-end="url(#are8553a)"/>
<text x="460" y="356" font-size="14" text-anchor="middle" fill="#1b2160">2s</text>
<line x1="36" y1="200" x2="72" y2="200" stroke="#1b2160" stroke-width="3"/>
<line x1="396" y1="200" x2="432" y2="200" stroke="#1b2160" stroke-width="3"/>
<line x1="82" y1="200" x2="118" y2="200" stroke="#1b2160" stroke-width="3"/>
<line x1="442" y1="200" x2="478" y2="200" stroke="#1b2160" stroke-width="3"/>
<line x1="128" y1="200" x2="164" y2="200" stroke="#1b2160" stroke-width="3"/>
<line x1="488" y1="200" x2="524" y2="200" stroke="#1b2160" stroke-width="3"/>
<line x1="48" y1="212" x2="48" y2="186" stroke="#e8553a" stroke-width="2" marker-end="url(#are8553a)"/>
<line x1="60" y1="186" x2="60" y2="212" stroke="#e8553a" stroke-width="2" marker-end="url(#are8553a)"/>
<line x1="94" y1="212" x2="94" y2="186" stroke="#e8553a" stroke-width="2" marker-end="url(#are8553a)"/>
<line x1="140" y1="212" x2="140" y2="186" stroke="#e8553a" stroke-width="2" marker-end="url(#are8553a)"/>
<line x1="408" y1="212" x2="408" y2="186" stroke="#e8553a" stroke-width="2" marker-end="url(#are8553a)"/>
<line x1="420" y1="186" x2="420" y2="212" stroke="#e8553a" stroke-width="2" marker-end="url(#are8553a)"/>
<line x1="454" y1="212" x2="454" y2="186" stroke="#e8553a" stroke-width="2" marker-end="url(#are8553a)"/>
<line x1="500" y1="212" x2="500" y2="186" stroke="#e8553a" stroke-width="2" marker-end="url(#are8553a)"/>
<text x="100" y="230" font-size="14" text-anchor="middle" fill="#1b2160">2p</text>
<text x="460" y="230" font-size="14" text-anchor="middle" fill="#1b2160">2p</text>
<text x="100" y="30" font-size="14" text-anchor="middle" fill="#1b2160" font-weight="bold">O atom</text>
<text x="460" y="30" font-size="14" text-anchor="middle" fill="#1b2160" font-weight="bold">O atom</text>
<text x="280" y="30" font-size="14" text-anchor="middle" fill="#1b2160" font-weight="bold">O₂ molecule</text>
<line x1="257" y1="360" x2="303" y2="360" stroke="#2a3bd1" stroke-width="3"/>
<line x1="274" y1="372" x2="274" y2="346" stroke="#e8553a" stroke-width="2" marker-end="url(#are8553a)"/>
<line x1="286" y1="346" x2="286" y2="372" stroke="#e8553a" stroke-width="2" marker-end="url(#are8553a)"/>
<text x="314" y="365" font-size="14" text-anchor="start" fill="#2a3bd1">σ2s</text>
<line x1="257" y1="300" x2="303" y2="300" stroke="#2a3bd1" stroke-width="3"/>
<line x1="274" y1="312" x2="274" y2="286" stroke="#e8553a" stroke-width="2" marker-end="url(#are8553a)"/>
<line x1="286" y1="286" x2="286" y2="312" stroke="#e8553a" stroke-width="2" marker-end="url(#are8553a)"/>
<text x="314" y="305" font-size="14" text-anchor="start" fill="#2a3bd1">σ*2s</text>
<line x1="257" y1="250" x2="303" y2="250" stroke="#2a3bd1" stroke-width="3"/>
<line x1="274" y1="262" x2="274" y2="236" stroke="#e8553a" stroke-width="2" marker-end="url(#are8553a)"/>
<line x1="286" y1="236" x2="286" y2="262" stroke="#e8553a" stroke-width="2" marker-end="url(#are8553a)"/>
<text x="314" y="255" font-size="14" text-anchor="start" fill="#2a3bd1">σ2p</text>
<line x1="227" y1="218" x2="273" y2="218" stroke="#2a3bd1" stroke-width="3"/>
<line x1="287" y1="218" x2="333" y2="218" stroke="#2a3bd1" stroke-width="3"/>
<line x1="244" y1="230" x2="244" y2="204" stroke="#e8553a" stroke-width="2" marker-end="url(#are8553a)"/>
<line x1="256" y1="204" x2="256" y2="230" stroke="#e8553a" stroke-width="2" marker-end="url(#are8553a)"/>
<line x1="304" y1="230" x2="304" y2="204" stroke="#e8553a" stroke-width="2" marker-end="url(#are8553a)"/>
<line x1="316" y1="204" x2="316" y2="230" stroke="#e8553a" stroke-width="2" marker-end="url(#are8553a)"/>
<text x="344" y="223" font-size="14" text-anchor="start" fill="#2a3bd1">π2p</text>
<line x1="227" y1="160" x2="273" y2="160" stroke="#2a3bd1" stroke-width="3"/>
<line x1="287" y1="160" x2="333" y2="160" stroke="#2a3bd1" stroke-width="3"/>
<line x1="244" y1="172" x2="244" y2="146" stroke="#e8553a" stroke-width="2" marker-end="url(#are8553a)"/>
<line x1="304" y1="172" x2="304" y2="146" stroke="#e8553a" stroke-width="2" marker-end="url(#are8553a)"/>
<text x="344" y="165" font-size="14" text-anchor="start" fill="#2a3bd1">π*2p</text>
<line x1="257" y1="105" x2="303" y2="105" stroke="#2a3bd1" stroke-width="3"/>
<text x="314" y="110" font-size="14" text-anchor="start" fill="#2a3bd1">σ*2p</text>
<line x1="123" y1="330" x2="257" y2="360" stroke="#b9c0e3" stroke-width="1" stroke-dasharray="3 3"/>
<line x1="123" y1="330" x2="257" y2="300" stroke="#b9c0e3" stroke-width="1" stroke-dasharray="3 3"/>
<line x1="437" y1="330" x2="303" y2="360" stroke="#b9c0e3" stroke-width="1" stroke-dasharray="3 3"/>
<line x1="437" y1="330" x2="303" y2="300" stroke="#b9c0e3" stroke-width="1" stroke-dasharray="3 3"/>
<line x1="164" y1="200" x2="227" y2="218" stroke="#b9c0e3" stroke-width="1" stroke-dasharray="3 3"/>
<line x1="164" y1="200" x2="257" y2="250" stroke="#b9c0e3" stroke-width="1" stroke-dasharray="3 3"/>
<line x1="164" y1="200" x2="227" y2="160" stroke="#b9c0e3" stroke-width="1" stroke-dasharray="3 3"/>
<line x1="164" y1="200" x2="257" y2="105" stroke="#b9c0e3" stroke-width="1" stroke-dasharray="3 3"/>
<line x1="396" y1="200" x2="333" y2="218" stroke="#b9c0e3" stroke-width="1" stroke-dasharray="3 3"/>
<line x1="396" y1="200" x2="303" y2="250" stroke="#b9c0e3" stroke-width="1" stroke-dasharray="3 3"/>
<line x1="396" y1="200" x2="333" y2="160" stroke="#b9c0e3" stroke-width="1" stroke-dasharray="3 3"/>
<line x1="396" y1="200" x2="303" y2="105" stroke="#b9c0e3" stroke-width="1" stroke-dasharray="3 3"/>
<line x1="20" y1="375" x2="20" y2="60" stroke="#1b2160" stroke-width="1.5" marker-end="url(#ar1b2160)"/>
<text x="28" y="62" font-size="13" text-anchor="start" fill="#1b2160" font-style="italic">energy</text>
<text x="280" y="392" font-size="13" text-anchor="middle" fill="#1b2160">bond order = (8 bonding − 4 antibonding)/2 = 2; two unpaired electrons: paramagnetic</text>
</g></svg>
```

**The order of levels.** For O₂, F₂ and Ne₂:

$$\sigma 1s < \sigma^*1s < \sigma 2s < \sigma^*2s < \sigma 2p_z < \pi 2p_x = \pi 2p_y < \pi^*2p_x = \pi^*2p_y < \sigma^*2p_z.$$

For B₂, C₂ and N₂ (14 electrons or fewer), the 2s and 2p orbitals are close enough in energy to mix, which pushes $\sigma 2p_z$ *above* the π2p pair:

$$\cdots < \sigma^*2s < \pi 2p_x = \pi 2p_y < \sigma 2p_z < \pi^*2p < \sigma^*2p_z.$$

| Species | Valence electrons | Bond order | Unpaired | Magnetic |
|---|---|---|---|---|
| B₂ | 6 | 1 | 2 | paramagnetic |
| C₂ | 8 | 2 | 0 | diamagnetic |
| N₂ | 10 | 3 | 0 | diamagnetic |
| O₂ | 12 | 2 | 2 | paramagnetic |
| F₂ | 14 | 1 | 0 | diamagnetic |
| Ne₂ | 16 | 0 | 0 | does not exist |

B₂ being paramagnetic is the evidence for the swapped order: with the O₂ order its two highest electrons would pair in σ2p and it would be diamagnetic.

### Example 4: the oxygen family

Rank O₂⁺, O₂, O₂⁻ and O₂²⁻ by bond length and say which are paramagnetic.

1. O₂ has 12 valence electrons: 8 bonding, 4 antibonding, bond order 2.
2. O₂⁺ removes a π* electron: bond order 2.5. O₂⁻ adds one: 1.5. O₂²⁻ adds two: 1.
3. Unpaired electrons: O₂⁺ 1, O₂ 2, O₂⁻ 1, O₂²⁻ 0.
4. **Bond length: O₂⁺ < O₂ < O₂⁻ < O₂²⁻; all but peroxide O₂²⁻ are paramagnetic.**

The same reasoning shows N₂⁺ (bond order 2.5) has a *longer* bond than N₂: removing an electron from N₂ takes it from a bonding orbital, while removing one from O₂ takes it from an antibonding one.

### Example 5: CO, NO and isoelectronic shortcuts

CO, CN⁻, NO⁺ and N₂ each have 14 electrons in all (10 valence): bond order 3, diamagnetic. NO has 15: bond order 2.5, one unpaired electron, paramagnetic. **Isoelectronic species have the same bond order** if they use the same level ordering, so learn the counts rather than redraw each diagram.

## Hydrogen bonding and other attractions

A **hydrogen bond** forms when hydrogen bonded to a small, very electronegative atom (F, O, N) is attracted to a lone pair on another such atom. It is much weaker than a covalent bond (roughly 10 to 40 kJ/mol against several hundred) but much stronger than ordinary van der Waals forces.

- **Intermolecular** hydrogen bonds (between molecules) raise boiling points: H₂O boils at 100 °C while H₂S, a heavier molecule, boils at about −60 °C. They make ice an open lattice, less dense than liquid water.
- **Intramolecular** hydrogen bonds (within one molecule), as in o-nitrophenol, tie up the O–H group. So o-nitrophenol is more volatile and less water-soluble than p-nitrophenol, which can only hydrogen-bond to its neighbours.

## Shortcuts and traps

- **Steric number** $= \tfrac12(V + M - c)$ (with monovalent outer atoms, $c$ the charge): 2 sp, 3 sp², 4 sp³, 5 sp³d, 6 sp³d². Then subtract lone pairs to name the shape.
- **Shape vs geometry:** H₂O has tetrahedral *electron* geometry but a bent *molecular* shape. Read which one the question asks.
- **Lone pairs in five-region shapes** always go equatorial: SF₄ see-saw, ClF₃ T-shaped, XeF₂ linear.
- **Zero dipole moment**: CO₂, BF₃, CCl₄, PCl₅, SF₆, XeF₂, XeF₄, trans-dichloroethene. Non-zero: H₂O, NH₃, SO₂, CHCl₃, SF₄, ClF₃.
- **Bond angle traps**: NH₃ 107° > PH₃ about 93.5°: as the central atom gets bigger and less electronegative, bonding pairs sit further out and repel less. H₂O 104.5° > OF₂ about 103°.
- **MO order switch**: up to 14 electrons, π2p is below σ2p; from O₂ on, σ2p is below. For bond order and magnetism of O₂, N₂ and their ions, the switch rarely changes the answer, but it does for B₂ and C₂.
- **Bond order fractions** from resonance: carbonate and nitrate $4/3$, sulphate (by the usual exam convention) $1.5$, benzene C–C $1.5$.
- **σ and π count**: every multiple bond has exactly one σ.
- **Fajans' rules**: small, highly charged cation + large anion = more covalent; that's why AlCl₃ sublimes and AgI is less soluble than AgF.

## Test yourself

<details><summary>1. Predict the shape and hybridisation of ClF3, BrF5 and SF4.</summary>

ClF₃: $\tfrac12(7 + 3) = 5$, two lone pairs: **T-shaped, sp³d**. BrF₅: $\tfrac12(7 + 5) = 6$, one lone pair: **square pyramidal, sp³d²**. SF₄: $\tfrac12(6 + 4) = 5$, one lone pair: **see-saw, sp³d**.
</details>

<details><summary>2. Which of these have zero dipole moment: BF3, NF3, XeF4, SO2, CCl4?</summary>

**BF₃, XeF₄ and CCl₄.** NF₃ (pyramidal) and SO₂ (bent) are polar.
</details>

<details><summary>3. Arrange N2, N2+, N2− by bond order and bond length.</summary>

N₂ bond order 3; N₂⁺ loses a bonding electron: 2.5; N₂⁻ gains an antibonding π* electron: 2.5. So N₂ has the shortest bond, and N₂⁺ and N₂⁻ have equal bond orders (in practice N₂⁻ is slightly longer because antibonding electrons push harder).
</details>

<details><summary>4. What is the formal charge on each atom in the cyanate ion with the structure N≡C–O⁻ ?</summary>

N: $5 - 2 - 3 = 0$. C: $4 - 0 - 4 = 0$. O: $6 - 6 - 1 = -1$. The negative charge sits on the most electronegative atom, so this is the best structure.
</details>

<details><summary>5. Why is the H–N–H angle in NH4+ larger than in NH3?</summary>

In NH₄⁺ all four pairs are bonding (109.5°, tetrahedral). In NH₃ one is a lone pair, which repels the bonding pairs more strongly and squeezes them to 107°.
</details>

<details><summary>6. How many unpaired electrons are there in the superoxide ion, and is it paramagnetic?</summary>

O₂⁻ has 13 valence electrons; three of them sit in the two π* orbitals, so **one unpaired electron**: paramagnetic. Bond order 1.5.
</details>

<details><summary>7. Explain why o-nitrophenol can be separated from p-nitrophenol by steam distillation.</summary>

o-Nitrophenol forms an intramolecular hydrogen bond, so it does not bond to its neighbours or to water much and is volatile. p-Nitrophenol forms intermolecular hydrogen bonds, which hold it in the liquid. The ortho isomer distils over with steam.
</details>
