---
slug: organic-reactions
title: Organic reactions: substitution, elimination, addition, carbonyls, aromatics and named reactions
subject: Chemistry
unit: Organic chemistry
exams: iit-jee, neet
level: NCERT to JEE Advanced
summary: How to predict the product of an organic reaction from its mechanism: SN1 versus SN2, elimination and Zaitsev's rule, Markovnikov and anti-Markovnikov addition, nucleophilic addition to carbonyls, electrophilic substitution on benzene and its directing effects, the NCERT named reactions, and how to plan short conversions.
refs:
  - NCERT Chemistry Class 12 (Haloalkanes and Haloarenes; Alcohols, Phenols and Ethers; Aldehydes, Ketones and Carboxylic Acids; Amines) | https://ncert.nic.in/textbook.php
  - NCERT Chemistry Class 11, Chapter 9: Hydrocarbons | https://ncert.nic.in/textbook.php
  - OpenStax Organic Chemistry, Chapter 11: Reactions of Alkyl Halides | https://openstax.org/books/organic-chemistry/pages/11-introduction
  - MIT OpenCourseWare 5.12: Organic Chemistry I | https://ocw.mit.edu/courses/5-12-organic-chemistry-i-spring-2005/
sims:
  - molecules | Molecules in 3D
---

## Two bromides, two behaviours

Put methyl bromide, CH₃Br, in a solution of hydroxide and it turns into methanol; double the hydroxide and the reaction goes twice as fast. Put tert-butyl bromide, (CH₃)₃CBr, in water and it turns into tert-butanol, but adding hydroxide hardly speeds it up at all. Same kind of compound, same overall change, opposite behaviour. The reason is that they react by different **mechanisms**, and once you know the mechanism you can predict the rate, the stereochemistry and often the product.

This lesson is organised by mechanism, because that is how you should think in the exam: identify the reagent (nucleophile, base, electrophile, radical), identify the substrate's reactive site, and ask what intermediate forms. It builds on the electronic effects and intermediates in [organic chemistry basics](/lessons/organic-chemistry-basics).

## Nucleophilic substitution: SN2 and SN1

In a haloalkane, the C–X bond is polar, with a partial positive charge on carbon. A nucleophile can replace the halogen: $\text{Nu}^- + \text{R–X} \to \text{R–Nu} + \text{X}^-$.

**SN2** (substitution, nucleophilic, bimolecular): one step. The nucleophile attacks from the back, opposite the leaving group, while the C–X bond breaks. Rate $= k[\text{RX}][\text{Nu}^-]$.

```figure SN2 backside attack. The three groups on carbon flip through a flat transition state, like an umbrella turning inside out, so a chiral centre comes out with the opposite configuration.
<svg viewBox="0 0 560 230" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="SN2 backside attack: the nucleophile approaches the carbon from the side opposite the leaving group; in the transition state the three other groups lie flat in a plane with the nucleophile and leaving group partly bonded on either side; the groups then flip like an umbrella in the wind, inverting the configuration">
<defs><marker id="ar1b2160" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#1b2160"/></marker><marker id="are8553a" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#e8553a"/></marker></defs>
<rect width="560" height="230" fill="#f7f8fe"/>
<g font-family="sans-serif">
<text x="40" y="110" font-size="14" text-anchor="middle" fill="#e8553a" font-weight="bold">HO⁻</text>
<line x1="62" y1="105" x2="82" y2="105" stroke="#e8553a" stroke-width="2" marker-end="url(#are8553a)"/>
<line x1="120" y1="105" x2="96" y2="63" stroke="#1b2160" stroke-width="3"/>
<circle cx="96" cy="63" r="11" fill="#15803d" stroke="#15803d" stroke-width="1"/>
<text x="96" y="68" font-size="13" text-anchor="middle" fill="#fff" font-weight="bold">a</text>
<line x1="120" y1="105" x2="86" y2="143" stroke="#1b2160" stroke-width="3"/>
<circle cx="86" cy="143" r="11" fill="#b7791f" stroke="#b7791f" stroke-width="1"/>
<text x="86" y="148" font-size="13" text-anchor="middle" fill="#fff" font-weight="bold">b</text>
<line x1="120" y1="105" x2="110" y2="135" stroke="#1b2160" stroke-width="3"/>
<circle cx="110" cy="135" r="11" fill="#7c3aed" stroke="#7c3aed" stroke-width="1"/>
<text x="110" y="140" font-size="13" text-anchor="middle" fill="#fff" font-weight="bold">c</text>
<circle cx="120" cy="105" r="14" fill="#2a3bd1" stroke="#2a3bd1" stroke-width="1"/>
<text x="120" y="110" font-size="13" text-anchor="middle" fill="#fff" font-weight="bold">C</text>
<line x1="134" y1="105" x2="165" y2="105" stroke="#1b2160" stroke-width="3"/>
<circle cx="178" cy="105" r="15" fill="#64748b" stroke="#64748b" stroke-width="1"/>
<text x="178" y="110" font-size="13" text-anchor="middle" fill="#fff" font-weight="bold">Br</text>
<line x1="205" y1="105" x2="232" y2="105" stroke="#1b2160" stroke-width="2" marker-end="url(#ar1b2160)"/>
<text x="245" y="110" font-size="13" text-anchor="start" fill="#e8553a" font-weight="bold">HO</text>
<line x1="268" y1="105" x2="288" y2="105" stroke="#1b2160" stroke-width="2" stroke-dasharray="4 3"/>
<line x1="300" y1="105" x2="300" y2="57" stroke="#1b2160" stroke-width="3"/>
<circle cx="300" cy="57" r="11" fill="#15803d" stroke="#15803d" stroke-width="1"/>
<text x="300" y="62" font-size="13" text-anchor="middle" fill="#fff" font-weight="bold">a</text>
<line x1="300" y1="105" x2="282" y2="145" stroke="#1b2160" stroke-width="3"/>
<circle cx="282" cy="145" r="11" fill="#b7791f" stroke="#b7791f" stroke-width="1"/>
<text x="282" y="150" font-size="13" text-anchor="middle" fill="#fff" font-weight="bold">b</text>
<line x1="300" y1="105" x2="318" y2="139" stroke="#1b2160" stroke-width="3"/>
<circle cx="318" cy="139" r="11" fill="#7c3aed" stroke="#7c3aed" stroke-width="1"/>
<text x="318" y="144" font-size="13" text-anchor="middle" fill="#fff" font-weight="bold">c</text>
<circle cx="300" cy="105" r="14" fill="#2a3bd1" stroke="#2a3bd1" stroke-width="1"/>
<text x="300" y="110" font-size="13" text-anchor="middle" fill="#fff" font-weight="bold">C</text>
<line x1="314" y1="105" x2="334" y2="105" stroke="#1b2160" stroke-width="2" stroke-dasharray="4 3"/>
<circle cx="347" cy="105" r="15" fill="#64748b" stroke="#64748b" stroke-width="1"/>
<text x="347" y="110" font-size="13" text-anchor="middle" fill="#fff" font-weight="bold">Br</text>
<text x="300" y="30" font-size="13" text-anchor="middle" fill="#1b2160">transition state ‡</text>
<line x1="372" y1="105" x2="398" y2="105" stroke="#1b2160" stroke-width="2" marker-end="url(#ar1b2160)"/>
<circle cx="420" cy="105" r="15" fill="#e8553a" stroke="#e8553a" stroke-width="1"/>
<text x="420" y="110" font-size="13" text-anchor="middle" fill="#fff" font-weight="bold">HO</text>
<line x1="435" y1="105" x2="462" y2="105" stroke="#1b2160" stroke-width="3"/>
<line x1="476" y1="105" x2="500" y2="63" stroke="#1b2160" stroke-width="3"/>
<circle cx="500" cy="63" r="11" fill="#15803d" stroke="#15803d" stroke-width="1"/>
<text x="500" y="68" font-size="13" text-anchor="middle" fill="#fff" font-weight="bold">a</text>
<line x1="476" y1="105" x2="490" y2="143" stroke="#1b2160" stroke-width="3"/>
<circle cx="490" cy="143" r="11" fill="#b7791f" stroke="#b7791f" stroke-width="1"/>
<text x="490" y="148" font-size="13" text-anchor="middle" fill="#fff" font-weight="bold">b</text>
<line x1="476" y1="105" x2="514" y2="135" stroke="#1b2160" stroke-width="3"/>
<circle cx="514" cy="135" r="11" fill="#7c3aed" stroke="#7c3aed" stroke-width="1"/>
<text x="514" y="140" font-size="13" text-anchor="middle" fill="#fff" font-weight="bold">c</text>
<circle cx="476" cy="105" r="14" fill="#2a3bd1" stroke="#2a3bd1" stroke-width="1"/>
<text x="476" y="110" font-size="13" text-anchor="middle" fill="#fff" font-weight="bold">C</text>
<text x="535" y="110" font-size="14" text-anchor="middle" fill="#64748b" font-weight="bold">Br⁻</text>
<text x="120" y="190" font-size="13" text-anchor="middle" fill="#1b2160">(R)-2-bromobutane, say</text>
<text x="476" y="190" font-size="13" text-anchor="middle" fill="#1b2160">(S)-butan-2-ol</text>
<text x="280" y="218" font-size="13" text-anchor="middle" fill="#2a3bd1">one step, inversion of configuration (Walden inversion)</text>
</g></svg>
```

**SN1** (unimolecular): two steps. First the C–X bond breaks on its own to give a carbocation (slow); then the nucleophile adds (fast). Rate $= k[\text{RX}]$. The flat carbocation can be attacked from either face, so a chiral starting material gives a mixture of both configurations (**racemisation**, usually with a little excess of inversion).

```figure Energy profiles of SN2 and SN1. SN2 has a single transition state; SN1 has a carbocation intermediate between two transition states, and the first, higher one fixes the rate, which is why the nucleophile does not appear in the SN1 rate law.
<svg viewBox="0 0 560 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Energy profiles. Left: SN2 has one step and one transition state in which the nucleophile bonds as the leaving group departs. Right: SN1 has two steps; the first, ionisation to a carbocation, has the higher barrier and controls the rate, then the carbocation sits in a shallow valley before the nucleophile adds">
<defs><marker id="ar1b2160" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#1b2160"/></marker></defs>
<rect width="560" height="300" fill="#f7f8fe"/>
<g font-family="sans-serif">
<line x1="30" y1="265" x2="30" y2="62" stroke="#1b2160" stroke-width="1.5" marker-end="url(#ar1b2160)"/>
<line x1="30" y1="265" x2="265" y2="265" stroke="#1b2160" stroke-width="1.5" marker-end="url(#ar1b2160)"/>
<text x="147.5" y="24" font-size="14" text-anchor="middle" fill="#1b2160" font-weight="bold">SN2: one step</text>
<text x="265" y="283" font-size="13" text-anchor="end" fill="#1b2160" font-style="italic">reaction coordinate</text>
<line x1="300" y1="265" x2="300" y2="62" stroke="#1b2160" stroke-width="1.5" marker-end="url(#ar1b2160)"/>
<line x1="300" y1="265" x2="540" y2="265" stroke="#1b2160" stroke-width="1.5" marker-end="url(#ar1b2160)"/>
<text x="420" y="24" font-size="14" text-anchor="middle" fill="#1b2160" font-weight="bold">SN1: two steps</text>
<text x="540" y="283" font-size="13" text-anchor="end" fill="#1b2160" font-style="italic">reaction coordinate</text>
<polyline points="40,200 40.7,200 41.4,200 42.2,199.9 42.9,199.8 43.6,199.7 44.3,199.6 45,199.4 45.8,199.2 46.5,199 47.2,198.8 47.9,198.5 48.6,198.2 49.3,197.9 50.1,197.6 50.8,197.2 51.5,196.8 52.2,196.4 52.9,196 53.7,195.6 54.4,195.1 55.1,194.6 55.8,194.1 56.5,193.5 57.3,193 58,192.4 58.7,191.8 59.4,191.2 60.1,190.5 60.9,189.9 61.6,189.2 62.3,188.5 63,187.7 63.7,187 64.4,186.2 65.2,185.4 65.9,184.6 66.6,183.8 67.3,183 68,182.1 68.8,181.2 69.5,180.4 70.2,179.5 70.9,178.5 71.6,177.6 72.4,176.6 73.1,175.7 73.8,174.7 74.5,173.7 75.2,172.7 76,171.7 76.7,170.7 77.4,169.6 78.1,168.6 78.8,167.5 79.5,166.4 80.3,165.3 81,164.2 81.7,163.1 82.4,162 83.1,160.9 83.9,159.8 84.6,158.7 85.3,157.5 86,156.4 86.7,155.2 87.5,154.1 88.2,152.9 88.9,151.8 89.6,150.6 90.3,149.4 91.1,148.3 91.8,147.1 92.5,145.9 93.2,144.8 93.9,143.6 94.6,142.4 95.4,141.3 96.1,140.1 96.8,139 97.5,137.8 98.2,136.7 99,135.5 99.7,134.4 100.4,133.2 101.1,132.1 101.8,131 102.6,129.8 103.3,128.7 104,127.6 104.7,126.5 105.4,125.4 106.2,124.4 106.9,123.3 107.6,122.2 108.3,121.2 109,120.2 109.7,119.1 110.5,118.1 111.2,117.1 111.9,116.2 112.6,115.2 113.3,114.2 114.1,113.3 114.8,112.4 115.5,111.5 116.2,110.6 116.9,109.7 117.7,108.8 118.4,108 119.1,107.2 119.8,106.4 120.5,105.6 121.3,104.8 122,104.1 122.7,103.3 123.4,102.6 124.1,101.9 124.8,101.3 125.6,100.6 126.3,100 127,99.4 127.7,98.8 128.4,98.3 129.2,97.7 129.9,97.2 130.6,96.7 131.3,96.3 132,95.8 132.8,95.4 133.5,95 134.2,94.7 134.9,94.3 135.6,94 136.4,93.7 137.1,93.5 137.8,93.2 138.5,93 139.2,92.8 139.9,92.6 140.7,92.5 141.4,92.4 142.1,92.3 142.8,92.2 143.5,92.2 144.3,92.2 145,92.2 145.7,92.3 146.4,92.3 147.1,92.4 147.9,92.6 148.6,92.7 149.3,92.9 150,93.1 150.7,93.3 151.5,93.6 152.2,93.9 152.9,94.2 153.6,94.5 154.3,94.9 155.1,95.3 155.8,95.7 156.5,96.1 157.2,96.6 157.9,97.1 158.6,97.6 159.4,98.1 160.1,98.7 160.8,99.3 161.5,99.9 162.2,100.5 163,101.2 163.7,101.9 164.4,102.6 165.1,103.3 165.8,104.1 166.6,104.9 167.3,105.7 168,106.5 168.7,107.3 169.4,108.2 170.2,109.1 170.9,110 171.6,110.9 172.3,111.8 173,112.8 173.7,113.8 174.5,114.8 175.2,115.8 175.9,116.8 176.6,117.9 177.3,119 178.1,120.1 178.8,121.2 179.5,122.3 180.2,123.4 180.9,124.6 181.7,125.7 182.4,126.9 183.1,128.1 183.8,129.3 184.5,130.5 185.3,131.8 186,133 186.7,134.3 187.4,135.5 188.1,136.8 188.8,138.1 189.6,139.4 190.3,140.7 191,142 191.7,143.3 192.4,144.6 193.2,145.9 193.9,147.3 194.6,148.6 195.3,149.9 196,151.3 196.8,152.6 197.5,154 198.2,155.3 198.9,156.7 199.6,158 200.4,159.4 201.1,160.8 201.8,162.1 202.5,163.5 203.2,164.8 203.9,166.2 204.7,167.5 205.4,168.9 206.1,170.2 206.8,171.5 207.5,172.9 208.3,174.2 209,175.5 209.7,176.8 210.4,178.1 211.1,179.4 211.9,180.7 212.6,182 213.3,183.2 214,184.5 214.7,185.7 215.5,187 216.2,188.2 216.9,189.4 217.6,190.6 218.3,191.8 219,193 219.8,194.1 220.5,195.3 221.2,196.4 221.9,197.5 222.6,198.6 223.4,199.7 224.1,200.7 224.8,201.8 225.5,202.8 226.2,203.8 227,204.8 227.7,205.8 228.4,206.7 229.1,207.6 229.8,208.5 230.6,209.4 231.3,210.3 232,211.1 232.7,212 233.4,212.8 234.1,213.5 234.9,214.3 235.6,215 236.3,215.7 237,216.4 237.7,217.1 238.5,217.7 239.2,218.3 239.9,218.9 240.6,219.5 241.3,220 242.1,220.5 242.8,221 243.5,221.4 244.2,221.9 244.9,222.3 245.7,222.6 246.4,223 247.1,223.3 247.8,223.6 248.5,223.9 249.2,224.1 250,224.3 250.7,224.5 251.4,224.6 252.1,224.8 252.8,224.9 253.6,224.9 254.3,225 255,225" fill="none" stroke="#2a3bd1" stroke-width="2.6" stroke-linejoin="round"/>
<text x="144.3" y="82.2" font-size="13" text-anchor="middle" fill="#2a3bd1">[Nu···C···X]⁻ ‡</text>
<text x="48" y="218" font-size="13" text-anchor="start" fill="#1b2160">Nu⁻ + R–X</text>
<text x="252" y="243" font-size="13" text-anchor="end" fill="#1b2160">Nu–R + X⁻</text>
<polyline points="310,200 310.7,200 311.5,200 312.2,199.9 312.9,199.9 313.7,199.8 314.4,199.7 315.2,199.6 315.9,199.5 316.6,199.4 317.4,199.3 318.1,199.1 318.8,199 319.6,198.8 320.3,198.7 321,198.5 321.8,198.3 322.5,198.2 323.2,198 324,197.7 324.7,197.4 325.5,196.9 326.2,196.3 326.9,195.6 327.7,194.8 328.4,193.9 329.1,192.9 329.9,191.8 330.6,190.6 331.3,189.4 332.1,188 332.8,186.6 333.5,185.1 334.3,183.5 335,181.8 335.8,180.1 336.5,178.3 337.2,176.5 338,174.6 338.7,172.6 339.4,170.7 340.2,168.6 340.9,166.5 341.6,164.4 342.4,162.2 343.1,160.1 343.8,157.8 344.6,155.6 345.3,153.3 346.1,151 346.8,148.7 347.5,146.4 348.3,144.1 349,141.8 349.7,139.5 350.5,137.2 351.2,134.9 351.9,132.6 352.7,130.3 353.4,128 354.1,125.8 354.9,123.5 355.6,121.3 356.4,119.2 357.1,117.1 357.8,115 358.6,112.9 359.3,110.9 360,108.9 360.8,107 361.5,105.2 362.2,103.4 363,101.6 363.7,100 364.4,98.4 365.2,96.9 365.9,95.4 366.7,94 367.4,92.7 368.1,91.5 368.9,90.4 369.6,89.4 370.3,88.5 371.1,87.7 371.8,87 372.5,86.3 373.3,85.8 374,85.5 374.7,85.2 375.5,85 376.2,85 377,85.1 377.7,85.3 378.4,85.5 379.2,85.9 379.9,86.4 380.6,86.9 381.4,87.6 382.1,88.3 382.8,89.1 383.6,89.9 384.3,90.9 385.1,91.9 385.8,93 386.5,94.1 387.3,95.3 388,96.5 388.7,97.8 389.5,99.2 390.2,100.6 390.9,102 391.7,103.5 392.4,105 393.1,106.6 393.9,108.1 394.6,109.7 395.4,111.4 396.1,113 396.8,114.7 397.6,116.4 398.3,118.1 399,119.8 399.8,121.5 400.5,123.2 401.2,124.9 402,126.6 402.7,128.3 403.4,130 404.2,131.7 404.9,133.3 405.7,135 406.4,136.6 407.1,138.2 407.9,139.7 408.6,141.2 409.3,142.7 410.1,144.2 410.8,145.6 411.5,146.9 412.3,148.2 413,149.5 413.7,150.7 414.5,151.8 415.2,152.9 416,153.9 416.7,154.9 417.4,155.8 418.2,156.6 418.9,157.3 419.6,158 420.4,158.5 421.1,159 421.8,159.4 422.6,159.7 423.3,159.9 424,160 424.8,160 425.5,159.9 426.3,159.8 427,159.6 427.7,159.3 428.5,159 429.2,158.7 429.9,158.3 430.7,157.8 431.4,157.3 432.1,156.7 432.9,156.1 433.6,155.5 434.3,154.8 435.1,154.1 435.8,153.3 436.6,152.5 437.3,151.7 438,150.9 438.8,150 439.5,149.1 440.2,148.2 441,147.3 441.7,146.3 442.4,145.3 443.2,144.4 443.9,143.4 444.6,142.4 445.4,141.4 446.1,140.4 446.9,139.4 447.6,138.4 448.3,137.4 449.1,136.4 449.8,135.4 450.5,134.4 451.3,133.5 452,132.5 452.7,131.6 453.5,130.7 454.2,129.8 454.9,128.9 455.7,128.1 456.4,127.3 457.2,126.5 457.9,125.8 458.6,125 459.4,124.4 460.1,123.7 460.8,123.1 461.6,122.6 462.3,122.1 463,121.6 463.8,121.2 464.5,120.9 465.3,120.6 466,120.3 466.7,120.2 467.5,120.1 468.2,120 468.9,120 469.7,120.2 470.4,120.5 471.1,120.9 471.9,121.5 472.6,122.2 473.3,123 474.1,123.9 474.8,124.9 475.6,126 476.3,127.3 477,128.6 477.8,130 478.5,131.5 479.2,133.1 480,134.7 480.7,136.5 481.4,138.3 482.2,140.1 482.9,142.1 483.6,144 484.4,146.1 485.1,148.2 485.9,150.3 486.6,152.5 487.3,154.7 488.1,156.9 488.8,159.2 489.5,161.5 490.3,163.8 491,166.2 491.7,168.5 492.5,170.8 493.2,173.2 493.9,175.5 494.7,177.9 495.4,180.2 496.2,182.5 496.9,184.8 497.6,187.1 498.4,189.3 499.1,191.6 499.8,193.7 500.6,195.9 501.3,198 502,200 502.8,202 503.5,203.9 504.2,205.8 505,207.6 505.7,209.3 506.5,211 507.2,212.6 507.9,214.1 508.7,215.5 509.4,216.8 510.1,218 510.9,219.1 511.6,220.1 512.3,221.1 513.1,221.9 513.8,222.5 514.5,223.1 515.3,223.5 516,223.8 516.8,224 517.5,224.1 518.2,224.2 519,224.3 519.7,224.3 520.4,224.4 521.2,224.5 521.9,224.6 522.6,224.6 523.4,224.7 524.1,224.8 524.8,224.8 525.6,224.9 526.3,224.9 527.1,224.9 527.8,225 528.5,225 529.3,225 530,225" fill="none" stroke="#e8553a" stroke-width="2.6" stroke-linejoin="round"/>
<text x="380.2" y="75" font-size="13" text-anchor="middle" fill="#e8553a">TS 1 (slow)</text>
<text x="476.2" y="110" font-size="13" text-anchor="middle" fill="#e8553a">TS 2</text>
<text x="424.8" y="182" font-size="13" text-anchor="middle" fill="#7c3aed">R⁺ + X⁻</text>
<text x="318" y="218" font-size="13" text-anchor="start" fill="#1b2160">R–X</text>
<text x="528" y="243" font-size="13" text-anchor="end" fill="#1b2160">R–Nu</text>
<text x="148" y="50" font-size="13" text-anchor="middle" fill="#2a3bd1">rate = k[RX][Nu⁻]</text>
<text x="420" y="50" font-size="13" text-anchor="middle" fill="#e8553a">rate = k[RX]</text>
<text x="150" y="158" font-size="13" text-anchor="middle" fill="#1b2160"></text>
<text x="430" y="170" font-size="13" text-anchor="middle" fill="#1b2160"></text>
</g></svg>
```

| Factor | Favours SN2 | Favours SN1 |
|---|---|---|
| Substrate | CH₃X > 1° > 2° (crowding blocks backside attack) | 3° > 2° (carbocation stability); 1° hardly ever |
| Nucleophile | strong, concentrated (I⁻, CN⁻, RO⁻, OH⁻) | weak, neutral (H₂O, ROH) |
| Solvent | polar aprotic (acetone, DMSO, DMF) | polar protic (water, alcohols) stabilise the ions |
| Stereochemistry | inversion | racemisation |
| Rearrangement | never | possible (hydride or methyl shifts) |

Allyl and benzyl halides react fast by *both* routes: their carbocations are resonance-stabilised, and their transition states are too. For both mechanisms the leaving-group order is **I⁻ > Br⁻ > Cl⁻ > F⁻** (the weakest base leaves best), so reactivity is R–I > R–Br > R–Cl > R–F.

**Aryl and vinyl halides** resist both. The C–X bond has partial double-bond character from resonance with the ring, the sp² carbon holds the bond more tightly, and backside attack is impossible across the ring. Strong electron-withdrawing groups ortho or para to the halogen (as in 2,4-dinitrochlorobenzene) make substitution possible, because they stabilise the negative intermediate.

### Example 1: predicting stereochemistry

(R)-2-bromobutane reacts with NaOH in aqueous acetone. What is the product?

1. A 2° halide with a strong nucleophile in a solvent with an aprotic component: SN2.
2. SN2 inverts the centre. OH replaces Br and takes the same rank in the priority order (OH > ethyl > methyl > H, as Br > ethyl > methyl > H), so the geometric inversion flips the label.
3. **(S)-butan-2-ol.**

## Elimination: E2, E1 and Zaitsev's rule

A base can remove a proton from the carbon next to the one carrying the halogen (the β-carbon) instead of attacking carbon, giving an alkene: **β-elimination** or dehydrohalogenation.

- **E2**: one step, rate $= k[\text{RX}][\text{base}]$. Strong base (alcoholic KOH, RO⁻), heat. The H and X leave from opposite sides, in the same plane (**anti-periplanar**).
- **E1**: through the carbocation, like SN1; common for 3° substrates in weakly basic, protic conditions. Acid-catalysed dehydration of alcohols is E1 for 2° and 3° alcohols.

**Zaitsev (Saytzeff) rule**: the major product is the more substituted, more stable alkene. **Hofmann product** (the less substituted alkene) becomes major when the base is bulky, like potassium tert-butoxide, because it reaches the more exposed hydrogen.

### Example 2: two bases, two products

2-Bromobutane is heated with (a) alcoholic KOH, (b) potassium tert-butoxide.

1. β-hydrogens are on C1 (giving but-1-ene) and C3 (giving but-2-ene).
2. (a) Small base: Zaitsev. **But-2-ene is major** (mostly trans, the more stable isomer), but-1-ene minor.
3. (b) Bulky base: **but-1-ene is major.**

**Substitution or elimination?** Aqueous KOH (water, a protic solvent, OH⁻ solvated) favours substitution; alcoholic KOH (stronger, less solvated base) and heat favour elimination. Tertiary halides with strong bases almost always eliminate. NCERT's shorthand: "aqueous KOH gives alcohols, alcoholic KOH gives alkenes".

## Additions to alkenes and alkynes

The π electrons of a C=C bond are exposed and attract electrophiles.

**Adding HX: Markovnikov's rule.** H⁺ adds first to give the more stable carbocation, then X⁻ adds to it. So in an unsymmetrical alkene, **the hydrogen goes to the carbon that already has more hydrogens**. Propene + HBr gives 2-bromopropane.

**Peroxide effect (Kharasch).** With HBr *and* a peroxide, the addition goes by a free-radical chain: Br• adds first to give the more stable radical, so the bromine ends up on the less substituted carbon. Propene + HBr + peroxide gives **1-bromopropane** (anti-Markovnikov). This works only for HBr: H–Cl is too strong to break in the chain, and the I• radical adds too slowly.

**Other additions:**

| Reagent | Product | Regiochemistry and stereochemistry |
|---|---|---|
| Br₂ in CCl₄ | vicinal dibromide | anti addition (through a bromonium ion); decolourises the red-brown bromine, a test for unsaturation |
| H₂O, H⁺ | alcohol | Markovnikov (carbocation, may rearrange) |
| B₂H₆, then H₂O₂/OH⁻ (hydroboration-oxidation) | alcohol | anti-Markovnikov, no rearrangement: propene gives propan-1-ol |
| cold dilute alkaline KMnO₄ (Baeyer's reagent) | 1,2-diol | purple colour disappears, a test for unsaturation |
| O₃, then Zn/H₂O (ozonolysis) | aldehydes and/or ketones | the C=C is cut; each carbon becomes C=O |
| H₂, Ni or Pt or Pd | alkane | syn addition |

**Alkynes** add twice. Two special reductions: H₂ with **Lindlar's catalyst** (poisoned Pd) stops at the **cis**-alkene; **Na in liquid NH₃** gives the **trans**-alkene. Hydration with HgSO₄ and dilute H₂SO₄ gives an enol that tautomerises to a carbonyl: ethyne gives ethanal, other alkynes give ketones. Terminal alkynes are weakly acidic (the sp carbon holds the electrons well) and react with sodium or sodamide to give acetylides; but-2-yne, with no terminal H, doesn't.

### Example 3: reading an ozonolysis

An alkene C₅H₁₀ gives propanone and ethanal on ozonolysis. What is it?

1. Join the two carbonyl carbons with a double bond: (CH₃)₂C=O + O=CH–CH₃ becomes (CH₃)₂C=CH–CH₃.
2. **2-Methylbut-2-ene.**

## Alcohols, phenols and ethers

- **Lucas test** (conc. HCl + anhydrous ZnCl₂): tertiary alcohols turn cloudy at once (SN1, stable carbocation), secondary in about five minutes, primary not at room temperature.
- **Oxidation**: primary alcohols give aldehydes (PCC stops there) and then acids (KMnO₄, acidified K₂Cr₂O₇); secondary alcohols give ketones; tertiary alcohols resist. Passing the vapour over hot copper dehydrogenates 1° and 2° alcohols, and dehydrates 3° ones to alkenes.
- **Dehydration** with conc. H₂SO₄ (or H₃PO₄) and heat: alkenes, by E1 for 2° and 3°, following Zaitsev. Ease: 3° > 2° > 1°.
- **Williamson synthesis**: RO⁻Na⁺ + R′–X gives R–O–R′. Use a **primary** halide; a tertiary halide would just eliminate. So tert-butyl methyl ether is made from sodium tert-butoxide and methyl bromide, not the other way round.
- **Phenol** is activated towards electrophiles at the ortho and para positions. With bromine water it gives a white precipitate of 2,4,6-tribromophenol at once. **Kolbe's reaction**: sodium phenoxide with CO₂, then acid, gives salicylic acid. **Reimer-Tiemann**: phenol with CHCl₃ and NaOH gives salicylaldehyde (an –CHO ortho to –OH).

## Aldehydes, ketones and carboxylic acids

The C=O carbon is electron-poor, so the typical reaction is **nucleophilic addition**. Reactivity: HCHO > other aldehydes > ketones, because alkyl groups both push electrons in (+I) and crowd the carbon.

| Reagent | Product |
|---|---|
| HCN (base catalyst) | cyanohydrin |
| NaHSO₃ | crystalline bisulphite adduct (separates aldehydes and methyl ketones) |
| RMgX, then H₃O⁺ (Grignard) | alcohol: HCHO gives 1°, other aldehydes 2°, ketones 3° |
| NH₂–Z (hydroxylamine, hydrazine, 2,4-DNP, semicarbazide) | C=N–Z derivatives (oximes, hydrazones), used to identify carbonyls |
| NaBH₄ or LiAlH₄ | alcohol (aldehyde to 1°, ketone to 2°) |
| Zn-Hg/conc. HCl (Clemmensen) or NH₂NH₂, KOH, heat (Wolff-Kishner) | C=O reduced right down to CH₂ |

**Tests.** Aldehydes reduce **Tollens' reagent** (silver mirror) and **Fehling's solution** (red-brown Cu₂O); ketones don't (aromatic aldehydes don't reduce Fehling's). The **iodoform test** (I₂ and NaOH, yellow CHI₃) is positive for compounds with CH₃CO– or CH₃CH(OH)–: ethanal, ethanol, propanone and propan-2-ol give it; methanal, methanol and propanal don't.

**Aldol condensation** needs an **α-hydrogen**. With dilute base, one molecule's enolate adds to another's carbonyl: two ethanal molecules give 3-hydroxybutanal (an aldol), which loses water on heating to but-2-enal. **Cannizzaro reaction** is for aldehydes with **no α-hydrogen** (HCHO, C₆H₅CHO): with concentrated base, one molecule is oxidised to the acid salt and another reduced to the alcohol. 2HCHO + NaOH gives CH₃OH + HCOONa.

**Carboxylic acids**: with alcohols and an acid catalyst they form esters (esterification, reversible). **HVZ reaction** (X₂ with red phosphorus) puts a halogen on the α-carbon. Heating the sodium salt with soda lime removes CO₂ (**decarboxylation**): sodium ethanoate gives methane. LiAlH₄ reduces acids to 1° alcohols; NaBH₄ doesn't.

### Example 4: a Grignard product

What is formed when CH₃MgBr reacts with propanone and the product is hydrolysed?

1. The methyl carbanion adds to the carbonyl carbon: (CH₃)₂C(O⁻MgBr)CH₃.
2. Hydrolysis gives the alcohol.
3. **2-Methylpropan-2-ol**, a tertiary alcohol, since the starting carbonyl was a ketone.

### Example 5: identifying an unknown

C₃H₆O gives a yellow precipitate with I₂/NaOH but no silver mirror with Tollens' reagent. What is it?

1. C₃H₆O with one degree of unsaturation: propanal, propanone, or an unsaturated alcohol or ether, or a cyclic compound.
2. No Tollens: not an aldehyde. Iodoform positive: has CH₃CO–.
3. **Propanone**, CH₃COCH₃.

## Amines and diazonium salts

- **Making amines**: reduce nitro compounds (Sn/HCl or Fe/HCl), nitriles or amides (LiAlH₄). **Gabriel phthalimide synthesis** gives pure primary aliphatic amines (not aromatic ones: aryl halides don't do SN2). **Hofmann bromamide degradation**: RCONH₂ + Br₂ + 4NaOH gives RNH₂ with **one carbon fewer**.
- **Carbylamine test**: primary amines (aliphatic or aromatic) with CHCl₃ and alcoholic KOH give isocyanides with an offensive smell. Secondary and tertiary amines don't.
- **Hinsberg's reagent** (benzenesulphonyl chloride) tells them apart: the product from a 1° amine dissolves in alkali, from a 2° amine it doesn't, and 3° amines don't react.
- **Diazotisation**: aniline with NaNO₂ and HCl at **0 to 5 °C** gives benzenediazonium chloride (aliphatic diazonium salts decompose at once). It is a gateway: CuCl/HCl, CuBr/HBr or CuCN give ArCl, ArBr, ArCN (**Sandmeyer**); KI gives ArI; warm water gives phenol; H₃PO₂ replaces it by H; and coupling with phenol in alkali gives the orange azo dye p-hydroxyazobenzene.

## Electrophilic aromatic substitution

Benzene's six π electrons are delocalised, and keeping that aromatic stability matters more than anything else. So benzene doesn't add electrophiles like an alkene; it **substitutes**. The electrophile attacks to form a resonance-stabilised carbocation (the arenium ion, or σ-complex, slow step), then a proton is lost and aromaticity is restored (fast).

| Reaction | Reagents | Electrophile |
|---|---|---|
| Nitration | conc. HNO₃ + conc. H₂SO₄ | NO₂⁺ |
| Halogenation | Cl₂ or Br₂ with FeCl₃/FeBr₃ (Lewis acid) | Cl⁺, Br⁺ (polarised complex) |
| Sulphonation | fuming H₂SO₄ | SO₃ |
| Friedel-Crafts alkylation | R–Cl + anhydrous AlCl₃ | R⁺ (can rearrange; polyalkylation) |
| Friedel-Crafts acylation | RCOCl + anhydrous AlCl₃ | RCO⁺ (no rearrangement; stops at one) |

**Directing effects.** A group already on the ring controls how fast the next substitution goes and where:

| Group | Effect on rate | Directs to |
|---|---|---|
| –NH₂, –NHR, –OH, –OR, –NHCOCH₃ | strongly activating (+R) | ortho, para |
| –CH₃ and other alkyls | activating (+I, hyperconjugation) | ortho, para |
| –F, –Cl, –Br, –I | deactivating (−I beats +R) | ortho, para (+R still decides where) |
| –NO₂, –CN, –CHO, –COR, –COOH, –SO₃H, –NR₃⁺ | deactivating (−R, −I) | meta |

Activating groups push electrons onto the ortho and para carbons, so the arenium ions from ortho and para attack are stabilised; deactivating −R groups make ortho and para attack especially bad, leaving meta as the least bad.

Two NCERT exceptions are favourites. **Friedel-Crafts fails on aniline** (the –NH₂ lone pair binds AlCl₃ and becomes a strongly deactivating group) and on strongly deactivated rings like nitrobenzene. **Direct nitration of aniline** gives a large share of meta product (about 47%, against 51% para and 2% ortho in NCERT's figures), because in strong acid much of the aniline is protonated to the meta-directing anilinium ion. Acetylating the amine first (–NHCOCH₃) tames it and gives mainly the para product.

### Example 6: order of steps matters

Make (a) m-bromonitrobenzene and (b) p-bromonitrobenzene from benzene.

1. (a) Nitrate first: –NO₂ directs meta. Then bromine with FeBr₃ goes meta. **Nitration, then bromination.**
2. (b) Brominate first: –Br directs ortho and para. Then nitrate and separate the para isomer (the major one). **Bromination, then nitration.**

## A table of named reactions

| Name | What it does |
|---|---|
| Wurtz | 2R–X + 2Na (dry ether) gives R–R |
| Wurtz-Fittig / Fittig | Ar–X + R–X + Na gives Ar–R; 2Ar–X + Na gives Ar–Ar |
| Finkelstein | R–Cl or R–Br + NaI in acetone gives R–I (NaCl/NaBr precipitate drives it) |
| Swarts | R–Cl or R–Br + AgF, Hg₂F₂, CoF₂ or SbF₃ gives R–F |
| Kolbe electrolysis | electrolysis of aqueous RCOONa gives R–R at the anode |
| Rosenmund reduction | RCOCl + H₂ over Pd/BaSO₄ gives RCHO |
| Stephen reduction | R–CN + SnCl₂/HCl, then water, gives RCHO |
| Etard reaction | toluene + chromyl chloride (CrO₂Cl₂), then water, gives benzaldehyde |
| Gattermann-Koch | benzene + CO + HCl with AlCl₃/CuCl gives benzaldehyde |
| Aldol / Cannizzaro | see carbonyls above (α-H needed / no α-H) |
| Clemmensen / Wolff-Kishner | C=O to CH₂ in acid / in base |
| Hell-Volhard-Zelinsky | α-halogenation of a carboxylic acid with X₂ and red P |
| Hofmann bromamide | amide to amine with one carbon fewer |
| Gabriel phthalimide | primary aliphatic amines |
| Sandmeyer / Gattermann | ArN₂⁺ to ArCl, ArBr, ArCN with Cu(I) salts / with Cu powder and HX |
| Kolbe (Kolbe-Schmitt) | sodium phenoxide + CO₂ gives salicylic acid |
| Reimer-Tiemann | phenol + CHCl₃ + NaOH gives salicylaldehyde |
| Williamson | RO⁻ + primary R′X gives ether |
| Friedel-Crafts | alkylation or acylation of an aromatic ring with AlCl₃ |

```figure A map of the main conversions between functional groups, with typical reagents. Chain lengths change only on a few routes: KCN followed by reduction or hydrolysis adds a carbon, Hofmann bromamide and decarboxylation remove one.
<svg viewBox="0 0 560 390" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="A map of functional group conversions with typical NCERT reagents: alkene to alkyl halide with HX and back with alcoholic KOH; alkene to alcohol by acid-catalysed hydration; alkyl halide to alcohol with aqueous KOH and to nitrile with KCN; alcohol to aldehyde or ketone with PCC or acidified dichromate and back with NaBH4; aldehyde to acid by oxidation; nitrile to acid by hydrolysis and to amine with LiAlH4; acid to amide and amide to amine with one carbon fewer by Hofmann bromamide reaction">
<defs><marker id="ar15803d" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#15803d"/></marker><marker id="ar1b2160" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#1b2160"/></marker><marker id="are8553a" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#e8553a"/></marker></defs>
<rect width="560" height="390" fill="#f7f8fe"/>
<g font-family="sans-serif">
<rect x="23" y="35" width="124" height="40" rx="8" fill="#fff" stroke="#2a3bd1" stroke-width="2.2"/>
<text x="85" y="60" font-size="14" text-anchor="middle" fill="#2a3bd1" font-weight="bold">alkene</text>
<rect x="223" y="35" width="124" height="40" rx="8" fill="#fff" stroke="#2a3bd1" stroke-width="2.2"/>
<text x="285" y="60" font-size="14" text-anchor="middle" fill="#2a3bd1" font-weight="bold">alcohol</text>
<rect x="418" y="35" width="124" height="40" rx="8" fill="#fff" stroke="#2a3bd1" stroke-width="2.2"/>
<text x="480" y="60" font-size="14" text-anchor="middle" fill="#2a3bd1" font-weight="bold">aldehyde/ketone</text>
<rect x="23" y="175" width="124" height="40" rx="8" fill="#fff" stroke="#2a3bd1" stroke-width="2.2"/>
<text x="85" y="200" font-size="14" text-anchor="middle" fill="#2a3bd1" font-weight="bold">alkyl halide</text>
<rect x="223" y="175" width="124" height="40" rx="8" fill="#fff" stroke="#2a3bd1" stroke-width="2.2"/>
<text x="285" y="200" font-size="14" text-anchor="middle" fill="#2a3bd1" font-weight="bold">nitrile</text>
<rect x="418" y="175" width="124" height="40" rx="8" fill="#fff" stroke="#2a3bd1" stroke-width="2.2"/>
<text x="480" y="200" font-size="14" text-anchor="middle" fill="#2a3bd1" font-weight="bold">carboxylic acid</text>
<rect x="223" y="315" width="124" height="40" rx="8" fill="#fff" stroke="#2a3bd1" stroke-width="2.2"/>
<text x="285" y="340" font-size="14" text-anchor="middle" fill="#2a3bd1" font-weight="bold">amine</text>
<rect x="418" y="315" width="124" height="40" rx="8" fill="#fff" stroke="#2a3bd1" stroke-width="2.2"/>
<text x="480" y="340" font-size="14" text-anchor="middle" fill="#2a3bd1" font-weight="bold">amide</text>
<line x1="72" y1="77" x2="72" y2="173" stroke="#1b2160" stroke-width="1.8" marker-end="url(#ar1b2160)"/>
<text x="64" y="128" font-size="13" text-anchor="end" fill="#1b2160">HX</text>
<line x1="100" y1="173" x2="100" y2="77" stroke="#1b2160" stroke-width="1.8" marker-end="url(#ar1b2160)"/>
<text x="108" y="128" font-size="13" text-anchor="start" fill="#1b2160">alc. KOH</text>
<line x1="149" y1="50" x2="221" y2="50" stroke="#1b2160" stroke-width="1.8" marker-end="url(#ar1b2160)"/>
<text x="185" y="40" font-size="13" text-anchor="middle" fill="#1b2160">H₂O, H⁺</text>
<line x1="140" y1="178" x2="232" y2="77" stroke="#1b2160" stroke-width="1.8" marker-end="url(#ar1b2160)"/>
<text x="200" y="140" font-size="13" text-anchor="start" fill="#1b2160">aq. KOH</text>
<line x1="349" y1="48" x2="416" y2="48" stroke="#15803d" stroke-width="1.8" marker-end="url(#ar15803d)"/>
<text x="383" y="38" font-size="13" text-anchor="middle" fill="#15803d">PCC (1°)</text>
<line x1="416" y1="64" x2="349" y2="64" stroke="#e8553a" stroke-width="1.8" marker-end="url(#are8553a)"/>
<text x="383" y="84" font-size="13" text-anchor="middle" fill="#e8553a">NaBH₄</text>
<line x1="480" y1="77" x2="480" y2="173" stroke="#1b2160" stroke-width="1.8" marker-end="url(#ar1b2160)"/>
<text x="472" y="118" font-size="13" text-anchor="end" fill="#1b2160">[O]: KMnO₄,</text>
<text x="472" y="135" font-size="13" text-anchor="end" fill="#1b2160">Tollens (for CHO)</text>
<line x1="149" y1="195" x2="221" y2="195" stroke="#1b2160" stroke-width="1.8" marker-end="url(#ar1b2160)"/>
<text x="185" y="185" font-size="13" text-anchor="middle" fill="#1b2160">KCN</text>
<line x1="349" y1="195" x2="416" y2="195" stroke="#1b2160" stroke-width="1.8" marker-end="url(#ar1b2160)"/>
<text x="383" y="185" font-size="13" text-anchor="middle" fill="#1b2160">H₃O⁺</text>
<line x1="285" y1="217" x2="285" y2="313" stroke="#1b2160" stroke-width="1.8" marker-end="url(#ar1b2160)"/>
<text x="293" y="268" font-size="13" text-anchor="start" fill="#1b2160">LiAlH₄</text>
<line x1="480" y1="217" x2="480" y2="313" stroke="#1b2160" stroke-width="1.8" marker-end="url(#ar1b2160)"/>
<text x="472" y="268" font-size="13" text-anchor="end" fill="#1b2160">SOCl₂, then NH₃</text>
<line x1="416" y1="335" x2="349" y2="335" stroke="#1b2160" stroke-width="1.8" marker-end="url(#ar1b2160)"/>
<text x="383" y="325" font-size="13" text-anchor="middle" fill="#1b2160">Br₂, NaOH</text>
<text x="383" y="360" font-size="13" text-anchor="middle" fill="#64748b">(one C fewer)</text>
<text x="85" y="300" font-size="13" text-anchor="middle" fill="#64748b">KCN then LiAlH₄ adds</text>
<text x="85" y="317" font-size="13" text-anchor="middle" fill="#64748b">one carbon; Hofmann</text>
<text x="85" y="334" font-size="13" text-anchor="middle" fill="#64748b">removes one</text>
</g></svg>
```

### Example 7: a three-step conversion (JEE style)

Convert ethanol into propanoic acid.

1. The product has one more carbon, so a cyanide step is needed.
2. Ethanol with PCl₅ (or SOCl₂) gives chloroethane.
3. Chloroethane with KCN (SN2) gives propanenitrile, CH₃CH₂CN.
4. Acid hydrolysis converts –CN to –COOH. **Ethanol → chloroethane → propanenitrile → propanoic acid.**

## Shortcuts and traps

- **Spot the mechanism first.** 3° substrate + weak nucleophile in water/alcohol: SN1 (or E1 with heat). CH₃ or 1° substrate + strong nucleophile: SN2. Strong bulky base or alcoholic KOH with heat: E2.
- **SN2 inverts, SN1 racemises.** Inversion of shape doesn't always flip the R/S label; check the priorities of the new group.
- **Carbocations rearrange**: in SN1, E1, acid-catalysed hydration and Friedel-Crafts alkylation, look for a hydride or methyl shift that makes a 2° cation 3°.
- **Peroxide effect only with HBr.**
- **Hydroboration-oxidation** is the clean anti-Markovnikov route to alcohols from alkenes; acid hydration is Markovnikov.
- **Aldol needs α-H; Cannizzaro needs none.** Benzaldehyde and methanal do Cannizzaro; ethanal and propanone do aldol.
- **Iodoform positive**: CH₃CO– or CH₃CH(OH)–. Ethanol is the only primary alcohol that gives it; ethanal the only aldehyde.
- **Grignard reagents are destroyed by water, alcohols, acids and terminal alkynes** (any acidic H); they give the alkane instead.
- **Williamson needs a primary halide** on the halide side.
- **Lindlar gives cis, Na/NH₃ gives trans.**
- **Directing effects**: halogens are the odd ones out (deactivating yet ortho/para). Install a meta director first if you want meta; an ortho/para director first if you want ortho or para.
- **Friedel-Crafts fails** on aniline (the amine binds AlCl₃) and on strongly deactivated rings such as nitrobenzene.

## Test yourself

<details><summary>1. Arrange CH3Br, (CH3)2CHBr and (CH3)3CBr in order of SN2 reactivity, and then of SN1 reactivity.</summary>

**SN2: CH₃Br > (CH₃)₂CHBr > (CH₃)₃CBr** (crowding blocks backside attack). **SN1: the reverse**, following carbocation stability.
</details>

<details><summary>2. What is the major product when 2-methylpropene reacts with HBr, with and without peroxide?</summary>

Without peroxide (Markovnikov, via the 3° carbocation): **2-bromo-2-methylpropane**. With peroxide (radical, anti-Markovnikov): **1-bromo-2-methylpropane**.
</details>

<details><summary>3. Which of these give a positive iodoform test: propan-1-ol, propan-2-ol, butan-2-one, ethanal, methanol?</summary>

**Propan-2-ol, butan-2-one and ethanal.** Each has CH₃CH(OH)– or CH₃CO–; propan-1-ol and methanol don't.
</details>

<details><summary>4. Benzaldehyde is heated with concentrated NaOH. What forms?</summary>

Cannizzaro reaction (no α-hydrogen): **benzyl alcohol and sodium benzoate**.
</details>

<details><summary>5. How would you make tert-butyl ethyl ether by the Williamson synthesis?</summary>

Sodium tert-butoxide + **bromoethane** (a primary halide). Sodium ethoxide with tert-butyl bromide would give mostly 2-methylpropene by elimination.
</details>

<details><summary>6. An amide RCONH2 gives ethylamine on treatment with Br2 and NaOH. What was the amide?</summary>

Hofmann bromamide removes one carbon, so the amide has three carbons: **propanamide**, CH₃CH₂CONH₂.
</details>

<details><summary>7. Predict the main product of nitrating toluene, and of nitrating benzoic acid.</summary>

Toluene: –CH₃ is ortho/para directing, so **o- and p-nitrotoluene** (para usually the larger share). Benzoic acid: –COOH is meta directing, so **m-nitrobenzoic acid**.
</details>

<details><summary>8. Starting from benzene, give the reagents for making chlorobenzene by way of a diazonium salt.</summary>

Benzene → nitrobenzene (conc. HNO₃/H₂SO₄) → aniline (Sn/HCl, then base) → benzenediazonium chloride (NaNO₂/HCl, 0 to 5 °C) → **chlorobenzene (CuCl/HCl, Sandmeyer)**. (Direct chlorination with Cl₂/FeCl₃ is shorter; the diazonium route matters when you need a pattern direct substitution can't give.)
</details>
