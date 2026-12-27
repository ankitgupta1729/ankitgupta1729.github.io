---
slug: games-and-tournaments
title: Games and tournaments: round robins, knockouts and points tables
subject: Logical reasoning
unit: DILR
exams: cat
level: Beginner to CAT level
summary: Count matches, byes and rounds in any format, rebuild a full results table from a few totals, and find the most points a team can score and still miss out (or the fewest that can still get it through), the questions CAT's DILR section keeps returning to.
refs:
  - Wikipedia: Round-robin tournament | https://en.wikipedia.org/wiki/Round-robin_tournament
  - Wikipedia: Single-elimination tournament | https://en.wikipedia.org/wiki/Single-elimination_tournament
  - Wikipedia: Bye (sports) | https://en.wikipedia.org/wiki/Bye_(sports)
  - MIT OpenCourseWare 6.042J: Mathematics for Computer Science (counting) | https://ocw.mit.edu/courses/6-042j-mathematics-for-computer-science-spring-2015/
---

## A question to start: how many matches?

A college chess club has 20 members. Version one of the event: everyone plays everyone once. Version two: a knockout, where losers go home. How many games does each version need?

The knockout is the quicker thought. Every game knocks out exactly one player, and at the end 19 players have been knocked out. So the knockout needs **19 games**, however the draw is made. No bracket drawing needed.

The everyone-plays-everyone version is a counting question: one game for each pair of players. There are $\binom{20}{2} = \frac{20 \times 19}{2} = 190$ pairs, so **190 games**.

Those two thoughts, "count what each match removes" and "count pairs", answer a surprising share of CAT tournament questions. The rest are about **points**: rebuilding who beat whom from a table, and pushing totals to their extremes (the most points that can still miss qualification, the fewest that can still make it). Both kinds of thinking are below, with every number checked by computer.

## Round robins: counting pairs

In a **round robin** (a "league"), each team plays every other team. Picture the teams as dots and each match as a line joining two dots.

```figure A round robin of six teams drawn as a complete graph. Every pair of dots is joined once, so the number of matches is the number of pairs.
<svg viewBox="0 0 560 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Six teams as dots on a hexagon with a line for every pair, fifteen lines in all; team A's five lines are highlighted">
<rect width="560" height="280" fill="#f7f8fe"/>
<line x1="150.0" y1="40.0" x2="236.6" y2="90.0" stroke="#e8553a" stroke-width="2.5"/>
<line x1="150.0" y1="40.0" x2="236.6" y2="190.0" stroke="#e8553a" stroke-width="2.5"/>
<line x1="150.0" y1="40.0" x2="150.0" y2="240.0" stroke="#e8553a" stroke-width="2.5"/>
<line x1="150.0" y1="40.0" x2="63.4" y2="190.0" stroke="#e8553a" stroke-width="2.5"/>
<line x1="150.0" y1="40.0" x2="63.4" y2="90.0" stroke="#e8553a" stroke-width="2.5"/>
<line x1="236.6" y1="90.0" x2="236.6" y2="190.0" stroke="#a5b0d6" stroke-width="1.5"/>
<line x1="236.6" y1="90.0" x2="150.0" y2="240.0" stroke="#a5b0d6" stroke-width="1.5"/>
<line x1="236.6" y1="90.0" x2="63.4" y2="190.0" stroke="#a5b0d6" stroke-width="1.5"/>
<line x1="236.6" y1="90.0" x2="63.4" y2="90.0" stroke="#a5b0d6" stroke-width="1.5"/>
<line x1="236.6" y1="190.0" x2="150.0" y2="240.0" stroke="#a5b0d6" stroke-width="1.5"/>
<line x1="236.6" y1="190.0" x2="63.4" y2="190.0" stroke="#a5b0d6" stroke-width="1.5"/>
<line x1="236.6" y1="190.0" x2="63.4" y2="90.0" stroke="#a5b0d6" stroke-width="1.5"/>
<line x1="150.0" y1="240.0" x2="63.4" y2="190.0" stroke="#a5b0d6" stroke-width="1.5"/>
<line x1="150.0" y1="240.0" x2="63.4" y2="90.0" stroke="#a5b0d6" stroke-width="1.5"/>
<line x1="63.4" y1="190.0" x2="63.4" y2="90.0" stroke="#a5b0d6" stroke-width="1.5"/>
<circle cx="150" cy="40" r="18" fill="#fff" stroke="#e8553a" stroke-width="2"/><text x="150" y="45" font-size="14" text-anchor="middle" fill="#1b2160" font-weight="bold" font-family="sans-serif">A</text>
<circle cx="236.603" cy="90" r="18" fill="#fff" stroke="#2a3bd1" stroke-width="2"/><text x="236.603" y="95" font-size="14" text-anchor="middle" fill="#1b2160" font-weight="bold" font-family="sans-serif">B</text>
<circle cx="236.603" cy="190" r="18" fill="#fff" stroke="#2a3bd1" stroke-width="2"/><text x="236.603" y="195" font-size="14" text-anchor="middle" fill="#1b2160" font-weight="bold" font-family="sans-serif">C</text>
<circle cx="150" cy="240" r="18" fill="#fff" stroke="#2a3bd1" stroke-width="2"/><text x="150" y="245" font-size="14" text-anchor="middle" fill="#1b2160" font-weight="bold" font-family="sans-serif">D</text>
<circle cx="63.3975" cy="190" r="18" fill="#fff" stroke="#2a3bd1" stroke-width="2"/><text x="63.3975" y="195" font-size="14" text-anchor="middle" fill="#1b2160" font-weight="bold" font-family="sans-serif">E</text>
<circle cx="63.3975" cy="90" r="18" fill="#fff" stroke="#2a3bd1" stroke-width="2"/><text x="63.3975" y="95" font-size="14" text-anchor="middle" fill="#1b2160" font-weight="bold" font-family="sans-serif">F</text>
<text x="300" y="60" font-size="14" text-anchor="start" fill="#1b2160" font-weight="bold" font-family="sans-serif">Each line is one match.</text>
<text x="300" y="87" font-size="14" text-anchor="start" fill="#1b2160" font-family="sans-serif">Every team meets the other 5:</text>
<text x="300" y="114" font-size="14" text-anchor="start" fill="#1b2160" font-family="sans-serif">6 × 5 = 30 line-ends,</text>
<text x="300" y="141" font-size="14" text-anchor="start" fill="#1b2160" font-family="sans-serif">but each line has two ends,</text>
<text x="300" y="168" font-size="14" text-anchor="start" fill="#e8553a" font-weight="bold" font-family="sans-serif">so 30 ÷ 2 = 15 matches.</text>
<text x="300" y="195" font-size="14" text-anchor="start" fill="#2a3bd1" font-weight="bold" font-family="sans-serif">In general: n(n − 1)/2.</text>
<text x="300" y="222" font-size="14" text-anchor="start" fill="#e8553a" font-family="sans-serif">Coral: A's five matches.</text>
</svg>
```

| Format, $n$ teams | Matches | Matches per team |
|---|---|---|
| Single round robin | $\binom{n}{2} = \frac{n(n-1)}{2}$ | $n - 1$ |
| Double round robin (home and away) | $n(n-1)$ | $2(n - 1)$ |
| Split into $g$ equal groups, round robin inside each | $g \binom{n/g}{2}$ | $\frac{n}{g} - 1$ |

**Worked example 1.** Sixteen teams are split into four groups of four. Each group plays a single round robin; the top two of each group go into a knockout (quarter-finals, semi-finals, final). How many matches in all?

- Group stage: each group has $\binom{4}{2} = 6$ matches, so $4 \times 6 = 24$.
- Knockout: 8 teams, so $8 - 1 = 7$ matches.
- Total: **31 matches**.

### What totals tell you

The key fact for points questions: **every match hands out a fixed number of points**, so the grand total is known before anyone plays.

- Win 2, loss 0, no draws: every match gives 2 points, so the total is $2 \binom{n}{2} = n(n-1)$.
- Win 3, draw 1, loss 0 (football): a decisive match gives 3, a drawn one gives 2. With $m$ matches and $d$ draws, the total is $3m - d$. So **the shortfall from $3m$ is the number of draws**.

That one line often unlocks a whole set, as the next example shows.

## Rebuilding a results table from points

**Worked example 2 (CAT style).** Five football teams, A to E, play a single round robin: 3 points for a win, 1 for a draw, 0 for a loss. The final points are A 10, B 7, C 6, D 4, E 1. Also, B and D drew their match. Find every result.

**Step 1: count the draws.** There are $\binom{5}{2} = 10$ matches, which would give 30 points if all were decisive. The total is $10 + 7 + 6 + 4 + 1 = 28$, so there were exactly **2 draws**.

**Step 2: split each total into wins, draws and losses.** Each team played 4 matches, so we need $3w + d = $ points with $w + d \le 4$.

| Team | Points | Possible (W, D, L) | Keep |
|---|---|---|---|
| A | 10 | (3, 1, 0) | (3, 1, 0) |
| B | 7 | (2, 1, 1) | (2, 1, 1) |
| C | 6 | (2, 0, 2) or (1, 3, 0) | (2, 0, 2): only 2 draws exist |
| D | 4 | (1, 1, 2) or (0, 4, 0) | (1, 1, 2): same reason |
| E | 1 | (0, 1, 3) | (0, 1, 3) |

Notice the reasoning in the last column: a team with three or four draws would need more draws than the whole tournament had.

**Step 3: pair up the draws.** A, B, D and E each drew once and C never did. Two draws, four teams, one each: the draws pair these four teams off. We are told B drew with D, so the other draw is **A with E**.

**Step 4: fill in the rest.** A drew with E and has no losses, so A beat B, C and D. B's record is two wins, one draw (D), one loss (A), so B beat C and E. C has two wins and two losses, and has already lost to A and B, so C beat D and E. D has one win, one draw (B) and two losses (A, C), so D beat E. E's record (one draw, three losses) checks out.

```figure The full results table for worked example 2. Each row sums to that team's points.
<svg viewBox="0 0 480 345" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Five by five results grid for teams A to E with W, D and L in each cell and points 10, 7, 6, 4, 1 at the side">
<rect width="480" height="345" fill="#f7f8fe"/>
<text x="135" y="38" font-size="15" text-anchor="middle" fill="#1b2160" font-weight="bold" font-family="sans-serif">A</text>
<text x="185" y="38" font-size="15" text-anchor="middle" fill="#1b2160" font-weight="bold" font-family="sans-serif">B</text>
<text x="235" y="38" font-size="15" text-anchor="middle" fill="#1b2160" font-weight="bold" font-family="sans-serif">C</text>
<text x="285" y="38" font-size="15" text-anchor="middle" fill="#1b2160" font-weight="bold" font-family="sans-serif">D</text>
<text x="335" y="38" font-size="15" text-anchor="middle" fill="#1b2160" font-weight="bold" font-family="sans-serif">E</text>
<text x="395" y="38" font-size="14" text-anchor="middle" fill="#2a3bd1" font-weight="bold" font-family="sans-serif">Pts</text>
<text x="96" y="80" font-size="15" text-anchor="end" fill="#1b2160" font-weight="bold" font-family="sans-serif">A</text>
<rect x="110" y="50" width="50" height="50" fill="#e2e8f0" stroke="#64748b"/>
<rect x="160" y="50" width="50" height="50" fill="#dcfce7" stroke="#64748b"/>
<text x="185" y="81" font-size="17" text-anchor="middle" fill="#15803d" font-weight="bold" font-family="sans-serif">W</text>
<rect x="210" y="50" width="50" height="50" fill="#dcfce7" stroke="#64748b"/>
<text x="235" y="81" font-size="17" text-anchor="middle" fill="#15803d" font-weight="bold" font-family="sans-serif">W</text>
<rect x="260" y="50" width="50" height="50" fill="#dcfce7" stroke="#64748b"/>
<text x="285" y="81" font-size="17" text-anchor="middle" fill="#15803d" font-weight="bold" font-family="sans-serif">W</text>
<rect x="310" y="50" width="50" height="50" fill="#fef3c7" stroke="#64748b"/>
<text x="335" y="81" font-size="17" text-anchor="middle" fill="#b7791f" font-weight="bold" font-family="sans-serif">D</text>
<text x="395" y="81" font-size="16" text-anchor="middle" fill="#2a3bd1" font-weight="bold" font-family="sans-serif">10</text>
<text x="96" y="130" font-size="15" text-anchor="end" fill="#1b2160" font-weight="bold" font-family="sans-serif">B</text>
<rect x="110" y="100" width="50" height="50" fill="#ffe4de" stroke="#64748b"/>
<text x="135" y="131" font-size="17" text-anchor="middle" fill="#e8553a" font-weight="bold" font-family="sans-serif">L</text>
<rect x="160" y="100" width="50" height="50" fill="#e2e8f0" stroke="#64748b"/>
<rect x="210" y="100" width="50" height="50" fill="#dcfce7" stroke="#64748b"/>
<text x="235" y="131" font-size="17" text-anchor="middle" fill="#15803d" font-weight="bold" font-family="sans-serif">W</text>
<rect x="260" y="100" width="50" height="50" fill="#fef3c7" stroke="#64748b"/>
<text x="285" y="131" font-size="17" text-anchor="middle" fill="#b7791f" font-weight="bold" font-family="sans-serif">D</text>
<rect x="310" y="100" width="50" height="50" fill="#dcfce7" stroke="#64748b"/>
<text x="335" y="131" font-size="17" text-anchor="middle" fill="#15803d" font-weight="bold" font-family="sans-serif">W</text>
<text x="395" y="131" font-size="16" text-anchor="middle" fill="#2a3bd1" font-weight="bold" font-family="sans-serif">7</text>
<text x="96" y="180" font-size="15" text-anchor="end" fill="#1b2160" font-weight="bold" font-family="sans-serif">C</text>
<rect x="110" y="150" width="50" height="50" fill="#ffe4de" stroke="#64748b"/>
<text x="135" y="181" font-size="17" text-anchor="middle" fill="#e8553a" font-weight="bold" font-family="sans-serif">L</text>
<rect x="160" y="150" width="50" height="50" fill="#ffe4de" stroke="#64748b"/>
<text x="185" y="181" font-size="17" text-anchor="middle" fill="#e8553a" font-weight="bold" font-family="sans-serif">L</text>
<rect x="210" y="150" width="50" height="50" fill="#e2e8f0" stroke="#64748b"/>
<rect x="260" y="150" width="50" height="50" fill="#dcfce7" stroke="#64748b"/>
<text x="285" y="181" font-size="17" text-anchor="middle" fill="#15803d" font-weight="bold" font-family="sans-serif">W</text>
<rect x="310" y="150" width="50" height="50" fill="#dcfce7" stroke="#64748b"/>
<text x="335" y="181" font-size="17" text-anchor="middle" fill="#15803d" font-weight="bold" font-family="sans-serif">W</text>
<text x="395" y="181" font-size="16" text-anchor="middle" fill="#2a3bd1" font-weight="bold" font-family="sans-serif">6</text>
<text x="96" y="230" font-size="15" text-anchor="end" fill="#1b2160" font-weight="bold" font-family="sans-serif">D</text>
<rect x="110" y="200" width="50" height="50" fill="#ffe4de" stroke="#64748b"/>
<text x="135" y="231" font-size="17" text-anchor="middle" fill="#e8553a" font-weight="bold" font-family="sans-serif">L</text>
<rect x="160" y="200" width="50" height="50" fill="#fef3c7" stroke="#64748b"/>
<text x="185" y="231" font-size="17" text-anchor="middle" fill="#b7791f" font-weight="bold" font-family="sans-serif">D</text>
<rect x="210" y="200" width="50" height="50" fill="#ffe4de" stroke="#64748b"/>
<text x="235" y="231" font-size="17" text-anchor="middle" fill="#e8553a" font-weight="bold" font-family="sans-serif">L</text>
<rect x="260" y="200" width="50" height="50" fill="#e2e8f0" stroke="#64748b"/>
<rect x="310" y="200" width="50" height="50" fill="#dcfce7" stroke="#64748b"/>
<text x="335" y="231" font-size="17" text-anchor="middle" fill="#15803d" font-weight="bold" font-family="sans-serif">W</text>
<text x="395" y="231" font-size="16" text-anchor="middle" fill="#2a3bd1" font-weight="bold" font-family="sans-serif">4</text>
<text x="96" y="280" font-size="15" text-anchor="end" fill="#1b2160" font-weight="bold" font-family="sans-serif">E</text>
<rect x="110" y="250" width="50" height="50" fill="#fef3c7" stroke="#64748b"/>
<text x="135" y="281" font-size="17" text-anchor="middle" fill="#b7791f" font-weight="bold" font-family="sans-serif">D</text>
<rect x="160" y="250" width="50" height="50" fill="#ffe4de" stroke="#64748b"/>
<text x="185" y="281" font-size="17" text-anchor="middle" fill="#e8553a" font-weight="bold" font-family="sans-serif">L</text>
<rect x="210" y="250" width="50" height="50" fill="#ffe4de" stroke="#64748b"/>
<text x="235" y="281" font-size="17" text-anchor="middle" fill="#e8553a" font-weight="bold" font-family="sans-serif">L</text>
<rect x="260" y="250" width="50" height="50" fill="#ffe4de" stroke="#64748b"/>
<text x="285" y="281" font-size="17" text-anchor="middle" fill="#e8553a" font-weight="bold" font-family="sans-serif">L</text>
<rect x="310" y="250" width="50" height="50" fill="#e2e8f0" stroke="#64748b"/>
<text x="395" y="281" font-size="16" text-anchor="middle" fill="#2a3bd1" font-weight="bold" font-family="sans-serif">1</text>
<text x="255" y="328" font-size="13" text-anchor="middle" fill="#1b2160" font-family="sans-serif">Read across a row: that team's result against each column team.</text>
</svg>
```

A computer check of all $3^{10} = 59{,}049$ ways the ten matches could end finds exactly 4 that give the points 10, 7, 6, 4, 1, and only one of them has B drawing with D. Without that clue, a question like "what was the result of C against D?" would have no single answer: if A had drawn with B instead (so D with E), C beat D in one case and lost to D in the other. That is what CAT means by "cannot be determined".

## Knockouts: byes, rounds and brackets

In a **knockout**, the loser of each match is out.

> With $n$ players, a knockout always needs $n - 1$ matches (every match removes one player; $n - 1$ must go).

If $n$ is not a power of 2, a clean bracket is impossible, so some players get a **bye**: a free pass through round 1. Take the next power of 2 above $n$, call it $2^k$:

- number of byes $= 2^k - n$;
- number of rounds $= k$ (the winner plays at most $k$ matches; a player with a bye plays $k - 1$);
- round 1 matches $= \frac{n - (2^k - n)}{2} = n - 2^{k-1}$, after which exactly $2^{k-1}$ players remain.

```figure Six players in a knockout. The bracket has 8 slots, so two players get byes; after round 1, four remain and the bracket is clean.
<svg viewBox="0 0 560 315" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Knockout bracket for six players: P1 and P2 get byes into the semi-finals, P4 plays P5 and P3 plays P6 in round 1, then semi-finals and a final, five matches in all">
<rect width="560" height="315" fill="#f7f8fe"/>
<text x="85" y="22" font-size="14" text-anchor="middle" fill="#64748b" font-weight="bold" font-family="sans-serif">Round 1</text>
<text x="215" y="22" font-size="14" text-anchor="middle" fill="#64748b" font-weight="bold" font-family="sans-serif">Semi-finals</text>
<text x="345" y="22" font-size="14" text-anchor="middle" fill="#64748b" font-weight="bold" font-family="sans-serif">Final</text>
<text x="470" y="22" font-size="14" text-anchor="middle" fill="#64748b" font-weight="bold" font-family="sans-serif">Winner</text>
<text x="140" y="60" font-size="14" text-anchor="end" fill="#1b2160" font-family="sans-serif">P1 (bye)</text>
<line x1="150" y1="55" x2="280" y2="55" stroke="#b7791f" stroke-width="2"/>
<text x="140" y="270" font-size="14" text-anchor="end" fill="#1b2160" font-family="sans-serif">P2 (bye)</text>
<line x1="150" y1="265" x2="280" y2="265" stroke="#b7791f" stroke-width="2"/>
<text x="135" y="115" font-size="14" text-anchor="end" fill="#1b2160" font-family="sans-serif">P4</text>
<text x="135" y="145" font-size="14" text-anchor="end" fill="#1b2160" font-family="sans-serif">P5</text>
<line x1="140" y1="110" x2="150" y2="110" stroke="#1b2160" stroke-width="2"/>
<line x1="140" y1="140" x2="150" y2="140" stroke="#1b2160" stroke-width="2"/>
<line x1="150" y1="110" x2="150" y2="140" stroke="#1b2160" stroke-width="2"/>
<line x1="150" y1="125.0" x2="280" y2="125.0" stroke="#1b2160" stroke-width="2"/>
<text x="135" y="185" font-size="14" text-anchor="end" fill="#1b2160" font-family="sans-serif">P3</text>
<text x="135" y="215" font-size="14" text-anchor="end" fill="#1b2160" font-family="sans-serif">P6</text>
<line x1="140" y1="180" x2="150" y2="180" stroke="#1b2160" stroke-width="2"/>
<line x1="140" y1="210" x2="150" y2="210" stroke="#1b2160" stroke-width="2"/>
<line x1="150" y1="180" x2="150" y2="210" stroke="#1b2160" stroke-width="2"/>
<line x1="150" y1="195.0" x2="280" y2="195.0" stroke="#1b2160" stroke-width="2"/>
<line x1="280" y1="55" x2="280" y2="125" stroke="#1b2160" stroke-width="2"/>
<line x1="280" y1="90.0" x2="410" y2="90.0" stroke="#1b2160" stroke-width="2"/>
<line x1="280" y1="195" x2="280" y2="265" stroke="#1b2160" stroke-width="2"/>
<line x1="280" y1="230.0" x2="410" y2="230.0" stroke="#1b2160" stroke-width="2"/>
<line x1="410" y1="90" x2="410" y2="230" stroke="#1b2160" stroke-width="2"/>
<line x1="410" y1="160" x2="480" y2="160" stroke="#1b2160" stroke-width="2"/>
<text x="486" y="165" font-size="13" text-anchor="start" fill="#b7791f" font-weight="bold" font-family="sans-serif">champion</text>
<text x="215" y="300" font-size="13" text-anchor="middle" fill="#1b2160" font-family="sans-serif">6 players, bracket of 8: 8 − 6 = 2 byes (gold), 5 matches in all = 6 − 1.</text>
</svg>
```

**Worked example 3.** A tennis tournament has 20 players. The next power of 2 is 32, so there are $32 - 20 = $ **12 byes**. In round 1 the other 8 players play **4 matches**, leaving $12 + 4 = 16$ players. Then 8, 4, 2, 1. There are $k = 5$ rounds and $20 - 1 = $ **19 matches**. Check: $4 + 8 + 4 + 2 + 1 = 19$.

**Seeding.** Brackets are usually drawn so that the strongest players meet as late as possible: seeds 1 and 2 go in opposite halves (they can only meet in the final), seeds 1 to 4 in different quarters (they can only meet from the semi-finals on). A question that says "seeds are placed so that higher seeds meet as late as possible" is telling you exactly this. If a set gives a specific bracket instead, use only the bracket.

**Worked example 4.** In a 64-player knockout, how many matches does the champion play, and how many matches are played in the round of 16?

- $64 = 2^6$, so 6 rounds and the champion plays **6 matches**.
- The round of 16 has 16 players, so **8 matches**.

## Extremes: the most you can score and still miss out

This is the hardest and most common tournament question type. The idea is always the same: to make a team miss out with a high score, give **as many teams as possible** the same high score, by having them beat everyone outside the group and share results inside it.

**Worked example 5.** Eight teams play a single round robin, 2 points for a win and none for a loss, no draws. The top four qualify; ties are broken by run rate, which you cannot predict.

**(a) What is the highest score with which a team could still fail to qualify?**

For a team to miss out, at least four other teams must finish level with it or above it. Try five teams level on top. They each beat the three bottom teams (3 wins each) and split the $\binom{5}{2} = 10$ matches among themselves evenly (2 wins each). That gives **5 wins, 10 points** each, and one of the five must miss out on run rate.

Could a team on 6 wins miss out? Then five teams would need 6 or more wins, at least 30 wins in total. But five teams can win at most their 10 matches among themselves plus $5 \times 3 = 15$ against the other three: 25. Impossible. So **10 points** is the answer to (a), and **12 points guarantees a place** whatever the run rates.

**(b) What is the lowest score with which a team could still qualify?**

Now the opposite: let three teams win almost everything, so that fourth place is cheap. The top three beat all five others. The bottom five play $\binom{5}{2} = 10$ matches among themselves, so they can share them 2 each. Then five teams sit on 2 wins, and one of them takes fourth place on run rate: **4 points**.

With 1 win it cannot work: fourth place on 1 win would mean five teams (places 4 to 8) on at most 1 win each, but those five play 10 matches among themselves, so they win at least 10 games between them.

```figure The two extreme tables for worked example 5. Left: five teams on 5 wins, so one of them misses the cut. Right: three teams win everything else and five tie on 2 wins.
<svg viewBox="0 0 580 290" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Two bar charts of wins in an eight-team round robin. Left: five teams on five wins each, so one of them misses the top four. Right: the top three win everything else and five teams tie on two wins, so a two-win team can take fourth place">
<rect width="580" height="290" fill="#f7f8fe"/>
<text x="150" y="24" font-size="14" text-anchor="middle" fill="#1b2160" font-weight="bold" font-family="sans-serif">Top 5 tie: 5 wins can still miss</text>
<rect x="30" y="110" width="24" height="120" fill="#15803d"/>
<text x="42" y="105" font-size="13" text-anchor="middle" fill="#1b2160" font-family="sans-serif">5</text>
<text x="42" y="247" font-size="12" text-anchor="middle" fill="#64748b" font-family="sans-serif">T1</text>
<rect x="60" y="110" width="24" height="120" fill="#15803d"/>
<text x="72" y="105" font-size="13" text-anchor="middle" fill="#1b2160" font-family="sans-serif">5</text>
<text x="72" y="247" font-size="12" text-anchor="middle" fill="#64748b" font-family="sans-serif">T2</text>
<rect x="90" y="110" width="24" height="120" fill="#15803d"/>
<text x="102" y="105" font-size="13" text-anchor="middle" fill="#1b2160" font-family="sans-serif">5</text>
<text x="102" y="247" font-size="12" text-anchor="middle" fill="#64748b" font-family="sans-serif">T3</text>
<rect x="120" y="110" width="24" height="120" fill="#15803d"/>
<text x="132" y="105" font-size="13" text-anchor="middle" fill="#1b2160" font-family="sans-serif">5</text>
<text x="132" y="247" font-size="12" text-anchor="middle" fill="#64748b" font-family="sans-serif">T4</text>
<rect x="150" y="110" width="24" height="120" fill="#64748b"/>
<text x="162" y="105" font-size="13" text-anchor="middle" fill="#1b2160" font-family="sans-serif">5</text>
<text x="162" y="247" font-size="12" text-anchor="middle" fill="#64748b" font-family="sans-serif">T5</text>
<rect x="180" y="182" width="24" height="48" fill="#64748b"/>
<text x="192" y="177" font-size="13" text-anchor="middle" fill="#1b2160" font-family="sans-serif">2</text>
<text x="192" y="247" font-size="12" text-anchor="middle" fill="#64748b" font-family="sans-serif">T6</text>
<rect x="210" y="206" width="24" height="24" fill="#64748b"/>
<text x="222" y="201" font-size="13" text-anchor="middle" fill="#1b2160" font-family="sans-serif">1</text>
<text x="222" y="247" font-size="12" text-anchor="middle" fill="#64748b" font-family="sans-serif">T7</text>
<rect x="240" y="230" width="24" height="0" fill="#64748b"/>
<text x="252" y="225" font-size="13" text-anchor="middle" fill="#1b2160" font-family="sans-serif">0</text>
<text x="252" y="247" font-size="12" text-anchor="middle" fill="#64748b" font-family="sans-serif">T8</text>
<line x1="147.0" y1="50" x2="147.0" y2="234" stroke="#e8553a" stroke-width="2" stroke-dasharray="5 4"/>
<text x="147" y="44" font-size="12" text-anchor="middle" fill="#e8553a" font-family="sans-serif">cut</text>
<text x="150" y="270" font-size="13" text-anchor="middle" fill="#1b2160" font-family="sans-serif">5 teams × 5 wins = 25 of 28 wins</text>
<text x="430" y="24" font-size="14" text-anchor="middle" fill="#1b2160" font-weight="bold" font-family="sans-serif">Top 3 sweep: 2 wins can qualify</text>
<rect x="310" y="62" width="24" height="168" fill="#15803d"/>
<text x="322" y="57" font-size="13" text-anchor="middle" fill="#1b2160" font-family="sans-serif">7</text>
<text x="322" y="247" font-size="12" text-anchor="middle" fill="#64748b" font-family="sans-serif">T1</text>
<rect x="340" y="86" width="24" height="144" fill="#15803d"/>
<text x="352" y="81" font-size="13" text-anchor="middle" fill="#1b2160" font-family="sans-serif">6</text>
<text x="352" y="247" font-size="12" text-anchor="middle" fill="#64748b" font-family="sans-serif">T2</text>
<rect x="370" y="110" width="24" height="120" fill="#15803d"/>
<text x="382" y="105" font-size="13" text-anchor="middle" fill="#1b2160" font-family="sans-serif">5</text>
<text x="382" y="247" font-size="12" text-anchor="middle" fill="#64748b" font-family="sans-serif">T3</text>
<rect x="400" y="182" width="24" height="48" fill="#15803d"/>
<text x="412" y="177" font-size="13" text-anchor="middle" fill="#1b2160" font-family="sans-serif">2</text>
<text x="412" y="247" font-size="12" text-anchor="middle" fill="#64748b" font-family="sans-serif">T4</text>
<rect x="430" y="182" width="24" height="48" fill="#64748b"/>
<text x="442" y="177" font-size="13" text-anchor="middle" fill="#1b2160" font-family="sans-serif">2</text>
<text x="442" y="247" font-size="12" text-anchor="middle" fill="#64748b" font-family="sans-serif">T5</text>
<rect x="460" y="182" width="24" height="48" fill="#64748b"/>
<text x="472" y="177" font-size="13" text-anchor="middle" fill="#1b2160" font-family="sans-serif">2</text>
<text x="472" y="247" font-size="12" text-anchor="middle" fill="#64748b" font-family="sans-serif">T6</text>
<rect x="490" y="182" width="24" height="48" fill="#64748b"/>
<text x="502" y="177" font-size="13" text-anchor="middle" fill="#1b2160" font-family="sans-serif">2</text>
<text x="502" y="247" font-size="12" text-anchor="middle" fill="#64748b" font-family="sans-serif">T7</text>
<rect x="520" y="182" width="24" height="48" fill="#64748b"/>
<text x="532" y="177" font-size="13" text-anchor="middle" fill="#1b2160" font-family="sans-serif">2</text>
<text x="532" y="247" font-size="12" text-anchor="middle" fill="#64748b" font-family="sans-serif">T8</text>
<line x1="427.0" y1="50" x2="427.0" y2="234" stroke="#e8553a" stroke-width="2" stroke-dasharray="5 4"/>
<text x="427" y="44" font-size="12" text-anchor="middle" fill="#e8553a" font-family="sans-serif">cut</text>
<text x="430" y="270" font-size="13" text-anchor="middle" fill="#1b2160" font-family="sans-serif">T4 to T8 split their 10 games</text>
</svg>
```

A computer that ran through all $2^{28}$ (about 268 million) ways the 28 matches could go confirms both answers: a team on 5 wins can miss out and one on 6 wins never does; a team on 2 wins can qualify and one on 1 win never does.

### The general recipe

For $n$ teams with the top $k$ qualifying (win-loss scoring):

1. **Highest score that can miss:** make $k + 1$ teams tie. Each gets half of the $\binom{k+1}{2}$ games inside the group (if that is not a whole number, some get one more) plus all $n - k - 1$ games outside. The guaranteed score is one win more than the lowest of those tied totals.
2. **Lowest score that can qualify:** let $k - 1$ teams win every game against the rest, and spread the $\binom{n-k+1}{2}$ games among the remaining $n - k + 1$ teams as evenly as possible.

Always finish with a quick check that the total number of wins adds up to $\binom{n}{2}$.

## Shortcuts and traps

- **Knockout matches $= n - 1$.** Byes do not change it. A third-place playoff adds exactly one more match, so read the format.
- **Total points are fixed.** In win-loss scoring the total is known in advance; in football scoring, $30 - 28 = 2$ draws style reasoning finds the draws.
- **Split points into (W, D, L) and prune.** List every way to reach each total, then cut using the number of draws or matches available.
- **Ties at the cut.** "Can fail to qualify" assumes unfavourable tie-breaks; "is guaranteed to qualify" must beat every tie. Questions word these carefully; so should you.
- **Group stage then knockout.** Count each stage separately; the knockout part is (teams entering it) $- 1$.
- **Double round robin doubles everything**, including each team's matches and the points total.
- **"Cannot be determined" is a real answer.** If two different results tables fit every clue, any question whose answer differs between them is undetermined. Find all the cases before answering, as in [arrangements and puzzles](/lessons/arrangements-and-puzzles).
- **Check row sums.** In any results grid, each row must give that team's points, and every W in one cell must be an L in the mirror cell.

For the counting behind pairs and brackets, see [permutations and combinations](/lessons/counting-and-recurrences); for sets presented as tables and charts, see [data interpretation](/lessons/data-interpretation).

## Test yourself

<details><summary>1. Twelve teams play a double round robin. How many matches is that, and how many does each team play?</summary>

$12 \times 11 = $ **132 matches**, and each team plays $2 \times 11 = $ **22**.
</details>

<details><summary>2. A knockout has 45 entrants. How many byes, how many rounds and how many matches?</summary>

Next power of 2 is 64: **19 byes**. $64 = 2^6$: **6 rounds**. Matches: **44**. (Round 1 has $45 - 32 = 13$ matches, leaving 32.)
</details>

<details><summary>3. Six teams play a single round robin with no draws. At most how many teams can finish with 3 or more wins?</summary>

Six teams would need at least 18 wins, but there are only 15 matches. Five teams can do it: they win their 10 games among themselves (2 each) plus each beats the sixth team, giving 3 wins each, 15 in all. **Five.** (Checked over all $2^{15}$ outcomes.)
</details>

<details><summary>4. In worked example 2, suppose the extra clue were "A and B drew" instead of "B and D drew". Can you tell who won the match between C and D?</summary>

With A–B drawn, the other draw must be D–E. Two results tables then fit: in one C beat D, in the other D beat C. **No, it cannot be determined.**
</details>

<details><summary>5. Six teams play a single round robin (2 points a win, no draws) and only the top two qualify, with unpredictable tie-breaks. What is the highest score that can still miss out, and the lowest that guarantees a place?</summary>

Make three teams tie on top: they split their 3 games 1 each and each beats the other three teams, for 4 wins. So **8 points can miss out**. Three teams on 5 wins would need 15 wins, but they can win at most $3 + 9 = 12$. So **10 points guarantees qualification**. (Confirmed by checking all $2^{15}$ outcomes.)
</details>

<details><summary>6. Thirty-two teams play in eight groups of four (single round robin in each group); the top two of each group go into a straight knockout. How many matches in all, and how many does the champion play?</summary>

Groups: $8 \times 6 = 48$. Knockout: 16 teams, 15 matches. Total **63**. The champion plays 3 group matches and 4 knockout matches (16, 8, 4, 2): **7**.
</details>
