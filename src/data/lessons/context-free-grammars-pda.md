---
slug: context-free-grammars-pda
title: Context-free grammars and pushdown automata
subject: Theory of computation
unit: Context-free languages
exams: gate, tifr, cmi, iiith, jest
level: Beginner to exam level
summary: How grammars describe nested structure that no finite automaton can handle, how to write and test a grammar, why ambiguity matters, how to convert to Chomsky and Greibach normal form and run the CYK algorithm, and how a pushdown automaton with one stack recognises exactly the same languages.
refs:
  - MIT OpenCourseWare 18.404J: Theory of Computation (Michael Sipser), lectures 4 and 5 | https://ocw.mit.edu/courses/18-404j-theory-of-computation-fall-2020/
  - NPTEL: Theory of Computation (IIT Kanpur) | https://nptel.ac.in/courses/106104028
  - Wikipedia: Context-free grammar | https://en.wikipedia.org/wiki/Context-free_grammar
  - Wikipedia: CYK algorithm | https://en.wikipedia.org/wiki/CYK_algorithm
  - Wikipedia: Deterministic context-free language | https://en.wikipedia.org/wiki/Deterministic_context-free_language
---

## Brackets that a finite automaton cannot check

Type `((a + b) * (c - d))` into any calculator and it knows the brackets match. Now try to build a [finite automaton](/lessons/finite-automata) that accepts exactly the strings of balanced brackets. You will fail, and the reason is simple: after reading a thousand `(` the machine must remember the number 1000, so that it can insist on exactly a thousand `)`. A DFA has a fixed number of states, so for a long enough string it has run out of ways to remember the count.

Yet balanced brackets are easy to *describe* with a rule that refers to itself:

> A balanced string is either empty, or a balanced string wrapped in brackets, or two balanced strings side by side.

Written as rewriting rules, that is

$$S \to (S) \mid SS \mid \varepsilon.$$

This lesson is about rules of exactly this kind. They are called **context-free grammars**, and they are how every programming language's syntax is written down. The machine that matches them is a finite automaton with one addition, a **stack**, and that is the right amount of memory: enough to match nested pairs, not enough to compare three things at once.

## Grammars, derivations and parse trees

A **context-free grammar** (CFG) is a 4-tuple $G = (V, \Sigma, R, S)$:

- $V$, a finite set of **variables** (non-terminals), written in capitals;
- $\Sigma$, the **terminals**, the letters that appear in the final strings;
- $R$, the **rules** (productions), each of the form $A \to \alpha$ with $A \in V$ and $\alpha$ any string of variables and terminals;
- $S \in V$, the start variable.

"Context-free" means the left side of every rule is a single variable. You may replace $A$ by $\alpha$ wherever $A$ appears, whatever surrounds it.

A **derivation** starts from $S$ and applies rules one at a time until only terminals are left. The set of all terminal strings you can reach is the language $L(G)$. Take the usual grammar for arithmetic:

$$E \to E + T \mid T, \qquad T \to T * F \mid F, \qquad F \to (E) \mid \mathrm{id}.$$

A **leftmost derivation** always rewrites the leftmost variable:

$$E \Rightarrow E{+}T \Rightarrow T{+}T \Rightarrow F{+}T \Rightarrow \mathrm{id}{+}T \Rightarrow \mathrm{id}{+}T{*}F \Rightarrow \mathrm{id}{+}F{*}F \Rightarrow \mathrm{id}{+}\mathrm{id}{*}F \Rightarrow \mathrm{id}{+}\mathrm{id}{*}\mathrm{id}.$$

A **rightmost derivation** always rewrites the rightmost one. Both take 8 steps here and both correspond to the same **parse tree**: the tree with $E$ at the root, each rule drawn as a node with its right side as children, and the string read off the leaves from left to right. A parse tree forgets the order in which rules were applied and keeps only the structure, which is what a compiler needs.

> Parse trees, leftmost derivations and rightmost derivations are in one-to-one correspondence. Count any one of them and you have counted the others.

### How to write a grammar

The skill is the same as for DFAs: decide what must be matched with what, and produce the matched parts **at the same time**, from the outside in.

| Language | Grammar | The idea |
|---|---|---|
| $\{a^n b^n : n \ge 0\}$ | $S \to aSb \mid \varepsilon$ | each step adds one $a$ and its partner $b$ |
| palindromes over $\{a,b\}$ | $S \to aSa \mid bSb \mid a \mid b \mid \varepsilon$ | grow from the middle outwards |
| $\{a^i b^j c^k : i = j + k\}$ | $S \to aSc \mid T,\ T \to aTb \mid \varepsilon$ | pair the outer $a$s with $c$s, the inner ones with $b$s |
| $\{a^m b^n : m \ne n\}$ | $S \to aSb \mid A \mid B,\ A \to aA \mid a,\ B \to bB \mid b$ | match pairs, then insist on at least one extra $a$ or extra $b$ |
| equal numbers of $a$ and $b$ | $S \to aSbS \mid bSaS \mid \varepsilon$ | the first letter is matched by the point where the count first returns to zero |

Every one of these was checked by generating all strings up to length 8 from the grammar and comparing with the strings that satisfy the description. Do the same in your head with small cases before you trust a grammar: generate the three shortest strings, and try one string that should be rejected.

The last row needs an argument. Walk along a string with equal counts, keeping a score (+1 for $a$, −1 for $b$). If it starts with $a$, the score first comes back to 0 at some $b$; between them is a balanced string, and after that $b$ another balanced string. That is exactly $aSbS$. The case starting with $b$ is symmetric.

## Ambiguity

A grammar is **ambiguous** if some string has two different parse trees (equivalently, two leftmost derivations). The grammar $E \to E + E \mid E * E \mid \mathrm{id}$ generates the same strings as the three-level grammar above, but `id + id * id` has two trees:

```figure The ambiguous grammar E → E+E | E*E | id gives two parse trees for id + id * id. Only the left one gives multiplication the higher precedence.
<svg viewBox="0 0 660 290" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Two different parse trees for id + id * id: on the left plus is at the root, on the right times is at the root">
<rect width="660" height="290" fill="#f7f8fe"/>
<g font-family="sans-serif" font-size="16" text-anchor="middle">
<line x1="160" y1="48" x2="70" y2="84" stroke="#64748b" stroke-width="1.6"/>
<line x1="160" y1="48" x2="160" y2="84" stroke="#64748b" stroke-width="1.6"/>
<line x1="160" y1="48" x2="250" y2="84" stroke="#64748b" stroke-width="1.6"/>
<line x1="70" y1="108" x2="70" y2="144" stroke="#64748b" stroke-width="1.6"/>
<line x1="250" y1="108" x2="195" y2="144" stroke="#64748b" stroke-width="1.6"/>
<line x1="250" y1="108" x2="250" y2="144" stroke="#64748b" stroke-width="1.6"/>
<line x1="250" y1="108" x2="305" y2="144" stroke="#64748b" stroke-width="1.6"/>
<line x1="195" y1="168" x2="195" y2="204" stroke="#64748b" stroke-width="1.6"/>
<line x1="305" y1="168" x2="305" y2="204" stroke="#64748b" stroke-width="1.6"/>
<text x="160" y="45" fill="#2a3bd1" font-weight="bold">E</text>
<text x="70" y="105" fill="#2a3bd1" font-weight="bold">E</text>
<text x="160" y="105" fill="#e8553a" font-weight="bold">+</text>
<text x="250" y="105" fill="#2a3bd1" font-weight="bold">E</text>
<text x="70" y="165" fill="#15803d" font-weight="bold">id</text>
<text x="195" y="165" fill="#2a3bd1" font-weight="bold">E</text>
<text x="250" y="165" fill="#e8553a" font-weight="bold">*</text>
<text x="305" y="165" fill="#2a3bd1" font-weight="bold">E</text>
<text x="195" y="225" fill="#15803d" font-weight="bold">id</text>
<text x="305" y="225" fill="#15803d" font-weight="bold">id</text>
<line x1="490" y1="48" x2="400" y2="84" stroke="#64748b" stroke-width="1.6"/>
<line x1="490" y1="48" x2="490" y2="84" stroke="#64748b" stroke-width="1.6"/>
<line x1="490" y1="48" x2="580" y2="84" stroke="#64748b" stroke-width="1.6"/>
<line x1="400" y1="108" x2="345" y2="144" stroke="#64748b" stroke-width="1.6"/>
<line x1="400" y1="108" x2="400" y2="144" stroke="#64748b" stroke-width="1.6"/>
<line x1="400" y1="108" x2="455" y2="144" stroke="#64748b" stroke-width="1.6"/>
<line x1="580" y1="108" x2="580" y2="144" stroke="#64748b" stroke-width="1.6"/>
<line x1="345" y1="168" x2="345" y2="204" stroke="#64748b" stroke-width="1.6"/>
<line x1="455" y1="168" x2="455" y2="204" stroke="#64748b" stroke-width="1.6"/>
<text x="490" y="45" fill="#2a3bd1" font-weight="bold">E</text>
<text x="400" y="105" fill="#2a3bd1" font-weight="bold">E</text>
<text x="490" y="105" fill="#e8553a" font-weight="bold">*</text>
<text x="580" y="105" fill="#2a3bd1" font-weight="bold">E</text>
<text x="345" y="165" fill="#2a3bd1" font-weight="bold">E</text>
<text x="400" y="165" fill="#e8553a" font-weight="bold">+</text>
<text x="455" y="165" fill="#2a3bd1" font-weight="bold">E</text>
<text x="580" y="165" fill="#15803d" font-weight="bold">id</text>
<text x="345" y="225" fill="#15803d" font-weight="bold">id</text>
<text x="455" y="225" fill="#15803d" font-weight="bold">id</text>
<line x1="330" y1="20" x2="330" y2="250" stroke="#dfe3f6" stroke-width="2"/>
<text x="165" y="272" font-size="14" fill="#1b2160">+ at the root: id + (id * id)</text><text x="495" y="272" font-size="14" fill="#1b2160">* at the root: (id + id) * id</text>
</g></svg>
```

For a calculator this is not a matter of taste: with $\mathrm{id}=2, 3, 4$ the left tree means $2 + 12 = 14$ and the right tree $5 \times 4 = 20$. The cure is the layered grammar $E, T, F$: each layer handles one precedence level (deeper layer, tighter binding), and **left recursion** like $E \to E + T$ makes the operator **left-associative**, so $a - b - c$ means $(a-b)-c$.

Facts the exams test:

- With $E \to E + E \mid \mathrm{id}$, the string with $n$ operands has $C_{n-1}$ parse trees, the Catalan number. For 4 operands that is $C_3 = 5$.
- The **dangling else**: $S \to \text{if } E \text{ then } S \mid \text{if } E \text{ then } S \text{ else } S \mid \text{other}$ is ambiguous, because in `if a then if b then x else y` the `else` can belong to either `if`. Languages fix it by the rule "else matches the nearest unmatched if".
- $S \to aSbS \mid bSaS \mid \varepsilon$ is ambiguous: `abab` is $a\,\varepsilon\,b\,(ab)$ and also $a\,(ba)\,b\,\varepsilon$.
- Some languages are **inherently ambiguous**: every grammar for them is ambiguous. The standard example is $\{a^i b^j c^k : i = j \text{ or } j = k\}$; strings with $i = j = k$ can always be produced both ways.
- Whether a given CFG is ambiguous is **undecidable** (it reduces from Post's correspondence problem; see [decidability](/lessons/decidability)).

## Cleaning up and normal forms

Real grammars contain junk. Before converting to a normal form, remove it in this order:

1. **ε-rules** $A \to \varepsilon$: find every *nullable* variable (one that can derive $\varepsilon$), then for each rule add copies with nullable variables left out. Keep $S \to \varepsilon$ only if $\varepsilon \in L$, using a fresh start variable that never appears on a right side.
2. **Unit rules** $A \to B$: replace by $A \to \beta$ for every non-unit rule $B \to \beta$ reachable through unit rules.
3. **Useless variables**: first delete variables that generate no terminal string, *then* delete variables that cannot be reached from $S$. Doing it in the other order can leave junk behind.

### Chomsky normal form

Every rule is $A \to BC$ (two variables) or $A \to a$ (one terminal), plus possibly $S \to \varepsilon$. Converting $S \to aSb \mid \varepsilon$:

1. New start: $S_0 \to S$.
2. Remove $\varepsilon$: $S \to aSb \mid ab$, $S_0 \to S \mid \varepsilon$.
3. Remove the unit rule: $S_0 \to aSb \mid ab \mid \varepsilon$.
4. Replace terminals inside long rules: $A \to a$, $B \to b$, so $S \to ASB \mid AB$.
5. Break long rules into pairs: $S \to AX$, $X \to SB$.

Result: $S_0 \to AX \mid AB \mid \varepsilon,\ S \to AX \mid AB,\ X \to SB,\ A \to a,\ B \to b$.

Why bother? In CNF a parse tree is a binary tree whose leaves hang off single-child nodes, so:

- a string of length $n \ge 1$ has a derivation of **exactly $2n - 1$ steps** ($n - 1$ steps of type $A \to BC$ to make $n$ variables, then $n$ steps of type $A \to a$);
- a parse tree whose longest root-to-leaf path has $h$ variables yields a string of length at most $2^{h-1}$, which is the engine of the [pumping lemma for CFLs](/lessons/pumping-lemma-and-closure).

### Greibach normal form

Every rule is $A \to a\alpha$: one terminal followed by any number of variables. Each step of a derivation then produces exactly one terminal, so a string of length $n$ takes **exactly $n$ steps**. GNF needs left recursion removed first, and it is the grammar-side picture of a PDA that reads one input letter on every move.

## The CYK algorithm: is this string in the language?

Given a grammar in CNF and a string $w$ of length $n$, the Cocke–Younger–Kasami algorithm decides whether $w \in L(G)$ by dynamic programming. Let $T[i, \ell]$ be the set of variables that derive the substring of length $\ell$ starting at position $i$.

- Length 1: $T[i,1]$ holds every $A$ with a rule $A \to w_i$.
- Length $\ell$: $A \in T[i,\ell]$ if there is a rule $A \to BC$ and a split $k$ with $B \in T[i,k]$ and $C \in T[i+k, \ell-k]$.
- Accept if $S \in T[1, n]$.

There are $O(n^2)$ cells and each tries $O(n)$ splits, so CYK runs in $O(n^3 \cdot |G|)$ time.

### Worked example

Grammar: $S \to AB \mid BC$, $A \to BA \mid a$, $B \to CC \mid b$, $C \to AB \mid a$. String: `baaba`.

```figure The CYK table for baaba. Row ℓ lists, for each starting position, the variables that derive the substring of length ℓ. S in the top cell means the whole string is generated.
<svg viewBox="0 0 560 330" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="CYK triangle for the string baaba: bottom row has the variables for single letters, the top cell contains S so the string is accepted">
<rect width="560" height="330" fill="#f7f8fe"/>
<g font-family="sans-serif" font-size="14" text-anchor="middle" fill="#1b2160">
<rect x="50" y="250" width="92" height="40" fill="#ffffff" stroke="#2a3bd1" stroke-width="1.5"/>
<text x="96" y="275">B</text>
<rect x="142" y="250" width="92" height="40" fill="#ffffff" stroke="#2a3bd1" stroke-width="1.5"/>
<text x="188" y="275">A,C</text>
<rect x="234" y="250" width="92" height="40" fill="#ffffff" stroke="#2a3bd1" stroke-width="1.5"/>
<text x="280" y="275">A,C</text>
<rect x="326" y="250" width="92" height="40" fill="#ffffff" stroke="#2a3bd1" stroke-width="1.5"/>
<text x="372" y="275">B</text>
<rect x="418" y="250" width="92" height="40" fill="#ffffff" stroke="#2a3bd1" stroke-width="1.5"/>
<text x="464" y="275">A,C</text>
<text x="28" y="275" fill="#64748b" font-size="13">1</text>
<rect x="96" y="210" width="92" height="40" fill="#ffffff" stroke="#2a3bd1" stroke-width="1.5"/>
<text x="142" y="235">S,A</text>
<rect x="188" y="210" width="92" height="40" fill="#ffffff" stroke="#2a3bd1" stroke-width="1.5"/>
<text x="234" y="235">B</text>
<rect x="280" y="210" width="92" height="40" fill="#ffffff" stroke="#2a3bd1" stroke-width="1.5"/>
<text x="326" y="235">S,C</text>
<rect x="372" y="210" width="92" height="40" fill="#ffffff" stroke="#2a3bd1" stroke-width="1.5"/>
<text x="418" y="235">S,A</text>
<text x="28" y="235" fill="#64748b" font-size="13">2</text>
<rect x="142" y="170" width="92" height="40" fill="#eef0f6" stroke="#2a3bd1" stroke-width="1.5"/>
<text x="188" y="195">∅</text>
<rect x="234" y="170" width="92" height="40" fill="#ffffff" stroke="#2a3bd1" stroke-width="1.5"/>
<text x="280" y="195">B</text>
<rect x="326" y="170" width="92" height="40" fill="#ffffff" stroke="#2a3bd1" stroke-width="1.5"/>
<text x="372" y="195">B</text>
<text x="28" y="195" fill="#64748b" font-size="13">3</text>
<rect x="188" y="130" width="92" height="40" fill="#eef0f6" stroke="#2a3bd1" stroke-width="1.5"/>
<text x="234" y="155">∅</text>
<rect x="280" y="130" width="92" height="40" fill="#ffffff" stroke="#2a3bd1" stroke-width="1.5"/>
<text x="326" y="155">S,A,C</text>
<text x="28" y="155" fill="#64748b" font-size="13">4</text>
<rect x="234" y="90" width="92" height="40" fill="#fde7e1" stroke="#e8553a" stroke-width="2.5"/>
<text x="280" y="115" font-weight="bold">S,A,C</text>
<text x="28" y="115" fill="#64748b" font-size="13">5</text>
<text x="96" y="316" font-size="18" font-family="ui-monospace,monospace" font-weight="bold">b</text>
<text x="188" y="316" font-size="18" font-family="ui-monospace,monospace" font-weight="bold">a</text>
<text x="280" y="316" font-size="18" font-family="ui-monospace,monospace" font-weight="bold">a</text>
<text x="372" y="316" font-size="18" font-family="ui-monospace,monospace" font-weight="bold">b</text>
<text x="464" y="316" font-size="18" font-family="ui-monospace,monospace" font-weight="bold">a</text>
<text x="28" y="76" fill="#64748b" font-size="13">length</text>
<text x="342" y="106" text-anchor="start" fill="#e8553a" font-size="14">S is here,</text><text x="342" y="124" text-anchor="start" fill="#e8553a" font-size="14">so accepted</text>
</g></svg>
```

Read one cell to see the rule. Take the substring `aab` (positions 2 to 4, row 3, second cell). Splits: `a | ab` gives $\{A,C\} \times \{S,C\}$, pairs $AS, AC, CS, CC$; only $CC$ is a right side, giving $B$. Split `aa | b` gives $\{B\} \times \{B\}$, pair $BB$, which nothing produces. So the cell is $\{B\}$. The top cell contains $S$, so **`baaba` is in the language**.

The same computation in Python:

```python
G = {'S': ['AB', 'BC'], 'A': ['BA', 'a'], 'B': ['CC', 'b'], 'C': ['AB', 'a']}

def cyk(w):
    n = len(w)
    T = {(i, 1): {X for X, rs in G.items() if w[i] in rs} for i in range(n)}
    for l in range(2, n + 1):
        for i in range(n - l + 1):
            T[(i, l)] = {X for X, rs in G.items() for r in rs if len(r) == 2
                         for k in range(1, l)
                         if r[0] in T[(i, k)] and r[1] in T[(i + k, l - k)]}
    return T[(0, n)]

print(sorted(cyk("baaba")), 'S' in cyk("baaba"))   # ['A', 'C', 'S'] True
print(sorted(cyk("abab")), 'S' in cyk("abab"))     # [] False
```

## Pushdown automata

A **pushdown automaton** (PDA) is an NFA with a stack. On each move it looks at its state, the next input symbol (or reads nothing, an ε-move), and the symbol on top of the stack; it then changes state and replaces the top symbol by a string (pushing, popping or both). Formally $P = (Q, \Sigma, \Gamma, \delta, q_0, Z_0, F)$ with

$$\delta : Q \times (\Sigma \cup \{\varepsilon\}) \times \Gamma \to \text{finite subsets of } Q \times \Gamma^*.$$

$Z_0$ is the symbol at the bottom of the stack at the start, so the machine can tell when the stack is empty.

Here is a PDA for $\{a^n b^n : n \ge 0\}$. It pushes an $A$ for every $a$, pops one for every $b$, and accepts when it sees the bottom marker again:

```figure A PDA for aⁿbⁿ. The stack is the counter: one A per a, popped by each b. Reaching q₂ with the input used up means accept.
<svg viewBox="0 0 600 270" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Pushdown automaton for a to the n b to the n with states q0, q1 and accepting q2">
<rect width="600" height="270" fill="#f7f8fe"/>
<defs><marker id="pa" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="#55608f"/></marker></defs>
<g font-family="sans-serif" font-size="14" text-anchor="middle" fill="#1b2160">
<line x1="40" y1="140" x2="94" y2="140" stroke="#55608f" stroke-width="1.8" marker-end="url(#pa)"/><text x="52" y="130" font-size="13">start</text>
<circle cx="120" cy="140" r="26" fill="#fff" stroke="#2a3bd1" stroke-width="2"/><text x="120" y="145">q₀</text>
<circle cx="320" cy="140" r="26" fill="#fff" stroke="#2a3bd1" stroke-width="2"/><text x="320" y="145">q₁</text>
<circle cx="510" cy="140" r="26" fill="#fff" stroke="#2a3bd1" stroke-width="2"/><circle cx="510" cy="140" r="21" fill="none" stroke="#2a3bd1" stroke-width="1.5"/><text x="510" y="145">q₂</text>
<path d="M106 118 C 85 60, 155 60, 134 118" fill="none" stroke="#55608f" stroke-width="1.8" marker-end="url(#pa)"/>
<text x="120" y="40" fill="#2a3bd1">a, Z₀ / A Z₀</text><text x="120" y="60" fill="#2a3bd1">a, A / A A</text>
<line x1="146" y1="140" x2="292" y2="140" stroke="#55608f" stroke-width="1.8" marker-end="url(#pa)"/><text x="220" y="130" fill="#e8553a">b, A / ε</text>
<path d="M306 118 C 285 60, 355 60, 334 118" fill="none" stroke="#55608f" stroke-width="1.8" marker-end="url(#pa)"/><text x="320" y="55" fill="#e8553a">b, A / ε</text>
<line x1="346" y1="140" x2="482" y2="140" stroke="#55608f" stroke-width="1.8" marker-end="url(#pa)"/><text x="414" y="130">ε, Z₀ / Z₀</text>
<path d="M136 162 Q 320 250 494 162" fill="none" stroke="#55608f" stroke-width="1.8" marker-end="url(#pa)"/><text x="320" y="225">ε, Z₀ / Z₀ (the empty string)</text>
<text x="300" y="258" font-size="13" fill="#64748b">label "x, T / γ": read x with T on top of the stack, replace T by γ</text>
</g></svg>
```

A run is a sequence of configurations (state, unread input, stack, top first). On `aabb`:

$$(q_0, aabb, Z_0) \vdash (q_0, abb, AZ_0) \vdash (q_0, bb, AAZ_0) \vdash (q_1, b, AZ_0) \vdash (q_1, \varepsilon, Z_0) \vdash (q_2, \varepsilon, Z_0).$$

On `aab` the run ends in $(q_1, \varepsilon, AZ_0)$ with no move possible, so it rejects. On `abab` the machine is in $q_1$ reading an $a$ with no rule for it, and rejects.

### Acceptance by final state or by empty stack

A PDA can accept when it ends in a state of $F$, or when its stack becomes completely empty. For **non-deterministic** PDAs the two give exactly the same class of languages: each kind can be converted to the other by adding a new bottom marker and a cleaning-up state.

### Guessing helps a PDA

$L = \{ww^R : w \in \{a,b\}^*\}$ (even palindromes) is accepted by a PDA that pushes symbols, **guesses** with an ε-move that it has reached the middle, then pops and matches. A deterministic machine has no way to know where the middle is. Compare $\{wcw^R\}$, where the marker $c$ announces the middle: that one needs no guess.

### PDAs and grammars are equivalent

**Theorem.** A language is context-free if and only if some PDA accepts it.

- *Grammar to PDA*: one state is enough. Push $S$. If the top is a variable $A$, replace it by the right side of any rule $A \to \alpha$ (a guess). If the top is a terminal, pop it if it matches the next input letter. Accept on empty stack. The stack holds the unfinished part of a leftmost derivation.
- *PDA to grammar*: make a variable $[pXq]$ for "starting in state $p$ with $X$ on top, the machine can reach state $q$ having popped exactly that $X$". Rules follow from the moves. It is long but mechanical.

## Deterministic PDAs and DCFLs

A PDA is **deterministic** (DPDA) if in every situation at most one move is possible, counting ε-moves: if there is an ε-move for $(q, X)$, there is no move that reads a letter with $(q, X)$. Languages accepted by DPDAs (by final state) are the **deterministic context-free languages** (DCFLs).

$$\text{regular} \subsetneq \text{DCFL} \subsetneq \text{CFL}.$$

- $\{a^n b^n\}$, $\{wcw^R\}$, balanced brackets and the syntax of most programming languages are DCFLs.
- $\{ww^R\}$ and $\{a^n b^n\} \cup \{a^n b^{2n}\}$ are context-free but **not** deterministic. In the second, after reading $a^n b^n$ the machine must decide whether to accept now or keep going, and the information it needs has been popped.
- DCFLs are **closed under complement** (swap accepting states, after handling ε-loops), but **not** under union, intersection, concatenation, star or reversal. CFLs are the other way round on complement and union.
- Every DCFL has an **unambiguous** grammar; in fact DCFLs are exactly the languages of LR(1) grammars, which is why the [parsers in compilers](/lessons/lexing-and-parsing) are built around them. So an inherently ambiguous language is never a DCFL.
- For DPDAs, acceptance by empty stack is **weaker** than by final state: it only gives DCFLs with the *prefix property* (no string in the language is a proper prefix of another). $\{a, aa\}$ is regular but no DPDA accepts it by empty stack, because after reading $a$ the stack must be empty and the machine stops.
- Adding a second stack gives a machine as powerful as a [Turing machine](/lessons/turing-machines).

### What can be decided about CFGs

| Question | Decidable? |
|---|---|
| Is $w \in L(G)$? | Yes, CYK in $O(n^3)$ |
| Is $L(G)$ empty? Is it finite? | Yes (generating variables; cycles in the variable graph) |
| Is $G$ ambiguous? | No |
| Is $L(G) = \Sigma^*$? Is $L(G_1) = L(G_2)$? Is $L(G_1) \cap L(G_2) = \emptyset$? | No |
| Is $L(G)$ regular? | No |
| Is $L(D_1) = L(D_2)$ for two DPDAs? | Yes (Sénizergues, 1997), a deep result |
| Is $L(D) = \Sigma^*$ for a DPDA? | Yes: complement it, test emptiness |

## Shortcuts and traps

- **"Needs a stack" test.** If checking membership needs to match one unbounded count against one other, in nested order, it is context-free. If it needs two independent comparisons at once ($a^n b^n c^n$) or a crossing match ($ww$), it is not.
- **Count steps fast.** CNF: $2n - 1$ steps for a string of length $n$. GNF: $n$ steps. For $n = 7$ that is 13 and 7.
- **Ambiguous grammar, unambiguous language.** $E \to E+E \mid E*E \mid \mathrm{id}$ is ambiguous, but its language has the unambiguous grammar $E, T, F$. Ambiguity belongs to the grammar; *inherent* ambiguity belongs to the language.
- **Non-determinism matters here.** For finite automata and Turing machines, guessing adds no power. For PDAs it does: NPDA > DPDA.
- **ε-moves in a DPDA are allowed**, as long as they never compete with a reading move from the same state and stack top.
- **Order of cleaning:** ε-rules, unit rules, then non-generating, then unreachable.
- **A subset of a CFL can be anything**, even undecidable. "L is a subset of a regular language" tells you nothing about L.

## Test yourself

<details><summary>1. Write a CFG for strings over a, b of the form a to the i, b to the j with j = 2i.</summary>

$S \to aSbb \mid \varepsilon$. Each step adds one $a$ and its two partner $b$s, from the outside in.
</details>

<details><summary>2. How many parse trees does id + id + id + id + id have under E → E + E | id?</summary>

There are 5 operands, so $C_4 = \frac{1}{5}\binom{8}{4} = 14$ parse trees, one for each way of fully bracketing the sum.
</details>

<details><summary>3. A grammar in Chomsky normal form derives a string of length 10. How many steps does the derivation take? And in Greibach normal form?</summary>

CNF: $2 \times 10 - 1 = $ **19** steps. GNF: **10** steps, one terminal per step.
</details>

<details><summary>4. Using the CYK grammar of the lesson, which variables derive the string ab?</summary>

$T[a] = \{A, C\}$, $T[b] = \{B\}$. Pairs: $AB$ and $CB$. Rules with right side $AB$: $S \to AB$ and $C \to AB$. So the cell is $\{S, C\}$, and `ab` is in the language.
</details>

<details><summary>5. Is the language of even palindromes deterministic context-free? What about palindromes with a centre marker c?</summary>

$\{ww^R\}$ is context-free but **not** a DCFL: a DPDA cannot know where the middle is. $\{wcw^R\}$ **is** a DCFL: push until $c$, then pop and match, with no guessing.
</details>

<details><summary>6. True or false: if L is a DCFL then its complement is context-free.</summary>

**True.** DCFLs are closed under complement, so the complement is a DCFL, and every DCFL is context-free. The same is false for general CFLs: the complement of a CFL need not be context-free.
</details>

<details><summary>7. Can a DPDA accepting by empty stack recognise the language consisting of a and aa?</summary>

**No.** When it has read `a` it must accept, so its stack is empty, and a PDA with an empty stack cannot move, so it can never go on to accept `aa`. A DPDA accepting by final state handles it easily. This is the prefix-property limitation.
</details>
