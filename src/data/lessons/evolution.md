---
slug: evolution
title: Evolution: origin of life, evidence, mechanisms and human ancestry
subject: Biology
unit: Cells, genes and evolution
exams: neet, iiser-nest
level: Class 12 to NEET level
summary: How life may have begun, the evidence that species change, how natural selection, drift, gene flow and mutation do the changing, how to use the Hardy-Weinberg equation in numerical questions, and the outline of human evolution as NCERT tells it and as newer finds revise it.
refs:
  - NCERT Biology Class 12, Chapter 6: Evolution | https://ncert.nic.in/textbook.php?lebo1=0-13
  - OpenStax Biology 2e, Chapter 18: Evolution and the Origin of Species | https://openstax.org/books/biology-2e/pages/18-introduction
  - OpenStax Biology 2e, Chapter 19: The Evolution of Populations | https://openstax.org/books/biology-2e/pages/19-introduction
  - Wikipedia: Hardy-Weinberg principle | https://en.wikipedia.org/wiki/Hardy%E2%80%93Weinberg_principle
sims:
  - origin-of-life | From simple molecules to the first cells
  - fish-to-land | From lobe-finned fish to four-legged animals
  - one-plan-many-limbs | Homologous forelimbs compared in 3D
  - dinosaur-to-bird | From feathered dinosaurs to birds
---

## Moths on a sooty tree

Near Manchester in the 1850s, almost every peppered moth (*Biston betularia*) collected was pale, speckled grey. By the end of the century most were black. The moths had not decided to change colour. What changed was the bark they rested on: factory soot killed the pale lichens and blackened the trunks. On dark bark a pale moth stands out and a bird eats it; a dark moth survives and lays eggs. Each generation, a few more of the next generation carried the dark form. When clean-air laws came in the twentieth century, the trend reversed.

This is evolution in one picture: **heritable variation** already present in a population, an **environment** that lets some variants leave more offspring, and a **change in the population over generations**. No single moth evolved. The population did.

The rest of this lesson builds that idea properly: where life came from, how we know species change, what forces change them, how to calculate with allele frequencies, and how our own species fits in. The genetics behind "heritable" is in [genetics and inheritance](/lessons/genetics-and-inheritance) and [the molecular basis of inheritance](/lessons/molecular-basis-of-inheritance).

## How life may have begun

NCERT's story, with the numbers it uses:

- The universe is very old (NCERT says almost **20 billion years**; current measurements of the cosmic background give about **13.8 billion years**, so use NCERT's figure in NEET but know the modern one).
- The **Earth formed about 4.5 billion years ago**. Its early atmosphere had water vapour, methane, carbon dioxide and ammonia but no free oxygen. Ultraviolet light split water; the oxygen combined with ammonia and methane, and later ozone formed.
- **Life appeared about 500 million years after the Earth formed**, that is, almost 4 billion years ago.

### Ideas about the origin

- **Panspermia**: life (as spores) came from elsewhere in space. Still discussed, but it only moves the question elsewhere.
- **Spontaneous generation**: life arises from decaying matter. **Louis Pasteur** disproved it with swan-necked flasks: boiled broth stayed sterile as long as air-borne microbes could not reach it, so life comes only from pre-existing life (today, at least).
- **Chemical evolution (Oparin and Haldane)**: the first life arose from non-living organic molecules (RNA, proteins) formed from inorganic chemicals in a reducing atmosphere, driven by energy from lightning, ultraviolet light and volcanoes.

### The Miller experiment

In **1953 S. L. Miller** sealed **CH₄, H₂, NH₃ and water vapour** in a flask, passed electric sparks through it at about 800 °C (NCERT's figure), and found **amino acids** after a week. Others later made sugars, nitrogen bases, pigments and fats in similar ways. The experiment showed that the building blocks of life can form without life. It did not make a cell, and the gap from molecules to the first self-copying system is still unsolved. Many researchers think RNA came first, because RNA can both store information and catalyse reactions (the "RNA world").

> NCERT's sequence: non-cellular forms of life may have arisen about 3 billion years ago, and the first cellular forms by about 2000 million years ago, as single cells in water.

## The evidence that species change

### Fossils (palaeontology)

Fossils are remains or traces of past organisms in rock. Lower layers of sedimentary rock are older, so the fossils in a stack of layers show an order in time. The ages come from **radioactive dating**. Fossils show that life forms have changed, that many forms (like dinosaurs) existed once and became extinct, and they record intermediate forms such as *Archaeopteryx* (reptile-like teeth and tail, bird-like feathers) and *Tiktaalik* (a fish with a neck and wrist-like fin bones).

### Comparative anatomy

| | Homologous organs | Analogous organs |
|---|---|---|
| Built on | the **same plan**, from a common ancestor | **different** plans |
| Used for | often **different** jobs | the **same** job |
| Kind of evolution | **divergent** | **convergent** |
| Examples | forelimbs of whale, bat, cheetah, human (humerus, radius, ulna, carpals, metacarpals, phalanges); vertebrate hearts and brains; thorn of *Bougainvillea* and tendril of *Cucurbita* | wings of butterfly and bird; eye of octopus and mammal; flippers of penguin and dolphin; sweet potato (root) and potato (stem) |

A common trap: the thorn of *Bougainvillea* and the tendril of *Cucurbita* look and work differently, yet both are modified **axillary shoots**, so they are homologous.

### Embryology

Ernst Haeckel claimed that embryos of all vertebrates show gill slits, so development "replays" ancestry. **Karl Ernst von Baer** disagreed: embryos never pass through the **adult** stages of other animals. Modern view: related animals share early developmental features (pharyngeal pouches, a tail) because they share ancestry and genes, not because they replay their ancestors' adult forms.

### Molecules

Similar proteins and genes (cytochrome c, haemoglobin, DNA sequences) in different species point to common ancestry; the more similar the sequence, the more recent the common ancestor. This is the strongest modern evidence, and it agrees with the tree built from anatomy.

### Natural selection we can watch

- **Industrial melanism** in peppered moths, the opening example.
- **Resistance**: excessive use of herbicides, pesticides and antibiotics selects resistant weeds, insects and bacteria within years. NCERT calls this **evolution by anthropogenic action**.

## Adaptive radiation and Darwin

**Adaptive radiation** is evolution of different species in one geographical area, from one starting point, into many habitats. Two NCERT examples:

- **Darwin's finches** on the Galapagos: from seed-eating ancestors came insect-eating and other forms, with beaks matched to their food.
- **Australian marsupials**: from one ancestral stock came the kangaroo, koala, marsupial mole, wombat, Tasmanian wolf and others. Placental mammals elsewhere radiated into look-alikes (placental wolf and Tasmanian wolf, mole and marsupial mole). When two such radiations meet in look-alike forms, it is **convergent evolution**.

### Darwin's theory in five lines

Charles Darwin (with Alfred Wallace, who reached the same idea working in the Malay Archipelago) argued:

1. Populations overproduce: more young are born than can survive.
2. Individuals **vary**, and much of the variation is **heritable**.
3. Resources are limited, so there is a **struggle for existence**.
4. Those whose variants suit the environment better leave more offspring: **natural selection**. Darwin's **fitness** means **reproductive fitness**, the number of offspring left, not strength.
5. Over many generations this produces new types: **descent with modification** and, given time, new species (**branching descent**).

### Lamarck and de Vries

- **Lamarck** said organs used more grow and the gain is inherited (the giraffe's neck stretching as it reached for leaves). There is no mechanism for passing on a gain made during life to the next generation through genes, so this is rejected.
- **Hugo de Vries**, working on the evening primrose (*Oenothera lamarckiana*), proposed **mutations**: large, sudden, random, heritable changes that can produce a new species in one step (**saltation**). Darwin's variations, by contrast, were small and directional.

### The modern synthesis

Today Darwin's selection, Mendel's genetics and population genetics are joined in the **modern synthetic theory**. Five factors change allele frequencies:

| Factor | What it does |
|---|---|
| **Mutation** | makes new alleles; the raw material |
| **Genetic recombination** | reshuffles existing alleles at meiosis (crossing over, independent assortment) |
| **Gene flow (migration)** | moves alleles between populations |
| **Genetic drift** | random change, strongest in small populations; the **founder effect** is drift when a few individuals start a new population |
| **Natural selection** | non-random: alleles that raise reproductive success increase |

Natural selection acts on a trait spread over a range of values in three ways.

```figure Three ways selection reshapes a trait that varies over a bell-shaped range. Stabilising selection favours the middle (human birth weight), directional selection one end (dark moths on sooty trees), disruptive selection both ends.
<svg viewBox="0 0 580 250" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Three panels showing stabilising, directional and disruptive selection: a grey bell curve before selection and a coloured curve after">
<rect width="580" height="250" fill="#f7f8fe"/>
<g font-family="sans-serif" font-size="14" fill="#1b2160"><line x1="25.0" y1="190.0" x2="185.0" y2="190.0" stroke="#1b2160" stroke-width="1.5"/><polyline points="25.0,190.0 26.0,189.9 27.0,189.9 28.0,189.9 29.0,189.9 30.0,189.9 31.0,189.9 32.0,189.8 33.0,189.8 34.0,189.8 35.0,189.7 36.0,189.7 37.0,189.6 38.0,189.5 39.0,189.5 40.0,189.4 41.0,189.2 42.0,189.1 43.0,189.0 44.0,188.8 45.0,188.6 46.0,188.4 47.0,188.1 48.0,187.8 49.0,187.5 50.0,187.1 51.0,186.7 52.0,186.2 53.0,185.7 54.0,185.1 55.0,184.4 56.0,183.7 57.0,182.9 58.0,182.0 59.0,181.0 60.0,179.9 61.0,178.7 62.0,177.4 63.0,176.0 64.0,174.4 65.0,172.8 66.0,171.0 67.0,169.1 68.0,167.0 69.0,164.8 70.0,162.5 71.0,160.0 72.0,157.4 73.0,154.6 74.0,151.7 75.0,148.7 76.0,145.5 77.0,142.2 78.0,138.8 79.0,135.3 80.0,131.7 81.0,128.0 82.0,124.3 83.0,120.5 84.0,116.7 85.0,112.8 86.0,108.9 87.0,105.1 88.0,101.3 89.0,97.6 90.0,93.9 91.0,90.4 92.0,87.0 93.0,83.7 94.0,80.6 95.0,77.7 96.0,75.0 97.0,72.5 98.0,70.3 99.0,68.3 100.0,66.6 101.0,65.2 102.0,64.2 103.0,63.4 104.0,62.9 105.0,62.7 106.0,62.9 107.0,63.4 108.0,64.2 109.0,65.2 110.0,66.6 111.0,68.3 112.0,70.3 113.0,72.5 114.0,75.0 115.0,77.7 116.0,80.6 117.0,83.7 118.0,87.0 119.0,90.4 120.0,93.9 121.0,97.6 122.0,101.3 123.0,105.1 124.0,108.9 125.0,112.8 126.0,116.7 127.0,120.5 128.0,124.3 129.0,128.0 130.0,131.7 131.0,135.3 132.0,138.8 133.0,142.2 134.0,145.5 135.0,148.7 136.0,151.7 137.0,154.6 138.0,157.4 139.0,160.0 140.0,162.5 141.0,164.8 142.0,167.0 143.0,169.1 144.0,171.0 145.0,172.8 146.0,174.4 147.0,176.0 148.0,177.4 149.0,178.7 150.0,179.9 151.0,181.0 152.0,182.0 153.0,182.9 154.0,183.7 155.0,184.4 156.0,185.1 157.0,185.7 158.0,186.2 159.0,186.7 160.0,187.1 161.0,187.5 162.0,187.8 163.0,188.1 164.0,188.4 165.0,188.6 166.0,188.8 167.0,189.0 168.0,189.1 169.0,189.2 170.0,189.4 171.0,189.5 172.0,189.5 173.0,189.6 174.0,189.7 175.0,189.7 176.0,189.8 177.0,189.8 178.0,189.8 179.0,189.9 180.0,189.9 181.0,189.9 182.0,189.9 183.0,189.9 184.0,189.9 185.0,190.0" fill="none" stroke="#64748b" stroke-width="2" stroke-dasharray="5 4"/><polyline points="25.0,190.0 26.0,190.0 27.0,190.0 28.0,190.0 29.0,190.0 30.0,190.0 31.0,190.0 32.0,190.0 33.0,190.0 34.0,190.0 35.0,190.0 36.0,190.0 37.0,190.0 38.0,190.0 39.0,190.0 40.0,190.0 41.0,190.0 42.0,190.0 43.0,190.0 44.0,190.0 45.0,190.0 46.0,190.0 47.0,190.0 48.0,190.0 49.0,190.0 50.0,190.0 51.0,190.0 52.0,190.0 53.0,190.0 54.0,190.0 55.0,190.0 56.0,190.0 57.0,190.0 58.0,189.9 59.0,189.9 60.0,189.9 61.0,189.8 62.0,189.8 63.0,189.7 64.0,189.6 65.0,189.5 66.0,189.4 67.0,189.2 68.0,188.9 69.0,188.6 70.0,188.2 71.0,187.7 72.0,187.1 73.0,186.4 74.0,185.5 75.0,184.4 76.0,183.1 77.0,181.6 78.0,179.9 79.0,177.8 80.0,175.5 81.0,172.8 82.0,169.7 83.0,166.3 84.0,162.5 85.0,158.3 86.0,153.7 87.0,148.7 88.0,143.3 89.0,137.7 90.0,131.7 91.0,125.6 92.0,119.2 93.0,112.8 94.0,106.4 95.0,100.1 96.0,93.9 97.0,88.1 98.0,82.6 99.0,77.7 100.0,73.3 101.0,69.6 102.0,66.6 103.0,64.5 104.0,63.2 105.0,62.7 106.0,63.2 107.0,64.5 108.0,66.6 109.0,69.6 110.0,73.3 111.0,77.7 112.0,82.6 113.0,88.1 114.0,93.9 115.0,100.1 116.0,106.4 117.0,112.8 118.0,119.2 119.0,125.6 120.0,131.7 121.0,137.7 122.0,143.3 123.0,148.7 124.0,153.7 125.0,158.3 126.0,162.5 127.0,166.3 128.0,169.7 129.0,172.8 130.0,175.5 131.0,177.8 132.0,179.9 133.0,181.6 134.0,183.1 135.0,184.4 136.0,185.5 137.0,186.4 138.0,187.1 139.0,187.7 140.0,188.2 141.0,188.6 142.0,188.9 143.0,189.2 144.0,189.4 145.0,189.5 146.0,189.6 147.0,189.7 148.0,189.8 149.0,189.8 150.0,189.9 151.0,189.9 152.0,189.9 153.0,190.0 154.0,190.0 155.0,190.0 156.0,190.0 157.0,190.0 158.0,190.0 159.0,190.0 160.0,190.0 161.0,190.0 162.0,190.0 163.0,190.0 164.0,190.0 165.0,190.0 166.0,190.0 167.0,190.0 168.0,190.0 169.0,190.0 170.0,190.0 171.0,190.0 172.0,190.0 173.0,190.0 174.0,190.0 175.0,190.0 176.0,190.0 177.0,190.0 178.0,190.0 179.0,190.0 180.0,190.0 181.0,190.0 182.0,190.0 183.0,190.0 184.0,190.0 185.0,190.0" fill="none" stroke="#2a3bd1" stroke-width="2.5"/><text x="105.0" y="35.0" font-size="15" text-anchor="middle" fill="#2a3bd1" font-weight="bold">Stabilising</text><text x="105.0" y="210.0" font-size="13" text-anchor="middle" fill="#64748b">value of the trait</text><line x1="215.0" y1="190.0" x2="375.0" y2="190.0" stroke="#1b2160" stroke-width="1.5"/><polyline points="215.0,190.0 216.0,189.9 217.0,189.9 218.0,189.9 219.0,189.9 220.0,189.9 221.0,189.9 222.0,189.8 223.0,189.8 224.0,189.8 225.0,189.7 226.0,189.7 227.0,189.6 228.0,189.5 229.0,189.5 230.0,189.4 231.0,189.2 232.0,189.1 233.0,189.0 234.0,188.8 235.0,188.6 236.0,188.4 237.0,188.1 238.0,187.8 239.0,187.5 240.0,187.1 241.0,186.7 242.0,186.2 243.0,185.7 244.0,185.1 245.0,184.4 246.0,183.7 247.0,182.9 248.0,182.0 249.0,181.0 250.0,179.9 251.0,178.7 252.0,177.4 253.0,176.0 254.0,174.4 255.0,172.8 256.0,171.0 257.0,169.1 258.0,167.0 259.0,164.8 260.0,162.5 261.0,160.0 262.0,157.4 263.0,154.6 264.0,151.7 265.0,148.7 266.0,145.5 267.0,142.2 268.0,138.8 269.0,135.3 270.0,131.7 271.0,128.0 272.0,124.3 273.0,120.5 274.0,116.7 275.0,112.8 276.0,108.9 277.0,105.1 278.0,101.3 279.0,97.6 280.0,93.9 281.0,90.4 282.0,87.0 283.0,83.7 284.0,80.6 285.0,77.7 286.0,75.0 287.0,72.5 288.0,70.3 289.0,68.3 290.0,66.6 291.0,65.2 292.0,64.2 293.0,63.4 294.0,62.9 295.0,62.7 296.0,62.9 297.0,63.4 298.0,64.2 299.0,65.2 300.0,66.6 301.0,68.3 302.0,70.3 303.0,72.5 304.0,75.0 305.0,77.7 306.0,80.6 307.0,83.7 308.0,87.0 309.0,90.4 310.0,93.9 311.0,97.6 312.0,101.3 313.0,105.1 314.0,108.9 315.0,112.8 316.0,116.7 317.0,120.5 318.0,124.3 319.0,128.0 320.0,131.7 321.0,135.3 322.0,138.8 323.0,142.2 324.0,145.5 325.0,148.7 326.0,151.7 327.0,154.6 328.0,157.4 329.0,160.0 330.0,162.5 331.0,164.8 332.0,167.0 333.0,169.1 334.0,171.0 335.0,172.8 336.0,174.4 337.0,176.0 338.0,177.4 339.0,178.7 340.0,179.9 341.0,181.0 342.0,182.0 343.0,182.9 344.0,183.7 345.0,184.4 346.0,185.1 347.0,185.7 348.0,186.2 349.0,186.7 350.0,187.1 351.0,187.5 352.0,187.8 353.0,188.1 354.0,188.4 355.0,188.6 356.0,188.8 357.0,189.0 358.0,189.1 359.0,189.2 360.0,189.4 361.0,189.5 362.0,189.5 363.0,189.6 364.0,189.7 365.0,189.7 366.0,189.8 367.0,189.8 368.0,189.8 369.0,189.9 370.0,189.9 371.0,189.9 372.0,189.9 373.0,189.9 374.0,189.9 375.0,190.0" fill="none" stroke="#64748b" stroke-width="2" stroke-dasharray="5 4"/><polyline points="215.0,190.0 216.0,190.0 217.0,190.0 218.0,190.0 219.0,190.0 220.0,190.0 221.0,190.0 222.0,190.0 223.0,190.0 224.0,190.0 225.0,190.0 226.0,190.0 227.0,190.0 228.0,190.0 229.0,190.0 230.0,190.0 231.0,190.0 232.0,190.0 233.0,190.0 234.0,190.0 235.0,190.0 236.0,190.0 237.0,190.0 238.0,190.0 239.0,190.0 240.0,190.0 241.0,190.0 242.0,190.0 243.0,190.0 244.0,190.0 245.0,189.9 246.0,189.9 247.0,189.9 248.0,189.9 249.0,189.9 250.0,189.8 251.0,189.8 252.0,189.8 253.0,189.7 254.0,189.7 255.0,189.6 256.0,189.6 257.0,189.5 258.0,189.4 259.0,189.3 260.0,189.2 261.0,189.0 262.0,188.8 263.0,188.7 264.0,188.4 265.0,188.2 266.0,187.9 267.0,187.6 268.0,187.2 269.0,186.8 270.0,186.4 271.0,185.9 272.0,185.3 273.0,184.7 274.0,184.0 275.0,183.2 276.0,182.4 277.0,181.4 278.0,180.4 279.0,179.2 280.0,178.0 281.0,176.7 282.0,175.2 283.0,173.6 284.0,171.9 285.0,170.1 286.0,168.2 287.0,166.1 288.0,163.9 289.0,161.5 290.0,159.0 291.0,156.4 292.0,153.6 293.0,150.7 294.0,147.7 295.0,144.6 296.0,141.4 297.0,138.1 298.0,134.6 299.0,131.1 300.0,127.6 301.0,124.0 302.0,120.3 303.0,116.7 304.0,113.0 305.0,109.4 306.0,105.7 307.0,102.2 308.0,98.7 309.0,95.4 310.0,92.1 311.0,89.0 312.0,86.1 313.0,83.3 314.0,80.7 315.0,78.4 316.0,76.3 317.0,74.4 318.0,72.8 319.0,71.5 320.0,70.4 321.0,69.7 322.0,69.2 323.0,69.1 324.0,69.2 325.0,69.7 326.0,70.4 327.0,71.5 328.0,72.8 329.0,74.4 330.0,76.3 331.0,78.4 332.0,80.7 333.0,83.3 334.0,86.1 335.0,89.0 336.0,92.1 337.0,95.4 338.0,98.7 339.0,102.2 340.0,105.7 341.0,109.4 342.0,113.0 343.0,116.7 344.0,120.3 345.0,124.0 346.0,127.6 347.0,131.1 348.0,134.6 349.0,138.1 350.0,141.4 351.0,144.6 352.0,147.7 353.0,150.7 354.0,153.6 355.0,156.4 356.0,159.0 357.0,161.5 358.0,163.9 359.0,166.1 360.0,168.2 361.0,170.1 362.0,171.9 363.0,173.6 364.0,175.2 365.0,176.7 366.0,178.0 367.0,179.2 368.0,180.4 369.0,181.4 370.0,182.4 371.0,183.2 372.0,184.0 373.0,184.7 374.0,185.3 375.0,185.9" fill="none" stroke="#e8553a" stroke-width="2.5"/><text x="295.0" y="35.0" font-size="15" text-anchor="middle" fill="#e8553a" font-weight="bold">Directional</text><text x="295.0" y="210.0" font-size="13" text-anchor="middle" fill="#64748b">value of the trait</text><line x1="405.0" y1="190.0" x2="565.0" y2="190.0" stroke="#1b2160" stroke-width="1.5"/><polyline points="405.0,190.0 406.0,189.9 407.0,189.9 408.0,189.9 409.0,189.9 410.0,189.9 411.0,189.9 412.0,189.8 413.0,189.8 414.0,189.8 415.0,189.7 416.0,189.7 417.0,189.6 418.0,189.5 419.0,189.5 420.0,189.4 421.0,189.2 422.0,189.1 423.0,189.0 424.0,188.8 425.0,188.6 426.0,188.4 427.0,188.1 428.0,187.8 429.0,187.5 430.0,187.1 431.0,186.7 432.0,186.2 433.0,185.7 434.0,185.1 435.0,184.4 436.0,183.7 437.0,182.9 438.0,182.0 439.0,181.0 440.0,179.9 441.0,178.7 442.0,177.4 443.0,176.0 444.0,174.4 445.0,172.8 446.0,171.0 447.0,169.1 448.0,167.0 449.0,164.8 450.0,162.5 451.0,160.0 452.0,157.4 453.0,154.6 454.0,151.7 455.0,148.7 456.0,145.5 457.0,142.2 458.0,138.8 459.0,135.3 460.0,131.7 461.0,128.0 462.0,124.3 463.0,120.5 464.0,116.7 465.0,112.8 466.0,108.9 467.0,105.1 468.0,101.3 469.0,97.6 470.0,93.9 471.0,90.4 472.0,87.0 473.0,83.7 474.0,80.6 475.0,77.7 476.0,75.0 477.0,72.5 478.0,70.3 479.0,68.3 480.0,66.6 481.0,65.2 482.0,64.2 483.0,63.4 484.0,62.9 485.0,62.7 486.0,62.9 487.0,63.4 488.0,64.2 489.0,65.2 490.0,66.6 491.0,68.3 492.0,70.3 493.0,72.5 494.0,75.0 495.0,77.7 496.0,80.6 497.0,83.7 498.0,87.0 499.0,90.4 500.0,93.9 501.0,97.6 502.0,101.3 503.0,105.1 504.0,108.9 505.0,112.8 506.0,116.7 507.0,120.5 508.0,124.3 509.0,128.0 510.0,131.7 511.0,135.3 512.0,138.8 513.0,142.2 514.0,145.5 515.0,148.7 516.0,151.7 517.0,154.6 518.0,157.4 519.0,160.0 520.0,162.5 521.0,164.8 522.0,167.0 523.0,169.1 524.0,171.0 525.0,172.8 526.0,174.4 527.0,176.0 528.0,177.4 529.0,178.7 530.0,179.9 531.0,181.0 532.0,182.0 533.0,182.9 534.0,183.7 535.0,184.4 536.0,185.1 537.0,185.7 538.0,186.2 539.0,186.7 540.0,187.1 541.0,187.5 542.0,187.8 543.0,188.1 544.0,188.4 545.0,188.6 546.0,188.8 547.0,189.0 548.0,189.1 549.0,189.2 550.0,189.4 551.0,189.5 552.0,189.5 553.0,189.6 554.0,189.7 555.0,189.7 556.0,189.8 557.0,189.8 558.0,189.8 559.0,189.9 560.0,189.9 561.0,189.9 562.0,189.9 563.0,189.9 564.0,189.9 565.0,190.0" fill="none" stroke="#64748b" stroke-width="2" stroke-dasharray="5 4"/><polyline points="405.0,189.8 406.0,189.7 407.0,189.6 408.0,189.5 409.0,189.4 410.0,189.2 411.0,188.9 412.0,188.6 413.0,188.3 414.0,187.8 415.0,187.3 416.0,186.6 417.0,185.8 418.0,184.9 419.0,183.7 420.0,182.4 421.0,180.9 422.0,179.1 423.0,177.1 424.0,174.8 425.0,172.2 426.0,169.4 427.0,166.2 428.0,162.7 429.0,159.0 430.0,155.0 431.0,150.8 432.0,146.3 433.0,141.7 434.0,136.9 435.0,132.1 436.0,127.3 437.0,122.5 438.0,117.9 439.0,113.6 440.0,109.5 441.0,105.8 442.0,102.5 443.0,99.7 444.0,97.5 445.0,95.9 446.0,94.9 447.0,94.5 448.0,94.9 449.0,95.9 450.0,97.5 451.0,99.7 452.0,102.5 453.0,105.8 454.0,109.5 455.0,113.6 456.0,117.9 457.0,122.5 458.0,127.3 459.0,132.1 460.0,136.9 461.0,141.7 462.0,146.3 463.0,150.8 464.0,155.0 465.0,159.0 466.0,162.7 467.0,166.2 468.0,169.4 469.0,172.2 470.0,174.8 471.0,177.1 472.0,179.1 473.0,180.9 474.0,182.4 475.0,183.7 476.0,184.8 477.0,185.7 478.0,186.5 479.0,187.2 480.0,187.7 481.0,188.1 482.0,188.4 483.0,188.6 484.0,188.7 485.0,188.7 486.0,188.7 487.0,188.6 488.0,188.4 489.0,188.1 490.0,187.7 491.0,187.2 492.0,186.5 493.0,185.7 494.0,184.8 495.0,183.7 496.0,182.4 497.0,180.9 498.0,179.1 499.0,177.1 500.0,174.8 501.0,172.2 502.0,169.4 503.0,166.2 504.0,162.7 505.0,159.0 506.0,155.0 507.0,150.8 508.0,146.3 509.0,141.7 510.0,136.9 511.0,132.1 512.0,127.3 513.0,122.5 514.0,117.9 515.0,113.6 516.0,109.5 517.0,105.8 518.0,102.5 519.0,99.7 520.0,97.5 521.0,95.9 522.0,94.9 523.0,94.5 524.0,94.9 525.0,95.9 526.0,97.5 527.0,99.7 528.0,102.5 529.0,105.8 530.0,109.5 531.0,113.6 532.0,117.9 533.0,122.5 534.0,127.3 535.0,132.1 536.0,136.9 537.0,141.7 538.0,146.3 539.0,150.8 540.0,155.0 541.0,159.0 542.0,162.7 543.0,166.2 544.0,169.4 545.0,172.2 546.0,174.8 547.0,177.1 548.0,179.1 549.0,180.9 550.0,182.4 551.0,183.7 552.0,184.9 553.0,185.8 554.0,186.6 555.0,187.3 556.0,187.8 557.0,188.3 558.0,188.6 559.0,188.9 560.0,189.2 561.0,189.4 562.0,189.5 563.0,189.6 564.0,189.7 565.0,189.8" fill="none" stroke="#7c3aed" stroke-width="2.5"/><text x="485.0" y="35.0" font-size="15" text-anchor="middle" fill="#7c3aed" font-weight="bold">Disruptive</text><text x="485.0" y="210.0" font-size="13" text-anchor="middle" fill="#64748b">value of the trait</text><line x1="150.0" y1="228.0" x2="180.0" y2="228.0" stroke="#64748b" stroke-width="2" stroke-dasharray="5 4"/><text x="186.0" y="233.0" font-size="13" text-anchor="start" fill="#64748b">before selection</text><line x1="330.0" y1="228.0" x2="360.0" y2="228.0" stroke="#1b2160" stroke-width="2.5"/><text x="366.0" y="233.0" font-size="13" text-anchor="start" fill="#1b2160">some generations later</text></g></svg>
```

## Hardy-Weinberg: the null model

How do we know a population is evolving? We need to know what "not evolving" looks like. For one gene with alleles A (frequency $p$) and a (frequency $q$), with $p + q = 1$:

$$(p+q)^2 = p^2 + 2pq + q^2 = 1.$$

If mating is random and none of the five factors acts (no mutation, no migration, no drift because the population is very large, no selection, plus random mating), **allele and genotype frequencies stay the same generation after generation**: $p^2$ AA, $2pq$ Aa and $q^2$ aa. This is the **Hardy-Weinberg principle** (G. H. Hardy and W. Weinberg, 1908), also called **genetic equilibrium**. A measured departure from these numbers tells you that one of the factors is at work.

Why it holds: if gametes join at random, the chance an egg carries A is $p$ and a sperm carries A is $p$, so AA forms with chance $p \cdot p$. Aa forms two ways (A egg with a sperm, or a egg with A sperm), hence $2pq$. The next generation's frequency of A is $p^2 + \tfrac12(2pq) = p(p+q) = p$: unchanged.

```figure Genotype frequencies under Hardy-Weinberg. The heterozygote line (green) peaks at 0.5 when p = q = 0.5. When a recessive allele is rare, carriers far outnumber the affected.
<svg viewBox="0 0 560 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Hardy-Weinberg genotype frequencies p squared, 2pq and q squared plotted against the allele frequency q">
<rect width="560" height="300" fill="#f7f8fe"/>
<g font-family="sans-serif" font-size="14" fill="#1b2160"><line x1="70.0" y1="240.0" x2="400.0" y2="240.0" stroke="#1b2160" stroke-width="1.5"/><line x1="70.0" y1="30.0" x2="70.0" y2="240.0" stroke="#1b2160" stroke-width="1.5"/><line x1="70.0" y1="240.0" x2="70.0" y2="245.0" stroke="#1b2160" stroke-width="1.5"/><text x="70.0" y="259.0" font-size="13" text-anchor="middle" fill="#1b2160">0</text><line x1="152.5" y1="240.0" x2="152.5" y2="245.0" stroke="#1b2160" stroke-width="1.5"/><text x="152.5" y="259.0" font-size="13" text-anchor="middle" fill="#1b2160">0.25</text><line x1="235.0" y1="240.0" x2="235.0" y2="245.0" stroke="#1b2160" stroke-width="1.5"/><text x="235.0" y="259.0" font-size="13" text-anchor="middle" fill="#1b2160">0.5</text><line x1="317.5" y1="240.0" x2="317.5" y2="245.0" stroke="#1b2160" stroke-width="1.5"/><text x="317.5" y="259.0" font-size="13" text-anchor="middle" fill="#1b2160">0.75</text><line x1="400.0" y1="240.0" x2="400.0" y2="245.0" stroke="#1b2160" stroke-width="1.5"/><text x="400.0" y="259.0" font-size="13" text-anchor="middle" fill="#1b2160">1</text><line x1="65.0" y1="240.0" x2="70.0" y2="240.0" stroke="#1b2160" stroke-width="1.5"/><text x="62.0" y="244.0" font-size="13" text-anchor="end" fill="#1b2160">0</text><line x1="65.0" y1="187.5" x2="70.0" y2="187.5" stroke="#1b2160" stroke-width="1.5"/><text x="62.0" y="191.5" font-size="13" text-anchor="end" fill="#1b2160">0.25</text><line x1="65.0" y1="135.0" x2="70.0" y2="135.0" stroke="#1b2160" stroke-width="1.5"/><text x="62.0" y="139.0" font-size="13" text-anchor="end" fill="#1b2160">0.5</text><line x1="65.0" y1="82.5" x2="70.0" y2="82.5" stroke="#1b2160" stroke-width="1.5"/><text x="62.0" y="86.5" font-size="13" text-anchor="end" fill="#1b2160">0.75</text><line x1="65.0" y1="30.0" x2="70.0" y2="30.0" stroke="#1b2160" stroke-width="1.5"/><text x="62.0" y="34.0" font-size="13" text-anchor="end" fill="#1b2160">1</text><polyline points="70.0,30.0 73.3,34.2 76.6,38.3 79.9,42.4 83.2,46.5 86.5,50.5 89.8,54.4 93.1,58.4 96.4,62.3 99.7,66.1 103.0,69.9 106.3,73.7 109.6,77.4 112.9,81.1 116.2,84.7 119.5,88.3 122.8,91.8 126.1,95.3 129.4,98.8 132.7,102.2 136.0,105.6 139.3,108.9 142.6,112.2 145.9,115.5 149.2,118.7 152.5,121.9 155.8,125.0 159.1,128.1 162.4,131.1 165.7,134.1 169.0,137.1 172.3,140.0 175.6,142.9 178.9,145.7 182.2,148.5 185.5,151.3 188.8,154.0 192.1,156.7 195.4,159.3 198.7,161.9 202.0,164.4 205.3,166.9 208.6,169.4 211.9,171.8 215.2,174.1 218.5,176.5 221.8,178.8 225.1,181.0 228.4,183.2 231.7,185.4 235.0,187.5 238.3,189.6 241.6,191.6 244.9,193.6 248.2,195.6 251.5,197.5 254.8,199.3 258.1,201.2 261.4,203.0 264.7,204.7 268.0,206.4 271.3,208.1 274.6,209.7 277.9,211.3 281.2,212.8 284.5,214.3 287.8,215.7 291.1,217.1 294.4,218.5 297.7,219.8 301.0,221.1 304.3,222.3 307.6,223.5 310.9,224.7 314.2,225.8 317.5,226.9 320.8,227.9 324.1,228.9 327.4,229.8 330.7,230.7 334.0,231.6 337.3,232.4 340.6,233.2 343.9,233.9 347.2,234.6 350.5,235.3 353.8,235.9 357.1,236.5 360.4,237.0 363.7,237.5 367.0,237.9 370.3,238.3 373.6,238.7 376.9,239.0 380.2,239.2 383.5,239.5 386.8,239.7 390.1,239.8 393.4,239.9 396.7,240.0 400.0,240.0" fill="none" stroke="#2a3bd1" stroke-width="2.5"/><polyline points="70.0,240.0 73.3,235.8 76.6,231.8 79.9,227.8 83.2,223.9 86.5,220.1 89.8,216.3 93.1,212.7 96.4,209.1 99.7,205.6 103.0,202.2 106.3,198.9 109.6,195.6 112.9,192.5 116.2,189.4 119.5,186.4 122.8,183.6 126.1,180.7 129.4,178.0 132.7,175.4 136.0,172.8 139.3,170.3 142.6,167.9 145.9,165.6 149.2,163.4 152.5,161.2 155.8,159.2 159.1,157.2 162.4,155.3 165.7,153.5 169.0,151.8 172.3,150.2 175.6,148.6 178.9,147.1 182.2,145.8 185.5,144.4 188.8,143.2 192.1,142.1 195.4,141.0 198.7,140.1 202.0,139.2 205.3,138.4 208.6,137.7 211.9,137.1 215.2,136.5 218.5,136.0 221.8,135.7 225.1,135.4 228.4,135.2 231.7,135.0 235.0,135.0 238.3,135.0 241.6,135.2 244.9,135.4 248.2,135.7 251.5,136.1 254.8,136.5 258.1,137.1 261.4,137.7 264.7,138.4 268.0,139.2 271.3,140.1 274.6,141.0 277.9,142.1 281.2,143.2 284.5,144.4 287.8,145.8 291.1,147.1 294.4,148.6 297.7,150.2 301.0,151.8 304.3,153.5 307.6,155.3 310.9,157.2 314.2,159.2 317.5,161.2 320.8,163.4 324.1,165.6 327.4,167.9 330.7,170.3 334.0,172.8 337.3,175.4 340.6,178.0 343.9,180.7 347.2,183.6 350.5,186.4 353.8,189.4 357.1,192.5 360.4,195.6 363.7,198.9 367.0,202.2 370.3,205.6 373.6,209.1 376.9,212.7 380.2,216.3 383.5,220.1 386.8,223.9 390.1,227.8 393.4,231.8 396.7,235.8 400.0,240.0" fill="none" stroke="#15803d" stroke-width="2.5"/><polyline points="70.0,240.0 73.3,240.0 76.6,239.9 79.9,239.8 83.2,239.7 86.5,239.5 89.8,239.2 93.1,239.0 96.4,238.7 99.7,238.3 103.0,237.9 106.3,237.5 109.6,237.0 112.9,236.5 116.2,235.9 119.5,235.3 122.8,234.6 126.1,233.9 129.4,233.2 132.7,232.4 136.0,231.6 139.3,230.7 142.6,229.8 145.9,228.9 149.2,227.9 152.5,226.9 155.8,225.8 159.1,224.7 162.4,223.5 165.7,222.3 169.0,221.1 172.3,219.8 175.6,218.5 178.9,217.1 182.2,215.7 185.5,214.3 188.8,212.8 192.1,211.3 195.4,209.7 198.7,208.1 202.0,206.4 205.3,204.7 208.6,203.0 211.9,201.2 215.2,199.3 218.5,197.5 221.8,195.6 225.1,193.6 228.4,191.6 231.7,189.6 235.0,187.5 238.3,185.4 241.6,183.2 244.9,181.0 248.2,178.8 251.5,176.5 254.8,174.1 258.1,171.8 261.4,169.4 264.7,166.9 268.0,164.4 271.3,161.9 274.6,159.3 277.9,156.7 281.2,154.0 284.5,151.3 287.8,148.5 291.1,145.7 294.4,142.9 297.7,140.0 301.0,137.1 304.3,134.1 307.6,131.1 310.9,128.1 314.2,125.0 317.5,121.9 320.8,118.7 324.1,115.5 327.4,112.2 330.7,108.9 334.0,105.6 337.3,102.2 340.6,98.8 343.9,95.3 347.2,91.8 350.5,88.3 353.8,84.7 357.1,81.1 360.4,77.4 363.7,73.7 367.0,69.9 370.3,66.1 373.6,62.3 376.9,58.4 380.2,54.4 383.5,50.5 386.8,46.5 390.1,42.4 393.4,38.3 396.7,34.2 400.0,30.0" fill="none" stroke="#e8553a" stroke-width="2.5"/><text x="235.0" y="282.0" font-size="14" text-anchor="middle" fill="#1b2160">frequency of allele a  (q = 1 − p)</text><text x="22.0" y="140.0" font-size="13" text-anchor="middle" fill="#1b2160" transform="rotate(-90 22 140)">genotype frequency</text><line x1="235.0" y1="240.0" x2="235.0" y2="135.0" stroke="#64748b" stroke-width="1" stroke-dasharray="4 4"/><text x="235.0" y="125.0" font-size="13" text-anchor="middle" fill="#15803d">2pq peaks at 0.5</text><line x1="420.0" y1="70.0" x2="450.0" y2="70.0" stroke="#2a3bd1" stroke-width="3"/><text x="458.0" y="75.0" font-size="14" text-anchor="start" fill="#2a3bd1" font-weight="bold">AA: p²</text><line x1="420.0" y1="98.0" x2="450.0" y2="98.0" stroke="#15803d" stroke-width="3"/><text x="458.0" y="103.0" font-size="14" text-anchor="start" fill="#15803d" font-weight="bold">Aa: 2pq</text><line x1="420.0" y1="126.0" x2="450.0" y2="126.0" stroke="#e8553a" stroke-width="3"/><text x="458.0" y="131.0" font-size="14" text-anchor="start" fill="#e8553a" font-weight="bold">aa: q²</text><text x="420.0" y="175.0" font-size="13" text-anchor="start" fill="#64748b">Notice: when q is</text><text x="420.0" y="193.0" font-size="13" text-anchor="start" fill="#64748b">small, almost every</text><text x="420.0" y="211.0" font-size="13" text-anchor="start" fill="#64748b">a allele hides in</text><text x="420.0" y="229.0" font-size="13" text-anchor="start" fill="#64748b">a carrier (Aa).</text></g></svg>
```

### Worked example 1 (easy)

16% of a population shows a recessive trait. Find the frequency of heterozygotes.

$q^2 = 0.16$, so $q = 0.4$ and $p = 0.6$. Heterozygotes: $2pq = 2 \times 0.6 \times 0.4 =$ **0.48 (48%)**.

### Worked example 2 (carriers of a rare disease)

Albinism (recessive) affects about 1 in 10,000 people in some population. What fraction are carriers?

$q^2 = 10^{-4}$ so $q = 0.01$, $p = 0.99$, and $2pq = 0.0198$: about **1 in 50 people is a carrier**, while only 1 in 10,000 is affected. Rare recessive alleles hide mostly in heterozygotes, which is why selection removes them so slowly.

### Worked example 3 (is it in equilibrium?)

A population of 1000 has 450 AA, 300 Aa and 250 aa. Is it in Hardy-Weinberg equilibrium?

Count alleles: A $= 2(450) + 300 = 1200$ out of 2000, so $p = 0.6$, $q = 0.4$. Expected: $0.36 \times 1000 = 360$ AA, $0.48 \times 1000 = 480$ Aa, $0.16 \times 1000 = 160$ aa. Observed heterozygotes (300) are far fewer than expected (480), so **the population is not in equilibrium**. A heterozygote deficit like this usually means **non-random mating** (inbreeding, or two subpopulations counted as one). The inbreeding coefficient is $F = 1 - 300/480 = 0.375$. A chi-square test agrees ($\chi^2 \approx 141$ with 1 degree of freedom, far beyond 3.84).

### Worked example 4 (sex-linked, a favourite trap)

8% of men in a population are red-green colour blind (X-linked recessive). What fraction of women are colour blind?

Men have one X, so the fraction of affected men **is** the allele frequency: $q = 0.08$. Women need two copies: $q^2 = 0.0064$, about **0.64%**, or roughly 1 in 156. That is why X-linked recessive traits are far commoner in men.

### Worked example 5 (hardest: selection against a recessive lethal)

If aa individuals all die before breeding, the allele frequency falls as $q_{n} = \dfrac{q_0}{1 + n q_0}$, so $\dfrac{1}{q_n} = \dfrac{1}{q_0} + n$. Starting from $q_0 = 0.1$, how many generations to halve it to 0.05? And to reach 0.01?

$n = 1/0.05 - 1/0.1 = 20 - 10 =$ **10 generations**; to reach 0.01, $n = 100 - 10 =$ **90 generations**. Each halving takes longer than the last, because as the allele becomes rare almost all copies sit in carriers that selection cannot see.

## A brief history of life

NCERT's outline (approximate; the dates in its figure are rounded and some differ from current estimates):

- First cellular forms about **2000 million years ago (mya)**; invertebrates active by about **500 mya**.
- **Jawless fish** around 350 mya by NCERT (fossils of jawless fish are now dated close to 500 mya).
- Plants invaded land first. **Lobe-finned fish** with stout fins could crawl onto mud: they were the ancestors of the first **amphibians**, about 350 mya. The **coelacanth**, a lobe-fin thought extinct, was caught off South Africa in 1938.
- **Reptiles** laid thick-shelled eggs that did not dry out, so they no longer needed water to breed. Dinosaurs dominated until they disappeared about **65 mya** (now dated to 66 mya, linked to an asteroid impact). Some small dinosaurs gave rise to birds.
- **Mammals**, mostly small, became diverse after the dinosaurs went; on the Australian island they radiated as marsupials.

## Human evolution

```figure The NCERT outline of human evolution, on a logarithmic time scale so that recent events are not squashed together. Brain sizes are NCERT's figures.
<svg viewBox="0 0 580 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Timeline of human evolution on a logarithmic time axis from 15 million years ago to 10,000 years ago, with NCERT dates">
<rect width="580" height="280" fill="#f7f8fe"/>
<g font-family="sans-serif" font-size="14" fill="#1b2160"><line x1="40.0" y1="150.0" x2="540.0" y2="150.0" stroke="#1b2160" stroke-width="2"/><line x1="81.8" y1="145.0" x2="81.8" y2="155.0" stroke="#1b2160" stroke-width="1.5"/><text x="81.8" y="172.0" font-size="13" text-anchor="middle" fill="#64748b">10 million</text><line x1="220.6" y1="145.0" x2="220.6" y2="155.0" stroke="#1b2160" stroke-width="1.5"/><text x="220.6" y="172.0" font-size="13" text-anchor="middle" fill="#64748b">1 million</text><line x1="359.4" y1="145.0" x2="359.4" y2="155.0" stroke="#1b2160" stroke-width="1.5"/><text x="359.4" y="172.0" font-size="13" text-anchor="middle" fill="#64748b">100,000</text><line x1="498.2" y1="145.0" x2="498.2" y2="155.0" stroke="#1b2160" stroke-width="1.5"/><text x="498.2" y="172.0" font-size="13" text-anchor="middle" fill="#64748b">10,000</text><text x="290.0" y="268.0" font-size="13" text-anchor="middle" fill="#64748b">years ago (each tick is ten times closer to today)</text><circle cx="57.3" cy="150" r="6" fill="#2a3bd1"/><line x1="57.3" y1="142.0" x2="57.3" y2="108.0" stroke="#2a3bd1" stroke-width="1.5"/><text x="57.3" y="84.0" font-size="13" text-anchor="middle" fill="#2a3bd1" font-weight="bold">Dryopithecus,</text><text x="57.3" y="100.0" font-size="13" text-anchor="middle" fill="#2a3bd1">Ramapithecus</text><circle cx="145.1" cy="150" r="6" fill="#15803d"/><line x1="145.1" y1="158.0" x2="145.1" y2="194.0" stroke="#15803d" stroke-width="1.5"/><text x="151.1" y="210.0" font-size="13" text-anchor="end" fill="#15803d" font-weight="bold">upright walkers</text><text x="151.1" y="226.0" font-size="13" text-anchor="end" fill="#15803d">in East Africa</text><circle cx="178.8" cy="150" r="6" fill="#b7791f"/><line x1="178.8" y1="142.0" x2="178.8" y2="108.0" stroke="#b7791f" stroke-width="1.5"/><text x="178.8" y="84.0" font-size="13" text-anchor="middle" fill="#b7791f" font-weight="bold">Australopithecines;</text><text x="178.8" y="100.0" font-size="13" text-anchor="middle" fill="#b7791f">H. habilis 650–800 cc</text><circle cx="196.2" cy="150" r="6" fill="#e8553a"/><line x1="196.2" y1="158.0" x2="196.2" y2="194.0" stroke="#e8553a" stroke-width="1.5"/><text x="190.2" y="210.0" font-size="13" text-anchor="start" fill="#e8553a" font-weight="bold">H. erectus</text><text x="190.2" y="226.0" font-size="13" text-anchor="start" fill="#e8553a">about 900 cc</text><circle cx="359.4" cy="150" r="6" fill="#7c3aed"/><line x1="359.4" y1="142.0" x2="359.4" y2="108.0" stroke="#7c3aed" stroke-width="1.5"/><text x="359.4" y="84.0" font-size="13" text-anchor="middle" fill="#7c3aed" font-weight="bold">Neanderthals 1400 cc</text><text x="359.4" y="100.0" font-size="13" text-anchor="middle" fill="#7c3aed">(100,000–40,000)</text><circle cx="462.8" cy="150" r="6" fill="#2a3bd1"/><line x1="462.8" y1="158.0" x2="462.8" y2="194.0" stroke="#2a3bd1" stroke-width="1.5"/><text x="462.8" y="210.0" font-size="13" text-anchor="middle" fill="#2a3bd1" font-weight="bold">cave art</text><circle cx="498.2" cy="150" r="6" fill="#15803d"/><line x1="498.2" y1="142.0" x2="498.2" y2="108.0" stroke="#15803d" stroke-width="1.5"/><text x="498.2" y="100.0" font-size="13" text-anchor="middle" fill="#15803d" font-weight="bold">farming</text><rect x="376.7" y="38" width="121.5" height="8" rx="3" fill="#e8553a" opacity="0.7"/><text x="372.7" y="46.0" font-size="13" text-anchor="end" fill="#e8553a">ice age, modern H. sapiens spreads</text><text x="290.0" y="22.0" font-size="13" text-anchor="middle" fill="#64748b">NCERT's dates; newer finds push H. sapiens back to about 300,000 years</text></g></svg>
```

NCERT's account:

- About **15 mya**: *Dryopithecus* (more ape-like) and *Ramapithecus* (more man-like) lived. Both were hairy and walked like gorillas and chimpanzees.
- **3 to 4 mya**: man-like primates in eastern Africa, probably not taller than 4 feet, walked upright.
- About **2 mya**: **Australopithecines** in the East African grasslands; they hunted with stone weapons but mainly ate fruit. **Homo habilis**, the first human-like being, had a brain of **650 to 800 cc** and probably did not eat meat.
- Fossils found in **Java in 1891** revealed **Homo erectus**, about **1.5 mya**, with a brain of about **900 cc**; it probably ate meat.
- **Neanderthal man**, brain about **1400 cc**, lived in the Near East and Central Asia between about **1,00,000 and 40,000 years ago**, used hides to protect the body and buried the dead.
- **Homo sapiens** arose in Africa and spread across the continents. NCERT places the rise of modern *H. sapiens* during the ice age between **75,000 and 10,000 years ago**. Prehistoric cave art appeared about **18,000 years ago** (the Bhimbetka rock shelters in Madhya Pradesh are a well-known Indian site of rock art); agriculture about **10,000 years ago**.

Where newer science differs (useful for interviews and IISER, not for NEET answers):

- *Ramapithecus* is now regarded as part of *Sivapithecus*, probably related to orangutans, not a human ancestor.
- Fossils from Jebel Irhoud in Morocco push *Homo sapiens* back to about **300,000 years ago**.
- DNA from Neanderthal bones shows that they interbred with *H. sapiens*; most people outside Africa carry a small percentage of Neanderthal DNA.

## Speciation, briefly

A **species** in the biological sense is a group whose members can interbreed and produce fertile offspring. New species form when populations are reproductively isolated:

- **Allopatric speciation**: a geographical barrier (river, mountain, sea) splits a population; the parts diverge.
- **Sympatric speciation**: new species arise in the same area, often in plants by **polyploidy** (a tetraploid cannot produce fertile offspring with its diploid parent).

## Shortcuts and traps

- **Fitness = reproductive success**, not strength or lifespan.
- **Natural selection acts on individuals but evolution happens to populations.**
- Homologous = same origin, divergent evolution. Analogous = same function, convergent evolution. Thorn of *Bougainvillea* and tendril of *Cucurbita*: homologous. Sweet potato and potato: analogous (root versus stem).
- Darwin's finches and Australian marsupials: **adaptive radiation**. Placental and marsupial look-alikes: **convergent evolution**.
- Mutation: random and directionless (de Vries). Darwin's variation: small and directional.
- Miller's gases: **CH₄, NH₃, H₂, water vapour** (no free O₂). His product: **amino acids**.
- In Hardy-Weinberg questions, start from $q^2$ (the recessive phenotype), never from the dominant phenotype, which mixes $p^2$ and $2pq$.
- For X-linked genes, affected-male frequency $= q$; affected-female $= q^2$.
- The founder effect is a type of **genetic drift**, not of natural selection.
- Brain sizes in order: *H. habilis* 650 to 800 cc < *H. erectus* 900 cc < Neanderthal 1400 cc.

## Test yourself

<details><summary>1. In a population, 9% of people cannot roll their tongue, a recessive trait. What percentage are heterozygous rollers?</summary>

$q^2 = 0.09$, $q = 0.3$, $p = 0.7$. Heterozygotes $2pq = 0.42$: **42%**.
</details>

<details><summary>2. Which pair is analogous: forelimbs of bat and whale, wings of bird and butterfly, or thorn of Bougainvillea and tendril of Cucurbita?</summary>

**Wings of bird and butterfly.** They do the same job but are built differently (bones and feathers versus chitin), the result of convergent evolution. The other two pairs are homologous.
</details>

<details><summary>3. A storm carries 10 birds to an empty island, and by chance none of them carries a common mainland allele. What is this called?</summary>

The **founder effect**, a form of **genetic drift**: the new population's allele frequencies differ from the source by chance, not because of selection.
</details>

<details><summary>4. Which gases did Miller use, and what did the experiment show and not show?</summary>

Methane, ammonia, hydrogen and water vapour, with electric sparks. It showed that **amino acids** can form from inorganic chemicals under conditions thought to resemble the early Earth. It did **not** produce a living cell or explain how self-copying systems arose.
</details>

<details><summary>5. Name the five conditions needed for Hardy-Weinberg equilibrium.</summary>

No mutation, no gene flow (migration), no genetic drift (a very large population), no natural selection, and random mating. Departure from any of them can change allele or genotype frequencies.
</details>

<details><summary>6. A recessive lethal allele has frequency 0.02. Roughly how many generations of complete selection would it take to fall to 0.01?</summary>

$1/q_n = 1/q_0 + n$, so $n = 1/0.01 - 1/0.02 = 100 - 50 =$ **50 generations**. Selection against a rare recessive is slow because most copies are hidden in heterozygotes.
</details>

<details><summary>7. Put in order of brain size: Neanderthal, Homo habilis, Homo erectus.</summary>

*Homo habilis* (650 to 800 cc) < *Homo erectus* (about 900 cc) < Neanderthal (about 1400 cc).
</details>

<details><summary>8. Which type of natural selection is shown when most babies are born near an average weight, and very light and very heavy babies have lower survival?</summary>

**Stabilising selection**: it favours the middle of the range and narrows the spread.
</details>
