---
slug: propositional-and-first-order-logic
title: Logic: propositions, quantifiers and proofs
subject: Discrete mathematics
unit: Discrete mathematics
exams: gate, iiith
level: Beginner to exam level
summary: Read and write logical formulas with confidence, test them with truth tables or quick contradiction arguments, convert them to normal forms, draw valid conclusions, and translate English sentences with nested quantifiers correctly.
refs:
  - MIT OpenCourseWare 6.042J: Mathematics for Computer Science | https://ocw.mit.edu/courses/6-042j-mathematics-for-computer-science-spring-2015/
  - Stanford Encyclopedia of Philosophy: Classical Logic | https://plato.stanford.edu/entries/logic-classical/
  - Wikipedia: Propositional calculus | https://en.wikipedia.org/wiki/Propositional_calculus
  - Wikipedia: First-order logic | https://en.wikipedia.org/wiki/First-order_logic
---

## A promise you can break

Your friend says: "If it rains tomorrow, I will bring your umbrella." When has your friend lied?

Only one day counts. It rained and the umbrella did not come. If it did not rain, the promise was never tested, so you cannot call your friend a liar, whatever they did. If the umbrella came, all is well.

That small judgement is the whole of the most confusing connective in logic, **implication**. Logic is just this kind of careful bookkeeping about when sentences are true. Once the bookkeeping is clear, you can check arguments mechanically, and that is exactly what GATE and the IIIT Hyderabad PGEE test.

## Propositions and the five connectives

A **proposition** is a sentence that is either true (T) or false (F), not both. "7 is prime" is one. "Close the door" and "$x > 3$" are not: the first is a command, and the second has no truth value until you know $x$.

We build bigger propositions from smaller ones with **connectives**:

| Symbol | Read as | True exactly when |
|---|---|---|
| $\neg p$ | not p | $p$ is false |
| $p \land q$ | p and q | both are true |
| $p \lor q$ | p or q | at least one is true (inclusive or) |
| $p \to q$ | if p then q | not ($p$ true and $q$ false) |
| $p \leftrightarrow q$ | p if and only if q | $p$ and $q$ have the same value |
| $p \oplus q$ | p xor q | exactly one is true |

```figure The truth table of every connective. Read the p → q column with the umbrella promise in mind: it is false only in the row where p is true and q is false.
<svg viewBox="0 0 560 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Truth table of not, and, or, implies, if and only if, and exclusive or for all four rows of p and q">
<rect width="560" height="280" fill="#f7f8fe"/>
<g font-family="sans-serif" font-size="14" fill="#1b2160">
<rect x="20" y="30" width="65" height="42" rx="0" fill="#e6e9fb" stroke="#1b2160" stroke-width="1"/>
<text x="52.5" y="57" font-size="15" fill="#1b2160" text-anchor="middle" font-weight="bold">p</text>
<rect x="85" y="30" width="65" height="42" rx="0" fill="#e6e9fb" stroke="#1b2160" stroke-width="1"/>
<text x="117.5" y="57" font-size="15" fill="#1b2160" text-anchor="middle" font-weight="bold">q</text>
<rect x="150" y="30" width="65" height="42" rx="0" fill="#e6e9fb" stroke="#1b2160" stroke-width="1"/>
<text x="182.5" y="57" font-size="15" fill="#1b2160" text-anchor="middle" font-weight="bold">¬p</text>
<rect x="215" y="30" width="65" height="42" rx="0" fill="#e6e9fb" stroke="#1b2160" stroke-width="1"/>
<text x="247.5" y="57" font-size="15" fill="#1b2160" text-anchor="middle" font-weight="bold">p ∧ q</text>
<rect x="280" y="30" width="65" height="42" rx="0" fill="#e6e9fb" stroke="#1b2160" stroke-width="1"/>
<text x="312.5" y="57" font-size="15" fill="#1b2160" text-anchor="middle" font-weight="bold">p ∨ q</text>
<rect x="345" y="30" width="65" height="42" rx="0" fill="#e6e9fb" stroke="#1b2160" stroke-width="1"/>
<text x="377.5" y="57" font-size="15" fill="#1b2160" text-anchor="middle" font-weight="bold">p → q</text>
<rect x="410" y="30" width="65" height="42" rx="0" fill="#e6e9fb" stroke="#1b2160" stroke-width="1"/>
<text x="442.5" y="57" font-size="15" fill="#1b2160" text-anchor="middle" font-weight="bold">p ↔ q</text>
<rect x="475" y="30" width="65" height="42" rx="0" fill="#e6e9fb" stroke="#1b2160" stroke-width="1"/>
<text x="507.5" y="57" font-size="15" fill="#1b2160" text-anchor="middle" font-weight="bold">p ⊕ q</text>
<rect x="20" y="72" width="65" height="42" rx="0" fill="#fff" stroke="#1b2160" stroke-width="1"/>
<text x="52.5" y="99" font-size="16" fill="#1b2160" text-anchor="middle">T</text>
<rect x="85" y="72" width="65" height="42" rx="0" fill="#fff" stroke="#1b2160" stroke-width="1"/>
<text x="117.5" y="99" font-size="16" fill="#1b2160" text-anchor="middle">T</text>
<rect x="150" y="72" width="65" height="42" rx="0" fill="#fde3dd" stroke="#1b2160" stroke-width="1"/>
<text x="182.5" y="99" font-size="16" fill="#e8553a" text-anchor="middle" font-weight="bold">F</text>
<rect x="215" y="72" width="65" height="42" rx="0" fill="#dcf2e3" stroke="#1b2160" stroke-width="1"/>
<text x="247.5" y="99" font-size="16" fill="#15803d" text-anchor="middle" font-weight="bold">T</text>
<rect x="280" y="72" width="65" height="42" rx="0" fill="#dcf2e3" stroke="#1b2160" stroke-width="1"/>
<text x="312.5" y="99" font-size="16" fill="#15803d" text-anchor="middle" font-weight="bold">T</text>
<rect x="345" y="72" width="65" height="42" rx="0" fill="#dcf2e3" stroke="#1b2160" stroke-width="1"/>
<text x="377.5" y="99" font-size="16" fill="#15803d" text-anchor="middle" font-weight="bold">T</text>
<rect x="410" y="72" width="65" height="42" rx="0" fill="#dcf2e3" stroke="#1b2160" stroke-width="1"/>
<text x="442.5" y="99" font-size="16" fill="#15803d" text-anchor="middle" font-weight="bold">T</text>
<rect x="475" y="72" width="65" height="42" rx="0" fill="#fde3dd" stroke="#1b2160" stroke-width="1"/>
<text x="507.5" y="99" font-size="16" fill="#e8553a" text-anchor="middle" font-weight="bold">F</text>
<rect x="20" y="114" width="65" height="42" rx="0" fill="#fff" stroke="#1b2160" stroke-width="1"/>
<text x="52.5" y="141" font-size="16" fill="#1b2160" text-anchor="middle">T</text>
<rect x="85" y="114" width="65" height="42" rx="0" fill="#fff" stroke="#1b2160" stroke-width="1"/>
<text x="117.5" y="141" font-size="16" fill="#1b2160" text-anchor="middle">F</text>
<rect x="150" y="114" width="65" height="42" rx="0" fill="#fde3dd" stroke="#1b2160" stroke-width="1"/>
<text x="182.5" y="141" font-size="16" fill="#e8553a" text-anchor="middle" font-weight="bold">F</text>
<rect x="215" y="114" width="65" height="42" rx="0" fill="#fde3dd" stroke="#1b2160" stroke-width="1"/>
<text x="247.5" y="141" font-size="16" fill="#e8553a" text-anchor="middle" font-weight="bold">F</text>
<rect x="280" y="114" width="65" height="42" rx="0" fill="#dcf2e3" stroke="#1b2160" stroke-width="1"/>
<text x="312.5" y="141" font-size="16" fill="#15803d" text-anchor="middle" font-weight="bold">T</text>
<rect x="345" y="114" width="65" height="42" rx="0" fill="#fde3dd" stroke="#1b2160" stroke-width="1"/>
<text x="377.5" y="141" font-size="16" fill="#e8553a" text-anchor="middle" font-weight="bold">F</text>
<rect x="410" y="114" width="65" height="42" rx="0" fill="#fde3dd" stroke="#1b2160" stroke-width="1"/>
<text x="442.5" y="141" font-size="16" fill="#e8553a" text-anchor="middle" font-weight="bold">F</text>
<rect x="475" y="114" width="65" height="42" rx="0" fill="#dcf2e3" stroke="#1b2160" stroke-width="1"/>
<text x="507.5" y="141" font-size="16" fill="#15803d" text-anchor="middle" font-weight="bold">T</text>
<rect x="20" y="156" width="65" height="42" rx="0" fill="#fff" stroke="#1b2160" stroke-width="1"/>
<text x="52.5" y="183" font-size="16" fill="#1b2160" text-anchor="middle">F</text>
<rect x="85" y="156" width="65" height="42" rx="0" fill="#fff" stroke="#1b2160" stroke-width="1"/>
<text x="117.5" y="183" font-size="16" fill="#1b2160" text-anchor="middle">T</text>
<rect x="150" y="156" width="65" height="42" rx="0" fill="#dcf2e3" stroke="#1b2160" stroke-width="1"/>
<text x="182.5" y="183" font-size="16" fill="#15803d" text-anchor="middle" font-weight="bold">T</text>
<rect x="215" y="156" width="65" height="42" rx="0" fill="#fde3dd" stroke="#1b2160" stroke-width="1"/>
<text x="247.5" y="183" font-size="16" fill="#e8553a" text-anchor="middle" font-weight="bold">F</text>
<rect x="280" y="156" width="65" height="42" rx="0" fill="#dcf2e3" stroke="#1b2160" stroke-width="1"/>
<text x="312.5" y="183" font-size="16" fill="#15803d" text-anchor="middle" font-weight="bold">T</text>
<rect x="345" y="156" width="65" height="42" rx="0" fill="#fff4d6" stroke="#1b2160" stroke-width="1"/>
<text x="377.5" y="183" font-size="16" fill="#15803d" text-anchor="middle" font-weight="bold">T</text>
<rect x="410" y="156" width="65" height="42" rx="0" fill="#fde3dd" stroke="#1b2160" stroke-width="1"/>
<text x="442.5" y="183" font-size="16" fill="#e8553a" text-anchor="middle" font-weight="bold">F</text>
<rect x="475" y="156" width="65" height="42" rx="0" fill="#dcf2e3" stroke="#1b2160" stroke-width="1"/>
<text x="507.5" y="183" font-size="16" fill="#15803d" text-anchor="middle" font-weight="bold">T</text>
<rect x="20" y="198" width="65" height="42" rx="0" fill="#fff" stroke="#1b2160" stroke-width="1"/>
<text x="52.5" y="225" font-size="16" fill="#1b2160" text-anchor="middle">F</text>
<rect x="85" y="198" width="65" height="42" rx="0" fill="#fff" stroke="#1b2160" stroke-width="1"/>
<text x="117.5" y="225" font-size="16" fill="#1b2160" text-anchor="middle">F</text>
<rect x="150" y="198" width="65" height="42" rx="0" fill="#dcf2e3" stroke="#1b2160" stroke-width="1"/>
<text x="182.5" y="225" font-size="16" fill="#15803d" text-anchor="middle" font-weight="bold">T</text>
<rect x="215" y="198" width="65" height="42" rx="0" fill="#fde3dd" stroke="#1b2160" stroke-width="1"/>
<text x="247.5" y="225" font-size="16" fill="#e8553a" text-anchor="middle" font-weight="bold">F</text>
<rect x="280" y="198" width="65" height="42" rx="0" fill="#fde3dd" stroke="#1b2160" stroke-width="1"/>
<text x="312.5" y="225" font-size="16" fill="#e8553a" text-anchor="middle" font-weight="bold">F</text>
<rect x="345" y="198" width="65" height="42" rx="0" fill="#fff4d6" stroke="#1b2160" stroke-width="1"/>
<text x="377.5" y="225" font-size="16" fill="#15803d" text-anchor="middle" font-weight="bold">T</text>
<rect x="410" y="198" width="65" height="42" rx="0" fill="#dcf2e3" stroke="#1b2160" stroke-width="1"/>
<text x="442.5" y="225" font-size="16" fill="#15803d" text-anchor="middle" font-weight="bold">T</text>
<rect x="475" y="198" width="65" height="42" rx="0" fill="#fde3dd" stroke="#1b2160" stroke-width="1"/>
<text x="507.5" y="225" font-size="16" fill="#e8553a" text-anchor="middle" font-weight="bold">F</text>
<text x="280" y="266" font-size="13" fill="#b7791f" text-anchor="middle">gold cells: p is false, so the promise p → q was never tested, and it counts as true</text>
</g>
</svg>
```

A formula with $n$ variables has $2^n$ rows in its truth table. Since each row can independently come out T or F, there are $2^{2^n}$ different truth tables, that is, $2^{2^n}$ **Boolean functions** of $n$ variables. For $n = 2$ that is 16.

**Precedence.** Unless brackets say otherwise, $\neg$ binds tightest, then $\land$, then $\lor$, then $\to$, then $\leftrightarrow$. Implication groups to the right: $p \to q \to r$ means $p \to (q \to r)$. When in doubt, write the brackets.

### Ways of saying p → q

Exams love the English forms. All of these mean $p \to q$:

- if $p$ then $q$; $q$ if $p$; $q$ whenever $p$;
- $p$ only if $q$;
- $p$ is **sufficient** for $q$; $q$ is **necessary** for $p$;
- $q$ unless $\neg p$.

"Only if" is the one that trips people. "You may sit the exam only if you have an admit card" says: sitting $\to$ admit card. It does not promise that the card lets you in.

## Tautologies, equivalences and the laws you use

A formula is a **tautology** (valid) if it is true in every row, a **contradiction** (unsatisfiable) if it is false in every row, and a **contingency** otherwise. It is **satisfiable** if at least one row makes it true.

> A formula F is valid exactly when ¬F is unsatisfiable. Every validity question can be turned into a satisfiability question and back.

Two formulas are **logically equivalent**, written $A \equiv B$, if they have the same truth table, which is the same as saying $A \leftrightarrow B$ is a tautology.

The laws worth knowing by heart:

| Law | Statement |
|---|---|
| Double negation | $\neg\neg p \equiv p$ |
| De Morgan | $\neg(p \land q) \equiv \neg p \lor \neg q$, $\quad \neg(p \lor q) \equiv \neg p \land \neg q$ |
| Distributive | $p \land (q \lor r) \equiv (p \land q) \lor (p \land r)$, and with $\land, \lor$ swapped |
| Absorption | $p \lor (p \land q) \equiv p$, $\quad p \land (p \lor q) \equiv p$ |
| Implication | $p \to q \equiv \neg p \lor q$ |
| Contrapositive | $p \to q \equiv \neg q \to \neg p$ |
| Negated implication | $\neg(p \to q) \equiv p \land \neg q$ |
| Biconditional | $p \leftrightarrow q \equiv (p \to q) \land (q \to p)$ |
| Exportation | $(p \land q) \to r \equiv p \to (q \to r)$ |

```figure An implication has three relatives. The contrapositive is the same statement in disguise; the converse and inverse are a different statement, and they equal each other.
<svg viewBox="0 0 560 270" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Square of an implication, its converse, inverse and contrapositive, with diagonals showing which pairs are equivalent">
<rect width="560" height="270" fill="#f7f8fe"/>
<g font-family="sans-serif" font-size="14" fill="#1b2160">
<rect x="55" y="32" width="150" height="56" rx="10" fill="#fff" stroke="#2a3bd1" stroke-width="2.5"/>
<text x="130" y="57" font-size="17" fill="#1b2160" text-anchor="middle" font-weight="bold">p → q</text>
<text x="130" y="78" font-size="13" fill="#64748b" text-anchor="middle">implication</text>
<rect x="355" y="32" width="150" height="56" rx="10" fill="#fff" stroke="#b7791f" stroke-width="2.5"/>
<text x="430" y="57" font-size="17" fill="#1b2160" text-anchor="middle" font-weight="bold">q → p</text>
<text x="430" y="78" font-size="13" fill="#64748b" text-anchor="middle">converse</text>
<rect x="55" y="182" width="150" height="56" rx="10" fill="#fff" stroke="#b7791f" stroke-width="2.5"/>
<text x="130" y="207" font-size="17" fill="#1b2160" text-anchor="middle" font-weight="bold">¬p → ¬q</text>
<text x="130" y="228" font-size="13" fill="#64748b" text-anchor="middle">inverse</text>
<rect x="355" y="182" width="150" height="56" rx="10" fill="#fff" stroke="#2a3bd1" stroke-width="2.5"/>
<text x="430" y="207" font-size="17" fill="#1b2160" text-anchor="middle" font-weight="bold">¬q → ¬p</text>
<text x="430" y="228" font-size="13" fill="#64748b" text-anchor="middle">contrapositive</text>
<line x1="205" y1="60" x2="355" y2="60" stroke="#64748b" stroke-width="1.5" stroke-dasharray="5 4"/>
<text x="280" y="52" font-size="13" fill="#64748b" text-anchor="middle">swap</text>
<line x1="130" y1="88" x2="130" y2="182" stroke="#64748b" stroke-width="1.5" stroke-dasharray="5 4"/>
<text x="118" y="140" font-size="13" fill="#64748b" text-anchor="end">negate</text>
<line x1="430" y1="88" x2="430" y2="182" stroke="#64748b" stroke-width="1.5" stroke-dasharray="5 4"/>
<text x="442" y="140" font-size="13" fill="#64748b" text-anchor="start">negate</text>
<line x1="205" y1="210" x2="355" y2="210" stroke="#64748b" stroke-width="1.5" stroke-dasharray="5 4"/>
<text x="280" y="230" font-size="13" fill="#64748b" text-anchor="middle">swap</text>
<line x1="205" y1="82" x2="355" y2="188" stroke="#2a3bd1" stroke-width="3"/>
<line x1="205" y1="188" x2="355" y2="82" stroke="#b7791f" stroke-width="3"/>
<text x="280" y="118" font-size="13" fill="#1b2160" text-anchor="middle"></text>
<rect x="222" y="124" width="116" height="32" rx="0" fill="#f7f8fe" stroke="none" stroke-width="0"/>
<text x="280" y="137" font-size="13" fill="#2a3bd1" text-anchor="middle" font-weight="bold">same truth table</text>
<text x="280" y="153" font-size="13" fill="#b7791f" text-anchor="middle" font-weight="bold">as each other</text>
<text x="280" y="262" font-size="13" fill="#1b2160" text-anchor="middle">blue pair: always equal. gold pair: always equal. blue vs gold: not equal in general</text>
</g>
</svg>
```

### The quick way to test a tautology

Truth tables are safe but slow: 8 rows for three variables, 16 for four. Faster: **try to make the formula false**. An implication $A \to B$ is false only when $A$ is true and $B$ is false, so force that and see whether you reach a contradiction.

**Worked example 1.** Is $((p \to q) \land (q \to r)) \to (p \to r)$ a tautology?

To make it false we need the left side true and $p \to r$ false. So $p = T$ and $r = F$. Then $p \to q$ true forces $q = T$, and $q \to r$ true with $q = T$ forces $r = T$. But $r = F$. Contradiction, so no row makes the formula false. **It is a tautology** (the rule called hypothetical syllogism).

**Worked example 2.** Is $(p \to q) \to (q \to p)$ a tautology?

Make it false: need $p \to q$ true and $q \to p$ false, so $q = T$, $p = F$. Check: $p \to q$ is $F \to T$, true. We found a falsifying row with no contradiction, so **it is not a tautology**. This is the converse trap of the figure above.

## Normal forms and functional completeness

A **literal** is a variable or its negation. A formula is in

- **DNF** (disjunctive normal form) if it is an OR of ANDs of literals, like $(p \land \neg q) \lor (q \land r)$;
- **CNF** (conjunctive normal form) if it is an AND of ORs of literals, like $(p \lor q) \land (\neg p \lor r)$. Each OR-group is a **clause**.

Every formula has both forms. To get DNF straight from a truth table, take one AND-term for each true row (that term is a **minterm**). To get CNF, take one clause for each false row, a **maxterm**, which rules that row out. The full forms built this way are the canonical sum of products and product of sums.

The recipe by algebra: (1) remove $\leftrightarrow$ and $\to$ using the laws above, (2) push every $\neg$ inwards with De Morgan until it sits on a variable, (3) distribute.

**Worked example 3.** Put $\neg(p \to q) \lor (r \land p)$ into DNF and CNF.

Step 1 and 2: $\neg(p \to q) \equiv p \land \neg q$. So the formula is $(p \land \neg q) \lor (p \land r)$, which is already **DNF**.

For CNF, factor out $p$ by the distributive law: **$p \land (\neg q \lor r)$**. Check one row: $p = T, q = T, r = F$ makes both forms false. Good.

Why care? Satisfiability of a CNF formula (SAT) is the first problem proved NP-complete, and the resolution rule below works on clauses. Checking a DNF formula for satisfiability is easy: it is satisfiable unless every term contains some $x$ together with $\neg x$.

**Functional completeness.** A set of connectives is functionally complete if every Boolean function can be written with it. $\{\neg, \land, \lor\}$ is complete (that is what DNF shows), and so are $\{\neg, \land\}$, $\{\neg, \lor\}$ and $\{\neg, \to\}$. A single connective is enough: NAND ($\uparrow$) alone, or NOR ($\downarrow$) alone. With NAND, $\neg p \equiv p \uparrow p$ and $p \land q \equiv (p \uparrow q) \uparrow (p \uparrow q)$.

Sets that are **not** complete: $\{\land, \lor\}$ (every formula built from them is true when all variables are true, so it can never make $\neg p$), $\{\leftrightarrow, \neg\}$ and $\{\oplus\}$.

## Arguments and rules of inference

An **argument** has premises $P_1, \dots, P_k$ and a conclusion $C$. It is **valid** if $(P_1 \land \dots \land P_k) \to C$ is a tautology: whenever every premise is true, the conclusion is too. Validity is about form, not whether the premises are actually true.

| Rule | From | Conclude |
|---|---|---|
| Modus ponens | $p$, $p \to q$ | $q$ |
| Modus tollens | $\neg q$, $p \to q$ | $\neg p$ |
| Hypothetical syllogism | $p \to q$, $q \to r$ | $p \to r$ |
| Disjunctive syllogism | $p \lor q$, $\neg p$ | $q$ |
| Addition | $p$ | $p \lor q$ |
| Simplification | $p \land q$ | $p$ |
| Resolution | $p \lor q$, $\neg p \lor r$ | $q \lor r$ |

Two famous **invalid** forms: *affirming the consequent* ($q$ and $p \to q$, so $p$) and *denying the antecedent* ($\neg p$ and $p \to q$, so $\neg q$). "If the pipe burst, the floor is wet. The floor is wet. So the pipe burst." Someone may have spilt water.

**Worked example 4.** "If it rains, the match is called off. If the match is called off, I study. I did not study." What follows?

Let $r$: it rains, $m$: match called off, $s$: I study. Premises $r \to m$, $m \to s$, $\neg s$. Hypothetical syllogism gives $r \to s$; modus tollens with $\neg s$ gives **$\neg r$: it did not rain**. Also $\neg m$.

**Resolution proofs.** To show premises imply $C$, add $\neg C$ to the premises, write everything as clauses, and resolve pairs until you produce the empty clause (a contradiction).

**Worked example 5.** Show $p \lor q$, $\neg p \lor r$, $\neg q \lor r$ together imply $r$.

Add $\neg r$. Resolve $\neg p \lor r$ with $\neg r$: get $\neg p$. Resolve $\neg q \lor r$ with $\neg r$: get $\neg q$. Resolve $p \lor q$ with $\neg p$: get $q$. Resolve $q$ with $\neg q$: the empty clause. So **the premises imply $r$** (this is proof by cases).

You can always check such claims by brute force. The short program below tests the two formulas from worked examples 1 and 2, then hunts for a counter-model of a quantified claim we will meet shortly.

```python
from itertools import product

def is_tautology(f, n):
    return all(f(*v) for v in product([False, True], repeat=n))

imp = lambda a, b: (not a) or b

print(is_tautology(  # hypothetical syllogism, worked example 1
    lambda p, q, r: imp(imp(p, q) and imp(q, r), imp(p, r)), 3))
print(is_tautology(  # the converse trap, worked example 2
    lambda p, q: imp(imp(p, q), imp(q, p)), 2))
D = [0, 1]  # hunt for a counter-model of ∀x(P ∨ Q) → (∀x P ∨ ∀x Q)
for P in product([False, True], repeat=2):
    for Q in product([False, True], repeat=2):
        lhs = all(P[x] or Q[x] for x in D)
        rhs = all(P[x] for x in D) or all(Q[x] for x in D)
        if lhs and not rhs:
            print("counter-model: P =", P, "Q =", Q)
            break
    else:
        continue
    break
```

It prints `True`, `False`, and `counter-model: P = (False, True) Q = (True, False)`.

## First-order logic: predicates and quantifiers

"Every student in the hall has a calculator" cannot be split into propositions usefully. We need **predicates** (properties with blanks, like $S(x)$: "$x$ is a student") and **quantifiers**:

- $\forall x\, P(x)$: for every $x$ in the domain, $P(x)$ is true;
- $\exists x\, P(x)$: for at least one $x$ in the domain, $P(x)$ is true.

The truth of a quantified formula depends on the **domain**. $\forall x\,(x^2 \ge x)$ is true over the integers and false over the reals ($x = 1/2$). A variable inside the scope of a quantifier is **bound**; otherwise it is **free**, and a formula with free variables is not yet a proposition.

On a finite domain $\{a_1, \dots, a_n\}$, $\forall$ is a big AND and $\exists$ is a big OR. That one idea explains the negation rules:

$$\neg \forall x\, P(x) \equiv \exists x\, \neg P(x), \qquad \neg \exists x\, P(x) \equiv \forall x\, \neg P(x).$$

They are De Morgan's laws stretched across the domain.

### The two patterns of translation

> "All A are B" uses → inside ∀. "Some A is B" uses ∧ inside ∃.

- "Every student is smart": $\forall x\,(S(x) \to M(x))$. Writing $\forall x\,(S(x) \land M(x))$ says that everything in the domain is a smart student, which is far too strong.
- "Some student is smart": $\exists x\,(S(x) \land M(x))$. Writing $\exists x\,(S(x) \to M(x))$ is far too weak: any non-student makes it true.
- "No student is lazy": $\neg \exists x\,(S(x) \land L(x)) \equiv \forall x\,(S(x) \to \neg L(x))$.
- "Only students pass": $\forall x\,(P(x) \to S(x))$. "Only" reverses the arrow, as with "only if".
- "Not all birds fly": $\neg \forall x\,(B(x) \to F(x)) \equiv \exists x\,(B(x) \land \neg F(x))$.

**Worked example 6.** Negate "every train that leaves Delhi arrives late" and simplify.

$\neg \forall x\,(D(x) \to L(x)) \equiv \exists x\,\neg(D(x) \to L(x)) \equiv$ **$\exists x\,(D(x) \land \neg L(x))$**: some train leaving Delhi is not late.

### What distributes and what does not

| Always valid | Only one direction is valid |
|---|---|
| $\forall x\,(P \land Q) \equiv \forall x\, P \land \forall x\, Q$ | $\forall x\, P \lor \forall x\, Q \;\to\; \forall x\,(P \lor Q)$ |
| $\exists x\,(P \lor Q) \equiv \exists x\, P \lor \exists x\, Q$ | $\exists x\,(P \land Q) \;\to\; \exists x\, P \land \exists x\, Q$ |

The counter-model for the missing directions is a two-element domain where $P$ holds of one element and $Q$ of the other, exactly what the program found. Every element is "$P$ or $Q$", yet neither $P$ nor $Q$ holds of everything.

## Nested quantifiers

With a two-place predicate $L(x, y)$: "$x$ loves $y$", the order of quantifiers changes the meaning.

```figure Swapping the quantifiers changes the claim. On the left, each person loves someone, perhaps a different someone. On the right, a single person c is loved by everyone.
<svg viewBox="0 0 560 285" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Two panels. Left: everyone loves someone, each person points to a possibly different person. Right: someone is loved by everyone, all arrows go to one person">
<rect width="560" height="285" fill="#f7f8fe"/>
<g font-family="sans-serif" font-size="14" fill="#1b2160">
<rect x="30" y="20" width="240" height="250" rx="10" fill="#fff" stroke="#64748b" stroke-width="1"/>
<text x="150" y="45" font-size="16" fill="#1b2160" text-anchor="middle" font-weight="bold">∀x ∃y L(x, y)</text>
<line x1="94.3" y1="96.5" x2="197.1" y2="128.8" stroke="#2a3bd1" stroke-width="2"/>
<polygon points="205.7,131.5 195.8,133.1 198.5,124.5" fill="#2a3bd1" stroke="none" stroke-width="1"/>
<line x1="94.3" y1="140.5" x2="197.1" y2="172.8" stroke="#2a3bd1" stroke-width="2"/>
<polygon points="205.7,175.5 195.8,177.1 198.5,168.5" fill="#2a3bd1" stroke="none" stroke-width="1"/>
<line x1="92.7" y1="172" x2="199.7" y2="104.8" stroke="#2a3bd1" stroke-width="2"/>
<polygon points="207.3,100 202.1,108.6 197.3,101" fill="#2a3bd1" stroke="none" stroke-width="1"/>
<line x1="94.3" y1="219.5" x2="197.1" y2="187.2" stroke="#2a3bd1" stroke-width="2"/>
<polygon points="205.7,184.5 198.5,191.5 195.8,182.9" fill="#2a3bd1" stroke="none" stroke-width="1"/>
<circle cx="80" cy="92" r="14" fill="#fff" stroke="#1b2160" stroke-width="2"/>
<text x="80" y="97" font-size="14" fill="#1b2160" text-anchor="middle">a</text>
<circle cx="220" cy="92" r="14" fill="#fff" stroke="#1b2160" stroke-width="2"/>
<text x="220" y="97" font-size="14" fill="#1b2160" text-anchor="middle">a</text>
<circle cx="80" cy="136" r="14" fill="#fff" stroke="#1b2160" stroke-width="2"/>
<text x="80" y="141" font-size="14" fill="#1b2160" text-anchor="middle">b</text>
<circle cx="220" cy="136" r="14" fill="#fff" stroke="#1b2160" stroke-width="2"/>
<text x="220" y="141" font-size="14" fill="#1b2160" text-anchor="middle">b</text>
<circle cx="80" cy="180" r="14" fill="#fff" stroke="#1b2160" stroke-width="2"/>
<text x="80" y="185" font-size="14" fill="#1b2160" text-anchor="middle">c</text>
<circle cx="220" cy="180" r="14" fill="#fff" stroke="#1b2160" stroke-width="2"/>
<text x="220" y="185" font-size="14" fill="#1b2160" text-anchor="middle">c</text>
<circle cx="80" cy="224" r="14" fill="#fff" stroke="#1b2160" stroke-width="2"/>
<text x="80" y="229" font-size="14" fill="#1b2160" text-anchor="middle">d</text>
<circle cx="220" cy="224" r="14" fill="#fff" stroke="#1b2160" stroke-width="2"/>
<text x="220" y="229" font-size="14" fill="#1b2160" text-anchor="middle">d</text>
<text x="80" y="70" font-size="13" fill="#64748b" text-anchor="middle">x</text>
<text x="220" y="70" font-size="13" fill="#64748b" text-anchor="middle">y</text>
<rect x="300" y="20" width="240" height="250" rx="10" fill="#fff" stroke="#64748b" stroke-width="1"/>
<text x="420" y="45" font-size="16" fill="#1b2160" text-anchor="middle" font-weight="bold">∃y ∀x L(x, y)</text>
<line x1="362.7" y1="100" x2="469.7" y2="167.2" stroke="#e8553a" stroke-width="2"/>
<polygon points="477.3,172 467.3,171 472.1,163.4" fill="#e8553a" stroke="none" stroke-width="1"/>
<line x1="364.3" y1="140.5" x2="467.1" y2="172.8" stroke="#e8553a" stroke-width="2"/>
<polygon points="475.7,175.5 465.8,177.1 468.5,168.5" fill="#e8553a" stroke="none" stroke-width="1"/>
<line x1="365" y1="180" x2="466" y2="180" stroke="#e8553a" stroke-width="2"/>
<polygon points="475,180 466,184.5 466,175.5" fill="#e8553a" stroke="none" stroke-width="1"/>
<line x1="364.3" y1="219.5" x2="467.1" y2="187.2" stroke="#e8553a" stroke-width="2"/>
<polygon points="475.7,184.5 468.5,191.5 465.8,182.9" fill="#e8553a" stroke="none" stroke-width="1"/>
<circle cx="350" cy="92" r="14" fill="#fff" stroke="#1b2160" stroke-width="2"/>
<text x="350" y="97" font-size="14" fill="#1b2160" text-anchor="middle">a</text>
<circle cx="490" cy="92" r="14" fill="#fff" stroke="#1b2160" stroke-width="2"/>
<text x="490" y="97" font-size="14" fill="#1b2160" text-anchor="middle">a</text>
<circle cx="350" cy="136" r="14" fill="#fff" stroke="#1b2160" stroke-width="2"/>
<text x="350" y="141" font-size="14" fill="#1b2160" text-anchor="middle">b</text>
<circle cx="490" cy="136" r="14" fill="#fff" stroke="#1b2160" stroke-width="2"/>
<text x="490" y="141" font-size="14" fill="#1b2160" text-anchor="middle">b</text>
<circle cx="350" cy="180" r="14" fill="#fff" stroke="#1b2160" stroke-width="2"/>
<text x="350" y="185" font-size="14" fill="#1b2160" text-anchor="middle">c</text>
<circle cx="490" cy="180" r="14" fill="#fde3dd" stroke="#1b2160" stroke-width="2"/>
<text x="490" y="185" font-size="14" fill="#1b2160" text-anchor="middle">c</text>
<circle cx="350" cy="224" r="14" fill="#fff" stroke="#1b2160" stroke-width="2"/>
<text x="350" y="229" font-size="14" fill="#1b2160" text-anchor="middle">d</text>
<circle cx="490" cy="224" r="14" fill="#fff" stroke="#1b2160" stroke-width="2"/>
<text x="490" y="229" font-size="14" fill="#1b2160" text-anchor="middle">d</text>
<text x="350" y="70" font-size="13" fill="#64748b" text-anchor="middle">x</text>
<text x="490" y="70" font-size="13" fill="#64748b" text-anchor="middle">y</text>
<text x="150" y="258" font-size="13" fill="#2a3bd1" text-anchor="middle">each x finds its own y</text>
<text x="420" y="258" font-size="13" fill="#e8553a" text-anchor="middle">one y works for every x</text>
</g>
</svg>
```

- $\forall x\, \exists y\, L(x, y)$: everyone loves someone. The $y$ may depend on $x$.
- $\exists y\, \forall x\, L(x, y)$: there is one person whom everyone loves.

The second implies the first (if $c$ is loved by all, then everyone loves someone, namely $c$). The first does not imply the second, as the left panel shows. Same-type quantifiers do commute: $\forall x \forall y \equiv \forall y \forall x$ and $\exists x \exists y \equiv \exists y \exists x$.

A neat way to remember: **$\exists\forall \to \forall\exists$ is valid; the reverse is not.**

**Worked example 7.** Over the integers, decide each statement.

1. $\forall x\, \exists y\,(x + y = 0)$: take $y = -x$. **True.**
2. $\exists y\, \forall x\,(x + y = 0)$: a single $y$ would need $x = -y$ for every $x$. **False.**
3. $\forall x\, \exists y\,(y > x)$: take $y = x + 1$. **True.** Over $\{1, 2, 3\}$ it is false, since $x = 3$ fails.
4. $\exists x\, \forall y\,(x \le y)$: a least integer. **False** over the integers, **true** over the natural numbers ($x = 0$ or $1$).

**Worked example 8 (exam style).** Translate "every student has a friend who is not a student", using $S(x)$ and $F(x, y)$: "$y$ is a friend of $x$".

For each student $x$ there must exist a $y$ who is a friend and not a student: **$\forall x\,\big(S(x) \to \exists y\,(F(x, y) \land \neg S(y))\big)$**. Its negation, pushing $\neg$ inwards step by step, is $\exists x\,\big(S(x) \land \forall y\,(F(x, y) \to S(y))\big)$: some student's friends are all students.

**Worked example 9 (GATE pattern).** Which is equivalent to $\neg \exists x\,\big(\forall y\, \alpha \land \forall z\, \beta\big)$?

Push the negation through: $\forall x\,\neg(\forall y\, \alpha \land \forall z\, \beta) \equiv \forall x\,(\neg\forall y\,\alpha \lor \neg\forall z\,\beta) \equiv$ **$\forall x\,(\exists y\,\neg\alpha \lor \exists z\,\neg\beta)$**. One could also write $\forall x\,(\forall y\,\alpha \to \exists z\,\neg\beta)$: the same thing, by $A \to B \equiv \neg A \lor B$. Exam options often hide the right answer in this second shape.

## Shortcuts and traps

- **Falsify, don't tabulate.** To check $A \to B$ for validity, assume $A$ true and $B$ false, and look for a contradiction. Usually two or three lines.
- **$p \to q$ is false in one row only.** Every "is it a tautology" question about implication is really about that row.
- **Vacuous truth.** "Every unicorn in this room is purple" is true, because there are no unicorns: $\forall x\,(U(x) \to P(x))$ holds when $U$ is always false.
- **The converse and the inverse are equivalent to each other**, not to the original. The contrapositive is the original.
- **"Unless" means "or".** "I will fail unless I study" is $\neg s \to f$, which is $s \lor f$.
- **Wrong connective under a quantifier** is the most common GATE trap: $\forall$ wants $\to$, $\exists$ wants $\land$.
- **Order of mixed quantifiers matters**; order of like quantifiers does not.
- **Counting:** $2^{2^n}$ Boolean functions on $n$ variables; a full truth table has $2^n$ rows.
- **Valid is not the same as true premises.** An argument can be valid with false premises and a false conclusion. Soundness asks for both validity and true premises.
- **Satisfiable is not the same as valid.** $p \lor q$ is satisfiable but not valid; $p \land \neg p$ is neither; $p \lor \neg p$ is both.

## Test yourself

<details><summary>1. Is the formula (p and (p implies q)) implies q a tautology? Which rule is it?</summary>

Yes. To falsify, $q = F$ and $p \land (p \to q) = T$, so $p = T$ and then $p \to q = T \to F = F$. Contradiction. It is **modus ponens** written as one formula.
</details>

<details><summary>2. Write "you can enter only if you have a ticket or you are a member" in symbols.</summary>

With $e$: enter, $t$: ticket, $m$: member: $e \to (t \lor m)$. "Only if" puts the condition after the arrow.
</details>

<details><summary>3. Give the CNF of p if and only if q.</summary>

$p \leftrightarrow q \equiv (p \to q) \land (q \to p) \equiv (\neg p \lor q) \land (\neg q \lor p)$. The two clauses rule out the rows $(T, F)$ and $(F, T)$.
</details>

<details><summary>4. Show that the set made of AND and OR alone is not functionally complete.</summary>

Any formula built only from $\land$ and $\lor$ is true when all its variables are true (prove it by induction on the formula). But $\neg p$ is false when $p$ is true, so it cannot be built. Hence $\{\land, \lor\}$ is **not complete**.
</details>

<details><summary>5. Over the domain of all people, does "there is someone whom everybody admires" imply "everybody admires someone"? And the other way?</summary>

$\exists y\, \forall x\, A(x, y) \to \forall x\, \exists y\, A(x, y)$ is **valid**: the admired person works as the "someone" for every $x$. The reverse is **not valid**: everyone may admire a different person.
</details>

<details><summary>6. Negate the statement: for every epsilon greater than 0 there is a delta greater than 0 such that for all x, if the distance from x to a is less than delta, then the distance from f(x) to f(a) is less than epsilon.</summary>

The statement is $\forall \varepsilon > 0\; \exists \delta > 0\; \forall x\,(|x - a| < \delta \to |f(x) - f(a)| < \varepsilon)$. Flip every quantifier and negate the inside:

$\exists \varepsilon > 0\; \forall \delta > 0\; \exists x\,(|x - a| < \delta \land |f(x) - f(a)| \ge \varepsilon)$.

In words: $f$ is not continuous at $a$.
</details>

<details><summary>7. How many Boolean functions of 3 variables are there, and how many of them are true on exactly half their rows?</summary>

There are $2^{2^3} = 2^8 = 256$ functions. A table has 8 rows; choosing which 4 are true gives $\binom{8}{4} = 70$ functions.
</details>
