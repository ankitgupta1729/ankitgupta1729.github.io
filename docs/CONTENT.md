# Writing lessons and solved papers for Polymath

Polymath is a free study site for students preparing for Indian exams (JEE, NEET, GATE, ISI, CMI, TIFR, IIIT Hyderabad, JEST, IIT JAM, NBHM, IISER and NEST, CAT, UPSC). This guide is the standard every lesson in `src/data/lessons/` and every solved paper in `src/data/pyq/` must meet. Check each file with

```
node scripts/check-content.mjs src/data/lessons/<slug>.md          # structure, maths, links, figures
node scripts/check-content.mjs --run src/data/pyq/<id>.md          # also runs every python block
```

A file that prints ✗ is not finished.

## The voice

- Write as a good teacher talking to one student: plain words, short sentences, the reason before the rule. Everything should feel written by a person who knows the subject well and wants the reader to get it.
- Start each lesson from something concrete (a puzzle, a picture, an everyday example), then build the idea, then name it properly.
- Explain the hard step, not the easy one. Where students usually get lost, slow down and say why.
- British/Indian spelling (colour, centre, modelling). No em dashes: use a comma, colon, full stop or brackets. No "delve", "crucial", "in conclusion", no filler.
- Be truthful. Say what is simplified, what is approximate, and where experts disagree. Date anything that changes (laws, rates, counts): "as of December 2026".
- Politics, law and economics: describe and explain neutrally; never judge parties or people.
- Medicine and health: textbook facts only, never personal advice.
- Never copy text from books, papers or sites. Restate in your own words.
- Every number you write must be computed (Python is in the shell) or checked against a reliable source.

## Lessons

One file per lesson, `src/data/lessons/<slug>.md`. The slug is fixed by `src/data/syllabus.ts`; use it exactly.

```
---
slug: graph-theory
title: Graphs: connectivity, matching and colouring
subject: Discrete mathematics
unit: Graph theory
exams: gate, tifr, iiith
level: Beginner to exam level
summary: One or two sentences on what the reader will be able to do, in plain words.
refs:
  - MIT OpenCourseWare 6.042J: Mathematics for Computer Science | https://ocw.mit.edu/courses/6-042j-mathematics-for-computer-science-spring-2015/
  - Wikipedia: Graph theory | https://en.wikipedia.org/wiki/Graph_theory
sims:
  - pathfinding | Shortest paths in 3D
---
```

- `exams`: slugs from `src/data/syllabus.ts` (gate, tifr, isi-cmi, cmi, iiith, jest, cat, upsc, iit-jee, neet, iiser-nest, iit-jam, imsc). The site also adds every exam whose syllabus links to the lesson.
- `refs`: two to five reliable, free sources, `Title | https://...`: MIT OpenCourseWare, NPTEL, NCERT, OpenStax, official sites (the Constitution, RBI, PIB, ISRO, WHO), Stanford Encyclopedia, Wikipedia. https only.
- `sims` (optional): 3D models from `src/lab3d/sims/<id>.ts` that help, as `id | label`.

### The body

- **Length**: about 1,300 to 3,000 words, more for big topics. Cover the syllabus topic in breadth and in depth, up to the level of the hardest exam that lists it.
- **Sections**: at least five `## ` sections. Each becomes a chapter in the contents and in the narrated walkthrough, so give them clear, specific titles. Use `### ` inside them as needed.
- **Worked examples**: several, from easy to exam level, every step shown. Use real exam-style numbers. Bold the answer.
- **Shortcuts and traps**: a section of the tricks exams reward and the mistakes they punish.
- **Test yourself**: the last section, `## Test yourself`, with four to eight questions, each answer hidden:

  ```
  <details><summary>1. Plain-text question, no $maths$ in the summary line.</summary>

  The answer, in Markdown, with $maths$ allowed here.
  </details>
  ```

  Leave a blank line after `</summary>`.
- **Maths**: `$...$` inline and `$$...$$` on its own lines (KaTeX). Write money as "Rs 500" or `\$`.
- **Tables** for comparisons, **code** in fenced blocks with a language (```python, ```c, ```sql). Run every code block and make sure the output you state is the output it gives.
- **Quotes** (`> `) for one-line rules worth remembering.

### Figures (required: at least one, usually two to four)

A figure is hand-made SVG in a fenced block whose info string is `figure` and a caption:

````
```figure The caption, one or two sentences that say what to notice.
<svg viewBox="0 0 560 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="What the picture shows, for screen readers">
<rect width="560" height="260" fill="#f7f8fe"/>
...
</svg>
```
````

- Start with `<svg viewBox=...>`, end with `</svg>`, no blank lines inside, no scripts or links. `role="img"` and a real `aria-label`.
- Draw on a light background rectangle (`#f7f8fe`) with dark text (`#1b2160`) so it reads in both themes. Colours that work: blue `#2a3bd1`, coral `#e8553a`, green `#15803d`, gold `#b7791f`, violet `#7c3aed`, grey `#64748b`. Text at least 13px.
- Compute coordinates of curves, graphs and plots in Python; never eyeball a curve.
- Diagrams must be correct and uncluttered: state machines, circuits, data paths, trees, timelines, flows, geometry, energy levels, cycles. Keep labels inside the viewBox and off the lines.
- Render and look at every figure before you finish: `cd /home/claude/test && node svg.mjs /tmp/out.png <file.md>`, then open the PNG.
- No maps with national borders; use schematic diagrams.

### Simulators

`public/lesson-widgets.js` has interactive simulators (turing, dfa, subnet, pipeline, cache, eigen, box, clt, trains, cosets, tcp, bill). Use one with

````
```widget clt
{}
```
````

where it fits. Only use widgets that exist.

## Solved papers

One file per paper, `src/data/pyq/<id>.md`, for example `gate-2026-cs1.md`, `jee-advanced-2026-p1.md`, `upsc-2026-gs1.md`.

```
---
id: gate-2026-cs1
exam: gate
year: 2026
subject: Computer Science and Information Technology
title: GATE 2026, Computer Science (Set 1)
paper: https://... (the official PDF, or the public copy you used)
source: official
status: verified
key: One sentence: what the answers were checked against.
marking: The pattern in one or two sentences, including marks and negative marks.
notes: Optional: conventions in this paper, e.g. "Questions are restated in our own words; open the official paper for the exact wording and figures."
---
```

- `source: official` if the exam body publishes the paper; `unofficial` if you used a reliable public copy because it doesn't.
- `status: verified` only if an official final answer key exists and every answer agrees with it (or the disagreement is explained). `unverified` if there is no official key: every answer on the page is then marked Unofficial key. A single question without a key in an otherwise verified paper takes the flag `unverified`.
- Get exam slugs from `src/consts.ts` (iit-jee, neet, gate, isi-cmi, cmi, tifr, imsc, jest, iit-jam, iiser-nest, cat, upsc).

### Each question

```
## Q12 | mcq | Algorithms · recurrences | c | m=2 neg=0.66 part=CS
The question in your own words, with every number exact. Figures: describe them in words or redraw them as SVG in the method.
- first option
- second option
- third option
- fourth option

### Method 1: Shortcut, <the idea in a few words>
1. Step.
2. Step. **Answer (c).**

### Method 2: <another way>
1. ...

### Check it by computer
```python
print(...)
```

### Sources
- [Lesson: Recurrences](/lessons/counting-and-recurrences)
- [MIT OCW 6.006](https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/)
```

The heading has up to five parts separated by `|`:

1. **Number**: Q1, Q2… or the paper's own labels (A1, B3, GA4). Unique in the file.
2. **Kind**: `mcq` (one right option), `msq` (one or more right options), `tf` (true or false), `num` (a number typed in), `long` (a written proof or answer).
3. **Topic**: `Subject · subtopic`, used by the filter.
4. **Answer**: mcq: one letter `c`; msq: letters joined by `;`, `a;c`; tf: `T` or `F`; num: a number `42` or the key's range `1.41..1.42`; long: `-`.
5. **Flags** (optional, space separated): `m=2` marks for a right answer, `neg=0.66` marks lost when wrong, `part=GA` the section, `unverified`, `note="one short line"`, shown only after the question is answered or its solution is opened (for example "Marks to all (MTA): the exam body gave everyone the marks", or how the answer was typed on the paper), and `hint="one short line"`, shown before answering, for how to type the answer or how a figure is given. A hint must never give the answer away: no answer value, no right option and no talk of the key. The paper's `notes`, `key` and `marking` lines show before any answer too, so they never quote an answer either. The checker catches most of these leaks.

Then:

- **Method 1 is always "Shortcut, ..."**: the quickest correct route an exam-taker can use in the hall.
- Add one or two more methods where they really help (a full derivation, a second idea, elimination of options). Short factual questions need one method.
- Every method is numbered steps; each step becomes one scene of the narrated video, so one idea per step.
- For mcq and msq, say briefly why the tempting wrong options are wrong.
- `### Check it by computer` (optional): a short Python check that prints the answer. Run it.
- `### Plot` (optional): `{"x":[x0,x1],"y":[y0,y1],"fns":[{"f":"Math.sin(x)","label":"sin x"}],"note":"..."}` (JavaScript expressions in x).
- `### Sources`: one to three: a Polymath lesson (`/lessons/<slug>`) if one exists, and reliable outside sources. https only.
- Restate every question in your own words, with the exact data. Do not copy the paper's wording, passages or figures. For reading-comprehension passages, write a summary of the facts needed and name the source.
- Solve each question yourself first, then compare with the official key. If you disagree with the key, keep the official answer as the answer, and explain the disagreement in a method and in a `note`.
- Never guess. If you can't read a question fully, leave it out and say so in `notes`.

## Telling readers

Publishing is silent. When a batch of lessons or papers is finished, add one entry for the whole batch at the top of `src/data/releases.json`, in plain words (see "App updates" in the README). Installed apps announce that entry once. Don't add one for work in progress or fixes.

## Job preparation pages

One file per role, `src/data/job-prep/<role>.md`, shown at `/jobs/prepare/<role>`. The front matter has `name`, `icon` (a Lucide name), `order`, `kinds` (ids from `KINDS` in `scripts/jobs-lib.mjs`, for the matching jobs), `line`, `titles`, `topics` (keys from `topics.json`, for courses and new articles), `tracks` (interview topics), `lessons` (syllabus lessons), `role`, then two lists: `videos:` as `id | title | channel | playlist (optional)` and `refs:` as `title | https://…`.

The body says what the work is like, what to learn in order, one worked example, a path for freshers, a path for experienced people, and how hiring usually goes. After `=== questions` come groups (`## Basics`) of `Q:` and `A:`; after `=== quiz` come questions in the interview format (`? question`, `- wrong`, `+ right`, `= why`). Check that each video exists and belongs to the channel named. Give a source for any claim about pay or demand, or leave it out.

## Interview questions by role, level and round

One file per role, `src/data/interview-rounds/<role>.md`, shown at `/interview/rounds/<role>`. `everyone.md` holds the HR and managerial questions that every role's page shows too. The file starts with `name`, `icon`, `role` (a slug in `src/data/interview-roles.ts`), `prep` (a file in `src/data/job-prep`), `order` and `line`; name it in `GROUPS` in `src/lib/interview-rounds.ts`. Leave `role` empty for jobs without lesson tracks of their own. Then come the levels:

```text
=== senior                        fresher, mid, senior, lead or manager
> What interviewers look for at this level.
- Round | what it tests | /interview/page-to-prepare-with
~ track/lesson, track/lesson     what to revise first
## design                         concepts, code, design, project, manager or hr
Q: The question?
A: The answer, in Markdown, with $maths$ and code.
```

A wrong lesson, role or round stops the build. Run the code in an answer before publishing it. Say that a company asked something only with a link to the source, and mark it as reported. Sample stories are examples, never claims about real people. The mock interview uses these questions by itself, with the ids `rounds/<role>/<level>-<round>-<number>`, so add new questions at the end of a round: the number is also the address of the question and of a reader's revision card.
