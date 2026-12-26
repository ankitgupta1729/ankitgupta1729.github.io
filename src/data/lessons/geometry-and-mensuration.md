---
slug: geometry-and-mensuration
title: Geometry and mensuration: triangles, circles and solids
subject: Quantitative aptitude
unit: Algebra, geometry, numbers
exams: cat, upsc
level: Beginner to exam level
summary: The handful of facts about triangles, circles, polygons and solids that answer almost every CAT and CSAT geometry question, with the reasoning behind each, worked examples from easy to hard, and the traps examiners set.
refs:
  - NCERT Mathematics, Class 9 and 10 (triangles, circles, surface areas and volumes) | https://ncert.nic.in/textbook.php
  - Wikipedia: Power of a point | https://en.wikipedia.org/wiki/Power_of_a_point
  - Wikipedia: Euler line | https://en.wikipedia.org/wiki/Euler_line
  - Wikipedia: Frustum | https://en.wikipedia.org/wiki/Frustum
sims:
  - solids | The Platonic solids in 3D
---

## A paper cone to start

Take a circle of paper of radius 10 cm, cut out a slice of 144°, and roll the rest into a cone. How much does the cone hold?

You don't need a formula sheet for this, only two facts you already know. The curved edge of the paper (the arc) becomes the rim of the cone's base, and the radius of the paper becomes the slant side of the cone. The arc is $\frac{216}{360}$ of the full circumference $2\pi \times 10$, which is $12\pi$. If that is the base's circumference $2\pi r$, then $r = 6$. The slant is 10, so by Pythagoras the height is $\sqrt{100 - 36} = 8$, and the volume is $\frac13 \pi r^2 h = \frac13 \pi \cdot 36 \cdot 8 = $ **$96\pi \approx 301.6$ cm³**.

```figure Rolling a 216° sector of radius 10 into a cone: the arc becomes the base's rim (so r = 6) and the radius becomes the slant height (so h = 8).
<svg viewBox="0 0 560 290" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="A 216 degree sector of radius 10 is rolled up into a cone of slant height 10, base radius 6 and height 8">
<rect width="560" height="290" fill="#f7f8fe"/>
<g font-family="sans-serif">
<circle cx="140" cy="150" r="110" fill="none" stroke="#64748b" stroke-width="1.5" stroke-dasharray="5 4"/>
<path d="M140,150 L35.4,116 A110,110 0 1 0 244.6,116 Z" fill="#2a3bd1" fill-opacity="0.15" stroke="#2a3bd1" stroke-width="2.5"/>
<text x="140" y="286" font-size="14" fill="#1b2160" text-anchor="middle">sector: radius 10, angle 216°</text>
<text x="140" y="105" font-size="13" fill="#64748b" text-anchor="middle">cut away</text>
<text x="148" y="190" font-size="14" fill="#2a3bd1" text-anchor="middle" font-weight="bold">216°</text>
<text x="91.7" y="123" font-size="14" fill="#2a3bd1" text-anchor="middle">10</text>
<line x1="270" y1="150" x2="318" y2="150" stroke="#1b2160" stroke-width="2"/>
<polygon points="318,144 330,150 318,156" fill="#1b2160" stroke="#1b2160" stroke-width="1"/>
<text x="300" y="138" font-size="13" fill="#1b2160" text-anchor="middle">roll</text>
<path d="M338,205 L440,69 L542,205" fill="#2a3bd1" fill-opacity="0.15" stroke="#2a3bd1" stroke-width="2.5"/>
<ellipse cx="440" cy="205" rx="102" ry="16" fill="#2a3bd1" fill-opacity="0.08" stroke="#2a3bd1" stroke-width="2"/>
<line x1="440" y1="205" x2="440" y2="69" stroke="#e8553a" stroke-width="2" stroke-dasharray="5 4"/>
<line x1="440" y1="205" x2="542" y2="205" stroke="#15803d" stroke-width="2" stroke-dasharray="5 4"/>
<text x="430" y="145" font-size="14" fill="#e8553a" text-anchor="end">h = 8</text>
<text x="491" y="243" font-size="14" fill="#15803d" text-anchor="middle">r = 6</text>
<text x="502" y="125" font-size="14" fill="#2a3bd1" text-anchor="start">l = 10</text>
<text x="440" y="275" font-size="13" fill="#1b2160" text-anchor="middle">arc 12π = base circumference 2πr</text>
</g></svg>
```

That is what exam geometry is like. CAT and the UPSC CSAT paper rarely test a theorem for its own sake. They test whether you can see which two or three facts connect what is given to what is asked. This lesson collects those facts, explains why each is true, and then practises spotting them.

## Triangles: the facts that carry the most weight

### Area, in four ways

Pick the formula that matches what you are given:

| You know | Area |
|---|---|
| base and height | $\frac12 bh$ |
| two sides and the angle between them | $\frac12 ab \sin C$ |
| all three sides | Heron: $\sqrt{s(s-a)(s-b)(s-c)}$, with $s = \frac{a+b+c}{2}$ |
| inradius $r$ or circumradius $R$ | $rs$, or $\frac{abc}{4R}$ |

The last row is worth understanding rather than memorising. Join the incentre to the three vertices: the triangle splits into three smaller triangles, each with height $r$ and bases $a$, $b$, $c$. Their areas add to $\frac12 r(a+b+c) = rs$.

**Example 1 (easy).** A right triangle has legs 7 and 24. The hypotenuse is $\sqrt{49 + 576} = 25$ and the area is $\frac12 \cdot 7 \cdot 24 = 84$. For a right triangle the circumcentre is the midpoint of the hypotenuse (the angle in a semicircle is 90°), so $R = 12.5$, and the inradius is $r = \frac{a + b - c}{2} = \frac{7 + 24 - 25}{2} = $ **3**.

**Example 2.** Sides 13, 14, 15. Here $s = 21$, so the area is $\sqrt{21 \cdot 8 \cdot 7 \cdot 6} = \sqrt{7056} = 84$. Then $r = \frac{84}{21} = 4$ and $R = \frac{13 \cdot 14 \cdot 15}{4 \cdot 84} = \frac{2730}{336} = $ **8.125**.

Keep a few Pythagorean triples in your head: (3, 4, 5), (5, 12, 13), (8, 15, 17), (7, 24, 25), (20, 21, 29), (9, 40, 41), and their multiples. Also the two special right triangles: 30-60-90 has sides in the ratio $1 : \sqrt3 : 2$, and 45-45-90 has $1 : 1 : \sqrt2$. An equilateral triangle of side $a$ has height $\frac{\sqrt3}{2}a$, area $\frac{\sqrt3}{4}a^2$, inradius $\frac{a}{2\sqrt3}$ and circumradius $\frac{a}{\sqrt3}$ (twice the inradius, because its centroid, incentre and circumcentre coincide and the centroid cuts the height 2 : 1).

### Which triangles exist at all

Three lengths form a triangle only if each is less than the sum of the other two (the **triangle inequality**). In practice check only that the longest side is less than the sum of the other two. The largest angle faces the longest side; the angle opposite $c$ is acute, right or obtuse as $c^2$ is less than, equal to or greater than $a^2 + b^2$.

### Similar triangles and ratios

Two triangles with the same angles are **similar**: every length scales by the same factor $k$, every area by $k^2$, and (for solids) every volume by $k^3$. A line drawn parallel to one side cuts the other two in the same ratio (the basic proportionality theorem, or Thales). Most "find the length" questions in CAT reduce to finding a pair of similar triangles.

Two more ratio facts come up again and again:

- **Angle bisector theorem.** The bisector of angle A meets BC at D with $\frac{BD}{DC} = \frac{AB}{AC}$. Its length satisfies $AD^2 = AB \cdot AC - BD \cdot DC$.
- **Apollonius (median length).** If D is the midpoint of BC, then $AB^2 + AC^2 = 2(AD^2 + BD^2)$.

**Example 3.** In triangle ABC, AB = 6, AC = 9, BC = 10. The bisector from A meets BC at D. Then $BD : DC = 6 : 9 = 2 : 3$, so BD = 4 and DC = 6, and $AD^2 = 54 - 24 = 30$, giving **$AD = \sqrt{30} \approx 5.48$**. (A coordinate check gives the same value.)

## The four centres of a triangle

Each centre is where three special lines meet:

```figure The four centres of one triangle. O, G and H always lie on a straight line (the Euler line) with HG twice GO; the incentre I usually sits off it.
<svg viewBox="0 0 560 420" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Triangle with its centroid, incentre, circumcentre and orthocentre marked; the circumcentre, centroid and orthocentre lie on one straight line">
<rect width="560" height="420" fill="#f7f8fe"/>
<g font-family="sans-serif">
<circle cx="177" cy="249.7" r="156" fill="none" stroke="#64748b" stroke-width="1.5" stroke-dasharray="5 4"/>
<circle cx="133.4" cy="240.4" r="71.6" fill="none" stroke="#15803d" stroke-width="1.5"/>
<polygon points="100,114 34,312 320,312" fill="none" stroke="#1b2160" stroke-width="2.5"/>
<line x1="100" y1="114" x2="177" y2="312" stroke="#2a3bd1" stroke-width="1" stroke-dasharray="3 3"/>
<line x1="34" y1="312" x2="210" y2="213" stroke="#2a3bd1" stroke-width="1" stroke-dasharray="3 3"/>
<line x1="320" y1="312" x2="67" y2="213" stroke="#2a3bd1" stroke-width="1" stroke-dasharray="3 3"/>
<line x1="224.9" y1="256.5" x2="52.1" y2="231.8" stroke="#e8553a" stroke-width="2"/>
<circle cx="151.3" cy="246" r="5" fill="#2a3bd1"/>
<text x="161.3" y="238" font-size="15" fill="#2a3bd1" text-anchor="middle" font-weight="bold">G</text>
<circle cx="133.4" cy="240.4" r="5" fill="#15803d"/>
<text x="117.4" y="234.4" font-size="15" fill="#15803d" text-anchor="middle" font-weight="bold">I</text>
<circle cx="177" cy="249.7" r="5" fill="#64748b"/>
<text x="187" y="265.7" font-size="15" fill="#64748b" text-anchor="middle" font-weight="bold">O</text>
<circle cx="100" cy="238.7" r="5" fill="#7c3aed"/>
<text x="84" y="242.7" font-size="15" fill="#7c3aed" text-anchor="middle" font-weight="bold">H</text>
<text x="100" y="104" font-size="15" fill="#1b2160" text-anchor="middle" font-weight="bold">A</text>
<text x="22" y="328" font-size="15" fill="#1b2160" text-anchor="middle" font-weight="bold">B</text>
<text x="332" y="328" font-size="15" fill="#1b2160" text-anchor="middle" font-weight="bold">C</text>
<text x="350" y="40" font-size="14" fill="#2a3bd1" text-anchor="start" font-weight="bold">G centroid</text>
<text x="350" y="59" font-size="13" fill="#1b2160" text-anchor="start">medians meet, cut 2 : 1</text>
<text x="350" y="92" font-size="14" fill="#15803d" text-anchor="start" font-weight="bold">I incentre</text>
<text x="350" y="111" font-size="13" fill="#1b2160" text-anchor="start">bisectors meet, incircle</text>
<text x="350" y="144" font-size="14" fill="#64748b" text-anchor="start" font-weight="bold">O circumcentre</text>
<text x="350" y="163" font-size="13" fill="#1b2160" text-anchor="start">perpendicular bisectors</text>
<text x="350" y="196" font-size="14" fill="#7c3aed" text-anchor="start" font-weight="bold">H orthocentre</text>
<text x="350" y="215" font-size="13" fill="#1b2160" text-anchor="start">altitudes meet</text>
<text x="350" y="248" font-size="14" fill="#e8553a" text-anchor="start" font-weight="bold">Euler line</text>
<text x="350" y="267" font-size="13" fill="#1b2160" text-anchor="start">O, G, H in a row, HG = 2 GO</text>
</g></svg>
```

- The **centroid** G, where the medians meet, sits two-thirds of the way down each median. It is the triangle's balance point, and in coordinates it is just the average of the three vertices.
- The **incentre** I, where the angle bisectors meet, is the same distance $r$ from all three sides. It is always inside.
- The **circumcentre** O, where the perpendicular bisectors of the sides meet, is the same distance $R$ from all three vertices. It is inside an acute triangle, at the midpoint of the hypotenuse of a right triangle, and outside an obtuse one.
- The **orthocentre** H, where the altitudes meet. In a right triangle it is the vertex with the right angle.

O, G and H always lie on one line, the **Euler line**, with $HG = 2\,GO$. The incentre is generally not on it. In an equilateral triangle all four centres coincide.

**Example 4 (CAT level).** In triangle ABC, D lies on BC with BD : DC = 2 : 3. E is the midpoint of AD. The line BE meets AC at F. Find AF : FC.

Use Menelaus' theorem on triangle ADC, cut by the straight line through B, E and F: going round the triangle, $\frac{AE}{ED} \cdot \frac{DB}{BC} \cdot \frac{CF}{FA} = 1$. Here $\frac{AE}{ED} = 1$ and $\frac{DB}{BC} = \frac{2}{5}$, so $\frac{CF}{FA} = \frac52$ and **AF : FC = 2 : 5**. The hard step is choosing the triangle: take the one whose three sides (extended if needed) the line BEF crosses. A coordinate computation with sympy gives the same ratio for every shape of triangle.

## Circles: angles, chords and tangents

### Angles

- The angle a chord makes at the centre is **twice** the angle it makes at any point on the major arc.
- So angles in the same segment are equal, and the angle in a semicircle is 90°.
- In a **cyclic quadrilateral** (all four corners on a circle) opposite angles add to 180°.
- A tangent is perpendicular to the radius at the point of contact, and the two tangents from an outside point are equal in length.
- **Alternate segment theorem:** the angle between a tangent and a chord equals the angle the chord makes in the opposite segment.

### Power of a point

One idea covers three situations. Through a point P, draw any line meeting the circle at two points X and Y. Then $PX \cdot PY$ is the same for every such line. If P is outside, at distance $d$ from the centre, the product is $d^2 - r^2$, and when the line becomes a tangent both points merge, so the product is $PT^2$.

```figure Power of a point. Inside the circle the two chords' products match (3 × 8 = 4 × 6); outside, the tangent squared equals the product along any secant (12² = 8 × 18).
<svg viewBox="0 0 560 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Left: two chords crossing inside a circle with segments 3 and 8, 4 and 6. Right: a tangent of length 12 and a secant with parts 8 and 18 from the same outside point">
<rect width="560" height="300" fill="#f7f8fe"/>
<g font-family="sans-serif">
<circle cx="130" cy="145" r="102" fill="none" stroke="#1b2160" stroke-width="2"/>
<line x1="78.6" y1="56.9" x2="229.5" y2="167.3" stroke="#2a3bd1" stroke-width="2.5"/>
<line x1="180.5" y1="56.4" x2="28.7" y2="133" stroke="#e8553a" stroke-width="2.5"/>
<circle cx="119.8" cy="87" r="4" fill="#1b2160"/>
<text x="70.6" y="48.1" font-size="14" fill="#2a3bd1" text-anchor="middle" font-weight="bold">A</text>
<text x="245.1" y="175.8" font-size="14" fill="#2a3bd1" text-anchor="middle" font-weight="bold">B</text>
<text x="188.4" y="47.5" font-size="14" fill="#e8553a" text-anchor="middle" font-weight="bold">C</text>
<text x="12.8" y="136.1" font-size="14" fill="#e8553a" text-anchor="middle" font-weight="bold">D</text>
<text x="106.7" y="66.7" font-size="14" fill="#2a3bd1" text-anchor="middle">3</text>
<text x="182.2" y="121.9" font-size="14" fill="#2a3bd1" text-anchor="middle">8</text>
<text x="144.4" y="65.3" font-size="14" fill="#e8553a" text-anchor="middle">4</text>
<text x="68.5" y="103.6" font-size="14" fill="#e8553a" text-anchor="middle">6</text>
<text x="121.8" y="111" font-size="14" fill="#1b2160" text-anchor="middle" font-weight="bold">E</text>
<text x="130" y="290" font-size="14" fill="#1b2160" text-anchor="middle" font-weight="bold">AE · EB = CE · ED = 24</text>
<circle cx="385" cy="140" r="60" fill="none" stroke="#1b2160" stroke-width="2"/>
<line x1="541" y1="140" x2="408.1" y2="84.6" stroke="#15803d" stroke-width="2.5"/>
<line x1="541" y1="140" x2="325" y2="140" stroke="#7c3aed" stroke-width="2.5"/>
<line x1="385" y1="140" x2="408.1" y2="84.6" stroke="#64748b" stroke-width="1.5" stroke-dasharray="4 3"/>
<circle cx="385" cy="140" r="3" fill="#1b2160"/>
<circle cx="541" cy="140" r="4" fill="#1b2160"/>
<circle cx="408.1" cy="84.6" r="4" fill="#1b2160"/>
<circle cx="445" cy="140" r="4" fill="#1b2160"/>
<circle cx="325" cy="140" r="4" fill="#1b2160"/>
<text x="541" y="162" font-size="14" fill="#1b2160" text-anchor="middle" font-weight="bold">P</text>
<text x="408.1" y="74.6" font-size="14" fill="#15803d" text-anchor="middle" font-weight="bold">T</text>
<text x="449" y="160" font-size="14" fill="#7c3aed" text-anchor="middle" font-weight="bold">Q</text>
<text x="313" y="160" font-size="14" fill="#7c3aed" text-anchor="middle" font-weight="bold">R</text>
<text x="484.2" y="100" font-size="14" fill="#15803d" text-anchor="middle">12</text>
<text x="493" y="132" font-size="14" fill="#7c3aed" text-anchor="middle">8</text>
<text x="385" y="158" font-size="13" fill="#64748b" text-anchor="middle">O</text>
<text x="440" y="250" font-size="14" fill="#1b2160" text-anchor="middle" font-weight="bold">PT² = PQ · PR</text>
<text x="440" y="272" font-size="14" fill="#1b2160" text-anchor="middle">144 = 8 × 18</text>
</g></svg>
```

**Example 5.** From a point P, the tangent to a circle is 12 cm long. The line from P through the centre meets the circle first 8 cm from P. Find the radius. The far intersection is $8 + 2r$ from P, so $12^2 = 8(8 + 2r)$, giving $8 + 2r = 18$ and **r = 5 cm**.

**Common tangents.** Two circles with radii $r_1$, $r_2$ and centres $d$ apart have a direct common tangent of length $\sqrt{d^2 - (r_1 - r_2)^2}$ and a transverse one of length $\sqrt{d^2 - (r_1 + r_2)^2}$. For radii 8 and 3 with $d = 13$: direct $= \sqrt{169 - 25} = 12$, transverse $= \sqrt{169 - 121} = 4\sqrt3 \approx 6.93$. To see why, slide one tangent line parallel to itself until it passes through a centre: you get a right triangle with hypotenuse $d$.

### Arcs and sectors

A sector of angle $\theta$ (in degrees) has arc length $\frac{\theta}{360} \cdot 2\pi r$ and area $\frac{\theta}{360} \cdot \pi r^2$, which is also $\frac12 \times \text{arc} \times r$.

## Polygons and coordinates

The exterior angles of any convex polygon add to 360°. So a regular $n$-gon has each exterior angle $\frac{360}{n}$ and each interior angle $180 - \frac{360}{n}$. The interior angles add to $(n - 2) \times 180$, and there are $\frac{n(n-3)}{2}$ diagonals.

**Example 6.** Each interior angle of a regular polygon is 156°. Then each exterior angle is 24°, so $n = \frac{360}{24} = 15$, and it has $\frac{15 \cdot 12}{2} = $ **90 diagonals**.

A regular hexagon of side $a$ is six equilateral triangles, so its area is $\frac{3\sqrt3}{2}a^2$ and its longest diagonal is $2a$.

In coordinates, three facts are enough for CAT:

- distance $\sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}$;
- the point dividing a segment in ratio $m : n$ is $\left(\frac{mx_2 + nx_1}{m+n}, \frac{my_2 + ny_1}{m+n}\right)$;
- area of a triangle (the shoelace formula) $\frac12 \left| x_1(y_2 - y_3) + x_2(y_3 - y_1) + x_3(y_1 - y_2) \right|$.

**Example 7.** The triangle with vertices (1, 2), (4, 6), (7, 2) has area $\frac12 |1(6-2) + 4(2-2) + 7(2-6)| = \frac12 |4 + 0 - 28| = $ **12**. Check: base from (1, 2) to (7, 2) is 6, height is 4, and $\frac12 \cdot 6 \cdot 4 = 12$.

## Mensuration of solids

| Solid | Volume | Curved or lateral surface | Total surface |
|---|---|---|---|
| Cuboid $l, b, h$ | $lbh$ | $2h(l+b)$ | $2(lb + bh + hl)$ |
| Cube $a$ | $a^3$ | $4a^2$ | $6a^2$ |
| Cylinder $r, h$ | $\pi r^2 h$ | $2\pi rh$ | $2\pi r(r + h)$ |
| Cone $r, h$, slant $l$ | $\frac13 \pi r^2 h$ | $\pi rl$ | $\pi r(r + l)$ |
| Sphere $r$ | $\frac43 \pi r^3$ | | $4\pi r^2$ |
| Hemisphere $r$ | $\frac23 \pi r^3$ | $2\pi r^2$ | $3\pi r^2$ |
| Frustum, radii $R, r$, height $h$ | $\frac13 \pi h(R^2 + Rr + r^2)$ | $\pi(R + r)l$ | add $\pi R^2 + \pi r^2$ |

Two ideas sit behind most solid questions. **Melting and recasting keeps the volume.** **Scaling every length by $k$ scales surfaces by $k^2$ and volumes by $k^3$.**

**Example 8.** A solid metal sphere of radius 6 cm is drawn into a wire of radius 0.2 cm. How long is the wire? Volumes are equal: $\frac43 \pi \cdot 216 = \pi (0.2)^2 L$, so $L = \frac{288}{0.04} = 7200$ cm, which is **72 m**.

**Example 9.** A bucket is a frustum with radii 20 cm and 10 cm and height 21 cm. Its volume is $\frac13 \pi \cdot 21 \cdot (400 + 200 + 100) = 4900\pi \approx 15394$ cm³, about **15.4 litres** (with $\pi = \frac{22}{7}$ it comes out at exactly 15,400 cm³).

**Example 10.** A cuboid has faces of area 24, 32 and 48 cm². Multiply them: $(lb)(bh)(hl) = (lbh)^2 = 36864$, so the volume is **192 cm³**. The sides follow by division: $192/32 = 6$, $192/48 = 4$, $192/24 = 8$.

**Example 11 (hardest type).** How many triangles with integer sides have perimeter 15? List with $a \le b \le c$ and $c < a + b$, which forces $c \le 7$: (1, 7, 7), (2, 6, 7), (3, 5, 7), (3, 6, 6), (4, 4, 7), (4, 5, 6), (5, 5, 5). That is **7**. A computer search over all triples agrees. The trick is the bound: since $c < a + b = 15 - c$, the longest side is less than half the perimeter.

## Shortcuts and traps

> Before you calculate, ask: which right triangle, which similar pair, or which equal volume is hiding here?

- **Draw the figure to scale** when none is given. A rough sketch often shows a right angle or an isosceles triangle that the words hid.
- **Percent changes in solids.** Raising a sphere's radius by 10% raises its volume by $1.1^3 - 1 = 33.1\%$, not 30%, and its surface by 21%.
- **Slant height versus height.** Curved surface of a cone uses $l$; volume uses $h$. Mixing them is the single most common mensuration slip.
- **Hemisphere surfaces.** "Total surface" includes the flat circle ($3\pi r^2$); "curved surface" does not ($2\pi r^2$). A hollow hemispherical bowl has only the curved part, inside and out.
- **Which π?** CAT answers are usually in terms of $\pi$, or the options are far enough apart that 3.14 and $\frac{22}{7}$ agree. Use $\frac{22}{7}$ when radii are multiples of 7.
- **Right triangle shortcuts.** $r = \frac{a+b-c}{2}$, $R = \frac{c}{2}$, and the altitude to the hypotenuse is $\frac{ab}{c}$.
- **Equal tangents.** In a triangle with an incircle, the tangent lengths from the vertices are $s - a$, $s - b$, $s - c$. This settles many "quadrilateral with an inscribed circle" questions: opposite sides add up to the same total.
- **Options as a check.** If you have found a length, test it in the triangle inequality or Pythagoras before you mark it.

For the algebra that geometry questions often turn into, see [Equations, inequalities and functions](/lessons/equations-inequalities-functions); for ratios, [Ratios, mixtures and averages](/lessons/ratios-mixtures-averages).

## Test yourself

<details><summary>1. An equilateral triangle has side 12. Find its area, inradius and circumradius.</summary>

Area $= \frac{\sqrt3}{4} \cdot 144 = 36\sqrt3 \approx 62.35$. Inradius $= \frac{12}{2\sqrt3} = 2\sqrt3 \approx 3.46$. Circumradius $= \frac{12}{\sqrt3} = 4\sqrt3 \approx 6.93$, twice the inradius.
</details>

<details><summary>2. Each exterior angle of a regular polygon is 30 degrees. How many diagonals does it have?</summary>

$n = \frac{360}{30} = 12$, so it has $\frac{12 \cdot 9}{2} = $ **54** diagonals.
</details>

<details><summary>3. Two chords AB and CD meet at E inside a circle. AE = 6, EB = 4 and CE = 3. Find ED.</summary>

Power of the point E: $AE \cdot EB = CE \cdot ED$, so $24 = 3 \cdot ED$ and **ED = 8**.
</details>

<details><summary>4. A hemispherical bowl of radius 9 cm is full of water, which is poured into a cylinder of radius 6 cm. How high does the water rise?</summary>

Volume $= \frac23 \pi \cdot 729 = 486\pi$. In the cylinder, $\pi \cdot 36 \cdot h = 486\pi$, so **h = 13.5 cm**.
</details>

<details><summary>5. A square has one circle drawn inside it, touching all four sides, and another through its four corners. What is the ratio of the areas of the two circles?</summary>

For side $a$, the inner radius is $\frac{a}{2}$ and the outer radius is half the diagonal, $\frac{a}{\sqrt2}$. Areas go as the squares: $\frac{a^2}{4} : \frac{a^2}{2} = $ **1 : 2**.
</details>

<details><summary>6. A right triangle has vertices at (0, 0), (8, 0) and (0, 6). Find its inradius and its circumcentre.</summary>

Legs 8 and 6, hypotenuse 10. Inradius $= \frac{8 + 6 - 10}{2} = $ **2**. The circumcentre is the midpoint of the hypotenuse, **(4, 3)**, and $R = 5$.
</details>

<details><summary>7. A cone has base radius 5 cm and slant height 13 cm. If it is cut open along a slant line and laid flat, what is the angle of the sector? What is its curved surface area?</summary>

The sector has radius 13 and arc $2\pi \cdot 5 = 10\pi$, so its angle is $\frac{10\pi}{26\pi} \times 360 = \frac{360 \cdot 5}{13} \approx $ **138.5°**. Curved surface $= \pi r l = $ **$65\pi \approx 204.2$ cm²**.
</details>
