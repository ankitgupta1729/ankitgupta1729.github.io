---
slug: turing-machines
title: Turing machines, from scratch
subject: Theory of computation
unit: Turing machines
exams: gate, tifr, cmi, iiith, jest
level: Beginner to exam level
summary: What a Turing machine is, why such a simple machine can compute anything a laptop can, and how to design one yourself, with a simulator to try every machine in this lesson.
refs:
  - Stanford Encyclopedia of Philosophy: Turing Machines | https://plato.stanford.edu/entries/turing-machine/
  - MIT OpenCourseWare 18.404J: Theory of Computation (Michael Sipser) | https://ocw.mit.edu/courses/18-404j-theory-of-computation-fall-2020/
  - NPTEL: Theory of Computation | https://nptel.ac.in/courses/106104148
  - Alan Turing (1936), On Computable Numbers (original paper) | https://www.cs.virginia.edu/~robins/Turing_Paper_1936.pdf
  - Wikipedia: Turing machine | https://en.wikipedia.org/wiki/Turing_machine
---

## Why we need a model of "computing"

Before we can prove that some problems can **never** be solved by any computer, we need a precise idea of what "a computer" is. Real computers are messy: they have caches, operating systems and a fixed amount of memory. In 1936, Alan Turing asked a cleaner question: *what does a person do when they compute something with pencil and paper?*

His answer was surprisingly small. A person looks at one symbol at a time, remembers a little (their "state of mind"), writes or erases a symbol, and moves their eyes left or right. Turing turned exactly this into a machine. Everything in this lesson follows from that one picture.

> **The big idea:** a Turing machine is a pencil-and-paper worker with a finite rulebook and unlimited paper. Anything any computer can compute, this simple worker can compute too, given enough time.

## The parts of the machine

A Turing machine has just four parts:

1. **A tape**, divided into cells, endless to the right (and, in some books, to the left too). Each cell holds one symbol. Cells we have not written on hold the **blank** symbol, written ␣.
2. **A head** that sits over one cell. It can read that cell, write a new symbol there, and move one cell left or right.
3. **A finite set of states**, like moods: "I'm looking for the end", "I'm carrying a 1", and so on. One is the start state, and special states mean *accept* and *reject*.
4. **A rulebook** (the transition function). Each rule says: *if you are in state q and you read symbol a, then write b, move L or R, and go to state p.*

```figure The machine reads the cell under the head, looks up the rule for (state, symbol), writes, moves and changes state, then repeats.
<svg viewBox="0 0 560 220" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="A tape of cells with a head above one cell, connected to a control box">
<g font-family="sans-serif" font-size="18" text-anchor="middle">
<rect x="20" y="130" width="520" height="50" fill="#f3f5ff" stroke="#2a3bd1" stroke-width="2"/>
<g stroke="#2a3bd1" stroke-width="1.5"><line x1="85" y1="130" x2="85" y2="180"/><line x1="150" y1="130" x2="150" y2="180"/><line x1="215" y1="130" x2="215" y2="180"/><line x1="280" y1="130" x2="280" y2="180"/><line x1="345" y1="130" x2="345" y2="180"/><line x1="410" y1="130" x2="410" y2="180"/><line x1="475" y1="130" x2="475" y2="180"/></g>
<text x="52" y="162">1</text><text x="117" y="162">0</text><text x="182" y="162">1</text><text x="247" y="162">1</text><text x="312" y="162">␣</text><text x="377" y="162">␣</text><text x="442" y="162">␣</text><text x="507" y="162">…</text>
<rect x="215" y="126" width="65" height="58" fill="none" stroke="#e8553a" stroke-width="4"/>
<path d="M247 120 L247 95" stroke="#e8553a" stroke-width="3"/><polygon points="240,100 254,100 247,112" fill="#e8553a"/>
<rect x="160" y="20" width="175" height="72" rx="10" fill="#fff" stroke="#1b2160" stroke-width="2"/>
<text x="247" y="48" font-weight="bold">Control</text><text x="247" y="74" font-size="15">state = q₁, rulebook</text>
<text x="400" y="45" font-size="14" text-anchor="start" fill="#55608f">reads 1 in q₁</text><text x="400" y="66" font-size="14" text-anchor="start" fill="#55608f">→ writes, moves,</text><text x="400" y="87" font-size="14" text-anchor="start" fill="#55608f">   new state</text>
<text x="280" y="210" font-size="14" fill="#55608f">tape: unlimited, starts with the input, blanks after it</text>
</g></svg>
```

Formally, a Turing machine is a 7-tuple $M = (Q, \Sigma, \Gamma, \delta, q_0, q_{acc}, q_{rej})$: states $Q$, input alphabet $\Sigma$, tape alphabet $\Gamma \supseteq \Sigma \cup \{␣\}$, transition function $\delta : Q \times \Gamma \to Q \times \Gamma \times \{L, R\}$, start state, accept state and reject state. Don't let the symbols scare you: it is the same four parts, written as a list.

## Running a machine by hand

Let's build the simplest useful machine: **add one to a binary number**. Start with the head on the leftmost digit of, say, `1011` (eleven). We want `1100` (twelve).

How do *you* add one? Go to the last digit. If it is 0, make it 1 and stop. If it is 1, make it 0 and *carry*: move left and repeat. If you fall off the left end while carrying, write a 1 there.

That is already a rulebook:

| State | Read | Write | Move | Next state | Meaning |
|---|---|---|---|---|---|
| right | 0 or 1 | same | R | right | walk to the end |
| right | ␣ | ␣ | L | carry | found the end, step back |
| carry | 1 | 0 | L | carry | 1 + 1 = 10, keep carrying |
| carry | 0 | 1 | L | done | absorb the carry |
| carry | ␣ | 1 | L | done | carried past the front |

Try it below: pick **Binary +1**, press **Step** a few times and watch the head. Then type your own number, press **Load input**, and **Run**.

```widget turing
{"machines":{
 "Binary +1":{"blank":"_","start":"right","accept":"done","reject":"no","input":"1011","rules":"right,0 -> 0,R,right; right,1 -> 1,R,right; right,_ -> _,L,carry; carry,1 -> 0,L,carry; carry,0 -> 1,L,done; carry,_ -> 1,L,done"},
 "Equal 0s then 1s (0ⁿ1ⁿ)":{"blank":"_","start":"q0","accept":"acc","reject":"rej","input":"000111","rules":"q0,0 -> X,R,q1; q0,Y -> Y,R,q3; q0,_ -> _,R,acc; q1,0 -> 0,R,q1; q1,Y -> Y,R,q1; q1,1 -> Y,L,q2; q2,0 -> 0,L,q2; q2,Y -> Y,L,q2; q2,X -> X,R,q0; q3,Y -> Y,R,q3; q3,_ -> _,R,acc"},
 "Palindromes over a, b":{"blank":"_","start":"s","accept":"acc","reject":"rej","input":"abba","rules":"s,a -> _,R,ha; s,b -> _,R,hb; s,_ -> _,R,acc; ha,a -> a,R,ha; ha,b -> b,R,ha; ha,_ -> _,L,ca; hb,a -> a,R,hb; hb,b -> b,R,hb; hb,_ -> _,L,cb; ca,a -> _,L,back; ca,_ -> _,R,acc; cb,b -> _,L,back; cb,_ -> _,R,acc; back,a -> a,L,back; back,b -> b,L,back; back,_ -> _,R,s"},
 "Loops forever":{"blank":"_","start":"q","accept":"acc","reject":"rej","input":"1","rules":"q,1 -> 1,R,q; q,_ -> _,L,p; p,1 -> 1,R,q"}
}}
```

Notice that the machine never "sees" the whole number. It only ever looks at one cell. All the cleverness is in the states: the state *carry* is the machine's memory that "I still owe a 1".

## Designing a machine for 0ⁿ1ⁿ

Here is the classic exam example. The language $L = \{0^n 1^n : n \ge 0\}$ (some 0s followed by the same number of 1s) is **not regular**: no finite automaton can recognise it, because a finite automaton cannot count without limit. A Turing machine can, because it can *write on its tape*.

The strategy is "cross off in pairs":

1. Cross off the leftmost 0 (write X).
2. Walk right to the first 1 and cross it off (write Y). If there is no 1, reject.
3. Walk back left to the last X, step right, and repeat.
4. When no 0s are left, check that only Ys remain. If so, accept.

```figure Crossing off pairs on the input 000111: after each round one 0 becomes X and one 1 becomes Y.
<svg viewBox="0 0 520 200" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Four rows showing 000111, X00Y11, XX0YY1, XXXYYY">
<g font-family="ui-monospace,monospace" font-size="22" text-anchor="middle">
<text x="70" y="40" font-family="sans-serif" font-size="14" fill="#55608f">start</text><text x="70" y="85" font-family="sans-serif" font-size="14" fill="#55608f">round 1</text><text x="70" y="130" font-family="sans-serif" font-size="14" fill="#55608f">round 2</text><text x="70" y="175" font-family="sans-serif" font-size="14" fill="#55608f">round 3</text>
<text x="300" y="42" letter-spacing="14">000111</text>
<text x="300" y="87" letter-spacing="14"><tspan fill="#e8553a">X</tspan>00<tspan fill="#2a3bd1">Y</tspan>11</text>
<text x="300" y="132" letter-spacing="14"><tspan fill="#e8553a">XX</tspan>0<tspan fill="#2a3bd1">YY</tspan>1</text>
<text x="300" y="177" letter-spacing="14"><tspan fill="#e8553a">XXX</tspan><tspan fill="#2a3bd1">YYY</tspan></text>
<text x="470" y="177" font-family="sans-serif" font-size="15" fill="#15803d">accept</text>
</g></svg>
```

Pick **Equal 0s then 1s** in the simulator and try `000111`, then `00111` and `0101`. Watch which ones are rejected, and why: the machine gets stuck in a state with no rule for the symbol it reads, which counts as rejecting.

How long does it take? Each round walks across the input, about $n$ steps, and there are $n$ rounds, so roughly $n^2$ steps: $O(n^2)$ time. A cleverer two-tape machine can do it in $O(n)$.

## Three outcomes: accept, reject, or loop

Here is the single most important fact about Turing machines, and the source of everything strange in computability. On a given input, a Turing machine can:

- **halt and accept**,
- **halt and reject**, or
- **never halt**: run forever.

Pick **Loops forever** in the simulator and press Run. It bounces between two cells and never stops. (The simulator gives up after 500 steps; a real machine would not.)

This leads to two different kinds of language:

- A language is **Turing-recognisable** (also called *recursively enumerable*) if some machine **accepts exactly the strings in it**. On strings not in the language, the machine may reject *or loop forever*.
- A language is **decidable** (also called *recursive*) if some machine accepts the strings in it and **rejects all the others, always halting**. Such a machine is called a *decider*.

Every decidable language is recognisable, but not the other way round. The difference, "always halts" against "might loop", is the topic of the next lesson, [Decidability and undecidability](/lessons/decidability).

## Variations that change nothing

You will meet many versions of the Turing machine: tapes infinite in both directions, several tapes, a "stay put" move, non-determinism. Exam questions love to ask whether these make the machine more powerful. They don't, in terms of *what* can be computed:

| Variant | Same power? | Why, in one line |
|---|---|---|
| Two-way infinite tape | Yes | Fold the tape in half and use two tracks |
| k tapes | Yes | Store all k tapes on one tape, separated by markers, and mark each head |
| Stay-put move (S) | Yes | Replace S by a move right then left |
| Non-deterministic | Yes | Search the tree of choices breadth-first with a deterministic machine |
| Finite tape (linear bounded automaton) | **No** | It recognises exactly the context-sensitive languages |
| Finite automaton with two stacks | Yes | Two stacks together act as a tape |

The extra features can make machines *faster* (a multi-tape machine can be quadratically faster than a single-tape one), but never able to compute *more*. That is why we can use whichever version is most convenient in a proof.

## The Church–Turing thesis

Every reasonable model of computation anyone has invented, including the lambda calculus, register machines, Python programs and the computer you are using now, computes exactly the same functions as Turing machines. The **Church–Turing thesis** says that this is not an accident: the intuitive notion of "an algorithm" *is* a Turing machine.

It is called a thesis, not a theorem, because "intuitive algorithm" is not a mathematical object, so it can't be proved. But it is why, in exam answers, you may describe a Turing machine in plain steps ("scan right, cross off…") instead of writing out every transition. Sipser calls these *implementation-level* and *high-level* descriptions.

## The universal Turing machine

Turing's most important discovery: a machine's rulebook is just a finite list, so it can be **written on a tape as a string**, written $\langle M \rangle$. Then you can build one machine $U$ that takes $\langle M, w \rangle$ and simulates $M$ on input $w$, step by step.

This **universal Turing machine** is the idea behind every computer: one fixed piece of hardware that runs any program you give it as data. It also makes self-reference possible, a machine reading descriptions of machines, and that is exactly what powers the proof that the halting problem is undecidable.

## Common mistakes in exams

- **Thinking "rejects" means "halts in the reject state" only.** Getting stuck with no applicable rule is also a rejection. But *looping* is neither: it is the third outcome.
- **Confusing recognisable with decidable.** "There is a TM that accepts L" does not mean L is decidable.
- **Believing non-determinism adds power.** For Turing machines it doesn't (it does for pushdown automata).
- **Forgetting the complement test.** L is decidable exactly when both L and its complement are recognisable. This one fact solves many multiple-choice questions.

## Test yourself

<details><summary>1. Which language is accepted by the machine "Binary +1"? Trick question?</summary>

It is not really a recogniser: it **computes a function** (it always halts in *done*, so it "accepts" every binary string). Turing machines can be used both ways: to decide languages and to compute functions.
</details>

<details><summary>2. True or false: every language accepted by a non-deterministic TM is decidable.</summary>

**False.** Non-deterministic TMs recognise exactly the Turing-recognisable languages, and some of those (such as the halting language) are not decidable.
</details>

<details><summary>3. Why can a TM recognise 0ⁿ1ⁿ when a DFA can't?</summary>

A DFA has only finitely many states, so it can't remember an unbounded count (the pumping lemma makes this precise). A TM can write on the tape, so it has unlimited memory: it marks off symbols instead of counting them in its head.
</details>

<details><summary>4. If L and its complement are both Turing-recognisable, is L decidable?</summary>

**Yes.** Run the two recognisers side by side, one step each in turn. Every string is in L or in its complement, so one of them must accept eventually. Whichever accepts tells you the answer, and the combined machine always halts.
</details>
