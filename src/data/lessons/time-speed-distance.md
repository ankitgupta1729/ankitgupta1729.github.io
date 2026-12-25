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
