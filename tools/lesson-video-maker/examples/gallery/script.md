---
title: Every kind of picture
subtitle: A short tour to copy from
voice: michael
theme: night
site: Polymath
credits: ["Pictures and clip: made for this program, free to reuse"]
---

# Title
Every video can open with a title like this one.

```show
type: title
kicker: Linear algebra
title: Eigenvectors, seen and understood
subtitle: What a matrix leaves pointing the same way
```

# Grid
{1} A matrix moves every point of the plane. {2} Watch what this one does. Most arrows turn, but the green one only stretches.

```show
type: grid
matrix: [[2, 1], [1, 2]]
span: 9
vectors:
  - {v: [1, 1], label: "$(1,1)$", color: green}
  - {v: [1, 0], label: "$(1,0)$", color: coral}
```

# Diagram
{1} A program is read, {2} turned into a tree, {3} and then into instructions.

```show
type: diagram
nodes:
  - {id: a, text: Source code, x: 0.13, y: 0.5}
  - {id: b, text: Syntax tree, x: 0.5, y: 0.5, color: violet, shape: circle}
  - {id: c, text: Machine code, x: 0.87, y: 0.5, color: green}
edges:
  - {from: a, to: b, label: parse}
  - {from: b, to: c, label: generate}
```

# Code
{1} Here the function calls itself. {2} It stops at one. {3} And this is what it prints.

```show
type: code
code: |
  def factorial(n):
      if n <= 1:
          return 1
      return n * factorial(n - 1)

  print(factorial(5))
highlight: [[4], [2, 3]]
output: "120"
```

# Table
{1} Bubble sort is slow. {2} Merge sort is steady. {3} Quick sort is usually fastest.

```show
type: table
heading: How the time grows
head: [Method, Usual, Worst]
rows:
  - [Bubble sort, "$n^2$", "$n^2$"]
  - [Merge sort, "$n \\log n$", "$n \\log n$"]
  - [Quick sort, "$n \\log n$", "$n^2$"]
```

# Split
{1} On the left, the curve. {2} The shaded part is the area. {3} On the right, the rule that gives it.

```show
type: split
ratio: 0.58
left:
  type: plot
  x: [0, 3]
  curves: [{f: x^2, label: "$x^2$"}]
  areas: [{f: x^2, from: 0, to: 2, color: coral}]
right:
  type: equation
  lines: ["\\int_0^2 x^2\\,dx = \\frac{8}{3}"]
```

# Matrices
{1} A matrix times a vector {2} gives a new vector.

```show
type: equation
lines:
  - A\mathbf{v} = \begin{pmatrix} 2 & 1 \\ 1 & 2 \end{pmatrix}\begin{pmatrix} 1 \\ 1 \end{pmatrix}
  - = \begin{pmatrix} 3 \\ 3 \end{pmatrix} = \color{coral}{3\mathbf{v}}
```

# Picture
A still picture moves a little, so the scene never freezes.

```show
type: picture
file: night.jpg
source: mine
```

# Clip
And a clip can come from a camera, a screen recording, or an AI tool. This one is marked as if it came from an AI tool, to show the mark.

```show
type: clip
file: moving-night.mp4
source: ai
loop: true
```
