---
slug: mole-concept-and-stoichiometry
title: The mole concept and stoichiometry
subject: Chemistry
unit: Physical, organic and inorganic
exams: iit-jee, neet
level: Class 11 to JEE Advanced
summary: Count atoms by weighing them, move freely between grams, moles, particles, gas volumes and concentrations, find formulas from percentages, pick out the limiting reagent, and solve titration and mixture problems at JEE and NEET level.
refs:
  - NCERT Chemistry Part I, Class 11, Unit 1: Some Basic Concepts of Chemistry | https://ncert.nic.in/textbook.php?kech1=1-6
  - OpenStax Chemistry 2e, Chapters 3 and 4 (composition, stoichiometry) | https://openstax.org/details/books/chemistry-2e
  - BIPM: the SI base unit mole (2019 definition) | https://www.bipm.org/en/si-base-units/mole
  - Wikipedia: Stoichiometry | https://en.wikipedia.org/wiki/Stoichiometry
sims:
  - gas | Gas in a box: count particles, feel pressure
  - molecules | Molecules in 3D
---

## Counting by weighing

A shopkeeper selling screws does not count them one by one. She weighs a bag, knows what one hundred screws weigh, and works out the count. Chemists face the same problem with atoms, only far worse: a single drop of water holds about $1.7\times10^{21}$ molecules. Nobody can count that.

So chemists agreed on a standard "bag" of particles, called the **mole**, and a way to weigh it. Once you know how much one mole of a substance weighs, a balance becomes a particle counter. Every calculation in this chapter is a version of that one idea, and nearly every physical chemistry chapter after it (equilibrium, kinetics, electrochemistry, solutions) leans on it. If you are fast here, you are faster everywhere: the same mole ratios drive [chemical equilibrium](/lessons/chemical-thermodynamics-and-equilibrium) and [electrochemistry](/lessons/chemical-kinetics-and-electrochemistry).

## Atoms, the unified mass unit and the mole

### Atomic and molecular mass

Atoms are compared with carbon-12. One **unified atomic mass unit** (u, older books write amu) is one twelfth of the mass of one carbon-12 atom, about $1.6605\times10^{-24}$ g. On this scale hydrogen is 1.008 u and oxygen 16.00 u.

The atomic mass printed in the periodic table is an **average** over the natural isotopes. Chlorine is about 75.8% chlorine-35 and 24.2% chlorine-37, so its average atomic mass is about 35.45 u even though no single chlorine atom weighs that.

Molecular mass is the sum over the atoms: $\text{H}_2\text{O}$ is $2(1.008) + 16.00 = 18.02$ u. For ionic solids such as NaCl there are no separate molecules, so we say **formula mass** instead.

### The mole

> One mole is $6.022\times10^{23}$ particles. That number is Avogadro's constant, $N_A$.

NCERT defines the mole as the number of atoms in exactly 12 g of carbon-12. Since May 2019, the SI defines it the other way round: Avogadro's constant is fixed at exactly $6.02214076\times10^{23}$ per mole, and the mole is that many particles. The two definitions agree to far better than any exam needs; just know that the modern one starts from the number.

The **molar mass** $M$ is the mass of one mole in grams. It has the same number as the molecular mass in u: water is 18.02 u per molecule and 18.02 g per mole. That match is not luck; it is exactly why the mole was chosen as it was.

### The mole map

```figure Every quantity in this chapter connects through moles. Convert whatever you are given into moles first, use the balanced equation in moles, then convert out.
<svg viewBox="0 0 560 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="A map with moles at the centre, linked to mass, number of particles, gas volume and solution volume by the factors that convert between them">
<rect width="560" height="300" fill="#f7f8fe"/>
<defs><marker id="ar" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#64748b"/></marker></defs>
<g font-family="sans-serif" font-size="14" fill="#1b2160" text-anchor="middle">
<circle cx="280" cy="150" r="48" fill="#ffffff" stroke="#2a3bd1" stroke-width="3"/><text x="280" y="147" font-weight="bold" font-size="17">moles</text><text x="280" y="167">n</text>
<rect x="15" y="27" width="150" height="56" rx="8" fill="#ffffff" stroke="#e8553a" stroke-width="2.5"/><text x="90" y="50" font-weight="bold" fill="#e8553a">mass</text><text x="90" y="70" font-size="13">m in grams</text>
<rect x="395" y="27" width="150" height="56" rx="8" fill="#ffffff" stroke="#15803d" stroke-width="2.5"/><text x="470" y="50" font-weight="bold" fill="#15803d">particles</text><text x="470" y="70" font-size="13">N</text>
<rect x="15" y="217" width="150" height="56" rx="8" fill="#ffffff" stroke="#b7791f" stroke-width="2.5"/><text x="90" y="240" font-weight="bold" fill="#b7791f">gas volume</text><text x="90" y="260" font-size="13">V at STP</text>
<rect x="395" y="217" width="150" height="56" rx="8" fill="#ffffff" stroke="#7c3aed" stroke-width="2.5"/><text x="470" y="240" font-weight="bold" fill="#7c3aed">solution</text><text x="470" y="260" font-size="13">V in litres</text>
<line x1="165.0" y1="70.0" x2="238.0" y2="128.0" stroke="#64748b" stroke-width="2" marker-start="url(#ar)" marker-end="url(#ar)"/>
<line x1="395.0" y1="70.0" x2="322.0" y2="128.0" stroke="#64748b" stroke-width="2" marker-start="url(#ar)" marker-end="url(#ar)"/>
<line x1="165.0" y1="230.0" x2="238.0" y2="172.0" stroke="#64748b" stroke-width="2" marker-start="url(#ar)" marker-end="url(#ar)"/>
<line x1="395.0" y1="230.0" x2="322.0" y2="172.0" stroke="#64748b" stroke-width="2" marker-start="url(#ar)" marker-end="url(#ar)"/>
<text x="178" y="118" font-size="13" fill="#e8553a">÷ M</text><text x="382" y="118" font-size="13" fill="#15803d">÷ Nₐ</text>
<text x="174" y="190" font-size="13" fill="#b7791f">÷ 22.7 L</text><text x="384" y="190" font-size="13" fill="#7c3aed">× molarity</text>
<text x="280" y="288" font-size="13" fill="#64748b">Arrows read towards moles; go back the other way by the inverse step.</text>
<text x="280" y="22" font-size="13" fill="#64748b">STP here: 273.15 K and 1 bar (22.4 L if 1 atm is used)</text>
</g>
</svg>
```

The four links in the figure are:

$$n = \frac{m}{M} = \frac{N}{N_A} = \frac{V_{gas}}{V_m} = M_{\text{solution}} \times V_{\text{L}}.$$

For gases, $V_m$ is the molar volume. At 273.15 K and 1 bar (the current IUPAC standard used in NCERT) it is 22.7 L; at 273.15 K and 1 atm, the old "STP" that most question banks still use, it is 22.4 L. Read the question to see which one it means; if it says nothing, 22.4 L is the usual exam convention. At other conditions use $PV = nRT$.

### Worked example 1 (easy)

How many molecules and how many hydrogen atoms are there in 36 g of water? (H = 1, O = 16.)

$n = 36/18 = 2$ mol. Molecules $= 2 \times 6.022\times10^{23} = 1.204\times10^{24}$. Each molecule has two H atoms, so H atoms $= $ **$2.409\times10^{24}$**.

## Laws of chemical combination and formulas

### The laws, briefly

Dalton's atomic theory grew out of a handful of measured laws: **conservation of mass** (Lavoisier), **definite proportions** (a pure compound always has the same mass ratio of elements, Proust), **multiple proportions** (when two elements form more than one compound, the masses of one that combine with a fixed mass of the other are in small whole-number ratios, as in CO and CO₂, 1 : 2), **Gay-Lussac's law of gaseous volumes** (gases react in simple volume ratios) and **Avogadro's law** (equal volumes of gases at the same temperature and pressure hold equal numbers of molecules). Exams test them as one-liners; the real use is that they make mole ratios meaningful.

Modern science adds two footnotes: isotopes break "all atoms of an element are identical" in mass, and some solids (non-stoichiometric compounds such as $\text{Fe}_{0.95}\text{O}$) break definite proportions slightly.

### From percentages to a formula

The **empirical formula** is the simplest whole-number ratio of atoms; the **molecular formula** is a whole-number multiple of it. The method has three steps: turn each percentage into moles (assume 100 g), divide by the smallest, then round or multiply to get whole numbers.

### Worked example 2

A compound has C 40.0%, H 6.7% and O 53.3% by mass, and its molar mass is 180 g/mol. Find its formulas.

In 100 g: C $40.0/12.01 = 3.33$ mol, H $6.7/1.008 = 6.65$ mol, O $53.3/16.00 = 3.33$ mol. Divide by 3.33: C : H : O = 1 : 2 : 1, so the empirical formula is $\text{CH}_2\text{O}$ (mass 30). $180/30 = 6$, so the molecular formula is **$\text{C}_6\text{H}_{12}\text{O}_6$** (glucose, for example).

Be careful when the ratio comes out as something like 1 : 1.33 or 1 : 2.5. Do not round those; multiply by 3 or 2 to get 3 : 4 or 2 : 5.

## Stoichiometry and the limiting reagent

### Reading a balanced equation in moles

The coefficients of a balanced equation are **mole ratios**, not mass ratios:

$$2\text{H}_2 + \text{O}_2 \longrightarrow 2\text{H}_2\text{O}$$

says 2 mol of hydrogen react with 1 mol of oxygen to give 2 mol of water. Whatever the question gives, turn it into moles, use these ratios, and turn the answer back.

### The limiting reagent

Real mixtures rarely come in the exact ratio. The reactant that runs out first is the **limiting reagent**: it alone decides how much product forms. The quick test: divide the moles of each reactant by its coefficient. The **smallest** quotient marks the limiting reagent.

### Worked example 3

10 g of hydrogen and 64 g of oxygen react. How much water forms, and what is left over? (H = 1, O = 16.)

H₂: $10/2 = 5$ mol, divided by 2 gives 2.5. O₂: $64/32 = 2$ mol, divided by 1 gives 2. Oxygen has the smaller quotient, so **O₂ is limiting**. Water $= 2 \times 2 = 4$ mol $= 72$ g. Hydrogen used $= 4$ mol, so 1 mol (2 g) is left. **Answer: 72 g of water, 2 g of H₂ left.** Mass is conserved: 74 g in, 72 + 2 out.

```figure The same reaction as moles. Hydrogen looked like the smaller mass (10 g against 64 g), yet oxygen runs out first. Always compare moles divided by coefficients, never grams.
<svg viewBox="0 0 560 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Bar chart of moles of hydrogen, oxygen and water before and after the reaction: oxygen runs out, one mole of hydrogen is left, four moles of water form">
<rect width="560" height="280" fill="#f7f8fe"/>
<g font-family="sans-serif" font-size="14" fill="#1b2160" text-anchor="middle">
<text x="280" y="22" font-weight="bold">2H₂ + O₂ → 2H₂O, starting with 10 g H₂ and 64 g O₂</text>
<line x1="50" y1="230" x2="260" y2="230" stroke="#1b2160" stroke-width="1.5"/>
<text x="155" y="272" font-weight="bold">before</text>
<rect x="60" y="70" width="50" height="160" fill="#2a3bd1" fill-opacity="0.85"/>
<text x="85" y="64">5 mol</text><text x="85" y="248">H₂</text>
<rect x="130" y="166" width="50" height="64" fill="#e8553a" fill-opacity="0.85"/>
<text x="155" y="160">2 mol</text><text x="155" y="248">O₂</text>
<rect x="200" y="230" width="50" height="0" fill="#15803d" fill-opacity="0.85"/>
<text x="225" y="224">0 mol</text><text x="225" y="248">H₂O</text>
<line x1="310" y1="230" x2="520" y2="230" stroke="#1b2160" stroke-width="1.5"/>
<text x="415" y="272" font-weight="bold">after</text>
<rect x="320" y="198" width="50" height="32" fill="#2a3bd1" fill-opacity="0.85"/>
<text x="345" y="192">1 mol</text><text x="345" y="248">H₂</text>
<rect x="390" y="230" width="50" height="0" fill="#e8553a" fill-opacity="0.85"/>
<text x="415" y="224">0 mol</text><text x="415" y="248">O₂</text>
<rect x="460" y="102" width="50" height="128" fill="#15803d" fill-opacity="0.85"/>
<text x="485" y="96">4 mol</text><text x="485" y="248">H₂O</text>
<text x="430" y="70" font-size="13" fill="#e8553a">O₂ used up: limiting</text>
</g>
</svg>
```

### Percentage yield and purity

Actual yield is what you collect; theoretical yield is what the limiting reagent allows. Percentage yield $= 100 \times \text{actual}/\text{theoretical}$. If a reactant is only partly pure, multiply its mass by the purity **before** turning it into moles.

### Sequential and parallel reactions

When the product of one step is the reactant of the next, carry moles through the chain by multiplying the ratios. When a mixture reacts (two carbonates both releasing CO₂, say), write one unknown per component and one equation per measured quantity.

### Worked example 4 (JEE level, a mixture)

1.00 g of a mixture of CaCO₃ and MgCO₃ is heated strongly and gives 0.48 g of CO₂. Find the percentage of CaCO₃. (Ca = 40, Mg = 24, C = 12, O = 16.)

Each carbonate gives one CO₂ per formula unit. Let the mass of CaCO₃ be $x$ g:

$$\frac{x}{100} + \frac{1 - x}{84} = \frac{0.48}{44}.$$

Solving, $x = 0.523$ g, so the mixture is **52.3% CaCO₃**. A quick sense check: pure CaCO₃ would give 0.44 g CO₂ and pure MgCO₃ 0.524 g, and 0.48 g lies between.

## Concentration terms

Solutions need their own counting units. The table collects the ones exams use.

| Term | Definition | Changes with temperature? |
|---|---|---|
| Mass percent (w/w) | grams of solute per 100 g solution | no |
| Mole fraction $x$ | moles of one part / total moles | no |
| Molarity $M$ | moles of solute per litre of **solution** | yes (volume changes) |
| Molality $m$ | moles of solute per kg of **solvent** | no |
| ppm | grams of solute per $10^6$ g of solution | no |
| Normality $N$ | gram equivalents per litre; $N = M \times$ n-factor | yes |

Two conversions come up constantly. From mass percent $w$ and density $d$ (g/mL) to molarity: $M = \dfrac{10\,w\,d}{M_{solute}}$. On dilution, the moles of solute stay the same: $M_1V_1 = M_2V_2$. On mixing two solutions of the same solute, add moles and add volumes (ideal mixing): $M = \dfrac{M_1V_1 + M_2V_2}{V_1 + V_2}$.

### Worked example 5

Commercial sulphuric acid is 98% H₂SO₄ by mass with density 1.84 g/mL. Find its molarity, molality and the mole fraction of acid. How much is needed for 250 mL of 0.5 M acid?

Molarity: $10 \times 98 \times 1.84/98 = $ **18.4 M**. Molality: 100 g of solution holds 98 g acid (1.0 mol) in 2 g water, so $m = 1.0/0.002 = $ **500 mol/kg**. Mole fraction: water is $2/18 = 0.111$ mol, so $x = 1.0/1.111 = $ **0.90**. Dilution: $V = 0.5 \times 250/18.4 = $ **6.8 mL** (always add acid to water, never water to acid).

## Equivalents and titrations

### The n-factor idea

An **equivalent** is the amount of a substance that supplies or takes up one mole of the thing that matters in the reaction: $\text{H}^+$ in acid-base reactions, electrons in redox. The **n-factor** counts that per formula unit:

- acids: replaceable H⁺ (H₂SO₄: 2; H₃PO₃: 2, because one H is bonded to P; H₃PO₂: 1);
- bases: replaceable OH⁻;
- oxidants and reductants: electrons gained or lost per formula unit. KMnO₄ takes 5 electrons in acid (to Mn²⁺), 3 in neutral or weakly basic solution (to MnO₂) and 1 in strongly basic solution (to MnO₄²⁻). K₂Cr₂O₇ in acid takes 6.

The **law of equivalence**: at the end point, equivalents of the two reactants are equal: $N_1V_1 = N_2V_2$. NCERT now prefers working directly with balanced equations and molarity, which gives the same answer; JEE problems still use equivalents because they save writing the equation.

### Worked example 6 (redox titration)

25.0 mL of an iron(II) sulphate solution needs 20.0 mL of 0.0200 M KMnO₄ in acid. Find the molarity of Fe²⁺.

The equation is $\text{MnO}_4^- + 5\text{Fe}^{2+} + 8\text{H}^+ \to \text{Mn}^{2+} + 5\text{Fe}^{3+} + 4\text{H}_2\text{O}$. Moles of permanganate $= 0.0200 \times 0.0200 = 4.0\times10^{-4}$, so Fe²⁺ $= 2.0\times10^{-3}$ mol in 25.0 mL, giving **0.080 M**. With equivalents: $5 \times 0.02 \times 20 = 1 \times M \times 25$, the same.

### Volume strength of hydrogen peroxide

"20 volume" H₂O₂ means 1 L of it releases 20 L of O₂ at STP (1 atm) by $2\text{H}_2\text{O}_2 \to 2\text{H}_2\text{O} + \text{O}_2$. Moles of O₂ $= 20/22.4 = 0.893$, so H₂O₂ $= 1.79$ mol per litre: about 60.7 g/L, or 6.1% w/v. The shortcut is **volume strength = 11.2 × molarity**.

### Oleum

Oleum is SO₃ dissolved in sulphuric acid. "109% oleum" means 100 g of it gives 109 g of H₂SO₄ when water is added. The extra 9 g of water reacted with free SO₃ ($\text{SO}_3 + \text{H}_2\text{O} \to \text{H}_2\text{SO}_4$): $9/18 = 0.5$ mol, so free SO₃ $= 0.5 \times 80 = 40$ g, which is 40% of the oleum.

### A quick computer check

```python
def limiting(have, coeff):
    """have: moles of each reactant; coeff: their coefficients. Returns the limiting one and the extent."""
    ratios = {k: have[k] / coeff[k] for k in have}
    lim = min(ratios, key=ratios.get)
    return lim, ratios[lim]

lim, xi = limiting({"H2": 10 / 2, "O2": 64 / 32}, {"H2": 2, "O2": 1})
print(lim, "water formed (g):", 2 * xi * 18, "H2 left (g):", (10 / 2 - 2 * xi) * 2)
```

It prints `O2 water formed (g): 72.0 H2 left (g): 2.0`, matching worked example 3.

## Shortcuts and traps

> Convert to moles first. Compare moles divided by coefficients. Convert back last.

- **Limiting reagent by mass is wrong.** In example 3, hydrogen had the smaller mass but was in excess.
- **Molarity uses litres of solution; molality uses kilograms of solvent.** In example 5 the solvent was only 2 g, which is why the molality is so large.
- **22.4 or 22.7 L?** Check whether the question's "STP" is 1 atm or 1 bar.
- **Atoms versus molecules.** "One mole of oxygen" is ambiguous; one mole of O₂ has $2N_A$ atoms. Ozone and phosphorus (P₄) trap students the same way.
- **Average atomic mass** is not the mass of any real atom; never use it to count isotopes directly without the abundance equation.
- **n-factor depends on the reaction**, not just the compound. KMnO₄ is 5, 3 or 1 depending on the medium; H₂O₂ is 2 both as oxidant and as reductant.
- **H₃PO₃ is dibasic and H₃PO₂ monobasic.** Only H atoms on oxygen are acidic.
- **POAC (conservation of atoms)** skips balancing: in a chain of reactions, the moles of an element that ends up wholly in one product equal its moles at the start. For example, all the sulphur in FeS₂ ending up in BaSO₄ means $n_{BaSO_4} = 2\,n_{FeS_2}$.
- **Dilution never changes moles.** Adding water to 100 mL of 1 M acid until it is 500 mL still leaves 0.1 mol.
- **Percent purity before moles**, percent yield after.

## Test yourself

<details><summary>1. How many oxygen atoms are present in 8.8 g of carbon dioxide?</summary>

$n(\text{CO}_2) = 8.8/44 = 0.2$ mol; O atoms $= 0.4 N_A = $ **$2.41\times10^{23}$**.
</details>

<details><summary>2. A hydrocarbon is 85.7 percent carbon by mass and its molar mass is 56 g per mol. What is its molecular formula?</summary>

C: $85.7/12 = 7.14$, H: $14.3/1 = 14.3$; ratio 1 : 2, empirical formula CH₂ (14). $56/14 = 4$, so **C₄H₈**.
</details>

<details><summary>3. What mass of calcium oxide forms when 50 g of calcium carbonate at 80 percent purity is heated?</summary>

Pure CaCO₃ $= 40$ g $= 0.40$ mol, giving 0.40 mol CaO $= 0.40 \times 56 = $ **22.4 g**.
</details>

<details><summary>4. What is the molarity of a solution made by mixing 200 mL of 0.5 M NaCl with 300 mL of 0.2 M NaCl?</summary>

Moles $= 0.1 + 0.06 = 0.16$ in 0.5 L, so **0.32 M**.
</details>

<details><summary>5. A solution of glucose in water is 1 molal. What is the mole fraction of glucose?</summary>

1 mol glucose in 1000 g water ($1000/18 = 55.6$ mol): $x = 1/56.6 = $ **0.0177**.
</details>

<details><summary>6. What volume of 0.1 M KMnO4 in acid oxidises 50 mL of 0.25 M oxalic acid?</summary>

Oxalic acid gives 2 electrons per molecule, permanganate takes 5. Equivalents: $50 \times 0.25 \times 2 = V \times 0.1 \times 5$, so $V = $ **50 mL**.
</details>

<details><summary>7. What is the volume strength of 1.5 M hydrogen peroxide, taking STP as 1 atm?</summary>

$11.2 \times 1.5 = $ **16.8 volume**.
</details>

<details><summary>8. 4 g of hydrogen and 4 g of oxygen are mixed and sparked. Which is the limiting reagent and how much water forms?</summary>

H₂: 2 mol (quotient 1); O₂: 0.125 mol (quotient 0.125). **Oxygen** is limiting; water $= 0.25$ mol $= $ **4.5 g**.
</details>
