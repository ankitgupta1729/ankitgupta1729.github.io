---
slug: statistical-mechanics
title: Statistical mechanics: ensembles, partition functions and quantum statistics
subject: Physics
unit: Statistical physics
exams: tifr, jest
level: Exam level
summary: How counting microstates turns into temperature and entropy, how one function, the partition function, gives every thermodynamic quantity, when equipartition works and when it fails, and how Bose and Fermi statistics explain metals, white dwarfs and condensates.
refs:
  - MIT OpenCourseWare 8.333: Statistical Mechanics I | https://ocw.mit.edu/courses/8-333-statistical-mechanics-i-statistical-mechanics-of-particles-fall-2013/
  - David Tong, Lectures on Statistical Physics (Cambridge) | https://www.damtp.cam.ac.uk/user/tong/statphys.html
  - NPTEL: Statistical Mechanics (IIT Madras) | https://nptel.ac.in/courses/115106126
  - Wikipedia: Partition function (statistical mechanics) | https://en.wikipedia.org/wiki/Partition_function_(statistical_mechanics)
sims:
  - gas | Ideal gas molecules in 3D
---

## A hundred coins and the arrow of time

Toss 100 coins. Any particular sequence of heads and tails is equally likely, about one chance in $2^{100}$. But the number of sequences with exactly 50 heads is $\binom{100}{50} \approx 1.0 \times 10^{29}$, while only one sequence has 100 heads. So when you look, you see "about half heads" every time, not because nature prefers it but because almost all the possibilities look like that.

That is the whole idea of statistical mechanics. A gas has about $10^{23}$ molecules. We can't follow them, and we don't need to. We separate the **microstate** (the exact state of every particle) from the **macrostate** (the few numbers we measure: energy, volume, number of particles). The macrostate we observe is the one with overwhelmingly the most microstates.

Two definitions do almost all the work:

- the **multiplicity** $\Omega(E, V, N)$: the number of microstates consistent with the macrostate;
- the **entropy** (Boltzmann): $S = k_B \ln \Omega$.

For the quantum states being counted, see [the particle in a box](/lessons/particle-in-a-box) and [the harmonic oscillator](/lessons/harmonic-oscillator-quantum). The logarithm is what makes entropy additive: two independent systems have $\Omega = \Omega_1\Omega_2$, so $S = S_1 + S_2$. This lesson builds on [the laws of thermodynamics](/lessons/thermodynamics-laws); here we derive those laws from counting.

## The microcanonical ensemble: temperature from counting

An **ensemble** is an imaginary collection of copies of the system, all in the same macrostate but in different microstates. The **microcanonical ensemble** is an isolated system with fixed $E$, $V$, $N$. Its one assumption is the **postulate of equal a priori probabilities**: every accessible microstate is equally likely.

Put two systems in thermal contact so they can trade energy, with $E_1 + E_2 = E$ fixed. The most probable split maximises $\Omega_1(E_1)\,\Omega_2(E - E_1)$, which means

$$\frac{\partial \ln \Omega_1}{\partial E_1} = \frac{\partial \ln \Omega_2}{\partial E_2}.$$

So the quantity that becomes equal when two bodies reach equilibrium is $\partial S/\partial E$. That is what temperature *is*:

$$\frac{1}{T} = \left(\frac{\partial S}{\partial E}\right)_{V,N}.$$

Pressure and chemical potential come out the same way: $P/T = (\partial S/\partial V)_{E,N}$ and $\mu/T = -(\partial S/\partial N)_{E,V}$.

### Example 1: spins in a field

$N$ spin-half magnetic moments sit in a field; each has energy $0$ (aligned) or $\varepsilon$ (anti-aligned). With $n$ flipped spins, $E = n\varepsilon$ and $\Omega = \binom{N}{n}$. Using Stirling, $\ln N! \approx N\ln N - N$:

$$S = k_B\left[N\ln N - n \ln n - (N-n)\ln(N-n)\right], \qquad \frac{1}{T} = \frac{1}{\varepsilon}\frac{\partial S}{\partial n} = \frac{k_B}{\varepsilon}\ln\frac{N-n}{n}.$$

Solving, $n/N = 1/(e^{\varepsilon/k_BT} + 1)$. Notice something strange: if more than half the spins are flipped ($n > N/2$), the logarithm is negative and **$T < 0$**. Negative temperatures are real for systems with a top to their energy spectrum (lasers use a population inversion), and they are *hotter* than any positive temperature: heat flows from them to everything else.

## The canonical ensemble and the partition function

Most real systems are not isolated; they sit in contact with a big reservoir at temperature $T$. This is the **canonical ensemble** (fixed $T$, $V$, $N$).

**Where the Boltzmann factor comes from.** Let the system be in one particular microstate $s$ of energy $E_s$. The reservoir then has energy $E_{tot} - E_s$, and the probability of $s$ is proportional to the number of reservoir microstates:

$$P(s) \propto \Omega_R(E_{tot} - E_s) = e^{S_R(E_{tot}-E_s)/k_B} \approx e^{S_R(E_{tot})/k_B}\, e^{-E_s/k_BT}.$$

The second step is a first-order Taylor expansion using $\partial S_R/\partial E = 1/T$; it is accurate because the reservoir is huge. So

$$P(s) = \frac{e^{-\beta E_s}}{Z}, \qquad \beta = \frac{1}{k_BT}, \qquad Z = \sum_s e^{-\beta E_s}.$$

$Z$ is the **partition function**. It looks like a mere normalising constant, but every thermodynamic quantity follows from it:

| Quantity | Formula |
|---|---|
| Helmholtz free energy | $F = -k_BT\ln Z$ |
| Mean energy | $U = -\dfrac{\partial \ln Z}{\partial \beta}$ |
| Energy fluctuation | $\langle E^2\rangle - \langle E\rangle^2 = \dfrac{\partial^2 \ln Z}{\partial \beta^2} = k_BT^2C_V$ |
| Entropy | $S = -\left(\dfrac{\partial F}{\partial T}\right)_V = \dfrac{U - F}{T}$ |
| Pressure | $P = -\left(\dfrac{\partial F}{\partial V}\right)_T$ |

> Find $Z$, take its log, differentiate. Almost every exam problem in this topic is those three steps.

Two facts save time. If a system is made of independent parts, $Z$ multiplies (so $\ln Z$ adds). And if a level is $g$-fold degenerate, it appears in $Z$ as $g\,e^{-\beta E}$.

### Example 2: the two-level system

One particle with levels $0$ and $\varepsilon$. Then $Z = 1 + e^{-\beta\varepsilon}$ and

$$U = -\frac{\partial \ln Z}{\partial \beta} = \frac{\varepsilon}{e^{\beta\varepsilon} + 1}, \qquad C = \frac{dU}{dT} = k_B\,\frac{(\beta\varepsilon)^2 e^{\beta\varepsilon}}{(e^{\beta\varepsilon}+1)^2}.$$

At low $T$ the particle can't reach the upper level, so $C \to 0$. At high $T$ both levels are equally full (the energy tops out at $\varepsilon/2$), so again $C \to 0$. In between there is a bump, the **Schottky anomaly**, with its maximum $C \approx$ **0.44 $k_B$ at $k_BT \approx 0.42\,\varepsilon$**. At $k_BT = \varepsilon$, the fraction in the upper level is $1/(1+e) \approx 0.27$.

```figure Heat capacity per particle against temperature (in units of the level gap). The two-level system shows the Schottky bump and dies away at high temperature; the quantum oscillator freezes out at low temperature and climbs to the equipartition value k.
<svg viewBox="0 0 560 330" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Heat capacity per particle against kT over the level gap: a two-level system rises to a peak of 0.44 k near kT = 0.42 times the gap and falls back, while a quantum oscillator rises smoothly to the equipartition value k">
<defs><marker id="ar1b2160" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#1b2160"/></marker></defs>
<rect width="560" height="330" fill="#f7f8fe"/>
<g font-family="sans-serif">
<line x1="70" y1="61.3" x2="520" y2="61.3" stroke="#64748b" stroke-width="1.2" stroke-dasharray="5 4"/>
<polyline points="75.4,270 76.9,270 78.4,270 79.9,270 81.3,270 82.8,270 84.3,269.9 85.8,269.7 87.3,269.3 88.8,268.7 90.3,267.7 91.8,266.4 93.2,264.6 94.7,262.4 96.2,259.7 97.7,256.7 99.2,253.3 100.7,249.5 102.2,245.6 103.7,241.3 105.1,237 106.6,232.5 108.1,227.9 109.6,223.2 111.1,218.6 112.6,214 114.1,209.4 115.5,204.9 117,200.4 118.5,196.1 120,191.9 121.5,187.7 123,183.7 124.5,179.8 126,176.1 127.4,172.4 128.9,168.9 130.4,165.5 131.9,162.2 133.4,159 134.9,156 136.4,153.1 137.9,150.2 139.3,147.5 140.8,144.9 142.3,142.4 143.8,140 145.3,137.7 146.8,135.4 148.3,133.3 149.7,131.2 151.2,129.2 152.7,127.3 154.2,125.4 155.7,123.7 157.2,122 158.7,120.3 160.2,118.7 161.6,117.2 163.1,115.7 164.6,114.3 166.1,112.9 167.6,111.6 169.1,110.3 170.6,109.1 172.1,107.9 173.5,106.8 175,105.7 176.5,104.6 178,103.6 179.5,102.6 181,101.6 182.5,100.7 183.9,99.8 185.4,98.9 186.9,98.1 188.4,97.2 189.9,96.5 191.4,95.7 192.9,94.9 194.4,94.2 195.8,93.5 197.3,92.8 198.8,92.2 200.3,91.5 201.8,90.9 203.3,90.3 204.8,89.7 206.3,89.2 207.7,88.6 209.2,88.1 210.7,87.6 212.2,87.1 213.7,86.6 215.2,86.1 216.7,85.6 218.1,85.2 219.6,84.7 221.1,84.3 222.6,83.9 224.1,83.5 225.6,83.1 227.1,82.7 228.6,82.3 230,82 231.5,81.6 233,81.3 234.5,80.9 236,80.6 237.5,80.3 239,80 240.5,79.7 241.9,79.4 243.4,79.1 244.9,78.8 246.4,78.5 247.9,78.2 249.4,78 250.9,77.7 252.3,77.5 253.8,77.2 255.3,77 256.8,76.7 258.3,76.5 259.8,76.3 261.3,76 262.8,75.8 264.2,75.6 265.7,75.4 267.2,75.2 268.7,75 270.2,74.8 271.7,74.6 273.2,74.4 274.7,74.3 276.1,74.1 277.6,73.9 279.1,73.7 280.6,73.6 282.1,73.4 283.6,73.2 285.1,73.1 286.5,72.9 288,72.8 289.5,72.6 291,72.5 292.5,72.3 294,72.2 295.5,72 297,71.9 298.4,71.8 299.9,71.6 301.4,71.5 302.9,71.4 304.4,71.3 305.9,71.1 307.4,71 308.9,70.9 310.3,70.8 311.8,70.7 313.3,70.6 314.8,70.5 316.3,70.4 317.8,70.2 319.3,70.1 320.7,70 322.2,69.9 323.7,69.8 325.2,69.7 326.7,69.6 328.2,69.6 329.7,69.5 331.2,69.4 332.6,69.3 334.1,69.2 335.6,69.1 337.1,69 338.6,68.9 340.1,68.9 341.6,68.8 343.1,68.7 344.5,68.6 346,68.5 347.5,68.5 349,68.4 350.5,68.3 352,68.2 353.5,68.2 354.9,68.1 356.4,68 357.9,68 359.4,67.9 360.9,67.8 362.4,67.8 363.9,67.7 365.4,67.6 366.8,67.6 368.3,67.5 369.8,67.5 371.3,67.4 372.8,67.3 374.3,67.3 375.8,67.2 377.3,67.2 378.7,67.1 380.2,67.1 381.7,67 383.2,67 384.7,66.9 386.2,66.9 387.7,66.8 389.1,66.7 390.6,66.7 392.1,66.7 393.6,66.6 395.1,66.6 396.6,66.5 398.1,66.5 399.6,66.4 401,66.4 402.5,66.3 404,66.3 405.5,66.2 407,66.2 408.5,66.2 410,66.1 411.5,66.1 412.9,66 414.4,66 415.9,66 417.4,65.9 418.9,65.9 420.4,65.8 421.9,65.8 423.3,65.8 424.8,65.7 426.3,65.7 427.8,65.7 429.3,65.6 430.8,65.6 432.3,65.5 433.8,65.5 435.2,65.5 436.7,65.4 438.2,65.4 439.7,65.4 441.2,65.3 442.7,65.3 444.2,65.3 445.7,65.3 447.1,65.2 448.6,65.2 450.1,65.2 451.6,65.1 453.1,65.1 454.6,65.1 456.1,65 457.5,65 459,65 460.5,65 462,64.9 463.5,64.9 465,64.9 466.5,64.9 468,64.8 469.4,64.8 470.9,64.8 472.4,64.7 473.9,64.7 475.4,64.7 476.9,64.7 478.4,64.7 479.9,64.6 481.3,64.6 482.8,64.6 484.3,64.6 485.8,64.5 487.3,64.5 488.8,64.5 490.3,64.5 491.7,64.4 493.2,64.4 494.7,64.4 496.2,64.4 497.7,64.4 499.2,64.3 500.7,64.3 502.2,64.3 503.6,64.3 505.1,64.3 506.6,64.2 508.1,64.2 509.6,64.2 511.1,64.2 512.6,64.2 514.1,64.1 515.5,64.1 517,64.1 518.5,64.1 520,64.1" fill="none" stroke="#2a3bd1" stroke-width="2.6" stroke-linejoin="round"/>
<polyline points="75.4,270 76.9,270 78.4,270 79.9,270 81.3,270 82.8,270 84.3,269.9 85.8,269.7 87.3,269.3 88.8,268.7 90.3,267.7 91.8,266.4 93.2,264.6 94.7,262.4 96.2,259.8 97.7,256.8 99.2,253.4 100.7,249.8 102.2,245.9 103.7,241.9 105.1,237.7 106.6,233.5 108.1,229.3 109.6,225.2 111.1,221.1 112.6,217.2 114.1,213.3 115.5,209.7 117,206.2 118.5,203 120,200 121.5,197.1 123,194.5 124.5,192.1 126,190 127.4,188 128.9,186.3 130.4,184.7 131.9,183.4 133.4,182.2 134.9,181.2 136.4,180.4 137.9,179.7 139.3,179.2 140.8,178.8 142.3,178.5 143.8,178.4 145.3,178.3 146.8,178.4 148.3,178.6 149.7,178.8 151.2,179.1 152.7,179.5 154.2,180 155.7,180.5 157.2,181.1 158.7,181.8 160.2,182.4 161.6,183.1 163.1,183.9 164.6,184.7 166.1,185.5 167.6,186.3 169.1,187.2 170.6,188 172.1,188.9 173.5,189.8 175,190.7 176.5,191.6 178,192.5 179.5,193.5 181,194.4 182.5,195.3 183.9,196.2 185.4,197.2 186.9,198.1 188.4,199 189.9,199.9 191.4,200.8 192.9,201.7 194.4,202.6 195.8,203.5 197.3,204.4 198.8,205.2 200.3,206.1 201.8,206.9 203.3,207.8 204.8,208.6 206.3,209.4 207.7,210.3 209.2,211.1 210.7,211.8 212.2,212.6 213.7,213.4 215.2,214.2 216.7,214.9 218.1,215.6 219.6,216.4 221.1,217.1 222.6,217.8 224.1,218.5 225.6,219.2 227.1,219.8 228.6,220.5 230,221.1 231.5,221.8 233,222.4 234.5,223 236,223.7 237.5,224.3 239,224.9 240.5,225.4 241.9,226 243.4,226.6 244.9,227.1 246.4,227.7 247.9,228.2 249.4,228.7 250.9,229.3 252.3,229.8 253.8,230.3 255.3,230.8 256.8,231.3 258.3,231.7 259.8,232.2 261.3,232.7 262.8,233.1 264.2,233.6 265.7,234 267.2,234.5 268.7,234.9 270.2,235.3 271.7,235.7 273.2,236.1 274.7,236.5 276.1,236.9 277.6,237.3 279.1,237.7 280.6,238.1 282.1,238.4 283.6,238.8 285.1,239.2 286.5,239.5 288,239.9 289.5,240.2 291,240.6 292.5,240.9 294,241.2 295.5,241.5 297,241.8 298.4,242.2 299.9,242.5 301.4,242.8 302.9,243.1 304.4,243.4 305.9,243.6 307.4,243.9 308.9,244.2 310.3,244.5 311.8,244.8 313.3,245 314.8,245.3 316.3,245.5 317.8,245.8 319.3,246.1 320.7,246.3 322.2,246.5 323.7,246.8 325.2,247 326.7,247.3 328.2,247.5 329.7,247.7 331.2,247.9 332.6,248.2 334.1,248.4 335.6,248.6 337.1,248.8 338.6,249 340.1,249.2 341.6,249.4 343.1,249.6 344.5,249.8 346,250 347.5,250.2 349,250.4 350.5,250.6 352,250.8 353.5,250.9 354.9,251.1 356.4,251.3 357.9,251.5 359.4,251.7 360.9,251.8 362.4,252 363.9,252.2 365.4,252.3 366.8,252.5 368.3,252.6 369.8,252.8 371.3,252.9 372.8,253.1 374.3,253.3 375.8,253.4 377.3,253.5 378.7,253.7 380.2,253.8 381.7,254 383.2,254.1 384.7,254.3 386.2,254.4 387.7,254.5 389.1,254.7 390.6,254.8 392.1,254.9 393.6,255 395.1,255.2 396.6,255.3 398.1,255.4 399.6,255.5 401,255.7 402.5,255.8 404,255.9 405.5,256 407,256.1 408.5,256.2 410,256.4 411.5,256.5 412.9,256.6 414.4,256.7 415.9,256.8 417.4,256.9 418.9,257 420.4,257.1 421.9,257.2 423.3,257.3 424.8,257.4 426.3,257.5 427.8,257.6 429.3,257.7 430.8,257.8 432.3,257.9 433.8,258 435.2,258.1 436.7,258.2 438.2,258.2 439.7,258.3 441.2,258.4 442.7,258.5 444.2,258.6 445.7,258.7 447.1,258.8 448.6,258.9 450.1,258.9 451.6,259 453.1,259.1 454.6,259.2 456.1,259.3 457.5,259.3 459,259.4 460.5,259.5 462,259.6 463.5,259.6 465,259.7 466.5,259.8 468,259.9 469.4,259.9 470.9,260 472.4,260.1 473.9,260.1 475.4,260.2 476.9,260.3 478.4,260.3 479.9,260.4 481.3,260.5 482.8,260.5 484.3,260.6 485.8,260.7 487.3,260.7 488.8,260.8 490.3,260.9 491.7,260.9 493.2,261 494.7,261 496.2,261.1 497.7,261.2 499.2,261.2 500.7,261.3 502.2,261.3 503.6,261.4 505.1,261.4 506.6,261.5 508.1,261.6 509.6,261.6 511.1,261.7 512.6,261.7 514.1,261.8 515.5,261.8 517,261.9 518.5,261.9 520,262" fill="none" stroke="#e8553a" stroke-width="2.6" stroke-linejoin="round"/>
<line x1="70" y1="270" x2="528" y2="270" stroke="#1b2160" stroke-width="1.5" marker-end="url(#ar1b2160)"/>
<line x1="70" y1="270" x2="70" y2="22" stroke="#1b2160" stroke-width="1.5" marker-end="url(#ar1b2160)"/>
<line x1="70" y1="270" x2="70" y2="275" stroke="#1b2160" stroke-width="1.5"/>
<text x="70" y="290" font-size="13" text-anchor="middle" fill="#1b2160">0</text>
<line x1="160" y1="270" x2="160" y2="275" stroke="#1b2160" stroke-width="1.5"/>
<text x="160" y="290" font-size="13" text-anchor="middle" fill="#1b2160">0.5</text>
<line x1="250" y1="270" x2="250" y2="275" stroke="#1b2160" stroke-width="1.5"/>
<text x="250" y="290" font-size="13" text-anchor="middle" fill="#1b2160">1</text>
<line x1="340" y1="270" x2="340" y2="275" stroke="#1b2160" stroke-width="1.5"/>
<text x="340" y="290" font-size="13" text-anchor="middle" fill="#1b2160">1.5</text>
<line x1="430" y1="270" x2="430" y2="275" stroke="#1b2160" stroke-width="1.5"/>
<text x="430" y="290" font-size="13" text-anchor="middle" fill="#1b2160">2</text>
<line x1="520" y1="270" x2="520" y2="275" stroke="#1b2160" stroke-width="1.5"/>
<text x="520" y="290" font-size="13" text-anchor="middle" fill="#1b2160">2.5</text>
<line x1="65" y1="270" x2="70" y2="270" stroke="#1b2160" stroke-width="1.5"/>
<text x="61" y="275" font-size="13" text-anchor="end" fill="#1b2160">0</text>
<line x1="65" y1="165.7" x2="70" y2="165.7" stroke="#1b2160" stroke-width="1.5"/>
<text x="61" y="170.7" font-size="13" text-anchor="end" fill="#1b2160">0.5</text>
<line x1="65" y1="61.3" x2="70" y2="61.3" stroke="#1b2160" stroke-width="1.5"/>
<text x="61" y="66.3" font-size="13" text-anchor="end" fill="#1b2160">1</text>
<text x="78" y="28" font-size="14" text-anchor="start" fill="#1b2160" font-style="italic">C / k</text>
<circle cx="145.1" cy="178.4" r="4" fill="#e8553a" stroke="#e8553a" stroke-width="2"/>
<text x="153.1" y="166.4" font-size="13" text-anchor="start" fill="#e8553a">peak 0.44 k at kT ≈ 0.42 ε</text>
<text x="286" y="103" font-size="14" text-anchor="start" fill="#2a3bd1">quantum oscillator, gap ε = ħω</text>
<text x="520" y="308" font-size="14" text-anchor="end" fill="#1b2160" font-style="italic">kT / ε</text>
<text x="349" y="224.1" font-size="14" text-anchor="start" fill="#e8553a">two-level system (gap ε)</text>
<text x="511" y="53.3" font-size="13" text-anchor="end" fill="#64748b">equipartition: k per oscillator</text>
</g></svg>
```

### Example 3: the quantum harmonic oscillator

Levels $E_n = (n + \tfrac12)\hbar\omega$. The sum is geometric:

$$Z = \sum_{n=0}^{\infty} e^{-\beta\hbar\omega(n+1/2)} = \frac{e^{-\beta\hbar\omega/2}}{1 - e^{-\beta\hbar\omega}} = \frac{1}{2\sinh(\beta\hbar\omega/2)},$$

$$U = \frac{\hbar\omega}{2}\coth\frac{\beta\hbar\omega}{2} = \frac{\hbar\omega}{2} + \frac{\hbar\omega}{e^{\beta\hbar\omega} - 1}.$$

For $k_BT \gg \hbar\omega$, expanding gives $U \approx k_BT$, the classical answer. For $k_BT \ll \hbar\omega$, $U \to \hbar\omega/2$ and the oscillator is "frozen". Einstein's model of a solid treats each atom as three such oscillators, which explains why the heat capacity of solids falls towards zero at low temperature, something classical physics could not do (the blue curve above).

## Classical gases, the Gibbs factor and equipartition

For a classical particle, the sum over states becomes an integral over phase space, with one state per volume $h$ for each pair $(x, p)$:

$$Z_1 = \frac{1}{h^3}\int d^3x\, d^3p\; e^{-\beta p^2/2m} = \frac{V}{\lambda^3}, \qquad \lambda = \frac{h}{\sqrt{2\pi m k_BT}}.$$

$\lambda$ is the **thermal de Broglie wavelength**. For $N$ identical particles,

$$Z_N = \frac{Z_1^N}{N!}.$$

The $N!$ (the **Gibbs factor**) corrects for counting the same configuration $N!$ times when we swap identical particles. Without it the entropy is not extensive and mixing two samples of the same gas would seem to raise the entropy (the **Gibbs paradox**). With it, Stirling's formula gives the **Sackur-Tetrode equation**:

$$S = Nk_B\left[\ln\!\left(\frac{V}{N\lambda^3}\right) + \frac{5}{2}\right].$$

From $\ln Z_N$, $U = \tfrac32 Nk_BT$ and $P = Nk_BT/V$: the ideal gas law, derived.

**Worked check.** Helium at 300 K and 1 atm: $\lambda \approx 5.0 \times 10^{-11}$ m and $n\lambda^3 \approx 3.1 \times 10^{-6}$, tiny, so the classical treatment is excellent. Sackur-Tetrode gives $S/Nk_B \approx 15.2$, a molar entropy of **126 J mol⁻¹ K⁻¹**, which matches the measured value.

### The equipartition theorem

> Every term in the energy that is quadratic in one coordinate or momentum contributes $\tfrac12 k_BT$ to the mean energy, in classical equilibrium.

**Proof.** Let $E = a q^2 + (\text{terms without } q)$. The other variables cancel between numerator and denominator, so

$$\langle a q^2 \rangle = \frac{\int a q^2 e^{-\beta a q^2} dq}{\int e^{-\beta a q^2} dq} = -\frac{\partial}{\partial\beta}\ln\int e^{-\beta a q^2}dq = -\frac{\partial}{\partial\beta}\ln\sqrt{\frac{\pi}{\beta a}} = \frac{1}{2\beta} = \frac{k_BT}{2}.$$

Count the quadratic terms and you have the heat capacity:

| System | Quadratic terms | $C_V$ per mole |
|---|---|---|
| Monatomic gas | 3 (translation) | $\tfrac32 R$ |
| Diatomic gas, room temperature | 3 + 2 (rotation) | $\tfrac52 R$ |
| Diatomic, vibration also active | 3 + 2 + 2 (vibration: KE and PE) | $\tfrac72 R$ |
| Solid (Dulong-Petit) | 6 per atom | $3R$ |

The theorem **fails** when $k_BT$ is small compared with the level spacing: the mode freezes out, as in the oscillator above. That is why the vibration of N₂ adds nothing at room temperature (its $\hbar\omega/k_B$ is about 3,400 K). It also needs the term to be *quadratic*: for $E = a|q|$ the share is $k_BT$, and for $E = aq^4$ it is $k_BT/4$. In general, a term $a|q|^s$ contributes $k_BT/s$.

## The grand canonical ensemble

When the system can exchange particles as well as energy with a reservoir (fixed $T$, $V$, $\mu$), the same reasoning gives $P(s) \propto e^{-\beta(E_s - \mu N_s)}$ and the **grand partition function**

$$\mathcal{Z} = \sum_s e^{-\beta(E_s - \mu N_s)}, \qquad \Phi = -k_BT\ln\mathcal{Z} = -PV, \qquad \langle N\rangle = k_BT\,\frac{\partial \ln\mathcal Z}{\partial\mu}.$$

This is the natural tool for quantum gases, because a single-particle state with energy $\varepsilon$ can then be treated as its own little system holding $n = 0, 1, 2, \dots$ particles.

## Bose-Einstein and Fermi-Dirac statistics

Identical quantum particles are truly indistinguishable. **Bosons** (integer spin: photons, ⁴He atoms) can share a state; **fermions** (half-integer spin: electrons, protons, ³He) obey the Pauli principle, at most one per state.

```figure Two particles, three states. Labelled particles give 9 arrangements, bosons 6 (they may share), fermions 3 (no sharing). The counting, not any force, is what makes the three statistics differ.
<svg viewBox="0 0 560 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Two particles in three single-particle states: 9 arrangements if the particles are distinguishable, 6 if they are identical bosons, 3 if they are identical fermions">
<rect width="560" height="300" fill="#f7f8fe"/>
<g font-family="sans-serif">
<text x="100" y="24" font-size="14" text-anchor="middle" fill="#1b2160" font-weight="bold">Distinguishable: 3² = 9</text>
<rect x="15" y="40" width="24" height="22" rx="0" fill="#fff" stroke="#9aa3cf" stroke-width="1"/>
<rect x="41" y="40" width="24" height="22" rx="0" fill="#fff" stroke="#9aa3cf" stroke-width="1"/>
<rect x="67" y="40" width="24" height="22" rx="0" fill="#fff" stroke="#9aa3cf" stroke-width="1"/>
<text x="22" y="56" font-size="13" text-anchor="middle" fill="#64748b" font-weight="bold">A</text>
<text x="32" y="56" font-size="13" text-anchor="middle" fill="#64748b" font-weight="bold">B</text>
<rect x="15" y="76" width="24" height="22" rx="0" fill="#fff" stroke="#9aa3cf" stroke-width="1"/>
<rect x="41" y="76" width="24" height="22" rx="0" fill="#fff" stroke="#9aa3cf" stroke-width="1"/>
<rect x="67" y="76" width="24" height="22" rx="0" fill="#fff" stroke="#9aa3cf" stroke-width="1"/>
<text x="27" y="92" font-size="13" text-anchor="middle" fill="#64748b" font-weight="bold">A</text>
<text x="53" y="92" font-size="13" text-anchor="middle" fill="#64748b" font-weight="bold">B</text>
<rect x="15" y="112" width="24" height="22" rx="0" fill="#fff" stroke="#9aa3cf" stroke-width="1"/>
<rect x="41" y="112" width="24" height="22" rx="0" fill="#fff" stroke="#9aa3cf" stroke-width="1"/>
<rect x="67" y="112" width="24" height="22" rx="0" fill="#fff" stroke="#9aa3cf" stroke-width="1"/>
<text x="27" y="128" font-size="13" text-anchor="middle" fill="#64748b" font-weight="bold">A</text>
<text x="79" y="128" font-size="13" text-anchor="middle" fill="#64748b" font-weight="bold">B</text>
<rect x="15" y="148" width="24" height="22" rx="0" fill="#fff" stroke="#9aa3cf" stroke-width="1"/>
<rect x="41" y="148" width="24" height="22" rx="0" fill="#fff" stroke="#9aa3cf" stroke-width="1"/>
<rect x="67" y="148" width="24" height="22" rx="0" fill="#fff" stroke="#9aa3cf" stroke-width="1"/>
<text x="53" y="164" font-size="13" text-anchor="middle" fill="#64748b" font-weight="bold">A</text>
<text x="27" y="164" font-size="13" text-anchor="middle" fill="#64748b" font-weight="bold">B</text>
<rect x="15" y="184" width="24" height="22" rx="0" fill="#fff" stroke="#9aa3cf" stroke-width="1"/>
<rect x="41" y="184" width="24" height="22" rx="0" fill="#fff" stroke="#9aa3cf" stroke-width="1"/>
<rect x="67" y="184" width="24" height="22" rx="0" fill="#fff" stroke="#9aa3cf" stroke-width="1"/>
<text x="48" y="200" font-size="13" text-anchor="middle" fill="#64748b" font-weight="bold">A</text>
<text x="58" y="200" font-size="13" text-anchor="middle" fill="#64748b" font-weight="bold">B</text>
<rect x="110" y="40" width="24" height="22" rx="0" fill="#fff" stroke="#9aa3cf" stroke-width="1"/>
<rect x="136" y="40" width="24" height="22" rx="0" fill="#fff" stroke="#9aa3cf" stroke-width="1"/>
<rect x="162" y="40" width="24" height="22" rx="0" fill="#fff" stroke="#9aa3cf" stroke-width="1"/>
<text x="148" y="56" font-size="13" text-anchor="middle" fill="#64748b" font-weight="bold">A</text>
<text x="174" y="56" font-size="13" text-anchor="middle" fill="#64748b" font-weight="bold">B</text>
<rect x="110" y="76" width="24" height="22" rx="0" fill="#fff" stroke="#9aa3cf" stroke-width="1"/>
<rect x="136" y="76" width="24" height="22" rx="0" fill="#fff" stroke="#9aa3cf" stroke-width="1"/>
<rect x="162" y="76" width="24" height="22" rx="0" fill="#fff" stroke="#9aa3cf" stroke-width="1"/>
<text x="174" y="92" font-size="13" text-anchor="middle" fill="#64748b" font-weight="bold">A</text>
<text x="122" y="92" font-size="13" text-anchor="middle" fill="#64748b" font-weight="bold">B</text>
<rect x="110" y="112" width="24" height="22" rx="0" fill="#fff" stroke="#9aa3cf" stroke-width="1"/>
<rect x="136" y="112" width="24" height="22" rx="0" fill="#fff" stroke="#9aa3cf" stroke-width="1"/>
<rect x="162" y="112" width="24" height="22" rx="0" fill="#fff" stroke="#9aa3cf" stroke-width="1"/>
<text x="174" y="128" font-size="13" text-anchor="middle" fill="#64748b" font-weight="bold">A</text>
<text x="148" y="128" font-size="13" text-anchor="middle" fill="#64748b" font-weight="bold">B</text>
<rect x="110" y="148" width="24" height="22" rx="0" fill="#fff" stroke="#9aa3cf" stroke-width="1"/>
<rect x="136" y="148" width="24" height="22" rx="0" fill="#fff" stroke="#9aa3cf" stroke-width="1"/>
<rect x="162" y="148" width="24" height="22" rx="0" fill="#fff" stroke="#9aa3cf" stroke-width="1"/>
<text x="169" y="164" font-size="13" text-anchor="middle" fill="#64748b" font-weight="bold">A</text>
<text x="179" y="164" font-size="13" text-anchor="middle" fill="#64748b" font-weight="bold">B</text>
<text x="305" y="24" font-size="14" text-anchor="middle" fill="#e8553a" font-weight="bold">Bosons: 6</text>
<rect x="225" y="40" width="24" height="22" rx="0" fill="#fff" stroke="#9aa3cf" stroke-width="1"/>
<rect x="251" y="40" width="24" height="22" rx="0" fill="#fff" stroke="#9aa3cf" stroke-width="1"/>
<rect x="277" y="40" width="24" height="22" rx="0" fill="#fff" stroke="#9aa3cf" stroke-width="1"/>
<circle cx="232" cy="51" r="4.5" fill="#e8553a" stroke="#e8553a" stroke-width="1"/>
<circle cx="242" cy="51" r="4.5" fill="#e8553a" stroke="#e8553a" stroke-width="1"/>
<rect x="225" y="76" width="24" height="22" rx="0" fill="#fff" stroke="#9aa3cf" stroke-width="1"/>
<rect x="251" y="76" width="24" height="22" rx="0" fill="#fff" stroke="#9aa3cf" stroke-width="1"/>
<rect x="277" y="76" width="24" height="22" rx="0" fill="#fff" stroke="#9aa3cf" stroke-width="1"/>
<circle cx="237" cy="87" r="4.5" fill="#e8553a" stroke="#e8553a" stroke-width="1"/>
<circle cx="263" cy="87" r="4.5" fill="#e8553a" stroke="#e8553a" stroke-width="1"/>
<rect x="225" y="112" width="24" height="22" rx="0" fill="#fff" stroke="#9aa3cf" stroke-width="1"/>
<rect x="251" y="112" width="24" height="22" rx="0" fill="#fff" stroke="#9aa3cf" stroke-width="1"/>
<rect x="277" y="112" width="24" height="22" rx="0" fill="#fff" stroke="#9aa3cf" stroke-width="1"/>
<circle cx="237" cy="123" r="4.5" fill="#e8553a" stroke="#e8553a" stroke-width="1"/>
<circle cx="289" cy="123" r="4.5" fill="#e8553a" stroke="#e8553a" stroke-width="1"/>
<rect x="225" y="148" width="24" height="22" rx="0" fill="#fff" stroke="#9aa3cf" stroke-width="1"/>
<rect x="251" y="148" width="24" height="22" rx="0" fill="#fff" stroke="#9aa3cf" stroke-width="1"/>
<rect x="277" y="148" width="24" height="22" rx="0" fill="#fff" stroke="#9aa3cf" stroke-width="1"/>
<circle cx="258" cy="159" r="4.5" fill="#e8553a" stroke="#e8553a" stroke-width="1"/>
<circle cx="268" cy="159" r="4.5" fill="#e8553a" stroke="#e8553a" stroke-width="1"/>
<rect x="225" y="184" width="24" height="22" rx="0" fill="#fff" stroke="#9aa3cf" stroke-width="1"/>
<rect x="251" y="184" width="24" height="22" rx="0" fill="#fff" stroke="#9aa3cf" stroke-width="1"/>
<rect x="277" y="184" width="24" height="22" rx="0" fill="#fff" stroke="#9aa3cf" stroke-width="1"/>
<circle cx="263" cy="195" r="4.5" fill="#e8553a" stroke="#e8553a" stroke-width="1"/>
<circle cx="289" cy="195" r="4.5" fill="#e8553a" stroke="#e8553a" stroke-width="1"/>
<rect x="320" y="40" width="24" height="22" rx="0" fill="#fff" stroke="#9aa3cf" stroke-width="1"/>
<rect x="346" y="40" width="24" height="22" rx="0" fill="#fff" stroke="#9aa3cf" stroke-width="1"/>
<rect x="372" y="40" width="24" height="22" rx="0" fill="#fff" stroke="#9aa3cf" stroke-width="1"/>
<circle cx="379" cy="51" r="4.5" fill="#e8553a" stroke="#e8553a" stroke-width="1"/>
<circle cx="389" cy="51" r="4.5" fill="#e8553a" stroke="#e8553a" stroke-width="1"/>
<text x="470" y="24" font-size="14" text-anchor="middle" fill="#2a3bd1" font-weight="bold">Fermions: 3</text>
<rect x="430" y="40" width="24" height="22" rx="0" fill="#fff" stroke="#9aa3cf" stroke-width="1"/>
<rect x="456" y="40" width="24" height="22" rx="0" fill="#fff" stroke="#9aa3cf" stroke-width="1"/>
<rect x="482" y="40" width="24" height="22" rx="0" fill="#fff" stroke="#9aa3cf" stroke-width="1"/>
<circle cx="442" cy="51" r="4.5" fill="#2a3bd1" stroke="#2a3bd1" stroke-width="1"/>
<circle cx="468" cy="51" r="4.5" fill="#2a3bd1" stroke="#2a3bd1" stroke-width="1"/>
<rect x="430" y="76" width="24" height="22" rx="0" fill="#fff" stroke="#9aa3cf" stroke-width="1"/>
<rect x="456" y="76" width="24" height="22" rx="0" fill="#fff" stroke="#9aa3cf" stroke-width="1"/>
<rect x="482" y="76" width="24" height="22" rx="0" fill="#fff" stroke="#9aa3cf" stroke-width="1"/>
<circle cx="442" cy="87" r="4.5" fill="#2a3bd1" stroke="#2a3bd1" stroke-width="1"/>
<circle cx="494" cy="87" r="4.5" fill="#2a3bd1" stroke="#2a3bd1" stroke-width="1"/>
<rect x="430" y="112" width="24" height="22" rx="0" fill="#fff" stroke="#9aa3cf" stroke-width="1"/>
<rect x="456" y="112" width="24" height="22" rx="0" fill="#fff" stroke="#9aa3cf" stroke-width="1"/>
<rect x="482" y="112" width="24" height="22" rx="0" fill="#fff" stroke="#9aa3cf" stroke-width="1"/>
<circle cx="468" cy="123" r="4.5" fill="#2a3bd1" stroke="#2a3bd1" stroke-width="1"/>
<circle cx="494" cy="123" r="4.5" fill="#2a3bd1" stroke="#2a3bd1" stroke-width="1"/>
<text x="280" y="250" font-size="13" text-anchor="middle" fill="#1b2160">Each row of three boxes is one arrangement; the boxes are the three states.</text>
<text x="280" y="272" font-size="13" text-anchor="middle" fill="#1b2160">Bosons may share a state; fermions may not (Pauli exclusion).</text>
</g></svg>
```

Take one single-particle state of energy $\varepsilon$ as the system.

- **Fermions:** $n = 0$ or $1$. $\mathcal Z = 1 + e^{-\beta(\varepsilon-\mu)}$, so
  $$\langle n\rangle_{FD} = \frac{1}{e^{\beta(\varepsilon-\mu)} + 1}.$$
- **Bosons:** $n = 0, 1, 2, \dots$ A geometric series, $\mathcal Z = 1/(1 - e^{-\beta(\varepsilon-\mu)})$, so
  $$\langle n\rangle_{BE} = \frac{1}{e^{\beta(\varepsilon-\mu)} - 1}.$$

The bosonic series only converges if $\mu < \varepsilon$ for every state, so **$\mu$ must lie below the lowest single-particle energy**. When $e^{\beta(\varepsilon-\mu)} \gg 1$ (dilute, hot) both reduce to the Maxwell-Boltzmann form $e^{-\beta(\varepsilon-\mu)}$. The condition is the same as $n\lambda^3 \ll 1$: quantum statistics matter when the thermal wavelength is comparable to the spacing between particles.

```figure Mean number of particles in a state of energy ε. Fermi-Dirac is capped at 1 and passes through 1/2 at ε = μ; Bose-Einstein diverges as ε approaches μ; far above μ all three coincide.
<svg viewBox="0 0 560 335" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Mean occupation of a single-particle state against (epsilon minus mu) over kT: Bose-Einstein blows up as the energy approaches mu, Fermi-Dirac never exceeds 1 and equals one half at mu, Maxwell-Boltzmann lies between and all three agree when the energy is several kT above mu">
<defs><marker id="ar1b2160" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#1b2160"/></marker></defs>
<rect width="560" height="335" fill="#f7f8fe"/>
<g font-family="sans-serif">
<polyline points="70,161.1 71.1,161.2 72.3,161.3 73.4,161.3 74.5,161.4 75.6,161.5 76.8,161.6 77.9,161.7 79,161.8 80.2,161.9 81.3,162 82.4,162.1 83.5,162.2 84.7,162.3 85.8,162.4 86.9,162.5 88,162.7 89.2,162.8 90.3,162.9 91.4,163 92.6,163.1 93.7,163.2 94.8,163.4 95.9,163.5 97.1,163.6 98.2,163.7 99.3,163.9 100.5,164 101.6,164.1 102.7,164.3 103.8,164.4 105,164.5 106.1,164.7 107.2,164.8 108.3,165 109.5,165.1 110.6,165.2 111.7,165.4 112.9,165.6 114,165.7 115.1,165.9 116.2,166 117.4,166.2 118.5,166.4 119.6,166.5 120.8,166.7 121.9,166.9 123,167 124.1,167.2 125.3,167.4 126.4,167.6 127.5,167.8 128.6,167.9 129.8,168.1 130.9,168.3 132,168.5 133.2,168.7 134.3,168.9 135.4,169.1 136.5,169.3 137.7,169.5 138.8,169.7 139.9,170 141.1,170.2 142.2,170.4 143.3,170.6 144.4,170.8 145.6,171.1 146.7,171.3 147.8,171.5 148.9,171.8 150.1,172 151.2,172.2 152.3,172.5 153.5,172.7 154.6,173 155.7,173.2 156.8,173.5 158,173.8 159.1,174 160.2,174.3 161.4,174.6 162.5,174.8 163.6,175.1 164.7,175.4 165.9,175.7 167,176 168.1,176.2 169.2,176.5 170.4,176.8 171.5,177.1 172.6,177.4 173.8,177.7 174.9,178 176,178.4 177.1,178.7 178.3,179 179.4,179.3 180.5,179.6 181.7,180 182.8,180.3 183.9,180.6 185,181 186.2,181.3 187.3,181.6 188.4,182 189.5,182.3 190.7,182.7 191.8,183 192.9,183.4 194.1,183.8 195.2,184.1 196.3,184.5 197.4,184.9 198.6,185.2 199.7,185.6 200.8,186 202,186.4 203.1,186.8 204.2,187.2 205.3,187.6 206.5,188 207.6,188.4 208.7,188.8 209.8,189.2 211,189.6 212.1,190 213.2,190.4 214.4,190.8 215.5,191.2 216.6,191.6 217.7,192.1 218.9,192.5 220,192.9 221.1,193.3 222.3,193.8 223.4,194.2 224.5,194.7 225.6,195.1 226.8,195.5 227.9,196 229,196.4 230.2,196.9 231.3,197.3 232.4,197.8 233.5,198.2 234.7,198.7 235.8,199.1 236.9,199.6 238,200.1 239.2,200.5 240.3,201 241.4,201.4 242.6,201.9 243.7,202.4 244.8,202.8 245.9,203.3 247.1,203.8 248.2,204.3 249.3,204.7 250.5,205.2 251.6,205.7 252.7,206.2 253.8,206.6 255,207.1 256.1,207.6 257.2,208.1 258.3,208.5 259.5,209 260.6,209.5 261.7,210 262.9,210.5 264,210.9 265.1,211.4 266.2,211.9 267.4,212.4 268.5,212.8 269.6,213.3 270.8,213.8 271.9,214.3 273,214.8 274.1,215.2 275.3,215.7 276.4,216.2 277.5,216.6 278.6,217.1 279.8,217.6 280.9,218.1 282,218.5 283.2,219 284.3,219.5 285.4,219.9 286.5,220.4 287.7,220.9 288.8,221.3 289.9,221.8 291.1,222.2 292.2,222.7 293.3,223.1 294.4,223.6 295.6,224 296.7,224.5 297.8,224.9 298.9,225.4 300.1,225.8 301.2,226.3 302.3,226.7 303.5,227.1 304.6,227.6 305.7,228 306.8,228.4 308,228.8 309.1,229.3 310.2,229.7 311.4,230.1 312.5,230.5 313.6,230.9 314.7,231.3 315.9,231.7 317,232.2 318.1,232.6 319.2,233 320.4,233.3 321.5,233.7 322.6,234.1 323.8,234.5 324.9,234.9 326,235.3 327.1,235.7 328.3,236 329.4,236.4 330.5,236.8 331.7,237.1 332.8,237.5 333.9,237.9 335,238.2 336.2,238.6 337.3,238.9 338.4,239.3 339.5,239.6 340.7,240 341.8,240.3 342.9,240.6 344.1,241 345.2,241.3 346.3,241.6 347.4,241.9 348.6,242.2 349.7,242.6 350.8,242.9 352,243.2 353.1,243.5 354.2,243.8 355.3,244.1 356.5,244.4 357.6,244.7 358.7,245 359.8,245.2 361,245.5 362.1,245.8 363.2,246.1 364.4,246.4 365.5,246.6 366.6,246.9 367.7,247.2 368.9,247.4 370,247.7 371.1,247.9 372.3,248.2 373.4,248.4 374.5,248.7 375.6,248.9 376.8,249.1 377.9,249.4 379,249.6 380.2,249.8 381.3,250.1 382.4,250.3 383.5,250.5 384.7,250.7 385.8,251 386.9,251.2 388,251.4 389.2,251.6 390.3,251.8 391.4,252 392.6,252.2 393.7,252.4 394.8,252.6 395.9,252.8 397.1,253 398.2,253.2 399.3,253.3 400.5,253.5 401.6,253.7 402.7,253.9 403.8,254 405,254.2 406.1,254.4 407.2,254.6 408.3,254.7 409.5,254.9 410.6,255 411.7,255.2 412.9,255.4 414,255.5 415.1,255.7 416.2,255.8 417.4,256 418.5,256.1 419.6,256.2 420.8,256.4 421.9,256.5 423,256.7 424.1,256.8 425.3,256.9 426.4,257.1 427.5,257.2 428.6,257.3 429.8,257.4 430.9,257.6 432,257.7 433.2,257.8 434.3,257.9 435.4,258 436.5,258.1 437.7,258.3 438.8,258.4 439.9,258.5 441.1,258.6 442.2,258.7 443.3,258.8 444.4,258.9 445.6,259 446.7,259.1 447.8,259.2 448.9,259.3 450.1,259.4 451.2,259.5 452.3,259.6 453.5,259.7 454.6,259.7 455.7,259.8 456.8,259.9 458,260 459.1,260.1 460.2,260.2 461.4,260.2 462.5,260.3 463.6,260.4 464.7,260.5 465.9,260.6 467,260.6 468.1,260.7 469.2,260.8 470.4,260.8 471.5,260.9 472.6,261 473.8,261 474.9,261.1 476,261.2 477.1,261.2 478.3,261.3 479.4,261.4 480.5,261.4 481.7,261.5 482.8,261.5 483.9,261.6 485,261.7 486.2,261.7 487.3,261.8 488.4,261.8 489.5,261.9 490.7,261.9 491.8,262 492.9,262 494.1,262.1 495.2,262.1 496.3,262.2 497.4,262.2 498.6,262.3 499.7,262.3 500.8,262.4 502,262.4 503.1,262.5 504.2,262.5 505.3,262.5 506.5,262.6 507.6,262.6 508.7,262.7 509.8,262.7 511,262.7 512.1,262.8 513.2,262.8 514.4,262.9 515.5,262.9 516.6,262.9 517.7,263 518.9,263 520,263" fill="none" stroke="#2a3bd1" stroke-width="2.6" stroke-linejoin="round"/>
<polyline points="213.2,28.9 214.4,33 215.5,37.1 216.6,41 217.7,44.9 218.9,48.8 220,52.5 221.1,56.2 222.3,59.8 223.4,63.4 224.5,66.9 225.6,70.4 226.8,73.7 227.9,77.1 229,80.3 230.2,83.6 231.3,86.7 232.4,89.8 233.5,92.9 234.7,95.9 235.8,98.8 236.9,101.7 238,104.5 239.2,107.3 240.3,110.1 241.4,112.8 242.6,115.4 243.7,118 244.8,120.6 245.9,123.1 247.1,125.5 248.2,128 249.3,130.3 250.5,132.7 251.6,135 252.7,137.2 253.8,139.5 255,141.7 256.1,143.8 257.2,145.9 258.3,148 259.5,150 260.6,152 261.7,154 262.9,155.9 264,157.8 265.1,159.7 266.2,161.5 267.4,163.3 268.5,165.1 269.6,166.8 270.8,168.5 271.9,170.2 273,171.8 274.1,173.5 275.3,175.1 276.4,176.6 277.5,178.2 278.6,179.7 279.8,181.2 280.9,182.6 282,184 283.2,185.4 284.3,186.8 285.4,188.2 286.5,189.5 287.7,190.8 288.8,192.1 289.9,193.4 291.1,194.6 292.2,195.9 293.3,197.1 294.4,198.3 295.6,199.4 296.7,200.6 297.8,201.7 298.9,202.8 300.1,203.9 301.2,204.9 302.3,206 303.5,207 304.6,208 305.7,209 306.8,210 308,210.9 309.1,211.9 310.2,212.8 311.4,213.7 312.5,214.6 313.6,215.5 314.7,216.3 315.9,217.2 317,218 318.1,218.8 319.2,219.6 320.4,220.4 321.5,221.2 322.6,222 323.8,222.7 324.9,223.4 326,224.2 327.1,224.9 328.3,225.6 329.4,226.3 330.5,226.9 331.7,227.6 332.8,228.2 333.9,228.9 335,229.5 336.2,230.1 337.3,230.7 338.4,231.3 339.5,231.9 340.7,232.5 341.8,233.1 342.9,233.6 344.1,234.2 345.2,234.7 346.3,235.2 347.4,235.7 348.6,236.2 349.7,236.7 350.8,237.2 352,237.7 353.1,238.2 354.2,238.7 355.3,239.1 356.5,239.6 357.6,240 358.7,240.4 359.8,240.9 361,241.3 362.1,241.7 363.2,242.1 364.4,242.5 365.5,242.9 366.6,243.3 367.7,243.7 368.9,244 370,244.4 371.1,244.8 372.3,245.1 373.4,245.5 374.5,245.8 375.6,246.1 376.8,246.5 377.9,246.8 379,247.1 380.2,247.4 381.3,247.7 382.4,248 383.5,248.3 384.7,248.6 385.8,248.9 386.9,249.2 388,249.4 389.2,249.7 390.3,250 391.4,250.2 392.6,250.5 393.7,250.7 394.8,251 395.9,251.2 397.1,251.5 398.2,251.7 399.3,251.9 400.5,252.2 401.6,252.4 402.7,252.6 403.8,252.8 405,253 406.1,253.2 407.2,253.5 408.3,253.7 409.5,253.8 410.6,254 411.7,254.2 412.9,254.4 414,254.6 415.1,254.8 416.2,255 417.4,255.1 418.5,255.3 419.6,255.5 420.8,255.6 421.9,255.8 423,256 424.1,256.1 425.3,256.3 426.4,256.4 427.5,256.6 428.6,256.7 429.8,256.9 430.9,257 432,257.1 433.2,257.3 434.3,257.4 435.4,257.6 436.5,257.7 437.7,257.8 438.8,257.9 439.9,258.1 441.1,258.2 442.2,258.3 443.3,258.4 444.4,258.5 445.6,258.6 446.7,258.8 447.8,258.9 448.9,259 450.1,259.1 451.2,259.2 452.3,259.3 453.5,259.4 454.6,259.5 455.7,259.6 456.8,259.7 458,259.8 459.1,259.8 460.2,259.9 461.4,260 462.5,260.1 463.6,260.2 464.7,260.3 465.9,260.4 467,260.4 468.1,260.5 469.2,260.6 470.4,260.7 471.5,260.8 472.6,260.8 473.8,260.9 474.9,261 476,261 477.1,261.1 478.3,261.2 479.4,261.2 480.5,261.3 481.7,261.4 482.8,261.4 483.9,261.5 485,261.6 486.2,261.6 487.3,261.7 488.4,261.7 489.5,261.8 490.7,261.8 491.8,261.9 492.9,262 494.1,262 495.2,262.1 496.3,262.1 497.4,262.2 498.6,262.2 499.7,262.3 500.8,262.3 502,262.4 503.1,262.4 504.2,262.4 505.3,262.5 506.5,262.5 507.6,262.6 508.7,262.6 509.8,262.7 511,262.7 512.1,262.7 513.2,262.8 514.4,262.8 515.5,262.9 516.6,262.9 517.7,262.9 518.9,263 520,263" fill="none" stroke="#64748b" stroke-width="2.2" stroke-linejoin="round" stroke-dasharray="6 4"/>
<polyline points="286.6,25 287.4,30.6 288.2,39.3 289,47.4 289.8,55.1 290.5,62.4 291.3,69.2 292.1,75.7 292.9,81.8 293.7,87.6 294.4,93.1 295.2,98.3 296,103.3 296.8,108.1 297.6,112.6 298.3,117 299.1,121.1 299.9,125.1 300.7,128.9 301.5,132.5 302.3,136 303,139.3 303.8,142.6 304.6,145.7 305.4,148.6 306.2,151.5 306.9,154.3 307.7,156.9 308.5,159.5 309.3,162 310.1,164.3 310.8,166.7 311.6,168.9 312.4,171 313.2,173.1 314,175.2 314.7,177.1 315.5,179 316.3,180.9 317.1,182.6 317.9,184.4 318.6,186 319.4,187.7 320.2,189.2 321,190.8 321.8,192.3 322.5,193.7 323.3,195.1 324.1,196.5 324.9,197.8 325.7,199.1 326.4,200.4 327.2,201.6 328,202.8 328.8,204 329.6,205.2 330.3,206.3 331.1,207.3 331.9,208.4 332.7,209.4 333.5,210.4 334.3,211.4 335,212.4 335.8,213.3 336.6,214.2 337.4,215.1 338.2,216 338.9,216.8 339.7,217.7 340.5,218.5 341.3,219.3 342.1,220.1 342.8,220.8 343.6,221.6 344.4,222.3 345.2,223 346,223.7 346.7,224.4 347.5,225.1 348.3,225.7 349.1,226.4 349.9,227 350.6,227.6 351.4,228.2 352.2,228.8 353,229.4 353.8,230 354.5,230.5 355.3,231.1 356.1,231.6 356.9,232.1 357.7,232.6 358.4,233.1 359.2,233.6 360,234.1 360.8,234.6 361.6,235.1 362.3,235.5 363.1,236 363.9,236.4 364.7,236.8 365.5,237.3 366.2,237.7 367,238.1 367.8,238.5 368.6,238.9 369.4,239.3 370.2,239.7 370.9,240 371.7,240.4 372.5,240.8 373.3,241.1 374.1,241.5 374.8,241.8 375.6,242.2 376.4,242.5 377.2,242.8 378,243.1 378.7,243.5 379.5,243.8 380.3,244.1 381.1,244.4 381.9,244.7 382.6,245 383.4,245.2 384.2,245.5 385,245.8 385.8,246.1 386.5,246.3 387.3,246.6 388.1,246.9 388.9,247.1 389.7,247.4 390.4,247.6 391.2,247.9 392,248.1 392.8,248.3 393.6,248.6 394.3,248.8 395.1,249 395.9,249.2 396.7,249.5 397.5,249.7 398.2,249.9 399,250.1 399.8,250.3 400.6,250.5 401.4,250.7 402.2,250.9 402.9,251.1 403.7,251.3 404.5,251.5 405.3,251.6 406.1,251.8 406.8,252 407.6,252.2 408.4,252.3 409.2,252.5 410,252.7 410.7,252.8 411.5,253 412.3,253.2 413.1,253.3 413.9,253.5 414.6,253.6 415.4,253.8 416.2,253.9 417,254.1 417.8,254.2 418.5,254.4 419.3,254.5 420.1,254.7 420.9,254.8 421.7,254.9 422.4,255.1 423.2,255.2 424,255.3 424.8,255.4 425.6,255.6 426.3,255.7 427.1,255.8 427.9,255.9 428.7,256.1 429.5,256.2 430.2,256.3 431,256.4 431.8,256.5 432.6,256.6 433.4,256.7 434.1,256.8 434.9,256.9 435.7,257 436.5,257.1 437.3,257.2 438.1,257.3 438.8,257.4 439.6,257.5 440.4,257.6 441.2,257.7 442,257.8 442.7,257.9 443.5,258 444.3,258.1 445.1,258.2 445.9,258.3 446.6,258.4 447.4,258.4 448.2,258.5 449,258.6 449.8,258.7 450.5,258.8 451.3,258.9 452.1,258.9 452.9,259 453.7,259.1 454.4,259.2 455.2,259.2 456,259.3 456.8,259.4 457.6,259.5 458.3,259.5 459.1,259.6 459.9,259.7 460.7,259.7 461.5,259.8 462.2,259.9 463,259.9 463.8,260 464.6,260.1 465.4,260.1 466.1,260.2 466.9,260.2 467.7,260.3 468.5,260.4 469.3,260.4 470.1,260.5 470.8,260.5 471.6,260.6 472.4,260.6 473.2,260.7 474,260.8 474.7,260.8 475.5,260.9 476.3,260.9 477.1,261 477.9,261 478.6,261.1 479.4,261.1 480.2,261.2 481,261.2 481.8,261.3 482.5,261.3 483.3,261.3 484.1,261.4 484.9,261.4 485.7,261.5 486.4,261.5 487.2,261.6 488,261.6 488.8,261.7 489.6,261.7 490.3,261.7 491.1,261.8 491.9,261.8 492.7,261.9 493.5,261.9 494.2,261.9 495,262 495.8,262 496.6,262 497.4,262.1 498.1,262.1 498.9,262.2 499.7,262.2 500.5,262.2 501.3,262.3 502,262.3 502.8,262.3 503.6,262.4 504.4,262.4 505.2,262.4 506,262.5 506.7,262.5 507.5,262.5 508.3,262.5 509.1,262.6 509.9,262.6 510.6,262.6 511.4,262.7 512.2,262.7 513,262.7 513.8,262.8 514.5,262.8 515.3,262.8 516.1,262.8 516.9,262.9 517.7,262.9 518.4,262.9 519.2,262.9 520,263" fill="none" stroke="#e8553a" stroke-width="2.6" stroke-linejoin="round"/>
<line x1="70" y1="265" x2="528" y2="265" stroke="#1b2160" stroke-width="1.5" marker-end="url(#ar1b2160)"/>
<line x1="70" y1="265" x2="70" y2="17" stroke="#1b2160" stroke-width="1.5" marker-end="url(#ar1b2160)"/>
<line x1="70" y1="265" x2="70" y2="270" stroke="#1b2160" stroke-width="1.5"/>
<text x="70" y="285" font-size="13" text-anchor="middle" fill="#1b2160">−3</text>
<line x1="134.3" y1="265" x2="134.3" y2="270" stroke="#1b2160" stroke-width="1.5"/>
<text x="134.3" y="285" font-size="13" text-anchor="middle" fill="#1b2160">−2</text>
<line x1="198.6" y1="265" x2="198.6" y2="270" stroke="#1b2160" stroke-width="1.5"/>
<text x="198.6" y="285" font-size="13" text-anchor="middle" fill="#1b2160">−1</text>
<line x1="262.9" y1="265" x2="262.9" y2="270" stroke="#1b2160" stroke-width="1.5"/>
<text x="262.9" y="285" font-size="13" text-anchor="middle" fill="#1b2160">0</text>
<line x1="327.1" y1="265" x2="327.1" y2="270" stroke="#1b2160" stroke-width="1.5"/>
<text x="327.1" y="285" font-size="13" text-anchor="middle" fill="#1b2160">1</text>
<line x1="391.4" y1="265" x2="391.4" y2="270" stroke="#1b2160" stroke-width="1.5"/>
<text x="391.4" y="285" font-size="13" text-anchor="middle" fill="#1b2160">2</text>
<line x1="455.7" y1="265" x2="455.7" y2="270" stroke="#1b2160" stroke-width="1.5"/>
<text x="455.7" y="285" font-size="13" text-anchor="middle" fill="#1b2160">3</text>
<line x1="520" y1="265" x2="520" y2="270" stroke="#1b2160" stroke-width="1.5"/>
<text x="520" y="285" font-size="13" text-anchor="middle" fill="#1b2160">4</text>
<line x1="65" y1="265" x2="70" y2="265" stroke="#1b2160" stroke-width="1.5"/>
<text x="61" y="270" font-size="13" text-anchor="end" fill="#1b2160">0</text>
<line x1="65" y1="210.5" x2="70" y2="210.5" stroke="#1b2160" stroke-width="1.5"/>
<text x="61" y="215.5" font-size="13" text-anchor="end" fill="#1b2160">0.5</text>
<line x1="65" y1="155.9" x2="70" y2="155.9" stroke="#1b2160" stroke-width="1.5"/>
<text x="61" y="160.9" font-size="13" text-anchor="end" fill="#1b2160">1</text>
<line x1="65" y1="101.4" x2="70" y2="101.4" stroke="#1b2160" stroke-width="1.5"/>
<text x="61" y="106.4" font-size="13" text-anchor="end" fill="#1b2160">1.5</text>
<line x1="65" y1="46.8" x2="70" y2="46.8" stroke="#1b2160" stroke-width="1.5"/>
<text x="61" y="51.8" font-size="13" text-anchor="end" fill="#1b2160">2</text>
<text x="78" y="23" font-size="14" text-anchor="start" fill="#1b2160" font-style="italic">mean occupation n</text>
<line x1="262.9" y1="265" x2="262.9" y2="25" stroke="#64748b" stroke-width="1" stroke-dasharray="3 3"/>
<text x="95.7" y="145.9" font-size="14" text-anchor="start" fill="#2a3bd1">Fermi-Dirac: 1/(eˣ + 1)</text>
<text x="298.2" y="63.2" font-size="14" text-anchor="start" fill="#e8553a">Bose-Einstein: 1/(eˣ − 1)</text>
<text x="76.4" y="112.3" font-size="14" text-anchor="start" fill="#64748b">Maxwell-Boltzmann: e⁻ˣ</text>
<text x="520" y="305" font-size="14" text-anchor="end" fill="#1b2160" font-style="italic">x = (ε − μ) / kT</text>
<text x="404.3" y="219.2" font-size="13" text-anchor="start" fill="#1b2160">all three agree here</text>
<line x1="430" y1="227.9" x2="455.7" y2="254.1" stroke="#1b2160" stroke-width="1.2" marker-end="url(#ar1b2160)"/>
</g></svg>
```

### The Fermi gas: electrons in a metal

At $T = 0$, $\langle n\rangle_{FD}$ is a step: every state below the **Fermi energy** $E_F$ is full, every state above is empty. Counting states in a box (two spin states per $k$-point, $k$-points spaced $2\pi/L$ apart) and filling a sphere of radius $k_F$:

$$N = 2\cdot\frac{V}{(2\pi)^3}\cdot\frac{4}{3}\pi k_F^3 \;\Rightarrow\; k_F = (3\pi^2 n)^{1/3}, \qquad E_F = \frac{\hbar^2}{2m}(3\pi^2 n)^{2/3}.$$

The mean energy is $\tfrac35 E_F$ per particle, and even at absolute zero the gas pushes outward with **degeneracy pressure** $P = \tfrac25 nE_F$. That pressure holds up white dwarf stars.

### Example 4: copper

Copper has one conduction electron per atom, $n = 8.47 \times 10^{28}$ m⁻³.

```python
from scipy.constants import hbar, m_e, e, k, pi
n = 8.47e28
EF = hbar**2 / (2*m_e) * (3*pi**2*n)**(2/3)
print(f"E_F = {EF/e:.2f} eV, T_F = {EF/k:.3g} K, P = {0.4*n*EF/1e9:.0f} GPa")
```

This prints $E_F \approx$ **7.03 eV** and $T_F \approx 8.2 \times 10^4$ K. Room temperature is less than 0.4% of $T_F$, so only electrons within about $k_BT$ of $E_F$ can be excited. That is why the electronic heat capacity of a metal is small and linear in $T$, roughly $C_{el} \approx \tfrac{\pi^2}{2} Nk_B (T/T_F)$, instead of the classical $\tfrac32 Nk_B$.

### The Bose gas: condensation and light

For bosons with a conserved number, lowering $T$ pushes $\mu$ up towards the lowest level. Below a critical temperature the excited states can't hold all the particles, and a macroscopic fraction drops into the ground state: **Bose-Einstein condensation**, at

$$T_c = \frac{2\pi\hbar^2}{mk_B}\left(\frac{n}{\zeta(3/2)}\right)^{2/3}, \qquad \zeta(3/2) \approx 2.612,$$

with ground-state fraction $1 - (T/T_c)^{3/2}$ below $T_c$. For liquid helium-4 (density 145 kg/m³) the formula gives about **3.1 K**, close to the real superfluid transition at 2.17 K (the atoms interact, so the ideal-gas formula is only a guide).

**Photons** are bosons whose number is not conserved, so $\mu = 0$. With two polarisations, the mean energy per unit volume per unit frequency is **Planck's law**, $u(\omega) = \dfrac{\hbar\omega^3}{\pi^2c^3}\dfrac{1}{e^{\beta\hbar\omega} - 1}$, which integrates to $U/V \propto T^4$ (the Stefan-Boltzmann law). **Phonons** in a solid are the same idea with a cut-off frequency (Debye), giving $C_V \propto T^3$ at low temperature.

## Worked examples at exam level

**Example 5 (counting).** Two particles are put into three energy levels $0$, $\varepsilon$, $2\varepsilon$. How many states, and how many have total energy $2\varepsilon$, for distinguishable particles, bosons and fermions?

1. Total states: $3^2 = 9$, $\binom{4}{2} = 6$, $\binom{3}{2} = 3$.
2. Energy $2\varepsilon$: the occupations are $(0, 2\varepsilon)$ or $(\varepsilon, \varepsilon)$. Distinguishable: $(0,2\varepsilon)$, $(2\varepsilon, 0)$, $(\varepsilon,\varepsilon)$, so 3. Bosons: 2. Fermions: only $\{0, 2\varepsilon\}$, so 1.
3. **Answer: 9, 6, 3 states; 3, 2, 1 with energy $2\varepsilon$.**

**Example 6 (non-quadratic equipartition).** An ultra-relativistic gas has $E = c|\mathbf p|$. Find $C_V$ per particle.

1. $Z_1 \propto V\int_0^\infty 4\pi p^2 e^{-\beta cp}dp \propto V\beta^{-3}$.
2. $U = -\partial(N\ln Z_1)/\partial\beta = 3N/\beta = 3Nk_BT$.
3. **Answer: $C_V = 3k_B$ per particle**, twice the non-relativistic value.

**Example 7 (paramagnet).** $N$ spin-half moments $\mu_B$ in field $B$ have energies $\mp\mu_B B$. Find the magnetisation.

1. One spin: $Z_1 = e^{\beta\mu_BB} + e^{-\beta\mu_BB} = 2\cosh(\beta\mu_BB)$.
2. $\langle m\rangle = \dfrac{1}{\beta}\dfrac{\partial\ln Z_1}{\partial B} = \mu_B\tanh(\beta\mu_BB)$.
3. **Answer: $M = N\mu_B\tanh(\mu_BB/k_BT)$.** For weak fields $\tanh x \approx x$, giving $M = N\mu_B^2B/k_BT$: Curie's law, $\chi \propto 1/T$.

## Shortcuts and traps

- **The $N!$.** Use it for identical, mobile particles (a gas). Do *not* use it for atoms on fixed lattice sites (a solid or a paramagnet): there the sites label them.
- **Degeneracy.** Include $g$ in $Z$. Electrons carry a spin factor 2 in densities of states; forgetting it changes $E_F$ by $2^{2/3}$.
- **$\ln Z$ adds** over independent parts, so $C_V$ of a diatomic gas is translation + rotation + vibration computed separately.
- **Equipartition is classical.** Before using $\tfrac12 k_BT$, check $k_BT \gg$ level spacing. A question giving $\hbar\omega/k_B = 3000$ K at 300 K wants you to freeze that mode.
- **Signs in the occupation numbers.** Fermi has $+1$ (never above 1), Bose has $-1$ (can be huge). At $\varepsilon = \mu$, $\langle n\rangle_{FD} = \tfrac12$ at any temperature.
- **Photons:** $\mu = 0$ because their number isn't fixed; don't try to fix it with a constraint.
- **Fluctuations:** relative energy fluctuations scale as $1/\sqrt N$, which is why the ensembles all agree for large systems.
- **Density of states shortcut:** in $d$ dimensions with $E \propto p^s$, $g(E) \propto E^{d/s - 1}$. In 3D with $E \propto p^2$, $g \propto \sqrt E$; in 2D it is constant.

## Test yourself

<details><summary>1. A system has a non-degenerate ground state at energy 0 and a doubly degenerate excited level at energy epsilon. Write Z and the mean energy.</summary>

$Z = 1 + 2e^{-\beta\varepsilon}$, so $U = -\partial_\beta \ln Z = \dfrac{2\varepsilon e^{-\beta\varepsilon}}{1 + 2e^{-\beta\varepsilon}} = \dfrac{2\varepsilon}{e^{\beta\varepsilon} + 2}$. At high $T$ it tends to $\tfrac23\varepsilon$, since two of the three states are excited.
</details>

<details><summary>2. What is the molar heat capacity at constant volume of a gas of rigid linear triatomic molecules (like CO2 with vibrations frozen)?</summary>

Linear molecules have 3 translational and 2 rotational quadratic terms: $C_V = \tfrac52 R$. A non-linear rigid molecule has 3 rotations: $3R$.
</details>

<details><summary>3. Three identical fermions occupy single-particle levels 0, epsilon, 2 epsilon, 3 epsilon (non-degenerate, spin ignored). What is the ground-state energy?</summary>

Pauli forces one per level: fill $0, \varepsilon, 2\varepsilon$. **Ground-state energy $3\varepsilon$.** For bosons it would be 0.
</details>

<details><summary>4. A particle moves in one dimension in the potential V = a times x to the fourth power. Find its classical mean total energy.</summary>

Kinetic term $p^2/2m$ gives $\tfrac12 k_BT$; the quartic term gives $k_BT/4$. **Total $\tfrac34 k_BT$.**
</details>

<details><summary>5. How does the Fermi energy of a free electron gas change if the electron density is increased eightfold?</summary>

$E_F \propto n^{2/3}$, so it rises by $8^{2/3} = $ **4 times**.
</details>

<details><summary>6. For an ideal Bose gas below Tc, what fraction of particles is in the ground state at T = Tc/2?</summary>

$1 - (1/2)^{3/2} = 1 - 0.354 \approx$ **0.65**.
</details>

<details><summary>7. Show that the heat capacity can never be negative in the canonical ensemble.</summary>

$k_BT^2C_V = \langle E^2\rangle - \langle E\rangle^2 = \langle (E - \langle E\rangle)^2\rangle \ge 0$. A variance can't be negative, so $C_V \ge 0$.
</details>
