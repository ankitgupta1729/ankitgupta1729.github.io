---
slug: work-energy-rotation
title: Work, energy, momentum and rotation
subject: Physics
unit: Mechanics
exams: iit-jee, neet, iit-jam
level: Class 11 to JEE Advanced
summary: Use work and energy to solve motion problems without tracking every force, handle collisions and the centre of mass, and then carry the same ideas over to spinning bodies: torque, moment of inertia, angular momentum and rolling.
refs:
  - NCERT Physics Part I, Class 11, Chapters 5 and 6 | https://ncert.nic.in/textbook.php?keph1=0-7
  - OpenStax University Physics Volume 1, Chapters 7 to 11 | https://openstax.org/details/books/university-physics-volume-1
  - MIT OpenCourseWare 8.01: Classical Mechanics | https://ocw.mit.edu/courses/8-01sc-classical-mechanics-fall-2016/
  - Wikipedia: List of moments of inertia | https://en.wikipedia.org/wiki/List_of_moments_of_inertia
sims:
  - gyroscope | A spinning gyroscope in 3D
  - vectors | Vectors and cross products in 3D
---

## Why energy is the lazy (and clever) way

A child slides down a curvy water slide 5 m tall. How fast is the child going at the bottom? With Newton's laws you would need the slope at every point, the normal force at every point, and a nasty integral. With energy you need one line: if the slide is smooth, the drop in height turns into speed, $\tfrac12 v^2 = g h$, so $v = \sqrt{2 \times 9.8 \times 5} \approx 9.9$ m/s, whatever the shape.

That is the point of energy methods. Forces are vectors that change from moment to moment; energy is a single number that, for the right kind of force, simply moves from one store to another. This lesson builds that tool, adds momentum for collisions, and then repeats the whole story for rotation, where every straight-line idea has a twin.

## Work, kinetic energy and power

**Work** done by a constant force is $W = \vec F \cdot \vec d = Fd\cos\theta$. A force at right angles to the motion does no work (the normal force on a level road, the tension in a pendulum string, gravity on a satellite in a circular orbit). For a force that varies,

$$W = \int \vec F \cdot d\vec r,$$

which in one dimension is the area under the $F$–$x$ graph.

**The work–energy theorem.** Using $F = ma = mv\,dv/dx$,

$$W_{net} = \int m v\, dv = \tfrac12 m v^2 - \tfrac12 m u^2 = \Delta K.$$

The work done by **all** forces together equals the change in kinetic energy. This holds always, even with friction, as long as you include every force.

**Power** is the rate of doing work: $P = dW/dt = \vec F \cdot \vec v$. A car engine at fixed power gives less force at higher speed, which is why you change gear.

## Potential energy and conservation

Some forces have a special property: the work they do between two points does not depend on the path. These are **conservative** forces (gravity, the spring force, the electrostatic force). Friction is not: dragging a box the long way round wastes more energy.

For a conservative force we can define **potential energy** $U$ with $W = -\Delta U$, equivalently $F = -dU/dx$:

- gravity near the Earth: $U = mgh$;
- a spring stretched or compressed by $x$: $U = \tfrac12 k x^2$ (the force is $-kx$, Hooke's law).

Then the work–energy theorem becomes **conservation of mechanical energy**:

$$K + U = \text{constant} \quad \text{(only conservative forces doing work)}.$$

With friction, $K_i + U_i = K_f + U_f + (\text{energy turned to heat})$.

### Reading a potential energy curve

The curve $U(x)$ tells you almost everything about one-dimensional motion. Draw a horizontal line at the total energy $E$. The body can only be where $U \le E$, because $K = E - U$ cannot be negative. Where the line meets the curve, the body stops and turns back. Where the curve has a minimum, $F = -dU/dx = 0$ and a small push brings it back: **stable equilibrium**. A maximum is **unstable**.

```figure A potential energy curve. The body can be only where U ≤ E. With energy E₁ it rocks inside the left valley between two turning points; with E₂ it crosses the hump. Minima are stable equilibria, maxima unstable.
<svg viewBox="0 0 560 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="A potential energy curve with two valleys and a hump between them; a low energy line crosses only the left valley, a higher one spans both valleys">
<rect width="560" height="300" fill="#f7f8fe"/>
<g font-family="sans-serif" font-size="13" fill="#1b2160">
<line x1="60" y1="250.0" x2="530" y2="250.0" stroke="#1b2160" stroke-width="1.5"/>
<line x1="60" y1="30" x2="60" y2="250" stroke="#1b2160" stroke-width="1.5"/>
<text x="530" y="286.0" text-anchor="end">x</text>
<text x="60" y="22" text-anchor="start">U(x)</text>
</g>
<polyline points="68.7,32.7 70.9,45.8 73.1,58.4 75.3,70.4 77.5,81.8 79.7,92.8 82.0,103.3 84.2,113.3 86.4,122.8 88.6,131.9 90.8,140.4 93.0,148.6 95.2,156.3 97.4,163.6 99.6,170.5 101.8,177.0 104.0,183.2 106.3,188.9 108.5,194.3 110.7,199.3 112.9,204.0 115.1,208.3 117.3,212.3 119.5,216.0 121.7,219.4 123.9,222.5 126.1,225.3 128.3,227.8 130.5,230.1 132.8,232.1 135.0,233.9 137.2,235.4 139.4,236.7 141.6,237.7 143.8,238.6 146.0,239.2 148.2,239.7 150.4,239.9 152.6,240.0 154.8,239.9 157.1,239.6 159.3,239.2 161.5,238.6 163.7,237.9 165.9,237.0 168.1,236.1 170.3,235.0 172.5,233.7 174.7,232.4 176.9,231.0 179.1,229.4 181.3,227.8 183.6,226.1 185.8,224.3 188.0,222.5 190.2,220.6 192.4,218.6 194.6,216.6 196.8,214.5 199.0,212.4 201.2,210.3 203.4,208.1 205.6,205.9 207.9,203.7 210.1,201.4 212.3,199.2 214.5,196.9 216.7,194.7 218.9,192.4 221.1,190.2 223.3,187.9 225.5,185.7 227.7,183.5 229.9,181.3 232.1,179.1 234.4,177.0 236.6,174.9 238.8,172.8 241.0,170.8 243.2,168.8 245.4,166.9 247.6,165.0 249.8,163.2 252.0,161.4 254.2,159.7 256.4,158.0 258.7,156.4 260.9,154.9 263.1,153.4 265.3,152.0 267.5,150.6 269.7,149.3 271.9,148.1 274.1,147.0 276.3,145.9 278.5,144.9 280.7,144.0 283.0,143.2 285.2,142.4 287.4,141.8 289.6,141.2 291.8,140.6 294.0,140.2 296.2,139.8 298.4,139.5 300.6,139.3 302.8,139.2 305.0,139.1 307.2,139.1 309.5,139.2 311.7,139.4 313.9,139.7 316.1,140.0 318.3,140.4 320.5,140.9 322.7,141.4 324.9,142.0 327.1,142.7 329.3,143.4 331.5,144.2 333.8,145.1 336.0,146.0 338.2,147.0 340.4,148.1 342.6,149.2 344.8,150.3 347.0,151.5 349.2,152.7 351.4,154.0 353.6,155.3 355.8,156.7 358.0,158.1 360.3,159.5 362.5,160.9 364.7,162.4 366.9,163.9 369.1,165.4 371.3,166.9 373.5,168.4 375.7,169.9 377.9,171.4 380.1,172.9 382.3,174.4 384.6,175.9 386.8,177.4 389.0,178.8 391.2,180.2 393.4,181.6 395.6,182.9 397.8,184.1 400.0,185.4 402.2,186.5 404.4,187.6 406.6,188.6 408.8,189.6 411.1,190.5 413.3,191.2 415.5,191.9 417.7,192.5 419.9,193.0 422.1,193.3 424.3,193.6 426.5,193.7 428.7,193.6 430.9,193.4 433.1,193.1 435.4,192.6 437.6,192.0 439.8,191.1 442.0,190.1 444.2,188.9 446.4,187.5 448.6,185.9 450.8,184.1 453.0,182.0 455.2,179.7 457.4,177.2 459.6,174.4 461.9,171.4 464.1,168.1 466.3,164.5 468.5,160.6 470.7,156.5 472.9,152.0 475.1,147.2 477.3,142.1 479.5,136.7 481.7,130.9 483.9,124.7 486.2,118.2 488.4,111.3 490.6,104.0 492.8,96.3 495.0,88.3 497.2,79.7 499.4,70.8 501.6,61.4 503.8,51.6 506.0,41.3 508.2,30.5" fill="none" stroke="#2a3bd1" stroke-width="3" />
<polyline points="89.8,201.1 232.1,201.1" fill="none" stroke="#e8553a" stroke-width="2" stroke-dasharray="6 4"/>
<circle cx="111.5" cy="201.1" r="5" fill="#e8553a"/><circle cx="210.4" cy="201.1" r="5" fill="#e8553a"/>
<text x="300.0" y="264.0" font-family="sans-serif" font-size="13" fill="#e8553a" text-anchor="start" >E₁: trapped between the dots</text>
<polyline points="68.9,103.3 503.8,103.3" fill="none" stroke="#15803d" stroke-width="2" stroke-dasharray="6 4"/>
<text x="295.0" y="95.3" font-family="sans-serif" font-size="13" fill="#15803d" text-anchor="middle" >E₂: passes over the hump</text>
<circle cx="152.4" cy="240.0" r="4" fill="#1b2160"/>
<text x="152.4" y="260.0" font-family="sans-serif" font-size="13" fill="#1b2160" text-anchor="middle" >stable</text>
<circle cx="305.5" cy="139.1" r="4" fill="#1b2160"/>
<text x="305.5" y="127.1" font-family="sans-serif" font-size="13" fill="#1b2160" text-anchor="middle" >unstable</text>
<circle cx="427.1" cy="193.7" r="4" fill="#1b2160"/>
<text x="427.1" y="213.7" font-family="sans-serif" font-size="13" fill="#1b2160" text-anchor="middle" >stable</text>
</svg>
```

### The vertical circle

A stone on a string of length $l$ whirled in a vertical circle is a favourite exam setting because energy and Newton's second law both have to be used.

- At the top, tension and gravity both point to the centre: $T_{top} + mg = mv_{top}^2/l$. The string stays tight only if $T_{top} \ge 0$, so $v_{top} \ge \sqrt{gl}$.
- Energy from top to bottom: $v_{bottom}^2 = v_{top}^2 + 4gl$. So the least speed at the bottom that completes the circle is $\sqrt{5gl}$.
- At the bottom: $T - mg = mv^2/l$. At the minimum speed, $T_{bottom} = 6mg$: the tension is six times the weight, and the difference between bottom and top tension is always $6mg$.

```figure The vertical circle. At the top both forces point to the centre, so the speed can drop to √(gl) before the string goes slack; energy then fixes the bottom speed at √(5gl) or more.
<svg viewBox="0 0 560 320" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="A bob on a string moving in a vertical circle, with tension and weight both pointing down at the top, and tension up and weight down at the bottom">
<rect width="560" height="320" fill="#f7f8fe"/>
<defs><marker id="a1b2160" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#1b2160"/></marker><marker id="a2a3bd1" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#2a3bd1"/></marker><marker id="ae8553a" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#e8553a"/></marker><marker id="a15803d" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#15803d"/></marker><marker id="ab7791f" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#b7791f"/></marker><marker id="a7c3aed" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#7c3aed"/></marker><marker id="a64748b" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#64748b"/></marker></defs>
<circle cx="190" cy="160" r="105" fill="none" stroke="#64748b" stroke-width="2" stroke-dasharray="6 5"/>
<circle cx="190" cy="160" r="4" fill="#1b2160"/>
<line x1="190" y1="160" x2="115.8" y2="85.8" stroke="#1b2160" stroke-width="1.5"/>
<text x="141.2" y="123.2" font-family="sans-serif" font-size="14" fill="#1b2160" text-anchor="start" >l</text>
<circle cx="190" cy="55" r="11" fill="#e8553a"/>
<circle cx="190" cy="265" r="11" fill="#e8553a"/>
<line x1="180.0" y1="65.0" x2="180.0" y2="115.0" stroke="#2a3bd1" stroke-width="2.5" marker-end="url(#a2a3bd1)"/>
<text x="174.0" y="107.0" font-family="sans-serif" font-size="14" fill="#2a3bd1" text-anchor="end" >T</text>
<line x1="200.0" y1="65.0" x2="200.0" y2="125.0" stroke="#1b2160" stroke-width="2.5" marker-end="url(#a1b2160)"/>
<text x="206.0" y="121.0" font-family="sans-serif" font-size="14" fill="#1b2160" text-anchor="start" >mg</text>
<line x1="190.0" y1="253.0" x2="190.0" y2="201.0" stroke="#2a3bd1" stroke-width="2.5" marker-end="url(#a2a3bd1)"/>
<text x="182.0" y="209.0" font-family="sans-serif" font-size="14" fill="#2a3bd1" text-anchor="end" >T</text>
<line x1="190.0" y1="276.0" x2="190.0" y2="310.0" stroke="#1b2160" stroke-width="2.5" marker-end="url(#a1b2160)"/>
<text x="200.0" y="305.0" font-family="sans-serif" font-size="14" fill="#1b2160" text-anchor="start" >mg</text>
<line x1="204.0" y1="55.0" x2="260.0" y2="55.0" stroke="#15803d" stroke-width="2.5" marker-end="url(#a15803d)"/>
<text x="266.0" y="60.0" font-family="sans-serif" font-size="14" fill="#15803d" text-anchor="start" >v_top</text>
<line x1="176.0" y1="265.0" x2="120.0" y2="265.0" stroke="#15803d" stroke-width="2.5" marker-end="url(#a15803d)"/>
<text x="114.0" y="270.0" font-family="sans-serif" font-size="14" fill="#15803d" text-anchor="end" >v_bottom</text>
<text x="330.0" y="62.0" font-family="sans-serif" font-size="14" fill="#1b2160" text-anchor="start" font-weight="bold">Top: T + mg = mv²/l</text>
<text x="330.0" y="84.0" font-family="sans-serif" font-size="14" fill="#1b2160" text-anchor="start" >string tight if T ≥ 0</text>
<text x="330.0" y="106.0" font-family="sans-serif" font-size="14" fill="#1b2160" text-anchor="start" >so v_top ≥ √(gl)</text>
<text x="330.0" y="160.0" font-family="sans-serif" font-size="14" fill="#b7791f" text-anchor="start" >Energy: v_bottom² = v_top² + 4gl</text>
<text x="330.0" y="222.0" font-family="sans-serif" font-size="14" fill="#1b2160" text-anchor="start" font-weight="bold">Bottom: T − mg = mv²/l</text>
<text x="330.0" y="244.0" font-family="sans-serif" font-size="14" fill="#1b2160" text-anchor="start" >least speed √(5gl)</text>
<text x="330.0" y="266.0" font-family="sans-serif" font-size="14" fill="#1b2160" text-anchor="start" >then T = 6mg</text>
</svg>
```

## Momentum, collisions and the centre of mass

The **centre of mass** of a system is the mass-weighted average position, $\vec r_{cm} = \sum m_i \vec r_i / M$. Its great property: it moves as if all the mass were there and all the external forces acted on it, $M\vec a_{cm} = \vec F_{ext}$. An exploding firework's pieces fly apart, but their centre of mass carries on along the original parabola.

In a **collision**, the forces between the bodies are internal and huge but brief, so the total momentum is conserved. Kinetic energy may or may not be.

- **Elastic**: kinetic energy also conserved. In one dimension with B at rest, A (mass $m_1$, speed $u$) and B (mass $m_2$) leave with
  $$v_1 = \frac{m_1 - m_2}{m_1 + m_2}\,u, \qquad v_2 = \frac{2m_1}{m_1 + m_2}\,u.$$
  Equal masses swap velocities, as in Newton's cradle.
- **Perfectly inelastic**: the bodies stick together; the loss of kinetic energy is the largest possible.
- In general the **coefficient of restitution** is $e = \dfrac{\text{speed of separation}}{\text{speed of approach}}$, from $e = 1$ (elastic) to $e = 0$ (stick together).

## Rotation: the same story, turned round

Every straight-line quantity has a rotational twin. Keep this table in your head and the formulas write themselves.

| Straight line | Rotation about a fixed axis |
|---|---|
| displacement $x$ | angle $\theta$ |
| velocity $v$ | angular velocity $\omega$, with $v = \omega r$ |
| acceleration $a$ | angular acceleration $\alpha$, with $a_t = \alpha r$ |
| mass $m$ | moment of inertia $I = \sum m r^2$ |
| force $F$ | torque $\tau = r F \sin\phi$, or $\vec\tau = \vec r \times \vec F$ |
| $F = ma$ | $\tau = I\alpha$ |
| momentum $p = mv$ | angular momentum $L = I\omega$, or $\vec L = \vec r \times \vec p$ |
| $K = \tfrac12 mv^2$ | $K = \tfrac12 I\omega^2$ |
| power $Fv$ | power $\tau\omega$ |

The equations for constant acceleration carry over too: $\omega = \omega_0 + \alpha t$, $\theta = \omega_0 t + \tfrac12\alpha t^2$, $\omega^2 = \omega_0^2 + 2\alpha\theta$.

### Moment of inertia

$I$ measures how hard a body is to spin, and it depends on **where** the mass sits relative to the axis, not just how much there is. Standard results (mass $M$):

| Body | Axis | $I$ |
|---|---|---|
| thin ring, radius $R$ | through centre, perpendicular to plane | $MR^2$ |
| disc or solid cylinder | same | $\tfrac12 MR^2$ |
| hollow sphere | any diameter | $\tfrac23 MR^2$ |
| solid sphere | any diameter | $\tfrac25 MR^2$ |
| thin rod, length $L$ | through centre, perpendicular | $\tfrac1{12} ML^2$ |
| thin rod | through one end, perpendicular | $\tfrac13 ML^2$ |

Two theorems move axes around:

- **Parallel axis:** $I = I_{cm} + Md^2$ for an axis parallel to one through the centre of mass, a distance $d$ away. Check: rod about its end $= \tfrac1{12}ML^2 + M(L/2)^2 = \tfrac13 ML^2$.
- **Perpendicular axis** (flat bodies only): $I_z = I_x + I_y$. A disc about a diameter: $I_x = I_y$ and $I_x + I_y = \tfrac12 MR^2$, so $I_{diameter} = \tfrac14 MR^2$.

We often write $I = Mk^2$, where $k$ is the **radius of gyration**.

### Angular momentum and its conservation

Torque is the rate of change of angular momentum, $\vec\tau = d\vec L/dt$. If no external torque acts, $L = I\omega$ stays constant. A skater pulling in their arms reduces $I$ and spins faster; a diver tucks to somersault faster. Note the kinetic energy $L^2/2I$ **increases**: the muscles do work pulling the arms in.

### Rolling without slipping

A wheel rolling without slipping has its contact point momentarily at rest, so $v_{cm} = \omega R$. Its kinetic energy is translation plus rotation:

$$K = \tfrac12 M v^2 + \tfrac12 I\omega^2 = \tfrac12 M v^2\left(1 + \frac{k^2}{R^2}\right).$$

Rolling down a height $h$, energy gives $v = \sqrt{\dfrac{2gh}{1 + k^2/R^2}}$ and the acceleration on an incline is $a = \dfrac{g\sin\theta}{1 + k^2/R^2}$. Static friction makes the rolling possible but does **no work**, because the contact point does not slide. The smaller $k^2/R^2$, the faster the body: a solid sphere beats a disc, which beats a hollow sphere, which beats a ring, whatever their masses and sizes.

```figure The rolling race, computed from v = √(2gh/(1 + k²/R²)). Mass and radius cancel; only the shape (k²/R²) decides the order. The friction-free sliding block wins because none of its energy goes into spinning.
<svg viewBox="0 0 560 250" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Bar chart of speed at the bottom of a 1.4 metre drop: sliding block 5.24, solid sphere 4.43, disc 4.28, hollow sphere 4.06, ring 3.70 metres per second">
<rect width="560" height="250" fill="#f7f8fe"/>
<rect x="230.0" y="30" width="253.2" height="24" fill="#64748b"/>
<text x="222.0" y="47.0" font-family="sans-serif" font-size="13" fill="#1b2160" text-anchor="end" >block sliding (no friction)</text>
<text x="489.2" y="47.0" font-family="sans-serif" font-size="13" fill="#1b2160" text-anchor="start" >5.24</text>
<rect x="230.0" y="66" width="214.0" height="24" fill="#2a3bd1"/>
<text x="222.0" y="83.0" font-family="sans-serif" font-size="13" fill="#1b2160" text-anchor="end" >solid sphere, k²/R² = 0.4</text>
<text x="450.0" y="83.0" font-family="sans-serif" font-size="13" fill="#1b2160" text-anchor="start" >4.43</text>
<rect x="230.0" y="102" width="206.7" height="24" fill="#15803d"/>
<text x="222.0" y="119.0" font-family="sans-serif" font-size="13" fill="#1b2160" text-anchor="end" >disc, 0.5</text>
<text x="442.7" y="119.0" font-family="sans-serif" font-size="13" fill="#1b2160" text-anchor="start" >4.28</text>
<rect x="230.0" y="138" width="196.1" height="24" fill="#b7791f"/>
<text x="222.0" y="155.0" font-family="sans-serif" font-size="13" fill="#1b2160" text-anchor="end" >hollow sphere, 0.667</text>
<text x="432.1" y="155.0" font-family="sans-serif" font-size="13" fill="#1b2160" text-anchor="start" >4.06</text>
<rect x="230.0" y="174" width="179.0" height="24" fill="#e8553a"/>
<text x="222.0" y="191.0" font-family="sans-serif" font-size="13" fill="#1b2160" text-anchor="end" >ring, 1</text>
<text x="415.0" y="191.0" font-family="sans-serif" font-size="13" fill="#1b2160" text-anchor="start" >3.70</text>
<line x1="230.0" y1="22" x2="230.0" y2="212" stroke="#1b2160"/>
<text x="230.0" y="235.0" font-family="sans-serif" font-size="13" fill="#1b2160" text-anchor="start" >speed at the bottom after a 1.4 m drop (m/s), g = 9.8 m/s²</text>
</svg>
```

## Worked examples

### 1. A spring launcher (easy)

A 0.5 kg block on a smooth floor is pushed against a spring ($k = 200$ N/m), compressing it 10 cm, and released. Its speed when it leaves the spring?

$\tfrac12 kx^2 = \tfrac12 mv^2$, so $v = x\sqrt{k/m} = 0.1 \times \sqrt{400} = $ **2 m/s**.

### 2. Work by a varying force

A force $F = 3x^2$ newtons acts along $x$. How much work does it do from $x = 0$ to $x = 2$ m?

$W = \int_0^2 3x^2\,dx = [x^3]_0^2 = $ **8 J**.

### 3. Completing the loop (NEET favourite)

A 0.2 kg bob on a 1 m string is to go round a vertical circle. Least speed at the bottom, and the tension there? ($g = 10$)

1. $v_{min} = \sqrt{5gl} = \sqrt{50} = $ **7.07 m/s**.
2. $T = mg + mv^2/l = 2 + 0.2 \times 50 = $ **12 N**, which is $6mg$, as expected.

### 4. Two collisions

A 2 kg ball at 6 m/s hits a 1 kg ball at rest, head on.

1. Elastic: $v_1 = \tfrac{1}{3}(6) = $ **2 m/s**, $v_2 = \tfrac43(6) = $ **8 m/s**. Check: momentum $4 + 8 = 12$ ✓; kinetic energy $4 + 32 = 36$ J ✓.
2. Perfectly inelastic: $v = 12/3 = $ **4 m/s**. Kinetic energy falls from 36 J to 24 J, so **12 J** becomes heat and sound (one third of it).

### 5. Moments of inertia by the theorems

(a) A rod of 2 kg, 3 m long, about one end: $\tfrac13 (2)(9) = $ **6 kg m²**.
(b) A disc about a tangent lying in its plane: $I_{diameter} + MR^2 = \tfrac14 MR^2 + MR^2 = $ **$\tfrac54 MR^2$**.

### 6. The spinning skater

A skater spins at 2 rev/s with $I = 4\ \text{kg m}^2$, then pulls in to $I = 1.6\ \text{kg m}^2$. New rate, and what happens to their kinetic energy?

1. $I_1\omega_1 = I_2\omega_2$: $\omega_2 = 4 \times 2/1.6 = $ **5 rev/s**.
2. $K = L^2/2I$ with $L$ fixed, so $K_2/K_1 = I_1/I_2 = $ **2.5**. The extra energy comes from their muscles.

### 7. A falling rod (JEE Advanced classic)

A uniform rod of length $L$, pivoted at one end, is released from the horizontal. Find its angular speed when vertical, and the initial acceleration of its free end.

1. Its centre of mass falls $L/2$: $Mg\dfrac{L}{2} = \dfrac12\left(\dfrac{ML^2}{3}\right)\omega^2$, so **$\omega = \sqrt{3g/L}$**. The free end then moves at $\sqrt{3gL}$, faster than a stone dropped from the same height ($\sqrt{2gL}$).
2. At release, torque about the pivot $= MgL/2 = \tfrac13 ML^2\alpha$, so $\alpha = \dfrac{3g}{2L}$ and the end accelerates at $\alpha L = $ **$\tfrac32 g$**, more than $g$. A coin resting on the far end gets left behind.

### 8. From skidding to rolling (JEE Advanced)

A solid sphere is set sliding at $v_0$ with no spin on a rough floor. Friction slows its sliding and spins it up until it rolls. Final speed?

1. Friction acts at the contact point, so it exerts **no torque about the contact point**: angular momentum about any fixed point on the floor is conserved.
2. Initially $L = Mv_0R$. Finally $L = Mv R + I\omega = MvR + \tfrac25 MR^2 (v/R) = \tfrac75 MvR$.
3. So $v = $ **$\tfrac57 v_0$**, whatever the friction coefficient. Friction decides only how long it takes.

## Shortcuts and traps

- Before you write forces, ask: is energy conserved? If only gravity and springs do work, use energy and skip the vectors.
- The work–energy theorem uses **net** work; the conservation law uses only conservative forces. Don't mix them.
- Work done by static friction on a rolling body is zero; on a block carried by an accelerating conveyor belt it is not zero (the block speeds up). Ask whether the point of contact moves.
- In a collision, momentum is conserved even when kinetic energy is not. Kinetic energy is conserved only in elastic collisions.
- Equal masses, elastic, one at rest: they swap velocities. A heavy ball hitting a light one at rest sends it off at nearly $2u$.
- Moment of inertia depends on the axis. Never quote "$\tfrac12 MR^2$" without saying about which axis.
- The perpendicular axis theorem works only for flat (laminar) bodies.
- For rolling problems, the order sphere > disc > hollow sphere > ring is fixed by $k^2/R^2 = 0.4, 0.5, 0.667, 1$; mass and radius cancel.
- Angular momentum can be conserved about one point and not another. Pick the point where the unknown force has no torque (the pivot, or the contact point).
- The vertical-circle condition is about the string going slack, $T \ge 0$ at the top. For a bead on a rigid ring or a rod, the speed at the top only needs to be $\ge 0$, so $v_{bottom} = \sqrt{4gl}$ is enough.

## Test yourself

<details><summary>1. A 1000 kg car accelerates from rest to 20 m/s in 10 s on a level road, ignoring losses. What average power does the engine deliver?</summary>

Work $= \tfrac12 (1000)(400) = 200$ kJ in 10 s, so **20 kW**.
</details>

<details><summary>2. A ball dropped from 2 m bounces back to 0.5 m. What is the coefficient of restitution?</summary>

Speeds go as $\sqrt{h}$: $e = \sqrt{0.5/2} = $ **0.5**.
</details>

<details><summary>3. A ring and a solid sphere roll down the same incline from rest. What is the ratio of their accelerations?</summary>

$a \propto 1/(1 + k^2/R^2)$: ring $\tfrac12$, sphere $\tfrac57$. Ratio ring to sphere $= \tfrac12 \div \tfrac57 = $ **7 : 10**.
</details>

<details><summary>4. A force of 10 N acts tangentially on the rim of a disc of mass 2 kg and radius 0.5 m, free to turn about its axis. What is its angular acceleration?</summary>

$\tau = 10 \times 0.5 = 5$ N m; $I = \tfrac12 (2)(0.25) = 0.25$ kg m²; $\alpha = $ **20 rad/s²**.
</details>

<details><summary>5. What fraction of a rolling solid cylinder's kinetic energy is rotational?</summary>

$K_{rot}/K = \dfrac{k^2/R^2}{1 + k^2/R^2} = \dfrac{0.5}{1.5} = $ **one third**.
</details>

<details><summary>6. A bullet of 10 g at 500 m/s embeds in a 2 kg wooden block hanging from strings. How high does the block swing? Take g as 10.</summary>

Momentum in the collision: $V = 5/2.01 = 2.49$ m/s. Then energy on the swing: $h = V^2/2g = 6.19/20 \approx$ **0.31 m**. (Energy is not conserved in the collision itself; momentum is.)
</details>

<details><summary>7. A particle moves in a potential U equal to x squared minus 2x (joules, x in metres). Where is its equilibrium, and is it stable?</summary>

$F = -dU/dx = -(2x - 2) = 0$ at **$x = 1$ m**. $d^2U/dx^2 = 2 > 0$, a minimum, so **stable**.
</details>
