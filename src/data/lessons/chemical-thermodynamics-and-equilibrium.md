---
slug: chemical-thermodynamics-and-equilibrium
title: Chemical thermodynamics and equilibrium
subject: Chemistry
unit: Physical, organic and inorganic
exams: iit-jee, neet
level: Class 11 to JEE Advanced
summary: Use enthalpy, entropy and Gibbs energy to decide which way a reaction wants to go, connect that to the equilibrium constant, predict shifts with Le Chatelier's principle, and calculate pH, buffer pH, hydrolysis and solubility products at exam speed.
refs:
  - NCERT Chemistry Part I, Class 11, Unit 5 (Thermodynamics) and Unit 6 (Equilibrium) | https://ncert.nic.in/textbook.php?kech1=0-6
  - OpenStax Chemistry 2e, Chapters 5, 13, 14, 15 and 16 | https://openstax.org/details/books/chemistry-2e
  - MIT OpenCourseWare 5.111SC: Principles of Chemical Science | https://ocw.mit.edu/courses/5-111sc-principles-of-chemical-science-fall-2014/
  - Wikipedia: Le Chatelier's principle | https://en.wikipedia.org/wiki/Le_Chatelier%27s_principle
sims:
  - gas | Gas in a box: pressure, temperature and molecular motion
  - engine | Four-stroke engine: heat turned into work
---

## Two questions about every reaction

Open a cold bottle of soda. Bubbles stream out until the drink goes flat, and then nothing more seems to happen. Two separate questions are hiding here.

1. **Which way does the change want to go?** Gas leaves the drink, not the other way round. Thermodynamics answers this with one quantity, the Gibbs energy.
2. **Where does it stop?** A flat soda still holds some dissolved CO₂; gas keeps escaping and dissolving at equal rates. That balance is **equilibrium**, and the equilibrium constant tells you exactly where it lies.

A third question, *how fast*, belongs to kinetics and is in [Chemical kinetics and electrochemistry](/lessons/chemical-kinetics-and-electrochemistry). Keep them apart: thermodynamics can say a diamond should turn into graphite, but it says nothing about it taking longer than the age of the universe.

This lesson follows NCERT Class 11 Units 5 and 6. You need the [mole concept](/lessons/mole-concept-and-stoichiometry) throughout, and the physics view of heat and work is in [Oscillations, waves, heat and fluids](/lessons/waves-heat-and-fluids).

## Energy, work and enthalpy

### The language

The **system** is the part we study (the reaction mixture); everything else is the **surroundings**. An **open** system exchanges matter and energy, a **closed** one only energy, an **isolated** one neither. A **state function** depends only on the present state, not on how it got there: $U$, $H$, $S$, $G$, $P$, $V$, $T$ are state functions; heat $q$ and work $w$ are not.

### The first law, chemistry's way

$$\Delta U = q + w,$$

with $q$ the heat given **to** the system and $w$ the work done **on** it (NCERT's sign convention; physics books write $\Delta U = Q - W$ with $W$ done **by** the system). For expansion against a constant external pressure, $w = -P_{ext}\Delta V$. For a reversible isothermal expansion of an ideal gas, $w = -nRT\ln(V_2/V_1)$. Expansion into a vacuum does no work at all.

### Enthalpy

Most reactions run in open flasks at constant pressure, so chemists use **enthalpy**, $H = U + PV$. At constant pressure, $\Delta H = q_p$: the heat you measure. For reactions involving gases,

$$\Delta H = \Delta U + \Delta n_g RT,$$

where $\Delta n_g$ is moles of gaseous products minus gaseous reactants. For solids and liquids the $PV$ change is negligible.

### Worked example 1

For $\text{N}_2(g) + 3\text{H}_2(g) \to 2\text{NH}_3(g)$, $\Delta H = -92.4$ kJ at 298 K. Find $\Delta U$.

$\Delta n_g = 2 - 4 = -2$. $\Delta U = \Delta H - \Delta n_g RT = -92.4 + 2(8.314)(298)/1000 = $ **−87.4 kJ**. Less heat is released at constant volume because at constant pressure the surroundings also do work on the shrinking gas.

### Hess's law and standard enthalpies

Since $H$ is a state function, the enthalpy change for a reaction is the same whatever route you take. This is **Hess's law**, and it lets you find enthalpies you cannot measure directly.

```figure Carbon burning straight to CO₂ releases 393.5 kJ. Burning to CO and then to CO₂ must release the same total, so the hard-to-measure step to CO is −110.5 kJ.
<svg viewBox="0 0 560 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Energy level diagram: carbon and oxygen at zero, carbon monoxide at minus 110.5 kilojoules, carbon dioxide at minus 393.5 kilojoules; the direct and two-step routes give the same total">
<rect width="560" height="300" fill="#f7f8fe"/>
<defs><marker id="ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="context-stroke"/></marker></defs>
<g font-family="sans-serif" font-size="14" fill="#1b2160">
<line x1="60" y1="50.0" x2="300" y2="50.0" stroke="#1b2160" stroke-width="3"/>
<line x1="300" y1="106.2" x2="520" y2="106.2" stroke="#1b2160" stroke-width="3"/>
<line x1="60" y1="250.0" x2="520" y2="250.0" stroke="#1b2160" stroke-width="3"/>
<text x="70" y="42.0">C(graphite) + O₂(g), 0 kJ</text>
<text x="390" y="98.2">CO(g) + ½O₂(g)</text>
<text x="200" y="272.0">CO₂(g), −393.5 kJ</text>
<line x1="110" y1="54.0" x2="110" y2="246.0" stroke="#2a3bd1" stroke-width="2.5" marker-end="url(#ah)"/>
<text x="120" y="150.0" fill="#2a3bd1">ΔH = −393.5 kJ</text><text x="120" y="168.0" fill="#2a3bd1">(direct, measured)</text>
<line x1="250" y1="54.0" x2="310" y2="102.2" stroke="#e8553a" stroke-width="2.5" marker-end="url(#ah)"/>
<text x="315" y="72.1" fill="#e8553a">ΔH₁ = ? (hard to measure)</text>
<line x1="440" y1="110.2" x2="440" y2="246.0" stroke="#15803d" stroke-width="2.5" marker-end="url(#ah)"/>
<text x="450" y="178.1" fill="#15803d">−283.0 kJ</text>
<text x="280" y="290" text-anchor="middle" fill="#64748b">Same start, same finish: ΔH₁ = −393.5 − (−283.0) = −110.5 kJ</text>
</g>
</svg>
```

The **standard enthalpy of formation** $\Delta_f H^\circ$ is the enthalpy change to make one mole of a compound from its elements in their standard states (most stable form at 1 bar, usually 298 K). Elements in their standard states have $\Delta_f H^\circ = 0$ by definition (graphite, not diamond; O₂, not O₃). Then

$$\Delta_r H^\circ = \sum \Delta_f H^\circ(\text{products}) - \sum \Delta_f H^\circ(\text{reactants}).$$

With **bond enthalpies**, the sign flips because breaking bonds costs energy: $\Delta_r H \approx \sum(\text{bonds broken}) - \sum(\text{bonds formed})$, for gas-phase reactions only. For $\text{H}_2 + \text{Cl}_2 \to 2\text{HCl}$: $436 + 243 - 2(431) = -183$ kJ, close to the value $-184.6$ kJ from formation enthalpies. Bond enthalpies are averages, so this method is approximate.

Other named enthalpies (combustion, atomisation, neutralisation, solution, lattice) all follow the same rules. Strong acid with strong base always gives about $-57.1$ kJ per mole of water, because the reaction is just $\text{H}^+ + \text{OH}^- \to \text{H}_2\text{O}$; a weak acid gives less, because some energy goes into ionising it.

## Entropy and Gibbs energy

### Why energy alone does not decide

Ice melts at room temperature although melting **absorbs** heat. So a falling enthalpy is not the whole story. The other ingredient is **entropy** $S$, a measure of how many ways the energy and particles can be arranged. Gases have more entropy than liquids, liquids more than solids, and mixing raises entropy.

For a reversible change at temperature $T$, $\Delta S = q_{rev}/T$. Boiling water: $\Delta S = 40.7\text{ kJ}/373\text{ K} = 109$ J/K per mole. The **second law**: for any spontaneous change, the total entropy of system plus surroundings increases. The **third law**: a perfect crystal at 0 K has zero entropy, which is why tables can list absolute entropies $S^\circ$.

### The Gibbs energy

Keeping track of the surroundings is awkward, so we fold them in. At constant temperature and pressure the surroundings' entropy change is $-\Delta H/T$, and the total entropy rises exactly when

$$\Delta G = \Delta H - T\Delta S < 0.$$

> $\Delta G < 0$: spontaneous. $\Delta G > 0$: not spontaneous (the reverse is). $\Delta G = 0$: at equilibrium.

```figure ΔG = ΔH − TΔS is a straight line in T. Its slope is −ΔS and its value at T = 0 is ΔH, so the signs of ΔH and ΔS decide whether, and at what temperature, it dips below zero.
<svg viewBox="0 0 560 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Gibbs energy change against temperature for the four combinations of signs of enthalpy and entropy change; lines that cross zero change from non-spontaneous to spontaneous or back">
<rect width="560" height="280" fill="#f7f8fe"/>
<g font-family="sans-serif" font-size="13" fill="#1b2160">
<rect x="80" y="150.0" width="440" height="71.5" fill="#15803d" fill-opacity="0.07"/>
<line x1="80" y1="150.0" x2="520" y2="150.0" stroke="#1b2160" stroke-width="1.5"/><line x1="80" y1="45.5" x2="80" y2="221.5" stroke="#1b2160" stroke-width="1.5"/>
<text x="524" y="154.0">T</text><text x="74" y="39.5" text-anchor="end">ΔG</text>
<text x="86" y="216.0" fill="#15803d">ΔG &lt; 0: spontaneous</text>
<text x="226.7" y="166.0" text-anchor="middle">500 K</text>
<text x="373.3" y="166.0" text-anchor="middle">1000 K</text>
<text x="520.0" y="166.0" text-anchor="middle">1500 K</text>
<polyline points="80.0,177.5 520.0,218.8" fill="none" stroke="#15803d" stroke-width="2.5"/>
<polyline points="80.0,122.5 520.0,81.2" fill="none" stroke="#e8553a" stroke-width="2.5"/>
<polyline points="80.0,205.0 520.0,81.2" fill="none" stroke="#2a3bd1" stroke-width="2.5"/>
<circle cx="275.6" cy="150.0" r="4" fill="#2a3bd1"/>
<polyline points="80.0,52.1 520.0,184.1" fill="none" stroke="#7c3aed" stroke-width="2.5"/>
<circle cx="406.3" cy="150.0" r="4" fill="#7c3aed"/>
<line x1="250" y1="14" x2="272" y2="14" stroke="#15803d" stroke-width="2.5"/><text x="278" y="18" fill="#15803d">ΔH < 0, ΔS > 0: always spontaneous</text>
<line x1="250" y1="31" x2="272" y2="31" stroke="#e8553a" stroke-width="2.5"/><text x="278" y="35" fill="#e8553a">ΔH > 0, ΔS < 0: never</text>
<line x1="250" y1="48" x2="272" y2="48" stroke="#2a3bd1" stroke-width="2.5"/><text x="278" y="52" fill="#2a3bd1">ΔH < 0, ΔS < 0: below 667 K</text>
<line x1="250" y1="65" x2="272" y2="65" stroke="#7c3aed" stroke-width="2.5"/><text x="278" y="69" fill="#7c3aed">ΔH > 0, ΔS > 0: above 1112 K (CaCO₃)</text>
<text x="80" y="268" fill="#64748b">Illustrative values; the purple line uses ΔH = +178 kJ, ΔS = +160 J/K.</text>
</g>
</svg>
```

### Worked example 2

For $\text{CaCO}_3(s) \to \text{CaO}(s) + \text{CO}_2(g)$, $\Delta H^\circ = +178$ kJ and $\Delta S^\circ = +160$ J/K. Above what temperature does it become spontaneous (standard conditions, assuming both stay roughly constant)?

Set $\Delta G^\circ = 0$: $T = 178\,000/160 = $ **1112 K** (about 840 °C). That is why limestone is roasted in very hot kilns. Note the units: change kJ to J or J/K to kJ/K before dividing.

## Chemical equilibrium

### Dynamic balance and the law of mass action

In a closed flask, $\text{H}_2 + \text{I}_2 \rightleftharpoons 2\text{HI}$ never quite finishes. Forward and backward reactions both continue, and at equilibrium their rates are equal, so the concentrations stop changing. For $a\text{A} + b\text{B} \rightleftharpoons c\text{C} + d\text{D}$,

$$K_c = \frac{[\text{C}]^c[\text{D}]^d}{[\text{A}]^a[\text{B}]^b}, \qquad K_p = \frac{p_C^c\,p_D^d}{p_A^a\,p_B^b}, \qquad K_p = K_c(RT)^{\Delta n_g}.$$

Pure solids and pure liquids are left out (their "concentration" is constant). Use $R = 0.0821$ L atm mol⁻¹ K⁻¹ with pressures in atm, or 0.0831 L bar mol⁻¹ K⁻¹ with bar.

Rules that save time: reversing a reaction inverts $K$; multiplying the equation by $n$ raises $K$ to the power $n$; adding reactions multiplies their $K$s.

### Which way will it go?

Plug the **current** concentrations into the same expression to get the **reaction quotient** $Q$. If $Q < K$, the reaction moves forward; if $Q > K$, backward; if $Q = K$, it is at equilibrium. Thermodynamics ties this neatly together:

$$\Delta G = \Delta G^\circ + RT\ln Q, \qquad \Delta G^\circ = -RT\ln K.$$

A large negative $\Delta G^\circ$ means a huge $K$. For ammonia synthesis, $\Delta G^\circ \approx -32.9$ kJ at 298 K, so $K = e^{32\,900/(8.314 \times 298)} \approx 5.8\times10^5$. (NCERT notes that $K$ from $\Delta G^\circ$ is dimensionless, because it uses activities; textbook $K_c$ and $K_p$ values usually carry units.)

### Worked example 3 (ICE table)

1.0 mol each of H₂ and I₂ are put in a 1.0 L flask. Suppose $K_c = 64$ at that temperature. Find the equilibrium concentrations.

| | H₂ | I₂ | 2HI |
|---|---|---|---|
| Initial | 1.0 | 1.0 | 0 |
| Change | $-x$ | $-x$ | $+2x$ |
| Equilibrium | $1 - x$ | $1 - x$ | $2x$ |

$\dfrac{(2x)^2}{(1-x)^2} = 64$, so $\dfrac{2x}{1-x} = 8$ and $x = 0.8$. **[H₂] = [I₂] = 0.2 M, [HI] = 1.6 M.** Taking the square root works only because the expression is a perfect square; otherwise solve the quadratic.

### Worked example 4 (degree of dissociation)

$\text{PCl}_5 \rightleftharpoons \text{PCl}_3 + \text{Cl}_2$ has $K_p = 1.8$ atm at some temperature. Find the fraction dissociated at a total pressure of 1 atm.

Start with 1 mol; at equilibrium there are $1-\alpha$, $\alpha$, $\alpha$, total $1 + \alpha$. Partial pressures are mole fractions times $P$, so

$$K_p = \frac{\alpha^2 P}{1 - \alpha^2} \quad\Rightarrow\quad \alpha = \sqrt{\frac{K_p}{K_p + P}} = \sqrt{\frac{1.8}{2.8}} = 0.80.$$

**80% dissociated.** Raising $P$ lowers $\alpha$, exactly as Le Chatelier predicts.

### Le Chatelier's principle

If a system at equilibrium is disturbed, it shifts so as to partly undo the disturbance.

| Change | Effect | Changes $K$? |
|---|---|---|
| Add a reactant | shifts forward | no |
| Raise pressure (by squeezing) | shifts towards fewer gas moles | no |
| Add inert gas at constant volume | no shift | no |
| Add inert gas at constant pressure | shifts towards more gas moles | no |
| Raise temperature | shifts in the endothermic direction | **yes** |
| Add a catalyst | no shift; equilibrium reached sooner | no |

Only temperature changes $K$. For the Haber process (exothermic, 4 gas moles to 2), high pressure and low temperature favour ammonia, but low temperature makes it too slow, so industry compromises at about 700 K and 200 atm with an iron catalyst.

## Ionic equilibrium: acids, bases and pH

### Definitions

Arrhenius acids give H⁺ in water; **Brønsted–Lowry** acids donate protons and bases accept them, so each acid has a **conjugate base** (strong acid, very weak conjugate base); **Lewis** acids accept electron pairs (BF₃, AlCl₃, metal ions). Water ionises slightly: $K_w = [\text{H}^+][\text{OH}^-] = 1.0\times10^{-14}$ at 298 K, so $\text{pH} + \text{pOH} = 14$ there. $K_w$ rises with temperature: neutral water at 100 °C has pH close to 6.1 and is still neutral, because $[\text{H}^+] = [\text{OH}^-]$.

### Weak acids

For a weak acid HA at concentration $C$ with small degree of ionisation $\alpha$ (Ostwald's dilution law):

$$K_a = \frac{C\alpha^2}{1 - \alpha} \approx C\alpha^2, \qquad [\text{H}^+] = \sqrt{K_aC}, \qquad \text{pH} = \tfrac12(\text{p}K_a - \log C).$$

Check that $\alpha$ comes out below about 5%; if not, solve the quadratic. For a conjugate pair, $K_aK_b = K_w$.

### Worked example 5

Find the pH of 0.10 M acetic acid ($K_a = 1.8\times10^{-5}$) and its degree of ionisation.

$[\text{H}^+] = \sqrt{1.8\times10^{-5} \times 0.10} = 1.34\times10^{-3}$ M, so **pH = 2.87** and $\alpha = 1.34\%$. The approximation holds.

### Buffers and salt hydrolysis

A **buffer** is a weak acid with its salt (or a weak base with its salt). It resists pH change because added H⁺ is mopped up by A⁻ and added OH⁻ by HA. The **Henderson–Hasselbalch equation**:

$$\text{pH} = \text{p}K_a + \log\frac{[\text{salt}]}{[\text{acid}]}.$$

A buffer works best within about one pH unit of $\text{p}K_a$, which is where its titration curve is flattest.

```figure Adding sodium hydroxide to acetic acid. In the shaded region the mixture is a buffer and the pH barely moves; half-way to equivalence pH equals pKa; at equivalence the solution is sodium acetate, which is basic.
<svg viewBox="0 0 560 310" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Titration curve of 25 millilitres of 0.1 molar acetic acid with 0.1 molar sodium hydroxide: a gentle buffer region, pH equal to pKa at half neutralisation, and a jump around the equivalence point near pH 8.7">
<rect width="560" height="310" fill="#f7f8fe"/>
<g font-family="sans-serif" font-size="13" fill="#1b2160">
<rect x="124.0" y="30" width="132.0" height="240" fill="#b7791f" fill-opacity="0.08"/>
<text x="190.0" y="46" text-anchor="middle" fill="#b7791f">buffer region</text>
<line x1="80" y1="270" x2="520" y2="270" stroke="#1b2160" stroke-width="1.5"/><line x1="80" y1="270" x2="80" y2="28" stroke="#1b2160" stroke-width="1.5"/>
<text x="72" y="274.0" text-anchor="end">0</text>
<text x="72" y="239.7" text-anchor="end">2</text>
<text x="72" y="205.4" text-anchor="end">4</text>
<text x="72" y="171.1" text-anchor="end">6</text>
<text x="72" y="136.9" text-anchor="end">8</text>
<text x="72" y="102.6" text-anchor="end">10</text>
<text x="72" y="68.3" text-anchor="end">12</text>
<text x="72" y="34.0" text-anchor="end">14</text>
<text x="80.0" y="288" text-anchor="middle">0</text>
<text x="168.0" y="288" text-anchor="middle">10</text>
<text x="256.0" y="288" text-anchor="middle">20</text>
<text x="344.0" y="288" text-anchor="middle">30</text>
<text x="432.0" y="288" text-anchor="middle">40</text>
<text x="520.0" y="288" text-anchor="middle">50</text>
<text x="300" y="305" text-anchor="middle">volume of NaOH added (mL)</text><text x="20" y="150" transform="rotate(-90 20 150)" text-anchor="middle">pH</text>
<polyline points="80.0,220.7 84.4,215.4 88.8,211.6 93.2,208.8 97.6,206.6 102.0,204.9 106.4,203.4 110.8,202.1 115.2,200.9 119.6,199.9 124.0,198.9 128.4,198.1 132.8,197.2 137.2,196.4 141.6,195.7 146.0,195.0 150.4,194.3 154.8,193.6 159.2,192.9 163.6,192.3 168.0,191.7 172.4,191.1 176.8,190.4 181.2,189.8 185.6,189.2 190.0,188.7 194.4,188.1 198.8,187.5 203.2,186.9 207.6,186.3 212.0,185.6 216.4,185.0 220.8,184.4 225.2,183.7 229.6,183.0 234.0,182.3 238.4,181.6 242.8,180.9 247.2,180.1 251.6,179.2 256.0,178.3 260.4,177.4 264.8,176.3 269.2,175.1 273.6,173.8 278.0,172.3 282.4,170.5 286.8,168.2 291.2,165.0 291.2,165.0 291.6,164.6 292.1,164.2 292.5,163.7 293.0,163.3 293.4,162.8 293.8,162.3 294.3,161.7 294.7,161.1 295.2,160.4 295.6,159.7 296.0,158.9 296.5,158.0 296.9,157.0 297.4,155.8 297.8,154.4 298.2,152.8 298.7,150.6 299.1,147.6 299.6,142.4 300.0,120.5 300.4,98.6 300.9,93.4 301.3,90.4 301.8,88.3 302.2,86.6 302.6,85.3 303.1,84.1 303.5,83.1 304.0,82.3 304.4,81.5 304.8,80.8 305.3,80.2 305.7,79.6 306.2,79.0 306.6,78.5 307.0,78.0 307.5,77.6 307.9,77.2 308.4,76.8 308.8,76.4 308.8,76.4 313.2,73.5 317.6,71.4 322.0,69.8 326.4,68.5 330.8,67.4 335.2,66.5 339.6,65.7 344.0,65.0 348.4,64.4 352.8,63.8 357.2,63.2 361.6,62.8 366.0,62.3 370.4,61.9 374.8,61.5 379.2,61.1 383.6,60.8 388.0,60.5 392.4,60.2 396.8,59.9 401.2,59.6 405.6,59.4 410.0,59.1 414.4,58.9 418.8,58.7 423.2,58.5 427.6,58.3 432.0,58.1 436.4,57.9 440.8,57.7 445.2,57.5 449.6,57.4 454.0,57.2 458.4,57.0 462.8,56.9 467.2,56.7 471.6,56.6 476.0,56.5 480.4,56.3 484.8,56.2 489.2,56.1 493.6,56.0 498.0,55.9 502.4,55.7 506.8,55.6 511.2,55.5 515.6,55.4 520.0,55.3" fill="none" stroke="#2a3bd1" stroke-width="2.5"/>
<circle cx="190.0" cy="188.7" r="4.5" fill="#e8553a"/><text x="198.0" y="208.7" fill="#e8553a">half-way: pH = pKa = 4.74</text>
<circle cx="300.0" cy="120.5" r="4.5" fill="#15803d"/><text x="310.0" y="124.5" fill="#15803d">equivalence, pH ≈ 8.7</text>
</g>
</svg>
```

Salts of weak partners **hydrolyse**:

| Salt of | Solution | pH (298 K) |
|---|---|---|
| strong acid, strong base (NaCl) | neutral | 7 |
| weak acid, strong base (CH₃COONa) | basic | $7 + \tfrac12(\text{p}K_a + \log C)$ |
| strong acid, weak base (NH₄Cl) | acidic | $7 - \tfrac12(\text{p}K_b + \log C)$ |
| weak acid, weak base (CH₃COONH₄) | depends | $7 + \tfrac12(\text{p}K_a - \text{p}K_b)$, independent of $C$ |

For the titration in the figure, the solution at equivalence is 0.05 M sodium acetate: $7 + \tfrac12(4.74 + \log 0.05) = 8.72$, matching the computed curve. Phenolphthalein (colour change about pH 8.2 to 10) is the right indicator; methyl orange (3.1 to 4.4) would change far too early.

### Worked example 6

Find the pH of a solution 0.10 M in acetic acid and 0.20 M in sodium acetate ($\text{p}K_a = 4.74$).

$\text{pH} = 4.74 + \log(0.20/0.10) = 4.74 + 0.30 = $ **5.05**.

## Solubility product

A sparingly soluble salt in contact with its saturated solution is at equilibrium: for $\text{A}_x\text{B}_y(s) \rightleftharpoons x\text{A}^{y+} + y\text{B}^{x-}$,

$$K_{sp} = [\text{A}^{y+}]^x[\text{B}^{x-}]^y = x^x y^y s^{x+y},$$

where $s$ is the molar solubility. So AgCl ($K_{sp} = 1.8\times10^{-10}$) has $s = \sqrt{K_{sp}} = 1.34\times10^{-5}$ M, while an $\text{AB}_2$ salt has $K_{sp} = 4s^3$.

**Common-ion effect**: adding an ion already in the equilibrium pushes it back and lowers the solubility. In 0.10 M NaCl, AgCl's solubility falls to $1.8\times10^{-10}/0.10 = 1.8\times10^{-9}$ M, about 7500 times less. **Precipitation** happens when the ionic product (the same expression with actual concentrations) exceeds $K_{sp}$. This is the basis of the group separations in salt analysis, where H₂S is added in acid (low S²⁻, only the least soluble sulphides of group II come down) or in ammonia (high S²⁻, group IV sulphides come down too).

### Worked example 7 (JEE level)

Equal volumes of $2\times10^{-4}$ M AgNO₃ and $2\times10^{-4}$ M NaCl are mixed. Does AgCl precipitate?

After mixing, each concentration halves to $1\times10^{-4}$ M. Ionic product $= 10^{-8}$, which is greater than $1.8\times10^{-10}$, so **yes, AgCl precipitates**. Forgetting to halve is the classic slip; here it would not change the verdict, but it often does.

## Shortcuts and traps

> Only temperature changes an equilibrium constant. Everything else only moves the position.

- **Sign conventions**: chemistry's $w$ is work done **on** the system. A gas expanding does negative work in this convention.
- **Units in $\Delta G = \Delta H - T\Delta S$**: $\Delta H$ is usually in kJ and $\Delta S$ in J/K.
- **$\Delta n_g$ counts gases only**, in both $\Delta H = \Delta U + \Delta n_gRT$ and $K_p = K_c(RT)^{\Delta n_g}$.
- **Standard state means 1 bar** (NCERT and IUPAC), not "room conditions" in general.
- **Catalysts** speed both directions equally and leave $K$ and $\Delta G^\circ$ untouched.
- **Very dilute strong acid**: $10^{-8}$ M HCl does not have pH 8. Water's own H⁺ dominates; solving $[\text{H}^+]^2 - 10^{-8}[\text{H}^+] - 10^{-14} = 0$ gives pH 6.98.
- **At half-neutralisation** of a weak acid, pH = p$K_a$. Exams love this.
- **WA–WB salts** have pH independent of concentration.
- **Comparing solubilities via $K_{sp}$** works only for salts of the same type (both AB, or both AB₂). AB₂ with a smaller $K_{sp}$ can still be more soluble than an AB salt.
- **Mixing solutions dilutes them** before you form $Q$ or the ionic product.

## Test yourself

<details><summary>1. For a reaction, delta H is minus 40 kJ and delta S is minus 100 J per K. Up to what temperature is it spontaneous?</summary>

$\Delta G < 0$ while $T < \Delta H/\Delta S = 40\,000/100 = $ **400 K**.
</details>

<details><summary>2. The equilibrium constant for A going to B is 10 at 300 K. What is the standard Gibbs energy change?</summary>

$\Delta G^\circ = -RT\ln K = -8.314 \times 300 \times 2.303 = $ **−5.74 kJ/mol**.
</details>

<details><summary>3. For N2O4 forming 2NO2, Kc is 0.0046 mol per litre at 298 K. What is Kp in atm?</summary>

$\Delta n_g = 1$: $K_p = K_c RT = 0.0046 \times 0.0821 \times 298 = $ **0.113 atm**.
</details>

<details><summary>4. How does adding argon at constant pressure affect the equilibrium N2 plus 3H2 forming 2NH3?</summary>

The volume grows, so partial pressures of all reacting gases fall. The system shifts towards **more gas moles**, i.e. backwards: less ammonia. $K_p$ does not change.
</details>

<details><summary>5. What is the pH of 0.01 M ammonium chloride if the pKb of ammonia is 4.74?</summary>

$\text{pH} = 7 - \tfrac12(4.74 + \log 0.01) = 7 - \tfrac12(2.74) = $ **5.63**.
</details>

<details><summary>6. A salt of type AB2 has a solubility product of 4.0 times 10 to the power minus 12. What is its molar solubility?</summary>

$4s^3 = 4.0\times10^{-12}$, so $s^3 = 10^{-12}$ and $s = $ **$1.0\times10^{-4}$ M**.
</details>

<details><summary>7. In what ratio should sodium acetate and acetic acid be mixed to make a buffer of pH 5.74, taking pKa as 4.74?</summary>

$\log([\text{salt}]/[\text{acid}]) = 1$, so salt : acid = **10 : 1**.
</details>

<details><summary>8. Which has the larger magnitude, delta H or delta U, for the combustion of methane to carbon dioxide and liquid water, and why?</summary>

$\text{CH}_4(g) + 2\text{O}_2(g) \to \text{CO}_2(g) + 2\text{H}_2\text{O}(l)$: $\Delta n_g = 1 - 3 = -2$, so $\Delta H = \Delta U - 2RT$. Both are negative, so **$\Delta H$ is larger in magnitude** (more negative) by about 5 kJ at 298 K: the atmosphere does work on the shrinking gas and that energy also leaves as heat.
</details>
