---
slug: kinematics-and-newtons-laws
title: Kinematics and Newton's laws of motion
subject: Physics
unit: Mechanics
exams: iit-jee, neet, iit-jam
level: Class 11 to JEE Advanced
summary: Describe any motion with graphs, the equations of constant acceleration, projectiles, relative velocity and circular motion, then explain it with Newton's laws, free-body diagrams, friction and pseudo forces, and solve exam problems step by step.
refs:
  - NCERT Physics Part I, Class 11, Chapters 2 to 5 | https://ncert.nic.in/textbook.php?keph1=0-7
  - OpenStax University Physics Volume 1, Chapters 3 to 6 | https://openstax.org/details/books/university-physics-volume-1
  - MIT OpenCourseWare 8.01: Classical Mechanics | https://ocw.mit.edu/courses/8-01sc-classical-mechanics-fall-2016/
  - Wikipedia: Newton's laws of motion | https://en.wikipedia.org/wiki/Newton%27s_laws_of_motion
sims:
  - cannon | Projectile motion in 3D
  - vectors | Adding vectors in 3D
---

## A coin dropped in a moving train

You sit in a train running smoothly at 20 m/s and drop a coin. It lands at your feet, exactly as it would at home. Someone on the platform sees something different: the coin moves forward at 20 m/s while it falls, so it traces a curve, a parabola. Both of you are right. Motion is always described *from somewhere*, and the coin's sideways and downward motions happen independently of each other.

That one observation holds most of this lesson:

- **Kinematics** describes motion (where, how fast, how fast the speed changes) without asking why.
- The horizontal and vertical parts of a motion can be treated **separately**.
- **Newton's laws** then explain motion: a body keeps its velocity unless a net force acts, and the force decides the acceleration. The coin keeps its forward 20 m/s because nothing pushes it backwards; it speeds up downwards because gravity pulls it.

We first build the language of motion, then the laws, then solve problems up to JEE Advanced level. Take $g = 9.8\ \text{m/s}^2$ unless a problem says $10$ (JEE problems usually do).

## Position, velocity and acceleration

Pick an origin and a direction. **Displacement** is the change in position, a vector; **distance** is the length of the path, a scalar. Run once round a 400 m track and your distance is 400 m but your displacement is zero.

- Average velocity $= \dfrac{\Delta x}{\Delta t}$; instantaneous velocity $v = \dfrac{dx}{dt}$, the slope of the $x$–$t$ graph.
- Acceleration $a = \dfrac{dv}{dt} = \dfrac{d^2x}{dt^2}$, the slope of the $v$–$t$ graph.
- Going backwards: displacement is the **area under the $v$–$t$ graph** (area below the axis counts negative), and the change in velocity is the area under the $a$–$t$ graph.

A useful extra form, when acceleration is given as a function of position:

$$a = \frac{dv}{dt} = \frac{dv}{dx}\frac{dx}{dt} = v\,\frac{dv}{dx}.$$

### The equations for constant acceleration

If $a$ is constant, the $v$–$t$ graph is a straight line from $u$ at $t=0$ to $v$ at time $t$. Its slope gives the first equation, and its area (a trapezium) gives the second.

```figure The slope of the v–t line is the acceleration; the area under it is the displacement. Split the area into a rectangle (ut) and a triangle (½at²) and you have s = ut + ½at².
<svg viewBox="0 0 560 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Velocity-time graph rising in a straight line from u equals 4 to v equals 16 metres per second over 6 seconds, with the trapezium under it shaded">
<rect width="560" height="280" fill="#f7f8fe"/>
<defs><marker id="a1b2160" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#1b2160"/></marker><marker id="a2a3bd1" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#2a3bd1"/></marker><marker id="ae8553a" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#e8553a"/></marker><marker id="a15803d" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#15803d"/></marker><marker id="ab7791f" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#b7791f"/></marker><marker id="a7c3aed" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#7c3aed"/></marker><marker id="a64748b" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#64748b"/></marker></defs>
<polygon points="70.0,230.0 70.0,190.0 438.57142857142856,70.0 438.57142857142856,230.0" fill="#dfe5ff"/>
<line x1="70.0" y1="190.0" x2="438.57142857142856" y2="190.0" stroke="#64748b" stroke-dasharray="5 4"/>
<g font-family="sans-serif" font-size="13" fill="#1b2160">
<line x1="70" y1="230.0" x2="500" y2="230.0" stroke="#1b2160" stroke-width="1.5"/>
<line x1="70" y1="30" x2="70" y2="230" stroke="#1b2160" stroke-width="1.5"/>
<line x1="70.0" y1="230.0" x2="70.0" y2="235.0" stroke="#1b2160"/><text x="70.0" y="249.0" text-anchor="middle">0</text>
<line x1="131.4" y1="230.0" x2="131.4" y2="235.0" stroke="#1b2160"/><text x="131.4" y="249.0" text-anchor="middle">1</text>
<line x1="192.9" y1="230.0" x2="192.9" y2="235.0" stroke="#1b2160"/><text x="192.9" y="249.0" text-anchor="middle">2</text>
<line x1="254.3" y1="230.0" x2="254.3" y2="235.0" stroke="#1b2160"/><text x="254.3" y="249.0" text-anchor="middle">3</text>
<line x1="315.7" y1="230.0" x2="315.7" y2="235.0" stroke="#1b2160"/><text x="315.7" y="249.0" text-anchor="middle">4</text>
<line x1="377.1" y1="230.0" x2="377.1" y2="235.0" stroke="#1b2160"/><text x="377.1" y="249.0" text-anchor="middle">5</text>
<line x1="438.6" y1="230.0" x2="438.6" y2="235.0" stroke="#1b2160"/><text x="438.6" y="249.0" text-anchor="middle">6</text>
<line x1="65" y1="230.0" x2="70" y2="230.0" stroke="#1b2160"/><text x="62" y="234.0" text-anchor="end">0</text>
<line x1="65" y1="190.0" x2="70" y2="190.0" stroke="#1b2160"/><text x="62" y="194.0" text-anchor="end">4</text>
<line x1="65" y1="150.0" x2="70" y2="150.0" stroke="#1b2160"/><text x="62" y="154.0" text-anchor="end">8</text>
<line x1="65" y1="110.0" x2="70" y2="110.0" stroke="#1b2160"/><text x="62" y="114.0" text-anchor="end">12</text>
<line x1="65" y1="70.0" x2="70" y2="70.0" stroke="#1b2160"/><text x="62" y="74.0" text-anchor="end">16</text>
<text x="500" y="266.0" text-anchor="end">t (s)</text>
<text x="70" y="22" text-anchor="start">v (m/s)</text>
</g>
<polyline points="70.0,190.0 438.6,70.0" fill="none" stroke="#2a3bd1" stroke-width="3" />
<line x1="438.57142857142856" y1="190.0" x2="438.57142857142856" y2="70.0" stroke="#e8553a" stroke-width="2"/>
<text x="446.6" y="134.0" font-family="sans-serif" font-size="13" fill="#e8553a" text-anchor="start" >at = 12</text>
<text x="254.3" y="214.0" font-family="sans-serif" font-size="13" fill="#1b2160" text-anchor="middle" >ut = 24 m</text>
<text x="321.9" y="156.0" font-family="sans-serif" font-size="13" fill="#1b2160" text-anchor="middle" >½at² = 36 m</text>
<text x="205.1" y="95.0" font-family="sans-serif" font-size="13" fill="#2a3bd1" text-anchor="middle" >slope = a = 2 m/s²</text>
<text x="446.6" y="74.0" font-family="sans-serif" font-size="13" fill="#1b2160" text-anchor="start" >v = 16</text>
<text x="82.3" y="45.0" font-family="sans-serif" font-size="14" fill="#15803d" text-anchor="start" font-weight="bold">area under line = s = 60 m</text>
</svg>
```

$$v = u + at, \qquad s = ut + \tfrac12 at^2, \qquad v^2 = u^2 + 2as, \qquad s = \frac{u+v}{2}\,t.$$

The third comes from eliminating $t$ between the first two. One more, for the distance covered in the $n$th second alone: $s_n = u + \tfrac{a}{2}(2n-1)$.

> These four equations hold **only** when acceleration is constant. If $a$ depends on time, speed or position, go back to calculus.

**Free fall** is the commonest case: take up as positive and $a = -g$. A ball thrown up at speed $u$ rises for $u/g$ seconds to a height $u^2/2g$, and comes back to the thrower's hand at speed $u$ after $2u/g$ seconds.

## Motion in a plane: projectiles, relative velocity, circles

### Projectiles

Throw something at speed $u$ at angle $\theta$ above the horizontal, ignore air resistance, and split it up:

- horizontally: no force, so $u_x = u\cos\theta$ stays constant and $x = u\cos\theta\, t$;
- vertically: $u_y = u\sin\theta$, acceleration $-g$, so $y = u\sin\theta\, t - \tfrac12 g t^2$.

Eliminating $t$ gives the path, a parabola:

$$y = x\tan\theta - \frac{g x^2}{2u^2\cos^2\theta}.$$

From the vertical motion alone, on level ground:

$$T = \frac{2u\sin\theta}{g}, \qquad H = \frac{u^2\sin^2\theta}{2g}, \qquad R = \frac{u^2\sin 2\theta}{g}.$$

The range is largest at $\theta = 45^\circ$, where $R_{max} = u^2/g$, and angles $\theta$ and $90^\circ - \theta$ give the **same range** because $\sin 2\theta = \sin(180^\circ - 2\theta)$.

```figure Projectiles launched at 20 m/s, computed from y = x tan θ − gx²/(2u²cos²θ). The 45° throw goes furthest (40 m); pairs of angles adding to 90° land together.
<svg viewBox="0 0 560 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Five trajectories thrown at 20 metres per second at 15, 30, 45, 60 and 75 degrees; 45 degrees goes furthest, and 15 with 75 and 30 with 60 land at the same points">
<rect width="560" height="300" fill="#f7f8fe"/>
<g font-family="sans-serif" font-size="13" fill="#1b2160">
<line x1="60" y1="250.0" x2="520" y2="250.0" stroke="#1b2160" stroke-width="1.5"/>
<line x1="60" y1="30" x2="60" y2="250" stroke="#1b2160" stroke-width="1.5"/>
<line x1="60.0" y1="250.0" x2="60.0" y2="255.0" stroke="#1b2160"/><text x="60.0" y="269.0" text-anchor="middle">0</text>
<line x1="169.5" y1="250.0" x2="169.5" y2="255.0" stroke="#1b2160"/><text x="169.5" y="269.0" text-anchor="middle">10</text>
<line x1="279.0" y1="250.0" x2="279.0" y2="255.0" stroke="#1b2160"/><text x="279.0" y="269.0" text-anchor="middle">20</text>
<line x1="388.6" y1="250.0" x2="388.6" y2="255.0" stroke="#1b2160"/><text x="388.6" y="269.0" text-anchor="middle">30</text>
<line x1="498.1" y1="250.0" x2="498.1" y2="255.0" stroke="#1b2160"/><text x="498.1" y="269.0" text-anchor="middle">40</text>
<line x1="55" y1="250.0" x2="60" y2="250.0" stroke="#1b2160"/><text x="52" y="254.0" text-anchor="end">0</text>
<line x1="55" y1="195.0" x2="60" y2="195.0" stroke="#1b2160"/><text x="52" y="199.0" text-anchor="end">5</text>
<line x1="55" y1="140.0" x2="60" y2="140.0" stroke="#1b2160"/><text x="52" y="144.0" text-anchor="end">10</text>
<line x1="55" y1="85.0" x2="60" y2="85.0" stroke="#1b2160"/><text x="52" y="89.0" text-anchor="end">15</text>
<line x1="55" y1="30.0" x2="60" y2="30.0" stroke="#1b2160"/><text x="52" y="34.0" text-anchor="end">20</text>
<text x="520" y="286.0" text-anchor="end">x (m)</text>
<text x="60" y="22" text-anchor="start">y (m)</text>
</g>
<polyline points="60.0,250.0 63.7,249.0 67.4,248.1 71.1,247.2 74.9,246.3 78.6,245.4 82.3,244.6 86.0,243.8 89.7,243.1 93.4,242.4 97.1,241.7 100.8,241.1 104.6,240.4 108.3,239.9 112.0,239.3 115.7,238.8 119.4,238.3 123.1,237.9 126.8,237.5 130.5,237.1 134.3,236.8 138.0,236.5 141.7,236.2 145.4,236.0 149.1,235.8 152.8,235.6 156.5,235.5 160.2,235.4 164.0,235.3 167.7,235.3 171.4,235.3 175.1,235.3 178.8,235.4 182.5,235.5 186.2,235.6 189.9,235.8 193.7,236.0 197.4,236.2 201.1,236.5 204.8,236.8 208.5,237.1 212.2,237.5 215.9,237.9 219.6,238.3 223.4,238.8 227.1,239.3 230.8,239.9 234.5,240.4 238.2,241.1 241.9,241.7 245.6,242.4 249.3,243.1 253.1,243.8 256.8,244.6 260.5,245.4 264.2,246.3 267.9,247.2 271.6,248.1 275.3,249.0 279.0,250.0" fill="none" stroke="#b7791f" stroke-width="2.5" />
<text x="169.5" y="223.6" font-family="sans-serif" font-size="13" fill="#b7791f" text-anchor="middle" font-weight="bold">15°</text>
<polyline points="60.0,250.0 66.4,246.3 72.9,242.8 79.3,239.4 85.7,236.1 92.2,232.9 98.6,229.9 105.0,227.0 111.4,224.2 117.9,221.6 124.3,219.0 130.7,216.6 137.2,214.4 143.6,212.2 150.0,210.2 156.5,208.3 162.9,206.5 169.3,204.9 175.7,203.4 182.2,202.0 188.6,200.7 195.0,199.6 201.5,198.6 207.9,197.7 214.3,196.9 220.8,196.3 227.2,195.8 233.6,195.4 240.1,195.1 246.5,195.0 252.9,195.0 259.3,195.1 265.8,195.4 272.2,195.8 278.6,196.3 285.1,196.9 291.5,197.7 297.9,198.6 304.4,199.6 310.8,200.7 317.2,202.0 323.7,203.4 330.1,204.9 336.5,206.5 342.9,208.3 349.4,210.2 355.8,212.2 362.2,214.4 368.7,216.6 375.1,219.0 381.5,221.6 388.0,224.2 394.4,227.0 400.8,229.9 407.2,232.9 413.7,236.1 420.1,239.4 426.5,242.8 433.0,246.3 439.4,250.0" fill="none" stroke="#15803d" stroke-width="2.5" />
<text x="235.2" y="177.4" font-family="sans-serif" font-size="13" fill="#15803d" text-anchor="middle" font-weight="bold">30°</text>
<polyline points="60.0,250.0 67.4,242.7 74.9,235.6 82.3,228.8 89.7,222.2 97.1,215.9 104.6,209.8 112.0,204.0 119.4,198.4 126.8,193.1 134.3,188.1 141.7,183.3 149.1,178.7 156.5,174.4 164.0,170.4 171.4,166.6 178.8,163.0 186.2,159.8 193.7,156.7 201.1,153.9 208.5,151.4 215.9,149.1 223.4,147.1 230.8,145.3 238.2,143.8 245.6,142.6 253.1,141.5 260.5,140.8 267.9,140.3 275.3,140.0 282.8,140.0 290.2,140.3 297.6,140.8 305.0,141.5 312.5,142.6 319.9,143.8 327.3,145.3 334.7,147.1 342.2,149.1 349.6,151.4 357.0,153.9 364.4,156.7 371.9,159.8 379.3,163.0 386.7,166.6 394.1,170.4 401.6,174.4 409.0,178.7 416.4,183.3 423.8,188.1 431.3,193.1 438.7,198.4 446.1,204.0 453.5,209.8 461.0,215.9 468.4,222.2 475.8,228.8 483.2,235.6 490.7,242.7 498.1,250.0" fill="none" stroke="#e8553a" stroke-width="2.5" />
<text x="279.0" y="122.4" font-family="sans-serif" font-size="13" fill="#e8553a" text-anchor="middle" font-weight="bold">45°</text>
<polyline points="60.0,250.0 66.4,239.0 72.9,228.4 79.3,218.1 85.7,208.3 92.2,198.8 98.6,189.7 105.0,181.0 111.4,172.6 117.9,164.7 124.3,157.1 130.7,149.9 137.2,143.1 143.6,136.6 150.0,130.6 156.5,124.9 162.9,119.6 169.3,114.6 175.7,110.1 182.2,105.9 188.6,102.1 195.0,98.7 201.5,95.7 207.9,93.0 214.3,90.7 220.8,88.8 227.2,87.3 233.6,86.2 240.1,85.4 246.5,85.0 252.9,85.0 259.3,85.4 265.8,86.2 272.2,87.3 278.6,88.8 285.1,90.7 291.5,93.0 297.9,95.7 304.4,98.7 310.8,102.1 317.2,105.9 323.7,110.1 330.1,114.6 336.5,119.6 342.9,124.9 349.4,130.6 355.8,136.6 362.2,143.1 368.7,149.9 375.1,157.1 381.5,164.7 388.0,172.6 394.4,181.0 400.8,189.7 407.2,198.8 413.7,208.3 420.1,218.1 426.5,228.4 433.0,239.0 439.4,250.0" fill="none" stroke="#2a3bd1" stroke-width="2.5" />
<text x="249.5" y="70.7" font-family="sans-serif" font-size="13" fill="#2a3bd1" text-anchor="middle" font-weight="bold">60°</text>
<polyline points="60.0,250.0 63.7,236.3 67.4,223.1 71.1,210.4 74.9,198.1 78.6,186.3 82.3,175.0 86.0,164.1 89.7,153.8 93.4,143.9 97.1,134.4 100.8,125.5 104.6,117.0 108.3,109.0 112.0,101.4 115.7,94.3 119.4,87.7 123.1,81.6 126.8,75.9 130.5,70.7 134.3,66.0 138.0,61.8 141.7,58.0 145.4,54.7 149.1,51.9 152.8,49.5 156.5,47.6 160.2,46.2 164.0,45.3 167.7,44.8 171.4,44.8 175.1,45.3 178.8,46.2 182.5,47.6 186.2,49.5 189.9,51.9 193.7,54.7 197.4,58.0 201.1,61.8 204.8,66.0 208.5,70.7 212.2,75.9 215.9,81.6 219.6,87.7 223.4,94.3 227.1,101.4 230.8,109.0 234.5,117.0 238.2,125.5 241.9,134.4 245.6,143.9 249.3,153.8 253.1,164.1 256.8,175.0 260.5,186.3 264.2,198.1 267.9,210.4 271.6,223.1 275.3,236.3 279.0,250.0" fill="none" stroke="#7c3aed" stroke-width="2.5" />
<text x="172.8" y="34.4" font-family="sans-serif" font-size="13" fill="#7c3aed" text-anchor="middle" font-weight="bold">75°</text>
<text x="515.0" y="96.0" font-family="sans-serif" font-size="13" fill="#1b2160" text-anchor="end" >ranges: 20 m, 34.6 m, 40 m</text>
<text x="515.0" y="74.0" font-family="sans-serif" font-size="13" fill="#1b2160" text-anchor="end" >u = 20 m/s, g = 10 m/s²</text>
</svg>
```

### Relative velocity

The velocity of A as seen by B is $\vec v_{AB} = \vec v_A - \vec v_B$. Two cars both doing 60 km/h in the same direction see each other at rest; head-on, each sees the other at 120 km/h. Rain falling straight down looks slanted to a person who walks, because the person subtracts their own velocity. River problems use the same rule: the boat's velocity over the ground is its velocity relative to the water plus the water's velocity.

### Uniform circular motion

Moving round a circle of radius $r$ at constant speed $v$, the direction keeps changing, so there **is** an acceleration, pointing to the centre:

$$a_c = \frac{v^2}{r} = \omega^2 r, \qquad v = \omega r.$$

If the speed also changes, there is a tangential part $dv/dt$ as well, and the total acceleration is $\sqrt{a_c^2 + a_t^2}$.

## Newton's three laws

1. **First law (inertia).** A body stays at rest or in uniform straight-line motion unless a net external force acts on it. This also defines an **inertial frame**: one in which the first law holds. The ground is very nearly one; an accelerating car is not.
2. **Second law.** The net force equals the rate of change of momentum, $\vec F = \dfrac{d\vec p}{dt}$; for constant mass, $\vec F = m\vec a$. The force on a body is the *cause*, its acceleration the *effect*, and they point the same way.
3. **Third law.** If A pushes B, B pushes A with a force equal in size and opposite in direction. The two forces act on **different bodies**, so they never cancel each other in one body's equation.

**Momentum and impulse.** Integrating the second law over a short time gives impulse $= \int F\,dt = \Delta p$. A cricketer pulls the hands back while catching to stretch the time and so lower the force. When no external force acts on a system, its total momentum is **conserved**: a gun recoils, an exploding shell's pieces move so their momenta add to the shell's.

### Free-body diagrams: the method that solves everything

1. Pick one body. Draw only it.
2. Draw every force **on** it: weight $mg$ downwards, normal reaction perpendicular to each surface it touches, tension along each string pulling away, friction along the surface, any applied force.
3. Choose axes, usually along and perpendicular to the acceleration.
4. Write $\sum F = ma$ for each axis, and for each body.
5. Add constraint equations (a string of fixed length links accelerations) and solve.

```figure A free-body diagram for a block on a rough incline. Resolve the weight along the slope (mg sin θ, pulling it down) and across it (mg cos θ, balanced by N). Friction acts up the slope while the block slides down.
<svg viewBox="0 0 560 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Free-body diagram of a block on a 30 degree incline: weight straight down, its two components along and across the slope, normal reaction out of the surface, friction up the slope">
<rect width="560" height="300" fill="#f7f8fe"/>
<defs><marker id="a1b2160" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#1b2160"/></marker><marker id="a2a3bd1" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#2a3bd1"/></marker><marker id="ae8553a" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#e8553a"/></marker><marker id="a15803d" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#15803d"/></marker><marker id="ab7791f" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#b7791f"/></marker><marker id="a7c3aed" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#7c3aed"/></marker><marker id="a64748b" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#64748b"/></marker></defs>
<polygon points="60,270 500,270 500,16.0" fill="#e2e8f0" stroke="#64748b" stroke-width="2"/>
<text x="130.0" y="258.0" font-family="sans-serif" font-size="14" fill="#1b2160" text-anchor="start" >30°</text>
<polygon points="211.6,182.5 280.8,142.5 252.8,94.0 183.6,134.0" fill="#ffd7cc" stroke="#e8553a" stroke-width="2"/>
<line x1="232.2" y1="138.3" x2="232.2" y2="268.3" stroke="#1b2160" stroke-width="3" marker-end="url(#a1b2160)"/>
<text x="240.2" y="250.3" font-family="sans-serif" font-size="15" fill="#1b2160" text-anchor="start" font-weight="bold">mg</text>
<line x1="232.2" y1="138.3" x2="192.2" y2="69.0" stroke="#2a3bd1" stroke-width="3" marker-end="url(#a2a3bd1)"/>
<text x="182.2" y="63.0" font-family="sans-serif" font-size="15" fill="#2a3bd1" text-anchor="end" font-weight="bold">N</text>
<line x1="280.8" y1="142.5" x2="350.1" y2="102.5" stroke="#15803d" stroke-width="3" marker-end="url(#a15803d)"/>
<text x="356.1" y="106.5" font-family="sans-serif" font-size="14" fill="#15803d" text-anchor="start" >f (friction)</text>
<line x1="232.2" y1="138.3" x2="175.9" y2="170.8" stroke="#b7791f" stroke-width="2" marker-end="url(#ab7791f)" stroke-dasharray="6 4"/>
<text x="169.9" y="186.8" font-family="sans-serif" font-size="14" fill="#b7791f" text-anchor="end" >mg sin θ</text>
<line x1="232.2" y1="138.3" x2="288.5" y2="235.8" stroke="#7c3aed" stroke-width="2" marker-end="url(#a7c3aed)" stroke-dasharray="6 4"/>
<text x="296.5" y="249.8" font-family="sans-serif" font-size="14" fill="#7c3aed" text-anchor="start" >mg cos θ</text>
<text x="20.0" y="26.0" font-family="sans-serif" font-size="14" fill="#1b2160" text-anchor="start" >Along the slope: mg sin θ − f = ma</text>
<text x="20.0" y="46.0" font-family="sans-serif" font-size="14" fill="#1b2160" text-anchor="start" >Across it: N = mg cos θ</text>
</svg>
```

### Friction

Friction opposes *relative* sliding between surfaces.

- **Static friction** adjusts itself to whatever is needed, up to a limit: $f_s \le \mu_s N$.
- **Kinetic friction** acts once sliding starts: $f_k = \mu_k N$, and usually $\mu_k < \mu_s$.
- A block on a rough incline just starts to slide when $\tan\theta = \mu_s$; this angle is the **angle of repose**.

### Circular motion needs a force

Something must supply the centripetal force $mv^2/r$: tension for a stone on a string, friction for a car on a flat curve ($v_{max} = \sqrt{\mu_s r g}$), gravity for a satellite. On a road banked at angle $\theta$, the normal reaction itself leans inwards. With no friction the safe speed is $v_0 = \sqrt{rg\tan\theta}$; with friction coefficient $\mu$ the largest speed is

$$v_{max} = \sqrt{\frac{rg(\mu + \tan\theta)}{1 - \mu\tan\theta}}.$$

### Non-inertial frames and pseudo forces

NCERT works in inertial frames, but JEE and JAM problems often get easier from inside an accelerating frame. If your frame accelerates at $\vec a_0$, pretend every body of mass $m$ feels an extra force $-m\vec a_0$, the **pseudo force**, and then use Newton's laws as usual. In a rotating frame the pseudo force is the centrifugal force $m\omega^2 r$ outwards (plus the Coriolis force on moving bodies, which JEE rarely needs). Pseudo forces have no third-law partner; they are a bookkeeping device for the frame's own acceleration.

**Variable mass (JAM level).** A rocket throws out gas at speed $v_{rel}$ relative to itself. Applying $F = dp/dt$ to rocket plus gas with no outside force gives $m\,dv = -v_{rel}\,dm$, and integrating, $v - v_0 = v_{rel}\ln(m_0/m)$.

## Worked examples, easy to JEE Advanced

### 1. Stopping distance (easy)

A car at 72 km/h, a driver with a reaction time of 0.5 s, brakes giving $5\ \text{m/s}^2$. How far does it travel before stopping?

1. $72$ km/h $= 20$ m/s. During the reaction time it moves $20 \times 0.5 = 10$ m.
2. Braking: $0 = 20^2 - 2(5)s$, so $s = 400/10 = 40$ m.
3. Total **50 m**. Double the speed and the braking part becomes four times as long: speed counts as its square.

### 2. A projectile from a rooftop (NEET/JEE Main)

A ball is thrown at 20 m/s at $30^\circ$ above the horizontal from a roof 15 m high. Where does it land? ($g = 10$)

1. Vertical, up positive: $-15 = 10t - 5t^2$, so $t^2 - 2t - 3 = 0$, $(t-3)(t+1) = 0$, $t = 3$ s.
2. Horizontal: $x = 20\cos 30^\circ \times 3 = 17.32 \times 3 = $ **52.0 m** from the foot of the building.

### 3. The Atwood machine

Masses of 3 kg and 2 kg hang over a light frictionless pulley. Find the acceleration and the tension. ($g = 10$)

1. The 3 kg mass goes down with acceleration $a$; the 2 kg goes up with the same $a$ (one string).
2. $3g - T = 3a$ and $T - 2g = 2a$. Adding: $g = 5a$, so $a = $ **2 m/s²**.
3. $T = 2(10 + 2) = $ **24 N**. In general $a = \dfrac{(m_1 - m_2)g}{m_1 + m_2}$ and $T = \dfrac{2m_1 m_2 g}{m_1 + m_2}$. Notice $T$ lies between the two weights (20 N and 30 N), as it must.

### 4. A block on a rough incline

A 2 kg block sits on a $30^\circ$ incline with $\mu_s = 0.4$, $\mu_k = 0.3$. Does it slide? If so, with what acceleration? What force along the incline pushes it up at constant speed? ($g = 10$)

1. Slides if $\tan 30^\circ = 0.577 > \mu_s = 0.4$: **yes**.
2. Along the slope: $mg\sin\theta - \mu_k mg\cos\theta = ma$, so $a = 10(0.5 - 0.3 \times 0.866) = $ **2.40 m/s²**.
3. Pushing up at constant speed, friction now points down the slope: $F = mg(\sin\theta + \mu_k\cos\theta) = 20(0.5 + 0.260) = $ **15.2 N**.

### 5. Weight in a lift

A 60 kg person stands on a weighing scale in a lift. What does the scale read when the lift accelerates up at $2\ \text{m/s}^2$, down at $2\ \text{m/s}^2$, and when its cable snaps? ($g = 10$)

The scale reads the normal force $N$. Up positive, $N - mg = ma$:

- up: $N = 60(12) = $ **720 N**;
- down: $N = 60(8) = $ **480 N**;
- free fall, $a = -g$: $N = $ **0**. The person is weightless, not because gravity stopped but because scale and person fall together.

### 6. A banked curve

A curve of radius 100 m is banked at $15^\circ$ and $\mu_s = 0.2$. Find the speed needing no friction and the largest safe speed. ($g = 10$)

1. $v_0 = \sqrt{100 \times 10 \times \tan 15^\circ} = \sqrt{268} = $ **16.4 m/s** (about 59 km/h).
2. $v_{max} = \sqrt{\dfrac{1000(0.2 + 0.268)}{1 - 0.2 \times 0.268}} = $ **22.2 m/s** (about 80 km/h).

### 7. Crossing a river (JEE Main)

A river 120 m wide flows at 3 m/s; a boat moves at 5 m/s relative to the water.

1. **Quickest crossing:** point straight across. Time $= 120/5 = $ **24 s**; meanwhile the water carries it $3 \times 24 = $ **72 m** downstream.
2. **Straight across (no drift):** head upstream at angle $\alpha$ to the perpendicular with $5\sin\alpha = 3$, so $\sin\alpha = 0.6$. The across-speed is $5\cos\alpha = 4$ m/s and the time is $120/4 = $ **30 s**.
3. If the boat were slower than the river, no heading could avoid drift; the least drift is then found by heading at $\sin\alpha = v_{boat}/v_{river}$ upstream of the across direction.

### 8. A block that rides a wedge (JEE Advanced style)

A smooth wedge of angle $\theta$ is pushed horizontally with acceleration $a_0$. For what $a_0$ does a block on its face stay at rest relative to the wedge?

1. Work in the wedge's frame. On the block: $mg$ down, $N$ perpendicular to the face, and the pseudo force $ma_0$ backwards (opposite to $a_0$).
2. Nothing moves in this frame, so the components along the face balance: $ma_0\cos\theta = mg\sin\theta$.
3. **$a_0 = g\tan\theta$**. For $\theta = 37^\circ$ that is $7.5\ \text{m/s}^2$ with $g = 10$. Push harder and the block climbs; push more gently and it slides down.

### 9. Speed that decays with velocity (JAM style)

A particle moving at $v_0$ meets a resistance giving $a = -kv$. How far does it go?

1. Use $a = v\,dv/dx$: $v\,\dfrac{dv}{dx} = -kv$, so $\dfrac{dv}{dx} = -k$.
2. $v = v_0 - kx$, which reaches zero at $x = $ **$v_0/k$**. It never stops in finite time (since $v = v_0 e^{-kt}$), yet it covers only a finite distance.

## Shortcuts and traps

- **Pick the sign convention once** and keep it. Most free-fall mistakes are a lost minus sign.
- For a body dropped from rest, distances in successive equal seconds go as $1 : 3 : 5 : 7 \dots$ (Galileo's odd numbers).
- A projectile's speed is least at the top, $u\cos\theta$, never zero unless it was thrown straight up. Its acceleration is $g$ downwards **everywhere**, including the top.
- Dividing $R$ by $H$ gives $R = 4H\cot\theta$, so at $45^\circ$ the range is exactly four times the greatest height. Derive such relations in ten seconds rather than memorising them.
- Static friction is **not** always $\mu_s N$; it is only as large as needed. Pull a 10 kg box with 20 N when $\mu_s N = 40$ N, and friction is 20 N.
- Normal reaction is not always $mg$: on an incline it is $mg\cos\theta$, in a lift $m(g+a)$, and pulling a box with a rope tilted up reduces it.
- An action and its reaction act on different bodies. The book on a table: its weight and the normal force are **not** an action–reaction pair (both act on the book).
- In pulley problems, write the string-length constraint; a movable pulley halves the acceleration of the hanging block compared with the free end.
- Use pseudo forces only in an accelerating frame, and then on *every* body you analyse in that frame.
- The equations of constant acceleration fail for $a = -kv$, springs, or anything with changing force.

## Test yourself

<details><summary>1. A stone is dropped from a cliff and hits the ground after 4 s. How high is the cliff, and how fast is it moving at impact? Take g as 10.</summary>

$h = \tfrac12 (10)(16) = $ **80 m**, $v = 10 \times 4 = $ **40 m/s**.
</details>

<details><summary>2. Two projectiles are launched at the same speed at 20 and 70 degrees. Compare their ranges and their times of flight.</summary>

Same range, because $\sin 40^\circ = \sin 140^\circ$. Times differ: $T \propto \sin\theta$, so $T_{70}/T_{20} = \sin 70^\circ/\sin 20^\circ \approx$ **2.75**. The higher throw stays up longer.
</details>

<details><summary>3. A 5 kg box rests on a floor with static friction coefficient 0.5. A horizontal 15 N push is applied. What is the friction force? Take g as 10.</summary>

Limiting friction is $0.5 \times 50 = 25$ N, more than 15 N, so the box stays put and friction is **15 N**, just enough to balance the push.
</details>

<details><summary>4. A stone of mass 0.2 kg is whirled in a horizontal circle of radius 0.5 m at 2 revolutions per second on a string. What is the tension? Ignore gravity.</summary>

$\omega = 2\pi \times 2 = 4\pi$ rad/s; $T = m\omega^2 r = 0.2 \times 16\pi^2 \times 0.5 \approx$ **15.8 N**.
</details>

<details><summary>5. Rain falls vertically at 4 m/s. A person walks at 3 m/s. At what angle to the vertical should they hold their umbrella, and how fast does the rain hit them?</summary>

Relative to the walker, the rain has 4 m/s down and 3 m/s coming towards them. Speed **5 m/s**, at $\tan^{-1}(3/4) \approx$ **37°** from the vertical, tilted forwards (in the direction of walking).
</details>

<details><summary>6. A ball of mass 0.15 kg moving at 20 m/s is hit straight back at 30 m/s. The bat is in contact for 0.01 s. Find the average force.</summary>

$\Delta p = 0.15(30 - (-20)) = 7.5$ kg m/s; $F = 7.5/0.01 = $ **750 N**, towards the direction the ball leaves.
</details>

<details><summary>7. A pendulum hangs from the roof of a car that accelerates at a. At what angle to the vertical does it settle?</summary>

In the car's frame: tension, $mg$ down and $ma$ backwards balance. So $\tan\phi = a/g$, the bob leaning **backwards** at $\phi = \tan^{-1}(a/g)$.
</details>
