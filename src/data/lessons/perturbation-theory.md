---
slug: perturbation-theory
title: Perturbation theory: first order, second order and degenerate levels
subject: Quantum mechanics
unit: Quantum mechanics
exams: tifr, jest
level: Intermediate to exam level
summary: When a problem is almost one you can solve exactly, perturbation theory gives the answer as a short series. Learn the first- and second-order formulas, what to do when levels are degenerate, a first look at time-dependent transitions, and the worked examples TIFR and JEST return to every year.
refs:
  - MIT OpenCourseWare 8.06: Quantum Physics III | https://ocw.mit.edu/courses/8-06-quantum-physics-iii-spring-2018/
  - NPTEL: Quantum Mechanics II (IIT Bombay) | https://nptel.ac.in/courses/115101107
  - Wikipedia: Perturbation theory (quantum mechanics) | https://en.wikipedia.org/wiki/Perturbation_theory_(quantum_mechanics)
  - Wikipedia: Stark effect | https://en.wikipedia.org/wiki/Stark_effect
---

## Almost solvable is good enough

Only a handful of quantum problems have exact solutions: the [particle in a box](/lessons/particle-in-a-box), the [harmonic oscillator](/lessons/harmonic-oscillator-quantum), the [hydrogen atom](/lessons/hydrogen-atom), and a few more. Real systems are always slightly different. A hydrogen atom sits in a weak electric field. A bond is not exactly a spring. Helium has a second electron.

Here is the idea, in a picture you already know. A guitar string has notes fixed by its length. Stick a tiny piece of tape on it: the notes shift a little. You don't need to re-solve the string; you can estimate the shift from how much the tape gets shaken in each mode. A mode with an antinode where the tape is shifts a lot; a mode with a node there barely notices.

Perturbation theory does exactly this. Split the Hamiltonian into a part we can solve and a small extra:

$$\hat H = \hat H_0 + \lambda\hat H', \qquad \hat H_0|n^{0}\rangle = E_n^{0}|n^{0}\rangle .$$

The bookkeeping parameter $\lambda$ will be set to 1 at the end; it only tracks how many factors of $\hat H'$ each term has.

## First and second order, derived

Expand both the energy and the state in powers of $\lambda$:

$$E_n = E_n^{0} + \lambda E_n^{1} + \lambda^2E_n^{2} + \dots, \qquad |n\rangle = |n^0\rangle + \lambda|n^1\rangle + \lambda^2|n^2\rangle + \dots$$

Put these into $\hat H|n\rangle = E_n|n\rangle$ and collect powers of $\lambda$.

**Order $\lambda^1$:**

$$\hat H_0|n^1\rangle + \hat H'|n^0\rangle = E_n^0|n^1\rangle + E_n^1|n^0\rangle .$$

Take the inner product with $\langle n^0|$. Because $\hat H_0$ is Hermitian, $\langle n^0|\hat H_0|n^1\rangle = E_n^0\langle n^0|n^1\rangle$, and those two terms cancel. What is left is the most used formula in the subject:

$$\boxed{E_n^1 = \langle n^0|\hat H'|n^0\rangle}$$

> The first-order shift is the perturbation averaged over the unperturbed state.

Now take the inner product with $\langle m^0|$ for $m \neq n$ instead. This gives the first-order correction to the state:

$$|n^1\rangle = \sum_{m\neq n}\frac{\langle m^0|\hat H'|n^0\rangle}{E_n^0 - E_m^0}\,|m^0\rangle .$$

**Order $\lambda^2$:**

$$\hat H_0|n^2\rangle + \hat H'|n^1\rangle = E_n^0|n^2\rangle + E_n^1|n^1\rangle + E_n^2|n^0\rangle .$$

Project on $\langle n^0|$ again. We may choose $\langle n^0|n^1\rangle = 0$ (it only fixes normalisation and phase), so $E_n^2 = \langle n^0|\hat H'|n^1\rangle$. Inserting $|n^1\rangle$:

$$\boxed{E_n^2 = \sum_{m\neq n}\frac{|\langle m^0|\hat H'|n^0\rangle|^2}{E_n^0 - E_m^0}}$$

Three things to read off this formula:

1. **The ground state always goes down at second order.** Every denominator is negative when $n$ is the lowest level.
2. **Levels repel.** A level above $n$ pushes $n$ down; a level below pushes it up. Close neighbours push hardest.
3. **When it works.** The series is useful when every $|\langle m^0|\hat H'|n^0\rangle| \ll |E_n^0 - E_m^0|$: the coupling must be small compared with the gap, not just "small".

The two-level system shows all of this in one picture. Take $\hat H_0 = \mathrm{diag}(-\Delta/2, \Delta/2)$ and an off-diagonal coupling $V$. The exact energies are $\pm\sqrt{\Delta^2/4 + V^2}$; second-order theory gives $\pm(\Delta/2 + V^2/\Delta)$, which is just the start of the Taylor series of the square root.

```figure Exact energies of a two-level system (blue) and the second-order result (dashed coral) as the coupling V grows. They agree while V is well below the gap Δ, then separate: perturbation theory has a range, and the ratio V/Δ tells you where it ends.
<svg viewBox="0 0 560 330" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Exact energies of a two-level system against coupling strength compared with second-order perturbation theory; they agree while V is small compared with the gap and drift apart beyond it">
<defs><marker id="ar1b2160" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#1b2160"/></marker></defs>
<rect width="560" height="330" fill="#f7f8fe"/>
<g font-family="sans-serif">
<polyline points="70,125.8 72.3,125.8 74.5,125.8 76.8,125.8 79,125.7 81.3,125.7 83.6,125.6 85.8,125.6 88.1,125.5 90.4,125.5 92.6,125.4 94.9,125.3 97.1,125.2 99.4,125.1 101.7,125 103.9,124.9 106.2,124.8 108.4,124.7 110.7,124.6 113,124.4 115.2,124.3 117.5,124.1 119.7,124 122,123.8 124.3,123.6 126.5,123.4 128.8,123.3 131.1,123.1 133.3,122.9 135.6,122.7 137.8,122.5 140.1,122.2 142.4,122 144.6,121.8 146.9,121.6 149.1,121.3 151.4,121.1 153.7,120.8 155.9,120.6 158.2,120.3 160.5,120.1 162.7,119.8 165,119.5 167.2,119.2 169.5,118.9 171.8,118.7 174,118.4 176.3,118.1 178.5,117.8 180.8,117.5 183.1,117.2 185.3,116.8 187.6,116.5 189.8,116.2 192.1,115.9 194.4,115.6 196.6,115.2 198.9,114.9 201.2,114.6 203.4,114.2 205.7,113.9 207.9,113.5 210.2,113.2 212.5,112.8 214.7,112.5 217,112.1 219.2,111.7 221.5,111.4 223.8,111 226,110.6 228.3,110.3 230.6,109.9 232.8,109.5 235.1,109.1 237.3,108.7 239.6,108.4 241.9,108 244.1,107.6 246.4,107.2 248.6,106.8 250.9,106.4 253.2,106 255.4,105.6 257.7,105.2 259.9,104.8 262.2,104.4 264.5,104 266.7,103.6 269,103.2 271.3,102.8 273.5,102.3 275.8,101.9 278,101.5 280.3,101.1 282.6,100.7 284.8,100.2 287.1,99.8 289.3,99.4 291.6,99 293.9,98.5 296.1,98.1 298.4,97.7 300.7,97.2 302.9,96.8 305.2,96.4 307.4,95.9 309.7,95.5 312,95.1 314.2,94.6 316.5,94.2 318.7,93.8 321,93.3 323.3,92.9 325.5,92.4 327.8,92 330.1,91.5 332.3,91.1 334.6,90.6 336.8,90.2 339.1,89.7 341.4,89.3 343.6,88.8 345.9,88.4 348.1,87.9 350.4,87.5 352.7,87 354.9,86.6 357.2,86.1 359.4,85.6 361.7,85.2 364,84.7 366.2,84.3 368.5,83.8 370.8,83.3 373,82.9 375.3,82.4 377.5,82 379.8,81.5 382.1,81 384.3,80.6 386.6,80.1 388.8,79.6 391.1,79.2 393.4,78.7 395.6,78.2 397.9,77.8 400.2,77.3 402.4,76.8 404.7,76.4 406.9,75.9 409.2,75.4 411.5,74.9 413.7,74.5 416,74 418.2,73.5 420.5,73 422.8,72.6 425,72.1 427.3,71.6 429.5,71.1 431.8,70.7 434.1,70.2 436.3,69.7 438.6,69.2 440.9,68.8 443.1,68.3 445.4,67.8 447.6,67.3 449.9,66.8 452.2,66.4 454.4,65.9 456.7,65.4 458.9,64.9 461.2,64.4 463.5,64 465.7,63.5 468,63 470.3,62.5 472.5,62 474.8,61.5 477,61.1 479.3,60.6 481.6,60.1 483.8,59.6 486.1,59.1 488.3,58.6 490.6,58.2 492.9,57.7 495.1,57.2 497.4,56.7 499.6,56.2 501.9,55.7 504.2,55.2 506.4,54.7 508.7,54.3 511,53.8 513.2,53.3 515.5,52.8 517.7,52.3 520,51.8" fill="none" stroke="#2a3bd1" stroke-width="3" stroke-linejoin="round"/>
<polyline points="70,194.2 72.3,194.2 74.5,194.2 76.8,194.2 79,194.3 81.3,194.3 83.6,194.4 85.8,194.4 88.1,194.5 90.4,194.5 92.6,194.6 94.9,194.7 97.1,194.8 99.4,194.9 101.7,195 103.9,195.1 106.2,195.2 108.4,195.3 110.7,195.4 113,195.6 115.2,195.7 117.5,195.9 119.7,196 122,196.2 124.3,196.4 126.5,196.6 128.8,196.7 131.1,196.9 133.3,197.1 135.6,197.3 137.8,197.5 140.1,197.8 142.4,198 144.6,198.2 146.9,198.4 149.1,198.7 151.4,198.9 153.7,199.2 155.9,199.4 158.2,199.7 160.5,199.9 162.7,200.2 165,200.5 167.2,200.8 169.5,201.1 171.8,201.3 174,201.6 176.3,201.9 178.5,202.2 180.8,202.5 183.1,202.8 185.3,203.2 187.6,203.5 189.8,203.8 192.1,204.1 194.4,204.4 196.6,204.8 198.9,205.1 201.2,205.4 203.4,205.8 205.7,206.1 207.9,206.5 210.2,206.8 212.5,207.2 214.7,207.5 217,207.9 219.2,208.3 221.5,208.6 223.8,209 226,209.4 228.3,209.7 230.6,210.1 232.8,210.5 235.1,210.9 237.3,211.3 239.6,211.6 241.9,212 244.1,212.4 246.4,212.8 248.6,213.2 250.9,213.6 253.2,214 255.4,214.4 257.7,214.8 259.9,215.2 262.2,215.6 264.5,216 266.7,216.4 269,216.8 271.3,217.2 273.5,217.7 275.8,218.1 278,218.5 280.3,218.9 282.6,219.3 284.8,219.8 287.1,220.2 289.3,220.6 291.6,221 293.9,221.5 296.1,221.9 298.4,222.3 300.7,222.8 302.9,223.2 305.2,223.6 307.4,224.1 309.7,224.5 312,224.9 314.2,225.4 316.5,225.8 318.7,226.2 321,226.7 323.3,227.1 325.5,227.6 327.8,228 330.1,228.5 332.3,228.9 334.6,229.4 336.8,229.8 339.1,230.3 341.4,230.7 343.6,231.2 345.9,231.6 348.1,232.1 350.4,232.5 352.7,233 354.9,233.4 357.2,233.9 359.4,234.4 361.7,234.8 364,235.3 366.2,235.7 368.5,236.2 370.8,236.7 373,237.1 375.3,237.6 377.5,238 379.8,238.5 382.1,239 384.3,239.4 386.6,239.9 388.8,240.4 391.1,240.8 393.4,241.3 395.6,241.8 397.9,242.2 400.2,242.7 402.4,243.2 404.7,243.6 406.9,244.1 409.2,244.6 411.5,245.1 413.7,245.5 416,246 418.2,246.5 420.5,247 422.8,247.4 425,247.9 427.3,248.4 429.5,248.9 431.8,249.3 434.1,249.8 436.3,250.3 438.6,250.8 440.9,251.2 443.1,251.7 445.4,252.2 447.6,252.7 449.9,253.2 452.2,253.6 454.4,254.1 456.7,254.6 458.9,255.1 461.2,255.6 463.5,256 465.7,256.5 468,257 470.3,257.5 472.5,258 474.8,258.5 477,258.9 479.3,259.4 481.6,259.9 483.8,260.4 486.1,260.9 488.3,261.4 490.6,261.8 492.9,262.3 495.1,262.8 497.4,263.3 499.6,263.8 501.9,264.3 504.2,264.8 506.4,265.3 508.7,265.7 511,266.2 513.2,266.7 515.5,267.2 517.7,267.7 520,268.2" fill="none" stroke="#2a3bd1" stroke-width="3" stroke-linejoin="round"/>
<polyline points="70,125.8 72.3,125.8 74.5,125.8 76.8,125.8 79,125.7 81.3,125.7 83.6,125.6 85.8,125.6 88.1,125.5 90.4,125.5 92.6,125.4 94.9,125.3 97.1,125.2 99.4,125.1 101.7,125 103.9,124.9 106.2,124.8 108.4,124.7 110.7,124.5 113,124.4 115.2,124.2 117.5,124.1 119.7,123.9 122,123.7 124.3,123.6 126.5,123.4 128.8,123.2 131.1,123 133.3,122.7 135.6,122.5 137.8,122.3 140.1,122.1 142.4,121.8 144.6,121.6 146.9,121.3 149.1,121 151.4,120.8 153.7,120.5 155.9,120.2 158.2,119.9 160.5,119.6 162.7,119.3 165,118.9 167.2,118.6 169.5,118.3 171.8,117.9 174,117.6 176.3,117.2 178.5,116.8 180.8,116.5 183.1,116.1 185.3,115.7 187.6,115.3 189.8,114.9 192.1,114.5 194.4,114 196.6,113.6 198.9,113.2 201.2,112.7 203.4,112.3 205.7,111.8 207.9,111.3 210.2,110.8 212.5,110.4 214.7,109.9 217,109.4 219.2,108.9 221.5,108.3 223.8,107.8 226,107.3 228.3,106.7 230.6,106.2 232.8,105.6 235.1,105.1 237.3,104.5 239.6,103.9 241.9,103.3 244.1,102.7 246.4,102.1 248.6,101.5 250.9,100.9 253.2,100.3 255.4,99.7 257.7,99 259.9,98.4 262.2,97.7 264.5,97 266.7,96.4 269,95.7 271.3,95 273.5,94.3 275.8,93.6 278,92.9 280.3,92.2 282.6,91.4 284.8,90.7 287.1,90 289.3,89.2 291.6,88.5 293.9,87.7 296.1,86.9 298.4,86.1 300.7,85.3 302.9,84.5 305.2,83.7 307.4,82.9 309.7,82.1 312,81.3 314.2,80.4 316.5,79.6 318.7,78.8 321,77.9 323.3,77 325.5,76.2 327.8,75.3 330.1,74.4 332.3,73.5 334.6,72.6 336.8,71.7 339.1,70.7 341.4,69.8 343.6,68.9 345.9,67.9 348.1,67 350.4,66 352.7,65 354.9,64.1 357.2,63.1 359.4,62.1 361.7,61.1 364,60.1 366.2,59.1 368.5,58.1 370.8,57 373,56 375.3,54.9 377.5,53.9 379.8,52.8 382.1,51.8 384.3,50.7 386.6,49.6 388.8,48.5 391.1,47.4 393.4,46.3 395.6,45.2 397.9,44.1 400.2,42.9 402.4,41.8 404.7,40.6 406.9,39.5 409.2,38.3 411.5,37.2 413.7,36 416,34.8 418.2,33.6 420.5,32.4 422.8,31.2" fill="none" stroke="#e8553a" stroke-width="2.4" stroke-linejoin="round" stroke-dasharray="7 5"/>
<polyline points="70,194.2 72.3,194.2 74.5,194.2 76.8,194.2 79,194.3 81.3,194.3 83.6,194.4 85.8,194.4 88.1,194.5 90.4,194.5 92.6,194.6 94.9,194.7 97.1,194.8 99.4,194.9 101.7,195 103.9,195.1 106.2,195.2 108.4,195.3 110.7,195.5 113,195.6 115.2,195.8 117.5,195.9 119.7,196.1 122,196.3 124.3,196.4 126.5,196.6 128.8,196.8 131.1,197 133.3,197.3 135.6,197.5 137.8,197.7 140.1,197.9 142.4,198.2 144.6,198.4 146.9,198.7 149.1,199 151.4,199.2 153.7,199.5 155.9,199.8 158.2,200.1 160.5,200.4 162.7,200.7 165,201.1 167.2,201.4 169.5,201.7 171.8,202.1 174,202.4 176.3,202.8 178.5,203.2 180.8,203.5 183.1,203.9 185.3,204.3 187.6,204.7 189.8,205.1 192.1,205.5 194.4,206 196.6,206.4 198.9,206.8 201.2,207.3 203.4,207.7 205.7,208.2 207.9,208.7 210.2,209.2 212.5,209.6 214.7,210.1 217,210.6 219.2,211.1 221.5,211.7 223.8,212.2 226,212.7 228.3,213.3 230.6,213.8 232.8,214.4 235.1,214.9 237.3,215.5 239.6,216.1 241.9,216.7 244.1,217.3 246.4,217.9 248.6,218.5 250.9,219.1 253.2,219.7 255.4,220.3 257.7,221 259.9,221.6 262.2,222.3 264.5,223 266.7,223.6 269,224.3 271.3,225 273.5,225.7 275.8,226.4 278,227.1 280.3,227.8 282.6,228.6 284.8,229.3 287.1,230 289.3,230.8 291.6,231.5 293.9,232.3 296.1,233.1 298.4,233.9 300.7,234.7 302.9,235.5 305.2,236.3 307.4,237.1 309.7,237.9 312,238.7 314.2,239.6 316.5,240.4 318.7,241.2 321,242.1 323.3,243 325.5,243.8 327.8,244.7 330.1,245.6 332.3,246.5 334.6,247.4 336.8,248.3 339.1,249.3 341.4,250.2 343.6,251.1 345.9,252.1 348.1,253 350.4,254 352.7,255 354.9,255.9 357.2,256.9 359.4,257.9 361.7,258.9 364,259.9 366.2,260.9 368.5,261.9 370.8,263 373,264 375.3,265.1 377.5,266.1 379.8,267.2 382.1,268.2 384.3,269.3 386.6,270.4 388.8,271.5 391.1,272.6 393.4,273.7 395.6,274.8 397.9,275.9 400.2,277.1 402.4,278.2 404.7,279.4 406.9,280.5 409.2,281.7 411.5,282.8 413.7,284 416,285.2 418.2,286.4 420.5,287.6 422.8,288.8" fill="none" stroke="#e8553a" stroke-width="2.4" stroke-linejoin="round" stroke-dasharray="7 5"/>
<line x1="70" y1="262.6" x2="520" y2="262.6" stroke="#dfe3f5" stroke-width="1"/>
<line x1="70" y1="194.2" x2="520" y2="194.2" stroke="#dfe3f5" stroke-width="1"/>
<line x1="70" y1="125.8" x2="520" y2="125.8" stroke="#dfe3f5" stroke-width="1"/>
<line x1="70" y1="57.4" x2="520" y2="57.4" stroke="#dfe3f5" stroke-width="1"/>
<line x1="70" y1="290" x2="528" y2="290" stroke="#1b2160" stroke-width="1.5" marker-end="url(#ar1b2160)"/>
<line x1="70" y1="290" x2="70" y2="22" stroke="#1b2160" stroke-width="1.5" marker-end="url(#ar1b2160)"/>
<line x1="70" y1="290" x2="70" y2="295" stroke="#1b2160" stroke-width="1.5"/>
<text x="70" y="310" font-size="13" text-anchor="middle" fill="#1b2160">0</text>
<line x1="220" y1="290" x2="220" y2="295" stroke="#1b2160" stroke-width="1.5"/>
<text x="220" y="310" font-size="13" text-anchor="middle" fill="#1b2160">0.5</text>
<line x1="370" y1="290" x2="370" y2="295" stroke="#1b2160" stroke-width="1.5"/>
<text x="370" y="310" font-size="13" text-anchor="middle" fill="#1b2160">1</text>
<line x1="520" y1="290" x2="520" y2="295" stroke="#1b2160" stroke-width="1.5"/>
<text x="520" y="310" font-size="13" text-anchor="middle" fill="#1b2160">1.5</text>
<line x1="65" y1="262.6" x2="70" y2="262.6" stroke="#1b2160" stroke-width="1.5"/>
<text x="61" y="267.6" font-size="13" text-anchor="end" fill="#1b2160">−1.5</text>
<line x1="65" y1="194.2" x2="70" y2="194.2" stroke="#1b2160" stroke-width="1.5"/>
<text x="61" y="199.2" font-size="13" text-anchor="end" fill="#1b2160">−0.5</text>
<line x1="65" y1="125.8" x2="70" y2="125.8" stroke="#1b2160" stroke-width="1.5"/>
<text x="61" y="130.8" font-size="13" text-anchor="end" fill="#1b2160">0.5</text>
<line x1="65" y1="57.4" x2="70" y2="57.4" stroke="#1b2160" stroke-width="1.5"/>
<text x="61" y="62.4" font-size="13" text-anchor="end" fill="#1b2160">1.5</text>
<text x="524" y="280" font-size="14" text-anchor="end" fill="#1b2160" font-style="italic">V / Δ</text>
<text x="78" y="28" font-size="14" text-anchor="start" fill="#1b2160" font-style="italic">E / Δ</text>
<line x1="70" y1="160" x2="520" y2="160" stroke="#64748b" stroke-width="1" stroke-dasharray="3 4"/>
<rect x="95" y="36" width="215" height="52" rx="0" fill="#fff" stroke="#c5cbe8" stroke-width="1"/>
<line x1="107" y1="53" x2="135" y2="53" stroke="#2a3bd1" stroke-width="3"/>
<text x="143" y="58" font-size="13" text-anchor="start" fill="#1b2160">exact ±√(Δ²/4 + V²)</text>
<line x1="107" y1="75" x2="135" y2="75" stroke="#e8553a" stroke-width="2.4" stroke-dasharray="7 5"/>
<text x="143" y="80" font-size="13" text-anchor="start" fill="#1b2160">2nd order ±(Δ/2 + V²/Δ)</text>
<text x="400" y="152" font-size="14" text-anchor="middle" fill="#64748b">levels repel</text>
</g></svg>
```

## Worked examples, non-degenerate

### Example 1 (easy): a step in a box

A box of width $L$ has an extra constant potential $V_0$ in its left half. Find the first-order shift of every level.

$$E_n^1 = \int_0^{L/2} V_0\,\frac{2}{L}\sin^2\frac{n\pi x}{L}\,dx = \frac{V_0}{2}.$$

Every level rises by **$V_0/2$**, because $|\psi_n|^2$ always spends half its weight in each half.

### Example 2: a delta function in the middle

Add $\hat H' = \alpha\,\delta(x - L/2)$ to the box. Then $E_n^1 = \alpha|\psi_n(L/2)|^2 = \dfrac{2\alpha}{L}\sin^2\dfrac{n\pi}{2}$.

So odd $n$ shift by **$2\alpha/L$** and even $n$ do **not shift at all**: even states have a node in the middle, like the guitar mode with a node under the tape.

### Example 3: the quartic oscillator

Add $\lambda x^4$ to a harmonic oscillator. With $\hat x = \sqrt{\hbar/2m\omega}\,(\hat a + \hat a^\dagger)$, the diagonal element of $(\hat a + \hat a^\dagger)^4$ counts the paths of four steps that return to $n$. There are six orders of two ups and two downs, and summing them gives $6n^2 + 6n + 3$. So

$$E_n^1 = 3\lambda\left(\frac{\hbar}{2m\omega}\right)^2\left(2n^2 + 2n + 1\right).$$

The shift grows like $n^2$: higher levels feel the anharmonic walls more, and the spacing is no longer uniform.

### Example 4: checking against an exact answer

Stiffen the spring slightly: $k \to k(1+\epsilon)$, so $\hat H' = \tfrac12\epsilon k\hat x^2$. The exact answer is $E_n = (n + \tfrac12)\hbar\omega\sqrt{1 + \epsilon} \approx (n+\tfrac12)\hbar\omega\left(1 + \tfrac{\epsilon}{2} - \tfrac{\epsilon^2}{8}\right)$.

1. First order: $\tfrac12\epsilon k\langle x^2\rangle_n = \tfrac12\epsilon\,m\omega^2\,\dfrac{\hbar}{2m\omega}(2n+1) = \dfrac{\epsilon}{2}(n+\tfrac12)\hbar\omega$. Matches.
2. Second order: $\hat x^2$ connects $n$ only to $n \pm 2$, with $\langle n+2|\hat x^2|n\rangle = \dfrac{\hbar}{2m\omega}\sqrt{(n+1)(n+2)}$ and $\langle n-2|\hat x^2|n\rangle = \dfrac{\hbar}{2m\omega}\sqrt{n(n-1)}$.
3. $E_n^2 = \left(\dfrac{\epsilon\hbar\omega}{4}\right)^2\left[\dfrac{n(n-1)}{2\hbar\omega} - \dfrac{(n+1)(n+2)}{2\hbar\omega}\right] = -\dfrac{\epsilon^2}{8}(n+\tfrac12)\hbar\omega$. **Matches exactly.**

Doing a problem both ways like this is the best way to trust your algebra.

### Example 5: a charged oscillator in a field

$\hat H' = -q\mathcal E\hat x$. First order: $\langle n|\hat x|n\rangle = 0$, so no shift. Second order: only $m = n\pm1$ contribute,

$$E_n^2 = q^2\mathcal E^2\frac{\hbar}{2m\omega}\left[\frac{n}{\hbar\omega} - \frac{n+1}{\hbar\omega}\right] = -\frac{q^2\mathcal E^2}{2m\omega^2},$$

the same for every $n$, and exactly the answer you get by completing the square. All higher orders vanish.

### Example 6: helium's ground state

Ignore the repulsion between the two electrons and each sits in a hydrogen-like 1s orbital with $Z = 2$: $E^0 = 2\times(-13.6\times4) = -108.8$ eV. The first-order shift is the average repulsion $\langle e^2/4\pi\varepsilon_0 r_{12}\rangle = \tfrac54 Z\times13.6$ eV $= 34.0$ eV. So $E \approx$ **−74.8 eV**, against the measured −79.0 eV. Not bad for one integral, and the error of about 5% is a hint that the "small" perturbation here is not that small.

## Degenerate levels

If $E_m^0 = E_n^0$ for some $m \neq n$ and $\langle m^0|\hat H'|n^0\rangle \neq 0$, the second-order formula has a zero in the denominator. The cure is to notice that inside a degenerate level, any combination of the states is an equally good starting point. The perturbation picks out a particular combination: the **good states**.

**Recipe.**

1. Collect the $g$ degenerate states $|1\rangle, \dots, |g\rangle$.
2. Build the $g \times g$ matrix $W_{ij} = \langle i|\hat H'|j\rangle$.
3. Its eigenvalues are the first-order shifts; its eigenvectors are the good states.

**Shortcut.** If you can find an operator $\hat A$ that commutes with both $\hat H_0$ and $\hat H'$ and has different eigenvalues on the degenerate states, its eigenstates are already good, and $W$ is diagonal in that basis. For hydrogen in a field along $z$, $\hat L_z$ commutes with $z$, so states of different $m$ never mix.

### Example 7 (exam level): the linear Stark effect

Hydrogen's $n = 2$ level has four states: $\psi_{200}, \psi_{210}, \psi_{211}, \psi_{21,-1}$. A field $\mathcal E$ along $z$ adds $\hat H' = e\mathcal E z$ (the electron's charge is $-e$, and its potential energy is $e\mathcal E z$).

1. **Which elements survive?** $z$ is odd under parity, so the diagonal elements vanish (each state has definite parity). $z$ commutes with $\hat L_z$, so only states of equal $m$ connect. That leaves only $\langle 200|z|210\rangle$.
2. **Compute it.** $\langle 200|z|210\rangle = \int R_{20}R_{21}\,r^3dr\int Y_0^0\cos\theta\,Y_1^0\,d\Omega = -3a_0$.
3. **Diagonalise.** In the $\{200, 210\}$ block, $W = \begin{pmatrix}0 & -3e\mathcal Ea_0\\ -3e\mathcal E a_0 & 0\end{pmatrix}$, with eigenvalues **$\pm3e\mathcal Ea_0$**.
4. The states with $m = \pm1$ are unshifted.

So the level splits into three, linearly in the field. The ground state shows no linear effect at all (it is non-degenerate and $\langle z\rangle = 0$), only a quadratic one. A linear Stark effect is a sign of degeneracy between states of opposite parity, special to hydrogen.

```figure The n = 2 level of hydrogen in a field along z. The mixtures (ψ200 ± ψ210)/√2 move by ±3eℰa₀, linear in the field, while the m = ±1 states stay degenerate. A field along z cannot mix different m, which is why the problem reduces to a 2 × 2 matrix.
<svg viewBox="0 0 560 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Linear Stark effect for n = 2 of hydrogen: as the field grows, one combination rises by 3 e E a0, one falls by the same amount, and two states stay put">
<defs><marker id="ar1b2160" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#1b2160"/></marker></defs>
<rect width="560" height="300" fill="#f7f8fe"/>
<g font-family="sans-serif">
<polyline points="95,145 99.4,143.1 103.8,141.2 108.2,139.4 112.6,137.5 116.9,135.6 121.3,133.7 125.7,131.9 130.1,130 134.5,128.1 138.9,126.2 143.3,124.3 147.7,122.5 152,120.6 156.4,118.7 160.8,116.8 165.2,115 169.6,113.1 174,111.2 178.4,109.3 182.8,107.4 187.1,105.6 191.5,103.7 195.9,101.8 200.3,99.9 204.7,98.1 209.1,96.2 213.5,94.3 217.9,92.4 222.2,90.6 226.6,88.7 231,86.8 235.4,84.9 239.8,83 244.2,81.2 248.6,79.3 253,77.4 257.3,75.5 261.7,73.7 266.1,71.8 270.5,69.9 274.9,68 279.3,66.1 283.7,64.3 288.1,62.4 292.4,60.5 296.8,58.6 301.2,56.8 305.6,54.9 310,53" fill="none" stroke="#e8553a" stroke-width="3" stroke-linejoin="round"/>
<polyline points="95,145 99.4,145 103.8,145 108.2,145 112.6,145 116.9,145 121.3,145 125.7,145 130.1,145 134.5,145 138.9,145 143.3,145 147.7,145 152,145 156.4,145 160.8,145 165.2,145 169.6,145 174,145 178.4,145 182.8,145 187.1,145 191.5,145 195.9,145 200.3,145 204.7,145 209.1,145 213.5,145 217.9,145 222.2,145 226.6,145 231,145 235.4,145 239.8,145 244.2,145 248.6,145 253,145 257.3,145 261.7,145 266.1,145 270.5,145 274.9,145 279.3,145 283.7,145 288.1,145 292.4,145 296.8,145 301.2,145 305.6,145 310,145" fill="none" stroke="#15803d" stroke-width="3" stroke-linejoin="round"/>
<polyline points="95,145 99.4,146.9 103.8,148.8 108.2,150.6 112.6,152.5 116.9,154.4 121.3,156.3 125.7,158.1 130.1,160 134.5,161.9 138.9,163.8 143.3,165.7 147.7,167.5 152,169.4 156.4,171.3 160.8,173.2 165.2,175 169.6,176.9 174,178.8 178.4,180.7 182.8,182.6 187.1,184.4 191.5,186.3 195.9,188.2 200.3,190.1 204.7,191.9 209.1,193.8 213.5,195.7 217.9,197.6 222.2,199.4 226.6,201.3 231,203.2 235.4,205.1 239.8,207 244.2,208.8 248.6,210.7 253,212.6 257.3,214.5 261.7,216.3 266.1,218.2 270.5,220.1 274.9,222 279.3,223.9 283.7,225.7 288.1,227.6 292.4,229.5 296.8,231.4 301.2,233.2 305.6,235.1 310,237" fill="none" stroke="#2a3bd1" stroke-width="3" stroke-linejoin="round"/>
<line x1="95" y1="145" x2="65" y2="145" stroke="#1b2160" stroke-width="3"/>
<text x="61" y="135" font-size="14" text-anchor="end" fill="#1b2160">n = 2</text>
<text x="61" y="155" font-size="13" text-anchor="end" fill="#64748b">4 states</text>
<line x1="95" y1="260" x2="320" y2="260" stroke="#1b2160" stroke-width="1.5" marker-end="url(#ar1b2160)"/>
<text x="310" y="282" font-size="14" text-anchor="end" fill="#1b2160" font-style="italic">field ℰ</text>
<text x="322" y="58" font-size="14" text-anchor="start" fill="#e8553a">+3eℰa₀   (ψ₂₀₀ − ψ₂₁₀)/√2</text>
<text x="322" y="150" font-size="14" text-anchor="start" fill="#15803d">0   ψ₂₁₁ and ψ₂₁,₋₁ (m = ±1)</text>
<text x="322" y="242" font-size="14" text-anchor="start" fill="#2a3bd1">−3eℰa₀   (ψ₂₀₀ + ψ₂₁₀)/√2</text>
</g></svg>
```

## Transitions: time-dependent perturbation theory

When $\hat H'(t)$ depends on time, the question changes from "how do levels shift?" to "how likely is a jump?". Start in $|i\rangle$. To first order, the amplitude to be found in $|f\rangle$ after the perturbation is

$$c_f = \frac{1}{i\hbar}\int_{-\infty}^{\infty}\langle f|\hat H'(t)|i\rangle\,e^{i\omega_{fi}t}\,dt, \qquad \omega_{fi} = \frac{E_f - E_i}{\hbar}.$$

It is a Fourier transform: a perturbation can only drive a transition if it contains the right frequency.

**Example 8: a kicked oscillator.** An oscillator in its ground state feels $\hat H' = -q\mathcal E\hat x\,e^{-t^2/\tau^2}$. Only $f = 1$ is reached at first order, with $\langle1|\hat x|0\rangle = \sqrt{\hbar/2m\omega}$ and $\int e^{-t^2/\tau^2}e^{i\omega t}dt = \sqrt\pi\,\tau\,e^{-\omega^2\tau^2/4}$. So

$$P_{0\to1} = \frac{\pi q^2\mathcal E^2\tau^2}{2m\hbar\omega}\,e^{-\omega^2\tau^2/2}.$$

It vanishes for a very short pulse (too little push) and for a very slow one (the **adiabatic** limit: the state follows the slowly changing Hamiltonian and never jumps).

**Fermi's golden rule.** For a perturbation of fixed frequency acting for a long time into a continuum of final states with density $\rho(E_f)$, the probability grows linearly in time, at the rate

$$\Gamma_{i\to f} = \frac{2\pi}{\hbar}|\langle f|\hat H'|i\rangle|^2\rho(E_f).$$

This rate underlies decay rates, absorption cross-sections and the selection rules of spectroscopy.

## Shortcuts and traps

- **Use symmetry before integrals.** Odd perturbation in a state of definite parity: first order is zero. Then go straight to second order.
- **Ladder operators are the fast lane** for oscillator problems: $\hat x$ links $n \pm 1$, $\hat x^2$ links $n, n\pm2$, $\hat x^4$ links $n, n\pm2, n\pm4$.
- **Ground-state second-order shift is negative.** If yours comes out positive, check a sign in the denominator: it is $E_n^0 - E_m^0$, unperturbed state first.
- **Degenerate means diagonalise.** If a question says "first excited state of a 2D box" or "n = 2 of hydrogen", it is degenerate. Build the matrix; don't use the non-degenerate formula.
- **Exactly solvable in disguise.** A linear term added to a quadratic potential, or a change of spring constant, can be solved exactly. Use the exact answer to check, or to skip the perturbation theory entirely.
- **First-order energy needs only zeroth-order states**; second-order energy needs first-order states. An exam asking for the "first-order correction to the wavefunction" wants the sum over $m \neq n$.
- **Units.** $\langle 200|z|210\rangle = -3a_0$ is a length; the Stark shift is $3e\mathcal Ea_0$, an energy. Check before you box an answer.

## Test yourself

<details><summary>1. A box of width L gets an extra potential V0 for 0 &lt; x &lt; L/4. What is the first-order shift of the ground state?</summary>

$E^1 = V_0\cdot\dfrac{2}{L}\displaystyle\int_0^{L/4}\sin^2\frac{\pi x}{L}dx = V_0\left(\frac14 - \frac{1}{2\pi}\right) \approx$ **$0.091\,V_0$**. Less than $V_0/4$ because the ground state is small near the wall.
</details>

<details><summary>2. For the oscillator with a cubic term λx³, what is the first-order energy shift?</summary>

**Zero.** $x^3$ is odd and every $\psi_n$ has definite parity. The first non-zero shift is second order, and it is negative for the ground state.
</details>

<details><summary>3. Is the ground state of hydrogen shifted linearly by a weak electric field?</summary>

**No.** It is non-degenerate and $\langle 100|z|100\rangle = 0$ by parity, so the shift starts at second order: quadratic in $\mathcal E$.
</details>

<details><summary>4. A perturbation has matrix W = [[0, b], [b, 0]] in a doubly degenerate level. What are the first-order energies and good states?</summary>

Eigenvalues **$\pm b$**, with good states $(|1\rangle \pm |2\rangle)/\sqrt2$.
</details>

<details><summary>5. Find the second-order shift of the oscillator ground state due to H' = λ(a + a†).</summary>

Only $m = 1$ contributes: $E^2 = \dfrac{\lambda^2|\langle 1|\hat a^\dagger|0\rangle|^2}{0 - \hbar\omega} =$ **$-\lambda^2/\hbar\omega$**.
</details>

<details><summary>6. Why does a very slowly switched-on perturbation leave a system in its ground state?</summary>

The transition amplitude is the Fourier component of $\hat H'(t)$ at $\omega_{fi}$. A slow pulse has almost no high-frequency content, so $c_f \to 0$: the **adiabatic theorem**. The state follows the instantaneous ground state instead of jumping.
</details>
