---
slug: finite-automata
title: Finite automata and regular languages
subject: Theory of computation
unit: Regular languages
exams: gate, tifr, cmi, iiith, jest
level: Beginner to exam level
summary: How a machine with no memory but its current state can still recognise patterns, how to design DFAs step by step, why NFAs are no stronger, and how the pumping lemma proves a language is not regular.
refs:
  - MIT OpenCourseWare 18.404J: Theory of Computation (Michael Sipser), lectures 1 to 3 | https://ocw.mit.edu/courses/18-404j-theory-of-computation-fall-2020/
  - NPTEL: Theory of Computation | https://nptel.ac.in/courses/106104148
  - Stanford CS103: Mathematical Foundations of Computing | https://web.stanford.edu/class/cs103/
  - Wikipedia: Deterministic finite automaton | https://en.wikipedia.org/wiki/Deterministic_finite_automaton
  - Wikipedia: Pumping lemma for regular languages | https://en.wikipedia.org/wiki/Pumping_lemma_for_regular_languages
---

## A machine that only remembers its state

Think of a turnstile at a metro station. It is either *locked* or *unlocked*. Insert a token and it unlocks; push through and it locks again. It doesn't remember how many people went through today, only which of its two states it's in. Yet it behaves correctly forever.

A **finite automaton** is exactly that idea: a machine with a fixed, finite number of states that reads its input one symbol at a time, left to right, and changes state according to fixed rules. When the input ends, it **accepts** if it is in one of its *accepting* states and **rejects** otherwise. It has no tape and no stack, nothing to write on. Its only memory is which state it's in.

Surprisingly many useful things fit this model: searching text for a word, checking that an identifier is valid, the "lexer" that is the first step of every compiler, and network protocols.

## The DFA, precisely

A **deterministic finite automaton** (DFA) is a 5-tuple $(Q, \Sigma, \delta, q_0, F)$:

- $Q$, a finite set of states;
- $\Sigma$, the alphabet (the symbols it reads);
- $\delta : Q \times \Sigma \to Q$, the transition function: from each state, **exactly one** arrow for each symbol;
- $q_0$, the start state;
- $F \subseteq Q$, the accepting states, drawn with a double circle.

"Deterministic" means there is never a choice: for every state and symbol there is exactly one next state.

Here is a DFA over $\{0, 1\}$ that accepts binary strings with an **even number of 1s**. Its two states mean "so far, the count of 1s is even" and "so far, it's odd". Type a string, or press an example, and watch it move.

```widget dfa
{"title":"Even number of 1s","states":["even","odd"],"start":"even","accept":["even"],"alphabet":["0","1"],
 "delta":{"even,0":"even","even,1":"odd","odd,0":"odd","odd,1":"even"},
 "pos":{"even":[170,140],"odd":[380,140]},"examples":["1101","1001","0",""]}
```

## How to design a DFA: decide what to remember

The one skill that makes DFA questions easy: **ask what the machine must remember about the input so far** to make the final decision. Each distinct "thing to remember" becomes a state.

### Example: binary numbers divisible by 3

Read a binary number from its most significant bit. What must we remember? Only the **remainder so far mod 3**: 0, 1 or 2. That gives three states.

When we read another bit $b$, the number so far, $x$, becomes $2x + b$. So the remainder $r$ becomes $(2r + b) \bmod 3$:

| Remainder r | read 0 → (2r) mod 3 | read 1 → (2r+1) mod 3 |
|---|---|---|
| 0 | 0 | 1 |
| 1 | 2 | 0 |
| 2 | 1 | 2 |

Accept when the remainder is 0. Try `110` (six), `1001` (nine) and `111` (seven):

```widget dfa
{"title":"Binary numbers divisible by 3","states":["r0","r1","r2"],"start":"r0","accept":["r0"],"alphabet":["0","1"],
 "delta":{"r0,0":"r0","r0,1":"r1","r1,0":"r2","r1,1":"r0","r2,0":"r1","r2,1":"r2"},
 "pos":{"r0":[120,150],"r1":[280,150],"r2":[440,150]},"examples":["110","1001","111","1100"]}
```

The same idea works for "divisible by $k$" with $k$ states, which is a common exam question ("minimum number of states of a DFA for binary numbers divisible by 5?" is 5).

### Example: strings ending in "01"

What must we remember? How much of the pattern "01" we have just seen at the end: nothing useful, a "0", or the full "01". Three states. The trap is what happens after a mismatch: reading 0 after "01" means we have just seen a "0", not nothing.

```widget dfa
{"title":"Strings ending in 01","states":["s","saw0","saw01"],"start":"s","accept":["saw01"],"alphabet":["0","1"],
 "delta":{"s,0":"saw0","s,1":"s","saw0,0":"saw0","saw0,1":"saw01","saw01,0":"saw0","saw01,1":"s"},
 "pos":{"s":[120,150],"saw0":[280,150],"saw01":[440,150]},"examples":["1101","0110","01","1001"]}
```

## NFAs: allowed to guess

A **non-deterministic finite automaton** (NFA) relaxes the rules: from a state, a symbol may lead to **several** states, or **none**, and there may be **ε-moves** that change state without reading anything. An NFA accepts if **some** way of making the choices ends in an accepting state.

It helps to imagine the NFA as cloning itself at every choice; the input is accepted if any clone ends up accepting.

NFAs are often much smaller and easier to design. "Strings whose third symbol from the end is 1" needs only 4 states as an NFA, but at least 8 as a DFA.

**Key theorem: NFAs and DFAs recognise exactly the same languages.** The **subset construction** turns any NFA into a DFA whose states are *sets* of NFA states: the set of all states the clones could be in. With $n$ NFA states, the DFA has at most $2^n$ states, and some languages really need that many.

```figure Subset construction for an NFA that accepts strings ending in 1 (states p, q). Each DFA state is the set of NFA states the clones can be in.
<svg viewBox="0 0 560 190" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="An NFA with states p and q next to the equivalent DFA with states {p} and {p,q}">
<defs><marker id="fa" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="#55608f"/></marker></defs>
<g font-family="sans-serif" font-size="14" text-anchor="middle" fill="#1b2160">
<text x="130" y="22" font-weight="bold">NFA</text>
<circle cx="80" cy="110" r="24" fill="#fff" stroke="#2a3bd1" stroke-width="2"/><text x="80" y="115">p</text>
<circle cx="200" cy="110" r="24" fill="#fff" stroke="#2a3bd1" stroke-width="2"/><circle cx="200" cy="110" r="19" fill="none" stroke="#2a3bd1" stroke-width="1.5"/><text x="200" y="115">q</text>
<path d="M68 88 C 50 40, 110 40, 92 88" fill="none" stroke="#55608f" stroke-width="1.8" marker-end="url(#fa)"/><text x="80" y="48">0, 1</text>
<line x1="104" y1="110" x2="174" y2="110" stroke="#55608f" stroke-width="1.8" marker-end="url(#fa)"/><text x="140" y="102">1</text>
<line x1="270" y1="20" x2="270" y2="180" stroke="#dfe3f6" stroke-width="2"/>
<text x="420" y="22" font-weight="bold">Equivalent DFA</text>
<circle cx="350" cy="110" r="28" fill="#fff" stroke="#2a3bd1" stroke-width="2"/><text x="350" y="115">{p}</text>
<circle cx="490" cy="110" r="32" fill="#fff" stroke="#2a3bd1" stroke-width="2"/><circle cx="490" cy="110" r="27" fill="none" stroke="#2a3bd1" stroke-width="1.5"/><text x="490" y="115">{p,q}</text>
<path d="M338 84 C 320 36, 380 36, 362 84" fill="none" stroke="#55608f" stroke-width="1.8" marker-end="url(#fa)"/><text x="350" y="44">0</text>
<path d="M478 80 C 460 30, 520 30, 502 80" fill="none" stroke="#55608f" stroke-width="1.8" marker-end="url(#fa)"/><text x="490" y="36">1</text>
<path d="M376 98 Q 420 78 458 98" fill="none" stroke="#55608f" stroke-width="1.8" marker-end="url(#fa)"/><text x="418" y="80">1</text>
<path d="M460 124 Q 420 146 378 124" fill="none" stroke="#55608f" stroke-width="1.8" marker-end="url(#fa)"/><text x="418" y="152">0</text>
</g></svg>
```

## Regular expressions and regular languages

A language is **regular** if some DFA (equivalently, some NFA) recognises it. **Kleene's theorem** says these are exactly the languages described by **regular expressions**, built from symbols with three operations:

- **union** $R_1 + R_2$ (or $R_1 \mid R_2$): either;
- **concatenation** $R_1 R_2$: one then the other;
- **star** $R^*$: zero or more repetitions.

For example, $(0+1)^*01$ is "strings ending in 01", and $0^*(10^*10^*)^*$ is "an even number of 1s". Converting a regular expression to an ε-NFA is mechanical (Thompson's construction), and converting a DFA back to a regular expression is done by eliminating states one at a time.

Regular languages are **closed** under union, intersection, complement, concatenation, star and reversal. Complement is easy for a DFA: swap accepting and non-accepting states. (Careful: this trick does *not* work directly on an NFA.)

## Minimising a DFA

Two states are **equivalent** if, for every possible remaining input, both lead to acceptance or both lead to rejection. Merging equivalent states gives the unique **minimal DFA**.

The table-filling method:

1. Mark every pair (accepting, non-accepting): they are clearly different (the empty string tells them apart).
2. Repeat: mark a pair $(p, q)$ if, for some symbol $a$, the pair $(\delta(p,a), \delta(q,a))$ is already marked.
3. When nothing changes, unmarked pairs are equivalent: merge them.

The **Myhill–Nerode theorem** gives the deep reason: the number of states in the minimal DFA equals the number of genuinely different "things to remember". That is exactly the design idea from earlier.

## Proving a language is not regular: the pumping lemma

A DFA with $p$ states, reading a string of length $p$ or more, must visit some state twice (pigeonhole!). The part of the string read between the two visits forms a **loop**, and the machine can go round that loop any number of times. That is the pumping lemma.

**Pumping lemma.** If $L$ is regular, there is a number $p$ such that every string $s \in L$ with $|s| \ge p$ can be split as $s = xyz$ with:

1. $|xy| \le p$,
2. $|y| \ge 1$,
3. $xy^iz \in L$ for every $i \ge 0$.

To show $L$ is **not** regular, play a game against an opponent who claims it is:

1. The opponent picks $p$.
2. **You** pick a clever string $s \in L$ with $|s| \ge p$.
3. The opponent splits $s = xyz$ obeying rules 1 and 2.
4. **You** pick an $i$ with $xy^iz \notin L$. If you can always do this, $L$ is not regular.

### Worked example: $L = \{0^n 1^n\}$

Pick $s = 0^p 1^p$. Since $|xy| \le p$, both $x$ and $y$ lie inside the 0s, so $y = 0^k$ with $k \ge 1$. Pump with $i = 2$: $xy^2z = 0^{p+k}1^p$ has more 0s than 1s, so it's not in $L$. Contradiction, so $L$ is **not regular**.

Other classic non-regular languages: palindromes, $\{a^{n^2}\}$, $\{a^p : p \text{ prime}\}$, balanced brackets. Classic *regular* traps: "equal numbers of 01 and 10 substrings" is regular! (Such strings simply start and end with the same symbol.)

Remember: the pumping lemma can only prove a language is **not** regular. Some non-regular languages satisfy its conditions anyway.

## Exam shortcuts

- **Minimum states for "length divisible by k" or "value divisible by k":** $k$ (for binary value divisible by $k$, it can be fewer when $k$ is even; for example divisible by 2 needs 2, divisible by 4 needs 3).
- **"$n$-th symbol from the end is 1":** NFA with $n+1$ states, minimal DFA with $2^n$ states.
- **A finite language is always regular.** So is any language described by a bounded pattern.
- **Regular ∩ context-free is context-free.** Regular ∩ regular is regular.
- **If a question asks you to count states, ask whether a dead (trap) state is needed.** A complete DFA needs one whenever some input makes acceptance impossible.

## Test yourself

<details><summary>1. How many states does the minimal DFA for binary strings with an odd number of 0s and an even number of 1s have?</summary>

**4.** It must remember two independent parities: (0s even or odd) × (1s even or odd) = 4 combinations, and all four are distinguishable.
</details>

<details><summary>2. Is {aⁿbᵐ : n, m ≥ 0} regular? Is {aⁿbⁿ : n ≤ 100}?</summary>

**Both are regular.** The first is just $a^*b^*$. The second is a **finite** language (101 strings), and every finite language is regular.
</details>

<details><summary>3. An NFA has 4 states. What is the largest possible number of states in the DFA from the subset construction?</summary>

$2^4 = 16$. (Fewer if only reachable subsets are kept, which is usually the case.)
</details>

<details><summary>4. Using the dividing-by-3 DFA, what state are you in after reading 1011?</summary>

Remainders: 1 → 2 (10 is two) → 2 (101 is five, 5 mod 3 = 2) → 2 (1011 is eleven, 11 mod 3 = 2). You end in **r2**, so it's rejected. Check in the simulator.
</details>
