---
slug: thermodynamics-laws
title: The laws of thermodynamics, engines and potentials
subject: Thermal physics
unit: Classical mechanics, EM, thermodynamics
exams: tifr, jest, iit-jam
level: Intermediate to exam level
summary: Work out heat, work and entropy for every standard process, find the efficiency of engines and refrigerators, and use the thermodynamic potentials and Maxwell relations to turn hard-to-measure quantities into easy ones, as TIFR, JEST and JAM problems demand.
refs:
  - MIT OpenCourseWare 8.333: Statistical Mechanics I (thermodynamics lectures) | https://ocw.mit.edu/courses/8-333-statistical-mechanics-i-statistical-mechanics-of-particles-fall-2013/
  - OpenStax University Physics Volume 2, Chapters 3 and 4 | https://openstax.org/books/university-physics-volume-2/pages/3-introduction
  - Wikipedia: Maxwell relations | https://en.wikipedia.org/wiki/Maxwell_relations
  - Wikipedia: Carnot cycle | https://en.wikipedia.org/wiki/Carnot_cycle
sims:
  - engine | A four-stroke engine in 3D
  - gas | Gas molecules in a box
---

## A bicycle pump and a cup of tea

Pump up a bicycle tyre quickly and the barrel of the pump gets warm. You did work on the air, and it shows up as a rise in temperature even though no flame touched the pump. Now leave a hot cup of tea on the table: it cools, the room warms a tiny bit, and you never see the reverse happen, the tea spontaneously drawing heat from the room and boiling.

These two everyday facts are the first and second laws of thermodynamics. The first says heat and work are two ways of moving the same thing, energy. The second says some processes run only one way, and it puts a hard limit on how much of a flow of heat can ever be turned into work. Everything in this lesson, from the efficiency of a power station to the boiling point inside a pressure cooker, follows from these two facts plus careful bookkeeping.

Thermodynamics never mentions atoms. That is its strength: its results hold for gases, magnets, rubber bands and black holes alike. The atomic explanation comes in [statistical mechanics](/lessons/statistical-mechanics).

## The zeroth and first laws

### Temperature

**Zeroth law:** if A is in thermal equilibrium with C, and B is in equilibrium with C, then A and B are in equilibrium with each other. That is what lets a thermometer (C) assign a single number, temperature, that two bodies share when they stop exchanging heat. The absolute (Kelvin) scale is fixed later by the second law.

### Energy bookkeeping

**First law:** for any change of a closed system,

$$dU = \delta Q - \delta W ,$$

where $U$ is the internal energy, $\delta Q$ the heat added to the system and $\delta W$ the work done **by** the system. (Chemists often write $dU = \delta Q + \delta W$ with $W$ done **on** the system: same physics, opposite sign for $W$. Check which convention a question uses.)

$U$ is a **state function**: it depends only on the present state, so $\oint dU = 0$ round any cycle. $Q$ and $W$ are not: how much heat flows depends on the path, which is why we write $\delta$ rather than $d$. For a slow (quasi-static) change of volume, $\delta W = p\,dV$, the area under the path on a $pV$ diagram.

### Ideal gas facts you need

For $n$ moles of ideal gas, $pV = nRT$ and $U$ depends on $T$ alone (we prove this with a Maxwell relation below). So $dU = nC_V\,dT$ for **any** process, not just at constant volume. At constant pressure the gas also does work $p\,dV = nR\,dT$, so

$$C_p - C_V = R \quad (\text{per mole}), \qquad \gamma = \frac{C_p}{C_V} .$$

Monatomic: $C_V = \tfrac32R$, $\gamma = 5/3$. Diatomic near room temperature: $C_V = \tfrac52R$, $\gamma = 7/5$.

For a reversible adiabatic change, $\delta Q = 0$ gives $nC_V\,dT = -p\,dV = -\frac{nRT}{V}dV$, so $\frac{dT}{T} = -(\gamma - 1)\frac{dV}{V}$ and

$$TV^{\gamma - 1} = \text{const}, \qquad pV^{\gamma} = \text{const}.$$

| Process | Held fixed | Work by gas $W$ | Heat in $Q$ | $\Delta U$ |
|---|---|---|---|---|
| isochoric | $V$ | $0$ | $nC_V\Delta T$ | $nC_V\Delta T$ |
| isobaric | $p$ | $p\Delta V = nR\Delta T$ | $nC_p\Delta T$ | $nC_V\Delta T$ |
| isothermal | $T$ | $nRT\ln(V_2/V_1)$ | $= W$ | $0$ |
| reversible adiabatic | $pV^\gamma$ | $\dfrac{p_1V_1 - p_2V_2}{\gamma - 1} = -nC_V\Delta T$ | $0$ | $nC_V\Delta T$ |
| free expansion into vacuum | (nothing) | $0$ | $0$ | $0$ |

### Example 1 (easy): isothermal against adiabatic compression

One mole of a diatomic ideal gas at $300$ K is compressed from $10$ L to $5$ L. Find the work done on it if the compression is (a) isothermal, (b) reversible adiabatic.

(a) $W_{\text{on}} = nRT\ln 2 = 8.314\times300\times0.693 = \mathbf{1729\ J}$. All of it leaves as heat.

(b) $T_2 = 300\times2^{0.4} = 395.9$ K, so $W_{\text{on}} = nC_V\Delta T = 2.5\times8.314\times95.9 = \mathbf{1992\ J}$.

The adiabatic compression costs more work because the gas heats up, so its pressure rises faster ($p$ doubles in (a) but rises by $2^{1.4} = 2.64$ times in (b)). On a $pV$ diagram the adiabat is steeper than the isotherm by the factor $\gamma$.

## Heat engines and the second law

### Two statements of one law

A **heat engine** takes heat $Q_h$ from a hot reservoir, turns part into work $W$ and dumps $Q_c$ into a cold reservoir. Its efficiency is $\eta = W/Q_h = 1 - Q_c/Q_h$. A **refrigerator** runs backwards, using work to pump heat out of the cold side; its coefficient of performance is $K = Q_c/W$.

- **Kelvin–Planck:** no cyclic device can take heat from one reservoir and turn it entirely into work.
- **Clausius:** no cyclic device can move heat from cold to hot with no other effect.

They are equivalent: a machine breaking one could be combined with an ordinary engine or fridge to break the other.

### The Carnot cycle

The Carnot engine runs reversibly between two reservoirs: isothermal expansion at $T_h$ (1 to 2), adiabatic expansion down to $T_c$ (2 to 3), isothermal compression at $T_c$ (3 to 4) and adiabatic compression back up (4 to 1).

```figure A Carnot cycle. Left, on a pV diagram: two isotherms joined by steeper adiabats; the shaded area is the work per cycle. Right, the same cycle on a TS diagram is a rectangle: heat in is T_h ΔS, heat out is T_c ΔS.
<svg viewBox="0 0 560 320" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Left: a Carnot cycle on a pressure-volume diagram, two isotherms joined by two steeper adiabats; the enclosed area is the work done per cycle. Right: the same cycle on a temperature-entropy diagram is a rectangle.">
<defs><marker id="ar1b2160" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#1b2160"/></marker></defs>
<rect width="560" height="320" fill="#f7f8fe"/>
<g font-family="sans-serif">
<polygon points="81.2,48.5 82,54.3 82.8,59.7 83.6,64.9 84.4,69.9 85.2,74.6 86,79.2 86.8,83.5 87.6,87.6 88.4,91.6 89.2,95.4 90,99.1 90.8,102.6 91.6,106 92.4,109.3 93.2,112.4 94,115.5 94.8,118.4 95.6,121.2 96.3,123.9 97.1,126.5 97.9,129.1 98.7,131.5 99.5,133.9 100.3,136.2 101.1,138.5 101.9,140.6 102.7,142.7 103.5,144.8 104.3,146.8 105.1,148.7 105.9,150.5 106.7,152.4 107.5,154.1 108.3,155.8 109.1,157.5 109.9,159.1 110.6,160.7 111.4,162.3 112.2,163.8 113,165.2 113.8,166.7 114.6,168.1 115.4,169.4 116.2,170.7 117,172 117.8,173.3 118.6,174.5 119.4,175.7 120.2,176.9 121,178.1 121.8,179.2 122.6,180.3 123.4,181.4 124.2,182.4 124.9,183.5 125.7,184.5 126.5,185.5 127.3,186.5 128.1,187.4 128.1,187.4 129.9,190.9 131.7,194.1 133.5,197.2 135.4,200.1 137.2,202.9 139,205.4 140.8,207.9 142.6,210.2 144.4,212.5 146.2,214.6 148,216.6 149.8,218.5 151.6,220.3 153.4,222 155.2,223.7 157.1,225.2 158.9,226.7 160.7,228.2 162.5,229.6 164.3,230.9 166.1,232.2 167.9,233.4 169.7,234.5 171.5,235.7 173.3,236.7 175.1,237.8 176.9,238.8 178.8,239.7 180.6,240.7 182.4,241.5 184.2,242.4 186,243.2 187.8,244 189.6,244.8 191.4,245.6 193.2,246.3 195,247 196.8,247.7 198.6,248.3 200.5,248.9 202.3,249.6 204.1,250.1 205.9,250.7 207.7,251.3 209.5,251.8 211.3,252.3 213.1,252.9 214.9,253.3 216.7,253.8 218.5,254.3 220.3,254.7 222.2,255.2 224,255.6 225.8,256 227.6,256.4 229.4,256.8 231.2,257.2 233,257.6 234.8,258 236.6,258.3 238.4,258.7 240.2,259 242,259.3 243.8,259.6 245.7,260 247.5,260.3 249.3,260.6 251.1,260.8 252.9,261.1 254.7,261.4 256.5,261.7 258.3,261.9 260.1,262.2 261.9,262.5 263.7,262.7 265.5,262.9 267.4,263.2 269.2,263.4 271,263.6 271,263.6 269.3,263.5 267.6,263.4 265.9,263.3 264.3,263.1 262.6,263 260.9,262.9 259.2,262.7 257.5,262.6 255.9,262.4 254.2,262.3 252.5,262.1 250.8,262 249.2,261.8 247.5,261.7 245.8,261.5 244.1,261.4 242.4,261.2 240.8,261 239.1,260.9 237.4,260.7 235.7,260.5 234,260.3 232.4,260.2 230.7,260 229,259.8 227.3,259.6 225.7,259.4 224,259.2 222.3,259 220.6,258.8 218.9,258.6 217.3,258.4 215.6,258.2 213.9,257.9 212.2,257.7 210.6,257.5 208.9,257.2 207.2,257 205.5,256.7 203.8,256.5 202.2,256.2 200.5,256 198.8,255.7 197.1,255.4 195.4,255.1 193.8,254.8 192.1,254.5 190.4,254.2 188.7,253.9 187.1,253.6 185.4,253.3 183.7,252.9 182,252.6 180.3,252.3 178.7,251.9 177,251.5 175.3,251.1 173.6,250.7 172,250.3 170.3,249.9 168.6,249.5 166.9,249.1 165.2,248.6 163.6,248.2 161.9,247.7 160.2,247.2 158.5,246.7 156.8,246.1 155.2,245.6 153.5,245.1 151.8,244.5 150.1,243.9 148.5,243.3 146.8,242.6 145.1,242 143.4,241.3 141.7,240.6 140.1,239.8 138.4,239.1 138.4,239.1 137.7,238.5 136.9,237.9 136.2,237.3 135.5,236.7 134.8,236.1 134,235.5 133.3,234.9 132.6,234.2 131.9,233.5 131.2,232.8 130.4,232.1 129.7,231.4 129,230.6 128.3,229.9 127.5,229.1 126.8,228.3 126.1,227.5 125.4,226.6 124.6,225.8 123.9,224.9 123.2,224 122.5,223 121.8,222.1 121,221.1 120.3,220.1 119.6,219 118.9,218 118.1,216.9 117.4,215.7 116.7,214.6 116,213.4 115.2,212.1 114.5,210.9 113.8,209.5 113.1,208.2 112.4,206.8 111.6,205.4 110.9,203.9 110.2,202.3 109.5,200.8 108.7,199.1 108,197.4 107.3,195.7 106.6,193.9 105.8,192 105.1,190.1 104.4,188.1 103.7,186 102.9,183.9 102.2,181.6 101.5,179.3 100.8,176.9 100.1,174.4 99.3,171.8 98.6,169.1 97.9,166.3 97.2,163.4 96.4,160.4 95.7,157.2 95,153.9 94.3,150.5 93.5,146.8 92.8,143.1 92.1,139.1 91.4,135 90.7,130.7 89.9,126.1 89.2,121.4 88.5,116.4 87.8,111.1 87,105.6 86.3,99.8 85.6,93.6 84.9,87.1 84.1,80.3 83.4,73 82.7,65.3 82,57.2 81.2,48.5" fill="#dfe3fa" stroke="none" stroke-width="0" stroke-linejoin="round"/>
<polyline points="76.6,30 77.7,30 78.8,30 79.9,37.9 81,46.6 82.1,54.6 83.2,62.1 84.3,69.2 85.4,75.8 86.5,82 87.6,87.8 88.7,93.3 89.8,98.5 91,103.4 92.1,108 93.2,112.4 94.3,116.6 95.4,120.6 96.5,124.4 97.6,128 98.7,131.5 99.8,134.8 100.9,137.9 102,141 103.1,143.9 104.2,146.6 105.3,149.3 106.5,151.9 107.6,154.3 108.7,156.7 109.8,159 110.9,161.2 112,163.3 113.1,165.4 114.2,167.3 115.3,169.2 116.4,171.1 117.5,172.9 118.6,174.6 119.7,176.3 120.8,177.9 122,179.5 123.1,181 124.2,182.5 125.3,183.9 126.4,185.3 127.5,186.6 128.6,188 129.7,189.2 130.8,190.5 131.9,191.7 133,192.9 134.1,194 135.2,195.1 136.3,196.2 137.5,197.3 138.6,198.3 139.7,199.3 140.8,200.3 141.9,201.3 143,202.2 144.1,203.1 145.2,204 146.3,204.9 147.4,205.7 148.5,206.6 149.6,207.4 150.7,208.2 151.8,209 153,209.7 154.1,210.5 155.2,211.2 156.3,211.9 157.4,212.6 158.5,213.3 159.6,214 160.7,214.7 161.8,215.3 162.9,215.9 164,216.6 165.1,217.2 166.2,217.8 167.3,218.4 168.5,218.9 169.6,219.5 170.7,220.1 171.8,220.6 172.9,221.1 174,221.7 175.1,222.2 176.2,222.7 177.3,223.2 178.4,223.7 179.5,224.2 180.6,224.6 181.7,225.1 182.8,225.5 184,226 185.1,226.4 186.2,226.9 187.3,227.3 188.4,227.7 189.5,228.1 190.6,228.5 191.7,229 192.8,229.3 193.9,229.7 195,230.1 196.1,230.5 197.2,230.9 198.3,231.2 199.5,231.6 200.6,232 201.7,232.3 202.8,232.6 203.9,233 205,233.3 206.1,233.7 207.2,234 208.3,234.3 209.4,234.6 210.5,234.9 211.6,235.2 212.7,235.5 213.8,235.8 214.9,236.1 216.1,236.4 217.2,236.7 218.3,237 219.4,237.3 220.5,237.6 221.6,237.8 222.7,238.1 223.8,238.4 224.9,238.6 226,238.9 227.1,239.2 228.2,239.4 229.3,239.7 230.4,239.9 231.6,240.2 232.7,240.4 233.8,240.6 234.9,240.9 236,241.1 237.1,241.3 238.2,241.6 239.3,241.8 240.4,242 241.5,242.2 242.6,242.4 243.7,242.7 244.8,242.9 245.9,243.1 247.1,243.3 248.2,243.5 249.3,243.7 250.4,243.9 251.5,244.1 252.6,244.3 253.7,244.5 254.8,244.7 255.9,244.9 257,245.1 258.1,245.2 259.2,245.4 260.3,245.6 261.4,245.8 262.6,246 263.7,246.1 264.8,246.3 265.9,246.5 267,246.7 268.1,246.8 269.2,247 270.3,247.2 271.4,247.3 272.5,247.5 273.6,247.7 274.7,247.8 275.8,248 276.9,248.1 278.1,248.3 279.2,248.4 280.3,248.6 281.4,248.7 282.5,248.9 283.6,249 284.7,249.2 285.8,249.3 286.9,249.5 288,249.6 289.1,249.7 290.2,249.9 291.3,250 292.4,250.2 293.6,250.3 294.7,250.4 295.8,250.6 296.9,250.7" fill="none" stroke="#e9a898" stroke-width="1.2" stroke-linejoin="round" stroke-dasharray="4 4"/>
<polyline points="76.6,143.8 77.7,149.3 78.8,154.3 79.9,159 81,163.3 82.1,167.3 83.2,171.1 84.3,174.6 85.4,177.9 86.5,181 87.6,183.9 88.7,186.6 89.8,189.2 91,191.7 92.1,194 93.2,196.2 94.3,198.3 95.4,200.3 96.5,202.2 97.6,204 98.7,205.7 99.8,207.4 100.9,209 102,210.5 103.1,211.9 104.2,213.3 105.3,214.7 106.5,215.9 107.6,217.2 108.7,218.4 109.8,219.5 110.9,220.6 112,221.7 113.1,222.7 114.2,223.7 115.3,224.6 116.4,225.5 117.5,226.4 118.6,227.3 119.7,228.1 120.8,228.9 122,229.7 123.1,230.5 124.2,231.2 125.3,232 126.4,232.6 127.5,233.3 128.6,234 129.7,234.6 130.8,235.2 131.9,235.8 133,236.4 134.1,237 135.2,237.6 136.3,238.1 137.5,238.6 138.6,239.2 139.7,239.7 140.8,240.2 141.9,240.6 143,241.1 144.1,241.6 145.2,242 146.3,242.4 147.4,242.9 148.5,243.3 149.6,243.7 150.7,244.1 151.8,244.5 153,244.9 154.1,245.2 155.2,245.6 156.3,246 157.4,246.3 158.5,246.7 159.6,247 160.7,247.3 161.8,247.7 162.9,248 164,248.3 165.1,248.6 166.2,248.9 167.3,249.2 168.5,249.5 169.6,249.7 170.7,250 171.8,250.3 172.9,250.6 174,250.8 175.1,251.1 176.2,251.3 177.3,251.6 178.4,251.8 179.5,252.1 180.6,252.3 181.7,252.5 182.8,252.8 184,253 185.1,253.2 186.2,253.4 187.3,253.7 188.4,253.9 189.5,254.1 190.6,254.3 191.7,254.5 192.8,254.7 193.9,254.9 195,255.1 196.1,255.2 197.2,255.4 198.3,255.6 199.5,255.8 200.6,256 201.7,256.2 202.8,256.3 203.9,256.5 205,256.7 206.1,256.8 207.2,257 208.3,257.2 209.4,257.3 210.5,257.5 211.6,257.6 212.7,257.8 213.8,257.9 214.9,258.1 216.1,258.2 217.2,258.4 218.3,258.5 219.4,258.6 220.5,258.8 221.6,258.9 222.7,259.1 223.8,259.2 224.9,259.3 226,259.5 227.1,259.6 228.2,259.7 229.3,259.8 230.4,260 231.6,260.1 232.7,260.2 233.8,260.3 234.9,260.4 236,260.6 237.1,260.7 238.2,260.8 239.3,260.9 240.4,261 241.5,261.1 242.6,261.2 243.7,261.3 244.8,261.4 245.9,261.5 247.1,261.6 248.2,261.7 249.3,261.8 250.4,261.9 251.5,262 252.6,262.1 253.7,262.2 254.8,262.3 255.9,262.4 257,262.5 258.1,262.6 259.2,262.7 260.3,262.8 261.4,262.9 262.6,263 263.7,263.1 264.8,263.2 265.9,263.2 267,263.3 268.1,263.4 269.2,263.5 270.3,263.6 271.4,263.7 272.5,263.7 273.6,263.8 274.7,263.9 275.8,264 276.9,264.1 278.1,264.1 279.2,264.2 280.3,264.3 281.4,264.4 282.5,264.4 283.6,264.5 284.7,264.6 285.8,264.7 286.9,264.7 288,264.8 289.1,264.9 290.2,264.9 291.3,265 292.4,265.1 293.6,265.1 294.7,265.2 295.8,265.3 296.9,265.3" fill="none" stroke="#9aa6e8" stroke-width="1.2" stroke-linejoin="round" stroke-dasharray="4 4"/>
<polyline points="81.2,48.5 82,54.3 82.8,59.7 83.6,64.9 84.4,69.9 85.2,74.6 86,79.2 86.8,83.5 87.6,87.6 88.4,91.6 89.2,95.4 90,99.1 90.8,102.6 91.6,106 92.4,109.3 93.2,112.4 94,115.5 94.8,118.4 95.6,121.2 96.3,123.9 97.1,126.5 97.9,129.1 98.7,131.5 99.5,133.9 100.3,136.2 101.1,138.5 101.9,140.6 102.7,142.7 103.5,144.8 104.3,146.8 105.1,148.7 105.9,150.5 106.7,152.4 107.5,154.1 108.3,155.8 109.1,157.5 109.9,159.1 110.6,160.7 111.4,162.3 112.2,163.8 113,165.2 113.8,166.7 114.6,168.1 115.4,169.4 116.2,170.7 117,172 117.8,173.3 118.6,174.5 119.4,175.7 120.2,176.9 121,178.1 121.8,179.2 122.6,180.3 123.4,181.4 124.2,182.4 124.9,183.5 125.7,184.5 126.5,185.5 127.3,186.5 128.1,187.4" fill="none" stroke="#e8553a" stroke-width="3" stroke-linejoin="round"/>
<polyline points="128.1,187.4 129.9,190.9 131.7,194.1 133.5,197.2 135.4,200.1 137.2,202.9 139,205.4 140.8,207.9 142.6,210.2 144.4,212.5 146.2,214.6 148,216.6 149.8,218.5 151.6,220.3 153.4,222 155.2,223.7 157.1,225.2 158.9,226.7 160.7,228.2 162.5,229.6 164.3,230.9 166.1,232.2 167.9,233.4 169.7,234.5 171.5,235.7 173.3,236.7 175.1,237.8 176.9,238.8 178.8,239.7 180.6,240.7 182.4,241.5 184.2,242.4 186,243.2 187.8,244 189.6,244.8 191.4,245.6 193.2,246.3 195,247 196.8,247.7 198.6,248.3 200.5,248.9 202.3,249.6 204.1,250.1 205.9,250.7 207.7,251.3 209.5,251.8 211.3,252.3 213.1,252.9 214.9,253.3 216.7,253.8 218.5,254.3 220.3,254.7 222.2,255.2 224,255.6 225.8,256 227.6,256.4 229.4,256.8 231.2,257.2 233,257.6 234.8,258 236.6,258.3 238.4,258.7 240.2,259 242,259.3 243.8,259.6 245.7,260 247.5,260.3 249.3,260.6 251.1,260.8 252.9,261.1 254.7,261.4 256.5,261.7 258.3,261.9 260.1,262.2 261.9,262.5 263.7,262.7 265.5,262.9 267.4,263.2 269.2,263.4 271,263.6" fill="none" stroke="#15803d" stroke-width="3" stroke-linejoin="round"/>
<polyline points="138.4,239.1 140.1,239.8 141.7,240.6 143.4,241.3 145.1,242 146.8,242.6 148.5,243.3 150.1,243.9 151.8,244.5 153.5,245.1 155.2,245.6 156.8,246.1 158.5,246.7 160.2,247.2 161.9,247.7 163.6,248.2 165.2,248.6 166.9,249.1 168.6,249.5 170.3,249.9 172,250.3 173.6,250.7 175.3,251.1 177,251.5 178.7,251.9 180.3,252.3 182,252.6 183.7,252.9 185.4,253.3 187.1,253.6 188.7,253.9 190.4,254.2 192.1,254.5 193.8,254.8 195.4,255.1 197.1,255.4 198.8,255.7 200.5,256 202.2,256.2 203.8,256.5 205.5,256.7 207.2,257 208.9,257.2 210.6,257.5 212.2,257.7 213.9,257.9 215.6,258.2 217.3,258.4 218.9,258.6 220.6,258.8 222.3,259 224,259.2 225.7,259.4 227.3,259.6 229,259.8 230.7,260 232.4,260.2 234,260.3 235.7,260.5 237.4,260.7 239.1,260.9 240.8,261 242.4,261.2 244.1,261.4 245.8,261.5 247.5,261.7 249.2,261.8 250.8,262 252.5,262.1 254.2,262.3 255.9,262.4 257.5,262.6 259.2,262.7 260.9,262.9 262.6,263 264.3,263.1 265.9,263.3 267.6,263.4 269.3,263.5 271,263.6" fill="none" stroke="#2a3bd1" stroke-width="3" stroke-linejoin="round"/>
<polyline points="81.2,48.5 82,57.2 82.7,65.3 83.4,73 84.1,80.3 84.9,87.1 85.6,93.6 86.3,99.8 87,105.6 87.8,111.1 88.5,116.4 89.2,121.4 89.9,126.1 90.7,130.7 91.4,135 92.1,139.1 92.8,143.1 93.5,146.8 94.3,150.5 95,153.9 95.7,157.2 96.4,160.4 97.2,163.4 97.9,166.3 98.6,169.1 99.3,171.8 100.1,174.4 100.8,176.9 101.5,179.3 102.2,181.6 102.9,183.9 103.7,186 104.4,188.1 105.1,190.1 105.8,192 106.6,193.9 107.3,195.7 108,197.4 108.7,199.1 109.5,200.8 110.2,202.3 110.9,203.9 111.6,205.4 112.4,206.8 113.1,208.2 113.8,209.5 114.5,210.9 115.2,212.1 116,213.4 116.7,214.6 117.4,215.7 118.1,216.9 118.9,218 119.6,219 120.3,220.1 121,221.1 121.8,222.1 122.5,223 123.2,224 123.9,224.9 124.6,225.8 125.4,226.6 126.1,227.5 126.8,228.3 127.5,229.1 128.3,229.9 129,230.6 129.7,231.4 130.4,232.1 131.2,232.8 131.9,233.5 132.6,234.2 133.3,234.9 134,235.5 134.8,236.1 135.5,236.7 136.2,237.3 136.9,237.9 137.7,238.5 138.4,239.1" fill="none" stroke="#15803d" stroke-width="3" stroke-linejoin="round"/>
<line x1="50" y1="280" x2="308" y2="280" stroke="#1b2160" stroke-width="1.5" marker-end="url(#ar1b2160)"/>
<line x1="50" y1="280" x2="50" y2="22" stroke="#1b2160" stroke-width="1.5" marker-end="url(#ar1b2160)"/>
<text x="304" y="270" font-size="14" text-anchor="end" fill="#1b2160" font-style="italic">V</text>
<text x="58" y="28" font-size="14" text-anchor="start" fill="#1b2160" font-style="italic">p</text>
<circle cx="81.2" cy="48.5" r="4.5" fill="#1b2160" stroke="#1b2160" stroke-width="2"/>
<text x="69.2" y="42.5" font-size="14" text-anchor="middle" fill="#1b2160" font-weight="bold">1</text>
<circle cx="128.1" cy="187.4" r="4.5" fill="#1b2160" stroke="#1b2160" stroke-width="2"/>
<text x="136.1" y="179.4" font-size="14" text-anchor="middle" fill="#1b2160" font-weight="bold">2</text>
<circle cx="271" cy="263.6" r="4.5" fill="#1b2160" stroke="#1b2160" stroke-width="2"/>
<text x="277" y="253.6" font-size="14" text-anchor="middle" fill="#1b2160" font-weight="bold">3</text>
<circle cx="138.4" cy="239.1" r="4.5" fill="#1b2160" stroke="#1b2160" stroke-width="2"/>
<text x="124.4" y="255.1" font-size="14" text-anchor="middle" fill="#1b2160" font-weight="bold">4</text>
<text x="100" y="127.2" font-size="14" text-anchor="start" fill="#e8553a">T hot</text>
<text x="153.1" y="274.4" font-size="14" text-anchor="start" fill="#2a3bd1">T cold</text>
<text x="184.4" y="210.6" font-size="13" text-anchor="start" fill="#15803d">adiabats</text>
<text x="140.6" y="229.1" font-size="16" text-anchor="middle" fill="#7c3aed" font-weight="bold">W</text>
<rect x="412.5" y="71.7" width="93.5" height="104.2" rx="0" fill="#dfe3fa" stroke="none" stroke-width="0"/>
<rect x="412.5" y="175.8" width="93.5" height="104.2" rx="0" fill="#eef0f8" stroke="none" stroke-width="0"/>
<line x1="412.5" y1="71.7" x2="506" y2="71.7" stroke="#e8553a" stroke-width="3"/>
<line x1="506" y1="71.7" x2="506" y2="175.8" stroke="#15803d" stroke-width="3"/>
<line x1="506" y1="175.8" x2="412.5" y2="175.8" stroke="#2a3bd1" stroke-width="3"/>
<line x1="412.5" y1="175.8" x2="412.5" y2="71.7" stroke="#15803d" stroke-width="3"/>
<line x1="370" y1="280" x2="548" y2="280" stroke="#1b2160" stroke-width="1.5" marker-end="url(#ar1b2160)"/>
<line x1="370" y1="280" x2="370" y2="22" stroke="#1b2160" stroke-width="1.5" marker-end="url(#ar1b2160)"/>
<line x1="365" y1="175.8" x2="370" y2="175.8" stroke="#1b2160" stroke-width="1.5"/>
<text x="361" y="180.8" font-size="13" text-anchor="end" fill="#1b2160">cold</text>
<line x1="365" y1="71.7" x2="370" y2="71.7" stroke="#1b2160" stroke-width="1.5"/>
<text x="361" y="76.7" font-size="13" text-anchor="end" fill="#1b2160">hot</text>
<text x="544" y="270" font-size="14" text-anchor="end" fill="#1b2160" font-style="italic">S</text>
<text x="378" y="28" font-size="14" text-anchor="start" fill="#1b2160" font-style="italic">T</text>
<text x="459.2" y="129.8" font-size="16" text-anchor="middle" fill="#7c3aed" font-weight="bold">W</text>
<text x="459.2" y="227.9" font-size="14" text-anchor="middle" fill="#2a3bd1">Q out</text>
<text x="459.2" y="61.7" font-size="13" text-anchor="middle" fill="#e8553a">Q in = T·ΔS</text>
<circle cx="412.5" cy="71.7" r="4.5" fill="#1b2160" stroke="#1b2160" stroke-width="2"/>
<text x="400.5" y="65.7" font-size="14" text-anchor="middle" fill="#1b2160" font-weight="bold">1</text>
<circle cx="506" cy="71.7" r="4.5" fill="#1b2160" stroke="#1b2160" stroke-width="2"/>
<text x="516" y="65.7" font-size="14" text-anchor="middle" fill="#1b2160" font-weight="bold">2</text>
<circle cx="506" cy="175.8" r="4.5" fill="#1b2160" stroke="#1b2160" stroke-width="2"/>
<text x="516" y="191.8" font-size="14" text-anchor="middle" fill="#1b2160" font-weight="bold">3</text>
<circle cx="412.5" cy="175.8" r="4.5" fill="#1b2160" stroke="#1b2160" stroke-width="2"/>
<text x="402.5" y="191.8" font-size="14" text-anchor="middle" fill="#1b2160" font-weight="bold">4</text>
</g></svg>
```

For an ideal gas, $Q_h = nRT_h\ln(V_2/V_1)$ and $Q_c = nRT_c\ln(V_3/V_4)$. The two adiabats give $T_hV_2^{\gamma - 1} = T_cV_3^{\gamma - 1}$ and $T_hV_1^{\gamma - 1} = T_cV_4^{\gamma - 1}$; dividing, $V_2/V_1 = V_3/V_4$. So $Q_c/Q_h = T_c/T_h$ and

$$\eta_{\text{Carnot}} = 1 - \frac{T_c}{T_h}, \qquad K_{\text{Carnot}} = \frac{T_c}{T_h - T_c}.$$

**Carnot's theorem:** no engine working between the same two reservoirs beats a reversible one, and all reversible ones have the same efficiency. If some engine did better, you could run it to drive a Carnot fridge backwards and move heat from cold to hot for free, breaking Clausius. Because the efficiency is the same for every reversible engine, $Q_c/Q_h = T_c/T_h$ can be taken as the *definition* of the absolute temperature ratio.

### Example 2: an engine and a fridge

A reversible engine runs between $500$ K and $300$ K and takes in $1000$ J per cycle. Its efficiency is $1 - 300/500 = 0.40$, so it gives $\mathbf{400\ J}$ of work and rejects $600$ J. Run backwards as a fridge between the same temperatures, its coefficient of performance is $300/200 = \mathbf{1.5}$. A fridge holding $250$ K in a $300$ K room can do far better, $K = 250/50 = 5$: refrigeration is cheap when the temperature lift is small.

### Example 3: the Otto cycle

A petrol engine is modelled as two adiabats and two isochores (heat added and removed at constant volume). With compression ratio $r = V_{\max}/V_{\min}$, the heats are $nC_V$ times the temperature changes on the isochores, and the adiabats relate those temperatures by $r^{\gamma - 1}$, giving

$$\eta_{\text{Otto}} = 1 - \frac{1}{r^{\gamma - 1}} .$$

For $r = 8$ and $\gamma = 1.4$, $\eta = 1 - 8^{-0.4} = \mathbf{0.565}$. Real engines get much less, because of friction, heat loss and combustion that is not instantaneous.

## Entropy

### Clausius's inequality

For a Carnot cycle, $Q_h/T_h - Q_c/T_c = 0$. Any reversible cycle can be split into many thin Carnot cycles, so $\oint \delta Q_{\text{rev}}/T = 0$. That makes $\delta Q_{\text{rev}}/T$ the differential of a state function, the **entropy**:

$$dS = \frac{\delta Q_{\text{rev}}}{T} .$$

For an irreversible cycle Carnot's theorem gives $\oint \delta Q/T < 0$. Combining the two, for any change,

$$dS \ge \frac{\delta Q}{T},$$

with equality only for a reversible change. For an isolated system $\delta Q = 0$, so $\Delta S \ge 0$: **the entropy of an isolated system never decreases.** That is the second law in its most useful form. The universe (system plus surroundings) is isolated, so $\Delta S_{\text{univ}} \ge 0$ for every real process.

> To find $\Delta S$ for any process, invent a reversible path between the same end states and integrate $\delta Q_{\text{rev}}/T$ along it. The real path may be as irreversible as you like.

Combining $dS = \delta Q_{\text{rev}}/T$ with the first law gives the **fundamental relation**

$$dU = T\,dS - p\,dV,$$

true for any change between equilibrium states, because it relates state functions only.

### Standard entropy changes

- Heating at constant pressure: $\Delta S = \int C_p\,dT/T = C_p\ln(T_2/T_1)$ if $C_p$ is constant.
- Ideal gas, any change: $\Delta S = nC_V\ln\dfrac{T_2}{T_1} + nR\ln\dfrac{V_2}{V_1}$.
- Phase change at fixed $T$: $\Delta S = L/T$.

### Example 4: free expansion

One mole of ideal gas doubles its volume by expanding into a vacuum inside an insulated box. No heat flows and no work is done, so $\Delta U = 0$ and $T$ is unchanged. But $\Delta S \ne 0$: along a reversible isothermal path between the same states, $\Delta S = R\ln 2 = \mathbf{5.76\ J/K}$. The surroundings are untouched, so $\Delta S_{\text{univ}} = 5.76$ J/K $> 0$: irreversible, as it should be. The tempting wrong answer is "$Q = 0$ so $\Delta S = 0$".

### Example 5 (JAM level): mixing hot and cold water

$1$ kg of water at $80$ °C is mixed with $1$ kg at $20$ °C in an insulated vessel. Take $c = 4186$ J/(kg K). The final temperature is $50$ °C. Each part's entropy change follows a reversible heating or cooling path:

$$\Delta S = mc\left[\ln\frac{323.15}{353.15} + \ln\frac{323.15}{293.15}\right] = -371.6 + 407.9 = \mathbf{+36.2\ J/K}.$$

The cold water gains more entropy than the hot water loses, because the same heat counts for more at a lower temperature. Always use kelvin inside the logarithm.

### The third law

As $T \to 0$, the entropy of a system in internal equilibrium approaches a constant (zero for a perfect crystal with a unique ground state). Consequences: heat capacities and the expansion coefficient go to zero as $T \to 0$, and absolute zero cannot be reached in a finite number of steps.

## Thermodynamic potentials and Maxwell relations

### Four energies for four situations

$U$ is natural when $S$ and $V$ are held fixed, but in the lab we control $T$ and $p$. Legendre transforms swap a variable for its partner:

| Potential | Definition | Differential | Natural variables | Minimum at equilibrium when |
|---|---|---|---|---|
| internal energy $U$ | | $T\,dS - p\,dV$ | $S, V$ | $S, V$ fixed |
| enthalpy $H$ | $U + pV$ | $T\,dS + V\,dp$ | $S, p$ | $S, p$ fixed |
| Helmholtz $F$ | $U - TS$ | $-S\,dT - p\,dV$ | $T, V$ | $T, V$ fixed |
| Gibbs $G$ | $H - TS$ | $-S\,dT + V\,dp$ | $T, p$ | $T, p$ fixed |

Meanings worth remembering: heat absorbed at constant pressure is $\Delta H$; the maximum work obtainable at constant temperature is $-\Delta F$; and at fixed $T$ and $p$ a reaction or phase change goes the way that lowers $G$.

### Maxwell relations

Each differential is exact, so mixed second derivatives are equal. From $dF = -S\,dT - p\,dV$, for instance, $\partial^2F/\partial V\partial T = \partial^2F/\partial T\partial V$ gives $-\left(\partial S/\partial V\right)_T = -\left(\partial p/\partial T\right)_V$. All four:

$$\left(\frac{\partial T}{\partial V}\right)_S = -\left(\frac{\partial p}{\partial S}\right)_V, \quad \left(\frac{\partial T}{\partial p}\right)_S = \left(\frac{\partial V}{\partial S}\right)_p, \quad \left(\frac{\partial S}{\partial V}\right)_T = \left(\frac{\partial p}{\partial T}\right)_V, \quad \left(\frac{\partial S}{\partial p}\right)_T = -\left(\frac{\partial V}{\partial T}\right)_p .$$

Their value: entropy cannot be measured with a meter, but $p$, $V$ and $T$ can. The last two turn entropy derivatives into the equation of state.

```figure The thermodynamic square. Each potential sits between its two natural variables; the coefficient of each differential is the diagonally opposite corner, positive if the arrow runs from the variable to the coefficient, negative if it runs the other way.
<svg viewBox="0 0 560 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="The thermodynamic square. Each potential sits on a side between its two natural variables. The coefficient of each differential is the corner diagonally opposite, with a plus sign if the arrow points from the variable to the coefficient and a minus sign otherwise.">
<defs><marker id="ar2a3bd1" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#2a3bd1"/></marker><marker id="are8553a" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#e8553a"/></marker></defs>
<rect width="560" height="300" fill="#f7f8fe"/>
<g font-family="sans-serif">
<rect x="55" y="55" width="190" height="190" rx="0" fill="#fff" stroke="#64748b" stroke-width="1.5"/>
<line x1="73" y1="227" x2="227" y2="73" stroke="#e8553a" stroke-width="2.5" marker-end="url(#are8553a)"/>
<line x1="227" y1="227" x2="73" y2="73" stroke="#2a3bd1" stroke-width="2.5" marker-end="url(#ar2a3bd1)"/>
<circle cx="55" cy="55" r="17" fill="#f7f8fe" stroke="#1b2160" stroke-width="2"/>
<text x="55" y="61" font-size="17" text-anchor="middle" fill="#1b2160" font-weight="bold" font-style="italic">V</text>
<circle cx="245" cy="55" r="17" fill="#f7f8fe" stroke="#1b2160" stroke-width="2"/>
<text x="245" y="61" font-size="17" text-anchor="middle" fill="#1b2160" font-weight="bold" font-style="italic">T</text>
<circle cx="55" cy="245" r="17" fill="#f7f8fe" stroke="#1b2160" stroke-width="2"/>
<text x="55" y="251" font-size="17" text-anchor="middle" fill="#1b2160" font-weight="bold" font-style="italic">S</text>
<circle cx="245" cy="245" r="17" fill="#f7f8fe" stroke="#1b2160" stroke-width="2"/>
<text x="245" y="251" font-size="17" text-anchor="middle" fill="#1b2160" font-weight="bold" font-style="italic">p</text>
<rect x="133" y="40" width="34" height="30" rx="6" fill="#eef0fb" stroke="#7c3aed" stroke-width="2"/>
<text x="150" y="61" font-size="17" text-anchor="middle" fill="#7c3aed" font-weight="bold">F</text>
<rect x="228" y="135" width="34" height="30" rx="6" fill="#eef0fb" stroke="#7c3aed" stroke-width="2"/>
<text x="245" y="156" font-size="17" text-anchor="middle" fill="#7c3aed" font-weight="bold">G</text>
<rect x="133" y="230" width="34" height="30" rx="6" fill="#eef0fb" stroke="#7c3aed" stroke-width="2"/>
<text x="150" y="251" font-size="17" text-anchor="middle" fill="#7c3aed" font-weight="bold">H</text>
<rect x="38" y="135" width="34" height="30" rx="6" fill="#eef0fb" stroke="#7c3aed" stroke-width="2"/>
<text x="55" y="156" font-size="17" text-anchor="middle" fill="#7c3aed" font-weight="bold">U</text>
<text x="300" y="70" font-size="15" text-anchor="start" fill="#1b2160">dU = T dS − p dV</text>
<text x="300" y="100" font-size="15" text-anchor="start" fill="#1b2160">dH = T dS + V dp</text>
<text x="300" y="130" font-size="15" text-anchor="start" fill="#1b2160">dF = −S dT − p dV</text>
<text x="300" y="160" font-size="15" text-anchor="start" fill="#1b2160">dG = −S dT + V dp</text>
<text x="300" y="210" font-size="13" text-anchor="start" fill="#64748b">Mnemonic, clockwise from the top:</text>
<text x="300" y="230" font-size="14" text-anchor="start" fill="#64748b">V F T G p H S U</text>
<text x="300" y="250" font-size="13" text-anchor="start" fill="#64748b">or from G: “Good Physicists Have</text>
<text x="300" y="268" font-size="13" text-anchor="start" fill="#64748b">Studied Under Very Fine Teachers”</text>
</g></svg>
```

### Example 6: the energy equation and the ideal gas

From $dU = T\,dS - p\,dV$, divide by $dV$ at constant $T$ and use the third Maxwell relation:

$$\left(\frac{\partial U}{\partial V}\right)_T = T\left(\frac{\partial p}{\partial T}\right)_V - p .$$

For an ideal gas, $T\,(\partial p/\partial T)_V = T\cdot nR/V = p$, so $(\partial U/\partial V)_T = 0$: $U$ depends on $T$ only, the fact we borrowed earlier. For a van der Waals gas, $p = \dfrac{nRT}{V - nb} - \dfrac{an^2}{V^2}$, the same formula gives $\mathbf{(\partial U/\partial V)_T = an^2/V^2}$: the attraction between molecules stores energy that changes as they spread apart. So a van der Waals gas **cools** in a free expansion.

### Example 7: $C_p - C_V$ for any substance

A similar manipulation gives the general result

$$C_p - C_V = \frac{TV\alpha^2}{\kappa_T}, \qquad \alpha = \frac1V\left(\frac{\partial V}{\partial T}\right)_p,\quad \kappa_T = -\frac1V\left(\frac{\partial V}{\partial p}\right)_T .$$

For an ideal gas $\alpha = 1/T$ and $\kappa_T = 1/p$, giving $pV/T = nR$, as before. Since $\kappa_T > 0$ for any stable substance, $C_p \ge C_V$ always; for water at $4$ °C, where $\alpha = 0$, they are equal.

### The Joule–Thomson effect

Gas forced through a porous plug from high to low pressure keeps its enthalpy constant. The temperature change per unit pressure drop is

$$\mu_{JT} = \left(\frac{\partial T}{\partial p}\right)_H = \frac{1}{C_p}\left[T\left(\frac{\partial V}{\partial T}\right)_p - V\right].$$

It is zero for an ideal gas. For a dilute van der Waals gas, per mole, $\mu_{JT} \approx \dfrac{1}{C_p}\left(\dfrac{2a}{RT} - b\right)$, so the gas cools on expansion below the **inversion temperature** $T_{\text{inv}} = 2a/Rb$ and warms above it. This is how gases are liquefied.

### Example 8: the Clausius–Clapeyron equation and a pressure cooker

Along a coexistence curve between two phases, $G$ per mole is equal on both sides, so $dG_1 = dG_2$, giving $-s_1\,dT + v_1\,dp = -s_2\,dT + v_2\,dp$ and

$$\frac{dp}{dT} = \frac{s_2 - s_1}{v_2 - v_1} = \frac{L}{T\,\Delta v}.$$

For boiling, neglect the liquid's volume and treat the vapour as ideal: $\Delta v \approx RT/p$, so $\dfrac{d\ln p}{dT} = \dfrac{L}{RT^2}$ and $\ln\dfrac{p_2}{p_1} = -\dfrac{L}{R}\left(\dfrac{1}{T_2} - \dfrac{1}{T_1}\right)$. With $L = 40.7$ kJ/mol for water and $p_2 = 2$ atm, $1/T_2 = 1/373.15 - R\ln 2/L$ gives $T_2 \approx \mathbf{394\ K}$, about $121$ °C, close to the measured value near $120$ °C. That is why food cooks faster in a pressure cooker.

## Shortcuts and traps

- **Sign of work.** Decide at the start whether $W$ is by or on the system, and stick to it.
- **$\Delta U = nC_V\Delta T$ for an ideal gas in every process**, including isobaric ones. Only $Q$ needs $C_p$.
- **Adiabatic is not isothermal and not free.** Reversible adiabatic: $pV^\gamma$ constant, temperature changes. Free expansion: no work, no heat, and for an ideal gas no temperature change, yet entropy rises.
- **Kelvin in every ratio and logarithm.** $1 - 27/127$ is not a Carnot efficiency; $1 - 300/400 = 0.25$ is.
- **$\Delta S$ needs a reversible path.** Never write $\Delta S = Q/T$ for an irreversible step; compute along an imagined reversible path.
- **Entropy of the system can fall**, if the surroundings gain more. Only $\Delta S_{\text{univ}}$ must be $\ge 0$.
- **Claims to check.** An engine claiming more than $1 - T_c/T_h$ is impossible; a cycle with $\oint\delta Q/T > 0$ is impossible.
- **Maxwell relation in five seconds.** Pick the potential whose natural variables are the two "held fixed" or "differentiated by" variables, write its differential, and cross-differentiate. Or read it off the square.
- **The slope trick.** On a $pV$ diagram the adiabat slope is $\gamma$ times the isotherm slope through the same point: $dp/dV = -\gamma p/V$ against $-p/V$.

## Test yourself

<details><summary>1. One mole of a monatomic ideal gas at 300 K doubles its volume in a reversible adiabatic expansion. Find the final temperature and the work done by the gas.</summary>

$T_2 = 300\times2^{-2/3} = 189$ K. $W = -nC_V\Delta T = 1.5\times8.314\times111 \approx 1.39$ kJ done by the gas.
</details>

<details><summary>2. An inventor claims an engine working between 400 K and 300 K that delivers 600 J of work for every 1000 J of heat taken in. Is this possible?</summary>

No. The Carnot limit is $1 - 300/400 = 0.25$, so at most $250$ J of work per $1000$ J of heat.
</details>

<details><summary>3. Derive the Maxwell relation for the pressure derivative of entropy at constant temperature.</summary>

$dG = -S\,dT + V\,dp$, so $\partial^2G/\partial p\,\partial T$ taken both ways gives $\left(\partial S/\partial p\right)_T = -\left(\partial V/\partial T\right)_p$. For an ideal gas this is $-nR/p$: compressing a gas at fixed temperature lowers its entropy.
</details>

<details><summary>4. Two different ideal gases, one mole each, at the same temperature and pressure, occupy the two halves of a box. The partition is removed. Find the entropy change. What if the gases are identical?</summary>

Each gas doubles its volume at fixed $T$: $\Delta S = 2R\ln 2 \approx 11.5$ J/K. If the gases are identical, nothing measurable changes when the partition is removed, so $\Delta S = 0$. The puzzle of why the answer jumps is the Gibbs paradox; statistical mechanics resolves it with the indistinguishability of identical particles.
</details>

<details><summary>5. Show that a van der Waals gas cools when it expands freely into a vacuum.</summary>

Free expansion keeps $U$ fixed. $dU = C_V\,dT + (\partial U/\partial V)_T\,dV = C_V\,dT + \dfrac{an^2}{V^2}dV = 0$, so $dT = -\dfrac{an^2}{C_VV^2}dV < 0$ for $dV > 0$. Integrating, $\Delta T = -\dfrac{an^2}{C_V}\left(\dfrac1{V_1} - \dfrac1{V_2}\right)$.
</details>

<details><summary>6. A refrigerator keeps its inside at 250 K in a room at 300 K. What is the least work needed to remove 1000 J of heat from the inside?</summary>

The best coefficient of performance is $250/(300 - 250) = 5$, so at least $1000/5 = 200$ J of work, and $1200$ J is released into the room.
</details>

<details><summary>7. Which potential is minimum at equilibrium for a system held at fixed temperature and volume, and why?</summary>

The Helmholtz free energy $F = U - TS$. At fixed $T$, $\Delta S_{\text{univ}} = \Delta S - Q/T = \Delta S - \Delta U/T$ (no work at fixed $V$) $= -\Delta F/T \ge 0$, so spontaneous changes lower $F$ until it reaches its minimum.
</details>
