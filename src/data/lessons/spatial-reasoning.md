---
slug: spatial-reasoning
title: Spatial reasoning: folding, rotation, cubes and patterns
subject: Logical reasoning
unit: Aptitude
exams: gate
level: Beginner to exam level
summary: Solve GATE's picture questions by rules instead of imagination: punched and unfolded paper, mirror images and rotations, cube nets and dice, painted cubes, counting triangles and squares, and figure series. Each rule comes with a figure and a check.
refs:
  - Wikipedia: Net (polyhedron) | https://en.wikipedia.org/wiki/Net_(polyhedron)
  - Wikipedia: Spatial visualization ability | https://en.wikipedia.org/wiki/Spatial_visualization_ability
  - Wikipedia: Reflection (mathematics) | https://en.wikipedia.org/wiki/Reflection_(mathematics)
  - NCERT Mathematics Class 7: Symmetry, and Visualising Solid Shapes | https://ncert.nic.in/textbook.php
sims:
  - solids | Solid shapes in 3D
---

## Picture questions are rule questions

GATE's General Aptitude section usually includes one or two questions with a figure: a sheet of paper folded and punched, a cube drawn from two sides, a shape rotated, a figure full of triangles to count. Many students try to "see" the answer in their head, get it wrong under time pressure, and decide they are bad at spatial reasoning.

There is a better way. Every one of these question types follows a short rule that you can apply on paper, step by step, and check:

- unfolding paper **reflects** each hole across the fold;
- rotating a figure moves each point along a circle by the same angle;
- on a cube net, faces separated by **one** square in a straight run are opposite;
- counting shapes is **choosing** lines, which is combinations.

Learn the rules and draw small sketches; your mental picture only has to confirm what the rule already says. Every number below was also checked by a short computer simulation.

## Folding and punching paper

A sheet is folded one or more times, a hole is punched through all the layers, and the sheet is opened. Where are the holes?

> Unfolding reflects every hole across the fold line being undone. Undo the folds in reverse order.

Each fold doubles the number of layers, so a single punch through $k$ folds makes $2^k$ holes, unless a hole sits exactly on a fold line (then two of its copies merge into one).

**Worked example 1.** A square sheet is folded in half, left onto right. Then it is folded in half again, bottom up onto top. A hole is punched near the top of the folded square, close to the left edge (which is the first fold). Where are the holes after unfolding?

Put coordinates on the sheet, with $(0, 0)$ at the bottom left and $(1, 1)$ at the top right. After the two folds the sheet covers $0.5 \le x \le 1$ and $0.5 \le y \le 1$. Say the punch is at $(0.6, 0.9)$.

1. Undo the second fold (the horizontal line $y = 0.5$): reflect, $y \to 1 - y$. Holes at $(0.6, 0.9)$ and $(0.6, 0.1)$.
2. Undo the first fold (the vertical line $x = 0.5$): reflect, $x \to 1 - x$. Add $(0.4, 0.9)$ and $(0.4, 0.1)$.

**Four holes**, near the top and bottom edges, close to the centre line, symmetric about both folds.

```figure The two folds, the punch and the unfolded sheet. The holes are symmetric about both fold lines, because each unfold is a reflection.
<svg viewBox="0 0 580 230" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Paper folding in four steps: a square folded left onto right, then bottom up, punched once near the top close to the fold, and unfolded to show four holes placed symmetrically about both fold lines">
<rect width="580" height="230" fill="#f7f8fe"/>
<defs><marker id="ah64748b" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#64748b"/></marker></defs>
<rect x="20" y="50" width="120" height="120" fill="#fff" stroke="#1b2160" stroke-width="2"/>
<line x1="80.0" y1="50" x2="80.0" y2="170" stroke="#e8553a" stroke-width="2" stroke-dasharray="6 4"/>
<path d="M45,110.0 Q80.0,75.0 115,110.0" fill="none" stroke="#64748b" stroke-width="2" marker-end="url(#ah64748b)"/>
<text x="80" y="36" font-size="13" text-anchor="middle" fill="#1b2160" font-family="sans-serif">1. fold left onto right</text>
<rect x="190" y="50" width="60.0" height="120" fill="#fff" stroke="#1b2160" stroke-width="2"/>
<line x1="190" y1="110.0" x2="250.0" y2="110.0" stroke="#e8553a" stroke-width="2" stroke-dasharray="6 4"/>
<path d="M232.0,150 Q280.0,110.0 232.0,70" fill="none" stroke="#64748b" stroke-width="2" marker-end="url(#ah64748b)"/>
<text x="240" y="36" font-size="13" text-anchor="middle" fill="#1b2160" font-family="sans-serif">2. fold bottom up</text>
<rect x="320" y="50" width="60.0" height="60.0" fill="#fff" stroke="#1b2160" stroke-width="2"/>
<circle cx="332.0" cy="62.0" r="6" fill="#1b2160"/>
<text x="350" y="36" font-size="13" text-anchor="middle" fill="#1b2160" font-family="sans-serif">3. punch</text>
<text x="350" y="132" font-size="12" text-anchor="middle" fill="#64748b" font-family="sans-serif">near the top,</text>
<text x="350" y="148" font-size="12" text-anchor="middle" fill="#64748b" font-family="sans-serif">close to the left fold</text>
<rect x="430" y="50" width="120" height="120" fill="#fff" stroke="#1b2160" stroke-width="2"/>
<line x1="490.0" y1="50" x2="490.0" y2="170" stroke="#64748b" stroke-width="1" stroke-dasharray="3 3"/>
<line x1="430" y1="110.0" x2="550" y2="110.0" stroke="#64748b" stroke-width="1" stroke-dasharray="3 3"/>
<circle cx="478.0" cy="158.0" r="6" fill="#e8553a"/>
<circle cx="478.0" cy="62.0" r="6" fill="#e8553a"/>
<circle cx="502.0" cy="158.0" r="6" fill="#e8553a"/>
<circle cx="502.0" cy="62.0" r="6" fill="#e8553a"/>
<text x="490" y="36" font-size="13" text-anchor="middle" fill="#e8553a" font-weight="bold" font-family="sans-serif">4. unfold: 4 holes</text>
<text x="300" y="215" font-size="13" text-anchor="middle" fill="#1b2160" font-family="sans-serif">Each unfold reflects every hole across the fold line it undoes.</text>
</svg>
```

**Diagonal folds** work the same way: folding along the diagonal $y = x$ and unfolding swaps the coordinates, $(x, y) \to (y, x)$. A hole near the bottom-right corner reappears near the top-left corner.

**Cuts** behave exactly like holes: a notch cut at a folded edge opens into a diamond or a pair of notches, mirrored across the fold.

## Mirror images, water images and rotation

### Mirrors

A **vertical mirror** (standing to the right or left of an object) swaps left and right and keeps up and down. A **water image** (a mirror lying flat below) swaps up and down and keeps left and right.

- Mirror image of "GATE" in a vertical mirror: the letters appear in reverse order, each flipped left-to-right. Letters symmetric about a vertical line (A, H, I, M, O, T, U, V, W, X, Y) look unchanged; E and G do not.
- Water image: letters symmetric about a horizontal line (B, C, D, E, H, I, K, O, X) look unchanged.

**Clocks in a mirror.** In a vertical mirror, each hand at angle $\theta$ (measured clockwise from 12) appears at $360° - \theta$. In time terms, the mirror time is **11:60 minus the real time**, or 23:60 minus it on a 24-hour clock.

**Worked example 2.** A clock shows 3:20. What does its mirror image show? $11{:}60 - 3{:}20 = $ **8:40**. Check with angles: the minute hand at 20 minutes is at $120°$, so its image is at $240°$, which is 40 minutes. The hour hand at 3:20 is at $3 \times 30 + 20 \times 0.5 = 100°$; its image is at $260° = 8 \times 30 + 20$, which is where the hour hand sits at 8:40.

### Rotation

A rotation turns the whole figure about a point. Three facts settle most questions:

- A rotation **keeps handedness**: a rotated "R" is still an R, never a mirrored one. If an option shows a mirrored shape, it is not a rotation.
- Rotating $90°$ clockwise sends top to right, right to bottom, bottom to left, left to top. In coordinates about the centre, $(x, y) \to (y, -x)$.
- $90°$ clockwise is the same as $270°$ anticlockwise; four quarter-turns return to the start.

In **figure series**, track one feature at a time: the angle (for example, an arrow turning $45°$ clockwise each step), the number of elements (one more line each time), the position of a small mark (moving one corner along each step) and shading (alternating). A series that turns $45°$ per step returns to its start after 8 steps; one that turns $90°$ returns after 4.

## Cubes: nets, dice and painted cubes

### Cube nets

A **net** is a flat pattern of six squares that folds into a cube. There are exactly 11 different nets of a cube. The question is almost always "which face is opposite which?"

> In a straight run of squares, two faces with exactly one square between them are opposite. Squares that touch are never opposite.

**Worked example 3.** A net has square 1 above square 2, a row 2, 3, 4, 5, and square 6 below square 5. Which faces are opposite?

- In the row 2, 3, 4, 5: 2 and 4 have one square between them, so they are **opposite**; so are 3 and 5.
- The two left over, 1 and 6, must be opposite each other: **1 and 6**.

```figure The net from worked example 3, coloured by opposite pairs. A computer that rolls a cube across the six squares gives the same pairs.
<svg viewBox="0 0 580 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="A cube net of six squares: square 1 above square 2, a row 2 3 4 5, and square 6 below 5. Colours pair the opposite faces: 2 with 4, 3 with 5, 1 with 6">
<rect width="580" height="240" fill="#f7f8fe"/>
<rect x="30" y="30" width="62" height="62" fill="#2a3bd1" fill-opacity="0.15" stroke="#2a3bd1" stroke-width="2.5"/>
<text x="61" y="69" font-size="24" text-anchor="middle" fill="#2a3bd1" font-weight="bold" font-family="sans-serif">1</text>
<rect x="30" y="92" width="62" height="62" fill="#e8553a" fill-opacity="0.15" stroke="#e8553a" stroke-width="2.5"/>
<text x="61" y="131" font-size="24" text-anchor="middle" fill="#e8553a" font-weight="bold" font-family="sans-serif">2</text>
<rect x="92" y="92" width="62" height="62" fill="#15803d" fill-opacity="0.15" stroke="#15803d" stroke-width="2.5"/>
<text x="123" y="131" font-size="24" text-anchor="middle" fill="#15803d" font-weight="bold" font-family="sans-serif">3</text>
<rect x="154" y="92" width="62" height="62" fill="#e8553a" fill-opacity="0.15" stroke="#e8553a" stroke-width="2.5"/>
<text x="185" y="131" font-size="24" text-anchor="middle" fill="#e8553a" font-weight="bold" font-family="sans-serif">4</text>
<rect x="216" y="92" width="62" height="62" fill="#15803d" fill-opacity="0.15" stroke="#15803d" stroke-width="2.5"/>
<text x="247" y="131" font-size="24" text-anchor="middle" fill="#15803d" font-weight="bold" font-family="sans-serif">5</text>
<rect x="216" y="154" width="62" height="62" fill="#2a3bd1" fill-opacity="0.15" stroke="#2a3bd1" stroke-width="2.5"/>
<text x="247" y="193" font-size="24" text-anchor="middle" fill="#2a3bd1" font-weight="bold" font-family="sans-serif">6</text>
<text x="310" y="48" font-size="13" text-anchor="start" fill="#1b2160" font-weight="bold" font-family="sans-serif">Folded up, opposite faces are:</text>
<text x="310" y="72" font-size="13" text-anchor="start" fill="#e8553a" font-family="sans-serif">2 and 4 (one square apart in a row)</text>
<text x="310" y="96" font-size="13" text-anchor="start" fill="#15803d" font-family="sans-serif">3 and 5 (one square apart in a row)</text>
<text x="310" y="120" font-size="13" text-anchor="start" fill="#2a3bd1" font-family="sans-serif">1 and 6 (the two flaps)</text>
<text x="310" y="144" font-size="13" text-anchor="start" fill="#1b2160" font-family="sans-serif">Rule: in a straight run of squares,</text>
<text x="310" y="168" font-size="13" text-anchor="start" fill="#1b2160" font-family="sans-serif">faces with one square between</text>
<text x="310" y="192" font-size="13" text-anchor="start" fill="#1b2160" font-family="sans-serif">them are opposite. Adjacent</text>
<text x="310" y="216" font-size="13" text-anchor="start" fill="#1b2160" font-family="sans-serif">squares are never opposite.</text>
</svg>
```

When the net is a zigzag (a "staircase"), the same rule works along each run, and a quick check helps: each face has exactly one opposite and four neighbours.

### Dice from several views

When a die is drawn from different angles, faces you see **together** are neighbours, never opposite. When two views share a face, use the order of faces around it.

**Worked example 4.** Two views of the same die (not a standard die): view 1 shows 1 on top, 2 in front, 3 on the right. View 2 shows 1 on top, 4 in front, 2 on the right. Which face is opposite 3?

Both views have 1 on top. Looking down on 1, the faces around it appear in a ring of four. Reading "front, then right" in each view gives two steps around that ring in the same direction: view 1 gives 2 then 3; view 2 gives 4 then 2. Joining them, the ring is 4, 2, 3, and one more face. In a ring of four, the faces two steps apart are opposite, so **3 is opposite 4**.

What about 1? It is opposite 5 or 6, and these two views cannot tell which. Checking all 720 ways to label a cube confirms both points: 3 is opposite 4 in every labelling that fits the views, and 1's opposite is undetermined.

```figure Two views of one die. The ring of faces round face 1 reads 4, 2, 3, so 3 and 4 are opposite.
<svg viewBox="0 0 600 215" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Two views of the same die. View 1 shows 1 on top, 2 in front and 3 on the right; view 2 shows 1 on top, 4 in front and 2 on the right. Text explains that 3 is opposite 4">
<rect width="600" height="215" fill="#f7f8fe"/>
<polygon points="110.0,45.0 160.0,70.0 110.0,95.0 60.0,70.0" fill="#ffffff" stroke="#1b2160" stroke-width="2"/>
<polygon points="60.0,70.0 110.0,95.0 110.0,145.0 60.0,120.0" fill="#e6e9fb" stroke="#1b2160" stroke-width="2"/>
<polygon points="110.0,95.0 160.0,70.0 160.0,120.0 110.0,145.0" fill="#cfd5f5" stroke="#1b2160" stroke-width="2"/>
<text x="110" y="77" font-size="20" text-anchor="middle" fill="#2a3bd1" font-weight="bold" font-family="sans-serif">1</text>
<text x="85" y="114.5" font-size="20" text-anchor="middle" fill="#2a3bd1" font-weight="bold" font-family="sans-serif">2</text>
<text x="135" y="114.5" font-size="20" text-anchor="middle" fill="#2a3bd1" font-weight="bold" font-family="sans-serif">3</text>
<text x="110" y="182" font-size="13" text-anchor="middle" fill="#64748b" font-family="sans-serif">view 1</text>
<polygon points="270.0,45.0 320.0,70.0 270.0,95.0 220.0,70.0" fill="#ffffff" stroke="#1b2160" stroke-width="2"/>
<polygon points="220.0,70.0 270.0,95.0 270.0,145.0 220.0,120.0" fill="#e6e9fb" stroke="#1b2160" stroke-width="2"/>
<polygon points="270.0,95.0 320.0,70.0 320.0,120.0 270.0,145.0" fill="#cfd5f5" stroke="#1b2160" stroke-width="2"/>
<text x="270" y="77" font-size="20" text-anchor="middle" fill="#2a3bd1" font-weight="bold" font-family="sans-serif">1</text>
<text x="245" y="114.5" font-size="20" text-anchor="middle" fill="#2a3bd1" font-weight="bold" font-family="sans-serif">4</text>
<text x="295" y="114.5" font-size="20" text-anchor="middle" fill="#2a3bd1" font-weight="bold" font-family="sans-serif">2</text>
<text x="270" y="182" font-size="13" text-anchor="middle" fill="#64748b" font-family="sans-serif">view 2</text>
<text x="360" y="50" font-size="13" text-anchor="start" fill="#1b2160" font-weight="bold" font-family="sans-serif">Around face 1, going the same way:</text>
<text x="360" y="74" font-size="13" text-anchor="start" fill="#1b2160" font-family="sans-serif">view 1 shows 2 then 3,</text>
<text x="360" y="98" font-size="13" text-anchor="start" fill="#1b2160" font-family="sans-serif">view 2 shows 4 then 2.</text>
<text x="360" y="122" font-size="13" text-anchor="start" fill="#1b2160" font-family="sans-serif">So the ring round 1 is 4, 2, 3, ?</text>
<text x="360" y="146" font-size="13" text-anchor="start" fill="#e8553a" font-weight="bold" font-family="sans-serif">4 and 3 are two steps apart:</text>
<text x="360" y="170" font-size="13" text-anchor="start" fill="#e8553a" font-weight="bold" font-family="sans-serif">3 is opposite 4.</text>
</svg>
```

For a **standard die**, opposite faces add to 7 (1–6, 2–5, 3–4); a question will say if it uses one.

### Painted cubes

A large cube made of $n \times n \times n$ small cubes is painted on the outside and taken apart. How many small cubes have paint on 3, 2, 1 or 0 faces?

| Painted faces | Where | Count |
|---|---|---|
| 3 | corners | $8$ |
| 2 | edges, not corners | $12(n - 2)$ |
| 1 | faces, not edges | $6(n - 2)^2$ |
| 0 | the hidden inside | $(n - 2)^3$ |

**Worked example 5.** For $n = 4$: corners 8, edges $12 \times 2 = 24$, faces $6 \times 4 = 24$, inside $2^3 = 8$. Check: $8 + 24 + 24 + 8 = 64 = 4^3$. A loop over all 64 positions gives the same counts.

## Counting triangles and squares

Counting shapes by eye loses some and doubles others. Count by **choosing lines** instead.

**Worked example 6.** A large triangle has apex A. Besides its two sides, two more lines run from A to the base, and one line crosses the triangle parallel to the base. How many triangles are there?

Every triangle in this figure has its top vertex at A, two sides along two of the lines from A, and its bottom side along one of the horizontal lines (the base or the middle line).

- Lines from A: 4 (the two sides and the two inner lines). Choose 2: $\binom{4}{2} = 6$ wedges.
- Horizontal lines: 2. Each closes each wedge once.

**Triangles $= 6 \times 2 = 12$.** A program that finds every set of three line crossings joined pairwise by the figure's lines also counts 12.

```figure Twelve triangles, counted as wedges from A times closing lines. No triangle is missed and none is counted twice.
<svg viewBox="0 0 600 320" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="A large triangle with apex A, two extra lines from A to the base and one horizontal line across the middle, with text explaining that it contains twelve triangles">
<rect width="600" height="320" fill="#f7f8fe"/>
<line x1="175.0" y1="30" x2="40" y2="300" stroke="#1b2160" stroke-width="2.5"/>
<line x1="175.0" y1="30" x2="130" y2="300" stroke="#1b2160" stroke-width="2.5"/>
<line x1="175.0" y1="30" x2="220" y2="300" stroke="#1b2160" stroke-width="2.5"/>
<line x1="175.0" y1="30" x2="310" y2="300" stroke="#1b2160" stroke-width="2.5"/>
<line x1="40" y1="300" x2="310" y2="300" stroke="#1b2160" stroke-width="2.5"/>
<line x1="107.5" y1="165.0" x2="242.5" y2="165.0" stroke="#1b2160" stroke-width="2.5"/>
<polygon points="175.0,30 130,300 220,300" fill="#e8553a" fill-opacity="0.18"/>
<text x="161" y="34" font-size="15" text-anchor="middle" fill="#1b2160" font-weight="bold" font-family="sans-serif">A</text>
<text x="340" y="90" font-size="13" text-anchor="start" fill="#1b2160" font-family="sans-serif">4 lines leave A; any 2 of them</text>
<text x="340" y="116" font-size="13" text-anchor="start" fill="#1b2160" font-family="sans-serif">pick a 'wedge': C(4,2) = 6 wedges.</text>
<text x="340" y="142" font-size="13" text-anchor="start" fill="#1b2160" font-family="sans-serif">Each wedge is closed off by</text>
<text x="340" y="168" font-size="13" text-anchor="start" fill="#1b2160" font-family="sans-serif">either horizontal line: × 2.</text>
<text x="340" y="194" font-size="13" text-anchor="start" fill="#e8553a" font-weight="bold" font-family="sans-serif">Triangles = 6 × 2 = 12.</text>
<text x="340" y="220" font-size="13" text-anchor="start" fill="#e8553a" font-family="sans-serif">(Shaded: one of the 12.)</text>
</svg>
```

**Squares in a grid.** An $n \times n$ grid of unit squares contains $1^2 + 2^2 + \dots + n^2$ squares of all sizes: there are $(n - k + 1)^2$ squares of side $k$. A $3 \times 3$ grid has $9 + 4 + 1 = 14$. **Rectangles** (squares included) come from choosing 2 of the $n + 1$ vertical lines and 2 of the $n + 1$ horizontal lines: $\binom{n+1}{2}^2$, which is 36 for a $3 \times 3$ grid. See [permutations and combinations](/lessons/counting-and-recurrences) for the counting behind this.

## Shortcuts and traps

- **Unfold in reverse order**, reflecting every hole across each fold. $k$ folds, one punch: $2^k$ holes, unless the punch is on a fold.
- **Mirror clock: 11:60 minus the time.** For a time like 12:30, use 11:60 − 12:30 = −0:30, so add 12 hours: 11:30.
- **Rotations never mirror.** Eliminate any option with a flipped shape.
- **Vertical mirror flips left and right; water image flips up and down.**
- **Nets: one square apart in a straight run means opposite.** Neighbours in the net are never opposite.
- **Dice: faces seen together are neighbours.** Use the ring around a shared face to find opposites; if the views don't fix a pair, say so.
- **Painted cube: 8, $12(n-2)$, $6(n-2)^2$, $(n-2)^3$**, and check that they add to $n^3$.
- **Count shapes by choosing lines**, not by eye.
- **Figure series: one feature at a time** (angle, count, position, shading).
- **Sketch.** A ten-second sketch on the rough sheet beats a minute of imagining.

For more GATE aptitude reasoning, see [arrangements and puzzles](/lessons/arrangements-and-puzzles); for areas, volumes and shapes, see [geometry and mensuration](/lessons/geometry-and-mensuration).

## Test yourself

<details><summary>1. A square sheet is folded in half along the diagonal from bottom-left to top-right, so the lower-right triangle lies on the upper-left one. A hole is punched near the top-left corner. Where are the holes after unfolding?</summary>

Unfolding the diagonal fold reflects across the line $y = x$, swapping $x$ and $y$. A hole near the top-left corner, say $(0.1, 0.9)$, gets a twin at $(0.9, 0.1)$. **Two holes: near the top-left and the bottom-right corners.**
</details>

<details><summary>2. A clock reads 10:15. What time does its mirror image show?</summary>

$11{:}60 - 10{:}15 = $ **1:45**. (Minute hand at $90°$ appears at $270°$, which is 45 minutes.)
</details>

<details><summary>3. A cube net is a straight row of four squares A, B, C, D, with square E above B and square F below C. Which face is opposite E?</summary>

In the row, A and C are opposite, and B and D are opposite. That leaves E and F as the last pair: **F is opposite E.** (A folding simulation of this net gives the same three pairs.)
</details>

<details><summary>4. A die shows (top, front, right) = (1, 2, 3) in one view, (1, 4, 2) in a second, and (6, 2, 4) in a third. Which face is opposite 1?</summary>

From the first two views, 3 is opposite 4 and 1 is opposite 5 or 6. The third view shows 6 next to 2 and 4, so it rules out the labelling in which 6 is opposite 2, which is the one where 1 is opposite 5. So **6 is opposite 1** (and 2 is opposite 5). Checking all labellings against the three views leaves exactly one.
</details>

<details><summary>5. A 5 × 5 × 5 cube is painted on all faces and cut into unit cubes. How many have exactly two painted faces, and how many have none?</summary>

Two faces: $12(5 - 2) = $ **36**. None: $(5 - 2)^3 = $ **27**. (One face: $6 \times 9 = 54$; corners 8; total $36 + 27 + 54 + 8 = 125$.)
</details>

<details><summary>6. How many squares of all sizes are in a 4 × 4 grid of unit squares, and how many rectangles?</summary>

Squares: $16 + 9 + 4 + 1 = $ **30**. Rectangles: $\binom{5}{2}^2 = 10^2 = $ **100**.
</details>

<details><summary>7. In a figure series an arrow points up, then turns 90 degrees clockwise at each step. Where does it point at step 7 (step 1 is up)?</summary>

Six quarter-turns after step 1: $6 \bmod 4 = 2$ quarter-turns, i.e. $180°$. It points **down**.
</details>
