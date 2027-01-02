---
title: The test is 99% accurate. So why is it probably wrong?
subtitle: Conditional probability and Bayes' theorem
site: Polymath
author: ""
voice: heart          # use "me" once you have recorded your own voice
theme: paper
size: 1080p
captions: true
credits: ["From the Polymath lesson Conditional probability and Bayes' theorem"]
---

# The puzzle
Here is a question that catches almost everyone. {1} A disease affects one person in a hundred. {2} There is a test for it, and it's a good one: it finds 99% of the people who are ill. {3} It makes one kind of mistake. Of the people who are healthy, it wrongly flags 5%.

You take the test, and it comes back positive. {4} How worried should you be?

```show
type: points
heading: You test positive
items:
  - "The disease affects **1 person in 100**"
  - "The test catches **99%** of ill people"
  - "It wrongly flags **5%** of healthy people"
  - "So what is the chance that **you** are ill?"
```

# The guess
{1} Most people say about 95%. It feels right, because the test is so accurate. {pause 0.4}

{2} But the real answer is about seventeen percent. Even after a positive test, you are probably fine.

```show
type: number
values: [95, 17]
suffix: "%"
labels:
  - "what most people guess"
  - "the real chance that you are ill"
colors: [muted, coral]
```

# A thousand people
To see why, forget the percentages for a moment, and picture a crowd. Here are a thousand people, and every one of them takes the test.

{1} Ten of them are ill. That is one in a hundred. The test is good, so it catches all ten, give or take.

{2} Now look at everyone else. 990 healthy people, and the test wrongly flags 5% of them. That is about fifty people, and they all get the same scary letter.

{3} So let's keep only the people who tested positive. Ten who are ill, and fifty who are not.

{4} If you are holding a positive result, you are one of these sixty dots. Ten out of sixty. One in six.

```show
type: dots
groups:
  - {name: ill, count: 10}
  - {name: flagged, count: 50}
  - {name: clear, count: 940}
changes:
  - color: {ill: coral}
    legend: [{color: coral, text: 10 people are ill}]
  - color: {flagged: gold}
    legend: [{color: coral, text: 10 ill}, {color: gold, text: about 50 healthy but flagged}]
  - keep:
      - {groups: ill, label: are ill}
      - {groups: flagged, label: are healthy}
  - keep:
      - {groups: [ill, flagged], label: "positive tests, and only **10** of them ill"}
```

# What went wrong
Nothing is wrong with the test. It is right about ill people 99 times out of 100. {1} The trouble is that healthy people hugely outnumber the ill ones. {2} A small slice of a very big group is still bigger than nearly all of a tiny one.

```show
type: bars
heading: Everyone who tests positive, out of 1,000
bars:
  - {label: Ill and caught, value: 10, color: coral}
  - {label: Healthy but flagged, value: 50, color: gold}
```

# The same thing as a tree
You can draw the same story as a tree. {1} First split people into ill, and healthy. {2} Then split each group by what the test says. {3} Multiply along each branch, and you get the share of people who end up there.

Two of these branches end in a positive test. Those are the only two that matter to you now.

```show
type: tree
root: Everyone
branches:
  - text: Ill
    p: "0.01"
    color: coral
    then:
      - {text: Positive, p: "0.99", result: "**0.0099**"}
      - {text: Negative, p: "0.01", result: "0.0001", color: muted}
  - text: Healthy
    p: "0.99"
    color: gold
    then:
      - {text: Positive, p: "0.05", result: "**0.0495**"}
      - {text: Negative, p: "0.95", result: "0.9405", color: muted}
```

# The rule
This is all that Bayes' theorem says. {1} The chance that you are ill, given a positive test, is the ill branch, divided by every branch that ends in positive.

{2} Put the numbers in. {3} And out comes one sixth, which is about seventeen percent.

```show
type: equation
box: true
lines:
  - \color{coral}{P(\text{ill} \mid +)} = \frac{\text{ill and positive}}{\text{everyone positive}}
  - = \frac{0.0099}{0.0099 + 0.0495}
  - = \frac{1}{6} \approx 17\%
```

# When it changes
{1} Here is the part worth remembering. The answer depends on how common the disease was before you took the test. {2} When one person in a hundred has it, a positive test means one chance in six. {3} But if you already had symptoms, and the chance was more like one in five, the very same test now means you are very likely ill.

```show
type: plot
x: [0, 0.5]
y: [0, 1]
xlabel: how common the disease is, before the test
ylabel: chance that you are ill, after a positive test
curves:
  - {f: 0.99*x/(0.99*x+0.05*(1-x)), color: blue}
points:
  - {x: 0.01, y: 0.1667, label: "1 in 100: 17%", color: coral, drop: true}
  - {x: 0.2, y: 0.832, label: "1 in 5: 83%", color: green, drop: true}
```

# Remember this
{1} So the next time a number sounds frightening, ask one quiet question. {2} Out of everyone who would get this result, how many really have the thing? {pause 0.5}

```show
type: statement
lines:
  - "When a result sounds frightening, ask:"
  - "**Out of everyone** who gets this result, how many really have it?"
```
