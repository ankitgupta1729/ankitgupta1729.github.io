---
slug: decidability
title: Decidability and undecidability, made simple
subject: Theory of computation
unit: Computability
exams: gate, tifr, cmi, iiith, jest
level: Exam level
summary: Why some yes-or-no questions can never be answered by any program, how the halting problem is proved undecidable, and how reductions and Rice's theorem let you settle exam questions in seconds.
refs:
  - Michael Sipser, Introduction to the Theory of Computation, chapters 4 and 5 (MIT OCW 18.404J) | https://ocw.mit.edu/courses/18-404j-theory-of-computation-fall-2020/
  - Stanford Encyclopedia of Philosophy: Computability and Complexity | https://plato.stanford.edu/entries/computability/
  - NPTEL: Theory of Computation | https://nptel.ac.in/courses/106104148
  - Wikipedia: Halting problem | https://en.wikipedia.org/wiki/Halting_problem
  - Wikipedia: Rice's theorem | https://en.wikipedia.org/wiki/Rice%27s_theorem
---

## The question behind the topic

You already know that some problems are *slow* to solve. This lesson is about something much stronger: problems that **no program can ever solve**, no matter how fast the computer or how clever the programmer. Not "we haven't found the algorithm yet", but "we can prove that no algorithm exists".

That sounds impossible to prove. How can you rule out every program that could ever be written? The trick, as you'll see, is a short argument about a program that tries to predict itself, and it fits in a few lines.

You'll need the idea of a Turing machine and its three outcomes (accept, reject, loop forever). If that's new, read [Turing machines, from scratch](/lessons/turing-machines) first.

## Problems as languages

In this subject every yes/no question is turned into a **language**: the set of inputs whose answer is "yes". For example:

- "Is this number prime?" becomes $\text{PRIMES} = \{\langle n \rangle : n \text{ is prime}\}$.
- "Does this DFA accept anything?" becomes $E_{DFA} = \{\langle D \rangle : L(D) = \emptyset\}$.
- "Does this Turing machine halt on this input?" becomes $\text{HALT} = \{\langle M, w \rangle : M \text{ halts on } w\}$.

The angle brackets $\langle\ \rangle$ just mean "written down as a string", so a machine can be given another machine as its input.

A language is **decidable** if some Turing machine answers yes or no for *every* input and *always halts*. It is **Turing-recognisable** if some machine says yes to exactly the yes-inputs, but on no-inputs it may say no *or run forever*.

```figure The nested families. Every decidable language is recognisable; every regular language is context-free and decidable. Outside the recognisable languages are problems no machine can even confirm.
<svg viewBox="0 0 560 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Nested ovals: regular inside context-free inside decidable inside recognisable, with examples">
<g font-family="sans-serif" text-anchor="middle">
<rect x="10" y="10" width="540" height="280" rx="18" fill="#fff5f2" stroke="#e8553a" stroke-width="2"/>
<text x="280" y="36" font-size="15" font-weight="bold" fill="#9a3412">All languages</text>
<text x="280" y="275" font-size="13" fill="#9a3412">not recognisable: complement of HALT, "M accepts nothing" (E_TM)</text>
<ellipse cx="280" cy="150" rx="240" ry="105" fill="#eef1fe" stroke="#2a3bd1" stroke-width="2"/>
<text x="280" y="66" font-size="15" font-weight="bold" fill="#1b2160">Turing-recognisable</text>
<text x="455" y="150" font-size="12" fill="#1b2160">HALT, A_TM</text>
<ellipse cx="250" cy="160" rx="170" ry="80" fill="#dfe5ff" stroke="#2a3bd1" stroke-width="2"/>
<text x="250" y="98" font-size="14" font-weight="bold" fill="#1b2160">Decidable</text>
<text x="370" y="168" font-size="12" fill="#1b2160">PRIMES</text>
<ellipse cx="225" cy="172" rx="105" ry="52" fill="#c9d2ff" stroke="#2a3bd1" stroke-width="2"/>
<text x="225" y="142" font-size="13" font-weight="bold" fill="#1b2160">Context-free</text>
<text x="290" y="182" font-size="11" fill="#1b2160">0ⁿ1ⁿ</text>
<ellipse cx="205" cy="185" rx="50" ry="26" fill="#b0bcff" stroke="#2a3bd1" stroke-width="2"/>
<text x="205" y="190" font-size="12" font-weight="bold" fill="#1b2160">Regular</text>
</g></svg>
```

## Some problems are decidable

Before the impossible, the possible. Many questions about *simple* machines are decidable, and exams test these too:

| Problem | Decidable? | Idea of the decider |
|---|---|---|
| Does DFA $D$ accept $w$? ($A_{DFA}$) | Yes | Simulate $D$ on $w$; it always finishes after $|w|$ steps |
| Does DFA $D$ accept nothing? ($E_{DFA}$) | Yes | Is any accepting state reachable from the start? Graph search |
| Do DFAs $A$ and $B$ accept the same language? | Yes | Build a DFA for the symmetric difference, test it for emptiness |
| Does CFG $G$ generate $w$? ($A_{CFG}$) | Yes | Convert to Chomsky normal form, try all derivations of length $2|w|-1$ (or use CYK) |
| Does CFG $G$ generate nothing? | Yes | Mark the variables that can produce terminal strings |
| Do two CFGs generate the same language? | **No** | Undecidable |
| Is a CFG ambiguous? | **No** | Undecidable |

The pattern: when the machine is weak enough that you can *bound* how long to look, the question is decidable.

## The halting problem is undecidable

Now the famous result. Suppose, hoping for a contradiction, that someone gives us a program `halts(P, x)` that always finishes and correctly answers: does program `P` halt when run on input `x`?

Using it, we write a mischievous program `D` that takes a program `P` and does the **opposite** of what `P` would do on its own code:

```python
def D(P):
    if halts(P, P):      # would P halt when given its own code?
        while True:      # then loop forever
            pass
    else:
        return           # otherwise, halt at once
```

Now ask the killer question: **what does `D` do when we run `D(D)`?**

- If `halts(D, D)` says *yes, D(D) halts*, then `D` goes into the infinite loop, so `D(D)` does **not** halt. The answer was wrong.
- If `halts(D, D)` says *no, D(D) doesn't halt*, then `D` returns at once, so `D(D)` **does** halt. Wrong again.

Either way `halts` gives a wrong answer on the input `(D, D)`. So no correct, always-finishing `halts` can exist. **The halting problem is undecidable.** That's the whole proof.

```figure The contradiction in one picture: D asks the supposed decider about itself, then does the opposite of the answer.
<svg viewBox="0 0 560 210" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="D feeds its own code to halts, then loops if told it halts and halts if told it loops">
<defs><marker id="ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="#1b2160"/></marker></defs>
<g font-family="sans-serif" font-size="14" text-anchor="middle">
<rect x="20" y="80" width="110" height="50" rx="10" fill="#eef1fe" stroke="#2a3bd1" stroke-width="2"/><text x="75" y="110">input: ⟨D⟩</text>
<rect x="190" y="70" width="150" height="70" rx="10" fill="#fff" stroke="#1b2160" stroke-width="2"/><text x="265" y="100" font-weight="bold">halts(D, D)?</text><text x="265" y="122" font-size="12">the supposed decider</text>
<line x1="130" y1="105" x2="188" y2="105" stroke="#1b2160" stroke-width="2" marker-end="url(#ah)"/>
<rect x="400" y="20" width="145" height="55" rx="10" fill="#fff1ec" stroke="#e8553a" stroke-width="2"/><text x="472" y="44">says "halts"</text><text x="472" y="63" font-size="12">→ D loops forever ✗</text>
<rect x="400" y="135" width="145" height="55" rx="10" fill="#fff1ec" stroke="#e8553a" stroke-width="2"/><text x="472" y="159">says "loops"</text><text x="472" y="178" font-size="12">→ D halts at once ✗</text>
<line x1="340" y1="92" x2="398" y2="55" stroke="#1b2160" stroke-width="2" marker-end="url(#ah)"/><line x1="340" y1="118" x2="398" y2="158" stroke="#1b2160" stroke-width="2" marker-end="url(#ah)"/>
</g></svg>
```

This is the same diagonal trick Cantor used to show there are more real numbers than whole numbers: list all programs, and build one that differs from each of them on its own diagonal entry.

Two important points that are often missed:

1. **HALT is still recognisable.** Just run $M$ on $w$, and if it halts, accept. If it never halts, you wait forever, which recognisers are allowed to do.
2. So the **complement** of HALT is *not* recognisable. If both HALT and its complement were recognisable, HALT would be decidable (run both recognisers side by side). It isn't, so one of them can't be recognisable, and it must be the complement.

## Reductions: spreading undecidability

Once we have one undecidable problem, we get many more by **reduction**. The idea in plain words:

> If I could solve problem B, I could use it to solve problem A. A is known to be impossible. So B must be impossible too.

We write $A \le_m B$ ("A reduces to B") when there is a computable function $f$ with $w \in A \iff f(w) \in B$. Then:

- If $B$ is decidable, so is $A$. Equivalently: **if $A$ is undecidable, so is $B$.**
- If $B$ is recognisable, so is $A$. Equivalently: if $A$ is not recognisable, neither is $B$.

**The direction is the classic trap.** To show a new problem B is undecidable, reduce a *known* undecidable problem *to* B ($\text{HALT} \le_m B$), never the other way round.

### Worked example: does a machine accept the empty string?

Let $\text{ACC}_\varepsilon = \{\langle M \rangle : M \text{ accepts } \varepsilon\}$. We reduce HALT to it. Given $\langle M, w \rangle$, build a new machine $M'$ that **ignores its own input**, runs $M$ on $w$, and accepts if that halts.

- If $M$ halts on $w$, then $M'$ accepts every input, including $\varepsilon$.
- If $M$ loops on $w$, then $M'$ accepts nothing.

So $\langle M, w \rangle \in \text{HALT} \iff \langle M' \rangle \in \text{ACC}_\varepsilon$. Building $M'$ from $\langle M, w\rangle$ is easy (just write down its description), so this is a valid reduction. Hence $\text{ACC}_\varepsilon$ is undecidable.

## Rice's theorem: the exam shortcut

That worked example generalises to a theorem that answers most exam questions at a glance.

**Rice's theorem.** Let $P$ be any property of the *language* a Turing machine recognises (not of the machine's code or running time). If $P$ is **non-trivial**, meaning some machines' languages have it and some don't, then $\{\langle M \rangle : L(M) \text{ has property } P\}$ is undecidable.

Use it like a checklist:

1. Is the question about **what the machine accepts** (its language)? If it's about the number of states, steps taken, or what happens in the first 100 steps, Rice does **not** apply.
2. Is the property **non-trivial**? (Not true of all recognisable languages, and not false of all.)

If both answers are yes: undecidable. Done.

| Question about a TM M | Rice applies? | Decidable? |
|---|---|---|
| Is L(M) empty? | Yes | No (not even recognisable) |
| Is L(M) finite? | Yes | No |
| Is L(M) regular? | Yes | No |
| Does L(M) contain "abc"? | Yes | No (but recognisable) |
| Does M have more than 10 states? | No: about the code | **Yes**, just count |
| Does M halt on some input within 100 steps? | No: about running time | **Yes**: only inputs of length ≤ 100 matter, try them all |
| Is L(M) recognisable? | Trivial: always true | **Yes** (answer is always "yes") |

## A tour of famous undecidable problems

Undecidability isn't only about Turing machines. These come up in exams and in real life:

- **Post's Correspondence Problem (PCP):** given dominoes with strings on top and bottom, can you line some up so the top and bottom read the same? Undecidable, and a favourite tool for proving grammar problems undecidable.
- **Ambiguity of context-free grammars:** undecidable.
- **Equivalence of two CFGs**, and whether a CFG generates all strings ($\Sigma^*$): undecidable.
- **Hilbert's tenth problem:** does a polynomial equation with integer coefficients have an integer solution? Undecidable (Matiyasevich, 1970).
- **Program verification in general:** "Does this program ever divide by zero?" is undecidable by Rice-style reasoning, which is why real tools only approximate.

## How to answer exam questions fast

1. **Spot the model.** Questions about DFAs and most about CFGs (membership, emptiness, finiteness) are decidable. Equivalence and ambiguity of CFGs, and almost anything about the language of a TM, are not.
2. **Try Rice's theorem** for TM language questions.
3. **Use closure facts.** Decidable languages are closed under complement, union, intersection, concatenation and star. Recognisable languages are closed under union, intersection, concatenation and star, but **not complement**.
4. **Use the complement test.** L decidable ⟺ L and its complement both recognisable. So if L is recognisable but undecidable, its complement is not recognisable.
5. **Check reduction direction.** Known-hard ≤ new problem.

## Test yourself

<details><summary>1. Is {⟨M⟩ : M halts on input 0 within 1000 steps} decidable?</summary>

**Yes.** Simulate $M$ for at most 1000 steps and see. The bound makes it decidable; Rice doesn't apply because this is about running time, not about the language.
</details>

<details><summary>2. Is {⟨M⟩ : L(M) is infinite} decidable?</summary>

**No.** It is a property of the language, and non-trivial (some machines accept infinite languages, some don't), so Rice's theorem says it is undecidable.
</details>

<details><summary>3. A ≤ₘ B and B is decidable. What do we know about A?</summary>

**A is decidable.** Compute $f(w)$ and run B's decider on it. (If instead A were known to be undecidable, we'd learn that B is undecidable.)
</details>

<details><summary>4. Is the complement of HALT Turing-recognisable?</summary>

**No.** HALT is recognisable but not decidable. If its complement were also recognisable, HALT would be decidable. So the complement is not recognisable.
</details>

<details><summary>5. Is it decidable whether two DFAs accept the same language? Two CFGs?</summary>

**DFAs: yes** (minimise both and compare, or test the symmetric difference for emptiness). **CFGs: no**, equivalence of context-free grammars is undecidable.
</details>
