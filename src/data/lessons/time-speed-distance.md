---
slug: time-speed-distance
title: Time, speed and distance, the CAT way
subject: Quantitative aptitude
unit: Arithmetic
exams: cat, upsc, gate
level: Beginner to exam level
summary: One formula and three ideas (relative speed, ratios and average speed) solve almost every train, boat, race and circular-track question, quickly and without algebra, with an animation to see relative speed happen.
refs:
  - NCERT Mathematics, Class 7 and 8 (ratio and proportion, rates) | https://ncert.nic.in/textbook.php
  - Wikipedia: Relative velocity | https://en.wikipedia.org/wiki/Relative_velocity
  - Wikipedia: Harmonic mean (average speed) | https://en.wikipedia.org/wiki/Harmonic_mean
---

## One formula, used three ways

Everything here comes from

$$\text{distance} = \text{speed} \times \text{time}.$$

The skill CAT tests isn't the formula; it's choosing which quantity is **fixed** in a problem and letting the other two trade off in a ratio:

- **Same time** → distance is proportional to speed. (Two people walking for the same hour.)
- **Same distance** → time is *inversely* proportional to speed. (Two trains covering the same route.)
- **Same speed** → distance is proportional to time.

Units first: to turn km/h into m/s, multiply by $\frac{5}{18}$; the other way, multiply by $\frac{18}{5}$. So 72 km/h is 20 m/s, and 15 m/s is 54 km/h.

## Ratios instead of equations

**Example.** Walking at $\frac{3}{4}$ of her usual speed, Meera reaches office 20 minutes late. What is her usual time?

Same distance, so time is inversely proportional to speed. Speed ratio new : usual $= 3 : 4$, so time ratio $= 4 : 3$. The difference, $4 - 3 = 1$ part, is 20 minutes, so the usual time, 3 parts, is **60 minutes**.

No variables, no equations: just "parts". This style is what makes CAT arithmetic fast.

## Relative speed: the most important idea

When two things move, imagine standing on one of them. From there, the other seems to move at the **relative speed**:

- moving **towards** each other (or directly apart): add the speeds;
- moving in the **same direction**: subtract them.

Then the time to meet (or to catch up) is the gap divided by the relative speed. Watch it happen, then try your own numbers:

```widget trains
{}
```

### Trains

A train "passes" something when its **front reaches the object's start until its back leaves the object's end**, so the distance covered is its own length plus the object's length.

| A train of length L passes… | Distance covered | Speed used |
|---|---|---|
| a pole or a person standing still | $L$ | its own |
| a platform of length P | $L + P$ | its own |
| another train of length M, opposite direction | $L + M$ | sum of the speeds |
| another train of length M, same direction | $L + M$ | difference of the speeds |

```figure Why a train passing a platform covers its own length plus the platform's: the front must travel from the platform's start until the back clears its end.
<svg viewBox="0 0 560 230" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="A 150 m train before and after crossing a 250 m platform: its front moves from the platform start to 150 m beyond the platform end, a total of 400 m"><rect width="560" height="230" fill="#f7f8fe"/><g font-family="sans-serif" fill="#1b2160" font-size="13"><text x="20" y="38" font-weight="bold">start: front reaches the platform</text><rect x="200" y="74" width="200" height="12" fill="#64748b"/><rect x="80" y="52" width="108" height="20" rx="5" fill="#2a3bd1"/><polygon points="188,52 200,62 188,72" fill="#2a3bd1"/><text x="20" y="118" font-weight="bold">end: back leaves the platform</text><rect x="200" y="154" width="200" height="12" fill="#64748b"/><rect x="400" y="132" width="108" height="20" rx="5" fill="#2a3bd1"/><polygon points="508,132 520,142 508,152" fill="#2a3bd1"/><text x="300" y="102" text-anchor="middle" fill="#64748b">platform 250 m</text><text x="134" y="67" text-anchor="middle" fill="#ffffff">train 150 m</text><defs><marker id="tsdA" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" fill="#e8553a"/></marker></defs><line x1="200" y1="196" x2="520" y2="196" stroke="#e8553a" stroke-width="2.5" marker-start="url(#tsdA)" marker-end="url(#tsdA)"/><line x1="200" y1="74" x2="200" y2="204" stroke="#e8553a" stroke-width="1" stroke-dasharray="4 3"/><line x1="520" y1="134" x2="520" y2="204" stroke="#e8553a" stroke-width="1" stroke-dasharray="4 3"/><text x="360" y="220" text-anchor="middle" fill="#e8553a" font-weight="bold">the front travels 150 + 250 = 400 m</text></g></svg>
```

**Example.** Two trains, 120 m and 180 m long, run at 50 and 40 km/h in the same direction. How long does the faster one take to pass the slower one? Relative speed $= 10$ km/h $= \frac{25}{9}$ m/s. Distance $= 300$ m. Time $= 300 \times \frac{9}{25} = $ **108 seconds**.

### Boats and streams

A boat with speed $b$ in still water, on a river flowing at $s$:

- downstream speed $d = b + s$; upstream speed $u = b - s$;
- so $b = \frac{d + u}{2}$ and $s = \frac{d - u}{2}$.

## Average speed is not the average of the speeds

If you go somewhere at 60 km/h and come back the same way at 40 km/h, your average speed is **not** 50. You spend more *time* at the slower speed, so the average is lower:

$$\text{average speed} = \frac{\text{total distance}}{\text{total time}} = \frac{2xy}{x + y} = \frac{2 \times 60 \times 40}{100} = 48 \text{ km/h}.$$

This is the **harmonic mean**, and it applies whenever **equal distances** are covered at different speeds. For **equal times** at different speeds, the ordinary average *is* correct.

## Races and circular tracks

**Head start.** In a 100 m race, A beats B by 10 m. Then while A runs 100, B runs 90, so their speeds are in the ratio $10 : 9$.

**Example.** A beats B by 10 m and B beats C by 10 m in a 100 m race. By how much does A beat C? When A runs 100, B runs 90. When B runs 100, C runs 90, so when B runs 90, C runs 81. **A beats C by 19 m.**

**Circular track of length L**, two runners with speeds $a > b$:

- they first meet after time $\frac{L}{a + b}$ (opposite directions) or $\frac{L}{a - b}$ (same direction);
- they are next **together at the starting point** after the LCM of their individual lap times.

## Worked examples, step by step

**Example 1 (two trains, towards each other).** Station Q is 300 km from P. Train A leaves P at 6:00 at 60 km/h towards Q. Train B leaves Q at 7:00 at 90 km/h towards P. When and where do they meet?

By 7:00, A has covered 60 km, so the gap is $300 - 60 = 240$ km. From then both close it together at $60 + 90 = 150$ km/h, which takes $\frac{240}{150} = 1.6$ hours, or 1 hour 36 minutes. They meet at **8:36**, when A has run 2.6 hours: $60 \times 2.6 = $ **156 km from P**.

```figure A distance–time graph of the two trains. The slope of each line is its speed; where the lines cross, both trains are at the same place at the same time.
<svg viewBox="0 0 560 330" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Distance-time graph: train A rises from P at 6:00 to Q at 11:00, train B falls from Q at 7:00 to P at 10:20, and the lines cross at 8:36, 156 km from P"><rect width="560" height="330" fill="#f7f8fe"/><g font-family="sans-serif" fill="#1b2160" font-size="13"><line x1="70" y1="270" x2="70" y2="40" stroke="#dde1f5" stroke-width="1"/><text x="70" y="290" text-anchor="middle">6:00</text><line x1="160" y1="270" x2="160" y2="40" stroke="#dde1f5" stroke-width="1"/><text x="160" y="290" text-anchor="middle">7:00</text><line x1="250" y1="270" x2="250" y2="40" stroke="#dde1f5" stroke-width="1"/><text x="250" y="290" text-anchor="middle">8:00</text><line x1="340" y1="270" x2="340" y2="40" stroke="#dde1f5" stroke-width="1"/><text x="340" y="290" text-anchor="middle">9:00</text><line x1="430" y1="270" x2="430" y2="40" stroke="#dde1f5" stroke-width="1"/><text x="430" y="290" text-anchor="middle">10:00</text><line x1="520" y1="270" x2="520" y2="40" stroke="#dde1f5" stroke-width="1"/><text x="520" y="290" text-anchor="middle">11:00</text><line x1="70" y1="270.0" x2="520" y2="270.0" stroke="#dde1f5" stroke-width="1"/><text x="62" y="274.0" text-anchor="end">0</text><line x1="70" y1="231.7" x2="520" y2="231.7" stroke="#dde1f5" stroke-width="1"/><text x="62" y="235.7" text-anchor="end">50</text><line x1="70" y1="193.3" x2="520" y2="193.3" stroke="#dde1f5" stroke-width="1"/><text x="62" y="197.3" text-anchor="end">100</text><line x1="70" y1="155.0" x2="520" y2="155.0" stroke="#dde1f5" stroke-width="1"/><text x="62" y="159.0" text-anchor="end">150</text><line x1="70" y1="116.7" x2="520" y2="116.7" stroke="#dde1f5" stroke-width="1"/><text x="62" y="120.7" text-anchor="end">200</text><line x1="70" y1="78.3" x2="520" y2="78.3" stroke="#dde1f5" stroke-width="1"/><text x="62" y="82.3" text-anchor="end">250</text><line x1="70" y1="40.0" x2="520" y2="40.0" stroke="#dde1f5" stroke-width="1"/><text x="62" y="44.0" text-anchor="end">300</text><line x1="70" y1="270.0" x2="520" y2="270.0" stroke="#64748b" stroke-width="2"/><line x1="70" y1="270.0" x2="70" y2="40.0" stroke="#64748b" stroke-width="2"/><text x="295" y="315" text-anchor="middle" fill="#64748b">time</text><text x="18" y="155" text-anchor="middle" fill="#64748b" transform="rotate(-90 18 155)">km from P</text><line x1="70" y1="270.0" x2="520" y2="40.0" stroke="#2a3bd1" stroke-width="3"/><line x1="160" y1="40.0" x2="460.0" y2="270.0" stroke="#e8553a" stroke-width="3"/><line x1="304" y1="150.4" x2="304" y2="270.0" stroke="#15803d" stroke-width="1.5" stroke-dasharray="5 4"/><line x1="70" y1="150.4" x2="304" y2="150.4" stroke="#15803d" stroke-width="1.5" stroke-dasharray="5 4"/><circle cx="304" cy="150.4" r="6" fill="#15803d"/><text x="298" y="262" text-anchor="end" fill="#15803d" font-weight="bold">meet 8:36, 156 km</text><text x="435" y="113" fill="#2a3bd1" font-weight="bold">A: 60 km/h</text><text x="400" y="215" fill="#e8553a" font-weight="bold">B: 90 km/h</text></g></svg>
```

The graph is worth drawing in the exam when a question has several starts and stops: each train is a straight line, and every "when do they meet" is a crossing.

**Example 2 (catching up).** A thief drives off at 9:00 at 40 km/h. The police follow on the same road at 9:30 at 50 km/h. When do they catch up?

At 9:30 the thief is $40 \times 0.5 = 20$ km ahead. Same direction, so the gap closes at $50 - 40 = 10$ km/h: $\frac{20}{10} = 2$ hours. Caught at **11:30**, 100 km from the start.

**Example 3 (boats, CAT level).** A boat goes 30 km upstream and 44 km downstream in 10 hours, and 40 km upstream and 55 km downstream in 13 hours. Find the speeds of the boat and the stream.

Write $p = \frac{1}{u}$ and $q = \frac{1}{d}$ (hours per km). Then $30p + 44q = 10$ and $40p + 55q = 13$. Multiply the first by 4 and the second by 3: $120p + 176q = 40$ and $120p + 165q = 39$, so $11q = 1$, $q = \frac{1}{11}$, and then $p = \frac{1}{5}$. Upstream 5 km/h, downstream 11 km/h, so the boat is $\frac{5 + 11}{2} = $ **8 km/h** and the stream $\frac{11 - 5}{2} = $ **3 km/h**.

**Example 4 (three equal legs).** A cyclist covers three equal stretches at 20, 30 and 60 km/h. Average speed?

Equal distances, so use the harmonic mean of three: $\frac{3}{\frac{1}{20} + \frac{1}{30} + \frac{1}{60}} = \frac{3}{\frac{6}{60}} = $ **30 km/h**, not the simple average of 36.67.

**Example 5 (circular track).** On a 400 m track, two runners start together at 5 m/s and 8 m/s in the same direction. When do they first meet, and when are they next together at the start?

First meeting: the faster gains one full lap at $8 - 5 = 3$ m/s, so $\frac{400}{3} \approx$ **133.3 s**. At the start: lap times are 80 s and 50 s, and their LCM is **400 s**.

## A checklist for exam day

1. Convert units **before** anything else.
2. Ask: what is constant, the time, the distance or the speed? Write the ratio.
3. Two movers? Switch to relative speed at once.
4. Trains: add the lengths of whatever is being passed.
5. Round trips at two speeds: harmonic mean, never the simple average.

## Test yourself

<details><summary>1. A 150 m train crosses a 250 m platform in 20 seconds. What is its speed in km/h?</summary>

Distance $= 400$ m in 20 s, so 20 m/s $= 20 \times \frac{18}{5} = $ **72 km/h**.
</details>

<details><summary>2. A car covers half a distance at 30 km/h and the other half at 60 km/h. Average speed?</summary>

Equal distances, so the harmonic mean: $\frac{2 \times 30 \times 60}{90} = $ **40 km/h**.
</details>

<details><summary>3. A boat goes 24 km downstream in 2 hours and the same distance upstream in 3 hours. Find the speed of the stream.</summary>

Downstream 12 km/h, upstream 8 km/h, so the stream is $\frac{12 - 8}{2} = $ **2 km/h**.
</details>

<details><summary>4. Two people start together from the same point on a 600 m circular track, at 4 m/s and 6 m/s, in opposite directions. When do they first meet?</summary>

$\frac{600}{4 + 6} = $ **60 seconds**.
</details>
