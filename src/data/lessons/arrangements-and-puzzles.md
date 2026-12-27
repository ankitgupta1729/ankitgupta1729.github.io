---
slug: arrangements-and-puzzles
title: Arrangements and puzzles: seating, scheduling and conditional logic
subject: Logical reasoning
unit: Analytical reasoning
exams: cat, upsc, iiith, gate
level: Beginner to exam level
summary: How to turn a block of clues into a picture, place the fixed facts first, split into cases when you must, and answer "must be true" and "could be true" questions without guessing, for seating rows and circles, schedules, selections and truth-teller puzzles.
refs:
  - Wikipedia: Logic puzzle | https://en.wikipedia.org/wiki/Logic_puzzle
  - Wikipedia: Contraposition | https://en.wikipedia.org/wiki/Contraposition
  - Wikipedia: Knights and Knaves | https://en.wikipedia.org/wiki/Knights_and_Knaves
  - NPTEL: Discrete Mathematics (propositional logic) | https://nptel.ac.in/courses/106106183
---

## Six people, six clues, one answer

Here is a small puzzle. Six people, P, Q, R, S, T and U, sit in a row of six seats, all facing north.

1. R sits at one of the ends.
2. Q sits immediately to the right of P.
3. Exactly one person sits between S and R.
4. T does not sit at an end.
5. U sits somewhere to the left of S, and U is not at an end.
6. P sits somewhere to the left of T.

Try it before reading on. Most people start at clue 1 and write "R at seat 1 or seat 6", which is exactly right: the fixed or nearly fixed facts go down first.

Now watch how the clues cut the possibilities. With no clues there are $6! = 720$ ways to seat six people. After clue 1 there are 240, after clue 2 only 48, after clue 3 only 8. A computer that tries every seating confirms that all six clues together leave **exactly one** arrangement, and that every clue is needed: drop any one and two to five arrangements survive.

The solving, by hand:

- Clue 3 puts S two seats away from R. If R is in seat 1, S is in seat 3; if R is in seat 6, S is in seat 4.
- Try R in seat 1, S in seat 3. U must be left of S but not at an end, so U is in seat 2. Then seats 4, 5, 6 hold P, Q, T, with PQ together and T not at the end: T in seat 4 and PQ in 5 and 6. But clue 6 wants P left of T. Contradiction, so R is not in seat 1.
- So R is in seat 6 and S in seat 4. U is left of S and not in seat 1: seat 2 or 3. The pair PQ needs two adjacent free seats among 1, 2, 3, 5.
  - U in seat 2 leaves seats 1, 3, 5: no two are adjacent. Impossible.
  - U in seat 3 leaves seats 1, 2, 5: PQ in 1 and 2, T in 5. T is not at an end and P is left of T. Every clue holds.

**The row is P, Q, U, S, T, R.**

```figure The solved row. "Left" and "right" are the sitters' own left and right; facing north, their left is your left as you look at the page.
<svg viewBox="0 0 560 250" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Six boxes in a row labelled P Q U S T R from seat 1 to seat 6, with arrows showing that left means towards seat 1 when facing north">
<rect width="560" height="250" fill="#f7f8fe"/>
<defs><marker id="ah2a3bd1" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#2a3bd1"/></marker><marker id="ahe8553a" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#e8553a"/></marker><marker id="ah64748b" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#64748b"/></marker></defs>
<text x="280" y="28" font-size="14" text-anchor="middle" fill="#1b2160" font-weight="bold" font-family="sans-serif">Six seats in a row, everyone facing north (towards the top)</text>
<rect x="44" y="70" width="52" height="52" rx="8" fill="#fff" stroke="#2a3bd1" stroke-width="2"/>
<text x="70" y="104" font-size="20" text-anchor="middle" fill="#1b2160" font-weight="bold" font-family="sans-serif">P</text>
<text x="70" y="142" font-size="13" text-anchor="middle" fill="#64748b" font-family="sans-serif">seat 1</text>
<line x1="70" y1="66" x2="70" y2="50" stroke="#64748b" stroke-width="1.5" marker-end="url(#ah64748b)"/>
<rect x="124" y="70" width="52" height="52" rx="8" fill="#fff" stroke="#2a3bd1" stroke-width="2"/>
<text x="150" y="104" font-size="20" text-anchor="middle" fill="#1b2160" font-weight="bold" font-family="sans-serif">Q</text>
<text x="150" y="142" font-size="13" text-anchor="middle" fill="#64748b" font-family="sans-serif">seat 2</text>
<line x1="150" y1="66" x2="150" y2="50" stroke="#64748b" stroke-width="1.5" marker-end="url(#ah64748b)"/>
<rect x="204" y="70" width="52" height="52" rx="8" fill="#fff" stroke="#2a3bd1" stroke-width="2"/>
<text x="230" y="104" font-size="20" text-anchor="middle" fill="#1b2160" font-weight="bold" font-family="sans-serif">U</text>
<text x="230" y="142" font-size="13" text-anchor="middle" fill="#64748b" font-family="sans-serif">seat 3</text>
<line x1="230" y1="66" x2="230" y2="50" stroke="#64748b" stroke-width="1.5" marker-end="url(#ah64748b)"/>
<rect x="284" y="70" width="52" height="52" rx="8" fill="#fff" stroke="#2a3bd1" stroke-width="2"/>
<text x="310" y="104" font-size="20" text-anchor="middle" fill="#1b2160" font-weight="bold" font-family="sans-serif">S</text>
<text x="310" y="142" font-size="13" text-anchor="middle" fill="#64748b" font-family="sans-serif">seat 4</text>
<line x1="310" y1="66" x2="310" y2="50" stroke="#64748b" stroke-width="1.5" marker-end="url(#ah64748b)"/>
<rect x="364" y="70" width="52" height="52" rx="8" fill="#fff" stroke="#2a3bd1" stroke-width="2"/>
<text x="390" y="104" font-size="20" text-anchor="middle" fill="#1b2160" font-weight="bold" font-family="sans-serif">T</text>
<text x="390" y="142" font-size="13" text-anchor="middle" fill="#64748b" font-family="sans-serif">seat 5</text>
<line x1="390" y1="66" x2="390" y2="50" stroke="#64748b" stroke-width="1.5" marker-end="url(#ah64748b)"/>
<rect x="444" y="70" width="52" height="52" rx="8" fill="#fff" stroke="#2a3bd1" stroke-width="2"/>
<text x="470" y="104" font-size="20" text-anchor="middle" fill="#1b2160" font-weight="bold" font-family="sans-serif">R</text>
<text x="470" y="142" font-size="13" text-anchor="middle" fill="#64748b" font-family="sans-serif">seat 6</text>
<line x1="470" y1="66" x2="470" y2="50" stroke="#64748b" stroke-width="1.5" marker-end="url(#ah64748b)"/>
<line x1="250" y1="175" x2="80" y2="175" stroke="#e8553a" stroke-width="2.5" marker-end="url(#ahe8553a)"/>
<text x="165" y="195" font-size="14" text-anchor="middle" fill="#e8553a" font-weight="bold" font-family="sans-serif">their LEFT</text>
<line x1="310" y1="175" x2="480" y2="175" stroke="#2a3bd1" stroke-width="2.5" marker-end="url(#ah2a3bd1)"/>
<text x="395" y="195" font-size="14" text-anchor="middle" fill="#2a3bd1" font-weight="bold" font-family="sans-serif">their RIGHT</text>
<text x="280" y="232" font-size="13" text-anchor="middle" fill="#1b2160" font-family="sans-serif">Facing south instead? Swap the arrows: their left is then your right.</text>
</svg>
```

That is the whole skill in miniature: draw the seats, place what is fixed, try the few cases a clue allows, and kill each case with a contradiction. The rest of this lesson makes that method reliable for the shapes exams actually use: rows, circles, schedules (two attributes at once), selections with "if... then" rules, and truth-tellers and liars.

## Rows and circles: getting left and right right

Most lost marks in seating questions are not logic errors; they are direction errors. Fix the convention once and draw it every time.

### Rows

- People **facing north** (towards the top of your page): their left is your left.
- People **facing south** (towards you): their left is your **right**. Draw them facing you and mirror everything.
- "Immediately to the right" means the very next seat. "To the right" alone means anywhere on that side.
- "Exactly one person between A and B" fixes the gap but **not the order**: A can be on either side.
- When some face north and some face south, write a small arrow under each person and read every clue from that person's point of view.

### Circles

In a circle everyone is the same, so rotating the whole table gives the "same" seating. Fix one person (usually the one in the most clues) at the bottom of your drawing, and you remove the rotations for free: six people round a table have $5! = 120$ distinct arrangements, not $720$.

> Facing the centre, your left is clockwise. Facing outwards, your left is anticlockwise.

Check it with your body: sit at the bottom of a drawn circle, look up at the centre, and your left hand points towards the left side of the page, which is the clockwise direction from the bottom.

**Worked example 1 (circle).** Six friends, A to F, sit round a table facing the centre. B is second to the left of A. C sits directly opposite A. D is a neighbour of C. E is not next to B. Find the order.

1. Fix A at the bottom (position 0) and number the seats 0 to 5 clockwise. Second to the left of A is two steps clockwise: **B at 2**.
2. Opposite A is 3 steps away: **C at 3**.
3. C's neighbours are seats 2 and 4. Seat 2 is B, so **D at 4**.
4. Seats 1 and 5 remain for E and F. Seat 1 touches B (seat 2), so **E at 5** and **F at 1**.

Clockwise from A: **A, F, B, C, D, E**. A brute-force check of all 120 seatings finds this one only.

```figure The circle from worked example 1, drawn with A fixed at the bottom. For people facing the centre, "left" runs clockwise.
<svg viewBox="0 0 600 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Round table with six people; going clockwise from A at the bottom the order is A, F, B, C, D, E. Notes say that for people facing the centre, left means clockwise">
<rect width="600" height="300" fill="#f7f8fe"/>
<defs><marker id="ahe8553a" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#e8553a"/></marker><marker id="ah2a3bd1" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#2a3bd1"/></marker></defs>
<circle cx="190" cy="150" r="60" fill="#dfe5ff" stroke="#2a3bd1" stroke-width="2"/>
<text x="190" y="155" font-size="14" text-anchor="middle" fill="#2a3bd1" font-family="sans-serif">table</text>
<circle cx="190" cy="245" r="19" fill="#fff" stroke="#e8553a" stroke-width="2"/><text x="190" y="250" font-size="14" text-anchor="middle" fill="#1b2160" font-weight="bold" font-family="sans-serif">A</text>
<circle cx="107.728" cy="197.5" r="19" fill="#fff" stroke="#2a3bd1" stroke-width="2"/><text x="107.728" y="202.5" font-size="14" text-anchor="middle" fill="#1b2160" font-weight="bold" font-family="sans-serif">F</text>
<circle cx="107.728" cy="102.5" r="19" fill="#fff" stroke="#2a3bd1" stroke-width="2"/><text x="107.728" y="107.5" font-size="14" text-anchor="middle" fill="#1b2160" font-weight="bold" font-family="sans-serif">B</text>
<circle cx="190" cy="55" r="19" fill="#fff" stroke="#2a3bd1" stroke-width="2"/><text x="190" y="60" font-size="14" text-anchor="middle" fill="#1b2160" font-weight="bold" font-family="sans-serif">C</text>
<circle cx="272.272" cy="102.5" r="19" fill="#fff" stroke="#2a3bd1" stroke-width="2"/><text x="272.272" y="107.5" font-size="14" text-anchor="middle" fill="#1b2160" font-weight="bold" font-family="sans-serif">D</text>
<circle cx="272.272" cy="197.5" r="19" fill="#fff" stroke="#2a3bd1" stroke-width="2"/><text x="272.272" y="202.5" font-size="14" text-anchor="middle" fill="#1b2160" font-weight="bold" font-family="sans-serif">E</text>
<polyline points="167.8,276.1 163.4,275.2 159.0,274.2 154.7,273.0 150.4,271.7 146.2,270.3 142.1,268.7 137.9,266.9 133.9,265.0 129.9,263.0 126.0,260.9 122.2,258.6 118.4,256.1 114.8,253.6 111.2,250.9 107.7,248.1 104.4,245.1 101.1,242.1 97.9,238.9 94.9,235.6 91.9,232.3 89.1,228.8 86.4,225.2 83.9,221.6 81.4,217.8 79.1,214.0 77.0,210.1 75.0,206.1 73.1,202.1 71.3,197.9 69.7,193.8 68.3,189.6 67.0,185.3 65.8,181.0 64.8,176.6 63.9,172.2 63.2,167.8 62.7,163.4 62.3,158.9 62.1,154.5 62.0,150.0" fill="none" stroke="#e8553a" stroke-width="2.5" marker-end="url(#ahe8553a)"/>
<text x="30" y="280" font-size="13" text-anchor="start" fill="#e8553a" font-family="sans-serif">clockwise</text>
<text x="340" y="70" font-size="13" text-anchor="start" fill="#1b2160" font-weight="bold" font-family="sans-serif">Everyone faces the centre.</text>
<text x="340" y="96" font-size="13" text-anchor="start" fill="#1b2160" font-family="sans-serif">Sitting at A and looking at the table,</text>
<text x="340" y="122" font-size="13" text-anchor="start" fill="#1b2160" font-family="sans-serif">your left hand points clockwise.</text>
<text x="340" y="148" font-size="13" text-anchor="start" fill="#e8553a" font-weight="bold" font-family="sans-serif">So: left of A = F, second left = B,</text>
<text x="340" y="174" font-size="13" text-anchor="start" fill="#e8553a" font-weight="bold" font-family="sans-serif">right of A = E, opposite A = C.</text>
<text x="340" y="200" font-size="13" text-anchor="start" fill="#1b2160" font-family="sans-serif">Facing outwards? Left becomes</text>
<text x="340" y="226" font-size="13" text-anchor="start" fill="#1b2160" font-family="sans-serif">anticlockwise.</text>
</svg>
```

Now you can answer anything about it: the person to the immediate right of E (one step anticlockwise from seat 5) is D; the person opposite F (seat 1, so seat 4) is D too.

## Schedules and grids: two attributes at once

Harder sets give each person two or three properties: a day and a subject, a floor and a car colour. Do not hold this in your head. Draw a **grid** with people down the side and slots across the top, and mark ✗ for every cell a clue kills and ✓ when one is forced. A second strip holds the other attribute.

**Worked example 2 (schedule).** Five teachers V, W, X, Y and Z give one talk each, Monday to Friday, on five different subjects: Maths, Physics, Chemistry, Biology and English.

1. The Chemistry talk is on Wednesday.
2. X speaks on the day right after V.
3. W speaks on Monday or Friday, and not on English.
4. The Maths talk is on the day right before Y's talk.
5. Z speaks on Biology, but not on Thursday.
6. The English talk comes later in the week than the Physics talk.
7. Y does not speak on Friday.

**Step 1: single-clue crosses.** W can only be Monday or Friday (clue 3). Z cannot be Thursday (clue 5) or Wednesday (Wednesday is Chemistry, Z is Biology). Y cannot be Monday (there is no day before it for Maths) or Friday (clue 7). V cannot be Friday and X cannot be Monday (clue 2).

**Step 2: split on W, which has only two options.**

*W on Monday.* Z is then Tuesday or Friday.
- Z on Tuesday: the VX pair fits Wednesday–Thursday or Thursday–Friday. The first leaves Y on Friday (banned). The second puts Y on Wednesday, so Maths is Tuesday, but Tuesday is Z's Biology. Dead.
- Z on Friday: V, X, Y take Tuesday to Thursday. VX on Tuesday–Wednesday puts Y on Thursday and Maths on Wednesday, which is Chemistry. Dead. VX on Wednesday–Thursday puts Y on Tuesday and Maths on Monday (W's talk, allowed since W is not English). The last two subjects, Physics and English, go to Tuesday and Thursday, and clue 6 puts Physics first. **This works.**

*W on Friday.* Z is Monday or Tuesday.
- Z on Monday: VX on Tuesday–Wednesday leaves Y Thursday with Maths on Wednesday (Chemistry). VX on Wednesday–Thursday leaves Y Tuesday with Maths on Monday, which is Z's Biology. Dead.
- Z on Tuesday: the only consecutive free pair is Wednesday–Thursday, leaving Y on Monday, which clue 4 forbids. Dead.

**The schedule: Monday W Maths, Tuesday Y Physics, Wednesday V Chemistry, Thursday X English, Friday Z Biology.**

```figure The grid for worked example 2. Most of the work is done by crosses from single clues; the case split on W finishes it.
<svg viewBox="0 0 560 320" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Grid of five speakers against five weekdays, with crosses labelled by the clue that removes them, green ticks for the final schedule W Monday, Y Tuesday, V Wednesday, X Thursday, Z Friday, and the subjects underneath">
<rect width="560" height="320" fill="#f7f8fe"/>
<text x="160" y="38" font-size="14" text-anchor="middle" fill="#1b2160" font-weight="bold" font-family="sans-serif">Mon</text>
<text x="240" y="38" font-size="14" text-anchor="middle" fill="#1b2160" font-weight="bold" font-family="sans-serif">Tue</text>
<text x="320" y="38" font-size="14" text-anchor="middle" fill="#1b2160" font-weight="bold" font-family="sans-serif">Wed</text>
<text x="400" y="38" font-size="14" text-anchor="middle" fill="#1b2160" font-weight="bold" font-family="sans-serif">Thu</text>
<text x="480" y="38" font-size="14" text-anchor="middle" fill="#1b2160" font-weight="bold" font-family="sans-serif">Fri</text>
<text x="106" y="72" font-size="15" text-anchor="end" fill="#1b2160" font-weight="bold" font-family="sans-serif">V</text>
<rect x="120" y="50" width="80" height="34" fill="#fff" stroke="#64748b" stroke-width="1"/>
<rect x="200" y="50" width="80" height="34" fill="#fff" stroke="#64748b" stroke-width="1"/>
<rect x="280" y="50" width="80" height="34" fill="#dcfce7" stroke="#64748b" stroke-width="1"/>
<text x="320" y="72" font-size="17" text-anchor="middle" fill="#15803d" font-weight="bold" font-family="sans-serif">✓</text>
<rect x="360" y="50" width="80" height="34" fill="#fff" stroke="#64748b" stroke-width="1"/>
<rect x="440" y="50" width="80" height="34" fill="#fff" stroke="#64748b" stroke-width="1"/>
<text x="480" y="72" font-size="12" text-anchor="middle" fill="#e8553a" font-family="sans-serif">✗ clue 2</text>
<text x="106" y="106" font-size="15" text-anchor="end" fill="#1b2160" font-weight="bold" font-family="sans-serif">W</text>
<rect x="120" y="84" width="80" height="34" fill="#dcfce7" stroke="#64748b" stroke-width="1"/>
<text x="160" y="106" font-size="17" text-anchor="middle" fill="#15803d" font-weight="bold" font-family="sans-serif">✓</text>
<rect x="200" y="84" width="80" height="34" fill="#fff" stroke="#64748b" stroke-width="1"/>
<text x="240" y="106" font-size="12" text-anchor="middle" fill="#e8553a" font-family="sans-serif">✗ clue 3</text>
<rect x="280" y="84" width="80" height="34" fill="#fff" stroke="#64748b" stroke-width="1"/>
<text x="320" y="106" font-size="12" text-anchor="middle" fill="#e8553a" font-family="sans-serif">✗ clue 3</text>
<rect x="360" y="84" width="80" height="34" fill="#fff" stroke="#64748b" stroke-width="1"/>
<text x="400" y="106" font-size="12" text-anchor="middle" fill="#e8553a" font-family="sans-serif">✗ clue 3</text>
<rect x="440" y="84" width="80" height="34" fill="#fff" stroke="#64748b" stroke-width="1"/>
<text x="106" y="140" font-size="15" text-anchor="end" fill="#1b2160" font-weight="bold" font-family="sans-serif">X</text>
<rect x="120" y="118" width="80" height="34" fill="#fff" stroke="#64748b" stroke-width="1"/>
<text x="160" y="140" font-size="12" text-anchor="middle" fill="#e8553a" font-family="sans-serif">✗ clue 2</text>
<rect x="200" y="118" width="80" height="34" fill="#fff" stroke="#64748b" stroke-width="1"/>
<rect x="280" y="118" width="80" height="34" fill="#fff" stroke="#64748b" stroke-width="1"/>
<rect x="360" y="118" width="80" height="34" fill="#dcfce7" stroke="#64748b" stroke-width="1"/>
<text x="400" y="140" font-size="17" text-anchor="middle" fill="#15803d" font-weight="bold" font-family="sans-serif">✓</text>
<rect x="440" y="118" width="80" height="34" fill="#fff" stroke="#64748b" stroke-width="1"/>
<text x="106" y="174" font-size="15" text-anchor="end" fill="#1b2160" font-weight="bold" font-family="sans-serif">Y</text>
<rect x="120" y="152" width="80" height="34" fill="#fff" stroke="#64748b" stroke-width="1"/>
<text x="160" y="174" font-size="12" text-anchor="middle" fill="#e8553a" font-family="sans-serif">✗ clue 4</text>
<rect x="200" y="152" width="80" height="34" fill="#dcfce7" stroke="#64748b" stroke-width="1"/>
<text x="240" y="174" font-size="17" text-anchor="middle" fill="#15803d" font-weight="bold" font-family="sans-serif">✓</text>
<rect x="280" y="152" width="80" height="34" fill="#fff" stroke="#64748b" stroke-width="1"/>
<rect x="360" y="152" width="80" height="34" fill="#fff" stroke="#64748b" stroke-width="1"/>
<rect x="440" y="152" width="80" height="34" fill="#fff" stroke="#64748b" stroke-width="1"/>
<text x="480" y="174" font-size="12" text-anchor="middle" fill="#e8553a" font-family="sans-serif">✗ clue 7</text>
<text x="106" y="208" font-size="15" text-anchor="end" fill="#1b2160" font-weight="bold" font-family="sans-serif">Z</text>
<rect x="120" y="186" width="80" height="34" fill="#fff" stroke="#64748b" stroke-width="1"/>
<rect x="200" y="186" width="80" height="34" fill="#fff" stroke="#64748b" stroke-width="1"/>
<rect x="280" y="186" width="80" height="34" fill="#fff" stroke="#64748b" stroke-width="1"/>
<text x="320" y="208" font-size="12" text-anchor="middle" fill="#e8553a" font-family="sans-serif">✗ clue 1,5</text>
<rect x="360" y="186" width="80" height="34" fill="#fff" stroke="#64748b" stroke-width="1"/>
<text x="400" y="208" font-size="12" text-anchor="middle" fill="#e8553a" font-family="sans-serif">✗ clue 5</text>
<rect x="440" y="186" width="80" height="34" fill="#dcfce7" stroke="#64748b" stroke-width="1"/>
<text x="480" y="208" font-size="17" text-anchor="middle" fill="#15803d" font-weight="bold" font-family="sans-serif">✓</text>
<text x="106" y="255" font-size="13" text-anchor="end" fill="#64748b" font-family="sans-serif">subject</text>
<rect x="120" y="236" width="80" height="30" fill="#ede9fe" stroke="#7c3aed" stroke-width="1"/>
<text x="160" y="256" font-size="13" text-anchor="middle" fill="#7c3aed" font-weight="bold" font-family="sans-serif">Maths</text>
<rect x="200" y="236" width="80" height="30" fill="#ede9fe" stroke="#7c3aed" stroke-width="1"/>
<text x="240" y="256" font-size="13" text-anchor="middle" fill="#7c3aed" font-weight="bold" font-family="sans-serif">Physics</text>
<rect x="280" y="236" width="80" height="30" fill="#ede9fe" stroke="#7c3aed" stroke-width="1"/>
<text x="320" y="256" font-size="13" text-anchor="middle" fill="#7c3aed" font-weight="bold" font-family="sans-serif">Chemistry</text>
<rect x="360" y="236" width="80" height="30" fill="#ede9fe" stroke="#7c3aed" stroke-width="1"/>
<text x="400" y="256" font-size="13" text-anchor="middle" fill="#7c3aed" font-weight="bold" font-family="sans-serif">English</text>
<rect x="440" y="236" width="80" height="30" fill="#ede9fe" stroke="#7c3aed" stroke-width="1"/>
<text x="480" y="256" font-size="13" text-anchor="middle" fill="#7c3aed" font-weight="bold" font-family="sans-serif">Biology</text>
<text x="300" y="298" font-size="13" text-anchor="middle" fill="#1b2160" font-family="sans-serif">Crosses: what single clues rule out at the start. Ticks: the one schedule that survives.</text>
</svg>
```

Notice the strategy: **split on the entity with the fewest options**. W had two; splitting on V (four options) would have doubled the work. A computer check also shows that each of the seven clues is needed: drop clue 7 and a second schedule appears (W Physics on Monday, Z on Tuesday, V Wednesday, X Maths on Thursday, Y English on Friday).

## Selection puzzles and conditional logic

UPSC's CSAT and GATE's aptitude section like "choose a team" questions built from "if... then" rules. One piece of logic does most of the work.

> "If A then B" is the same statement as "if not B then not A". It does **not** mean "if B then A".

The second form is the **contrapositive**, and it is always equivalent. The reversed form (the **converse**) is a different claim. Translate every rule into a small arrow before you start:

| Words | Arrow | Also means |
|---|---|---|
| If M is chosen, N must be chosen | M → N | not N → not M |
| S is chosen only if M is chosen | S → M | not M → not S |
| O and P cannot both be chosen | O → not P | P → not O |
| If Q is not chosen, R must be | not Q → R | at least one of Q, R |
| Unless Q is chosen, R is chosen | not Q → R | same as above |

"Only if" trips almost everyone: "S only if M" means S needs M, so S → M. M can still be chosen without S.

**Worked example 3 (selection).** A team of exactly four is picked from M, N, O, P, Q, R, S under these rules: if M is chosen, N must be; O and P cannot both be chosen; if Q is not chosen, R must be; S is chosen only if M is chosen; N and R cannot both be chosen.

*(a) If S is chosen, who are the other three?* S → M → N. N rules out R. Then "Q or R" forces **Q**. Team: **S, M, N, Q**.

*(b) Can R ever be chosen?* Suppose R is in. Then N is out (last rule), so M is out (contrapositive of M → N), so S is out (contrapositive of S → M). The only people left besides R are O, P and Q, and O and P cannot be together, so at most R, Q and one of O or P: three people. We need four. **R can never be chosen.**

*(c) List every valid team.* Since R is out, Q is always in. Then: **MNOQ, MNPQ, MNQS**, three teams in all, which a computer check over all 35 four-person groups confirms. M, N and Q are in every team.

That last line answers the classic question "which of these must be true?". Part (b) is the habit that wins these sets: when a choice looks possible, chase its consequences to a contradiction before you trust it.

## Incomplete information: when the clues allow several cases

CAT's DILR sets often stop short of a unique answer. The questions then ask what **must** be true, what **could** be true, or add a condition ("if Divya was second in English, then..."). The method is to find every surviving case, list them side by side, and read the answers off the list.

**Worked example 4 (CAT style).** Five students, Anu, Bina, Charu, Divya and Esha, got ranks 1 to 5 in Maths and, separately, ranks 1 to 5 in English (no ties).

1. Whoever came first in Maths came last in English.
2. Anu's Maths rank is better (smaller) than Anu's English rank.
3. Bina's two ranks add up to 6.
4. Charu came first in English.
5. Divya got the same rank in both subjects.
6. Esha's Maths rank is one place below Charu's.
7. Esha did better than Bina in English.

**Who can top Maths?** That person must be 5th in English (clue 1). Not Charu (1st in English), not Divya (whose ranks are equal, and 1 is not 5), not Esha (who is below Charu in Maths). So only **Anu or Bina**.

*Anu tops Maths* (so Anu is 5th in English, and clue 2 holds). Bina's pair (Maths, English) adds to 6 using ranks other than Maths 1 and English 1 or 5: (2, 4), (3, 3) or (4, 2). (4, 2) fails clue 7, since Esha would need English 1, which is Charu's. With (3, 3), Esha must be 2nd in English, Divya 4th in both, and Charu and Esha would need consecutive Maths ranks from {2, 5}: impossible. With (2, 4): Maths ranks 3, 4, 5 remain for Charu, Divya, Esha with Esha just below Charu. Charu 3 and Esha 4 would put Divya at Maths 5, but Divya's English rank is 2 or 3. So Charu 4, Esha 5, Divya 3 (English 3), and Esha English 2. **Case 1.**

*Bina tops Maths* (1 + 5 = 6, clue 3 holds). Charu and Esha take consecutive Maths ranks from 2 to 5; Anu and Divya take the other two, with Divya's English rank equal to Divya's Maths rank and Anu's English worse than Anu's Maths, all English ranks from {2, 3, 4}.
- Charu 2, Esha 3: Anu and Divya get Maths 4 and 5. Divya cannot be 5 (English 5 is Bina's), so Anu is 5 and can't be worse in English. Dead.
- Charu 3, Esha 4: Anu and Divya get 2 and 5. Divya 2, Anu 5: same problem. Dead.
- Charu 4, Esha 5: Anu and Divya get 2 and 3. Divya 3 gives Anu (2, 4) and Esha English 2: **Case 2**. Divya 2 gives Anu (3, 4) and Esha English 3: **Case 3**.

```figure Worked example 4 as a case tree. Branch first on the clue with the fewest options (who tops Maths), and record every case that survives.
<svg viewBox="0 0 620 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="A tree of cases: the Maths topper is Anu or Bina; the Anu branch gives one case and the Bina branch gives two, three cases in all">
<rect width="620" height="300" fill="#f7f8fe"/>
<defs><marker id="ah64748b" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#64748b"/></marker></defs>
<rect x="170.0" y="12" width="260" height="46" rx="8" fill="#dfe5ff" stroke="#2a3bd1" stroke-width="2"/>
<text x="300" y="31" font-size="13" text-anchor="middle" fill="#1b2160" font-family="sans-serif">Who tops Maths? (must be 5th in English)</text>
<text x="300" y="48" font-size="13" text-anchor="middle" fill="#1b2160" font-family="sans-serif">only Anu or Bina can</text>
<line x1="240" y1="58" x2="140" y2="92" stroke="#64748b" stroke-width="2" marker-end="url(#ah64748b)"/>
<line x1="360" y1="58" x2="440" y2="92" stroke="#64748b" stroke-width="2" marker-end="url(#ah64748b)"/>
<rect x="30.0" y="95" width="220" height="46" rx="8" fill="#fff" stroke="#2a3bd1" stroke-width="2"/>
<text x="140" y="114" font-size="13" text-anchor="middle" fill="#1b2160" font-family="sans-serif">Anu M1, E5</text>
<text x="140" y="131" font-size="13" text-anchor="middle" fill="#1b2160" font-family="sans-serif">Bina (M,E) = (2,4) only</text>
<rect x="320.0" y="95" width="240" height="46" rx="8" fill="#fff" stroke="#2a3bd1" stroke-width="2"/>
<text x="440" y="114" font-size="13" text-anchor="middle" fill="#1b2160" font-family="sans-serif">Bina M1, E5</text>
<text x="440" y="131" font-size="13" text-anchor="middle" fill="#1b2160" font-family="sans-serif">Charu, Esha = M(4,5) only</text>
<line x1="140" y1="141" x2="140" y2="180" stroke="#64748b" stroke-width="2" marker-end="url(#ah64748b)"/>
<line x1="400" y1="141" x2="350" y2="180" stroke="#64748b" stroke-width="2" marker-end="url(#ah64748b)"/>
<line x1="480" y1="141" x2="530" y2="180" stroke="#64748b" stroke-width="2" marker-end="url(#ah64748b)"/>
<rect x="30.0" y="183" width="220" height="64" rx="8" fill="#dcfce7" stroke="#15803d" stroke-width="2"/>
<text x="140" y="202" font-size="13" text-anchor="middle" fill="#1b2160" font-family="sans-serif">Case 1</text>
<text x="140" y="219" font-size="13" text-anchor="middle" fill="#1b2160" font-family="sans-serif">Divya 3,3   Esha 5,2</text>
<text x="140" y="236" font-size="13" text-anchor="middle" fill="#1b2160" font-family="sans-serif">Charu 4,1</text>
<rect x="260.0" y="183" width="170" height="64" rx="8" fill="#dcfce7" stroke="#15803d" stroke-width="2"/>
<text x="345" y="202" font-size="13" text-anchor="middle" fill="#1b2160" font-family="sans-serif">Case 2</text>
<text x="345" y="219" font-size="13" text-anchor="middle" fill="#1b2160" font-family="sans-serif">Divya 3,3  Anu 2,4</text>
<text x="345" y="236" font-size="13" text-anchor="middle" fill="#1b2160" font-family="sans-serif">Esha 5,2</text>
<rect x="455.0" y="183" width="150" height="64" rx="8" fill="#dcfce7" stroke="#15803d" stroke-width="2"/>
<text x="530" y="202" font-size="13" text-anchor="middle" fill="#1b2160" font-family="sans-serif">Case 3</text>
<text x="530" y="219" font-size="13" text-anchor="middle" fill="#1b2160" font-family="sans-serif">Divya 2,2</text>
<text x="530" y="236" font-size="13" text-anchor="middle" fill="#1b2160" font-family="sans-serif">Anu 3,4  Esha 5,3</text>
<text x="320" y="280" font-size="13" text-anchor="middle" fill="#e8553a" font-weight="bold" font-family="sans-serif">Fixed in every case: Charu is 4th in Maths and 1st in English, Esha is 5th in Maths.</text>
</svg>
```

Now the questions answer themselves:

- *Esha's Maths rank?* 5th in every case: **determined**.
- *Who topped Maths?* Anu or Bina: **cannot be determined**.
- *If Divya's ranks were both 2, who was last in English?* Only case 3: **Bina**.
- *For how many students can the Maths rank be fixed?* Charu (4) and Esha (5) only: **2**.

A brute-force search over all $120 \times 120$ pairs of rank lists finds exactly these three cases.

## Truth-tellers and liars

GATE and IIIT Hyderabad sometimes set puzzles where each person always tells the truth or always lies. Do not argue in circles. With $n$ people there are $2^n$ possible labellings; for three people, eight. Test each: a truth-teller's statement must be true, a liar's must be false.

**Worked example 5.** X says, "Y is a liar." Y says, "X and Z are both liars." Z says, "Exactly one of X and Y tells the truth."

Shortcut: X's statement makes X and Y opposite types (if X is truthful, Y lies; if X lies, Y is truthful). So exactly one of X and Y tells the truth, and Z's statement is **true**: Z is a truth-teller. Now Y's claim "X and Z are both liars" is false (Z is truthful), so Y is a liar, and X, who called Y a liar, is truthful. **X and Z tell the truth; Y lies.** Checking all eight labellings confirms this is the only consistent one.

## Shortcuts and traps

- **Fixed facts first, then the most restricted person.** Split cases on whoever has the fewest options. Two cases you can finish beat five you half-finish.
- **"Between" is symmetric, "right of" is not.** "One person between A and B" allows either order. Write both.
- **Facing south mirrors the row.** Draw an arrow on each person before reading a single direction clue.
- **Fix one person in a circle.** It removes rotations; never count rotations as new arrangements.
- **Contrapositive yes, converse no.** "M → N" gives "not N → not M", never "N → M".
- **"Only if" points backwards.** "S only if M" is S → M.
- **Must, could, cannot.** "Must be true" means true in every case; "could be true" means true in at least one; an option that is false in every case "cannot be true". List the cases before you answer.
- **Use the options.** In a multiple-choice set, plugging each option into the clues is often faster than solving from scratch, and it is always a good check.
- **Read conditional questions as new clues.** "If Divya was 2nd in both..." applies only to that question; go back to all the cases for the next one.
- **Unused clue warning.** If you have finished and a clue was never used, check whether it kills a case you kept.

For counting how many arrangements are possible at all, see [permutations and combinations](/lessons/counting-and-recurrences); for sets built on tables and charts, see [data interpretation](/lessons/data-interpretation); for tournament sets, see [games and tournaments](/lessons/games-and-tournaments).

## Test yourself

<details><summary>1. Five people J, K, L, M, N sit in a row facing south. K sits at the extreme left end of the row (left as they face it). L sits immediately to the right of K. M and N sit next to each other. Neither J nor N sits at the extreme right end. Who sits at the extreme right end, and who sits in the middle?</summary>

Facing south, their left end is on your right. Number seats 1 to 5 from **your** left: K is in seat 5, and L, immediately to K's right, is in seat 4. Their right end is your seat 1, and it is not J or N, so it is M. N must be next to M: seat 2. J takes seat 3.

From your left: M, N, J, L, K. **M is at the extreme right end; J is in the middle.** (Unique: checked over all 120 seatings.)
</details>

<details><summary>2. In worked example 3 (the team of four), O is chosen. Who are the other three?</summary>

R is never chosen, so Q is always chosen. O rules out P. That leaves M, N, S for two places. S needs M, and M needs N, so S cannot come without both, which would make five. So the team is **O, M, N, Q**.
</details>

<details><summary>3. In worked example 4 (the ranks), suppose we also learn that Anu was not last in English. Who topped Maths, and what are Divya's possible ranks?</summary>

Anu was last in English only in case 1, so cases 2 and 3 remain. In both, **Bina topped Maths**. Divya is 3rd in both subjects (case 2) or 2nd in both (case 3), so Divya's rank is still **not fixed: 2 or 3**.
</details>

<details><summary>4. Translate and judge: "A student may join the club only if they have a library card." Priya has a library card. Must Priya be a club member?</summary>

The rule is "member → card". Having a card is the converse direction, which the rule says nothing about. **No**, Priya need not be a member. What does follow: anyone without a card is not a member.
</details>

<details><summary>5. In worked example 2 (the talks), which single clue could you drop and still find more than one schedule, and what changes?</summary>

Every clue is needed; for example dropping clue 7 (Y not on Friday) lets a second schedule in: Monday W Physics, Tuesday Z Biology, Wednesday V Chemistry, Thursday X Maths, Friday Y English. Check clue 4: Maths (Thursday) is the day before Y (Friday). Clue 6: English (Friday) is after Physics (Monday). So **clue 7 is what removes it**.
</details>

<details><summary>6. P says "Q is a truth-teller." Q says "P and I are of different types." Is each a truth-teller or a liar?</summary>

If P is truthful, Q is truthful, and Q's claim that they differ would be false: contradiction. So P lies, and Q is a liar (P's claim was false). Then Q's statement "we differ" must be false, and indeed both are liars, so it is false. Consistent. **Both are liars.**
</details>
