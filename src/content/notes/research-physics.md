---
title: "Research physics — Mechanics to statistical physics"
---

## Check before you calculate
- **Units:** options with the wrong units go first.
- **Limits:** set a mass to zero, an angle to $0$ or $90^\circ$, or a temperature to zero or infinity. The right formula still makes sense.
- **Symmetry:** swap identical objects. The answer must not change, or must change sign.
- **Size:** know $k_BT\approx1/40$ eV at room temperature, $\hbar c\approx197$ eV nm, $m_ec^2\approx0.511$ MeV and $m_pc^2\approx938$ MeV.

## Classical mechanics
- **Lagrangian** $L=T-V$, with $\frac{d}{dt}\frac{\partial L}{\partial\dot q}=\frac{\partial L}{\partial q}$. A missing coordinate gives a conserved momentum.
- **Central forces:** angular momentum is conserved. The effective potential is $V(r)+\dfrac{L^2}{2mr^2}$.
- **Orbits under $1/r^2$:** $E=-\dfrac{GMm}{2a}$ and $T^2\propto a^3$. Escape speed is $\sqrt2$ times circular speed.
- **Small oscillations:** $\omega^2=V''(x_0)/m$.
- **Moments of inertia:** rod about centre $\frac1{12}ML^2$, disc $\frac12MR^2$, solid sphere $\frac25MR^2$, hollow sphere $\frac23MR^2$.
- **Poisson brackets:** $\{x,p\}=1$, and $\dot f=\{f,H\}+\partial_tf$.

## Special relativity
- $E^2=p^2c^2+m^2c^4$, $E=\gamma mc^2$, $p=\gamma mv$, $v=pc^2/E$.
- Speeds along a line: $\dfrac{u+v}{1+uv/c^2}$.
- To make new particles, use the invariant mass: $(\sum E)^2-(\sum\vec p\,)^2c^2$ is the same in every frame.

## Electromagnetism
- **Gauss** for spheres, cylinders and planes; **Ampère** for long wires, solenoids and toroids.
- Fields: long wire $\dfrac{\lambda}{2\pi\varepsilon_0r}$, sheet $\dfrac{\sigma}{2\varepsilon_0}$, centre of a loop $\dfrac{\mu_0I}{2R}$, long solenoid $\mu_0nI$.
- **Image charges:** the force on $q$ at distance $d$ from an earthed plane is $\dfrac{q^2}{16\pi\varepsilon_0d^2}$.
- **Dipole:** potential falls as $1/r^2$ and field as $1/r^3$. Power radiated goes as $\omega^4$.
- **Waves:** $c=1/\sqrt{\mu_0\varepsilon_0}$ and $E=cB$ in vacuum. Skin depth is $\sqrt{2/(\mu\sigma\omega)}$.

## Quantum mechanics
- **Infinite well:** $E_n=\dfrac{n^2\pi^2\hbar^2}{2mL^2}$. **Oscillator:** $(n+\frac12)\hbar\omega$. **Hydrogen:** $-13.6/n^2$ eV with degeneracy $n^2$, not counting spin.
- **Ladder operators:** $a|n\rangle=\sqrt n\,|n-1\rangle$ and $a^\dagger|n\rangle=\sqrt{n+1}\,|n+1\rangle$. In state $n$, $\langle x^2\rangle=\dfrac{\hbar}{m\omega}(n+\frac12)$.
- **Sudden change:** the state stays the same. Find probabilities from overlaps with the new states.
- **Perturbation:** first order $\langle n|H'|n\rangle$. For the ground state, the second-order shift is never positive.
- **Spin ½:** $\sigma_i\sigma_j=\delta_{ij}+i\varepsilon_{ijk}\sigma_k$. Triplet $\vec S_1\cdot\vec S_2=\frac{\hbar^2}4$, singlet $-\frac{3\hbar^2}4$.
- **Variational:** any trial state has energy at or above the true ground state.

## Thermal and statistical physics
- $Z=\sum e^{-\beta E}$, $F=-k_BT\ln Z$, $\langle E\rangle=-\partial_\beta\ln Z$, $C_V=\dfrac{\langle E^2\rangle-\langle E\rangle^2}{k_BT^2}$.
- **Two levels:** the heat capacity has a bump and falls to 0 at both ends.
- **Ideal gas:** $S$ grows by $nR\ln(V_2/V_1)$ in a free expansion.
- **Fermions at low $T$:** $E_F\propto n^{2/3}$ in three dimensions, and the heat capacity is linear in $T$.
- **Bosons:** photons have $\mu=0$, with energy density $\propto T^4$. Lattice heat capacity goes as $T^3$ at low $T$.
- **Density of states** for $E=\hbar^2k^2/2m$: $E^{1/2}$ in 3D, constant in 2D, $E^{-1/2}$ in 1D.

## Mathematical methods
- $\int_{-\infty}^\infty e^{-ax^2}dx=\sqrt{\pi/a}$. Differentiate in $a$ to bring down $x^2$.
- $\int_0^\infty x^ne^{-x}dx=n!$
- A Gaussian's Fourier transform is a Gaussian. Narrow in $x$ means wide in $k$.
- $\delta(ax)=\delta(x)/|a|$, and $\nabla^2(1/r)=-4\pi\delta^3(\vec r)$.
- Eigenvalues of a Hermitian matrix are real. Those of a unitary matrix lie on the unit circle.
