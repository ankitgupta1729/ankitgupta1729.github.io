---
slug: plant-physiology
title: Plant physiology: photosynthesis, respiration, growth and hormones
subject: Biology
unit: Living things and how they work
exams: neet, iiser-nest
level: Class 11 to NEET level
summary: How a leaf turns light into sugar (the light reactions, the Z scheme, chemiosmosis, the Calvin cycle, C4 plants and photorespiration), how plants and other organisms get energy back out (glycolysis, fermentation, the Krebs cycle, the electron transport chain, ATP counts and respiratory quotient), and how plants grow and what the five main plant hormones do.
refs:
  - NCERT Biology Class 11, Chapters 11 to 13 (Photosynthesis, Respiration, Plant Growth and Development) | https://ncert.nic.in/textbook.php?kebo1=0-19
  - OpenStax Biology 2e, Chapter 8: Photosynthesis | https://openstax.org/books/biology-2e/pages/8-introduction
  - OpenStax Biology 2e, Chapter 7: Cellular Respiration | https://openstax.org/books/biology-2e/pages/7-introduction
  - Wikipedia: Plant hormone | https://en.wikipedia.org/wiki/Plant_hormone
sims:
  - cell | Chloroplasts and mitochondria inside a cell in 3D
---

## Where does a tree's mass come from?

A mango tree weighs tonnes, yet the soil around it barely drops. Jan Baptista van Helmont noticed this in the 1600s with a willow in a pot: the tree gained about 74 kg while the soil lost about 60 g. He concluded the mass came from water. He was half right. Most of a plant's dry mass is carbon, and that carbon comes from the **air**: carbon dioxide, fixed into sugar using the energy of light. Water supplies the hydrogen, and its oxygen is the oxygen we breathe.

$$6\,\text{CO}_2 + 12\,\text{H}_2\text{O} \xrightarrow{\text{light, chlorophyll}} \text{C}_6\text{H}_{12}\text{O}_6 + 6\,\text{O}_2 + 6\,\text{H}_2\text{O}$$

Twelve water molecules on the left and six on the right look odd, but they make a point: all the oxygen released comes from water, so twelve water molecules must be split to free six $\text{O}_2$.

This lesson follows that energy in (photosynthesis), back out (respiration) and into building the plant (growth and its hormones). It assumes the cell organelles from [cell structure and biomolecules](/lessons/cell-structure-and-biomolecules); the plant groups themselves are in [diversity of life](/lessons/diversity-of-life).

## Photosynthesis: the experiments that built the picture

- **Joseph Priestley (1770)**: a candle in a closed bell jar went out and a mouse died, but with a mint plant inside, both kept going. Plants restore what burning and breathing remove (he called it dephlogisticated air; we call it oxygen).
- **Jan Ingenhousz**: the restoring works only in **sunlight** and only by the **green parts**.
- **Julius von Sachs (1854)**: green parts make **glucose**, usually stored as **starch**, and chlorophyll sits in special bodies, the **chloroplasts**.
- **T. W. Engelmann**: he split light with a prism onto the green alga *Cladophora* with oxygen-loving bacteria around it. Bacteria crowded in **blue and red** light: the first **action spectrum**, matching the absorption of chlorophyll a and b.
- **Cornelius van Niel**: purple and green sulphur bacteria photosynthesise using $\text{H}_2\text{S}$ and release sulphur, not oxygen. So in green plants **the oxygen comes from water**, not from $\text{CO}_2$. His general equation: $2\text{H}_2\text{A} + \text{CO}_2 \to 2\text{A} + \text{CH}_2\text{O} + \text{H}_2\text{O}$.

### Where it happens

The chloroplast has stacks of membrane sacs (**grana**, made of thylakoids) in a fluid (**stroma**). The **light reactions** run on the thylakoid membranes; the **carbon fixation** (often called the dark reaction, though it runs in light and depends on the products of the light reaction) runs in the stroma.

Pigments, as separated by paper chromatography: **chlorophyll a** (bright or blue-green, the chief pigment), **chlorophyll b** (yellow-green), **xanthophylls** (yellow) and **carotenoids** (yellow to yellow-orange). The others are **accessory pigments**: they absorb wavelengths chlorophyll a misses and pass the energy on, and they protect chlorophyll a from photo-oxidation.

## The light reactions

Pigments are grouped into two **photosystems**, each a **light-harvesting complex** (an antenna of hundreds of pigment molecules) around a **reaction centre** of chlorophyll a:

- **PS I**: reaction centre absorbs best at 700 nm, called **P700**.
- **PS II**: reaction centre absorbs best at 680 nm, called **P680**.

They are named in order of discovery, not in the order electrons pass through them; electrons go through **PS II first**.

### The Z scheme

1. Light excites P680 in PS II. It loses an electron to a primary acceptor.
2. The electron passes downhill through an **electron transport chain** of carriers, including **cytochromes**, to PS I.
3. PS II refills its lost electrons by **splitting water**: $2\text{H}_2\text{O} \to 4\text{H}^+ + \text{O}_2 + 4e^-$. This is where oxygen comes from, and it happens on the **inner side** of the thylakoid membrane.
4. Light excites P700 in PS I; its electron goes to another acceptor and finally reduces **NADP⁺ to NADPH + H⁺**.

Drawn on a scale of electron energy, the path zig-zags like a letter Z lying on its side.

```figure The Z scheme. Two pushes by light (gold arrows) lift the electron; between them it runs downhill through cytochromes, and the energy released drives ATP synthesis. The dashed route is cyclic flow round PS I alone.
<svg viewBox="0 0 580 350" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="The Z scheme of the light reaction: electrons from water pass through photosystem II, an electron transport chain and photosystem I to NADP+, with a dashed cyclic route around photosystem I">
<rect width="580" height="350" fill="#f7f8fe"/>
<g font-family="sans-serif" font-size="14" fill="#1b2160"><line x1="52.0" y1="30.0" x2="52.0" y2="300.0" stroke="#64748b" stroke-width="1.2"/><text x="40.0" y="165.0" font-size="13" text-anchor="middle" fill="#64748b" transform="rotate(-90 40 165)">energy of electron  →</text><line x1="110.0" y1="244.1" x2="162.9" y2="272.1" stroke="#2a3bd1" stroke-width="2"/><polygon points="170.0,275.9 164.6,269.0 161.2,275.3" fill="#2a3bd1"/><line x1="170.0" y1="275.9" x2="170.0" y2="100.7" stroke="#b7791f" stroke-width="4"/><polygon points="170.0,92.7 166.4,100.7 173.6,100.7" fill="#b7791f"/><line x1="170.0" y1="92.7" x2="203.1" y2="112.7" stroke="#2a3bd1" stroke-width="2"/><polygon points="210.0,116.8 205.0,109.6 201.3,115.7" fill="#2a3bd1"/><line x1="210.0" y1="116.8" x2="244.9" y2="158.8" stroke="#2a3bd1" stroke-width="2"/><polygon points="250.0,165.0 247.7,156.5 242.1,161.1" fill="#2a3bd1"/><line x1="250.0" y1="165.0" x2="283.5" y2="189.2" stroke="#2a3bd1" stroke-width="2"/><polygon points="290.0,193.9 285.6,186.3 281.4,192.2" fill="#2a3bd1"/><line x1="290.0" y1="193.9" x2="322.1" y2="199.3" stroke="#2a3bd1" stroke-width="2"/><polygon points="330.0,200.7 322.7,195.8 321.5,202.9" fill="#2a3bd1"/><line x1="330.0" y1="200.7" x2="362.3" y2="209.2" stroke="#2a3bd1" stroke-width="2"/><polygon points="370.0,211.3 363.2,205.8 361.3,212.7" fill="#2a3bd1"/><line x1="370.0" y1="211.3" x2="370.0" y2="52.5" stroke="#b7791f" stroke-width="4"/><polygon points="370.0,44.5 366.4,52.5 373.6,52.5" fill="#b7791f"/><line x1="370.0" y1="44.5" x2="411.0" y2="114.7" stroke="#2a3bd1" stroke-width="2"/><polygon points="415.0,121.6 414.1,112.9 407.9,116.5" fill="#2a3bd1"/><line x1="415.0" y1="121.6" x2="462.2" y2="132.4" stroke="#2a3bd1" stroke-width="2"/><polygon points="470.0,134.1 463.0,128.9 461.4,135.9" fill="#2a3bd1"/><path d="M415.0,127.6 C395.0,241.6 350.0,203.9 298.0,191.9" fill="none" stroke="#7c3aed" stroke-width="2" stroke-dasharray="6 4"/><text x="419.0" y="226.6" font-size="13" text-anchor="start" fill="#7c3aed" font-weight="bold">cyclic route</text><text x="419.0" y="242.6" font-size="13" text-anchor="start" fill="#7c3aed">(ATP only)</text><text x="170.0" y="317.9" font-size="13" text-anchor="middle" fill="#2a3bd1">water split: 2H₂O → 4H⁺ + O₂ + 4e⁻</text><text x="104.0" y="236.1" font-size="13" text-anchor="middle" fill="#2a3bd1" font-weight="bold">H₂O</text><rect x="132.0" y="273.9" width="76.0" height="24.0" rx="4" fill="#fdf3dd" stroke="#b7791f" stroke-width="1.2"/><text x="170.0" y="290.9" font-size="13" text-anchor="middle" fill="#b7791f" font-weight="bold">PS II P680</text><rect x="332.0" y="209.3" width="76.0" height="24.0" rx="4" fill="#fdf3dd" stroke="#b7791f" stroke-width="1.2"/><text x="370.0" y="226.3" font-size="13" text-anchor="middle" fill="#b7791f" font-weight="bold">PS I P700</text><text x="160.0" y="184.3" font-size="13" text-anchor="end" fill="#b7791f" font-weight="bold">light</text><text x="360.0" y="127.9" font-size="13" text-anchor="end" fill="#b7791f" font-weight="bold">light</text><text x="170.0" y="82.7" font-size="13" text-anchor="middle" fill="#b7791f">excited</text><text x="295.0" y="233.9" font-size="13" text-anchor="middle" fill="#1b2160">cytochromes:</text><text x="295.0" y="249.9" font-size="13" text-anchor="middle" fill="#1b2160">H⁺ pumped,</text><text x="295.0" y="265.9" font-size="13" text-anchor="middle" fill="#e8553a" font-weight="bold">ATP made</text><text x="446.0" y="164.1" font-size="13" text-anchor="start" fill="#15803d" font-weight="bold">NADP⁺ → NADPH</text><text x="421.0" y="111.6" font-size="13" text-anchor="start" fill="#64748b">acceptor</text></g></svg>
```

### Non-cyclic and cyclic photophosphorylation

- **Non-cyclic**: both photosystems work in series, as above. Products: **ATP, NADPH and O₂**.
- **Cyclic**: only PS I works. The excited electron returns to the cytochromes instead of going to NADP⁺, so the products are **only ATP** (no NADPH, no O₂). It happens in the **stroma lamellae**, which have PS I but lack PS II and the NADP reductase enzyme. It can also run on light beyond 680 nm.

### Chemiosmosis: how the ATP is actually made

ATP synthesis needs a **proton gradient** across the thylakoid membrane, with more H⁺ inside (in the lumen) than outside (in the stroma). Three things build it:

1. Water is split **inside** the lumen, releasing H⁺ there.
2. As electrons pass through the carriers, H⁺ are carried from the stroma **into** the lumen.
3. NADP reductase on the stroma side uses H⁺ from the stroma to make NADPH, lowering H⁺ outside.

The H⁺ flow back out through the **ATP synthase**, which has two parts: $\text{CF}_0$, a channel in the membrane, and $\text{CF}_1$, which sticks into the stroma and makes ATP. The energy of the gradient turns into chemical energy in ATP, the same principle as in mitochondria (an echo of their shared bacterial ancestry, see [evolution](/lessons/evolution)).

## Fixing carbon: Calvin cycle, C4 plants and photorespiration

### The Calvin cycle (C3 pathway)

Melvin Calvin traced radioactive $^{14}\text{C}$ and found that the first stable product of fixation is a **3-carbon** acid, **3-phosphoglyceric acid (PGA)**. Plants that do this are **C3 plants**. The cycle has three stages:

1. **Carboxylation**: $\text{CO}_2$ joins the 5-carbon acceptor **ribulose bisphosphate (RuBP)**, catalysed by **RuBisCO** (RuBP carboxylase-oxygenase, the most abundant enzyme on Earth). Two PGA molecules form.
2. **Reduction**: PGA is reduced to sugar, using **2 ATP and 2 NADPH per CO₂** fixed.
3. **Regeneration** of RuBP, using **1 more ATP per CO₂**.

So each $\text{CO}_2$ costs **3 ATP and 2 NADPH**, and one glucose (6 carbons) needs **6 turns: 18 ATP and 12 NADPH**.

### Worked example 1 (Calvin cycle accounting)

How many turns, ATP and NADPH are needed to make one molecule of sucrose ($\text{C}_{12}\text{H}_{22}\text{O}_{11}$)?

Twelve carbons means **12 turns**, so **36 ATP and 24 NADPH**.

### Photorespiration

RuBisCO can bind $\text{O}_2$ as well as $\text{CO}_2$; it prefers $\text{CO}_2$, but the balance depends on their relative concentrations. When it binds oxygen, RuBP gives **one PGA and one phosphoglycolate**, a pathway that runs through the **chloroplast, peroxisome and mitochondrion**. No sugar, no ATP and no NADPH are made; instead ATP is used and $\text{CO}_2$ is released. This wasteful process is **photorespiration**. It is worse in hot, dry conditions, when stomata close and $\text{O}_2$ builds up in the leaf.

### The C4 pathway

Plants of dry tropical regions, like **maize, sugarcane, sorghum** and *Amaranthus*, have a work-around (the **Hatch and Slack pathway**):

1. In **mesophyll cells**, $\text{CO}_2$ is fixed onto the 3-carbon **phosphoenolpyruvate (PEP)** by **PEP carboxylase**, which has no affinity for $\text{O}_2$. The first product is the **4-carbon oxaloacetic acid (OAA)**, hence "C4".
2. OAA becomes other 4-carbon acids (malic or aspartic acid) that move into the **bundle sheath cells**.
3. There they release $\text{CO}_2$, and the 3-carbon remainder returns to regenerate PEP.
4. The released $\text{CO}_2$, now at high concentration, enters the ordinary **Calvin cycle**, which in C4 plants runs only in the bundle sheath.

The bundle sheath cells form a wreath round the veins (**Kranz anatomy**: large cells, many chloroplasts, thick walls impervious to gas exchange, no intercellular spaces). Because RuBisCO sits in a $\text{CO}_2$-rich space, **photorespiration is practically absent**, so C4 plants make more sugar at high temperature and light, though they spend extra ATP to regenerate PEP (about 5 ATP per $\text{CO}_2$ instead of 3, a figure from standard textbooks beyond NCERT).

| | C3 | C4 |
|---|---|---|
| First stable product | PGA (3C) | OAA (4C) |
| Primary $\text{CO}_2$ acceptor | RuBP (5C) | PEP (3C) |
| Calvin cycle in | mesophyll | bundle sheath |
| Photorespiration | present, significant | negligible |
| Optimum temperature | lower | higher |
| Examples | wheat, rice, most trees | maize, sugarcane, sorghum |

### Factors and the law of limiting factors

**Blackman (1905)**: if a chemical process depends on several factors, its rate is set by the one nearest its minimum value, the **limiting factor**.

```figure Rate of photosynthesis against light at two carbon dioxide levels. At low light, light limits; on each plateau, CO2 does. Raising the limiting factor, not the others, raises the rate.
<svg viewBox="0 0 560 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Rate of photosynthesis against light intensity at low and high carbon dioxide; each curve rises then levels off where carbon dioxide becomes the limiting factor">
<rect width="560" height="300" fill="#f7f8fe"/>
<g font-family="sans-serif" font-size="14" fill="#1b2160"><line x1="70.0" y1="240.0" x2="420.0" y2="240.0" stroke="#1b2160" stroke-width="1.5"/><line x1="70.0" y1="30.0" x2="70.0" y2="240.0" stroke="#1b2160" stroke-width="1.5"/><polyline points="70.0,240.0 73.5,230.1 77.0,221.1 80.5,213.0 84.0,205.6 87.5,198.9 91.0,192.8 94.5,187.1 98.0,181.8 101.5,177.0 105.0,172.5 108.5,168.3 112.0,164.4 115.5,160.7 119.0,157.3 122.5,154.1 126.0,151.1 129.5,148.2 133.0,145.5 136.5,142.9 140.0,140.5 143.5,138.2 147.0,136.1 150.5,134.0 154.0,132.0 157.5,130.1 161.0,128.3 164.5,126.6 168.0,125.0 171.5,123.4 175.0,121.9 178.5,120.4 182.0,119.0 185.5,117.7 189.0,116.4 192.5,115.2 196.0,114.0 199.5,112.9 203.0,111.8 206.5,110.7 210.0,109.7 213.5,108.7 217.0,107.7 220.5,106.8 224.0,105.9 227.5,105.0 231.0,104.2 234.5,103.3 238.0,102.5 241.5,101.8 245.0,101.0 248.5,100.3 252.0,99.6 255.5,98.9 259.0,98.2 262.5,97.6 266.0,97.0 269.5,96.4 273.0,95.8 276.5,95.2 280.0,94.6 283.5,94.1 287.0,93.5 290.5,93.0 294.0,92.5 297.5,92.0 301.0,91.5 304.5,91.0 308.0,90.6 311.5,90.1 315.0,89.7 318.5,89.2 322.0,88.8 325.5,88.4 329.0,88.0 332.5,87.6 336.0,87.2 339.5,86.8 343.0,86.4 346.5,86.1 350.0,85.7 353.5,85.4 357.0,85.0 360.5,84.7 364.0,84.4 367.5,84.0 371.0,83.7 374.5,83.4 378.0,83.1 381.5,82.8 385.0,82.5 388.5,82.2 392.0,81.9 395.5,81.6 399.0,81.4 402.5,81.1 406.0,80.8 409.5,80.6 413.0,80.3 416.5,80.1 420.0,79.8" fill="none" stroke="#15803d" stroke-width="2.5"/><polyline points="70.0,240.0 73.5,231.9 77.0,225.0 80.5,219.0 84.0,213.8 87.5,209.1 91.0,205.0 94.5,201.3 98.0,198.0 101.5,195.0 105.0,192.3 108.5,189.8 112.0,187.5 115.5,185.4 119.0,183.5 122.5,181.7 126.0,180.0 129.5,178.4 133.0,177.0 136.5,175.6 140.0,174.4 143.5,173.2 147.0,172.1 150.5,171.0 154.0,170.0 157.5,169.1 161.0,168.2 164.5,167.3 168.0,166.5 171.5,165.7 175.0,165.0 178.5,164.3 182.0,163.6 185.5,163.0 189.0,162.4 192.5,161.8 196.0,161.2 199.5,160.7 203.0,160.2 206.5,159.7 210.0,159.2 213.5,158.8 217.0,158.3 220.5,157.9 224.0,157.5 227.5,157.1 231.0,156.7 234.5,156.4 238.0,156.0 241.5,155.7 245.0,155.3 248.5,155.0 252.0,154.7 255.5,154.4 259.0,154.1 262.5,153.8 266.0,153.5 269.5,153.3 273.0,153.0 276.5,152.7 280.0,152.5 283.5,152.3 287.0,152.0 290.5,151.8 294.0,151.6 297.5,151.4 301.0,151.2 304.5,150.9 308.0,150.8 311.5,150.6 315.0,150.4 318.5,150.2 322.0,150.0 325.5,149.8 329.0,149.7 332.5,149.5 336.0,149.3 339.5,149.2 343.0,149.0 346.5,148.8 350.0,148.7 353.5,148.5 357.0,148.4 360.5,148.3 364.0,148.1 367.5,148.0 371.0,147.9 374.5,147.7 378.0,147.6 381.5,147.5 385.0,147.4 388.5,147.2 392.0,147.1 395.5,147.0 399.0,146.9 402.5,146.8 406.0,146.7 409.5,146.6 413.0,146.5 416.5,146.4 420.0,146.2" fill="none" stroke="#2a3bd1" stroke-width="2.5"/><text x="245.0" y="275.0" font-size="13" text-anchor="middle" fill="#1b2160">light intensity  →</text><text x="28.0" y="135.0" font-size="13" text-anchor="middle" fill="#1b2160" transform="rotate(-90 28 135)">rate of photosynthesis</text><text x="426.0" y="84.8" font-size="14" text-anchor="start" fill="#15803d" font-weight="bold">high CO₂</text><text x="426.0" y="151.2" font-size="14" text-anchor="start" fill="#2a3bd1" font-weight="bold">low CO₂</text><rect x="70.0" y="30.0" width="42.0" height="210" fill="#b7791f" opacity="0.10"/><text x="91.0" y="44.7" font-size="13" text-anchor="middle" fill="#b7791f" font-weight="bold">light</text><text x="91.0" y="59.4" font-size="13" text-anchor="middle" fill="#b7791f" font-weight="bold">limits</text><text x="287.0" y="185.4" font-size="13" text-anchor="middle" fill="#2a3bd1">plateau: CO₂ limits,</text><text x="287.0" y="200.1" font-size="13" text-anchor="middle" fill="#2a3bd1">more light does nothing</text><text x="210.0" y="61.5" font-size="13" text-anchor="middle" fill="#15803d">raise CO₂ and the</text><text x="210.0" y="76.2" font-size="13" text-anchor="middle" fill="#15803d">plateau rises</text></g></svg>
```

- **Light**: rate rises with intensity at low light, but leaves saturate at about **10% of full sunlight**, so light is rarely limiting outdoors except in shade or dense canopies. Very high light breaks down chlorophyll.
- **Carbon dioxide**: the main limiting factor in nature. It is about **0.04%** of air (NCERT gives 0.03 to 0.04%; about 420 ppm in the mid-2020s). C4 plants saturate at around 360 ppm; C3 plants respond to higher levels, which is why greenhouse growers of **tomatoes and bell peppers** enrich the air with $\text{CO}_2$.
- **Temperature**: the dark reactions are enzyme-driven and temperature sensitive; C4 plants have higher optima.
- **Water**: shortage closes stomata and wilts leaves, reducing $\text{CO}_2$ entry and leaf area; it acts more through the plant than directly.

### Worked example 2 (photons per glucose)

Each electron that goes from water to NADP⁺ is lifted twice by light, once at each photosystem. How many photons are needed per $\text{O}_2$ released and per glucose?

One $\text{O}_2$ needs 2 water molecules split, releasing 4 electrons. Each needs 2 photons, so **8 photons per O₂**. One glucose releases 6 $\text{O}_2$: **48 photons**. (This "quantum requirement" of about 8 to 10 photons per $\text{O}_2$ is what experiments find.)

## Respiration: getting the energy back

All living cells, plant cells included, break down food to release energy. In aerobic respiration:

$$\text{C}_6\text{H}_{12}\text{O}_6 + 6\,\text{O}_2 \to 6\,\text{CO}_2 + 6\,\text{H}_2\text{O} + \text{energy}$$

The energy is released in many small steps and trapped as **ATP**, the cell's energy currency. Plants have no special breathing organs: every part exchanges gases by diffusion, and the oxygen made in photosynthesis is available inside leaves.

### Glycolysis

In the **cytoplasm** of all cells (the **EMP pathway**, after Embden, Meyerhof and Parnas). One glucose becomes **two pyruvic acid** molecules. Two ATP are used early (hexokinase and phosphofructokinase steps), four are made later, so the **net gain is 2 ATP and 2 NADH** per glucose. No oxygen is needed.

### What happens to pyruvate

- **Lactic acid fermentation**: in muscle short of oxygen and in some bacteria, pyruvate becomes **lactic acid** (lactate dehydrogenase), regenerating NAD⁺.
- **Alcoholic fermentation**: in yeast, pyruvate becomes **ethanol and CO₂** (pyruvic acid decarboxylase, then alcohol dehydrogenase). Yeasts poison themselves when the alcohol reaches about 13%.
- In both, only the **2 ATP of glycolysis** are gained: less than 7% of the energy in glucose.
- **Aerobic respiration**: pyruvate enters the mitochondrion.

### Link reaction and the Krebs cycle

In the **mitochondrial matrix**, pyruvate dehydrogenase converts pyruvate to **acetyl CoA**, releasing $\text{CO}_2$ and making NADH. Acetyl CoA (2C) joins **oxaloacetic acid** (4C) to form **citric acid** (6C), which is taken back to OAA through a cycle (Hans Krebs, the **TCA** or **citric acid cycle**). Per turn of the cycle:

- 2 $\text{CO}_2$ released,
- **3 NADH, 1 FADH₂** and **1 GTP** (equivalent to one ATP) made.

One glucose gives two pyruvates, so two link reactions and **two turns** of the cycle.

### The electron transport system

On the **inner mitochondrial membrane**, NADH and $\text{FADH}_2$ hand their electrons to a chain of complexes: complex I (NADH dehydrogenase), complex II (succinate dehydrogenase, which takes electrons from $\text{FADH}_2$), ubiquinone, complex III (cytochrome $bc_1$), cytochrome c, and complex IV (cytochrome c oxidase, with cytochromes a and a₃ and copper centres). **Oxygen is the final electron acceptor**, forming water. The energy pumps protons into the space between the membranes, and they flow back through **complex V, the ATP synthase** ($\text{F}_0$ in the membrane, $\text{F}_1$ head in the matrix): **oxidative phosphorylation**. Without oxygen at the end, the whole chain backs up.

### Worked example 3 (the ATP count)

Count the ATP from one glucose, using NCERT's values of 3 ATP per NADH and 2 per $\text{FADH}_2$.

| Stage | ATP directly | NADH | FADH₂ |
|---|---|---|---|
| Glycolysis | 2 (net) | 2 | 0 |
| Link reaction (×2) | 0 | 2 | 0 |
| Krebs cycle (×2) | 2 | 6 | 2 |
| **Total** | **4** | **10** | **2** |

$4 + 10 \times 3 + 2 \times 2 =$ **38 ATP** (NCERT's answer). NCERT itself notes that this is a theoretical figure: the pathways run together, NADH made in the cytoplasm has to be moved into the mitochondrion, and ATP is used to move pyruvate and ATP across membranes. Modern measurements give about 2.5 ATP per NADH and 1.5 per $\text{FADH}_2$: $4 + 25 + 3 = 32$, or about **30** if the two glycolytic NADH enter by the shuttle that yields only 1.5 each. For NEET, write 38; know that the real figure is about 30 to 32.

### Respiratory quotient

$$\text{RQ} = \frac{\text{volume of CO}_2 \text{ released}}{\text{volume of O}_2 \text{ consumed}}$$

### Worked example 4 (RQ of different fuels)

- **Carbohydrate**: $\text{C}_6\text{H}_{12}\text{O}_6 + 6\text{O}_2 \to 6\text{CO}_2 + 6\text{H}_2\text{O}$, RQ $= 6/6 = $ **1.0**.
- **Fat** (tripalmitin): $2\,\text{C}_{51}\text{H}_{98}\text{O}_6 + 145\,\text{O}_2 \to 102\,\text{CO}_2 + 98\,\text{H}_2\text{O}$, RQ $= 102/145 \approx$ **0.7**. Fats are poor in oxygen, so they need more $\text{O}_2$ per $\text{CO}_2$.
- **Protein**: about **0.9**.
- **Malic acid** (an organic acid, rich in oxygen): $\text{C}_4\text{H}_6\text{O}_5 + 3\text{O}_2 \to 4\text{CO}_2 + 3\text{H}_2\text{O}$, RQ $= 4/3 \approx$ **1.33**, more than 1.
- **Anaerobic respiration**: $\text{CO}_2$ released, no $\text{O}_2$ used: RQ is **infinite**.

### Respiration as an amphibolic pathway

Respiration is often called purely catabolic, but its intermediates feed synthesis: fats enter as glycerol (as PGAL) and fatty acids (as acetyl CoA), proteins as amino acids at several points, and acetyl CoA is also withdrawn to make fatty acids. Because the pathway serves both breakdown and building, it is **amphibolic**.

## Growth and development

### Growth is measurable and has phases

**Growth** is an irreversible permanent increase in size. In plants it is **open**: meristems at root and shoot tips (**primary growth**, length) and the lateral meristems, vascular and cork cambium (**secondary growth**, girth in dicots and gymnosperms), keep adding cells throughout life. A root tip shows three zones: **meristematic** (dividing cells, dense cytoplasm, large nuclei), **elongation** (vacuolation, cell enlargement, new wall deposition) and **maturation** (cells reach their final size and specialise).

Growth can be measured as increase in fresh or dry weight, length, area, volume or cell number. One maize root apical meristem can produce over 17,500 new cells per hour, while cells of a watermelon may enlarge up to 3,50,000 times (NCERT's examples).

```figure Arithmetic growth adds a constant amount per unit time. Geometric growth multiplies, giving an exponential log phase; when nutrients run short it slows into the S-shaped (sigmoid) curve typical of cells, tissues and whole organisms.
<svg viewBox="0 0 580 290" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Two panels: arithmetic growth gives a straight line of length against time; geometric growth limited by resources gives an S-shaped curve with lag, log and stationary phases">
<rect width="580" height="290" fill="#f7f8fe"/>
<g font-family="sans-serif" font-size="14" fill="#1b2160"><line x1="50.0" y1="220.0" x2="250.0" y2="220.0" stroke="#1b2160" stroke-width="1.5"/><line x1="50.0" y1="40.0" x2="50.0" y2="220.0" stroke="#1b2160" stroke-width="1.5"/><polyline points="50.0,205.0 52.0,203.5 54.0,202.0 56.0,200.5 58.0,199.0 60.0,197.5 62.0,196.0 64.0,194.5 66.0,193.0 68.0,191.5 70.0,190.0 72.0,188.5 74.0,187.0 76.0,185.5 78.0,184.0 80.0,182.5 82.0,181.0 84.0,179.5 86.0,178.0 88.0,176.5 90.0,175.0 92.0,173.5 94.0,172.0 96.0,170.5 98.0,169.0 100.0,167.5 102.0,166.0 104.0,164.5 106.0,163.0 108.0,161.5 110.0,160.0 112.0,158.5 114.0,157.0 116.0,155.5 118.0,154.0 120.0,152.5 122.0,151.0 124.0,149.5 126.0,148.0 128.0,146.5 130.0,145.0 132.0,143.5 134.0,142.0 136.0,140.5 138.0,139.0 140.0,137.5 142.0,136.0 144.0,134.5 146.0,133.0 148.0,131.5 150.0,130.0 152.0,128.5 154.0,127.0 156.0,125.5 158.0,124.0 160.0,122.5 162.0,121.0 164.0,119.5 166.0,118.0 168.0,116.5 170.0,115.0 172.0,113.5 174.0,112.0 176.0,110.5 178.0,109.0 180.0,107.5 182.0,106.0 184.0,104.5 186.0,103.0 188.0,101.5 190.0,100.0 192.0,98.5 194.0,97.0 196.0,95.5 198.0,94.0 200.0,92.5 202.0,91.0 204.0,89.5 206.0,88.0 208.0,86.5 210.0,85.0 212.0,83.5 214.0,82.0 216.0,80.5 218.0,79.0 220.0,77.5 222.0,76.0 224.0,74.5 226.0,73.0 228.0,71.5 230.0,70.0 232.0,68.5 234.0,67.0 236.0,65.5 238.0,64.0 240.0,62.5 242.0,61.0 244.0,59.5 246.0,58.0 248.0,56.5 250.0,55.0" fill="none" stroke="#2a3bd1" stroke-width="2.5"/><text x="150.0" y="26.0" font-size="14" text-anchor="middle" fill="#2a3bd1" font-weight="bold">Arithmetic: Lₜ = L₀ + rt</text><text x="150.0" y="245.0" font-size="13" text-anchor="middle" fill="#1b2160">time</text><text x="150.0" y="265.0" font-size="13" text-anchor="middle" fill="#64748b">e.g. a root elongating at a</text><text x="150.0" y="281.0" font-size="13" text-anchor="middle" fill="#64748b">constant rate</text><line x1="330.0" y1="220.0" x2="550.0" y2="220.0" stroke="#1b2160" stroke-width="1.5"/><line x1="330.0" y1="40.0" x2="330.0" y2="220.0" stroke="#1b2160" stroke-width="1.5"/><polyline points="330.0,218.4 332.2,218.2 334.4,218.0 336.6,217.8 338.8,217.6 341.0,217.3 343.2,217.0 345.4,216.7 347.6,216.4 349.8,216.0 352.0,215.6 354.2,215.2 356.4,214.7 358.6,214.2 360.8,213.6 363.0,212.9 365.2,212.2 367.4,211.4 369.6,210.6 371.8,209.6 374.0,208.6 376.2,207.5 378.4,206.3 380.6,205.0 382.8,203.6 385.0,202.1 387.2,200.4 389.4,198.6 391.6,196.7 393.8,194.6 396.0,192.4 398.2,190.0 400.4,187.5 402.6,184.8 404.8,182.0 407.0,179.0 409.2,175.8 411.4,172.5 413.6,169.1 415.8,165.5 418.0,161.8 420.2,158.0 422.4,154.1 424.6,150.2 426.8,146.1 429.0,142.1 431.2,138.0 433.4,133.9 435.6,129.8 437.8,125.8 440.0,121.8 442.2,118.0 444.4,114.2 446.6,110.5 448.8,106.9 451.0,103.5 453.2,100.2 455.4,97.1 457.6,94.1 459.8,91.3 462.0,88.6 464.2,86.1 466.4,83.7 468.6,81.5 470.8,79.5 473.0,77.6 475.2,75.8 477.4,74.1 479.6,72.6 481.8,71.2 484.0,69.9 486.2,68.7 488.4,67.6 490.6,66.6 492.8,65.7 495.0,64.9 497.2,64.1 499.4,63.4 501.6,62.7 503.8,62.2 506.0,61.6 508.2,61.1 510.4,60.7 512.6,60.3 514.8,59.9 517.0,59.6 519.2,59.3 521.4,59.0 523.6,58.8 525.8,58.5 528.0,58.3 530.2,58.2 532.4,58.0 534.6,57.8 536.8,57.7 539.0,57.6 541.2,57.5 543.4,57.4 545.6,57.3 547.8,57.2 550.0,57.1" fill="none" stroke="#15803d" stroke-width="2.5"/><text x="440.0" y="26.0" font-size="14" text-anchor="middle" fill="#15803d" font-weight="bold">Geometric, then limited: S-curve</text><text x="357.5" y="197.5" font-size="13" text-anchor="middle" fill="#1b2160" font-weight="bold">lag</text><text x="431.2" y="121.1" font-size="13" text-anchor="middle" fill="#1b2160" font-weight="bold">log</text><text x="517.0" y="44.4" font-size="13" text-anchor="middle" fill="#1b2160" font-weight="bold">stationary</text><line x1="385.0" y1="220.0" x2="385.0" y2="48.2" stroke="#64748b" stroke-width="1" stroke-dasharray="3 3"/><line x1="478.5" y1="220.0" x2="478.5" y2="48.2" stroke="#64748b" stroke-width="1" stroke-dasharray="3 3"/><text x="440.0" y="245.0" font-size="13" text-anchor="middle" fill="#1b2160">time</text><text x="440.0" y="265.0" font-size="13" text-anchor="middle" fill="#64748b">log phase: W₁ = W₀ eʳᵗ</text></g></svg>
```

### Worked example 5 (growth rates)

(a) Two leaves each grow 5 cm² in a day. Leaf A went from 5 to 10 cm², leaf B from 50 to 55 cm². Compare absolute and relative growth rates.

Absolute growth is the same, **5 cm² per day**. Relative growth: A is $5/5 =$ **100%**, B is $5/50 =$ **10%** per day. Young organs show high relative rates.

(b) A seedling of 2 g grows geometrically with $r = 0.1$ per day. Find its mass after 10 days and its doubling time.

$W_1 = W_0 e^{rt} = 2e^{1} \approx$ **5.44 g**; doubling time $= \ln 2 / r \approx$ **6.9 days**.

### Differentiation, dedifferentiation, redifferentiation

Cells from meristems mature to do specific jobs: **differentiation** (a tracheary element loses its protoplasm and builds a strong, lignified wall to carry water). Living, differentiated cells can regain the power to divide: **dedifferentiation** (parenchyma forming interfascicular cambium or cork cambium). Their products lose that power again and mature: **redifferentiation**. Development is **plastic**: the same plant can make different leaf shapes in different conditions or stages (**heterophylly**: cotton, coriander and larkspur have different juvenile and mature leaves; in buttercup, leaves under water differ from those in air).

## The five plant growth regulators

| Regulator | Discovery | Main effects and uses |
|---|---|---|
| **Auxins** (IAA, IBA natural; NAA, 2,4-D synthetic) | Charles and Francis Darwin saw canary grass coleoptiles bend to light; **F. W. Went** isolated auxin from *Avena* coleoptile tips | rooting of stem cuttings; flowering in pineapple; prevent early fruit and leaf drop but promote abscission of older parts; **apical dominance** (the tip suppresses side buds, so removing it makes plants bushy: tea plucking, hedges); parthenocarpy (seedless tomatoes); **2,4-D kills broad-leaved (dicot) weeds**, not grasses; xylem differentiation |
| **Gibberellins** (over 100 known; GA₃ the best studied) | **E. Kurosawa**: the "foolish seedling" (bakanae) disease of rice, caused by the fungus *Gibberella fujikuroi* | elongate the stem: longer grape stalks, more sugarcane (up to 20 tonnes more per acre, NCERT's figure); elongated, well-shaped apples; delay senescence; speed up **malting** in brewing; make young conifers bear seeds early; **bolting** (sudden stem elongation before flowering) in beet and cabbage |
| **Cytokinins** (kinetin, zeatin) | **Skoog and Miller**: kinetin (a modified adenine) from autoclaved herring sperm DNA; zeatin from corn kernels and coconut milk | cell division (cytokinesis); new leaves and chloroplasts; lateral shoot growth, **overcome apical dominance**; adventitious shoots; nutrient mobilisation; **delay leaf senescence** |
| **Ethylene** (a gas) | Cousins: a gas from ripened oranges hastened the ripening of stored bananas | **fruit ripening** (raises respiration: the respiratory climacteric); senescence and abscission; the **triple response** in dark-grown dicot seedlings (horizontal growth, swollen axis, apical hook); breaks seed and bud dormancy (peanut seeds, potato tubers); fast internode elongation in deep-water rice; flowering in mango and pineapple; more female flowers in cucumber. **Ethephon** releases ethylene and is the most widely used regulator in farming |
| **Abscisic acid (ABA)** | found as three inhibitors (inhibitor-B, abscission II and dormin), later shown to be one compound | **growth inhibitor**; **stomatal closure** under water stress (the "stress hormone"); seed development, maturation and **dormancy**, so seeds survive dry seasons; acts largely as an antagonist to gibberellins |

The same tissue responds to more than one regulator, and the effects interact: the balance of auxin to cytokinin decides whether a tissue culture forms roots or shoots, and dormancy is a balance of ABA against gibberellin.

## Shortcuts and traps

- **PS II comes first in electron flow** despite its number. P680 belongs to PS II, P700 to PS I.
- **Oxygen comes from water** (van Niel, confirmed with $^{18}\text{O}$). Water splitting is linked to **PS II**.
- Cyclic photophosphorylation: **PS I only, ATP only, stroma lamellae**.
- Proton gradient in chloroplasts: high H⁺ in the **lumen**; in mitochondria: high H⁺ in the **intermembrane space**.
- Per CO₂ fixed (C3): **3 ATP, 2 NADPH**; per glucose: **18 ATP, 12 NADPH**, 6 turns.
- C4: first product **OAA**, acceptor **PEP**, enzyme **PEP carboxylase** in mesophyll; RuBisCO in bundle sheath.
- RuBisCO is the most abundant enzyme on Earth; photorespiration needs chloroplast, peroxisome and mitochondrion.
- Glycolysis: cytoplasm, net 2 ATP. Krebs: matrix. ETS: inner membrane. Final electron acceptor: **O₂**.
- RQ: carbohydrate 1, protein about 0.9, fat about 0.7, organic acids more than 1, anaerobic infinite.
- NCERT ATP count **38**; modern 30 to 32.
- Apical dominance: auxin keeps it, cytokinin breaks it. Bolting and malting: gibberellin. Ripening and triple response: ethylene. Stomatal closure and dormancy: ABA. 2,4-D: weedicide for dicots.

## Test yourself

<details><summary>1. Why can cyclic photophosphorylation not release oxygen?</summary>

Oxygen comes from splitting water, which is linked to **PS II**. Cyclic flow uses only **PS I**, so no water is split and no electrons from water are needed; the products are ATP only.
</details>

<details><summary>2. How many Calvin cycle turns, ATP and NADPH make three molecules of glucose?</summary>

Three glucose contain 18 carbons: **18 turns, 54 ATP and 36 NADPH**.
</details>

<details><summary>3. Give two reasons why C4 plants are more productive in hot, bright conditions.</summary>

PEP carboxylase does not bind oxygen, and the C4 acids deliver CO₂ at high concentration to RuBisCO in the bundle sheath, so **photorespiration is negligible**. Their enzymes also have **higher temperature optima**, and they do not saturate at the light levels where C3 plants do.
</details>

<details><summary>4. A seed respires with an RQ of 0.7. What is it most likely using as fuel?</summary>

**Fat.** Fats are oxygen-poor, so they need more oxygen per carbon dioxide released (tripalmitin gives $102/145 \approx 0.7$).
</details>

<details><summary>5. Where in the cell does each happen: glycolysis, Krebs cycle, electron transport, Calvin cycle?</summary>

Glycolysis: **cytoplasm**. Krebs cycle: **mitochondrial matrix**. Electron transport: **inner mitochondrial membrane**. Calvin cycle: **chloroplast stroma**.
</details>

<details><summary>6. A gardener wants a bushy hedge, a brewer wants faster malting, and a fruit seller wants bananas to ripen together. Which regulator does each use?</summary>

Hedge: **remove the shoot tip** to break auxin's apical dominance (cytokinins also help lateral buds). Malting: **gibberellin**. Ripening: **ethylene** (often as ethephon).
</details>

<details><summary>7. Why does a yeast fermenting sugar stop before all the sugar is used?</summary>

Alcohol accumulates, and yeasts are poisoned when it reaches about **13%**. Fermentation also yields only 2 ATP per glucose.
</details>

<details><summary>8. A root grows from 5 cm to 8 cm in 3 days at a constant rate. Which kind of growth is this, and what will its length be after 10 days from the start?</summary>

Constant increase per day is **arithmetic growth**: $r = 1$ cm per day, so $L_{10} = 5 + 1 \times 10 =$ **15 cm**.
</details>
