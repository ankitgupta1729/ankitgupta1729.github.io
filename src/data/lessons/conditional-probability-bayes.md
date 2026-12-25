---
slug: conditional-probability-bayes
title: Conditional probability and Bayes' theorem
subject: Probability and statistics
unit: Probability and statistics
exams: gate, isi-cmi, cmi, iiith, cat
level: Beginner to exam level
summary: Update probabilities when you learn something, split hard problems by cases with the law of total probability, reverse a conditional with Bayes' theorem, test independence properly, and solve "first step" puzzles that ISI and CMI like.
refs:
  - MIT OpenCourseWare RES.6-012: Introduction to Probability | https://ocw.mit.edu/courses/res-6-012-introduction-to-probability-spring-2018/
  - OpenStax: Introductory Statistics (free textbook), Chapter 3 | https://openstax.org/details/books/introductory-statistics
  - Stanford Encyclopedia of Philosophy: Bayes' Theorem | https://plato.stanford.edu/entries/bayes-theorem/
  - Wikipedia: Conditional probability | https://en.wikipedia.org/wiki/Conditional_probability
---

## A positive test that is probably wrong

A disease affects 1 person in 100. A test for it catches 99% of people who have it, and wrongly flags 5% of people who do not. You test positive. How worried should you be?

Most people guess about 95%. The answer is about **17%**. Imagine 10,000 people taking the test. About 100 are ill, and 99 of them test positive. Of the 9,900 healthy people, 5% also test positive: 495. So 594 people hold a positive result, and only 99 of them are ill. That is $99/594 = 1/6$.

The test is good. The trouble is that healthy people vastly outnumber ill ones, so even a small false-alarm rate among the healthy swamps the true alarms. Reasoning correctly about "probability of this, given that" is what this lesson is about, and it is where intuition fails most often.

## Conditional probability: shrinking the world

The probability of $A$ **given** $B$ is

$$P(A \mid B) = \frac{P(A \cap B)}{P(B)}, \qquad P(B) > 0.$$

Learning that $B$ happened throws away every outcome outside $B$. $B$ becomes the new sample space, and we ask what share of it lies in $A$.

```figure Conditioning on B discards everything outside B. The new probability of A is the part of B that is also in A, measured as a fraction of B.
<svg viewBox="0 0 560 250" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Left: a sample space with overlapping events A and B. Right: once we know B happened, B becomes the whole world and the probability of A is the share of B that lies in A">
<rect width="560" height="250" fill="#f7f8fe"/>
<g font-family="sans-serif" font-size="14" fill="#1b2160">
<rect x="20" y="30" width="250" height="180" rx="6" fill="#fff" stroke="#1b2160" stroke-width="1.5"/>
<text x="32" y="52" font-size="15" fill="#1b2160" text-anchor="start" font-weight="bold">S</text>
<circle cx="115" cy="125" r="62" fill="#2a3bd1" fill-opacity="0.18" stroke="#2a3bd1" stroke-width="2"/>
<circle cx="180" cy="125" r="62" fill="#e8553a" fill-opacity="0.18" stroke="#e8553a" stroke-width="2"/>
<text x="85" y="130" font-size="16" fill="#2a3bd1" text-anchor="middle" font-weight="bold">A</text>
<text x="212" y="130" font-size="16" fill="#e8553a" text-anchor="middle" font-weight="bold">B</text>
<line x1="282" y1="125" x2="320" y2="125" stroke="#1b2160" stroke-width="2.5"/>
<polygon points="330,125 320,130 320,120" fill="#1b2160" stroke="none" stroke-width="1"/>
<text x="306" y="112" font-size="13" fill="#64748b" text-anchor="middle">know B</text>
<clipPath id="cb"><circle cx="440" cy="125" r="80"/></clipPath>
<circle cx="440" cy="125" r="80" fill="#fff" stroke="#e8553a" stroke-width="2.5"/>
<circle cx="356" cy="125" r="80" fill="#7c3aed" fill-opacity="0.35" clip-path="url(#cb)"/>
<text x="400" y="130" font-size="14" fill="#1b2160" text-anchor="middle" font-weight="bold">A ∩ B</text>
<text x="470" y="130" font-size="16" fill="#e8553a" text-anchor="middle" font-weight="bold">B</text>
<text x="440" y="232" font-size="15" fill="#1b2160" text-anchor="middle" font-weight="bold">P(A | B) = P(A ∩ B) / P(B)</text>
<text x="145" y="232" font-size="14" fill="#64748b" text-anchor="middle">P(A) = share of S</text>
</g>
</svg>
```

With equally likely outcomes this is just counting inside $B$: $P(A \mid B) = |A \cap B| / |B|$.

**Worked example 1.** Two fair dice are rolled. Given that the first die is even, what is the probability that the sum is 8?

Outcomes with an even first die: $3 \times 6 = 18$. Among them, sum 8: $(2, 6), (4, 4), (6, 2)$. **$P = 3/18 = 1/6$.** Without the condition it is $5/36$, so the information helped a little.

**The multiplication rule** is the definition turned around: $P(A \cap B) = P(B)\,P(A \mid B) = P(A)\,P(B \mid A)$. For a chain of events,

$$P(A_1 \cap A_2 \cap \dots \cap A_n) = P(A_1)\,P(A_2 \mid A_1)\,P(A_3 \mid A_1 \cap A_2)\cdots.$$

**Worked example 2.** Two cards are drawn without replacement. Probability both are aces?

$\dfrac{4}{52} \cdot \dfrac{3}{51} = \dfrac{12}{2652} =$ **$\dfrac{1}{221}$**. The second factor is conditional: one ace is gone.

Conditional probability is a genuine probability: $P(\cdot \mid B)$ satisfies all the usual rules. In particular $P(A^c \mid B) = 1 - P(A \mid B)$. But $P(A \mid B^c)$ is **not** $1 - P(A \mid B)$; that is a different condition altogether.

## Independence, done properly

$A$ and $B$ are **independent** if $P(A \cap B) = P(A)P(B)$, which (when $P(B) > 0$) says $P(A \mid B) = P(A)$: knowing $B$ does not change the chance of $A$. If $A, B$ are independent, so are $A$ and $B^c$, $A^c$ and $B^c$.

Two common confusions:

- **Independent is not the same as mutually exclusive.** If $A$ and $B$ cannot both happen and each has positive probability, then $P(A \cap B) = 0 \ne P(A)P(B)$. Mutually exclusive events are strongly **dependent**: one happening rules out the other.
- **Pairwise independence is weaker than mutual independence.** Three events are mutually independent if every pair satisfies the product rule **and** $P(A \cap B \cap C) = P(A)P(B)P(C)$.

**Worked example 3.** Toss two fair coins. $A$: first is heads. $B$: second is heads. $C$: the two coins agree. Are they independent?

Each event has probability $1/2$. $A \cap B = \{HH\}$, $A \cap C = \{HH\}$, $B \cap C = \{HH\}$, each with probability $1/4 = \tfrac12 \cdot \tfrac12$, so **every pair is independent**. But $A \cap B \cap C = \{HH\}$ has probability $1/4$, not $1/8$. **Not mutually independent**: once you know $A$ and $B$, you know $C$.

## The law of total probability

When a probability is hard to find directly, split by cases. If $B_1, \dots, B_k$ partition the sample space (exactly one of them happens), then

$$P(A) = \sum_{i=1}^{k} P(A \mid B_i)\,P(B_i).$$

A **tree diagram** is this formula drawn: the first branching is the cases, the second is $A$ or not, and you multiply along a path and add the paths that end in $A$.

```figure A tree for three machines. Multiply along each branch to the defective outcome, then add: 0.010 + 0.009 + 0.010 = 0.029.
<svg viewBox="0 0 560 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Probability tree: machines A, B, C make 50, 30 and 20 percent of items, with defect rates 2, 3 and 5 percent; the defective branches carry 0.010, 0.009 and 0.010">
<rect width="560" height="300" fill="#f7f8fe"/>
<g font-family="sans-serif" font-size="14" fill="#1b2160">
<circle cx="40" cy="150" r="7" fill="#1b2160" stroke="#1b2160" stroke-width="2"/>
<line x1="40" y1="150" x2="182" y2="55" stroke="#1b2160" stroke-width="2"/>
<text x="112" y="96.5" font-size="13" fill="#64748b" text-anchor="middle">0.5</text>
<circle cx="200" cy="55" r="17" fill="#e6e9fb" stroke="#2a3bd1" stroke-width="2"/>
<text x="200" y="60" font-size="15" fill="#1b2160" text-anchor="middle" font-weight="bold">A</text>
<line x1="218" y1="55" x2="360" y2="33" stroke="#e8553a" stroke-width="2.2"/>
<text x="285" y="38" font-size="13" fill="#e8553a" text-anchor="middle">0.02</text>
<text x="368" y="38" font-size="13" fill="#e8553a" text-anchor="start">defective</text>
<text x="540" y="38" font-size="14" fill="#e8553a" text-anchor="end" font-weight="bold">0.010</text>
<line x1="218" y1="55" x2="360" y2="77" stroke="#64748b" stroke-width="1.5"/>
<text x="285" y="82" font-size="13" fill="#64748b" text-anchor="middle">0.98</text>
<text x="368" y="82" font-size="13" fill="#64748b" text-anchor="start">fine</text>
<line x1="40" y1="150" x2="182" y2="150" stroke="#1b2160" stroke-width="2"/>
<text x="112" y="144" font-size="13" fill="#64748b" text-anchor="middle">0.3</text>
<circle cx="200" cy="150" r="17" fill="#e6e9fb" stroke="#2a3bd1" stroke-width="2"/>
<text x="200" y="155" font-size="15" fill="#1b2160" text-anchor="middle" font-weight="bold">B</text>
<line x1="218" y1="150" x2="360" y2="128" stroke="#e8553a" stroke-width="2.2"/>
<text x="285" y="133" font-size="13" fill="#e8553a" text-anchor="middle">0.03</text>
<text x="368" y="133" font-size="13" fill="#e8553a" text-anchor="start">defective</text>
<text x="540" y="133" font-size="14" fill="#e8553a" text-anchor="end" font-weight="bold">0.009</text>
<line x1="218" y1="150" x2="360" y2="172" stroke="#64748b" stroke-width="1.5"/>
<text x="285" y="177" font-size="13" fill="#64748b" text-anchor="middle">0.97</text>
<text x="368" y="177" font-size="13" fill="#64748b" text-anchor="start">fine</text>
<line x1="40" y1="150" x2="182" y2="245" stroke="#1b2160" stroke-width="2"/>
<text x="112" y="191.5" font-size="13" fill="#64748b" text-anchor="middle">0.2</text>
<circle cx="200" cy="245" r="17" fill="#e6e9fb" stroke="#2a3bd1" stroke-width="2"/>
<text x="200" y="250" font-size="15" fill="#1b2160" text-anchor="middle" font-weight="bold">C</text>
<line x1="218" y1="245" x2="360" y2="223" stroke="#e8553a" stroke-width="2.2"/>
<text x="285" y="228" font-size="13" fill="#e8553a" text-anchor="middle">0.05</text>
<text x="368" y="228" font-size="13" fill="#e8553a" text-anchor="start">defective</text>
<text x="540" y="228" font-size="14" fill="#e8553a" text-anchor="end" font-weight="bold">0.010</text>
<line x1="218" y1="245" x2="360" y2="267" stroke="#64748b" stroke-width="1.5"/>
<text x="285" y="272" font-size="13" fill="#64748b" text-anchor="middle">0.95</text>
<text x="368" y="272" font-size="13" fill="#64748b" text-anchor="start">fine</text>
<text x="540" y="292" font-size="14" fill="#e8553a" text-anchor="end" font-weight="bold">P(defective) = 0.029</text>
</g>
</svg>
```

**Worked example 4.** A factory has three machines. A makes 50% of the items with 2% defective, B makes 30% with 3% defective, C makes 20% with 5% defective. What fraction of all items is defective?

$P(D) = 0.5(0.02) + 0.3(0.03) + 0.2(0.05) = 0.010 + 0.009 + 0.010 =$ **0.029**.

## Bayes' theorem: turning a conditional round

Often we know $P(\text{evidence} \mid \text{cause})$ and want $P(\text{cause} \mid \text{evidence})$. Write $P(B_i \cap A)$ two ways and divide by $P(A)$, expanded by total probability:

$$P(B_i \mid A) = \frac{P(A \mid B_i)\,P(B_i)}{\sum_j P(A \mid B_j)\,P(B_j)}.$$

In words: **posterior is proportional to likelihood times prior**. The denominator only rescales so the posteriors add to 1.

**Worked example 5.** In worked example 4, an item is found defective. Probability it came from machine C?

$P(C \mid D) = \dfrac{0.010}{0.029} = \dfrac{10}{29} \approx$ **0.345**. Machine A has the same posterior, $10/29$, even though it is the most reliable machine, because it makes the most items. Machine B: $9/29$.

### The base-rate trap

Back to the opening. Let $D$ be "ill", $+$ a positive test. $P(D) = 0.01$, $P(+ \mid D) = 0.99$ (sensitivity), $P(+ \mid D^c) = 0.05$ (false positive rate).

$$P(D \mid +) = \frac{0.99 \times 0.01}{0.99 \times 0.01 + 0.05 \times 0.99} = \frac{0.0099}{0.0594} = \frac16 \approx 0.167.$$

```figure 1000 people tested, drawn as dots. The 10 ill people all test positive (coral), but about 50 healthy people do too (gold). Of roughly 60 positives, only 10 are ill: about 1 in 6.
<svg viewBox="0 0 560 370" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="A grid of 1000 dots standing for 1000 people tested. 10 are ill and test positive (coral), about 50 are healthy but test positive (gold), and the rest are healthy and test negative (grey)">
<rect width="560" height="370" fill="#f7f8fe"/>
<g font-family="sans-serif" font-size="14" fill="#1b2160">
<circle cx="26" cy="26" r="4.6" fill="#e8553a"/>
<circle cx="39" cy="26" r="4.6" fill="#e8553a"/>
<circle cx="52" cy="26" r="4.6" fill="#e8553a"/>
<circle cx="65" cy="26" r="4.6" fill="#e8553a"/>
<circle cx="78" cy="26" r="4.6" fill="#e8553a"/>
<circle cx="91" cy="26" r="4.6" fill="#e8553a"/>
<circle cx="104" cy="26" r="4.6" fill="#e8553a"/>
<circle cx="117" cy="26" r="4.6" fill="#e8553a"/>
<circle cx="130" cy="26" r="4.6" fill="#e8553a"/>
<circle cx="143" cy="26" r="4.6" fill="#e8553a"/>
<circle cx="156" cy="26" r="4.6" fill="#b7791f"/>
<circle cx="169" cy="26" r="4.6" fill="#b7791f"/>
<circle cx="182" cy="26" r="4.6" fill="#b7791f"/>
<circle cx="195" cy="26" r="4.6" fill="#b7791f"/>
<circle cx="208" cy="26" r="4.6" fill="#b7791f"/>
<circle cx="221" cy="26" r="4.6" fill="#b7791f"/>
<circle cx="234" cy="26" r="4.6" fill="#b7791f"/>
<circle cx="247" cy="26" r="4.6" fill="#b7791f"/>
<circle cx="260" cy="26" r="4.6" fill="#b7791f"/>
<circle cx="273" cy="26" r="4.6" fill="#b7791f"/>
<circle cx="286" cy="26" r="4.6" fill="#b7791f"/>
<circle cx="299" cy="26" r="4.6" fill="#b7791f"/>
<circle cx="312" cy="26" r="4.6" fill="#b7791f"/>
<circle cx="325" cy="26" r="4.6" fill="#b7791f"/>
<circle cx="338" cy="26" r="4.6" fill="#b7791f"/>
<circle cx="351" cy="26" r="4.6" fill="#b7791f"/>
<circle cx="364" cy="26" r="4.6" fill="#b7791f"/>
<circle cx="377" cy="26" r="4.6" fill="#b7791f"/>
<circle cx="390" cy="26" r="4.6" fill="#b7791f"/>
<circle cx="403" cy="26" r="4.6" fill="#b7791f"/>
<circle cx="416" cy="26" r="4.6" fill="#b7791f"/>
<circle cx="429" cy="26" r="4.6" fill="#b7791f"/>
<circle cx="442" cy="26" r="4.6" fill="#b7791f"/>
<circle cx="455" cy="26" r="4.6" fill="#b7791f"/>
<circle cx="468" cy="26" r="4.6" fill="#b7791f"/>
<circle cx="481" cy="26" r="4.6" fill="#b7791f"/>
<circle cx="494" cy="26" r="4.6" fill="#b7791f"/>
<circle cx="507" cy="26" r="4.6" fill="#b7791f"/>
<circle cx="520" cy="26" r="4.6" fill="#b7791f"/>
<circle cx="533" cy="26" r="4.6" fill="#b7791f"/>
<circle cx="26" cy="39" r="4.6" fill="#b7791f"/>
<circle cx="39" cy="39" r="4.6" fill="#b7791f"/>
<circle cx="52" cy="39" r="4.6" fill="#b7791f"/>
<circle cx="65" cy="39" r="4.6" fill="#b7791f"/>
<circle cx="78" cy="39" r="4.6" fill="#b7791f"/>
<circle cx="91" cy="39" r="4.6" fill="#b7791f"/>
<circle cx="104" cy="39" r="4.6" fill="#b7791f"/>
<circle cx="117" cy="39" r="4.6" fill="#b7791f"/>
<circle cx="130" cy="39" r="4.6" fill="#b7791f"/>
<circle cx="143" cy="39" r="4.6" fill="#b7791f"/>
<circle cx="156" cy="39" r="4.6" fill="#b7791f"/>
<circle cx="169" cy="39" r="4.6" fill="#b7791f"/>
<circle cx="182" cy="39" r="4.6" fill="#b7791f"/>
<circle cx="195" cy="39" r="4.6" fill="#b7791f"/>
<circle cx="208" cy="39" r="4.6" fill="#b7791f"/>
<circle cx="221" cy="39" r="4.6" fill="#b7791f"/>
<circle cx="234" cy="39" r="4.6" fill="#b7791f"/>
<circle cx="247" cy="39" r="4.6" fill="#b7791f"/>
<circle cx="260" cy="39" r="4.6" fill="#b7791f"/>
<circle cx="273" cy="39" r="4.6" fill="#b7791f"/>
<circle cx="286" cy="39" r="4.6" fill="#cdd3e6"/>
<circle cx="299" cy="39" r="4.6" fill="#cdd3e6"/>
<circle cx="312" cy="39" r="4.6" fill="#cdd3e6"/>
<circle cx="325" cy="39" r="4.6" fill="#cdd3e6"/>
<circle cx="338" cy="39" r="4.6" fill="#cdd3e6"/>
<circle cx="351" cy="39" r="4.6" fill="#cdd3e6"/>
<circle cx="364" cy="39" r="4.6" fill="#cdd3e6"/>
<circle cx="377" cy="39" r="4.6" fill="#cdd3e6"/>
<circle cx="390" cy="39" r="4.6" fill="#cdd3e6"/>
<circle cx="403" cy="39" r="4.6" fill="#cdd3e6"/>
<circle cx="416" cy="39" r="4.6" fill="#cdd3e6"/>
<circle cx="429" cy="39" r="4.6" fill="#cdd3e6"/>
<circle cx="442" cy="39" r="4.6" fill="#cdd3e6"/>
<circle cx="455" cy="39" r="4.6" fill="#cdd3e6"/>
<circle cx="468" cy="39" r="4.6" fill="#cdd3e6"/>
<circle cx="481" cy="39" r="4.6" fill="#cdd3e6"/>
<circle cx="494" cy="39" r="4.6" fill="#cdd3e6"/>
<circle cx="507" cy="39" r="4.6" fill="#cdd3e6"/>
<circle cx="520" cy="39" r="4.6" fill="#cdd3e6"/>
<circle cx="533" cy="39" r="4.6" fill="#cdd3e6"/>
<circle cx="26" cy="52" r="4.6" fill="#cdd3e6"/>
<circle cx="39" cy="52" r="4.6" fill="#cdd3e6"/>
<circle cx="52" cy="52" r="4.6" fill="#cdd3e6"/>
<circle cx="65" cy="52" r="4.6" fill="#cdd3e6"/>
<circle cx="78" cy="52" r="4.6" fill="#cdd3e6"/>
<circle cx="91" cy="52" r="4.6" fill="#cdd3e6"/>
<circle cx="104" cy="52" r="4.6" fill="#cdd3e6"/>
<circle cx="117" cy="52" r="4.6" fill="#cdd3e6"/>
<circle cx="130" cy="52" r="4.6" fill="#cdd3e6"/>
<circle cx="143" cy="52" r="4.6" fill="#cdd3e6"/>
<circle cx="156" cy="52" r="4.6" fill="#cdd3e6"/>
<circle cx="169" cy="52" r="4.6" fill="#cdd3e6"/>
<circle cx="182" cy="52" r="4.6" fill="#cdd3e6"/>
<circle cx="195" cy="52" r="4.6" fill="#cdd3e6"/>
<circle cx="208" cy="52" r="4.6" fill="#cdd3e6"/>
<circle cx="221" cy="52" r="4.6" fill="#cdd3e6"/>
<circle cx="234" cy="52" r="4.6" fill="#cdd3e6"/>
<circle cx="247" cy="52" r="4.6" fill="#cdd3e6"/>
<circle cx="260" cy="52" r="4.6" fill="#cdd3e6"/>
<circle cx="273" cy="52" r="4.6" fill="#cdd3e6"/>
<circle cx="286" cy="52" r="4.6" fill="#cdd3e6"/>
<circle cx="299" cy="52" r="4.6" fill="#cdd3e6"/>
<circle cx="312" cy="52" r="4.6" fill="#cdd3e6"/>
<circle cx="325" cy="52" r="4.6" fill="#cdd3e6"/>
<circle cx="338" cy="52" r="4.6" fill="#cdd3e6"/>
<circle cx="351" cy="52" r="4.6" fill="#cdd3e6"/>
<circle cx="364" cy="52" r="4.6" fill="#cdd3e6"/>
<circle cx="377" cy="52" r="4.6" fill="#cdd3e6"/>
<circle cx="390" cy="52" r="4.6" fill="#cdd3e6"/>
<circle cx="403" cy="52" r="4.6" fill="#cdd3e6"/>
<circle cx="416" cy="52" r="4.6" fill="#cdd3e6"/>
<circle cx="429" cy="52" r="4.6" fill="#cdd3e6"/>
<circle cx="442" cy="52" r="4.6" fill="#cdd3e6"/>
<circle cx="455" cy="52" r="4.6" fill="#cdd3e6"/>
<circle cx="468" cy="52" r="4.6" fill="#cdd3e6"/>
<circle cx="481" cy="52" r="4.6" fill="#cdd3e6"/>
<circle cx="494" cy="52" r="4.6" fill="#cdd3e6"/>
<circle cx="507" cy="52" r="4.6" fill="#cdd3e6"/>
<circle cx="520" cy="52" r="4.6" fill="#cdd3e6"/>
<circle cx="533" cy="52" r="4.6" fill="#cdd3e6"/>
<circle cx="26" cy="65" r="4.6" fill="#cdd3e6"/>
<circle cx="39" cy="65" r="4.6" fill="#cdd3e6"/>
<circle cx="52" cy="65" r="4.6" fill="#cdd3e6"/>
<circle cx="65" cy="65" r="4.6" fill="#cdd3e6"/>
<circle cx="78" cy="65" r="4.6" fill="#cdd3e6"/>
<circle cx="91" cy="65" r="4.6" fill="#cdd3e6"/>
<circle cx="104" cy="65" r="4.6" fill="#cdd3e6"/>
<circle cx="117" cy="65" r="4.6" fill="#cdd3e6"/>
<circle cx="130" cy="65" r="4.6" fill="#cdd3e6"/>
<circle cx="143" cy="65" r="4.6" fill="#cdd3e6"/>
<circle cx="156" cy="65" r="4.6" fill="#cdd3e6"/>
<circle cx="169" cy="65" r="4.6" fill="#cdd3e6"/>
<circle cx="182" cy="65" r="4.6" fill="#cdd3e6"/>
<circle cx="195" cy="65" r="4.6" fill="#cdd3e6"/>
<circle cx="208" cy="65" r="4.6" fill="#cdd3e6"/>
<circle cx="221" cy="65" r="4.6" fill="#cdd3e6"/>
<circle cx="234" cy="65" r="4.6" fill="#cdd3e6"/>
<circle cx="247" cy="65" r="4.6" fill="#cdd3e6"/>
<circle cx="260" cy="65" r="4.6" fill="#cdd3e6"/>
<circle cx="273" cy="65" r="4.6" fill="#cdd3e6"/>
<circle cx="286" cy="65" r="4.6" fill="#cdd3e6"/>
<circle cx="299" cy="65" r="4.6" fill="#cdd3e6"/>
<circle cx="312" cy="65" r="4.6" fill="#cdd3e6"/>
<circle cx="325" cy="65" r="4.6" fill="#cdd3e6"/>
<circle cx="338" cy="65" r="4.6" fill="#cdd3e6"/>
<circle cx="351" cy="65" r="4.6" fill="#cdd3e6"/>
<circle cx="364" cy="65" r="4.6" fill="#cdd3e6"/>
<circle cx="377" cy="65" r="4.6" fill="#cdd3e6"/>
<circle cx="390" cy="65" r="4.6" fill="#cdd3e6"/>
<circle cx="403" cy="65" r="4.6" fill="#cdd3e6"/>
<circle cx="416" cy="65" r="4.6" fill="#cdd3e6"/>
<circle cx="429" cy="65" r="4.6" fill="#cdd3e6"/>
<circle cx="442" cy="65" r="4.6" fill="#cdd3e6"/>
<circle cx="455" cy="65" r="4.6" fill="#cdd3e6"/>
<circle cx="468" cy="65" r="4.6" fill="#cdd3e6"/>
<circle cx="481" cy="65" r="4.6" fill="#cdd3e6"/>
<circle cx="494" cy="65" r="4.6" fill="#cdd3e6"/>
<circle cx="507" cy="65" r="4.6" fill="#cdd3e6"/>
<circle cx="520" cy="65" r="4.6" fill="#cdd3e6"/>
<circle cx="533" cy="65" r="4.6" fill="#cdd3e6"/>
<circle cx="26" cy="78" r="4.6" fill="#cdd3e6"/>
<circle cx="39" cy="78" r="4.6" fill="#cdd3e6"/>
<circle cx="52" cy="78" r="4.6" fill="#cdd3e6"/>
<circle cx="65" cy="78" r="4.6" fill="#cdd3e6"/>
<circle cx="78" cy="78" r="4.6" fill="#cdd3e6"/>
<circle cx="91" cy="78" r="4.6" fill="#cdd3e6"/>
<circle cx="104" cy="78" r="4.6" fill="#cdd3e6"/>
<circle cx="117" cy="78" r="4.6" fill="#cdd3e6"/>
<circle cx="130" cy="78" r="4.6" fill="#cdd3e6"/>
<circle cx="143" cy="78" r="4.6" fill="#cdd3e6"/>
<circle cx="156" cy="78" r="4.6" fill="#cdd3e6"/>
<circle cx="169" cy="78" r="4.6" fill="#cdd3e6"/>
<circle cx="182" cy="78" r="4.6" fill="#cdd3e6"/>
<circle cx="195" cy="78" r="4.6" fill="#cdd3e6"/>
<circle cx="208" cy="78" r="4.6" fill="#cdd3e6"/>
<circle cx="221" cy="78" r="4.6" fill="#cdd3e6"/>
<circle cx="234" cy="78" r="4.6" fill="#cdd3e6"/>
<circle cx="247" cy="78" r="4.6" fill="#cdd3e6"/>
<circle cx="260" cy="78" r="4.6" fill="#cdd3e6"/>
<circle cx="273" cy="78" r="4.6" fill="#cdd3e6"/>
<circle cx="286" cy="78" r="4.6" fill="#cdd3e6"/>
<circle cx="299" cy="78" r="4.6" fill="#cdd3e6"/>
<circle cx="312" cy="78" r="4.6" fill="#cdd3e6"/>
<circle cx="325" cy="78" r="4.6" fill="#cdd3e6"/>
<circle cx="338" cy="78" r="4.6" fill="#cdd3e6"/>
<circle cx="351" cy="78" r="4.6" fill="#cdd3e6"/>
<circle cx="364" cy="78" r="4.6" fill="#cdd3e6"/>
<circle cx="377" cy="78" r="4.6" fill="#cdd3e6"/>
<circle cx="390" cy="78" r="4.6" fill="#cdd3e6"/>
<circle cx="403" cy="78" r="4.6" fill="#cdd3e6"/>
<circle cx="416" cy="78" r="4.6" fill="#cdd3e6"/>
<circle cx="429" cy="78" r="4.6" fill="#cdd3e6"/>
<circle cx="442" cy="78" r="4.6" fill="#cdd3e6"/>
<circle cx="455" cy="78" r="4.6" fill="#cdd3e6"/>
<circle cx="468" cy="78" r="4.6" fill="#cdd3e6"/>
<circle cx="481" cy="78" r="4.6" fill="#cdd3e6"/>
<circle cx="494" cy="78" r="4.6" fill="#cdd3e6"/>
<circle cx="507" cy="78" r="4.6" fill="#cdd3e6"/>
<circle cx="520" cy="78" r="4.6" fill="#cdd3e6"/>
<circle cx="533" cy="78" r="4.6" fill="#cdd3e6"/>
<circle cx="26" cy="91" r="4.6" fill="#cdd3e6"/>
<circle cx="39" cy="91" r="4.6" fill="#cdd3e6"/>
<circle cx="52" cy="91" r="4.6" fill="#cdd3e6"/>
<circle cx="65" cy="91" r="4.6" fill="#cdd3e6"/>
<circle cx="78" cy="91" r="4.6" fill="#cdd3e6"/>
<circle cx="91" cy="91" r="4.6" fill="#cdd3e6"/>
<circle cx="104" cy="91" r="4.6" fill="#cdd3e6"/>
<circle cx="117" cy="91" r="4.6" fill="#cdd3e6"/>
<circle cx="130" cy="91" r="4.6" fill="#cdd3e6"/>
<circle cx="143" cy="91" r="4.6" fill="#cdd3e6"/>
<circle cx="156" cy="91" r="4.6" fill="#cdd3e6"/>
<circle cx="169" cy="91" r="4.6" fill="#cdd3e6"/>
<circle cx="182" cy="91" r="4.6" fill="#cdd3e6"/>
<circle cx="195" cy="91" r="4.6" fill="#cdd3e6"/>
<circle cx="208" cy="91" r="4.6" fill="#cdd3e6"/>
<circle cx="221" cy="91" r="4.6" fill="#cdd3e6"/>
<circle cx="234" cy="91" r="4.6" fill="#cdd3e6"/>
<circle cx="247" cy="91" r="4.6" fill="#cdd3e6"/>
<circle cx="260" cy="91" r="4.6" fill="#cdd3e6"/>
<circle cx="273" cy="91" r="4.6" fill="#cdd3e6"/>
<circle cx="286" cy="91" r="4.6" fill="#cdd3e6"/>
<circle cx="299" cy="91" r="4.6" fill="#cdd3e6"/>
<circle cx="312" cy="91" r="4.6" fill="#cdd3e6"/>
<circle cx="325" cy="91" r="4.6" fill="#cdd3e6"/>
<circle cx="338" cy="91" r="4.6" fill="#cdd3e6"/>
<circle cx="351" cy="91" r="4.6" fill="#cdd3e6"/>
<circle cx="364" cy="91" r="4.6" fill="#cdd3e6"/>
<circle cx="377" cy="91" r="4.6" fill="#cdd3e6"/>
<circle cx="390" cy="91" r="4.6" fill="#cdd3e6"/>
<circle cx="403" cy="91" r="4.6" fill="#cdd3e6"/>
<circle cx="416" cy="91" r="4.6" fill="#cdd3e6"/>
<circle cx="429" cy="91" r="4.6" fill="#cdd3e6"/>
<circle cx="442" cy="91" r="4.6" fill="#cdd3e6"/>
<circle cx="455" cy="91" r="4.6" fill="#cdd3e6"/>
<circle cx="468" cy="91" r="4.6" fill="#cdd3e6"/>
<circle cx="481" cy="91" r="4.6" fill="#cdd3e6"/>
<circle cx="494" cy="91" r="4.6" fill="#cdd3e6"/>
<circle cx="507" cy="91" r="4.6" fill="#cdd3e6"/>
<circle cx="520" cy="91" r="4.6" fill="#cdd3e6"/>
<circle cx="533" cy="91" r="4.6" fill="#cdd3e6"/>
<circle cx="26" cy="104" r="4.6" fill="#cdd3e6"/>
<circle cx="39" cy="104" r="4.6" fill="#cdd3e6"/>
<circle cx="52" cy="104" r="4.6" fill="#cdd3e6"/>
<circle cx="65" cy="104" r="4.6" fill="#cdd3e6"/>
<circle cx="78" cy="104" r="4.6" fill="#cdd3e6"/>
<circle cx="91" cy="104" r="4.6" fill="#cdd3e6"/>
<circle cx="104" cy="104" r="4.6" fill="#cdd3e6"/>
<circle cx="117" cy="104" r="4.6" fill="#cdd3e6"/>
<circle cx="130" cy="104" r="4.6" fill="#cdd3e6"/>
<circle cx="143" cy="104" r="4.6" fill="#cdd3e6"/>
<circle cx="156" cy="104" r="4.6" fill="#cdd3e6"/>
<circle cx="169" cy="104" r="4.6" fill="#cdd3e6"/>
<circle cx="182" cy="104" r="4.6" fill="#cdd3e6"/>
<circle cx="195" cy="104" r="4.6" fill="#cdd3e6"/>
<circle cx="208" cy="104" r="4.6" fill="#cdd3e6"/>
<circle cx="221" cy="104" r="4.6" fill="#cdd3e6"/>
<circle cx="234" cy="104" r="4.6" fill="#cdd3e6"/>
<circle cx="247" cy="104" r="4.6" fill="#cdd3e6"/>
<circle cx="260" cy="104" r="4.6" fill="#cdd3e6"/>
<circle cx="273" cy="104" r="4.6" fill="#cdd3e6"/>
<circle cx="286" cy="104" r="4.6" fill="#cdd3e6"/>
<circle cx="299" cy="104" r="4.6" fill="#cdd3e6"/>
<circle cx="312" cy="104" r="4.6" fill="#cdd3e6"/>
<circle cx="325" cy="104" r="4.6" fill="#cdd3e6"/>
<circle cx="338" cy="104" r="4.6" fill="#cdd3e6"/>
<circle cx="351" cy="104" r="4.6" fill="#cdd3e6"/>
<circle cx="364" cy="104" r="4.6" fill="#cdd3e6"/>
<circle cx="377" cy="104" r="4.6" fill="#cdd3e6"/>
<circle cx="390" cy="104" r="4.6" fill="#cdd3e6"/>
<circle cx="403" cy="104" r="4.6" fill="#cdd3e6"/>
<circle cx="416" cy="104" r="4.6" fill="#cdd3e6"/>
<circle cx="429" cy="104" r="4.6" fill="#cdd3e6"/>
<circle cx="442" cy="104" r="4.6" fill="#cdd3e6"/>
<circle cx="455" cy="104" r="4.6" fill="#cdd3e6"/>
<circle cx="468" cy="104" r="4.6" fill="#cdd3e6"/>
<circle cx="481" cy="104" r="4.6" fill="#cdd3e6"/>
<circle cx="494" cy="104" r="4.6" fill="#cdd3e6"/>
<circle cx="507" cy="104" r="4.6" fill="#cdd3e6"/>
<circle cx="520" cy="104" r="4.6" fill="#cdd3e6"/>
<circle cx="533" cy="104" r="4.6" fill="#cdd3e6"/>
<circle cx="26" cy="117" r="4.6" fill="#cdd3e6"/>
<circle cx="39" cy="117" r="4.6" fill="#cdd3e6"/>
<circle cx="52" cy="117" r="4.6" fill="#cdd3e6"/>
<circle cx="65" cy="117" r="4.6" fill="#cdd3e6"/>
<circle cx="78" cy="117" r="4.6" fill="#cdd3e6"/>
<circle cx="91" cy="117" r="4.6" fill="#cdd3e6"/>
<circle cx="104" cy="117" r="4.6" fill="#cdd3e6"/>
<circle cx="117" cy="117" r="4.6" fill="#cdd3e6"/>
<circle cx="130" cy="117" r="4.6" fill="#cdd3e6"/>
<circle cx="143" cy="117" r="4.6" fill="#cdd3e6"/>
<circle cx="156" cy="117" r="4.6" fill="#cdd3e6"/>
<circle cx="169" cy="117" r="4.6" fill="#cdd3e6"/>
<circle cx="182" cy="117" r="4.6" fill="#cdd3e6"/>
<circle cx="195" cy="117" r="4.6" fill="#cdd3e6"/>
<circle cx="208" cy="117" r="4.6" fill="#cdd3e6"/>
<circle cx="221" cy="117" r="4.6" fill="#cdd3e6"/>
<circle cx="234" cy="117" r="4.6" fill="#cdd3e6"/>
<circle cx="247" cy="117" r="4.6" fill="#cdd3e6"/>
<circle cx="260" cy="117" r="4.6" fill="#cdd3e6"/>
<circle cx="273" cy="117" r="4.6" fill="#cdd3e6"/>
<circle cx="286" cy="117" r="4.6" fill="#cdd3e6"/>
<circle cx="299" cy="117" r="4.6" fill="#cdd3e6"/>
<circle cx="312" cy="117" r="4.6" fill="#cdd3e6"/>
<circle cx="325" cy="117" r="4.6" fill="#cdd3e6"/>
<circle cx="338" cy="117" r="4.6" fill="#cdd3e6"/>
<circle cx="351" cy="117" r="4.6" fill="#cdd3e6"/>
<circle cx="364" cy="117" r="4.6" fill="#cdd3e6"/>
<circle cx="377" cy="117" r="4.6" fill="#cdd3e6"/>
<circle cx="390" cy="117" r="4.6" fill="#cdd3e6"/>
<circle cx="403" cy="117" r="4.6" fill="#cdd3e6"/>
<circle cx="416" cy="117" r="4.6" fill="#cdd3e6"/>
<circle cx="429" cy="117" r="4.6" fill="#cdd3e6"/>
<circle cx="442" cy="117" r="4.6" fill="#cdd3e6"/>
<circle cx="455" cy="117" r="4.6" fill="#cdd3e6"/>
<circle cx="468" cy="117" r="4.6" fill="#cdd3e6"/>
<circle cx="481" cy="117" r="4.6" fill="#cdd3e6"/>
<circle cx="494" cy="117" r="4.6" fill="#cdd3e6"/>
<circle cx="507" cy="117" r="4.6" fill="#cdd3e6"/>
<circle cx="520" cy="117" r="4.6" fill="#cdd3e6"/>
<circle cx="533" cy="117" r="4.6" fill="#cdd3e6"/>
<circle cx="26" cy="130" r="4.6" fill="#cdd3e6"/>
<circle cx="39" cy="130" r="4.6" fill="#cdd3e6"/>
<circle cx="52" cy="130" r="4.6" fill="#cdd3e6"/>
<circle cx="65" cy="130" r="4.6" fill="#cdd3e6"/>
<circle cx="78" cy="130" r="4.6" fill="#cdd3e6"/>
<circle cx="91" cy="130" r="4.6" fill="#cdd3e6"/>
<circle cx="104" cy="130" r="4.6" fill="#cdd3e6"/>
<circle cx="117" cy="130" r="4.6" fill="#cdd3e6"/>
<circle cx="130" cy="130" r="4.6" fill="#cdd3e6"/>
<circle cx="143" cy="130" r="4.6" fill="#cdd3e6"/>
<circle cx="156" cy="130" r="4.6" fill="#cdd3e6"/>
<circle cx="169" cy="130" r="4.6" fill="#cdd3e6"/>
<circle cx="182" cy="130" r="4.6" fill="#cdd3e6"/>
<circle cx="195" cy="130" r="4.6" fill="#cdd3e6"/>
<circle cx="208" cy="130" r="4.6" fill="#cdd3e6"/>
<circle cx="221" cy="130" r="4.6" fill="#cdd3e6"/>
<circle cx="234" cy="130" r="4.6" fill="#cdd3e6"/>
<circle cx="247" cy="130" r="4.6" fill="#cdd3e6"/>
<circle cx="260" cy="130" r="4.6" fill="#cdd3e6"/>
<circle cx="273" cy="130" r="4.6" fill="#cdd3e6"/>
<circle cx="286" cy="130" r="4.6" fill="#cdd3e6"/>
<circle cx="299" cy="130" r="4.6" fill="#cdd3e6"/>
<circle cx="312" cy="130" r="4.6" fill="#cdd3e6"/>
<circle cx="325" cy="130" r="4.6" fill="#cdd3e6"/>
<circle cx="338" cy="130" r="4.6" fill="#cdd3e6"/>
<circle cx="351" cy="130" r="4.6" fill="#cdd3e6"/>
<circle cx="364" cy="130" r="4.6" fill="#cdd3e6"/>
<circle cx="377" cy="130" r="4.6" fill="#cdd3e6"/>
<circle cx="390" cy="130" r="4.6" fill="#cdd3e6"/>
<circle cx="403" cy="130" r="4.6" fill="#cdd3e6"/>
<circle cx="416" cy="130" r="4.6" fill="#cdd3e6"/>
<circle cx="429" cy="130" r="4.6" fill="#cdd3e6"/>
<circle cx="442" cy="130" r="4.6" fill="#cdd3e6"/>
<circle cx="455" cy="130" r="4.6" fill="#cdd3e6"/>
<circle cx="468" cy="130" r="4.6" fill="#cdd3e6"/>
<circle cx="481" cy="130" r="4.6" fill="#cdd3e6"/>
<circle cx="494" cy="130" r="4.6" fill="#cdd3e6"/>
<circle cx="507" cy="130" r="4.6" fill="#cdd3e6"/>
<circle cx="520" cy="130" r="4.6" fill="#cdd3e6"/>
<circle cx="533" cy="130" r="4.6" fill="#cdd3e6"/>
<circle cx="26" cy="143" r="4.6" fill="#cdd3e6"/>
<circle cx="39" cy="143" r="4.6" fill="#cdd3e6"/>
<circle cx="52" cy="143" r="4.6" fill="#cdd3e6"/>
<circle cx="65" cy="143" r="4.6" fill="#cdd3e6"/>
<circle cx="78" cy="143" r="4.6" fill="#cdd3e6"/>
<circle cx="91" cy="143" r="4.6" fill="#cdd3e6"/>
<circle cx="104" cy="143" r="4.6" fill="#cdd3e6"/>
<circle cx="117" cy="143" r="4.6" fill="#cdd3e6"/>
<circle cx="130" cy="143" r="4.6" fill="#cdd3e6"/>
<circle cx="143" cy="143" r="4.6" fill="#cdd3e6"/>
<circle cx="156" cy="143" r="4.6" fill="#cdd3e6"/>
<circle cx="169" cy="143" r="4.6" fill="#cdd3e6"/>
<circle cx="182" cy="143" r="4.6" fill="#cdd3e6"/>
<circle cx="195" cy="143" r="4.6" fill="#cdd3e6"/>
<circle cx="208" cy="143" r="4.6" fill="#cdd3e6"/>
<circle cx="221" cy="143" r="4.6" fill="#cdd3e6"/>
<circle cx="234" cy="143" r="4.6" fill="#cdd3e6"/>
<circle cx="247" cy="143" r="4.6" fill="#cdd3e6"/>
<circle cx="260" cy="143" r="4.6" fill="#cdd3e6"/>
<circle cx="273" cy="143" r="4.6" fill="#cdd3e6"/>
<circle cx="286" cy="143" r="4.6" fill="#cdd3e6"/>
<circle cx="299" cy="143" r="4.6" fill="#cdd3e6"/>
<circle cx="312" cy="143" r="4.6" fill="#cdd3e6"/>
<circle cx="325" cy="143" r="4.6" fill="#cdd3e6"/>
<circle cx="338" cy="143" r="4.6" fill="#cdd3e6"/>
<circle cx="351" cy="143" r="4.6" fill="#cdd3e6"/>
<circle cx="364" cy="143" r="4.6" fill="#cdd3e6"/>
<circle cx="377" cy="143" r="4.6" fill="#cdd3e6"/>
<circle cx="390" cy="143" r="4.6" fill="#cdd3e6"/>
<circle cx="403" cy="143" r="4.6" fill="#cdd3e6"/>
<circle cx="416" cy="143" r="4.6" fill="#cdd3e6"/>
<circle cx="429" cy="143" r="4.6" fill="#cdd3e6"/>
<circle cx="442" cy="143" r="4.6" fill="#cdd3e6"/>
<circle cx="455" cy="143" r="4.6" fill="#cdd3e6"/>
<circle cx="468" cy="143" r="4.6" fill="#cdd3e6"/>
<circle cx="481" cy="143" r="4.6" fill="#cdd3e6"/>
<circle cx="494" cy="143" r="4.6" fill="#cdd3e6"/>
<circle cx="507" cy="143" r="4.6" fill="#cdd3e6"/>
<circle cx="520" cy="143" r="4.6" fill="#cdd3e6"/>
<circle cx="533" cy="143" r="4.6" fill="#cdd3e6"/>
<circle cx="26" cy="156" r="4.6" fill="#cdd3e6"/>
<circle cx="39" cy="156" r="4.6" fill="#cdd3e6"/>
<circle cx="52" cy="156" r="4.6" fill="#cdd3e6"/>
<circle cx="65" cy="156" r="4.6" fill="#cdd3e6"/>
<circle cx="78" cy="156" r="4.6" fill="#cdd3e6"/>
<circle cx="91" cy="156" r="4.6" fill="#cdd3e6"/>
<circle cx="104" cy="156" r="4.6" fill="#cdd3e6"/>
<circle cx="117" cy="156" r="4.6" fill="#cdd3e6"/>
<circle cx="130" cy="156" r="4.6" fill="#cdd3e6"/>
<circle cx="143" cy="156" r="4.6" fill="#cdd3e6"/>
<circle cx="156" cy="156" r="4.6" fill="#cdd3e6"/>
<circle cx="169" cy="156" r="4.6" fill="#cdd3e6"/>
<circle cx="182" cy="156" r="4.6" fill="#cdd3e6"/>
<circle cx="195" cy="156" r="4.6" fill="#cdd3e6"/>
<circle cx="208" cy="156" r="4.6" fill="#cdd3e6"/>
<circle cx="221" cy="156" r="4.6" fill="#cdd3e6"/>
<circle cx="234" cy="156" r="4.6" fill="#cdd3e6"/>
<circle cx="247" cy="156" r="4.6" fill="#cdd3e6"/>
<circle cx="260" cy="156" r="4.6" fill="#cdd3e6"/>
<circle cx="273" cy="156" r="4.6" fill="#cdd3e6"/>
<circle cx="286" cy="156" r="4.6" fill="#cdd3e6"/>
<circle cx="299" cy="156" r="4.6" fill="#cdd3e6"/>
<circle cx="312" cy="156" r="4.6" fill="#cdd3e6"/>
<circle cx="325" cy="156" r="4.6" fill="#cdd3e6"/>
<circle cx="338" cy="156" r="4.6" fill="#cdd3e6"/>
<circle cx="351" cy="156" r="4.6" fill="#cdd3e6"/>
<circle cx="364" cy="156" r="4.6" fill="#cdd3e6"/>
<circle cx="377" cy="156" r="4.6" fill="#cdd3e6"/>
<circle cx="390" cy="156" r="4.6" fill="#cdd3e6"/>
<circle cx="403" cy="156" r="4.6" fill="#cdd3e6"/>
<circle cx="416" cy="156" r="4.6" fill="#cdd3e6"/>
<circle cx="429" cy="156" r="4.6" fill="#cdd3e6"/>
<circle cx="442" cy="156" r="4.6" fill="#cdd3e6"/>
<circle cx="455" cy="156" r="4.6" fill="#cdd3e6"/>
<circle cx="468" cy="156" r="4.6" fill="#cdd3e6"/>
<circle cx="481" cy="156" r="4.6" fill="#cdd3e6"/>
<circle cx="494" cy="156" r="4.6" fill="#cdd3e6"/>
<circle cx="507" cy="156" r="4.6" fill="#cdd3e6"/>
<circle cx="520" cy="156" r="4.6" fill="#cdd3e6"/>
<circle cx="533" cy="156" r="4.6" fill="#cdd3e6"/>
<circle cx="26" cy="169" r="4.6" fill="#cdd3e6"/>
<circle cx="39" cy="169" r="4.6" fill="#cdd3e6"/>
<circle cx="52" cy="169" r="4.6" fill="#cdd3e6"/>
<circle cx="65" cy="169" r="4.6" fill="#cdd3e6"/>
<circle cx="78" cy="169" r="4.6" fill="#cdd3e6"/>
<circle cx="91" cy="169" r="4.6" fill="#cdd3e6"/>
<circle cx="104" cy="169" r="4.6" fill="#cdd3e6"/>
<circle cx="117" cy="169" r="4.6" fill="#cdd3e6"/>
<circle cx="130" cy="169" r="4.6" fill="#cdd3e6"/>
<circle cx="143" cy="169" r="4.6" fill="#cdd3e6"/>
<circle cx="156" cy="169" r="4.6" fill="#cdd3e6"/>
<circle cx="169" cy="169" r="4.6" fill="#cdd3e6"/>
<circle cx="182" cy="169" r="4.6" fill="#cdd3e6"/>
<circle cx="195" cy="169" r="4.6" fill="#cdd3e6"/>
<circle cx="208" cy="169" r="4.6" fill="#cdd3e6"/>
<circle cx="221" cy="169" r="4.6" fill="#cdd3e6"/>
<circle cx="234" cy="169" r="4.6" fill="#cdd3e6"/>
<circle cx="247" cy="169" r="4.6" fill="#cdd3e6"/>
<circle cx="260" cy="169" r="4.6" fill="#cdd3e6"/>
<circle cx="273" cy="169" r="4.6" fill="#cdd3e6"/>
<circle cx="286" cy="169" r="4.6" fill="#cdd3e6"/>
<circle cx="299" cy="169" r="4.6" fill="#cdd3e6"/>
<circle cx="312" cy="169" r="4.6" fill="#cdd3e6"/>
<circle cx="325" cy="169" r="4.6" fill="#cdd3e6"/>
<circle cx="338" cy="169" r="4.6" fill="#cdd3e6"/>
<circle cx="351" cy="169" r="4.6" fill="#cdd3e6"/>
<circle cx="364" cy="169" r="4.6" fill="#cdd3e6"/>
<circle cx="377" cy="169" r="4.6" fill="#cdd3e6"/>
<circle cx="390" cy="169" r="4.6" fill="#cdd3e6"/>
<circle cx="403" cy="169" r="4.6" fill="#cdd3e6"/>
<circle cx="416" cy="169" r="4.6" fill="#cdd3e6"/>
<circle cx="429" cy="169" r="4.6" fill="#cdd3e6"/>
<circle cx="442" cy="169" r="4.6" fill="#cdd3e6"/>
<circle cx="455" cy="169" r="4.6" fill="#cdd3e6"/>
<circle cx="468" cy="169" r="4.6" fill="#cdd3e6"/>
<circle cx="481" cy="169" r="4.6" fill="#cdd3e6"/>
<circle cx="494" cy="169" r="4.6" fill="#cdd3e6"/>
<circle cx="507" cy="169" r="4.6" fill="#cdd3e6"/>
<circle cx="520" cy="169" r="4.6" fill="#cdd3e6"/>
<circle cx="533" cy="169" r="4.6" fill="#cdd3e6"/>
<circle cx="26" cy="182" r="4.6" fill="#cdd3e6"/>
<circle cx="39" cy="182" r="4.6" fill="#cdd3e6"/>
<circle cx="52" cy="182" r="4.6" fill="#cdd3e6"/>
<circle cx="65" cy="182" r="4.6" fill="#cdd3e6"/>
<circle cx="78" cy="182" r="4.6" fill="#cdd3e6"/>
<circle cx="91" cy="182" r="4.6" fill="#cdd3e6"/>
<circle cx="104" cy="182" r="4.6" fill="#cdd3e6"/>
<circle cx="117" cy="182" r="4.6" fill="#cdd3e6"/>
<circle cx="130" cy="182" r="4.6" fill="#cdd3e6"/>
<circle cx="143" cy="182" r="4.6" fill="#cdd3e6"/>
<circle cx="156" cy="182" r="4.6" fill="#cdd3e6"/>
<circle cx="169" cy="182" r="4.6" fill="#cdd3e6"/>
<circle cx="182" cy="182" r="4.6" fill="#cdd3e6"/>
<circle cx="195" cy="182" r="4.6" fill="#cdd3e6"/>
<circle cx="208" cy="182" r="4.6" fill="#cdd3e6"/>
<circle cx="221" cy="182" r="4.6" fill="#cdd3e6"/>
<circle cx="234" cy="182" r="4.6" fill="#cdd3e6"/>
<circle cx="247" cy="182" r="4.6" fill="#cdd3e6"/>
<circle cx="260" cy="182" r="4.6" fill="#cdd3e6"/>
<circle cx="273" cy="182" r="4.6" fill="#cdd3e6"/>
<circle cx="286" cy="182" r="4.6" fill="#cdd3e6"/>
<circle cx="299" cy="182" r="4.6" fill="#cdd3e6"/>
<circle cx="312" cy="182" r="4.6" fill="#cdd3e6"/>
<circle cx="325" cy="182" r="4.6" fill="#cdd3e6"/>
<circle cx="338" cy="182" r="4.6" fill="#cdd3e6"/>
<circle cx="351" cy="182" r="4.6" fill="#cdd3e6"/>
<circle cx="364" cy="182" r="4.6" fill="#cdd3e6"/>
<circle cx="377" cy="182" r="4.6" fill="#cdd3e6"/>
<circle cx="390" cy="182" r="4.6" fill="#cdd3e6"/>
<circle cx="403" cy="182" r="4.6" fill="#cdd3e6"/>
<circle cx="416" cy="182" r="4.6" fill="#cdd3e6"/>
<circle cx="429" cy="182" r="4.6" fill="#cdd3e6"/>
<circle cx="442" cy="182" r="4.6" fill="#cdd3e6"/>
<circle cx="455" cy="182" r="4.6" fill="#cdd3e6"/>
<circle cx="468" cy="182" r="4.6" fill="#cdd3e6"/>
<circle cx="481" cy="182" r="4.6" fill="#cdd3e6"/>
<circle cx="494" cy="182" r="4.6" fill="#cdd3e6"/>
<circle cx="507" cy="182" r="4.6" fill="#cdd3e6"/>
<circle cx="520" cy="182" r="4.6" fill="#cdd3e6"/>
<circle cx="533" cy="182" r="4.6" fill="#cdd3e6"/>
<circle cx="26" cy="195" r="4.6" fill="#cdd3e6"/>
<circle cx="39" cy="195" r="4.6" fill="#cdd3e6"/>
<circle cx="52" cy="195" r="4.6" fill="#cdd3e6"/>
<circle cx="65" cy="195" r="4.6" fill="#cdd3e6"/>
<circle cx="78" cy="195" r="4.6" fill="#cdd3e6"/>
<circle cx="91" cy="195" r="4.6" fill="#cdd3e6"/>
<circle cx="104" cy="195" r="4.6" fill="#cdd3e6"/>
<circle cx="117" cy="195" r="4.6" fill="#cdd3e6"/>
<circle cx="130" cy="195" r="4.6" fill="#cdd3e6"/>
<circle cx="143" cy="195" r="4.6" fill="#cdd3e6"/>
<circle cx="156" cy="195" r="4.6" fill="#cdd3e6"/>
<circle cx="169" cy="195" r="4.6" fill="#cdd3e6"/>
<circle cx="182" cy="195" r="4.6" fill="#cdd3e6"/>
<circle cx="195" cy="195" r="4.6" fill="#cdd3e6"/>
<circle cx="208" cy="195" r="4.6" fill="#cdd3e6"/>
<circle cx="221" cy="195" r="4.6" fill="#cdd3e6"/>
<circle cx="234" cy="195" r="4.6" fill="#cdd3e6"/>
<circle cx="247" cy="195" r="4.6" fill="#cdd3e6"/>
<circle cx="260" cy="195" r="4.6" fill="#cdd3e6"/>
<circle cx="273" cy="195" r="4.6" fill="#cdd3e6"/>
<circle cx="286" cy="195" r="4.6" fill="#cdd3e6"/>
<circle cx="299" cy="195" r="4.6" fill="#cdd3e6"/>
<circle cx="312" cy="195" r="4.6" fill="#cdd3e6"/>
<circle cx="325" cy="195" r="4.6" fill="#cdd3e6"/>
<circle cx="338" cy="195" r="4.6" fill="#cdd3e6"/>
<circle cx="351" cy="195" r="4.6" fill="#cdd3e6"/>
<circle cx="364" cy="195" r="4.6" fill="#cdd3e6"/>
<circle cx="377" cy="195" r="4.6" fill="#cdd3e6"/>
<circle cx="390" cy="195" r="4.6" fill="#cdd3e6"/>
<circle cx="403" cy="195" r="4.6" fill="#cdd3e6"/>
<circle cx="416" cy="195" r="4.6" fill="#cdd3e6"/>
<circle cx="429" cy="195" r="4.6" fill="#cdd3e6"/>
<circle cx="442" cy="195" r="4.6" fill="#cdd3e6"/>
<circle cx="455" cy="195" r="4.6" fill="#cdd3e6"/>
<circle cx="468" cy="195" r="4.6" fill="#cdd3e6"/>
<circle cx="481" cy="195" r="4.6" fill="#cdd3e6"/>
<circle cx="494" cy="195" r="4.6" fill="#cdd3e6"/>
<circle cx="507" cy="195" r="4.6" fill="#cdd3e6"/>
<circle cx="520" cy="195" r="4.6" fill="#cdd3e6"/>
<circle cx="533" cy="195" r="4.6" fill="#cdd3e6"/>
<circle cx="26" cy="208" r="4.6" fill="#cdd3e6"/>
<circle cx="39" cy="208" r="4.6" fill="#cdd3e6"/>
<circle cx="52" cy="208" r="4.6" fill="#cdd3e6"/>
<circle cx="65" cy="208" r="4.6" fill="#cdd3e6"/>
<circle cx="78" cy="208" r="4.6" fill="#cdd3e6"/>
<circle cx="91" cy="208" r="4.6" fill="#cdd3e6"/>
<circle cx="104" cy="208" r="4.6" fill="#cdd3e6"/>
<circle cx="117" cy="208" r="4.6" fill="#cdd3e6"/>
<circle cx="130" cy="208" r="4.6" fill="#cdd3e6"/>
<circle cx="143" cy="208" r="4.6" fill="#cdd3e6"/>
<circle cx="156" cy="208" r="4.6" fill="#cdd3e6"/>
<circle cx="169" cy="208" r="4.6" fill="#cdd3e6"/>
<circle cx="182" cy="208" r="4.6" fill="#cdd3e6"/>
<circle cx="195" cy="208" r="4.6" fill="#cdd3e6"/>
<circle cx="208" cy="208" r="4.6" fill="#cdd3e6"/>
<circle cx="221" cy="208" r="4.6" fill="#cdd3e6"/>
<circle cx="234" cy="208" r="4.6" fill="#cdd3e6"/>
<circle cx="247" cy="208" r="4.6" fill="#cdd3e6"/>
<circle cx="260" cy="208" r="4.6" fill="#cdd3e6"/>
<circle cx="273" cy="208" r="4.6" fill="#cdd3e6"/>
<circle cx="286" cy="208" r="4.6" fill="#cdd3e6"/>
<circle cx="299" cy="208" r="4.6" fill="#cdd3e6"/>
<circle cx="312" cy="208" r="4.6" fill="#cdd3e6"/>
<circle cx="325" cy="208" r="4.6" fill="#cdd3e6"/>
<circle cx="338" cy="208" r="4.6" fill="#cdd3e6"/>
<circle cx="351" cy="208" r="4.6" fill="#cdd3e6"/>
<circle cx="364" cy="208" r="4.6" fill="#cdd3e6"/>
<circle cx="377" cy="208" r="4.6" fill="#cdd3e6"/>
<circle cx="390" cy="208" r="4.6" fill="#cdd3e6"/>
<circle cx="403" cy="208" r="4.6" fill="#cdd3e6"/>
<circle cx="416" cy="208" r="4.6" fill="#cdd3e6"/>
<circle cx="429" cy="208" r="4.6" fill="#cdd3e6"/>
<circle cx="442" cy="208" r="4.6" fill="#cdd3e6"/>
<circle cx="455" cy="208" r="4.6" fill="#cdd3e6"/>
<circle cx="468" cy="208" r="4.6" fill="#cdd3e6"/>
<circle cx="481" cy="208" r="4.6" fill="#cdd3e6"/>
<circle cx="494" cy="208" r="4.6" fill="#cdd3e6"/>
<circle cx="507" cy="208" r="4.6" fill="#cdd3e6"/>
<circle cx="520" cy="208" r="4.6" fill="#cdd3e6"/>
<circle cx="533" cy="208" r="4.6" fill="#cdd3e6"/>
<circle cx="26" cy="221" r="4.6" fill="#cdd3e6"/>
<circle cx="39" cy="221" r="4.6" fill="#cdd3e6"/>
<circle cx="52" cy="221" r="4.6" fill="#cdd3e6"/>
<circle cx="65" cy="221" r="4.6" fill="#cdd3e6"/>
<circle cx="78" cy="221" r="4.6" fill="#cdd3e6"/>
<circle cx="91" cy="221" r="4.6" fill="#cdd3e6"/>
<circle cx="104" cy="221" r="4.6" fill="#cdd3e6"/>
<circle cx="117" cy="221" r="4.6" fill="#cdd3e6"/>
<circle cx="130" cy="221" r="4.6" fill="#cdd3e6"/>
<circle cx="143" cy="221" r="4.6" fill="#cdd3e6"/>
<circle cx="156" cy="221" r="4.6" fill="#cdd3e6"/>
<circle cx="169" cy="221" r="4.6" fill="#cdd3e6"/>
<circle cx="182" cy="221" r="4.6" fill="#cdd3e6"/>
<circle cx="195" cy="221" r="4.6" fill="#cdd3e6"/>
<circle cx="208" cy="221" r="4.6" fill="#cdd3e6"/>
<circle cx="221" cy="221" r="4.6" fill="#cdd3e6"/>
<circle cx="234" cy="221" r="4.6" fill="#cdd3e6"/>
<circle cx="247" cy="221" r="4.6" fill="#cdd3e6"/>
<circle cx="260" cy="221" r="4.6" fill="#cdd3e6"/>
<circle cx="273" cy="221" r="4.6" fill="#cdd3e6"/>
<circle cx="286" cy="221" r="4.6" fill="#cdd3e6"/>
<circle cx="299" cy="221" r="4.6" fill="#cdd3e6"/>
<circle cx="312" cy="221" r="4.6" fill="#cdd3e6"/>
<circle cx="325" cy="221" r="4.6" fill="#cdd3e6"/>
<circle cx="338" cy="221" r="4.6" fill="#cdd3e6"/>
<circle cx="351" cy="221" r="4.6" fill="#cdd3e6"/>
<circle cx="364" cy="221" r="4.6" fill="#cdd3e6"/>
<circle cx="377" cy="221" r="4.6" fill="#cdd3e6"/>
<circle cx="390" cy="221" r="4.6" fill="#cdd3e6"/>
<circle cx="403" cy="221" r="4.6" fill="#cdd3e6"/>
<circle cx="416" cy="221" r="4.6" fill="#cdd3e6"/>
<circle cx="429" cy="221" r="4.6" fill="#cdd3e6"/>
<circle cx="442" cy="221" r="4.6" fill="#cdd3e6"/>
<circle cx="455" cy="221" r="4.6" fill="#cdd3e6"/>
<circle cx="468" cy="221" r="4.6" fill="#cdd3e6"/>
<circle cx="481" cy="221" r="4.6" fill="#cdd3e6"/>
<circle cx="494" cy="221" r="4.6" fill="#cdd3e6"/>
<circle cx="507" cy="221" r="4.6" fill="#cdd3e6"/>
<circle cx="520" cy="221" r="4.6" fill="#cdd3e6"/>
<circle cx="533" cy="221" r="4.6" fill="#cdd3e6"/>
<circle cx="26" cy="234" r="4.6" fill="#cdd3e6"/>
<circle cx="39" cy="234" r="4.6" fill="#cdd3e6"/>
<circle cx="52" cy="234" r="4.6" fill="#cdd3e6"/>
<circle cx="65" cy="234" r="4.6" fill="#cdd3e6"/>
<circle cx="78" cy="234" r="4.6" fill="#cdd3e6"/>
<circle cx="91" cy="234" r="4.6" fill="#cdd3e6"/>
<circle cx="104" cy="234" r="4.6" fill="#cdd3e6"/>
<circle cx="117" cy="234" r="4.6" fill="#cdd3e6"/>
<circle cx="130" cy="234" r="4.6" fill="#cdd3e6"/>
<circle cx="143" cy="234" r="4.6" fill="#cdd3e6"/>
<circle cx="156" cy="234" r="4.6" fill="#cdd3e6"/>
<circle cx="169" cy="234" r="4.6" fill="#cdd3e6"/>
<circle cx="182" cy="234" r="4.6" fill="#cdd3e6"/>
<circle cx="195" cy="234" r="4.6" fill="#cdd3e6"/>
<circle cx="208" cy="234" r="4.6" fill="#cdd3e6"/>
<circle cx="221" cy="234" r="4.6" fill="#cdd3e6"/>
<circle cx="234" cy="234" r="4.6" fill="#cdd3e6"/>
<circle cx="247" cy="234" r="4.6" fill="#cdd3e6"/>
<circle cx="260" cy="234" r="4.6" fill="#cdd3e6"/>
<circle cx="273" cy="234" r="4.6" fill="#cdd3e6"/>
<circle cx="286" cy="234" r="4.6" fill="#cdd3e6"/>
<circle cx="299" cy="234" r="4.6" fill="#cdd3e6"/>
<circle cx="312" cy="234" r="4.6" fill="#cdd3e6"/>
<circle cx="325" cy="234" r="4.6" fill="#cdd3e6"/>
<circle cx="338" cy="234" r="4.6" fill="#cdd3e6"/>
<circle cx="351" cy="234" r="4.6" fill="#cdd3e6"/>
<circle cx="364" cy="234" r="4.6" fill="#cdd3e6"/>
<circle cx="377" cy="234" r="4.6" fill="#cdd3e6"/>
<circle cx="390" cy="234" r="4.6" fill="#cdd3e6"/>
<circle cx="403" cy="234" r="4.6" fill="#cdd3e6"/>
<circle cx="416" cy="234" r="4.6" fill="#cdd3e6"/>
<circle cx="429" cy="234" r="4.6" fill="#cdd3e6"/>
<circle cx="442" cy="234" r="4.6" fill="#cdd3e6"/>
<circle cx="455" cy="234" r="4.6" fill="#cdd3e6"/>
<circle cx="468" cy="234" r="4.6" fill="#cdd3e6"/>
<circle cx="481" cy="234" r="4.6" fill="#cdd3e6"/>
<circle cx="494" cy="234" r="4.6" fill="#cdd3e6"/>
<circle cx="507" cy="234" r="4.6" fill="#cdd3e6"/>
<circle cx="520" cy="234" r="4.6" fill="#cdd3e6"/>
<circle cx="533" cy="234" r="4.6" fill="#cdd3e6"/>
<circle cx="26" cy="247" r="4.6" fill="#cdd3e6"/>
<circle cx="39" cy="247" r="4.6" fill="#cdd3e6"/>
<circle cx="52" cy="247" r="4.6" fill="#cdd3e6"/>
<circle cx="65" cy="247" r="4.6" fill="#cdd3e6"/>
<circle cx="78" cy="247" r="4.6" fill="#cdd3e6"/>
<circle cx="91" cy="247" r="4.6" fill="#cdd3e6"/>
<circle cx="104" cy="247" r="4.6" fill="#cdd3e6"/>
<circle cx="117" cy="247" r="4.6" fill="#cdd3e6"/>
<circle cx="130" cy="247" r="4.6" fill="#cdd3e6"/>
<circle cx="143" cy="247" r="4.6" fill="#cdd3e6"/>
<circle cx="156" cy="247" r="4.6" fill="#cdd3e6"/>
<circle cx="169" cy="247" r="4.6" fill="#cdd3e6"/>
<circle cx="182" cy="247" r="4.6" fill="#cdd3e6"/>
<circle cx="195" cy="247" r="4.6" fill="#cdd3e6"/>
<circle cx="208" cy="247" r="4.6" fill="#cdd3e6"/>
<circle cx="221" cy="247" r="4.6" fill="#cdd3e6"/>
<circle cx="234" cy="247" r="4.6" fill="#cdd3e6"/>
<circle cx="247" cy="247" r="4.6" fill="#cdd3e6"/>
<circle cx="260" cy="247" r="4.6" fill="#cdd3e6"/>
<circle cx="273" cy="247" r="4.6" fill="#cdd3e6"/>
<circle cx="286" cy="247" r="4.6" fill="#cdd3e6"/>
<circle cx="299" cy="247" r="4.6" fill="#cdd3e6"/>
<circle cx="312" cy="247" r="4.6" fill="#cdd3e6"/>
<circle cx="325" cy="247" r="4.6" fill="#cdd3e6"/>
<circle cx="338" cy="247" r="4.6" fill="#cdd3e6"/>
<circle cx="351" cy="247" r="4.6" fill="#cdd3e6"/>
<circle cx="364" cy="247" r="4.6" fill="#cdd3e6"/>
<circle cx="377" cy="247" r="4.6" fill="#cdd3e6"/>
<circle cx="390" cy="247" r="4.6" fill="#cdd3e6"/>
<circle cx="403" cy="247" r="4.6" fill="#cdd3e6"/>
<circle cx="416" cy="247" r="4.6" fill="#cdd3e6"/>
<circle cx="429" cy="247" r="4.6" fill="#cdd3e6"/>
<circle cx="442" cy="247" r="4.6" fill="#cdd3e6"/>
<circle cx="455" cy="247" r="4.6" fill="#cdd3e6"/>
<circle cx="468" cy="247" r="4.6" fill="#cdd3e6"/>
<circle cx="481" cy="247" r="4.6" fill="#cdd3e6"/>
<circle cx="494" cy="247" r="4.6" fill="#cdd3e6"/>
<circle cx="507" cy="247" r="4.6" fill="#cdd3e6"/>
<circle cx="520" cy="247" r="4.6" fill="#cdd3e6"/>
<circle cx="533" cy="247" r="4.6" fill="#cdd3e6"/>
<circle cx="26" cy="260" r="4.6" fill="#cdd3e6"/>
<circle cx="39" cy="260" r="4.6" fill="#cdd3e6"/>
<circle cx="52" cy="260" r="4.6" fill="#cdd3e6"/>
<circle cx="65" cy="260" r="4.6" fill="#cdd3e6"/>
<circle cx="78" cy="260" r="4.6" fill="#cdd3e6"/>
<circle cx="91" cy="260" r="4.6" fill="#cdd3e6"/>
<circle cx="104" cy="260" r="4.6" fill="#cdd3e6"/>
<circle cx="117" cy="260" r="4.6" fill="#cdd3e6"/>
<circle cx="130" cy="260" r="4.6" fill="#cdd3e6"/>
<circle cx="143" cy="260" r="4.6" fill="#cdd3e6"/>
<circle cx="156" cy="260" r="4.6" fill="#cdd3e6"/>
<circle cx="169" cy="260" r="4.6" fill="#cdd3e6"/>
<circle cx="182" cy="260" r="4.6" fill="#cdd3e6"/>
<circle cx="195" cy="260" r="4.6" fill="#cdd3e6"/>
<circle cx="208" cy="260" r="4.6" fill="#cdd3e6"/>
<circle cx="221" cy="260" r="4.6" fill="#cdd3e6"/>
<circle cx="234" cy="260" r="4.6" fill="#cdd3e6"/>
<circle cx="247" cy="260" r="4.6" fill="#cdd3e6"/>
<circle cx="260" cy="260" r="4.6" fill="#cdd3e6"/>
<circle cx="273" cy="260" r="4.6" fill="#cdd3e6"/>
<circle cx="286" cy="260" r="4.6" fill="#cdd3e6"/>
<circle cx="299" cy="260" r="4.6" fill="#cdd3e6"/>
<circle cx="312" cy="260" r="4.6" fill="#cdd3e6"/>
<circle cx="325" cy="260" r="4.6" fill="#cdd3e6"/>
<circle cx="338" cy="260" r="4.6" fill="#cdd3e6"/>
<circle cx="351" cy="260" r="4.6" fill="#cdd3e6"/>
<circle cx="364" cy="260" r="4.6" fill="#cdd3e6"/>
<circle cx="377" cy="260" r="4.6" fill="#cdd3e6"/>
<circle cx="390" cy="260" r="4.6" fill="#cdd3e6"/>
<circle cx="403" cy="260" r="4.6" fill="#cdd3e6"/>
<circle cx="416" cy="260" r="4.6" fill="#cdd3e6"/>
<circle cx="429" cy="260" r="4.6" fill="#cdd3e6"/>
<circle cx="442" cy="260" r="4.6" fill="#cdd3e6"/>
<circle cx="455" cy="260" r="4.6" fill="#cdd3e6"/>
<circle cx="468" cy="260" r="4.6" fill="#cdd3e6"/>
<circle cx="481" cy="260" r="4.6" fill="#cdd3e6"/>
<circle cx="494" cy="260" r="4.6" fill="#cdd3e6"/>
<circle cx="507" cy="260" r="4.6" fill="#cdd3e6"/>
<circle cx="520" cy="260" r="4.6" fill="#cdd3e6"/>
<circle cx="533" cy="260" r="4.6" fill="#cdd3e6"/>
<circle cx="26" cy="273" r="4.6" fill="#cdd3e6"/>
<circle cx="39" cy="273" r="4.6" fill="#cdd3e6"/>
<circle cx="52" cy="273" r="4.6" fill="#cdd3e6"/>
<circle cx="65" cy="273" r="4.6" fill="#cdd3e6"/>
<circle cx="78" cy="273" r="4.6" fill="#cdd3e6"/>
<circle cx="91" cy="273" r="4.6" fill="#cdd3e6"/>
<circle cx="104" cy="273" r="4.6" fill="#cdd3e6"/>
<circle cx="117" cy="273" r="4.6" fill="#cdd3e6"/>
<circle cx="130" cy="273" r="4.6" fill="#cdd3e6"/>
<circle cx="143" cy="273" r="4.6" fill="#cdd3e6"/>
<circle cx="156" cy="273" r="4.6" fill="#cdd3e6"/>
<circle cx="169" cy="273" r="4.6" fill="#cdd3e6"/>
<circle cx="182" cy="273" r="4.6" fill="#cdd3e6"/>
<circle cx="195" cy="273" r="4.6" fill="#cdd3e6"/>
<circle cx="208" cy="273" r="4.6" fill="#cdd3e6"/>
<circle cx="221" cy="273" r="4.6" fill="#cdd3e6"/>
<circle cx="234" cy="273" r="4.6" fill="#cdd3e6"/>
<circle cx="247" cy="273" r="4.6" fill="#cdd3e6"/>
<circle cx="260" cy="273" r="4.6" fill="#cdd3e6"/>
<circle cx="273" cy="273" r="4.6" fill="#cdd3e6"/>
<circle cx="286" cy="273" r="4.6" fill="#cdd3e6"/>
<circle cx="299" cy="273" r="4.6" fill="#cdd3e6"/>
<circle cx="312" cy="273" r="4.6" fill="#cdd3e6"/>
<circle cx="325" cy="273" r="4.6" fill="#cdd3e6"/>
<circle cx="338" cy="273" r="4.6" fill="#cdd3e6"/>
<circle cx="351" cy="273" r="4.6" fill="#cdd3e6"/>
<circle cx="364" cy="273" r="4.6" fill="#cdd3e6"/>
<circle cx="377" cy="273" r="4.6" fill="#cdd3e6"/>
<circle cx="390" cy="273" r="4.6" fill="#cdd3e6"/>
<circle cx="403" cy="273" r="4.6" fill="#cdd3e6"/>
<circle cx="416" cy="273" r="4.6" fill="#cdd3e6"/>
<circle cx="429" cy="273" r="4.6" fill="#cdd3e6"/>
<circle cx="442" cy="273" r="4.6" fill="#cdd3e6"/>
<circle cx="455" cy="273" r="4.6" fill="#cdd3e6"/>
<circle cx="468" cy="273" r="4.6" fill="#cdd3e6"/>
<circle cx="481" cy="273" r="4.6" fill="#cdd3e6"/>
<circle cx="494" cy="273" r="4.6" fill="#cdd3e6"/>
<circle cx="507" cy="273" r="4.6" fill="#cdd3e6"/>
<circle cx="520" cy="273" r="4.6" fill="#cdd3e6"/>
<circle cx="533" cy="273" r="4.6" fill="#cdd3e6"/>
<circle cx="26" cy="286" r="4.6" fill="#cdd3e6"/>
<circle cx="39" cy="286" r="4.6" fill="#cdd3e6"/>
<circle cx="52" cy="286" r="4.6" fill="#cdd3e6"/>
<circle cx="65" cy="286" r="4.6" fill="#cdd3e6"/>
<circle cx="78" cy="286" r="4.6" fill="#cdd3e6"/>
<circle cx="91" cy="286" r="4.6" fill="#cdd3e6"/>
<circle cx="104" cy="286" r="4.6" fill="#cdd3e6"/>
<circle cx="117" cy="286" r="4.6" fill="#cdd3e6"/>
<circle cx="130" cy="286" r="4.6" fill="#cdd3e6"/>
<circle cx="143" cy="286" r="4.6" fill="#cdd3e6"/>
<circle cx="156" cy="286" r="4.6" fill="#cdd3e6"/>
<circle cx="169" cy="286" r="4.6" fill="#cdd3e6"/>
<circle cx="182" cy="286" r="4.6" fill="#cdd3e6"/>
<circle cx="195" cy="286" r="4.6" fill="#cdd3e6"/>
<circle cx="208" cy="286" r="4.6" fill="#cdd3e6"/>
<circle cx="221" cy="286" r="4.6" fill="#cdd3e6"/>
<circle cx="234" cy="286" r="4.6" fill="#cdd3e6"/>
<circle cx="247" cy="286" r="4.6" fill="#cdd3e6"/>
<circle cx="260" cy="286" r="4.6" fill="#cdd3e6"/>
<circle cx="273" cy="286" r="4.6" fill="#cdd3e6"/>
<circle cx="286" cy="286" r="4.6" fill="#cdd3e6"/>
<circle cx="299" cy="286" r="4.6" fill="#cdd3e6"/>
<circle cx="312" cy="286" r="4.6" fill="#cdd3e6"/>
<circle cx="325" cy="286" r="4.6" fill="#cdd3e6"/>
<circle cx="338" cy="286" r="4.6" fill="#cdd3e6"/>
<circle cx="351" cy="286" r="4.6" fill="#cdd3e6"/>
<circle cx="364" cy="286" r="4.6" fill="#cdd3e6"/>
<circle cx="377" cy="286" r="4.6" fill="#cdd3e6"/>
<circle cx="390" cy="286" r="4.6" fill="#cdd3e6"/>
<circle cx="403" cy="286" r="4.6" fill="#cdd3e6"/>
<circle cx="416" cy="286" r="4.6" fill="#cdd3e6"/>
<circle cx="429" cy="286" r="4.6" fill="#cdd3e6"/>
<circle cx="442" cy="286" r="4.6" fill="#cdd3e6"/>
<circle cx="455" cy="286" r="4.6" fill="#cdd3e6"/>
<circle cx="468" cy="286" r="4.6" fill="#cdd3e6"/>
<circle cx="481" cy="286" r="4.6" fill="#cdd3e6"/>
<circle cx="494" cy="286" r="4.6" fill="#cdd3e6"/>
<circle cx="507" cy="286" r="4.6" fill="#cdd3e6"/>
<circle cx="520" cy="286" r="4.6" fill="#cdd3e6"/>
<circle cx="533" cy="286" r="4.6" fill="#cdd3e6"/>
<circle cx="26" cy="299" r="4.6" fill="#cdd3e6"/>
<circle cx="39" cy="299" r="4.6" fill="#cdd3e6"/>
<circle cx="52" cy="299" r="4.6" fill="#cdd3e6"/>
<circle cx="65" cy="299" r="4.6" fill="#cdd3e6"/>
<circle cx="78" cy="299" r="4.6" fill="#cdd3e6"/>
<circle cx="91" cy="299" r="4.6" fill="#cdd3e6"/>
<circle cx="104" cy="299" r="4.6" fill="#cdd3e6"/>
<circle cx="117" cy="299" r="4.6" fill="#cdd3e6"/>
<circle cx="130" cy="299" r="4.6" fill="#cdd3e6"/>
<circle cx="143" cy="299" r="4.6" fill="#cdd3e6"/>
<circle cx="156" cy="299" r="4.6" fill="#cdd3e6"/>
<circle cx="169" cy="299" r="4.6" fill="#cdd3e6"/>
<circle cx="182" cy="299" r="4.6" fill="#cdd3e6"/>
<circle cx="195" cy="299" r="4.6" fill="#cdd3e6"/>
<circle cx="208" cy="299" r="4.6" fill="#cdd3e6"/>
<circle cx="221" cy="299" r="4.6" fill="#cdd3e6"/>
<circle cx="234" cy="299" r="4.6" fill="#cdd3e6"/>
<circle cx="247" cy="299" r="4.6" fill="#cdd3e6"/>
<circle cx="260" cy="299" r="4.6" fill="#cdd3e6"/>
<circle cx="273" cy="299" r="4.6" fill="#cdd3e6"/>
<circle cx="286" cy="299" r="4.6" fill="#cdd3e6"/>
<circle cx="299" cy="299" r="4.6" fill="#cdd3e6"/>
<circle cx="312" cy="299" r="4.6" fill="#cdd3e6"/>
<circle cx="325" cy="299" r="4.6" fill="#cdd3e6"/>
<circle cx="338" cy="299" r="4.6" fill="#cdd3e6"/>
<circle cx="351" cy="299" r="4.6" fill="#cdd3e6"/>
<circle cx="364" cy="299" r="4.6" fill="#cdd3e6"/>
<circle cx="377" cy="299" r="4.6" fill="#cdd3e6"/>
<circle cx="390" cy="299" r="4.6" fill="#cdd3e6"/>
<circle cx="403" cy="299" r="4.6" fill="#cdd3e6"/>
<circle cx="416" cy="299" r="4.6" fill="#cdd3e6"/>
<circle cx="429" cy="299" r="4.6" fill="#cdd3e6"/>
<circle cx="442" cy="299" r="4.6" fill="#cdd3e6"/>
<circle cx="455" cy="299" r="4.6" fill="#cdd3e6"/>
<circle cx="468" cy="299" r="4.6" fill="#cdd3e6"/>
<circle cx="481" cy="299" r="4.6" fill="#cdd3e6"/>
<circle cx="494" cy="299" r="4.6" fill="#cdd3e6"/>
<circle cx="507" cy="299" r="4.6" fill="#cdd3e6"/>
<circle cx="520" cy="299" r="4.6" fill="#cdd3e6"/>
<circle cx="533" cy="299" r="4.6" fill="#cdd3e6"/>
<circle cx="26" cy="312" r="4.6" fill="#cdd3e6"/>
<circle cx="39" cy="312" r="4.6" fill="#cdd3e6"/>
<circle cx="52" cy="312" r="4.6" fill="#cdd3e6"/>
<circle cx="65" cy="312" r="4.6" fill="#cdd3e6"/>
<circle cx="78" cy="312" r="4.6" fill="#cdd3e6"/>
<circle cx="91" cy="312" r="4.6" fill="#cdd3e6"/>
<circle cx="104" cy="312" r="4.6" fill="#cdd3e6"/>
<circle cx="117" cy="312" r="4.6" fill="#cdd3e6"/>
<circle cx="130" cy="312" r="4.6" fill="#cdd3e6"/>
<circle cx="143" cy="312" r="4.6" fill="#cdd3e6"/>
<circle cx="156" cy="312" r="4.6" fill="#cdd3e6"/>
<circle cx="169" cy="312" r="4.6" fill="#cdd3e6"/>
<circle cx="182" cy="312" r="4.6" fill="#cdd3e6"/>
<circle cx="195" cy="312" r="4.6" fill="#cdd3e6"/>
<circle cx="208" cy="312" r="4.6" fill="#cdd3e6"/>
<circle cx="221" cy="312" r="4.6" fill="#cdd3e6"/>
<circle cx="234" cy="312" r="4.6" fill="#cdd3e6"/>
<circle cx="247" cy="312" r="4.6" fill="#cdd3e6"/>
<circle cx="260" cy="312" r="4.6" fill="#cdd3e6"/>
<circle cx="273" cy="312" r="4.6" fill="#cdd3e6"/>
<circle cx="286" cy="312" r="4.6" fill="#cdd3e6"/>
<circle cx="299" cy="312" r="4.6" fill="#cdd3e6"/>
<circle cx="312" cy="312" r="4.6" fill="#cdd3e6"/>
<circle cx="325" cy="312" r="4.6" fill="#cdd3e6"/>
<circle cx="338" cy="312" r="4.6" fill="#cdd3e6"/>
<circle cx="351" cy="312" r="4.6" fill="#cdd3e6"/>
<circle cx="364" cy="312" r="4.6" fill="#cdd3e6"/>
<circle cx="377" cy="312" r="4.6" fill="#cdd3e6"/>
<circle cx="390" cy="312" r="4.6" fill="#cdd3e6"/>
<circle cx="403" cy="312" r="4.6" fill="#cdd3e6"/>
<circle cx="416" cy="312" r="4.6" fill="#cdd3e6"/>
<circle cx="429" cy="312" r="4.6" fill="#cdd3e6"/>
<circle cx="442" cy="312" r="4.6" fill="#cdd3e6"/>
<circle cx="455" cy="312" r="4.6" fill="#cdd3e6"/>
<circle cx="468" cy="312" r="4.6" fill="#cdd3e6"/>
<circle cx="481" cy="312" r="4.6" fill="#cdd3e6"/>
<circle cx="494" cy="312" r="4.6" fill="#cdd3e6"/>
<circle cx="507" cy="312" r="4.6" fill="#cdd3e6"/>
<circle cx="520" cy="312" r="4.6" fill="#cdd3e6"/>
<circle cx="533" cy="312" r="4.6" fill="#cdd3e6"/>
<circle cx="26" cy="325" r="4.6" fill="#cdd3e6"/>
<circle cx="39" cy="325" r="4.6" fill="#cdd3e6"/>
<circle cx="52" cy="325" r="4.6" fill="#cdd3e6"/>
<circle cx="65" cy="325" r="4.6" fill="#cdd3e6"/>
<circle cx="78" cy="325" r="4.6" fill="#cdd3e6"/>
<circle cx="91" cy="325" r="4.6" fill="#cdd3e6"/>
<circle cx="104" cy="325" r="4.6" fill="#cdd3e6"/>
<circle cx="117" cy="325" r="4.6" fill="#cdd3e6"/>
<circle cx="130" cy="325" r="4.6" fill="#cdd3e6"/>
<circle cx="143" cy="325" r="4.6" fill="#cdd3e6"/>
<circle cx="156" cy="325" r="4.6" fill="#cdd3e6"/>
<circle cx="169" cy="325" r="4.6" fill="#cdd3e6"/>
<circle cx="182" cy="325" r="4.6" fill="#cdd3e6"/>
<circle cx="195" cy="325" r="4.6" fill="#cdd3e6"/>
<circle cx="208" cy="325" r="4.6" fill="#cdd3e6"/>
<circle cx="221" cy="325" r="4.6" fill="#cdd3e6"/>
<circle cx="234" cy="325" r="4.6" fill="#cdd3e6"/>
<circle cx="247" cy="325" r="4.6" fill="#cdd3e6"/>
<circle cx="260" cy="325" r="4.6" fill="#cdd3e6"/>
<circle cx="273" cy="325" r="4.6" fill="#cdd3e6"/>
<circle cx="286" cy="325" r="4.6" fill="#cdd3e6"/>
<circle cx="299" cy="325" r="4.6" fill="#cdd3e6"/>
<circle cx="312" cy="325" r="4.6" fill="#cdd3e6"/>
<circle cx="325" cy="325" r="4.6" fill="#cdd3e6"/>
<circle cx="338" cy="325" r="4.6" fill="#cdd3e6"/>
<circle cx="351" cy="325" r="4.6" fill="#cdd3e6"/>
<circle cx="364" cy="325" r="4.6" fill="#cdd3e6"/>
<circle cx="377" cy="325" r="4.6" fill="#cdd3e6"/>
<circle cx="390" cy="325" r="4.6" fill="#cdd3e6"/>
<circle cx="403" cy="325" r="4.6" fill="#cdd3e6"/>
<circle cx="416" cy="325" r="4.6" fill="#cdd3e6"/>
<circle cx="429" cy="325" r="4.6" fill="#cdd3e6"/>
<circle cx="442" cy="325" r="4.6" fill="#cdd3e6"/>
<circle cx="455" cy="325" r="4.6" fill="#cdd3e6"/>
<circle cx="468" cy="325" r="4.6" fill="#cdd3e6"/>
<circle cx="481" cy="325" r="4.6" fill="#cdd3e6"/>
<circle cx="494" cy="325" r="4.6" fill="#cdd3e6"/>
<circle cx="507" cy="325" r="4.6" fill="#cdd3e6"/>
<circle cx="520" cy="325" r="4.6" fill="#cdd3e6"/>
<circle cx="533" cy="325" r="4.6" fill="#cdd3e6"/>
<circle cx="26" cy="338" r="4.6" fill="#cdd3e6"/>
<circle cx="39" cy="338" r="4.6" fill="#cdd3e6"/>
<circle cx="52" cy="338" r="4.6" fill="#cdd3e6"/>
<circle cx="65" cy="338" r="4.6" fill="#cdd3e6"/>
<circle cx="78" cy="338" r="4.6" fill="#cdd3e6"/>
<circle cx="91" cy="338" r="4.6" fill="#cdd3e6"/>
<circle cx="104" cy="338" r="4.6" fill="#cdd3e6"/>
<circle cx="117" cy="338" r="4.6" fill="#cdd3e6"/>
<circle cx="130" cy="338" r="4.6" fill="#cdd3e6"/>
<circle cx="143" cy="338" r="4.6" fill="#cdd3e6"/>
<circle cx="156" cy="338" r="4.6" fill="#cdd3e6"/>
<circle cx="169" cy="338" r="4.6" fill="#cdd3e6"/>
<circle cx="182" cy="338" r="4.6" fill="#cdd3e6"/>
<circle cx="195" cy="338" r="4.6" fill="#cdd3e6"/>
<circle cx="208" cy="338" r="4.6" fill="#cdd3e6"/>
<circle cx="221" cy="338" r="4.6" fill="#cdd3e6"/>
<circle cx="234" cy="338" r="4.6" fill="#cdd3e6"/>
<circle cx="247" cy="338" r="4.6" fill="#cdd3e6"/>
<circle cx="260" cy="338" r="4.6" fill="#cdd3e6"/>
<circle cx="273" cy="338" r="4.6" fill="#cdd3e6"/>
<circle cx="286" cy="338" r="4.6" fill="#cdd3e6"/>
<circle cx="299" cy="338" r="4.6" fill="#cdd3e6"/>
<circle cx="312" cy="338" r="4.6" fill="#cdd3e6"/>
<circle cx="325" cy="338" r="4.6" fill="#cdd3e6"/>
<circle cx="338" cy="338" r="4.6" fill="#cdd3e6"/>
<circle cx="351" cy="338" r="4.6" fill="#cdd3e6"/>
<circle cx="364" cy="338" r="4.6" fill="#cdd3e6"/>
<circle cx="377" cy="338" r="4.6" fill="#cdd3e6"/>
<circle cx="390" cy="338" r="4.6" fill="#cdd3e6"/>
<circle cx="403" cy="338" r="4.6" fill="#cdd3e6"/>
<circle cx="416" cy="338" r="4.6" fill="#cdd3e6"/>
<circle cx="429" cy="338" r="4.6" fill="#cdd3e6"/>
<circle cx="442" cy="338" r="4.6" fill="#cdd3e6"/>
<circle cx="455" cy="338" r="4.6" fill="#cdd3e6"/>
<circle cx="468" cy="338" r="4.6" fill="#cdd3e6"/>
<circle cx="481" cy="338" r="4.6" fill="#cdd3e6"/>
<circle cx="494" cy="338" r="4.6" fill="#cdd3e6"/>
<circle cx="507" cy="338" r="4.6" fill="#cdd3e6"/>
<circle cx="520" cy="338" r="4.6" fill="#cdd3e6"/>
<circle cx="533" cy="338" r="4.6" fill="#cdd3e6"/>
<circle cx="30" cy="350" r="6" fill="#e8553a" stroke="#e8553a" stroke-width="1"/>
<text x="42" y="355" font-size="13" fill="#e8553a" text-anchor="start">ill, test positive: 10</text>
<circle cx="210" cy="350" r="6" fill="#b7791f" stroke="#b7791f" stroke-width="1"/>
<text x="222" y="355" font-size="13" fill="#b7791f" text-anchor="start">healthy, test positive: ≈ 50</text>
<circle cx="420" cy="350" r="6" fill="#cdd3e6" stroke="#cdd3e6" stroke-width="1"/>
<text x="432" y="355" font-size="13" fill="#64748b" text-anchor="start">negative: ≈ 940</text>
</g>
</svg>
```

Ignoring the prior $P(D)$ and answering $P(+ \mid D) = 0.99$ is the **base-rate fallacy**. Confusing $P(\text{evidence} \mid \text{innocent})$ with $P(\text{innocent} \mid \text{evidence})$ in court is the same mistake under the name **prosecutor's fallacy**.

**Updating twice.** If a second, independent test is also positive, use $1/6$ as the new prior:

$$\frac{0.99 \times \tfrac16}{0.99 \times \tfrac16 + 0.05 \times \tfrac56} \approx 0.798.$$

Two positives move the probability to about 80%. This "yesterday's posterior is today's prior" step is the heart of Bayesian updating.

A compact form that makes repeated updating easy is **odds**: posterior odds = prior odds × likelihood ratio. Prior odds $1 : 99$; each positive multiplies by $0.99/0.05 = 19.8$, giving $19.8 : 99 = 1 : 5$ (probability 1/6) and then $392.04 : 99$ (probability about 0.798).

## Classic puzzles, solved carefully

**Worked example 6 (Monty Hall).** A car is behind one of three doors. You pick door 1. The host, who knows where the car is, opens a different door with a goat behind it, always choosing at random if he has a choice. Should you switch?

Condition on where the car is. If it is behind door 1 (probability 1/3), switching loses. If it is behind door 2 or 3 (probability 2/3), the host is forced to open the other goat door, and switching wins. **Switching wins with probability 2/3.** The host's action carries information because he is not allowed to reveal the car.

**Worked example 7 (two children).** A family has two children, and at least one is a boy. Probability both are boys?

Equally likely: BB, BG, GB, GG. The condition removes GG, leaving three. **$P = 1/3$**, not 1/2. If instead you are told "the elder is a boy", only BB and BG remain and the answer is 1/2. What exactly you learned matters.

**Worked example 8 (ISI style, Pólya's urn).** An urn has 3 white and 2 black balls. A ball is drawn, then returned with one more of the same colour. Find the probability that the second draw is white, and that the first was white given the second is white.

$P(W_2) = \tfrac35 \cdot \tfrac46 + \tfrac25 \cdot \tfrac36 = \tfrac{12}{30} + \tfrac{6}{30} = \tfrac35$. (The same as the first draw, which is no accident: the draws are exchangeable.) $P(W_1 \mid W_2) = \dfrac{P(W_1 \cap W_2)}{P(W_2)} = \dfrac{12/30}{3/5} =$ **$\dfrac{2}{3}$**.

## First-step analysis

Some problems repeat themselves. Condition on the **first step**, and the unknown appears on both sides of an equation.

**Worked example 9 (CAT and ISI style).** A and B roll a die in turn, A first. Whoever rolls the first six wins. Probability A wins?

Let $p = P(\text{A wins})$. A wins at once with probability $1/6$. Otherwise (5/6) B rolls; B fails with probability 5/6, and then the game restarts with A to roll. So $p = \tfrac16 + \tfrac56 \cdot \tfrac56\,p$, giving $p(1 - \tfrac{25}{36}) = \tfrac16$, **$p = 6/11$**.

The same idea works for expectations, using the **law of total expectation** $E[X] = \sum_i E[X \mid B_i]P(B_i)$.

**Worked example 10 (CMI style).** Toss a fair coin until two heads in a row appear. Expected number of tosses?

Let $E_0$ be the expected number from scratch and $E_1$ the expected number still needed when the last toss was a head. Then

$$E_0 = 1 + \tfrac12 E_1 + \tfrac12 E_0, \qquad E_1 = 1 + \tfrac12 \cdot 0 + \tfrac12 E_0.$$

From the first, $E_0 = 2 + E_1$. Put it into the second: $E_1 = 1 + 1 + \tfrac12 E_1$, so $E_1 = 4$ and **$E_0 = 6$**. (For "head then tail" the answer is 4: a head followed by a head does not waste progress there.)

The answers above, checked exactly:

```python
from fractions import Fraction as F
from itertools import product

prior = F(1, 100)
sens, fpr = F(99, 100), F(5, 100)
post1 = sens * prior / (sens * prior + fpr * (1 - prior))
post2 = sens * post1 / (sens * post1 + fpr * (1 - post1))
print("after one positive:", post1, " after two:", round(float(post2), 3))

stay = switch = F(0)
for car, pick in product(range(3), repeat=2):
    opened = [d for d in range(3) if d != car and d != pick]
    for d in opened:
        other = 3 - pick - d
        stay += F(1, 9) / len(opened) * (pick == car)
        switch += F(1, 9) / len(opened) * (other == car)
print("Monty Hall: stay", stay, " switch", switch)

a, b, c = F(1, 2), F(-1, 2), F(1)   # E0/2 - E1/2 = 1
d, e, f = F(-1, 2), F(1), F(1)      # -E0/2 + E1 = 1
det = a * e - b * d
print("HH: E0 =", (c * e - b * f) / det, " E1 =", (a * f - c * d) / det)
print("A wins the dice game:", F(1, 6) / (1 - F(25, 36)))
```

Output: `after one positive: 1/6  after two: 0.798`, `Monty Hall: stay 1/3  switch 2/3`, `HH: E0 = 6  E1 = 4`, `A wins the dice game: 6/11`.

## Shortcuts and traps

- **Write down what is given as $P(\cdot \mid \cdot)$ before calculating.** Most errors are a swapped condition: $P(A \mid B)$ read as $P(B \mid A)$.
- **Natural frequencies** (imagine 1,000 or 10,000 people) make Bayes questions almost mechanical and are faster than the formula in the exam hall.
- **Tree: multiply along, add across.** The posterior of a branch is its path product divided by the total of all paths ending in the evidence.
- **Mutually exclusive events with positive probability are never independent.**
- **Pairwise independent does not mean mutually independent.**
- **"At least one" conditions shrink the space less than you think** (two-children problem).
- **Without replacement, later draws are still exchangeable**: the probability that the $k$-th card is an ace is $4/52$ for every $k$.
- **First-step analysis** for "who wins first" and "expected time until" questions: condition on the first move and solve the equation.
- **$P(A \mid B) + P(A \mid B^c)$ need not be 1.** Only $P(A \mid B) + P(A^c \mid B) = 1$.

## Test yourself

<details><summary>1. A bag has 4 red and 6 blue balls. Two are drawn without replacement. Given that at least one is red, what is the probability that both are red?</summary>

$P(\text{both red}) = \binom42/\binom{10}2 = 6/45$. $P(\text{at least one red}) = 1 - \binom62/\binom{10}2 = 1 - 15/45 = 30/45$. Answer: $6/30 = 1/5$.
</details>

<details><summary>2. If P(A) = 0.5, P(B) = 0.4 and P(A or B) = 0.7, are A and B independent?</summary>

$P(A \cap B) = 0.5 + 0.4 - 0.7 = 0.2 = 0.5 \times 0.4$. Yes, independent.
</details>

<details><summary>3. Box 1 has 2 gold coins, box 2 has 1 gold and 1 silver, box 3 has 2 silver. A box is picked at random and a coin drawn from it is gold. What is the probability that the other coin in that box is gold?</summary>

$P(\text{gold}) = \tfrac13(1) + \tfrac13(\tfrac12) + 0 = \tfrac12$. The other coin is gold only for box 1: $\dfrac{1/3}{1/2} = \dfrac23$. (Bertrand's box paradox; the tempting answer 1/2 is wrong.)
</details>

<details><summary>4. 60 percent of a class are girls. 30 percent of girls and 20 percent of boys chose statistics. A student who chose statistics is picked. Probability the student is a girl?</summary>

$\dfrac{0.6 \times 0.3}{0.6 \times 0.3 + 0.4 \times 0.2} = \dfrac{0.18}{0.26} = \dfrac{9}{13} \approx 0.692$.
</details>

<details><summary>5. A spam filter flags 95 percent of spam and 2 percent of genuine mail. 30 percent of mail is spam. What fraction of flagged mail is genuine?</summary>

Flagged spam $0.3 \times 0.95 = 0.285$; flagged genuine $0.7 \times 0.02 = 0.014$. Genuine among flagged: $0.014/0.299 \approx 0.047$.
</details>

<details><summary>6. A fair coin is tossed until the pattern head-tail first appears. What is the expected number of tosses?</summary>

Wait for the first head: expected 2 tosses. After it, keep tossing until a tail: expected 2 more (heads in between do not hurt). Total $4$.
</details>

<details><summary>7. A and B shoot at a target in turn, A first. A hits with probability 1/3 and B with probability 1/2. The first to hit wins. Find the probability that A wins.</summary>

$p = \tfrac13 + \tfrac23 \cdot \tfrac12 \cdot p$, so $p(1 - \tfrac13) = \tfrac13$, $p = \tfrac12$.
</details>
