---
slug: waves-heat-and-fluids
title: Oscillations, waves, heat and fluids
subject: Physics
unit: Mechanics to modern physics
exams: iit-jee, neet
level: Class 11 to JEE Advanced
summary: Recognise simple harmonic motion and find its period in one line, handle travelling and standing waves, beats and the Doppler effect, solve heat and thermodynamics problems with the first law, and use pressure, buoyancy, Bernoulli, viscosity and surface tension with confidence.
refs:
  - NCERT Physics Part II, Class 11, Chapters 9 to 14 | https://ncert.nic.in/textbook.php?keph2=0-7
  - OpenStax University Physics Volume 1, Chapters 14 to 17 (fluids, oscillations, waves, sound) | https://openstax.org/details/books/university-physics-volume-1
  - OpenStax University Physics Volume 2, Chapters 1 to 4 (heat and thermodynamics) | https://openstax.org/details/books/university-physics-volume-2
  - MIT OpenCourseWare 8.03SC: Physics III, Vibrations and Waves | https://ocw.mit.edu/courses/8-03sc-physics-iii-vibrations-and-waves-fall-2016/
sims:
  - resonance | Resonance of a weight on a spring
  - pendulum-wave | Pendulum wave, many oscillators at once
  - waves | Waves and interference in 3D
  - gas | Gas in a box: pressure from molecular hits
  - engine | Four-stroke engine, a heat engine in 3D
---

## A swing, a guitar and a cup of tea

Push a child on a swing and you soon learn the rhythm: push at the top of each swing, never against it. Pluck a guitar string and it sings one clear note, plus fainter higher ones. Leave a cup of tea on the table and it cools quickly at first, then more and more slowly.

These three everyday things hold most of this chapter. The swing is an **oscillator**: something pulled back towards a resting point. The guitar string carries **waves**, oscillations that travel and reflect. The tea shows **heat** flowing from hot to cold at a rate set by the temperature difference. At the end we add **fluids**, where pressure, floating and flow follow from Newton's laws applied to liquids and gases.

NCERT spreads this over six chapters of Class 11 (mechanical properties of fluids, thermal properties of matter, thermodynamics, kinetic theory, oscillations, waves). JEE Main and NEET ask direct questions from each; JEE Advanced likes to combine them, for example a wave on a string whose tension comes from a floating block. You will use [Newton's laws](/lessons/kinematics-and-newtons-laws) and [energy](/lessons/work-energy-rotation) throughout; light waves are in [Optics](/lessons/optics-ray-and-wave), and the chemist's view of the first law is in [Chemical thermodynamics and equilibrium](/lessons/chemical-thermodynamics-and-equilibrium).

## Simple harmonic motion: one equation, many disguises

### The defining idea

A motion is **simple harmonic** when the restoring force is proportional to the displacement and points back to the centre:

$$F = -kx \quad\Longrightarrow\quad \frac{d^2x}{dt^2} = -\omega^2 x, \qquad \omega = \sqrt{\frac{k}{m}}.$$

The solution is $x = A\sin(\omega t + \phi)$, with amplitude $A$ and phase constant $\phi$ fixed by how you start it. The period is $T = 2\pi/\omega$, and it **does not depend on the amplitude**. That is the whole reason clocks can use pendulums.

Differentiate once and twice:

$$v = A\omega\cos(\omega t+\phi) = \pm\,\omega\sqrt{A^2 - x^2}, \qquad a = -\omega^2 x.$$

```figure Displacement, velocity and acceleration in SHM. Velocity is greatest when x = 0; acceleration is greatest (and opposite to x) at the ends. Each curve is a quarter period ahead of the one above it.
<svg viewBox="0 0 560 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Displacement, velocity and acceleration of simple harmonic motion against time, each a quarter period out of step with the next">
<rect width="560" height="300" fill="#f7f8fe"/>
<g font-family="sans-serif" font-size="13" fill="#1b2160">
<line x1="110.0" y1="22" x2="110.0" y2="275" stroke="#cbd2ea" stroke-width="1" stroke-dasharray="3 3"/>
<line x1="194.0" y1="22" x2="194.0" y2="275" stroke="#cbd2ea" stroke-width="1" stroke-dasharray="3 3"/>
<line x1="278.0" y1="22" x2="278.0" y2="275" stroke="#cbd2ea" stroke-width="1" stroke-dasharray="3 3"/>
<line x1="362.0" y1="22" x2="362.0" y2="275" stroke="#cbd2ea" stroke-width="1" stroke-dasharray="3 3"/>
<line x1="446.0" y1="22" x2="446.0" y2="275" stroke="#cbd2ea" stroke-width="1" stroke-dasharray="3 3"/>
<line x1="530.0" y1="22" x2="530.0" y2="275" stroke="#cbd2ea" stroke-width="1" stroke-dasharray="3 3"/>
<text x="110.0" y="292" text-anchor="middle">0</text>
<text x="194.0" y="292" text-anchor="middle">T/4</text>
<text x="278.0" y="292" text-anchor="middle">T/2</text>
<text x="362.0" y="292" text-anchor="middle">3T/4</text>
<text x="446.0" y="292" text-anchor="middle">T</text>
<text x="530.0" y="292" text-anchor="middle">5T/4</text>
<line x1="110" y1="60" x2="530" y2="60" stroke="#64748b" stroke-width="1"/>
<polyline points="110.0,60.0 117.1,56.0 124.2,52.1 131.4,48.3 138.5,44.8 145.6,41.5 152.7,38.5 159.8,35.9 166.9,33.8 174.1,32.1 181.2,30.9 188.3,30.2 195.4,30.0 202.5,30.4 209.7,31.3 216.8,32.7 223.9,34.6 231.0,36.9 238.1,39.7 245.3,42.8 252.4,46.2 259.5,49.8 266.6,53.7 273.7,57.6 280.8,61.6 288.0,65.6 295.1,69.4 302.2,73.1 309.3,76.6 316.4,79.8 323.6,82.6 330.7,85.0 337.8,87.0 344.9,88.5 352.0,89.5 359.2,90.0 366.3,89.9 373.4,89.3 380.5,88.2 387.6,86.6 394.7,84.5 401.9,82.0 409.0,79.1 416.1,75.9 423.2,72.4 430.3,68.7 437.5,64.8 444.6,60.8 451.7,56.8 458.8,52.9 465.9,49.1 473.1,45.5 480.2,42.1 487.3,39.1 494.4,36.4 501.5,34.2 508.6,32.4 515.8,31.1 522.9,30.3 530.0,30.0" fill="none" stroke="#2a3bd1" stroke-width="2.5"/>
<text x="8" y="65" fill="#2a3bd1" font-weight="bold">x</text>
<text x="8" y="84" fill="#2a3bd1" font-size="13">A sin ωt</text>
<line x1="110" y1="150" x2="530" y2="150" stroke="#64748b" stroke-width="1"/>
<polyline points="110.0,120.0 117.1,120.3 124.2,121.1 131.4,122.4 138.5,124.2 145.6,126.4 152.7,129.1 159.8,132.1 166.9,135.5 174.1,139.1 181.2,142.9 188.3,146.8 195.4,150.8 202.5,154.8 209.7,158.7 216.8,162.4 223.9,165.9 231.0,169.1 238.1,172.0 245.3,174.5 252.4,176.6 259.5,178.2 266.6,179.3 273.7,179.9 280.8,180.0 288.0,179.5 295.1,178.5 302.2,177.0 309.3,175.0 316.4,172.6 323.6,169.8 330.7,166.6 337.8,163.1 344.9,159.4 352.0,155.6 359.2,151.6 366.3,147.6 373.4,143.7 380.5,139.8 387.6,136.2 394.7,132.8 401.9,129.7 409.0,126.9 416.1,124.6 423.2,122.7 430.3,121.3 437.5,120.4 444.6,120.0 451.7,120.2 458.8,120.9 465.9,122.1 473.1,123.8 480.2,125.9 487.3,128.5 494.4,131.5 501.5,134.8 508.6,138.3 515.8,142.1 522.9,146.0 530.0,150.0" fill="none" stroke="#15803d" stroke-width="2.5"/>
<text x="8" y="155" fill="#15803d" font-weight="bold">v</text>
<text x="8" y="174" fill="#15803d" font-size="13">Aω cos ωt</text>
<line x1="110" y1="240" x2="530" y2="240" stroke="#64748b" stroke-width="1"/>
<polyline points="110.0,240.0 117.1,244.0 124.2,247.9 131.4,251.7 138.5,255.2 145.6,258.5 152.7,261.5 159.8,264.1 166.9,266.2 174.1,267.9 181.2,269.1 188.3,269.8 195.4,270.0 202.5,269.6 209.7,268.7 216.8,267.3 223.9,265.4 231.0,263.1 238.1,260.3 245.3,257.2 252.4,253.8 259.5,250.2 266.6,246.3 273.7,242.4 280.8,238.4 288.0,234.4 295.1,230.6 302.2,226.9 309.3,223.4 316.4,220.2 323.6,217.4 330.7,215.0 337.8,213.0 344.9,211.5 352.0,210.5 359.2,210.0 366.3,210.1 373.4,210.7 380.5,211.8 387.6,213.4 394.7,215.5 401.9,218.0 409.0,220.9 416.1,224.1 423.2,227.6 430.3,231.3 437.5,235.2 444.6,239.2 451.7,243.2 458.8,247.1 465.9,250.9 473.1,254.5 480.2,257.9 487.3,260.9 494.4,263.6 501.5,265.8 508.6,267.6 515.8,268.9 522.9,269.7 530.0,270.0" fill="none" stroke="#e8553a" stroke-width="2.5"/>
<text x="8" y="245" fill="#e8553a" font-weight="bold">a</text>
<text x="8" y="264" fill="#e8553a" font-size="13">−Aω² sin ωt</text>
<text x="8" y="16" fill="#64748b">x: blue, v: green, a: coral</text>
</g>
</svg>
```

### Energy

Kinetic energy $\tfrac12 m v^2 = \tfrac12 k(A^2 - x^2)$ and potential energy $\tfrac12 k x^2$ trade places, and their sum stays fixed at $\tfrac12 kA^2$. Both KE and PE oscillate at **twice** the frequency of $x$, a favourite one-mark question.

### The recipe for any period

To find the period of a new system: displace it by a small $x$ (or angle $\theta$), write the net restoring force (or torque), and put it in the form $a = -\omega^2 x$. Read off $\omega$.

| System | Restoring law | Period |
|---|---|---|
| Mass on spring | $ma = -kx$ | $2\pi\sqrt{m/k}$ |
| Springs in parallel (or one each side) | $k = k_1 + k_2$ | $2\pi\sqrt{m/(k_1+k_2)}$ |
| Springs in series | $1/k = 1/k_1 + 1/k_2$ | $2\pi\sqrt{m(k_1+k_2)/(k_1k_2)}$ |
| Simple pendulum, small angle | $\ddot\theta = -(g/L)\theta$ | $2\pi\sqrt{L/g}$ |
| Physical pendulum | $I\ddot\theta = -mgd\,\theta$ | $2\pi\sqrt{I/(mgd)}$ |
| Liquid in a U-tube, column length $L$ | $\ddot x = -(2g/L)x$ | $2\pi\sqrt{L/(2g)}$ |
| Floating block, height $h$ under water | $\ddot x = -(g/h)x$ | $2\pi\sqrt{h/g}$ |

The pendulum formula needs a small angle ($\sin\theta \approx \theta$). At 15° the true period is only about 0.4% longer, so exams accept the formula up to roughly that.

### Damping and resonance

Real oscillators lose energy, so the amplitude decays (roughly as $e^{-bt/2m}$ for a drag force $-bv$). Drive one with a periodic force and it settles at the **driving** frequency, with an amplitude that peaks when the driving frequency is close to its own natural frequency. That peak is **resonance**: tall and narrow for light damping, low and broad for heavy damping. Try it in the resonance model listed above.

### Worked example 1 (easy)

A 0.5 kg block on a spring of constant 200 N/m is pulled 10 cm and released. Find $\omega$, $T$, the top speed and the energy.

$\omega = \sqrt{200/0.5} = 20$ rad/s, so $T = 2\pi/20 = 0.314$ s. Top speed $A\omega = 0.1 \times 20 = 2$ m/s. Energy $\tfrac12 kA^2 = \tfrac12 (200)(0.01) = 1$ J. **Answer: 20 rad/s, 0.314 s, 2 m/s, 1 J.**

### Worked example 2 (exam level)

A U-tube holds a liquid column 40 cm long in total. The liquid is pushed down on one side and released. Find the period.

Push one side down by $x$; the other side rises by $x$, so the level difference is $2x$. The unbalanced weight is $\rho A(2x)g$, and it accelerates the whole mass $\rho AL$:

$$\rho A L\,\ddot x = -2\rho A g\,x \quad\Rightarrow\quad \omega^2 = \frac{2g}{L}.$$

$T = 2\pi\sqrt{0.4/19.6} = $ **0.90 s**. Notice the density and the cross-section cancel.

## Waves: travelling, reflecting and standing

### A travelling wave

A wave moving in the $+x$ direction is $y = A\sin(kx - \omega t)$, with wave number $k = 2\pi/\lambda$, angular frequency $\omega = 2\pi f$, and speed

$$v = f\lambda = \frac{\omega}{k}.$$

If the sign between $kx$ and $\omega t$ is a plus, the wave moves towards $-x$. The speed is set by the medium, not by the source:

- String: $v = \sqrt{T/\mu}$, tension over mass per unit length.
- Sound in a gas: $v = \sqrt{\gamma P/\rho} = \sqrt{\gamma RT/M}$.

Newton first assumed sound compressions were isothermal and got $\sqrt{P/\rho} \approx 280$ m/s for air at 0 °C, too low. Laplace saw that the squeezes are too quick for heat to flow, so they are adiabatic. Putting in $\gamma = 1.4$ gives about 331 m/s, which matches experiment. At a fixed temperature, changing the pressure does not change the speed, because $P/\rho$ stays the same.

### Superposition, beats and standing waves

When waves overlap, displacements add. Two equal waves of nearly equal frequencies $f_1, f_2$ give a loudness that rises and falls $|f_1 - f_2|$ times a second: **beats**. A 256 Hz and a 260 Hz fork beat 4 times a second.

A wave reflected back on itself makes a **standing wave**: $y = 2A\sin kx\cos\omega t$. Points where $\sin kx = 0$ never move (**nodes**); halfway between, they swing most (**antinodes**). Neighbouring nodes are $\lambda/2$ apart.

- **String fixed at both ends** (length $L$): nodes at both ends, so $L = n\lambda/2$ and $f_n = \dfrac{n}{2L}\sqrt{\dfrac{T}{\mu}}$, all harmonics $n = 1, 2, 3, \dots$
- **Pipe open at both ends**: displacement antinodes at both ends, so again $f_n = nv/2L$, all harmonics.
- **Pipe closed at one end**: node at the closed end, antinode at the open end, so $L = (2n-1)\lambda/4$ and $f = v/4L,\ 3v/4L,\ 5v/4L, \dots$: **odd harmonics only**.

```figure How far the air moves in the first two modes of each pipe. A closed end forces a displacement node; an open end lets the air swing freely, an antinode. That is why a closed pipe has only odd harmonics.
<svg viewBox="0 0 560 330" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Displacement patterns of standing sound waves in a pipe closed at one end and in a pipe open at both ends">
<rect width="560" height="330" fill="#f7f8fe"/>
<g font-family="sans-serif" font-size="13" fill="#1b2160">
<text x="20" y="22" font-weight="bold">Closed at one end (left)</text>
<rect x="20" y="32" width="320" height="50" fill="#ffffff" stroke="#1b2160" stroke-width="2"/>
<line x1="20" y1="32" x2="20" y2="82" stroke="#1b2160" stroke-width="7"/>
<polyline points="20.0,57.0 24.1,56.6 28.1,56.2 32.2,55.8 36.2,55.4 40.3,55.0 44.3,54.6 48.4,54.2 52.4,53.8 56.5,53.4 60.5,53.0 64.6,52.7 68.6,52.3 72.7,51.9 76.7,51.5 80.8,51.1 84.8,50.7 88.9,50.4 92.9,50.0 97.0,49.6 101.0,49.3 105.1,48.9 109.1,48.5 113.2,48.2 117.2,47.8 121.3,47.5 125.3,47.1 129.4,46.8 133.4,46.4 137.5,46.1 141.5,45.8 145.6,45.4 149.6,45.1 153.7,44.8 157.7,44.5 161.8,44.2 165.8,43.9 169.9,43.6 173.9,43.3 178.0,43.0 182.0,42.7 186.1,42.4 190.1,42.2 194.2,41.9 198.2,41.7 202.3,41.4 206.3,41.2 210.4,40.9 214.4,40.7 218.5,40.5 222.5,40.2 226.6,40.0 230.6,39.8 234.7,39.6 238.7,39.4 242.8,39.2 246.8,39.1 250.9,38.9 254.9,38.7 259.0,38.6 263.0,38.4 267.1,38.3 271.1,38.1 275.2,38.0 279.2,37.9 283.3,37.8 287.3,37.7 291.4,37.6 295.4,37.5 299.5,37.4 303.5,37.3 307.6,37.3 311.6,37.2 315.7,37.1 319.7,37.1 323.8,37.1 327.8,37.0 331.9,37.0 335.9,37.0 340.0,37.0" fill="none" stroke="#2a3bd1" stroke-width="2"/>
<polyline points="20.0,57.0 24.1,57.4 28.1,57.8 32.2,58.2 36.2,58.6 40.3,59.0 44.3,59.4 48.4,59.8 52.4,60.2 56.5,60.6 60.5,61.0 64.6,61.3 68.6,61.7 72.7,62.1 76.7,62.5 80.8,62.9 84.8,63.3 88.9,63.6 92.9,64.0 97.0,64.4 101.0,64.7 105.1,65.1 109.1,65.5 113.2,65.8 117.2,66.2 121.3,66.5 125.3,66.9 129.4,67.2 133.4,67.6 137.5,67.9 141.5,68.2 145.6,68.6 149.6,68.9 153.7,69.2 157.7,69.5 161.8,69.8 165.8,70.1 169.9,70.4 173.9,70.7 178.0,71.0 182.0,71.3 186.1,71.6 190.1,71.8 194.2,72.1 198.2,72.3 202.3,72.6 206.3,72.8 210.4,73.1 214.4,73.3 218.5,73.5 222.5,73.8 226.6,74.0 230.6,74.2 234.7,74.4 238.7,74.6 242.8,74.8 246.8,74.9 250.9,75.1 254.9,75.3 259.0,75.4 263.0,75.6 267.1,75.7 271.1,75.9 275.2,76.0 279.2,76.1 283.3,76.2 287.3,76.3 291.4,76.4 295.4,76.5 299.5,76.6 303.5,76.7 307.6,76.7 311.6,76.8 315.7,76.9 319.7,76.9 323.8,76.9 327.8,77.0 331.9,77.0 335.9,77.0 340.0,77.0" fill="none" stroke="#2a3bd1" stroke-width="2"/>
<text x="350" y="62">L = λ/4, f₁ = v/4L</text>
<rect x="20" y="92" width="320" height="50" fill="#ffffff" stroke="#1b2160" stroke-width="2"/>
<line x1="20" y1="92" x2="20" y2="142" stroke="#1b2160" stroke-width="7"/>
<polyline points="20.0,117.0 24.1,115.8 28.1,114.6 32.2,113.4 36.2,112.3 40.3,111.1 44.3,110.0 48.4,108.9 52.4,107.8 56.5,106.8 60.5,105.8 64.6,104.8 68.6,103.9 72.7,103.0 76.7,102.2 80.8,101.4 84.8,100.7 88.9,100.0 92.9,99.4 97.0,98.9 101.0,98.4 105.1,98.0 109.1,97.7 113.2,97.4 117.2,97.2 121.3,97.1 125.3,97.0 129.4,97.0 133.4,97.1 137.5,97.3 141.5,97.5 145.6,97.8 149.6,98.1 153.7,98.6 157.7,99.1 161.8,99.6 165.8,100.2 169.9,100.9 173.9,101.7 178.0,102.4 182.0,103.3 186.1,104.2 190.1,105.1 194.2,106.1 198.2,107.1 202.3,108.2 206.3,109.3 210.4,110.4 214.4,111.5 218.5,112.7 222.5,113.8 226.6,115.0 230.6,116.2 234.7,117.4 238.7,118.6 242.8,119.8 246.8,121.0 250.9,122.1 254.9,123.3 259.0,124.4 263.0,125.5 267.1,126.5 271.1,127.6 275.2,128.6 279.2,129.5 283.3,130.4 287.3,131.3 291.4,132.1 295.4,132.8 299.5,133.5 303.5,134.2 307.6,134.8 311.6,135.3 315.7,135.7 319.7,136.1 323.8,136.4 327.8,136.7 331.9,136.9 335.9,137.0 340.0,137.0" fill="none" stroke="#2a3bd1" stroke-width="2"/>
<polyline points="20.0,117.0 24.1,118.2 28.1,119.4 32.2,120.6 36.2,121.7 40.3,122.9 44.3,124.0 48.4,125.1 52.4,126.2 56.5,127.2 60.5,128.2 64.6,129.2 68.6,130.1 72.7,131.0 76.7,131.8 80.8,132.6 84.8,133.3 88.9,134.0 92.9,134.6 97.0,135.1 101.0,135.6 105.1,136.0 109.1,136.3 113.2,136.6 117.2,136.8 121.3,136.9 125.3,137.0 129.4,137.0 133.4,136.9 137.5,136.7 141.5,136.5 145.6,136.2 149.6,135.9 153.7,135.4 157.7,134.9 161.8,134.4 165.8,133.8 169.9,133.1 173.9,132.3 178.0,131.6 182.0,130.7 186.1,129.8 190.1,128.9 194.2,127.9 198.2,126.9 202.3,125.8 206.3,124.7 210.4,123.6 214.4,122.5 218.5,121.3 222.5,120.2 226.6,119.0 230.6,117.8 234.7,116.6 238.7,115.4 242.8,114.2 246.8,113.0 250.9,111.9 254.9,110.7 259.0,109.6 263.0,108.5 267.1,107.5 271.1,106.4 275.2,105.4 279.2,104.5 283.3,103.6 287.3,102.7 291.4,101.9 295.4,101.2 299.5,100.5 303.5,99.8 307.6,99.2 311.6,98.7 315.7,98.3 319.7,97.9 323.8,97.6 327.8,97.3 331.9,97.1 335.9,97.0 340.0,97.0" fill="none" stroke="#2a3bd1" stroke-width="2"/>
<text x="350" y="122">L = 3λ/4, 3f₁</text>
<text x="20" y="172" font-weight="bold">Open at both ends</text>
<rect x="20" y="182" width="320" height="50" fill="#ffffff" stroke="#1b2160" stroke-width="2"/>
<polyline points="20.0,187.0 24.1,187.0 28.1,187.1 32.2,187.1 36.2,187.3 40.3,187.4 44.3,187.6 48.4,187.8 52.4,188.0 56.5,188.3 60.5,188.6 64.6,188.9 68.6,189.2 72.7,189.6 76.7,190.0 80.8,190.5 84.8,190.9 88.9,191.4 92.9,191.9 97.0,192.4 101.0,193.0 105.1,193.6 109.1,194.2 113.2,194.8 117.2,195.4 121.3,196.1 125.3,196.8 129.4,197.5 133.4,198.2 137.5,198.9 141.5,199.6 145.6,200.4 149.6,201.1 153.7,201.9 157.7,202.7 161.8,203.4 165.8,204.2 169.9,205.0 173.9,205.8 178.0,206.6 182.0,207.4 186.1,208.2 190.1,209.0 194.2,209.8 198.2,210.6 202.3,211.3 206.3,212.1 210.4,212.9 214.4,213.6 218.5,214.4 222.5,215.1 226.6,215.8 230.6,216.5 234.7,217.2 238.7,217.9 242.8,218.6 246.8,219.2 250.9,219.8 254.9,220.4 259.0,221.0 263.0,221.6 267.1,222.1 271.1,222.6 275.2,223.1 279.2,223.5 283.3,224.0 287.3,224.4 291.4,224.8 295.4,225.1 299.5,225.4 303.5,225.7 307.6,226.0 311.6,226.2 315.7,226.4 319.7,226.6 323.8,226.7 327.8,226.9 331.9,226.9 335.9,227.0 340.0,227.0" fill="none" stroke="#2a3bd1" stroke-width="2"/>
<polyline points="20.0,227.0 24.1,227.0 28.1,226.9 32.2,226.9 36.2,226.7 40.3,226.6 44.3,226.4 48.4,226.2 52.4,226.0 56.5,225.7 60.5,225.4 64.6,225.1 68.6,224.8 72.7,224.4 76.7,224.0 80.8,223.5 84.8,223.1 88.9,222.6 92.9,222.1 97.0,221.6 101.0,221.0 105.1,220.4 109.1,219.8 113.2,219.2 117.2,218.6 121.3,217.9 125.3,217.2 129.4,216.5 133.4,215.8 137.5,215.1 141.5,214.4 145.6,213.6 149.6,212.9 153.7,212.1 157.7,211.3 161.8,210.6 165.8,209.8 169.9,209.0 173.9,208.2 178.0,207.4 182.0,206.6 186.1,205.8 190.1,205.0 194.2,204.2 198.2,203.4 202.3,202.7 206.3,201.9 210.4,201.1 214.4,200.4 218.5,199.6 222.5,198.9 226.6,198.2 230.6,197.5 234.7,196.8 238.7,196.1 242.8,195.4 246.8,194.8 250.9,194.2 254.9,193.6 259.0,193.0 263.0,192.4 267.1,191.9 271.1,191.4 275.2,190.9 279.2,190.5 283.3,190.0 287.3,189.6 291.4,189.2 295.4,188.9 299.5,188.6 303.5,188.3 307.6,188.0 311.6,187.8 315.7,187.6 319.7,187.4 323.8,187.3 327.8,187.1 331.9,187.1 335.9,187.0 340.0,187.0" fill="none" stroke="#2a3bd1" stroke-width="2"/>
<text x="350" y="212">L = λ/2, f₁ = v/2L</text>
<rect x="20" y="242" width="320" height="50" fill="#ffffff" stroke="#1b2160" stroke-width="2"/>
<polyline points="20.0,247.0 24.1,247.1 28.1,247.3 32.2,247.6 36.2,248.0 40.3,248.6 44.3,249.2 48.4,250.0 52.4,250.9 56.5,251.9 60.5,253.0 64.6,254.2 68.6,255.4 72.7,256.8 76.7,258.2 80.8,259.6 84.8,261.1 88.9,262.7 92.9,264.2 97.0,265.8 101.0,267.4 105.1,269.0 109.1,270.6 113.2,272.1 117.2,273.6 121.3,275.1 125.3,276.5 129.4,277.9 133.4,279.2 137.5,280.4 141.5,281.6 145.6,282.6 149.6,283.5 153.7,284.4 157.7,285.1 161.8,285.7 165.8,286.2 169.9,286.6 173.9,286.9 178.0,287.0 182.0,287.0 186.1,286.9 190.1,286.6 194.2,286.2 198.2,285.7 202.3,285.1 206.3,284.4 210.4,283.5 214.4,282.6 218.5,281.6 222.5,280.4 226.6,279.2 230.6,277.9 234.7,276.5 238.7,275.1 242.8,273.6 246.8,272.1 250.9,270.6 254.9,269.0 259.0,267.4 263.0,265.8 267.1,264.2 271.1,262.7 275.2,261.1 279.2,259.6 283.3,258.2 287.3,256.8 291.4,255.4 295.4,254.2 299.5,253.0 303.5,251.9 307.6,250.9 311.6,250.0 315.7,249.2 319.7,248.6 323.8,248.0 327.8,247.6 331.9,247.3 335.9,247.1 340.0,247.0" fill="none" stroke="#2a3bd1" stroke-width="2"/>
<polyline points="20.0,287.0 24.1,286.9 28.1,286.7 32.2,286.4 36.2,286.0 40.3,285.4 44.3,284.8 48.4,284.0 52.4,283.1 56.5,282.1 60.5,281.0 64.6,279.8 68.6,278.6 72.7,277.2 76.7,275.8 80.8,274.4 84.8,272.9 88.9,271.3 92.9,269.8 97.0,268.2 101.0,266.6 105.1,265.0 109.1,263.4 113.2,261.9 117.2,260.4 121.3,258.9 125.3,257.5 129.4,256.1 133.4,254.8 137.5,253.6 141.5,252.4 145.6,251.4 149.6,250.5 153.7,249.6 157.7,248.9 161.8,248.3 165.8,247.8 169.9,247.4 173.9,247.1 178.0,247.0 182.0,247.0 186.1,247.1 190.1,247.4 194.2,247.8 198.2,248.3 202.3,248.9 206.3,249.6 210.4,250.5 214.4,251.4 218.5,252.4 222.5,253.6 226.6,254.8 230.6,256.1 234.7,257.5 238.7,258.9 242.8,260.4 246.8,261.9 250.9,263.4 254.9,265.0 259.0,266.6 263.0,268.2 267.1,269.8 271.1,271.3 275.2,272.9 279.2,274.4 283.3,275.8 287.3,277.2 291.4,278.6 295.4,279.8 299.5,281.0 303.5,282.1 307.6,283.1 311.6,284.0 315.7,284.8 319.7,285.4 323.8,286.0 327.8,286.4 331.9,286.7 335.9,286.9 340.0,287.0" fill="none" stroke="#2a3bd1" stroke-width="2"/>
<text x="350" y="272">L = λ, 2f₁</text>
<text x="20" y="318" fill="#64748b">Blue: how far the air moves. Closed end: node. Open end: antinode.</text>
</g>
</svg>
```

Real open ends behave as if the pipe were a little longer. This **end correction** is about $0.6r$ for a pipe of radius $r$. In the resonance-tube experiment you avoid it by using two successive resonance lengths: $l_2 - l_1 = \lambda/2$.

### The Doppler effect for sound

When the source or the listener moves through still air, the heard frequency changes:

$$f' = f\,\frac{v + v_o}{v - v_s},$$

with $v_o$ positive when the observer moves **towards** the source and $v_s$ positive when the source moves **towards** the observer. Flip the sign for "away". Only the velocity components along the line joining them count.

### Worked example 3

The wave $y = 0.02\sin(30x - 600t)$ (SI units) travels on a string. Find its speed, wavelength and frequency.

$k = 30$ rad/m, $\omega = 600$ rad/s, so $v = \omega/k = 20$ m/s, $\lambda = 2\pi/30 = 0.209$ m, $f = 600/2\pi = 95.5$ Hz. It moves towards $+x$. **Answer: 20 m/s, 0.209 m, 95.5 Hz.**

### Worked example 4 (JEE level)

A tuning fork of 500 Hz gives resonance in a tube closed at the bottom at air-column lengths 16.0 cm and 50.0 cm. Find the speed of sound and the end correction.

Successive resonances differ by $\lambda/2$: $\lambda/2 = 34.0$ cm, so $\lambda = 68.0$ cm and $v = 500 \times 0.68 = $ **340 m/s**. For the first resonance $l_1 + e = \lambda/4 = 17.0$ cm, so $e = $ **1.0 cm**.

### Worked example 5 (Doppler, both moving)

A car sounding a 400 Hz horn moves at 20 m/s towards a cyclist riding at 10 m/s towards the car. Take $v = 340$ m/s.

$f' = 400 \times \dfrac{340 + 10}{340 - 20} = 400 \times \dfrac{350}{320} = $ **437.5 Hz**.

## Heat: temperature, expansion and calorimetry

### Expansion

Most solids grow when heated: $\Delta L = \alpha L\,\Delta T$, with area and volume coefficients $\beta \approx 2\alpha$ and $\gamma \approx 3\alpha$. A 10 m steel rail ($\alpha = 1.2\times10^{-5}$ /K) warmed by 40 K grows by 4.8 mm, which is why rails had gaps. Water is the famous exception: between 0 °C and 4 °C it **contracts** on heating, so it is densest at about 4 °C and lakes freeze from the top.

### Calorimetry and latent heat

Heat to warm a body: $Q = mc\,\Delta T$. Heat to melt or boil it at constant temperature: $Q = mL$. For water and ice, the handy numbers are $c_{water} = 1$ cal/g °C (4.18 J/g K), $L_{fusion} = 80$ cal/g (334 J/g) and $L_{vaporisation} = 540$ cal/g (about 2260 J/g).

The calorimetry rule is energy conservation: heat lost by hot bodies = heat gained by cold ones. **Always check first whether the ice melts completely**; most wrong answers skip this.

### Worked example 6

100 g of ice at 0 °C is dropped into 200 g of water at 50 °C. Find the final temperature (ignore the container).

Heat the water can give in cooling to 0 °C: $200 \times 1 \times 50 = 10\,000$ cal. Heat to melt all the ice: $100 \times 80 = 8000$ cal. So all the ice melts, and $2000$ cal is left to warm 300 g of water: $\Delta T = 2000/300 = 6.67$ °C. **Final temperature 6.7 °C.** Had the water been only at 30 °C, it could give 6000 cal, not enough to melt the ice: the answer would be 0 °C with 25 g of ice left.

### How heat travels

- **Conduction**: $H = kA\,\dfrac{\Delta T}{L}$. Treat $L/(kA)$ as a thermal resistance. Slabs in series add resistances, like resistors.
- **Convection**: bulk flow of the fluid, as in sea breezes.
- **Radiation**: a body radiates $P = e\sigma A T^4$ ($\sigma = 5.67\times10^{-8}$ W m⁻² K⁻⁴, Stefan's law), and its spectrum peaks at $\lambda_m T = 2.9\times10^{-3}$ m K (Wien's law). The Sun's peak near 500 nm gives $T \approx 5800$ K.
- **Newton's law of cooling**: for small temperature differences, $\dfrac{dT}{dt} = -k(T - T_s)$, so the excess temperature falls exponentially.

### Worked example 7 (conduction in series)

A copper slab (k = 400 W/m K) and a steel slab (k = 50 W/m K), each 10 cm thick and of area 0.01 m², are joined face to face. The free copper face is at 100 °C and the free steel face at 0 °C. Find the heat current and the joint temperature.

$R_{Cu} = 0.1/(400 \times 0.01) = 0.025$ K/W and $R_{steel} = 0.1/(50\times0.01) = 0.2$ K/W. $H = 100/0.225 = $ **444 W**. Joint: $100 - 444.4 \times 0.025 = $ **88.9 °C**. Most of the drop is across the poor conductor.

## Kinetic theory and thermodynamics

### Gas molecules as tiny balls

Pressure is the average push of molecules hitting the walls. Working it out gives $P = \tfrac13 \rho\, \overline{v^2}$, and with $PV = nRT$:

$$\tfrac12 m\overline{v^2} = \tfrac32 k_B T, \qquad v_{rms} = \sqrt{\frac{3RT}{M}}.$$

At 300 K, nitrogen molecules have $v_{rms} \approx 517$ m/s and hydrogen about 1934 m/s. Each **degree of freedom** carries $\tfrac12 k_BT$ on average (equipartition), so $C_v = \tfrac32 R$ for a monatomic gas and $\tfrac52 R$ for a diatomic one at room temperature, with $C_p - C_v = R$ (Mayer's relation) and $\gamma = C_p/C_v$ equal to 5/3 and 7/5.

### The first law

$$\Delta U = Q - W,$$

where $Q$ is heat **given to** the gas and $W$ is work **done by** the gas. (Chemistry books, including NCERT Chemistry, often write $\Delta U = q + w$ with $w$ the work done **on** the system; it is the same law with the other sign for $w$.) For an ideal gas $U$ depends only on $T$: $\Delta U = nC_v\Delta T$ in **any** process.

| Process | Condition | Work by gas | Heat |
|---|---|---|---|
| Isochoric | $V$ fixed | 0 | $nC_v\Delta T$ |
| Isobaric | $P$ fixed | $P\Delta V = nR\Delta T$ | $nC_p\Delta T$ |
| Isothermal | $T$ fixed | $nRT\ln(V_2/V_1)$ | equals $W$ |
| Adiabatic | $Q = 0$, $PV^\gamma$ fixed | $\dfrac{P_1V_1 - P_2V_2}{\gamma - 1}$ | 0 |

```figure Expanding from the same start: the adiabatic curve falls faster than the isothermal one because the gas cools as it does work. The area under each curve is the work done by the gas.
<svg viewBox="0 0 560 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Pressure against volume for an isothermal and an adiabatic expansion from the same starting point; the adiabatic curve is steeper">
<rect width="560" height="300" fill="#f7f8fe"/>
<g font-family="sans-serif" font-size="13" fill="#1b2160">
<line x1="80" y1="262" x2="520" y2="262" stroke="#1b2160" stroke-width="1.5"/><line x1="80" y1="262" x2="80" y2="25" stroke="#1b2160" stroke-width="1.5"/>
<text x="525" y="266">V</text><text x="70" y="22">P</text>
<polygon points="80.0,40.0 87.1,47.2 94.2,54.0 101.4,60.3 108.5,66.3 115.6,71.9 122.7,77.2 129.8,82.2 136.9,86.9 144.1,91.4 151.2,95.7 158.3,99.8 165.4,103.6 172.5,107.3 179.7,110.8 186.8,114.2 193.9,117.4 201.0,120.4 208.1,123.4 215.3,126.2 222.4,128.9 229.5,131.5 236.6,134.0 243.7,136.4 250.8,138.7 258.0,140.9 265.1,143.1 272.2,145.1 279.3,147.1 286.4,149.1 293.6,150.9 300.7,152.7 307.8,154.5 314.9,156.2 322.0,157.8 329.2,159.4 336.3,160.9 343.4,162.4 350.5,163.9 357.6,165.3 364.7,166.6 371.9,167.9 379.0,169.2 386.1,170.5 393.2,171.7 400.3,172.9 407.5,174.0 414.6,175.2 421.7,176.3 428.8,177.3 435.9,178.4 443.1,179.4 450.2,180.4 457.3,181.3 464.4,182.3 471.5,183.2 478.6,184.1 485.8,185.0 492.9,185.8 500.0,186.7 500.0,262.0 80.0,262.0" fill="#2a3bd1" fill-opacity="0.08" stroke="none"/>
<polyline points="80.0,40.0 87.1,47.2 94.2,54.0 101.4,60.3 108.5,66.3 115.6,71.9 122.7,77.2 129.8,82.2 136.9,86.9 144.1,91.4 151.2,95.7 158.3,99.8 165.4,103.6 172.5,107.3 179.7,110.8 186.8,114.2 193.9,117.4 201.0,120.4 208.1,123.4 215.3,126.2 222.4,128.9 229.5,131.5 236.6,134.0 243.7,136.4 250.8,138.7 258.0,140.9 265.1,143.1 272.2,145.1 279.3,147.1 286.4,149.1 293.6,150.9 300.7,152.7 307.8,154.5 314.9,156.2 322.0,157.8 329.2,159.4 336.3,160.9 343.4,162.4 350.5,163.9 357.6,165.3 364.7,166.6 371.9,167.9 379.0,169.2 386.1,170.5 393.2,171.7 400.3,172.9 407.5,174.0 414.6,175.2 421.7,176.3 428.8,177.3 435.9,178.4 443.1,179.4 450.2,180.4 457.3,181.3 464.4,182.3 471.5,183.2 478.6,184.1 485.8,185.0 492.9,185.8 500.0,186.7" fill="none" stroke="#2a3bd1" stroke-width="2.5"/>
<polyline points="80.0,40.0 87.1,50.0 94.2,59.3 101.4,67.9 108.5,75.9 115.6,83.3 122.7,90.2 129.8,96.7 136.9,102.8 144.1,108.5 151.2,113.8 158.3,118.8 165.4,123.6 172.5,128.0 179.7,132.3 186.8,136.3 193.9,140.1 201.0,143.7 208.1,147.1 215.3,150.3 222.4,153.4 229.5,156.4 236.6,159.2 243.7,161.8 250.8,164.4 258.0,166.8 265.1,169.2 272.2,171.4 279.3,173.6 286.4,175.6 293.6,177.6 300.7,179.5 307.8,181.3 314.9,183.1 322.0,184.8 329.2,186.4 336.3,188.0 343.4,189.5 350.5,191.0 357.6,192.4 364.7,193.7 371.9,195.0 379.0,196.3 386.1,197.5 393.2,198.7 400.3,199.9 407.5,201.0 414.6,202.1 421.7,203.1 428.8,204.1 435.9,205.1 443.1,206.0 450.2,207.0 457.3,207.9 464.4,208.7 471.5,209.6 478.6,210.4 485.8,211.2 492.9,212.0 500.0,212.7" fill="none" stroke="#e8553a" stroke-width="2.5"/>
<circle cx="80.0" cy="40.0" r="4" fill="#1b2160"/><text x="88.0" y="36.0">start (V₀, P₀)</text>
<line x1="300" y1="50" x2="330" y2="50" stroke="#2a3bd1" stroke-width="2.5"/><text x="338" y="55" fill="#2a3bd1">isothermal: PV = constant</text>
<line x1="300" y1="78" x2="330" y2="78" stroke="#e8553a" stroke-width="2.5"/><text x="338" y="83" fill="#e8553a">adiabatic: PV<tspan dy="-6" font-size="11">γ</tspan><tspan dy="6"> = constant, γ = 1.4</tspan></text>
<text x="111.5" y="245" fill="#2a3bd1">shaded: work done by gas (isothermal)</text>
<text x="80.0" y="280" text-anchor="middle">1V₀</text>
<text x="290.0" y="280" text-anchor="middle">2V₀</text>
<text x="500.0" y="280" text-anchor="middle">3V₀</text>
</g>
</svg>
```

### The second law and heat engines

No engine can turn heat entirely into work in a cycle. A reversible **Carnot engine** working between $T_h$ and $T_c$ has the highest possible efficiency, $\eta = 1 - T_c/T_h$ (kelvin temperatures). A refrigerator runs the cycle backwards, with coefficient of performance $T_c/(T_h - T_c)$ for the ideal case.

### Worked example 8

One mole of an ideal diatomic gas at 300 K is (a) expanded isothermally to twice its volume, (b) instead compressed adiabatically to half its volume. Find the work in (a) and the final temperature in (b).

(a) $W = nRT\ln 2 = 8.314 \times 300 \times 0.693 = $ **1729 J**, all supplied as heat.

(b) $TV^{\gamma-1}$ is fixed, so $T_2 = 300 \times 2^{0.4} = $ **396 K**. The pressure rises by $2^{1.4} = 2.64$ times, more than the factor 2 an isothermal squeeze would give.

## Fluids at rest and in motion

### Pressure and floating

Pressure in a still liquid grows with depth: $P = P_0 + \rho g h$, the same in every direction and at every point at the same depth (so the shape of the container does not matter). **Pascal's law**: pressure applied to an enclosed liquid reaches every part of it, which is how a hydraulic lift multiplies force by the ratio of the piston areas.

**Archimedes' principle**: the upward buoyant force equals the weight of fluid pushed aside. A floating body sinks until it displaces its own weight, so the fraction under the surface is $\rho_{body}/\rho_{fluid}$. Ice (917 kg/m³) floats about 92% submerged in fresh water.

### Flow: continuity and Bernoulli

For steady flow of an incompressible fluid, what goes in must come out: $A_1v_1 = A_2v_2$. Along a streamline of a non-viscous fluid, energy per unit volume is conserved:

$$P + \tfrac12\rho v^2 + \rho g h = \text{constant}.$$

So where a pipe narrows, the fluid speeds up and its pressure drops (the **venturi** effect). Water spurting from a hole a depth $h$ below the surface of a wide tank leaves at $v = \sqrt{2gh}$ (**Torricelli**), the same speed as a stone dropped through $h$. From 5 m, that is 9.9 m/s.

### Viscosity and surface tension

**Viscosity** is fluid friction between layers. A small sphere falling slowly through a liquid feels the **Stokes drag** $6\pi\eta r v$; it stops accelerating when drag plus buoyancy balance weight, at the **terminal speed**

$$v_t = \frac{2r^2(\rho - \sigma)g}{9\eta},$$

where $\sigma$ here is the liquid's density. A steel ball of radius 1 mm falls through glycerine ($\eta \approx 1.4$ Pa s) at about 1 cm/s. Note $v_t \propto r^2$: double the radius, four times the speed.

**Surface tension** $T$ is the force per unit length along a liquid surface, or the energy per unit area. A curved surface has a higher pressure on its concave side:

- a drop or an air bubble inside a liquid (one surface): $\Delta P = 2T/r$;
- a soap bubble in air (two surfaces): $\Delta P = 4T/r$.

In a narrow tube a wetting liquid climbs to $h = \dfrac{2T\cos\theta}{r\rho g}$. Water ($T = 0.073$ N/m) in a glass tube of radius 0.5 mm rises about 3.0 cm. Mercury, with $\theta > 90°$, is pushed down instead.

## Shortcuts and traps

> In SHM, the period never depends on amplitude; the top speed and the energy do.

- **Pendulum in a lift**: replace $g$ by the effective $g$: $g + a$ going up with acceleration $a$, $g - a$ going down, and zero in free fall (the period becomes infinite: it does not swing).
- **Cut a spring** into $n$ equal parts and each part has constant $nk$. Students often divide instead.
- **KE and PE in SHM** oscillate with period $T/2$. KE equals PE at $x = A/\sqrt2$.
- **Closed pipe** $\to$ only odd harmonics; if a question lists 150, 250, 350 Hz, the pipe is closed with fundamental 50 Hz.
- **Wave speed** depends only on the medium. Changing the frequency changes $\lambda$, not $v$.
- **Beats**: the beat count tells you $|f_1 - f_2|$, not which is higher. Waxing a fork lowers its frequency; filing it raises it. Use that to break the tie.
- **Doppler**: the medium is the reference. A wind changes the sound's speed relative to the ground; add its component to $v$.
- **Calorimetry**: check whether the phase change finishes before you write one big equation.
- **First law signs**: physics uses work done **by** the gas; chemistry uses work done **on** the system. Check which convention the question uses.
- **Bernoulli** holds along a streamline for steady, non-viscous, incompressible flow. Do not use it across a pump or for a viscous flow.
- **Soap bubble**: two surfaces, $4T/r$. A drop: one surface, $2T/r$.
- **Newton's cooling**: exams often use the averaged form $\dfrac{\Delta T}{\Delta t} = k(\bar T - T_s)$. It is an approximation to the exact exponential and gives slightly different numbers. The check below shows how big the gap is.

```python
import math
room = 20                                 # body cools 80 -> 60 C in 5 min; time from 60 to 40 C?
k_avg = (80 - 60) / 5 / (70 - 20)        # per minute
t_avg = (60 - 40) / (k_avg * (50 - 20))   # averaged rule, common in exam keys
k = math.log((80 - room) / (60 - room)) / 5   # exact exponential law
t_exact = math.log((60 - 20) / (40 - 20)) / k
print(round(t_avg, 2), round(t_exact, 2))   # 8.33 8.55 (minutes)
```

## Test yourself

<details><summary>1. A particle in SHM has amplitude 4 cm. At what displacement is its kinetic energy equal to three times its potential energy?</summary>

Total energy $\tfrac12kA^2$; PE is a quarter of it, so $\tfrac12kx^2 = \tfrac14\cdot\tfrac12kA^2$, giving $x = A/2 = $ **2 cm**.
</details>

<details><summary>2. A simple pendulum has period 2 s on the ground. What is its period in a lift accelerating upwards at g/3?</summary>

$g_{eff} = g + g/3 = 4g/3$, so $T' = T\sqrt{3/4} = 2 \times 0.866 = $ **1.73 s**.
</details>

<details><summary>3. A pipe closed at one end has a fundamental of 200 Hz. What is the fundamental of an open pipe of the same length?</summary>

Closed: $v/4L = 200$ Hz. Open: $v/2L = $ **400 Hz**.
</details>

<details><summary>4. A string 1 m long under 100 N tension has mass 10 g. What are the first three frequencies it can vibrate at?</summary>

$\mu = 0.01$ kg/m, $v = \sqrt{100/0.01} = 100$ m/s, $f_1 = v/2L = 50$ Hz. So **50, 100 and 150 Hz**.
</details>

<details><summary>5. An ideal gas with gamma 1.5 is compressed adiabatically to one quarter of its volume. By what factor does its temperature rise?</summary>

$T_2/T_1 = (V_1/V_2)^{\gamma-1} = 4^{0.5} = $ **2**.
</details>

<details><summary>6. A Carnot engine has efficiency 40 percent with its sink at 300 K. By how much must the source temperature rise to make it 50 percent?</summary>

$1 - 300/T_h = 0.4 \Rightarrow T_h = 500$ K. For 50%, $T_h = 600$ K. Rise **100 K**.
</details>

<details><summary>7. Water flows through a horizontal pipe at 2 m/s where the cross-section is 3 times that of a narrow part. What is the pressure difference between the wide and narrow parts?</summary>

Continuity: narrow speed 6 m/s. Bernoulli: $\Delta P = \tfrac12\rho(v_2^2 - v_1^2) = \tfrac12(1000)(36 - 4) = $ **16 000 Pa** (16 kPa), higher in the wide part.
</details>

<details><summary>8. A big soap bubble and a small one are joined by a tube. Which way does air flow, and why?</summary>

Excess pressure is $4T/r$, larger in the **small** bubble. So air flows from the small bubble into the big one: the small one shrinks and the big one grows. Many students guess the opposite.
</details>
