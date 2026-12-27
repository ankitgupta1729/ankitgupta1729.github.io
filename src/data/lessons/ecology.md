---
slug: ecology
title: Ecology: populations, ecosystems, and biodiversity and its conservation
subject: Biology
unit: Health, technology and environment
exams: neet, iiser-nest
level: Class 12 to NEET level
summary: How populations are measured and how they grow (exponential and logistic models), how species interact, how an ecosystem captures and passes on energy (productivity, decomposition, food chains and ecological pyramids), and why biodiversity is unevenly spread, why it is being lost and how India conserves it, with dated counts of protected areas and Ramsar sites.
refs:
  - NCERT Biology Class 12, Chapters on Organisms and Populations, Ecosystem, Biodiversity and Conservation | https://ncert.nic.in/textbook.php?lebo1=0-13
  - OpenStax Biology 2e, Unit 8: Ecology | https://openstax.org/books/biology-2e/pages/44-introduction
  - PIB (Ministry of Environment): biosphere reserves backgrounder, November 2025 | https://pib.gov.in/PressReleasePage.aspx?PRID=2185715
  - Wikipedia: Protected areas of India | https://en.wikipedia.org/wiki/Protected_areas_of_India
sims:
  - tree-of-life | The tree of life in 3D
  - earth-through-time | Earth through time, with the mass extinctions, in 3D
---

## A pond in a jar

Fill a jar with pond water, a few water plants and some snails, seal it and leave it on a sunny windowsill. If you get the balance right, it can go on for months: the plants make sugar and oxygen from light, the snails eat the plants and breathe the oxygen, bacteria break down the snails' waste and dead leaves into nutrients, and the plants take those up again. Only light goes in, only heat comes out. The jar is a tiny **ecosystem**.

Now imagine the snails breed with no limit: soon they eat every plant and starve. Or add a fish that eats snails: the snail population is kept in check and the plants recover. Questions like these, about how many individuals there are, why their numbers change, and how energy and matter flow between them, are what **ecology** studies.

This lesson covers NCERT's three chapters as they stand in the rationalised book: **organisms and populations** (population attributes, growth and interactions), **ecosystem** (structure, productivity, decomposition, energy flow, pyramids), and **biodiversity and its conservation**. Ecological succession, nutrient cycles and the old chapter on environmental issues were dropped from the NEET syllabus from 2024, so they appear only in passing. Where species come from is in [evolution](/lessons/evolution), and how they are classified is in [diversity of life](/lessons/diversity-of-life).

## Populations and how they grow

### What a population is

A **population** is a group of individuals of the same species living in a well-defined area at a given time, sharing or competing for similar resources and potentially interbreeding. A single individual is born and dies; a population has **attributes** that an individual does not.

- **Birth rate** and **death rate**, expressed per capita. NCERT's examples: if a pond had 20 lotus plants last year and reproduction added 8 new plants, the birth rate is $8/20 = 0.4$ offspring per lotus per year. If 4 of 40 fruit flies in a laboratory population died in a week, the death rate is $4/40 = 0.1$ per fly per week.
- **Sex ratio**: for example, 60% females and 40% males.
- **Age distribution**: the percentage of individuals of a given age or age group. Plotted as bars, it gives an **age pyramid**. For human populations the shape shows the status: **expanding** (triangular, a broad base of young), **stable** (bell-shaped) or **declining** (urn-shaped, a narrow base).
- **Population density** ($N$): the number of individuals per unit area. Counting is not always practical or meaningful. A single huge banyan tree with a large canopy and 200 carrot grass plants in the same area are not well compared by numbers, so **percentage cover** or **biomass** is used instead. Where counting is impossible, **relative densities** serve: the number of fish caught per trap. Tigers in national parks are often counted indirectly from **pug marks** and **faecal pellets**.

### What changes a population

A population's density changes through four processes: **natality** (births, $B$), **mortality** (deaths, $D$), **immigration** (individuals of the same species coming in from elsewhere, $I$) and **emigration** (individuals leaving, $E$). Natality and immigration add; mortality and emigration subtract:

$$N_{t+1} = N_t + \left[(B + I) - (D + E)\right]$$

Under normal conditions births and deaths matter most; immigration and emigration matter when a new habitat is being colonised.

### Exponential growth

If resources (food and space) are **unlimited**, each species can realise fully its innate potential to grow in number. The population then grows **exponentially**. If $b$ is the per capita birth rate and $d$ the per capita death rate,

$$\frac{dN}{dt} = (b - d) N = rN$$

where $r = b - d$ is the **intrinsic rate of natural increase**, a measure of the inherent potential to grow. NCERT's values: **0.015** for the Norway rat, **0.12** for the flour beetle, and **0.0205** for the human population of India in 1981. Integrating gives

$$N_t = N_0\, e^{rt}$$

where $e$ is the base of natural logarithms (2.71828). Plotted, $N$ against time gives a **J-shaped curve**. Any species growing exponentially under unlimited resources can reach enormous densities quickly; Darwin made the same point about how even a slow-breeding animal like the elephant would overrun the Earth if unchecked.

### Logistic growth

No population has unlimited resources for long. Every habitat has a maximum number of individuals it can support, its **carrying capacity** ($K$). The **Verhulst-Pearl logistic** model builds this in:

$$\frac{dN}{dt} = rN\left(\frac{K - N}{K}\right)$$

When $N$ is small, the bracket is close to 1 and growth is nearly exponential. As $N$ approaches $K$, the bracket falls towards 0 and growth stops. The curve is **S-shaped (sigmoid)**, with a **lag phase**, a phase of acceleration, a phase of deceleration, and finally an **asymptote** at $K$. Since most animal populations face limited resources, NCERT calls the logistic model the more realistic one.

```figure Exponential growth (J-shaped) and logistic growth (S-shaped), computed with the same r and starting size. The logistic curve grows fastest when N is half of K and levels off at the carrying capacity.
<svg viewBox="0 0 580 320" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Population size against time: exponential growth curves upward without limit (J-shaped), logistic growth levels off at the carrying capacity K (S-shaped)">
<rect width="580" height="320" fill="#f7f8fe"/>
<g font-family="sans-serif" font-size="14" fill="#1b2160"><line x1="70.0" y1="250.0" x2="510.0" y2="250.0" stroke="#1b2160" stroke-width="1.5"/><line x1="70.0" y1="30.0" x2="70.0" y2="250.0" stroke="#1b2160" stroke-width="1.5"/><line x1="70.0" y1="250.0" x2="70.0" y2="255.0" stroke="#1b2160" stroke-width="1.5"/><text x="70.0" y="269.0" font-size="13" text-anchor="middle" fill="#1b2160">0</text><line x1="180.0" y1="250.0" x2="180.0" y2="255.0" stroke="#1b2160" stroke-width="1.5"/><text x="180.0" y="269.0" font-size="13" text-anchor="middle" fill="#1b2160">10</text><line x1="290.0" y1="250.0" x2="290.0" y2="255.0" stroke="#1b2160" stroke-width="1.5"/><text x="290.0" y="269.0" font-size="13" text-anchor="middle" fill="#1b2160">20</text><line x1="400.0" y1="250.0" x2="400.0" y2="255.0" stroke="#1b2160" stroke-width="1.5"/><text x="400.0" y="269.0" font-size="13" text-anchor="middle" fill="#1b2160">30</text><line x1="510.0" y1="250.0" x2="510.0" y2="255.0" stroke="#1b2160" stroke-width="1.5"/><text x="510.0" y="269.0" font-size="13" text-anchor="middle" fill="#1b2160">40</text><line x1="65.0" y1="250.0" x2="70.0" y2="250.0" stroke="#1b2160" stroke-width="1.5"/><text x="62.0" y="254.0" font-size="13" text-anchor="end" fill="#1b2160">0</text><line x1="65.0" y1="165.4" x2="70.0" y2="165.4" stroke="#1b2160" stroke-width="1.5"/><text x="62.0" y="169.4" font-size="13" text-anchor="end" fill="#1b2160">K/2</text><line x1="65.0" y1="80.8" x2="70.0" y2="80.8" stroke="#1b2160" stroke-width="1.5"/><text x="62.0" y="84.8" font-size="13" text-anchor="end" fill="#1b2160">K</text><line x1="70.0" y1="80.8" x2="510.0" y2="80.8" stroke="#64748b" stroke-width="1.2" stroke-dasharray="6 4"/><polyline points="70.0,246.6 71.1,246.5 72.2,246.4 73.3,246.4 74.4,246.3 75.5,246.2 76.6,246.1 77.7,246.0 78.8,245.9 79.9,245.8 81.0,245.7 82.1,245.5 83.2,245.4 84.3,245.3 85.4,245.2 86.5,245.1 87.6,245.0 88.7,244.8 89.8,244.7 90.9,244.6 92.0,244.4 93.1,244.3 94.2,244.1 95.3,244.0 96.4,243.8 97.5,243.7 98.6,243.5 99.7,243.4 100.8,243.2 101.9,243.0 103.0,242.8 104.1,242.7 105.2,242.5 106.3,242.3 107.4,242.1 108.5,241.9 109.6,241.7 110.7,241.5 111.8,241.2 112.9,241.0 114.0,240.8 115.1,240.6 116.2,240.3 117.3,240.1 118.4,239.8 119.5,239.6 120.6,239.3 121.7,239.0 122.8,238.8 123.9,238.5 125.0,238.2 126.1,237.9 127.2,237.6 128.3,237.3 129.4,236.9 130.5,236.6 131.6,236.3 132.7,235.9 133.8,235.6 134.9,235.2 136.0,234.8 137.1,234.4 138.2,234.1 139.3,233.6 140.4,233.2 141.5,232.8 142.6,232.4 143.7,231.9 144.8,231.5 145.9,231.0 147.0,230.5 148.1,230.0 149.2,229.5 150.3,229.0 151.4,228.5 152.5,227.9 153.6,227.4 154.7,226.8 155.8,226.2 156.9,225.6 158.0,225.0 159.1,224.4 160.2,223.7 161.3,223.0 162.4,222.4 163.5,221.7 164.6,220.9 165.7,220.2 166.8,219.5 167.9,218.7 169.0,217.9 170.1,217.1 171.2,216.2 172.3,215.4 173.4,214.5 174.5,213.6 175.6,212.7 176.7,211.7 177.8,210.8 178.9,209.8 180.0,208.8 181.1,207.7 182.2,206.7 183.3,205.6 184.4,204.4 185.5,203.3 186.6,202.1 187.7,200.9 188.8,199.6 189.9,198.4 191.0,197.1 192.1,195.7 193.2,194.3 194.3,192.9 195.4,191.5 196.5,190.0 197.6,188.5 198.7,186.9 199.8,185.3 200.9,183.7 202.0,182.0 203.1,180.3 204.2,178.5 205.3,176.7 206.4,174.9 207.5,173.0 208.6,171.0 209.7,169.0 210.8,167.0 211.9,164.9 213.0,162.7 214.1,160.5 215.2,158.2 216.3,155.9 217.4,153.5 218.5,151.1 219.6,148.6 220.7,146.0 221.8,143.4 222.9,140.7 224.0,137.9 225.1,135.1 226.2,132.2 227.3,129.2 228.4,126.1 229.5,123.0 230.6,119.8 231.7,116.5 232.8,113.1 233.9,109.6 235.0,106.1 236.1,102.4 237.2,98.7 238.3,94.9 239.4,90.9 240.5,86.9 241.6,82.8 242.7,78.6 243.8,74.2 244.9,69.8 246.0,65.2 247.1,60.5 248.2,55.7 249.3,50.8 250.4,45.8 251.5,40.6 252.6,35.3" fill="none" stroke="#e8553a" stroke-width="2.6"/><polyline points="70.0,246.6 71.1,246.5 72.2,246.4 73.3,246.4 74.4,246.3 75.5,246.2 76.6,246.1 77.7,246.0 78.8,245.9 79.9,245.8 81.0,245.7 82.1,245.6 83.2,245.5 84.3,245.4 85.4,245.2 86.5,245.1 87.6,245.0 88.7,244.9 89.8,244.8 90.9,244.6 92.0,244.5 93.1,244.4 94.2,244.2 95.3,244.1 96.4,243.9 97.5,243.8 98.6,243.6 99.7,243.5 100.8,243.3 101.9,243.2 103.0,243.0 104.1,242.8 105.2,242.6 106.3,242.5 107.4,242.3 108.5,242.1 109.6,241.9 110.7,241.7 111.8,241.5 112.9,241.3 114.0,241.1 115.1,240.9 116.2,240.7 117.3,240.5 118.4,240.2 119.5,240.0 120.6,239.8 121.7,239.5 122.8,239.3 123.9,239.0 125.0,238.7 126.1,238.5 127.2,238.2 128.3,237.9 129.4,237.6 130.5,237.4 131.6,237.1 132.7,236.8 133.8,236.5 134.9,236.1 136.0,235.8 137.1,235.5 138.2,235.2 139.3,234.8 140.4,234.5 141.5,234.1 142.6,233.7 143.7,233.4 144.8,233.0 145.9,232.6 147.0,232.2 148.1,231.8 149.2,231.4 150.3,231.0 151.4,230.6 152.5,230.1 153.6,229.7 154.7,229.2 155.8,228.8 156.9,228.3 158.0,227.8 159.1,227.3 160.2,226.8 161.3,226.3 162.4,225.8 163.5,225.3 164.6,224.8 165.7,224.2 166.8,223.7 167.9,223.1 169.0,222.5 170.1,222.0 171.2,221.4 172.3,220.8 173.4,220.2 174.5,219.6 175.6,218.9 176.7,218.3 177.8,217.6 178.9,217.0 180.0,216.3 181.1,215.6 182.2,214.9 183.3,214.2 184.4,213.5 185.5,212.8 186.6,212.1 187.7,211.3 188.8,210.6 189.9,209.8 191.0,209.0 192.1,208.3 193.2,207.5 194.3,206.7 195.4,205.9 196.5,205.0 197.6,204.2 198.7,203.4 199.8,202.5 200.9,201.7 202.0,200.8 203.1,199.9 204.2,199.0 205.3,198.1 206.4,197.2 207.5,196.3 208.6,195.4 209.7,194.5 210.8,193.5 211.9,192.6 213.0,191.6 214.1,190.7 215.2,189.7 216.3,188.7 217.4,187.8 218.5,186.8 219.6,185.8 220.7,184.8 221.8,183.8 222.9,182.8 224.0,181.8 225.1,180.7 226.2,179.7 227.3,178.7 228.4,177.6 229.5,176.6 230.6,175.6 231.7,174.5 232.8,173.5 233.9,172.4 235.0,171.4 236.1,170.3 237.2,169.3 238.3,168.2 239.4,167.2 240.5,166.1 241.6,165.0 242.7,164.0 243.8,162.9 244.9,161.9 246.0,160.8 247.1,159.8 248.2,158.7 249.3,157.7 250.4,156.6 251.5,155.6 252.6,154.5 253.7,153.5 254.8,152.4 255.9,151.4 257.0,150.4 258.1,149.4 259.2,148.4 260.3,147.3 261.4,146.3 262.5,145.3 263.6,144.3 264.7,143.3 265.8,142.4 266.9,141.4 268.0,140.4 269.1,139.5 270.2,138.5 271.3,137.6 272.4,136.6 273.5,135.7 274.6,134.8 275.7,133.8 276.8,132.9 277.9,132.0 279.0,131.2 280.1,130.3 281.2,129.4 282.3,128.5 283.4,127.7 284.5,126.8 285.6,126.0 286.7,125.2 287.8,124.4 288.9,123.6 290.0,122.8 291.1,122.0 292.2,121.2 293.3,120.5 294.4,119.7 295.5,119.0 296.6,118.2 297.7,117.5 298.8,116.8 299.9,116.1 301.0,115.4 302.1,114.7 303.2,114.0 304.3,113.4 305.4,112.7 306.5,112.1 307.6,111.4 308.7,110.8 309.8,110.2 310.9,109.6 312.0,109.0 313.1,108.4 314.2,107.8 315.3,107.3 316.4,106.7 317.5,106.2 318.6,105.6 319.7,105.1 320.8,104.6 321.9,104.1 323.0,103.6 324.1,103.1 325.2,102.6 326.3,102.2 327.4,101.7 328.5,101.2 329.6,100.8 330.7,100.4 331.8,99.9 332.9,99.5 334.0,99.1 335.1,98.7 336.2,98.3 337.3,97.9 338.4,97.5 339.5,97.2 340.6,96.8 341.7,96.4 342.8,96.1 343.9,95.7 345.0,95.4 346.1,95.1 347.2,94.7 348.3,94.4 349.4,94.1 350.5,93.8 351.6,93.5 352.7,93.2 353.8,92.9 354.9,92.7 356.0,92.4 357.1,92.1 358.2,91.9 359.3,91.6 360.4,91.3 361.5,91.1 362.6,90.9 363.7,90.6 364.8,90.4 365.9,90.2 367.0,90.0 368.1,89.7 369.2,89.5 370.3,89.3 371.4,89.1 372.5,88.9 373.6,88.7 374.7,88.5 375.8,88.4 376.9,88.2 378.0,88.0 379.1,87.8 380.2,87.7 381.3,87.5 382.4,87.3 383.5,87.2 384.6,87.0 385.7,86.9 386.8,86.7 387.9,86.6 389.0,86.5 390.1,86.3 391.2,86.2 392.3,86.1 393.4,85.9 394.5,85.8 395.6,85.7 396.7,85.6 397.8,85.5 398.9,85.3 400.0,85.2 401.1,85.1 402.2,85.0 403.3,84.9 404.4,84.8 405.5,84.7 406.6,84.6 407.7,84.5 408.8,84.4 409.9,84.4 411.0,84.3 412.1,84.2 413.2,84.1 414.3,84.0 415.4,83.9 416.5,83.9 417.6,83.8 418.7,83.7 419.8,83.6 420.9,83.6 422.0,83.5 423.1,83.4 424.2,83.4 425.3,83.3 426.4,83.2 427.5,83.2 428.6,83.1 429.7,83.1 430.8,83.0 431.9,83.0 433.0,82.9 434.1,82.9 435.2,82.8 436.3,82.8 437.4,82.7 438.5,82.7 439.6,82.6 440.7,82.6 441.8,82.5 442.9,82.5 444.0,82.4 445.1,82.4 446.2,82.4 447.3,82.3 448.4,82.3 449.5,82.2 450.6,82.2 451.7,82.2 452.8,82.1 453.9,82.1 455.0,82.1 456.1,82.0 457.2,82.0 458.3,82.0 459.4,81.9 460.5,81.9 461.6,81.9 462.7,81.9 463.8,81.8 464.9,81.8 466.0,81.8 467.1,81.8 468.2,81.7 469.3,81.7 470.4,81.7 471.5,81.7 472.6,81.6 473.7,81.6 474.8,81.6 475.9,81.6 477.0,81.6 478.1,81.5 479.2,81.5 480.3,81.5 481.4,81.5 482.5,81.5 483.6,81.5 484.7,81.4 485.8,81.4 486.9,81.4 488.0,81.4 489.1,81.4 490.2,81.4 491.3,81.3 492.4,81.3 493.5,81.3 494.6,81.3 495.7,81.3 496.8,81.3 497.9,81.3 499.0,81.3 500.1,81.2 501.2,81.2 502.3,81.2 503.4,81.2 504.5,81.2 505.6,81.2 506.7,81.2 507.8,81.2 508.9,81.2 510.0,81.1" fill="none" stroke="#2a3bd1" stroke-width="2.6"/><text x="232.8" y="55.4" font-size="13" text-anchor="end" fill="#e8553a" font-weight="bold">exponential (J)</text><text x="232.8" y="68.9" font-size="13" text-anchor="end" fill="#e8553a">dN/dt = rN</text><text x="499.0" y="102.8" font-size="13" text-anchor="end" fill="#2a3bd1" font-weight="bold">logistic (S)</text><text x="499.0" y="116.3" font-size="13" text-anchor="end" fill="#2a3bd1">dN/dt = rN(K − N)/K</text><text x="514.0" y="85.8" font-size="13" text-anchor="start" fill="#64748b">carrying</text><text x="514.0" y="101.8" font-size="13" text-anchor="start" fill="#64748b">capacity</text><circle cx="241.2" cy="165.4" r="4.5" fill="#2a3bd1"/><text x="249.2" y="183.4" font-size="13" text-anchor="start" fill="#2a3bd1">fastest growth at N = K/2</text><text x="290.0" y="300.0" font-size="13" text-anchor="middle" fill="#1b2160">time (illustrative units)</text><text x="26.0" y="140.0" font-size="13" text-anchor="middle" fill="#1b2160" transform="rotate(-90 26 140)">population size N</text></g></svg>
```

Why fastest at $K/2$? The growth rate $rN(K-N)/K$ is a product of two factors: $N$, which grows, and $(K - N)$, which shrinks. A product like $N(K - N)$ is largest when the two are equal, at $N = K/2$. This is a favourite trap: the population grows fastest in the **middle**, not at the start or the end.

### Life history, briefly

Populations evolve to maximise their **reproductive fitness** (Darwinian fitness, a high $r$) in their habitat. Under a particular set of selection pressures, organisms evolve towards the most efficient reproductive strategy: some breed only once in a lifetime (Pacific salmon, bamboo), others many times (most birds and mammals); some produce a large number of small offspring (oysters, pelagic fishes), others a small number of large offspring (birds, mammals). Ecologists suggest that life-history traits have evolved in relation to the constraints imposed by the abiotic and biotic components of the habitat.

## How species interact

No species can live alone: even plants need soil microbes to break down organic matter, and animals need plants for food. Interactions between two species are classified by their effect on each, written as $+$ (beneficial), $-$ (detrimental) or $0$ (neutral).

| Interaction | Species A | Species B | Example |
|---|---|---|---|
| **Mutualism** | + | + | lichens; mycorrhizae; fig and its wasp |
| **Competition** | − | − | flamingoes and fishes competing for zooplankton |
| **Predation** | + | − | tiger and deer; starfish *Pisaster* and invertebrates |
| **Parasitism** | + | − | lice on humans; *Cuscuta* on hedge plants |
| **Commensalism** | + | 0 | orchid on a mango branch; cattle egret and cattle |
| **Amensalism** | − | 0 | one species harmed, the other unaffected (an example often given: the mould *Penicillium* releasing penicillin, which kills nearby bacteria) |

Predation, parasitism and commensalism share a feature: the interacting species **live closely together**.

### Predation

Predation is nature's way of transferring the energy fixed by plants to higher trophic levels. Predators also keep prey populations under control, and they help maintain **species diversity** by reducing the intensity of competition among competing prey species.

- When the prickly pear cactus was introduced into **Australia** in the early 1930s, it spread rapidly over millions of hectares of rangeland. It was finally brought under control only after a cactus-feeding predator (a **moth**) from its natural habitat was introduced: the principle of **biological control**.
- In the rocky intertidal communities of the American Pacific coast, the starfish ***Pisaster*** is an important predator. In a field experiment, when all the starfish were removed from an enclosed area, **more than 10 species of invertebrates became extinct within a year**, because of interspecific competition (Robert Paine's experiment).
- Prey defend themselves: some insects and frogs are **cryptically coloured** (camouflaged); some are poisonous. The **Monarch butterfly** is highly distasteful to its predator (birds) because of a special chemical in its body, which it acquires during its caterpillar stage by feeding on a poisonous weed.
- Plants, which cannot run away, use **morphological defences** (thorns in *Acacia* and cactus) and **chemical defences**. *Calotropis* produces highly poisonous **cardiac glycosides**, so cattle and goats do not browse on it. Nicotine, caffeine, quinine, strychnine and opium are produced by plants as defences against grazers and browsers.

### Competition

Competition is common between totally unrelated species, too, when they depend on the same limited resource: in some shallow South American lakes, visiting **flamingoes** and resident **fishes** compete for their common food, zooplankton. Resources need not be limited for competition to occur: in **interference competition**, the feeding efficiency of one species may be reduced by the interfering and inhibitory presence of the other.

- The **Abingdon tortoise** in the Galápagos Islands became extinct within a decade after **goats** were introduced, apparently because of the goats' greater browsing efficiency.
- **Competitive release**: a species whose distribution is restricted to a small area by a superior competitor expands dramatically when the competitor is removed. **Connell's** experiments on the rocky sea coasts of Scotland showed that the larger and competitively superior barnacle ***Balanus*** dominates the intertidal area and excludes the smaller ***Chthamalus*** from that zone.
- **Gause's competitive exclusion principle**: two closely related species competing for the same resources cannot coexist indefinitely; the competitively inferior one will eventually be eliminated. This may be true if resources are limiting, but not otherwise.
- **Resource partitioning**: species facing competition can evolve ways to coexist. **MacArthur** showed that five closely related species of **warblers** living on the same tree avoided competition and coexisted because of behavioural differences in their foraging activities (they fed in different parts of the tree).

### Parasitism

Parasites live on or in a host, which provides both food and shelter. Many are **host-specific** (they can parasitise only a single species of host), so host and parasite tend to **co-evolve**. Adaptations include the **loss of unnecessary sense organs**, **adhesive organs or suckers** to cling to the host, **loss of the digestive system**, and **high reproductive capacity**. Life cycles are often complex: the **human liver fluke** depends on two intermediate hosts (a snail and a fish) to complete its life cycle, and the **malarial parasite** needs a vector (the mosquito) to spread to other hosts (see [immunity and disease](/lessons/immunity-and-disease)).

- **Ectoparasites** feed on the external surface of the host: **lice** on humans, **ticks** on dogs, many marine fish infested with ectoparasitic **copepods**, and ***Cuscuta***, a parasitic plant on hedge plants, which has lost its chlorophyll and leaves in the course of evolution and draws its nutrition from the host plant.
- **Endoparasites** live inside the host body, at different sites (liver, kidney, lungs, red blood cells). Their life cycles are more complex because of their extreme specialisation.
- **Brood parasitism**, in birds: the parasitic bird lays its eggs in the nest of its host and lets the host incubate them. The **cuckoo (koel)** lays eggs in the **crow's** nest; over evolution, the parasite's eggs have come to resemble the host's in size and colour, reducing the chance of the host detecting and ejecting them.

### Commensalism

One species benefits and the other is neither harmed nor benefited: an **orchid** growing as an epiphyte on a **mango** branch; **barnacles** growing on the back of a **whale**. The **cattle egret** forages close to grazing cattle: as the cattle move, they stir up and flush out insects from the vegetation that the egret then eats. The **sea anemone** has stinging tentacles; the **clown fish** living among them gets protection from predators, which stay away from the stinging tentacles, while the anemone does not appear to gain anything.

### Mutualism

Both species benefit.

- **Lichens**: an intimate mutualistic relationship between a **fungus** and photosynthesising **algae or cyanobacteria**.
- **Mycorrhizae**: associations between **fungi** and the **roots of higher plants**. The fungi help the plant absorb essential nutrients from the soil, while the plant provides the fungi with energy-yielding carbohydrates.
- **Plant-animal mutualism**: plants need animals to pollinate their flowers and disperse their seeds, and offer rewards (pollen, nectar, juicy fruit). Many species of **fig** trees have tight one-to-one relationships with pollinating species of **wasp**: a given fig species can be pollinated only by its partner wasp species. The female wasp uses the fruit not only as an egg-laying site but also uses the developing seeds within it to nourish her larvae; while searching for egg-laying sites, she pollinates the fig flowers.
- **Sexual deceit**: the Mediterranean orchid ***Ophrys*** has one petal that bears an uncanny resemblance to the female of a bee species in size, colour and markings. The male bee, attracted to what it perceives as a female, "pseudocopulates" with the flower and is dusted with pollen, which it transfers to another flower. If the female bee's colour patterns change even slightly during evolution, pollination success falls unless the orchid flower co-evolves.

## Ecosystems: structure, productivity and decomposition

### Structure

An **ecosystem** is a functional unit of nature, where living organisms interact among themselves and with their surrounding physical environment. Ecosystems vary greatly in size, from a small pond to a large forest or sea; some ecologists regard the entire biosphere as a global ecosystem. They are **terrestrial** (forest, grassland, desert) or **aquatic** (pond, lake, wetland, river, estuary), and some are **man-made** (crop fields, aquariums).

The interaction of **biotic** and **abiotic** components results in a physical structure characteristic of each type. Vertical distribution of different species occupying different levels is called **stratification**: in a forest, trees occupy the top layer, shrubs the second, and herbs and grasses the bottom.

A **pond** is a good self-sustainable example. Its **abiotic** component is the water with dissolved inorganic and organic substances and the rich soil deposit at the bottom; solar input, temperature cycles, day length and other climatic conditions regulate the functioning of the whole pond. **Autotrophs** include phytoplankton, some algae, and floating, submerged and marginal plants. **Consumers** are zooplankton and the free-swimming and bottom-dwelling forms. **Decomposers** are fungi, bacteria and flagellates, especially abundant at the bottom. The pond performs all the functions of any ecosystem: conversion of inorganic into organic material using radiant energy by the autotrophs; consumption of the autotrophs by heterotrophs; decomposition and mineralisation of dead organic matter to release minerals for reuse; and a **one-way flow of energy** towards the higher trophic levels and its dissipation as heat.

### Productivity

- **Primary production** is the amount of biomass or organic matter produced per unit area over a time period by plants during photosynthesis, expressed as weight (g m⁻²) or energy (kcal m⁻²). The **rate** of biomass production is **productivity**, expressed in g m⁻² yr⁻¹ or kcal m⁻² yr⁻¹, so that the productivity of different ecosystems can be compared.
- **Gross primary productivity (GPP)** is the rate of production of organic matter during photosynthesis. A considerable amount of GPP is used by plants in **respiration**.
- **Net primary productivity (NPP)** is GPP minus respiration losses ($R$):
$$\text{NPP} = \text{GPP} - R$$
NPP is the biomass available for consumption by heterotrophs (herbivores and decomposers).
- **Secondary productivity** is the rate of formation of new organic matter by consumers.

Primary productivity depends on the plant species in an area, environmental factors, availability of nutrients and the photosynthetic capacity of plants, so it varies across ecosystems. NCERT's figures: the annual NPP of the whole biosphere is approximately **170 billion tons** (dry weight) of organic matter; despite occupying about **70%** of the surface, the productivity of the **oceans is only 55 billion tons**. (Light and nutrients, especially nitrogen, limit ocean productivity.)

### Decomposition

Earthworms are the farmer's friends because they help in breaking down complex organic matter as well as loosening the soil. **Decomposers** break down complex organic matter into inorganic substances like carbon dioxide, water and nutrients. Dead plant remains (leaves, bark, flowers) and dead remains of animals, including faecal matter, constitute **detritus**, the raw material for decomposition. The steps:

1. **Fragmentation**: **detritivores** (such as earthworms) break down detritus into smaller particles.
2. **Leaching**: water-soluble inorganic nutrients go down into the soil horizon and get precipitated as unavailable salts.
3. **Catabolism**: bacterial and fungal **enzymes** degrade detritus into simpler inorganic substances.
4. **Humification**: leads to accumulation of a dark-coloured amorphous substance called **humus**, which is highly resistant to microbial action and decomposes at an extremely slow rate. Being colloidal, it serves as a reservoir of nutrients.
5. **Mineralisation**: the humus is further degraded by some microbes and inorganic nutrients are released.

Fragmentation, leaching and catabolism go on **simultaneously** on the detritus. Decomposition is largely an **oxygen-requiring** process. Its rate is controlled by the chemical composition of the detritus and by climate: it is **slower** if detritus is rich in **lignin and chitin**, and **quicker** if it is rich in **nitrogen and water-soluble substances** like sugars. **Warm and moist** environments favour it, whereas **low temperature and anaerobiosis** inhibit it, resulting in a build-up of organic material.

## Energy flow and ecological pyramids

### Energy flow

Except for deep-sea hydrothermal ecosystems, the **sun** is the only source of energy for all ecosystems on Earth. Of the incident solar radiation, **less than 50%** is **photosynthetically active radiation (PAR)**. Plants and photosynthetic bacteria (autotrophs) fix the sun's radiant energy to make food from simple inorganic materials, capturing only **2 to 10% of the PAR**, and this small amount sustains the entire living world.

Energy flows in **one direction**: from the sun to producers and then to consumers. Ecosystems are not exempt from the **second law of thermodynamics**: they need a constant supply of energy to synthesise the molecules they require, to counteract the universal tendency towards increasing disorderliness. The green plants are **producers**; all animals depend on them directly or indirectly, so they are **consumers** (heterotrophs): herbivores are **primary consumers**; animals that eat other animals that eat plants are **secondary consumers**, and so on.

- The **grazing food chain (GFC)** starts with producers: grass → goat → man.
- The **detritus food chain (DFC)** begins with dead organic matter and is made up of decomposers, the heterotrophic organisms, mainly fungi and bacteria (**saprotrophs**), which meet their energy and nutrient requirements by degrading dead organic matter.
- In an **aquatic** ecosystem, the GFC is the major conduit for energy flow. In a **terrestrial** ecosystem, a much larger fraction of energy flows through the **detritus food chain** than through the GFC.
- The DFC may be connected with the GFC at some levels: some organisms of the DFC are prey to GFC animals, and some animals like cockroaches and crows are **omnivores**. These natural interconnections of food chains make a **food web**.

Organisms occupy a place in the natural surroundings, or in a community, according to their feeding relationship with other organisms: their **trophic level**. Each trophic level has a certain mass of living material at a particular time, called the **standing crop**, measured as biomass or number per unit area.

The number of trophic levels in a GFC is restricted, because the transfer of energy follows the **10 per cent law**: only about **10%** of the energy is transferred to each trophic level from the lower one (Lindeman's rule, a name beyond NCERT). In nature it is possible to have so many levels (producer, herbivore, primary carnivore, secondary carnivore) in the GFC only because the base is large.

### Ecological pyramids

The base of each pyramid represents the producers (first trophic level); the apex represents the tertiary or top-level consumer. The three types are the pyramids of **number**, **biomass** and **energy**.

```figure Three ecological pyramids (schematic widths). Energy is always upright, because each level gets only about a tenth of the one below. Biomass in the sea can be inverted, because phytoplankton are few at any moment but multiply fast. Numbers on a single tree are inverted at the base: one producer supports many insects.
<svg viewBox="0 0 580 320" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Three ecological pyramids: an upright pyramid of energy following the ten per cent law, an inverted pyramid of biomass in the sea, and an inverted pyramid of numbers on a single tree">
<rect width="580" height="320" fill="#f7f8fe"/>
<g font-family="sans-serif" font-size="14" fill="#1b2160"><text x="100.0" y="26.0" font-size="14" text-anchor="middle" fill="#1b2160" font-weight="bold">Energy</text><text x="100.0" y="44.0" font-size="13" text-anchor="middle" fill="#64748b">always upright</text><rect x="15.0" y="246.0" width="170.0" height="40.0" rx="3" fill="#ffffff" stroke="#15803d" stroke-width="1.8"/><text x="100.0" y="271.0" font-size="13" text-anchor="middle" fill="#15803d" font-weight="bold">PP 10,000 J</text><rect x="36.0" y="202.0" width="128.0" height="40.0" rx="3" fill="#ffffff" stroke="#2a3bd1" stroke-width="1.8"/><text x="100.0" y="227.0" font-size="13" text-anchor="middle" fill="#2a3bd1" font-weight="bold">1,000</text><rect x="57.0" y="158.0" width="86.0" height="40.0" rx="3" fill="#ffffff" stroke="#b7791f" stroke-width="1.8"/><text x="100.0" y="183.0" font-size="13" text-anchor="middle" fill="#b7791f" font-weight="bold">100</text><rect x="78.0" y="114.0" width="44.0" height="40.0" rx="3" fill="#ffffff" stroke="#e8553a" stroke-width="1.8"/><text x="100.0" y="139.0" font-size="13" text-anchor="middle" fill="#e8553a" font-weight="bold">10</text><text x="290.0" y="26.0" font-size="14" text-anchor="middle" fill="#1b2160" font-weight="bold">Biomass in the sea</text><text x="290.0" y="44.0" font-size="13" text-anchor="middle" fill="#64748b">inverted</text><rect x="236.0" y="246.0" width="108.0" height="40.0" rx="3" fill="#ffffff" stroke="#15803d" stroke-width="1.8"/><text x="290.0" y="271.0" font-size="13" text-anchor="middle" fill="#15803d" font-weight="bold">phytoplankton</text><rect x="205.0" y="202.0" width="170.0" height="40.0" rx="3" fill="#ffffff" stroke="#2a3bd1" stroke-width="1.8"/><text x="290.0" y="227.0" font-size="13" text-anchor="middle" fill="#2a3bd1" font-weight="bold">fish, zooplankton</text><text x="480.0" y="26.0" font-size="14" text-anchor="middle" fill="#1b2160" font-weight="bold">Numbers on a tree</text><text x="480.0" y="44.0" font-size="13" text-anchor="middle" fill="#64748b">inverted base</text><rect x="458.0" y="246.0" width="44.0" height="40.0" rx="3" fill="#ffffff" stroke="#15803d" stroke-width="1.8"/><text x="480.0" y="271.0" font-size="13" text-anchor="middle" fill="#15803d" font-weight="bold">1 tree</text><rect x="395.0" y="202.0" width="170.0" height="40.0" rx="3" fill="#ffffff" stroke="#2a3bd1" stroke-width="1.8"/><text x="480.0" y="227.0" font-size="13" text-anchor="middle" fill="#2a3bd1" font-weight="bold">insects</text><rect x="425.0" y="158.0" width="110.0" height="40.0" rx="3" fill="#ffffff" stroke="#b7791f" stroke-width="1.8"/><text x="480.0" y="183.0" font-size="13" text-anchor="middle" fill="#b7791f" font-weight="bold">birds</text><text x="100.0" y="310.0" font-size="13" text-anchor="middle" fill="#64748b">about 10% passed up each level</text><text x="290.0" y="310.0" font-size="13" text-anchor="middle" fill="#64748b">producers few, turn over fast</text><text x="480.0" y="310.0" font-size="13" text-anchor="middle" fill="#64748b">one producer, many herbivores</text></g></svg>
```

- **Energy**: always **upright**, never inverted, because when energy flows from one trophic level to the next some energy is always lost as heat at each step. Each bar indicates the amount of energy present at each trophic level in a given time or annually per unit area.
- **Biomass**: usually upright in terrestrial ecosystems. In the **sea** it is generally **inverted**, because the biomass of fishes far exceeds that of phytoplankton (which are small and reproduce very fast, so the standing crop at any moment is small though productivity is high).
- **Number**: usually upright (grassland), but in a **single tree** it is inverted at the base: one tree supports a large number of insects, which feed a smaller number of birds.

**Limitations** of ecological pyramids (NCERT): they do not take into account the same species belonging to two or more trophic levels; they assume a simple food chain, which almost never exists in nature, and do not accommodate a food web; and **saprophytes are not given any place** in them, even though they play a vital role in the ecosystem.

(The nutrient cycles and ecological succession that used to follow here are no longer in the NEET syllabus. In one line each: matter, unlike energy, **cycles** through an ecosystem; and communities change in a predictable sequence over time, from pioneer species to a stable **climax community**.)

## Biodiversity: how much, where and why it matters

### Levels and numbers

**Biodiversity** is the term popularised by the sociobiologist **Edward Wilson** to describe the combined diversity at all levels of biological organisation.

- **Genetic diversity**: a single species can show high diversity at the genetic level over its distributional range. The medicinal plant ***Rauwolfia vomitoria*** growing in different Himalayan ranges shows variation in the potency and concentration of the active chemical (**reserpine**) it produces. India has more than **50,000 genetically different strains of rice** and **1,000 varieties of mango** (NCERT's figures).
- **Species diversity**: diversity at the species level. The **Western Ghats** have a greater amphibian species diversity than the Eastern Ghats.
- **Ecological diversity**: at the ecosystem level. India, with its deserts, rain forests, mangroves, coral reefs, wetlands, estuaries and alpine meadows, has greater ecosystem diversity than a Scandinavian country like Norway.

How many species are there? The IUCN (2004) put the total number of plant and animal species described so far at slightly more than **1.5 million**. Estimates of the total, described or not, vary widely; the ecologist **Robert May** places the global species diversity at about **7 million**, a conservative and scientifically sound estimate. More than **70%** of all recorded species are animals, and among animals **insects** are the most species-rich group (more than 70% of all animals). Although **India** has only **2.4%** of the world's land area, its share of global species diversity is an impressive **8.1%**, which makes it one of the **12 mega-diversity countries** (NCERT). Nearly **45,000 species of plants** and **twice as many animals** have been recorded from India.

### Patterns of biodiversity

**Latitudinal gradients**: in general, species diversity **decreases** as we move **away from the equator** towards the poles. Tropical areas (latitudinal range 23.5° N to 23.5° S) harbour more species than temperate or polar areas. NCERT's examples: **Colombia**, near the equator, has nearly **1,400 species of birds**, while **New York** at 41° N has **105** and **Greenland** at 71° N only **56**; **India**, with much of its land area in the tropics, has more than **1,200** species of birds. A forest in a tropical region like Ecuador has up to 10 times as many species of vascular plants as a forest of equal area in a temperate region like the Midwest of the USA. The largely tropical **Amazonian rain forest** in South America has the greatest biodiversity on Earth: more than 40,000 species of plants, 3,000 of fishes, 1,300 of birds, 427 of mammals, 427 of amphibians, 378 of reptiles and more than 1,25,000 invertebrates.

Why are the tropics so rich? Ecologists and evolutionary biologists have proposed several hypotheses:

1. **Speciation is generally a function of time.** Temperate regions were subjected to frequent glaciations in the past, while tropical latitudes have remained relatively undisturbed for millions of years and so had a long evolutionary time for species diversification.
2. Tropical environments, unlike temperate ones, are **less seasonal**, relatively more constant and predictable. Such constant environments promote **niche specialisation** and lead to greater species diversity.
3. There is **more solar energy** available in the tropics, which contributes to **higher productivity**; this in turn might contribute indirectly to greater diversity.

**Species-area relationships**: during his pioneering and extensive explorations in the wilderness of South American jungles, the German naturalist and geographer **Alexander von Humboldt** observed that within a region, species richness **increased with increasing explored area**, but only up to a limit. The relation between species richness and area for a wide variety of taxa (angiosperm plants, birds, bats, freshwater fishes) turns out to be a **rectangular hyperbola**. On a logarithmic scale, it is a **straight line**:

$$\log S = \log C + Z \log A$$

where $S$ is species richness, $A$ is area, $Z$ is the slope of the line (the regression coefficient) and $C$ is the $Y$-intercept. Ecologists have discovered that the value of $Z$ lies in the range of **0.1 to 0.2**, regardless of the taxonomic group or the region. But for species-area relationships among **very large areas like entire continents**, the slope is much **steeper**, with $Z$ in the range of **0.6 to 1.2**. For frugivorous (fruit-eating) birds and mammals in the tropical forests of different continents, the slope is **1.15**.

```figure The species-area relationship on log-log axes (schematic lines with typical slopes). Within a region the slope Z is about 0.1 to 0.2; across very large areas such as whole continents it is much steeper.
<svg viewBox="0 0 560 320" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Species-area relationship on log-log axes: species richness rises as a straight line with slope Z, about 0.15 within a region and about 1 across very large areas like continents">
<rect width="560" height="320" fill="#f7f8fe"/>
<g font-family="sans-serif" font-size="14" fill="#1b2160"><line x1="80.0" y1="250.0" x2="500.0" y2="250.0" stroke="#1b2160" stroke-width="1.5"/><line x1="80.0" y1="30.0" x2="80.0" y2="250.0" stroke="#1b2160" stroke-width="1.5"/><line x1="80.0" y1="250.0" x2="80.0" y2="255.0" stroke="#1b2160" stroke-width="1.5"/><text x="80.0" y="269.0" font-size="13" text-anchor="middle" fill="#1b2160">1</text><line x1="220.0" y1="250.0" x2="220.0" y2="255.0" stroke="#1b2160" stroke-width="1.5"/><text x="220.0" y="269.0" font-size="13" text-anchor="middle" fill="#1b2160">10²</text><line x1="360.0" y1="250.0" x2="360.0" y2="255.0" stroke="#1b2160" stroke-width="1.5"/><text x="360.0" y="269.0" font-size="13" text-anchor="middle" fill="#1b2160">10⁴</text><line x1="500.0" y1="250.0" x2="500.0" y2="255.0" stroke="#1b2160" stroke-width="1.5"/><text x="500.0" y="269.0" font-size="13" text-anchor="middle" fill="#1b2160">10⁶</text><line x1="75.0" y1="250.0" x2="80.0" y2="250.0" stroke="#1b2160" stroke-width="1.5"/><text x="72.0" y="254.0" font-size="13" text-anchor="end" fill="#1b2160">1</text><line x1="75.0" y1="195.0" x2="80.0" y2="195.0" stroke="#1b2160" stroke-width="1.5"/><text x="72.0" y="199.0" font-size="13" text-anchor="end" fill="#1b2160">10</text><line x1="75.0" y1="140.0" x2="80.0" y2="140.0" stroke="#1b2160" stroke-width="1.5"/><text x="72.0" y="144.0" font-size="13" text-anchor="end" fill="#1b2160">100</text><line x1="75.0" y1="85.0" x2="80.0" y2="85.0" stroke="#1b2160" stroke-width="1.5"/><text x="72.0" y="89.0" font-size="13" text-anchor="end" fill="#1b2160">10³</text><line x1="75.0" y1="30.0" x2="80.0" y2="30.0" stroke="#1b2160" stroke-width="1.5"/><text x="72.0" y="34.0" font-size="13" text-anchor="end" fill="#1b2160">10⁴</text><polyline points="80.0,184.0 87.0,183.2 94.0,182.3 101.0,181.5 108.0,180.7 115.0,179.9 122.0,179.1 129.0,178.2 136.0,177.4 143.0,176.6 150.0,175.8 157.0,174.9 164.0,174.1 171.0,173.3 178.0,172.4 185.0,171.6 192.0,170.8 199.0,170.0 206.0,169.2 213.0,168.3 220.0,167.5 227.0,166.7 234.0,165.8 241.0,165.0 248.0,164.2 255.0,163.4 262.0,162.6 269.0,161.7 276.0,160.9 283.0,160.1 290.0,159.2 297.0,158.4 304.0,157.6 311.0,156.8 318.0,155.9 325.0,155.1 332.0,154.3 339.0,153.5 346.0,152.7 353.0,151.8 360.0,151.0 367.0,150.2 374.0,149.3 381.0,148.5 388.0,147.7 395.0,146.9 402.0,146.1 409.0,145.2 416.0,144.4 423.0,143.6 430.0,142.8 437.0,141.9 444.0,141.1 451.0,140.3 458.0,139.5 465.0,138.6 472.0,137.8 479.0,137.0 486.0,136.1 493.0,135.3 500.0,134.5" fill="none" stroke="#2a3bd1" stroke-width="2.6"/><polyline points="290.0,159.2 297.0,155.1 304.0,151.0 311.0,146.9 318.0,142.8 325.0,138.6 332.0,134.5 339.0,130.4 346.0,126.2 353.0,122.1 360.0,118.0 367.0,113.9 374.0,109.8 381.0,105.6 388.0,101.5 395.0,97.4 402.0,93.2 409.0,89.1 416.0,85.0 423.0,80.9 430.0,76.8 437.0,72.6 444.0,68.5 451.0,64.4 458.0,60.2 465.0,56.1 472.0,52.0 479.0,47.9 486.0,43.7 493.0,39.6 500.0,35.5" fill="none" stroke="#e8553a" stroke-width="2.6" stroke-dasharray="7 4"/><text x="496.0" y="124.5" font-size="13" text-anchor="end" fill="#2a3bd1" font-weight="bold">Z ≈ 0.1 to 0.2</text><text x="496.0" y="160.5" font-size="13" text-anchor="end" fill="#2a3bd1">within a region</text><text x="373.0" y="81.8" font-size="13" text-anchor="end" fill="#e8553a" font-weight="bold">steeper: Z ≈ 0.6 to 1.2</text><text x="373.0" y="97.8" font-size="13" text-anchor="end" fill="#e8553a">across whole continents</text><text x="290.0" y="300.0" font-size="13" text-anchor="middle" fill="#1b2160">area A (log scale)</text><text x="30.0" y="140.0" font-size="13" text-anchor="middle" fill="#1b2160" transform="rotate(-90 30 140)">species S (log scale)</text><text x="101.0" y="68.5" font-size="14" text-anchor="start" fill="#1b2160" font-weight="bold">log S = log C + Z log A</text></g></svg>
```

### Does diversity matter to an ecosystem?

For many decades ecologists believed that communities with more species tend to be more **stable** than those with fewer. **David Tilman's** long-term ecosystem experiments, using outdoor plots, found that plots with more species showed **less year-to-year variation** in total biomass. He also showed that in his experiments, increased diversity contributed to **higher productivity**.

The Stanford ecologist **Paul Ehrlich** gave an analogy, the **rivet popper hypothesis**. In an airplane (the ecosystem) all parts are joined together using thousands of rivets (species). If every passenger travelling in it starts popping a rivet to take home (causing a species to become extinct), it may not affect flight safety initially, but as more and more rivets are removed, the plane becomes dangerously weak over time. Furthermore, which rivet is removed may also be critical: loss of rivets on the wings (key species that drive major ecosystem functions) is obviously a more serious threat than loss of a few rivets on the seats or windows inside the plane.

### Why we should conserve it

NCERT groups the reasons into three categories.

- **Narrowly utilitarian**: humans derive countless direct economic benefits from nature: food (cereals, pulses, fruits), firewood, fibre, construction material, and industrial products (tannins, lubricating oils, dyes, resins, perfumes), and products of medicinal importance. More than **25%** of the drugs currently sold in the market worldwide are derived from plants, and **25,000 species** of plants contribute to the traditional medicines used by native peoples around the world. Exploring molecular, genetic and species-level diversity for products of economic importance is **bioprospecting**.
- **Broadly utilitarian**: biodiversity plays a major role in many ecosystem services that nature provides. NCERT notes that the fast-dwindling **Amazon forest** is estimated to produce, through photosynthesis, about **20% of the total oxygen** in the Earth's atmosphere (a widely quoted figure that many scientists dispute, because the forest also consumes most of the oxygen it makes; know it for NEET, but be aware). Pollination by bees, bumblebees, birds and bats is another service, without which plants cannot give us fruits or seeds. There are intangible benefits as well: the aesthetic pleasures of walking through thick woods, watching spring flowers in full bloom or waking up to a bulbul's song.
- **Ethical**: every species has an intrinsic value, even if it may not be of current or any economic value to us. We have a moral duty to care for their well-being and pass on our biological legacy in good order to future generations.

## The loss of biodiversity and how India conserves it

### How fast, and why

The colonisation of tropical Pacific islands by humans is said to have led to the extinction of more than **2,000 species of native birds**. The IUCN Red List (2004) documents the extinction of **784 species** (including 338 vertebrates, 359 invertebrates and 87 plants) in the last 500 years. Some examples of recent extinctions include the **dodo** (Mauritius), **quagga** (Africa), **thylacine** (Australia), **Steller's sea cow** (Russia) and **three subspecies of tiger** (Bali, Javan, Caspian). The last twenty years alone (to the time NCERT was written) have witnessed the disappearance of 27 species. Careful analysis of records shows that extinctions across taxa are not random: some groups, like **amphibians**, appear to be more vulnerable.

There have been **five episodes of mass extinction** in the history of life on Earth. The current, "**sixth extinction**" differs in that its rates are faster: estimated to be **100 to 1,000 times** faster than in the pre-human times, and **humans are responsible**.

The causes, the "**Evil Quartet**":

1. **Habitat loss and fragmentation**: the most important cause driving animals and plants to extinction. The most dramatic examples are in tropical rain forests. Once covering more than **14%** of the Earth's land surface, these rain forests now cover **no more than 6%**. The **Amazon** rain forest, so huge that it is called the "lungs of the planet", is being cut and cleared for cultivating soya beans or converted to grasslands for raising beef cattle. When large habitats are broken up into small fragments, mammals and birds requiring large territories, and certain animals with migratory habits, are badly affected.
2. **Over-exploitation**: when "need" turns to "greed". Many species extinctions in the last 500 years (Steller's sea cow, passenger pigeon) were due to over-exploitation by humans. Many marine fish populations around the world are over-harvested.
3. **Alien species invasions**: when alien species are introduced unintentionally or deliberately, some of them turn invasive and cause decline or extinction of indigenous species. The **Nile perch** introduced into **Lake Victoria** in East Africa led eventually to the extinction of an ecologically unique assemblage of more than **200 species of cichlid fish**. Invasive weeds like **carrot grass (*Parthenium*)**, ***Lantana*** and **water hyacinth (*Eichhornia*)** pose a threat to native species in India. The recent illegal introduction of the **African catfish *Clarias gariepinus*** for aquaculture poses a threat to the indigenous catfishes in Indian rivers.
4. **Co-extinctions**: when a species becomes extinct, the plant and animal species associated with it in an obligatory way also become extinct. When a host fish species becomes extinct, its unique assemblage of parasites meets the same fate. Another example is a coevolved plant-pollinator mutualism, where extinction of one invariably leads to the extinction of the other.

### In situ conservation (on site)

Conserving species in their natural habitats protects the whole ecosystem, and with it the species.

- **Biodiversity hotspots**: regions with very high levels of species richness and high degree of **endemism** (species confined to that region and not found anywhere else). Initially 25 were identified; NCERT gives the total as **34**, with **three** covering India's rich biodiversity regions: the **Western Ghats and Sri Lanka**, the **Indo-Burma** region and the **Himalaya**. Conservation International's current list has **36**, and also counts **Sundaland** (which includes the Nicobar Islands) as partly Indian, making **four**. Although all the hotspots put together cover **less than 2%** of the Earth's land area, the number of species they collectively harbour is extremely high, and strict protection of these hotspots could reduce the ongoing mass extinctions by almost **30%**.
- **Protected areas**: biosphere reserves, national parks and wildlife sanctuaries. As of the latest official counts we could confirm, India has **18 biosphere reserves**, of which **13** are part of UNESCO's World Network of Biosphere Reserves (PIB, November 2025); about **106 national parks** and over **560 wildlife sanctuaries** (Wildlife Institute of India database, January 2023). NCERT's older figures were 14, 90 and 448 respectively, so expect exam questions to quote either set; the counts change as new areas are notified.
- **Ramsar sites**: wetlands of international importance designated under the **Ramsar Convention** (1971). India had **103** Ramsar sites as of late **October 2026**, after the Sukhna wetland in Chandigarh and Sauj Jheel in Uttar Pradesh were added (as reported at the time). The count has risen rapidly in recent years, so check the latest figure.
- **Sacred groves**: India has a history of religious and cultural traditions that emphasised protection of nature. In many cultures, tracts of forest were set aside, and all the trees and wildlife within were venerated and given total protection. Such sacred groves are found in the **Khasi and Jaintia Hills in Meghalaya**, the **Aravalli Hills of Rajasthan**, the **Western Ghat regions of Karnataka and Maharashtra**, and the **Sarguja, Chanda and Bastar areas of Madhya Pradesh** (now partly in Chhattisgarh). In Meghalaya, the sacred groves are the last refuges for a large number of rare and threatened plants.

### Ex situ conservation (off site)

Threatened animals and plants are taken out of their natural habitat and placed in special settings where they can be protected and given special care: **zoological parks, botanical gardens and wildlife safari parks**. Many animals that have become extinct in the wild continue to be maintained in zoological parks. In recent years, ex situ conservation has advanced beyond keeping threatened species: gametes of threatened species can be preserved in viable and fertile condition for long periods using **cryopreservation**; eggs can be fertilised **in vitro**; and plants can be propagated using **tissue culture** methods. Seeds of different genetic strains of commercially important plants can be kept for long periods in **seed banks**.

### International efforts

Biodiversity knows no political boundaries, so its conservation is a collective responsibility of all nations. The historic Convention on Biological Diversity (**"The Earth Summit"**) held in **Rio de Janeiro in 1992** called upon all nations to take appropriate measures for conservation of biodiversity and sustainable utilisation of its benefits. In a follow-up, the **World Summit on Sustainable Development** held in **2002 in Johannesburg**, South Africa, 190 countries pledged their commitment to achieve, by 2010, a significant reduction in the current rate of biodiversity loss at global, regional and local levels. (That target was not met; since 2022 the Kunming-Montreal Global Biodiversity Framework, beyond NCERT, aims to protect 30% of land and sea by 2030.)

The **Red Data Book**, kept by the **IUCN** (International Union for Conservation of Nature), lists threatened species and their status (critically endangered, endangered, vulnerable and so on); its current form is the online IUCN Red List.

## Worked examples

### Example 1 (easy): birth and death rates

A pond had 40 frogs at the start of the year. During the year 16 tadpoles survived to become frogs and 6 frogs died. No frogs moved in or out. Find the per capita birth rate, death rate and the population at the end of the year.

Birth rate $= 16/40 =$ **0.4 per frog per year**; death rate $= 6/40 =$ **0.15 per frog per year**; $N = 40 + 16 - 6 =$ **50**.

### Example 2 (medium): exponential growth

India's intrinsic rate of natural increase in 1981 was $r = 0.0205$ per year (NCERT). Starting from 1000 people, how many would there be after 10 years of exponential growth at this rate, and how long would the population take to double?

$N_{10} = 1000\, e^{0.0205 \times 10} = 1000\, e^{0.205} \approx$ **1228**. Doubling time $= \ln 2 / r = 0.693/0.0205 \approx$ **34 years**. (For the flour beetle, with $r = 0.12$ per day in NCERT's table, the doubling time is under 6 days.)

### Example 3 (medium): reading the logistic equation

A fish population has $K = 10{,}000$ and $r = 0.5$ per year. Find the growth rate $dN/dt$ when $N$ is 1000, 5000 and 9000. At which size should fishing be allowed to keep the population growing fastest?

$dN/dt = 0.5 N (10000 - N)/10000$. At 1000: $0.5 \times 1000 \times 0.9 =$ **450 per year**. At 5000: $0.5 \times 5000 \times 0.5 =$ **1250 per year**. At 9000: $0.5 \times 9000 \times 0.1 =$ **450 per year**. Growth is fastest at $N = K/2 =$ **5000**, which is why fisheries managers aim to keep stocks near half the carrying capacity.

### Example 4 (medium): the 10 per cent law

In a grassland food chain, grass → grasshopper → frog → snake → hawk, the grass fixes 20,000 J. Using the 10 per cent law, how much energy reaches each consumer, and which one is the tertiary consumer?

Each step passes on a tenth: grasshopper (primary consumer) **2,000 J**, frog (secondary) **200 J**, snake (tertiary) **20 J**, hawk (quaternary) **2 J**. So the **snake** is the tertiary consumer. Losing about 90% at every step is why food chains rarely have more than four or five levels.

### Example 5 (exam level): finding Z

On a set of islands, an island of 10 km² has 50 species of birds and one of 1000 km² has 100. Find $Z$ in $\log S = \log C + Z \log A$. Is it in the expected range?

$Z = \dfrac{\log 100 - \log 50}{\log 1000 - \log 10} = \dfrac{\log 2}{2} = \dfrac{0.301}{2} \approx$ **0.15**, right in the range 0.1 to 0.2. A hundredfold increase in area only doubles the species.

### Example 6 (exam level): what does a tenfold loss of area cost?

If habitat area shrinks to one-tenth, what fraction of species remains when $Z = 0.15$, and when $Z = 1.15$?

$S \propto A^Z$, so the species fall by a factor of $10^Z$. For $Z = 0.15$: $10^{0.15} \approx 1.41$, so about $1/1.41 \approx$ **71%** of species remain (in the long run). For $Z = 1.15$: $10^{1.15} \approx 14.1$, so only about **7%** remain. Steep slopes, as for tropical frugivores across continents, make habitat loss far more damaging.

## Shortcuts and traps

- $N_{t+1} = N_t + [(B + I) - (D + E)]$: births and immigration add, deaths and emigration subtract.
- Exponential: $dN/dt = rN$, **J-shaped**. Logistic: $dN/dt = rN(K - N)/K$, **S-shaped**, fastest at **K/2**.
- $r$ values: Norway rat 0.015, flour beetle 0.12, India (1981) 0.0205.
- Age pyramids: triangular = expanding, bell = stable, urn = declining.
- Interactions: mutualism (+,+), competition (−,−), predation and parasitism (+,−), commensalism (+,0), amensalism (−,0).
- *Pisaster* removal → over 10 invertebrate species lost (predators maintain diversity). Prickly pear in Australia → controlled by a moth (biological control).
- Connell: ***Balanus*** excludes ***Chthamalus***. MacArthur: five **warblers** partition one tree. Gause: competitive exclusion.
- Brood parasitism: **koel in crow's nest**. Sexual deceit: ***Ophrys***. Fig and **wasp**: one-to-one mutualism. Clown fish and sea anemone: commensalism.
- NPP = GPP − R. Biosphere NPP about **170 billion tons**; oceans only **55 billion tons**.
- Decomposition steps: fragmentation, leaching, catabolism, humification, mineralisation. Slowed by **lignin, chitin, cold, anaerobic** conditions.
- PAR is under 50% of sunlight; plants capture **2 to 10% of PAR**. 10 per cent law between levels.
- Pyramid of **energy is never inverted**. Biomass inverted in the **sea**; numbers inverted on a **tree**.
- Terrestrial: more energy through **DFC**; aquatic: through **GFC**.
- Latitudinal gradient: Colombia ~1,400 birds, New York 105, Greenland 56, India over 1,200.
- Species-area: $Z$ = 0.1 to 0.2 normally; 0.6 to 1.2 for continents; **1.15** for tropical frugivores.
- Evil Quartet: habitat loss (main), over-exploitation, alien species, co-extinction. Nile perch → over 200 cichlids lost.
- Hotspots: under 2% of land, could cut extinctions by about 30%. NCERT says 34 total, 3 in India; current list 36, 4 in India.
- Sacred groves: Khasi and Jaintia Hills (Meghalaya), Aravalli (Rajasthan), Western Ghats (Karnataka, Maharashtra), Sarguja, Chanda, Bastar.
- Earth Summit: **Rio 1992**; WSSD: **Johannesburg 2002**.

## Test yourself

<details><summary>1. In a logistic population, at what size is the growth rate highest, and why not at the start?</summary>

At $N = K/2$. The rate $rN(K - N)/K$ is the product of $N$ (small at the start) and $(K - N)$ (small near the end); the product is largest when they are equal. At the start there are too few individuals to add many new ones, even though resources are plentiful.
</details>

<details><summary>2. Name the interaction and give the signs: a koel laying eggs in a crow's nest; an orchid on a mango branch; a fungus and an alga forming a lichen.</summary>

Koel and crow: **brood parasitism** (+, −). Orchid on mango: **commensalism** (+, 0). Lichen: **mutualism** (+, +).
</details>

<details><summary>3. What happened when Pisaster starfish were removed from an intertidal area, and what does it show?</summary>

More than **10 species of invertebrates became extinct within a year**, because without the predator, competition among the prey intensified and the superior competitors eliminated the others. It shows that predators help **maintain species diversity**.
</details>

<details><summary>4. Why is the pyramid of energy never inverted, while the pyramid of biomass in the sea is?</summary>

At each transfer most energy (about 90%) is lost as heat, so each level must have **less energy** than the one below. Biomass is a snapshot (**standing crop**): phytoplankton have small biomass at any moment but reproduce very fast, so they can support a larger standing biomass of fish.
</details>

<details><summary>5. Give three reasons proposed for the greater species diversity of the tropics.</summary>

(1) The tropics have been **relatively undisturbed** (no frequent glaciations) for millions of years, giving more time for speciation. (2) They are **less seasonal and more predictable**, promoting niche specialisation. (3) **More solar energy**, giving higher productivity.
</details>

<details><summary>6. What are the four causes in the Evil Quartet, and which is the most important?</summary>

**Habitat loss and fragmentation** (the most important), **over-exploitation**, **alien species invasions**, and **co-extinctions**.
</details>

<details><summary>7. Distinguish in situ and ex situ conservation, with two examples of each.</summary>

**In situ**: protecting species in their natural habitat, e.g. **national parks, wildlife sanctuaries, biosphere reserves, sacred groves, hotspots**. **Ex situ**: protecting them outside it, e.g. **zoos, botanical gardens, seed banks, cryopreservation of gametes, tissue culture**.
</details>

<details><summary>8. Why does decomposition slow down in cold, waterlogged soils, and what builds up as a result?</summary>

Decomposition is largely an **oxygen-requiring**, enzyme-driven process. Low temperature slows the enzymes, and waterlogging creates **anaerobic** conditions, so dead organic matter is not broken down and **accumulates** (as in peat bogs).
</details>
