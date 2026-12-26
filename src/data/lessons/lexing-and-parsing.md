---
slug: lexing-and-parsing
title: Lexing and parsing: from characters to syntax trees
subject: Compiler design
unit: Compiler design
exams: gate
level: Exam level
summary: How a compiler cuts source text into tokens, computes FIRST and FOLLOW, builds LL(1) and LR parsing tables (LR(0), SLR, LALR, canonical LR(1)), spots and explains conflicts, and attaches meaning to a parse with syntax-directed translation, with every table in this lesson generated and checked by a program.
refs:
  - Stanford CS143: Compilers | https://web.stanford.edu/class/cs143/
  - NPTEL: Compiler Design (IIT Kanpur) | https://nptel.ac.in/courses/106104123
  - Crafting Interpreters (free online book) | https://craftinginterpreters.com/
  - Wikipedia: LR parser | https://en.wikipedia.org/wiki/LR_parser
  - Wikipedia: LL parser | https://en.wikipedia.org/wiki/LL_parser
---

## What happens to `x = a+++b;`

Feed the line `x = a+++b;` to a C compiler. Before it can check types or produce a single instruction, it has to answer two plain questions. First, **what are the words?** Is it `a ++ + b` or `a + ++ b`? Second, **how do the words group?** Which operator applies to what?

The first question is **lexical analysis**: cut the character stream into tokens. The second is **syntax analysis**, or parsing: arrange the tokens into a tree according to a [context-free grammar](/lessons/context-free-grammars-pda). Together they are the front of every compiler, and GATE asks about them every year: count the tokens, compute FIRST and FOLLOW, decide whether a grammar is LL(1) or SLR, count LR states, evaluate a translation scheme.

```figure The phases of a compiler. Lexing and parsing turn text into a tree; everything after works on that tree.
<svg viewBox="0 0 640 200" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Compiler phases from source text through lexer, parser, semantic analysis, intermediate code, optimiser and code generator, with the symbol table shared by all">
<rect width="640" height="200" fill="#f7f8fe"/>
<defs><marker id="ph" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="#55608f"/></marker></defs>
<g font-family="sans-serif" font-size="13" text-anchor="middle" fill="#1b2160">
<rect x="10" y="30" width="90" height="50" rx="8" fill="#e8ecff" stroke="#2a3bd1" stroke-width="2"/><text x="55" y="52">Lexical</text><text x="55" y="70">analysis</text>
<rect x="115" y="30" width="90" height="50" rx="8" fill="#e8ecff" stroke="#2a3bd1" stroke-width="2"/><text x="160" y="52">Syntax</text><text x="160" y="70">analysis</text>
<rect x="220" y="30" width="90" height="50" rx="8" fill="#e8ecff" stroke="#2a3bd1" stroke-width="2"/><text x="265" y="52">Semantic</text><text x="265" y="70">analysis</text>
<rect x="325" y="30" width="95" height="50" rx="8" fill="#fef3e2" stroke="#b7791f" stroke-width="2"/><text x="372" y="52">Intermediate</text><text x="372" y="70">code</text>
<rect x="435" y="30" width="90" height="50" rx="8" fill="#fef3e2" stroke="#b7791f" stroke-width="2"/><text x="480" y="52">Optimiser</text>
<rect x="540" y="30" width="90" height="50" rx="8" fill="#fef3e2" stroke="#b7791f" stroke-width="2"/><text x="585" y="52">Code</text><text x="585" y="70">generator</text>
<g stroke="#55608f" stroke-width="1.6" marker-end="url(#ph)"><line x1="100" y1="55" x2="113" y2="55"/><line x1="205" y1="55" x2="218" y2="55"/><line x1="310" y1="55" x2="323" y2="55"/><line x1="420" y1="55" x2="433" y2="55"/><line x1="525" y1="55" x2="538" y2="55"/></g>
<text x="55" y="100" font-size="13" fill="#64748b">tokens</text><text x="160" y="100" font-size="13" fill="#64748b">parse tree</text><text x="265" y="100" font-size="13" fill="#64748b">typed tree</text><text x="372" y="100" font-size="13" fill="#64748b">3-address code</text><text x="480" y="100" font-size="13" fill="#64748b">better code</text><text x="585" y="100" font-size="13" fill="#64748b">machine code</text>
<rect x="120" y="135" width="400" height="40" rx="8" fill="#ffffff" stroke="#7c3aed" stroke-width="2"/><text x="320" y="160">Symbol table: names, types, scopes (read and written by every phase)</text>
<text x="160" y="22" font-size="13" fill="#2a3bd1">front end: this lesson</text><text x="480" y="22" font-size="13" fill="#b7791f">back end</text>
</g></svg>
```

## Lexical analysis

A **token** is a category (identifier, number, keyword, operator); a **lexeme** is the actual text (`count`, `42`, `while`, `+=`); a **pattern** is the rule, usually a regular expression, that says which lexemes belong to a token. The lexer turns all the patterns into one [DFA](/lessons/finite-automata) and runs it over the input. It also strips comments and white space and enters identifiers into the symbol table.

Two rules settle every ambiguity:

1. **Longest match (maximal munch).** Keep reading while the text can still be a longer lexeme. So `a+++b` is `a`, `++`, `+`, `b`, and `>=` is one token, not two.
2. **Priority.** If two patterns match the same longest lexeme, the one listed first wins. That is how `while` becomes a keyword and not an identifier.

### Worked example: counting tokens

Count the tokens in `printf("i = %d, &i = %x", i, &i);`.

The string literal is **one** token, whatever is inside it. So the tokens are `printf`, `(`, the string, `,`, `i`, `,`, `&`, `i`, `)`, `;`: **10 tokens**.

More checks, all produced by a small maximal-munch lexer:

| Source | Tokens | Count |
|---|---|---|
| `x = a+++b;` | `x` `=` `a` `++` `+` `b` `;` | 7 |
| `int /* c */ a=b---c;` | `int` `a` `=` `b` `--` `-` `c` `;` | 8 (the comment is not a token) |
| `if (x>=10) y = x--  -  -5;` | `if` `(` `x` `>=` `10` `)` `y` `=` `x` `--` `-` `-` `5` `;` | 14 |

In the last line, `- -5` with a space is two tokens; written `--5` it would be the single token `--`, and the program would not compile. The lexer does not know about meaning; it only munches.

**Lexical errors** are the few things a DFA can catch: a character that starts no token (`@` in C), an unterminated string or comment, a malformed number. A missing semicolon is a *syntax* error; using an undeclared variable is a *semantic* error.

## FIRST and FOLLOW

Both kinds of parser need two sets for each grammar symbol.

- $\mathrm{FIRST}(\alpha)$ is the set of terminals that can begin a string derived from $\alpha$, plus $\varepsilon$ if $\alpha$ can derive the empty string.
- $\mathrm{FOLLOW}(A)$ is the set of terminals that can appear immediately to the right of $A$ in some sentential form, plus the end marker `$` if $A$ can be last.

How to compute them, repeating until nothing changes:

- FIRST of a terminal is itself. For $A \to X_1 X_2 \dots X_k$, add $\mathrm{FIRST}(X_1) - \{\varepsilon\}$; if $X_1$ can vanish, add $\mathrm{FIRST}(X_2) - \{\varepsilon\}$, and so on; if all can vanish, add $\varepsilon$.
- Put `$` in FOLLOW of the start symbol. For each rule $A \to \alpha B \beta$: add $\mathrm{FIRST}(\beta) - \{\varepsilon\}$ to $\mathrm{FOLLOW}(B)$; if $\beta$ can vanish (or is empty), add all of $\mathrm{FOLLOW}(A)$ to $\mathrm{FOLLOW}(B)$.

> FOLLOW never contains ε. FIRST may.

### Worked example 1: the expression grammar

$$E \to TE', \quad E' \to +TE' \mid \varepsilon, \quad T \to FT', \quad T' \to *FT' \mid \varepsilon, \quad F \to (E) \mid \mathrm{id}$$

| Symbol | FIRST | FOLLOW |
|---|---|---|
| $E$ | `(` `id` | `)` `$` |
| $E'$ | `+` ε | `)` `$` |
| $T$ | `(` `id` | `+` `)` `$` |
| $T'$ | `*` ε | `+` `)` `$` |
| $F$ | `(` `id` | `*` `+` `)` `$` |

The step people miss: $\mathrm{FOLLOW}(T)$ gets `+` from $\mathrm{FIRST}(E')$, and because $E'$ can vanish it also gets all of $\mathrm{FOLLOW}(E)$.

### Worked example 2: ε everywhere

$$S \to ACB \mid CbB \mid Ba, \quad A \to da \mid BC, \quad B \to g \mid \varepsilon, \quad C \to h \mid \varepsilon$$

| Symbol | FIRST | FOLLOW |
|---|---|---|
| $S$ | `a` `b` `d` `g` `h` ε | `$` |
| $A$ | `d` `g` `h` ε | `g` `h` `$` |
| $B$ | `g` ε | `a` `g` `h` `$` |
| $C$ | `h` ε | `b` `g` `h` `$` |

$\mathrm{FOLLOW}(A)$: in $S \to ACB$, $A$ is followed by $CB$, whose FIRST is $\{h, g, \varepsilon\}$. Because $CB$ can vanish, $\mathrm{FOLLOW}(S) = \{\$\}$ is added. Both tables were computed by a program that applies the rules above until nothing changes.

## Top-down parsing: LL(1)

A top-down parser builds the tree from the root, producing a **leftmost derivation**. An LL(1) parser (Left-to-right scan, Leftmost derivation, 1 token of lookahead) keeps a stack and a table $M[A, a]$ that says which rule to use when $A$ is on top and $a$ is the next token.

**Filling the table.** For each rule $A \to \alpha$: put it in $M[A, a]$ for every $a \in \mathrm{FIRST}(\alpha)$; if $\varepsilon \in \mathrm{FIRST}(\alpha)$, also for every $a \in \mathrm{FOLLOW}(A)$. A grammar is **LL(1)** exactly when no cell gets two rules. Equivalently, for every pair of alternatives $A \to \alpha \mid \beta$:

1. $\mathrm{FIRST}(\alpha) \cap \mathrm{FIRST}(\beta) = \emptyset$, and
2. if $\beta \Rightarrow^* \varepsilon$, then $\mathrm{FIRST}(\alpha) \cap \mathrm{FOLLOW}(A) = \emptyset$.

The table for the expression grammar (blank cells are errors):

| | `id` | `+` | `*` | `(` | `)` | `$` |
|---|---|---|---|---|---|---|
| $E$ | $TE'$ | | | $TE'$ | | |
| $E'$ | | $+TE'$ | | | ε | ε |
| $T$ | $FT'$ | | | $FT'$ | | |
| $T'$ | | ε | $*FT'$ | | ε | ε |
| $F$ | id | | | $(E)$ | | |

Parsing `id + id * id` (stack top on the left):

| Stack | Input | Action |
|---|---|---|
| $E$ \$ | id + id * id \$ | $E \to TE'$ |
| $T E'$ \$ | id + id * id \$ | $T \to FT'$ |
| $F T' E'$ \$ | id + id * id \$ | $F \to$ id |
| id $T' E'$ \$ | id + id * id \$ | match id |
| $T' E'$ \$ | + id * id \$ | $T' \to \varepsilon$ |
| $E'$ \$ | + id * id \$ | $E' \to +TE'$ |
| … | … | … |
| $T' E'$ \$ | \$ | $T' \to \varepsilon$ |
| $E'$ \$ | \$ | $E' \to \varepsilon$ |
| \$ | \$ | accept |

The full run takes 17 steps (11 rule expansions, 5 matches and the final accept), as a simulation confirms.

The second grammar above is **not** LL(1): $M[S, h]$ gets both $S \to ACB$ and $S \to CbB$, because both alternatives can start with `h`.

### Making a grammar LL(1)

No left-recursive or ambiguous grammar is LL(1). Two standard repairs:

- **Remove left recursion.** $A \to A\alpha \mid \beta$ becomes $A \to \beta A'$, $A' \to \alpha A' \mid \varepsilon$. That is exactly how $E \to E + T \mid T$ became $E \to TE'$, $E' \to +TE' \mid \varepsilon$.
- **Left factor.** $A \to \alpha\beta_1 \mid \alpha\beta_2$ becomes $A \to \alpha A'$, $A' \to \beta_1 \mid \beta_2$, postponing the choice until it can be made.

These repairs are necessary, not sufficient: some unambiguous languages have no LL(1) grammar at all. A **recursive-descent** parser, one function per non-terminal, is the hand-written form of the same idea.

## Bottom-up parsing: LR

A bottom-up parser builds the tree from the leaves. It **shifts** tokens onto a stack and, when the top of the stack matches the right side of a rule that belongs there (a **handle**), **reduces** it to the left side. It traces a **rightmost derivation in reverse**. The question is always: shift or reduce, and by which rule? LR parsers answer it with a finite automaton over the stack.

### LR(0) items and the automaton

An **item** is a rule with a dot showing how much of it has been seen: $C \to c \cdot C$ means "I have seen a $c$ and expect a $C$". Two operations build the automaton:

- **closure(I):** if $A \to \alpha \cdot B\beta$ is in $I$, add $B \to \cdot \gamma$ for every rule of $B$, and repeat.
- **goto(I, X):** move the dot over $X$ in every item that has $X$ after the dot, then take the closure.

Start from $\mathrm{closure}(\{S' \to \cdot S\})$ for the augmented grammar and apply goto on every symbol until no new sets appear. For $S \to CC$, $C \to cC \mid d$:

```figure The LR(0) automaton for S → CC, C → cC | d. Seven item sets; the coral ones contain a completed item and call for a reduction.
<svg viewBox="0 0 620 370" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="LR(0) automaton for S to CC, C to cC or d, with seven item sets I0 to I6 and transitions on S, C, c and d">
<rect width="620" height="370" fill="#f7f8fe"/>
<defs><marker id="la" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="#55608f"/></marker></defs>
<g font-family="sans-serif" font-size="13" fill="#1b2160">
<rect x="10" y="128" width="150" height="98" rx="6" fill="#ffffff" stroke="#2a3bd1" stroke-width="1.8"/>
<text x="16" y="144" font-weight="bold" fill="#7c3aed">I0</text>
<text x="40" y="146">S' → · S</text>
<text x="40" y="166">S → · C C</text>
<text x="40" y="186">C → · c C</text>
<text x="40" y="206">C → · d</text>
<rect x="230" y="15" width="120" height="48" rx="6" fill="#fde7e1" stroke="#e8553a" stroke-width="1.8"/>
<text x="236" y="31" font-weight="bold" fill="#7c3aed">I1</text>
<text x="260" y="33">S' → S ·</text>
<rect x="230" y="118" width="150" height="80" rx="6" fill="#ffffff" stroke="#2a3bd1" stroke-width="1.8"/>
<text x="236" y="134" font-weight="bold" fill="#7c3aed">I2</text>
<text x="260" y="136">S → C · C</text>
<text x="260" y="156">C → · c C</text>
<text x="260" y="176">C → · d</text>
<rect x="470" y="118" width="130" height="48" rx="6" fill="#fde7e1" stroke="#e8553a" stroke-width="1.8"/>
<text x="476" y="134" font-weight="bold" fill="#7c3aed">I5</text>
<text x="500" y="136">S → C C ·</text>
<rect x="470" y="200" width="110" height="48" rx="6" fill="#fde7e1" stroke="#e8553a" stroke-width="1.8"/>
<text x="476" y="216" font-weight="bold" fill="#7c3aed">I4</text>
<text x="500" y="218">C → d ·</text>
<rect x="230" y="250" width="150" height="80" rx="6" fill="#ffffff" stroke="#2a3bd1" stroke-width="1.8"/>
<text x="236" y="266" font-weight="bold" fill="#7c3aed">I3</text>
<text x="260" y="268">C → c · C</text>
<text x="260" y="288">C → · c C</text>
<text x="260" y="308">C → · d</text>
<rect x="470" y="292" width="130" height="48" rx="6" fill="#fde7e1" stroke="#e8553a" stroke-width="1.8"/>
<text x="476" y="308" font-weight="bold" fill="#7c3aed">I6</text>
<text x="500" y="310">C → c C ·</text>
<line x1="110" y1="128" x2="230" y2="45" stroke="#55608f" stroke-width="1.6" marker-end="url(#la)"/>
<text x="158" y="80" font-weight="bold" fill="#15803d">S</text>
<line x1="160" y1="160" x2="230" y2="160" stroke="#55608f" stroke-width="1.6" marker-end="url(#la)"/>
<text x="195" y="152" font-weight="bold" fill="#15803d">C</text>
<line x1="130" y1="226" x2="230" y2="282" stroke="#55608f" stroke-width="1.6" marker-end="url(#la)"/>
<text x="170" y="268" font-weight="bold" fill="#15803d">c</text>
<line x1="160" y1="212" x2="470" y2="226" stroke="#55608f" stroke-width="1.6" marker-end="url(#la)"/>
<text x="330" y="212" font-weight="bold" fill="#15803d">d</text>
<line x1="380" y1="140" x2="470" y2="140" stroke="#55608f" stroke-width="1.6" marker-end="url(#la)"/>
<text x="425" y="132" font-weight="bold" fill="#15803d">C</text>
<line x1="380" y1="185" x2="470" y2="212" stroke="#55608f" stroke-width="1.6" marker-end="url(#la)"/>
<text x="430" y="190" font-weight="bold" fill="#15803d">d</text>
<line x1="300" y1="198" x2="300" y2="250" stroke="#55608f" stroke-width="1.6" marker-end="url(#la)"/>
<text x="310" y="240" font-weight="bold" fill="#15803d">c</text>
<line x1="380" y1="268" x2="470" y2="240" stroke="#55608f" stroke-width="1.6" marker-end="url(#la)"/>
<text x="430" y="268" font-weight="bold" fill="#15803d">d</text>
<line x1="380" y1="310" x2="470" y2="314" stroke="#55608f" stroke-width="1.6" marker-end="url(#la)"/>
<text x="425" y="304" font-weight="bold" fill="#15803d">C</text>
<path d="M275 330 C 270 362, 340 362, 335 333" fill="none" stroke="#55608f" stroke-width="1.6" marker-end="url(#la)"/><text x="350" y="356" font-weight="bold" fill="#15803d">c</text>
<text x="40" y="300" fill="#e8553a">coral: an item</text><text x="40" y="318" fill="#e8553a">with the dot at</text><text x="40" y="336" fill="#e8553a">the end (reduce)</text>
</g></svg>
```

### From automaton to table

Number the rules (1) $S \to CC$, (2) $C \to cC$, (3) $C \to d$. In state $i$:

- an item $A \to \alpha \cdot a\beta$ with terminal $a$ gives **shift** to goto$(i, a)$;
- an item $A \to \alpha\cdot$ gives **reduce** by that rule, on lookaheads that depend on the method;
- $S' \to S\cdot$ gives **accept** on `$`;
- goto on a non-terminal fills the GOTO part.

The methods differ only in *which lookaheads get the reduce*:

| Method | Reduce $A \to \alpha\cdot$ on | States |
|---|---|---|
| LR(0) | every terminal | LR(0) sets |
| SLR(1) | $\mathrm{FOLLOW}(A)$ | LR(0) sets |
| LALR(1) | the lookaheads carried by the item, after merging LR(1) states with the same core | same number as LR(0) |
| LR(1) | the item's own lookahead | often many more |

SLR table for our grammar, with $\mathrm{FOLLOW}(C) = \{c, d, \$\}$, $\mathrm{FOLLOW}(S) = \{\$\}$:

| State | `c` | `d` | `$` | $S$ | $C$ |
|---|---|---|---|---|---|
| 0 | s3 | s4 | | 1 | 2 |
| 1 | | | acc | | |
| 2 | s3 | s4 | | | 5 |
| 3 | s3 | s4 | | | 6 |
| 4 | r3 | r3 | r3 | | |
| 5 | | | r1 | | |
| 6 | r2 | r2 | r2 | | |

Parsing `c d d`:

| Stack (states) | Symbols | Input | Action |
|---|---|---|---|
| 0 | | c d d \$ | shift 3 |
| 0 3 | c | d d \$ | shift 4 |
| 0 3 4 | c d | d \$ | reduce $C \to d$ |
| 0 3 6 | c C | d \$ | reduce $C \to cC$ |
| 0 2 | C | d \$ | shift 4 |
| 0 2 4 | C d | \$ | reduce $C \to d$ |
| 0 2 5 | C C | \$ | reduce $S \to CC$ |
| 0 1 | S | \$ | accept |

On a reduce, pop as many states as the rule's right side has symbols, then follow GOTO from the newly exposed state on the left side.

### Conflicts, and which method fixes them

A **shift-reduce conflict** is a cell with both a shift and a reduce; a **reduce-reduce conflict** has two reduces. A program built every table below and reported these results:

| Grammar | LR(0) | SLR | LALR | LR(1) |
|---|---|---|---|---|
| $S \to CC$, $C \to cC \mid d$ | OK, 7 states | OK, 7 | OK, 7 | OK, 10 states |
| $E \to E{+}T \mid T$, $T \to T{*}F \mid F$, $F \to (E) \mid \mathrm{id}$ | S/R on `*` | OK, 12 | OK, 12 | OK, 22 |
| $S \to L{=}R \mid R$, $L \to {*}R \mid \mathrm{id}$, $R \to L$ | S/R on `=` | S/R on `=` | OK, 10 | OK, 14 |
| $S \to aAd \mid bBd \mid aBe \mid bAe$, $A \to c$, $B \to c$ | R/R | R/R on `d`, `e` | R/R on `d`, `e` | OK, 14 |

Read the rows as stories:

- **Expression grammar.** After seeing $E + T$, LR(0) must reduce $E \to E + T$ on everything, but `*` should be shifted. SLR reduces only on $\mathrm{FOLLOW}(E) = \{+, ), \$\}$, so `*` is free for the shift.
- **The $L = R$ grammar.** In the state after $L$, the items are $S \to L\cdot{=}R$ and $R \to L\cdot$. SLR reduces $R \to L$ on all of $\mathrm{FOLLOW}(R)$, which contains `=` (because $S \Rightarrow L{=}R \Rightarrow {*}R{=}R$). But at the start of a statement, $R$ is never followed by `=`. LR(1) items carry that finer information, and LALR keeps it.
- **The $c$ grammar.** After `a c` the parser must reduce to $A$ if `d` follows and to $B$ if `e` follows; after `b c`, the other way round. LR(1) keeps those two states separate. They have the same core $\{A \to c\cdot, B \to c\cdot\}$, so LALR merges them, and the lookaheads collide: a reduce-reduce conflict.

> Merging LR(1) states into LALR can create reduce-reduce conflicts, but never a new shift-reduce conflict.

Why never shift-reduce? A shift depends only on the core, which the merged states share. If a merged state had a reduce on $a$ and a shift on $a$, the original state that contributed the reduce already had the same shift, so the conflict was there in LR(1).

```figure How the grammar classes nest, each with an example from this lesson that belongs to it but not to the class inside. LL(1) lies inside LR(1) but cuts across the others.
<svg viewBox="0 0 620 310" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Nested classes of grammars: LR(0) inside SLR inside LALR inside LR(1) inside unambiguous grammars, with LL(1) as a dashed oval inside LR(1) that cuts across the inner classes">
<rect width="620" height="310" fill="#f7f8fe"/>
<g font-family="sans-serif" font-size="13" fill="#1b2160">
<rect x="10" y="10" width="600" height="290" rx="10" fill="#f7f8fe" stroke="#64748b" stroke-width="2"/>
<text x="20" y="32" font-weight="bold" fill="#64748b">All context-free grammars</text>
<text x="234" y="32">E → E+E | id  (ambiguous)</text>
<rect x="28" y="48" width="564" height="242" rx="10" fill="#ffffff" stroke="#7c3aed" stroke-width="2"/>
<text x="38" y="70" font-weight="bold" fill="#7c3aed">Unambiguous</text>
<text x="140" y="70">S → aSa | bSb | ε  (no LR(k) parser)</text>
<rect x="46" y="86" width="528" height="194" rx="10" fill="#f7f8fe" stroke="#b7791f" stroke-width="2"/>
<text x="56" y="108" font-weight="bold" fill="#b7791f">LR(1)</text>
<text x="110" y="108">S → aAd | bBd | aBe | bAe, A → c, B → c</text>
<rect x="64" y="124" width="456" height="148" rx="10" fill="#ffffff" stroke="#15803d" stroke-width="2"/>
<text x="74" y="146" font-weight="bold" fill="#15803d">LALR(1)</text>
<text x="144" y="146">S → L=R | R, L → *R | id, R → L</text>
<rect x="82" y="162" width="388" height="104" rx="10" fill="#f7f8fe" stroke="#e8553a" stroke-width="2"/>
<text x="92" y="184" font-weight="bold" fill="#e8553a">SLR(1)</text>
<text x="154" y="184">E → E+T | T, T → T*F | F, F → (E) | id</text>
<rect x="100" y="200" width="280" height="60" rx="10" fill="#ffffff" stroke="#2a3bd1" stroke-width="2"/>
<text x="110" y="222" font-weight="bold" fill="#2a3bd1">LR(0)</text>
<text x="110" y="242">S → CC, C → cC | d</text>
<ellipse cx="455" cy="222" rx="105" ry="38" fill="none" stroke="#7c3aed" stroke-width="2.5" stroke-dasharray="7 4"/>
<text x="490" y="227" font-weight="bold" fill="#7c3aed">LL(1)</text>
</g></svg>
```

Facts to remember: $\text{LR}(0) \subset \text{SLR}(1) \subset \text{LALR}(1) \subset \text{LR}(1)$ as classes of grammars; every LL(1) grammar is LR(1), but some LL(1) grammars are not LALR(1); every ambiguous grammar has a conflict in every LR table; and the number of states is the same for LR(0), SLR and LALR. Parser generators such as yacc and bison build LALR(1) tables. Faced with a shift-reduce conflict, yacc shifts by default (which resolves the dangling else the usual way); faced with a reduce-reduce conflict, it uses the rule listed first. Precedence declarations (`%left '+'`) let an ambiguous expression grammar be used without conflicts.

**Operator-precedence parsing**, an older bottom-up method, works for *operator grammars*: no ε-rules and no two non-terminals side by side on any right side.

## Syntax-directed translation

Parsing tells us the structure; a **syntax-directed definition** (SDD) attaches **attributes** to grammar symbols and **semantic rules** to productions that compute them.

- A **synthesised** attribute of a node is computed from its children (information flows up). Example: the value of an expression.
- An **inherited** attribute is computed from the parent and siblings (information flows down or sideways). Example: the declared type passed along a list of variable names in `int a, b, c`.

Two classes matter because they can be evaluated during parsing:

- **S-attributed**: only synthesised attributes. Evaluate in post-order, which is exactly the order of reductions in an LR parser, so the values can live on the parser stack.
- **L-attributed**: each inherited attribute of $X_j$ in $A \to X_1 \dots X_n$ depends only on the inherited attributes of $A$ and the attributes of $X_1, \dots, X_{j-1}$ (the symbols to its **left**). One depth-first, left-to-right walk evaluates everything, which suits top-down parsers. Every S-attributed definition is L-attributed.

A **translation scheme** writes the actions inside the right sides, in braces, where they run.

### Worked example: printing postfix

$$E \to E + T \ \{\text{print}(+)\} \mid T, \quad T \to T * F \ \{\text{print}(*)\} \mid F, \quad F \to \mathrm{id} \ \{\text{print}(\mathrm{id.name})\}$$

Each action sits at the end of its rule, so it runs when that rule is reduced. For `a + b * c` the reductions happen in the order `a`, then `b`, then `c`, then $T * F$, then $E + T$. Output: **`a b c * +`**, the postfix form.

### Worked example: operators with unusual meanings

A GATE-style scheme gives familiar symbols new meanings:

$$E \to E_1 \# T \ \{E.v = E_1.v \times T.v\} \mid T, \qquad T \to T_1 \,\&\, F \ \{T.v = T_1.v + F.v\} \mid F, \qquad F \to \mathrm{num} \ \{F.v = \mathrm{num}.v\}$$

Evaluate `2 # 3 & 5 # 6 & 4`. Ignore what the symbols look like and read the grammar: `&` sits lower in the grammar, so it binds **tighter**, and both are left-associative. The tree groups it as $(2 \# (3 \,\&\, 5)) \# (6 \,\&\, 4)$, and `&` means $+$, `#` means $\times$:

$$2 \times (3 + 5) \times (6 + 4) = 2 \times 8 \times 10 = \mathbf{160}.$$

### Worked example: is it L-attributed?

$A \to BC$ with rules $B.i = A.i$, $C.i = B.s$, $A.s = C.s$: L-attributed (each inherited attribute uses only the parent or a left sibling). Change one rule to $B.i = C.s$: no longer L-attributed, because $B$ now depends on a sibling to its right. Neither version is S-attributed, because both have inherited attributes.

## Shortcuts and traps

- **A string literal is one token; a comment is zero tokens.** White space separates tokens but is not one.
- **Maximal munch beats meaning.** `a---b` is `a -- - b`.
- **ε is never in FOLLOW**, and `$` is never in FIRST.
- **Left recursion kills LL(1), not LR.** LR parsers prefer left recursion (it keeps the stack short).
- **Ambiguous means not LL(1) and not LR(k)** for any $k$. But "has a conflict in SLR" does not mean ambiguous: the $L = R$ grammar is unambiguous.
- **State counts:** LR(0) = SLR = LALR ≤ canonical LR(1). If asked "how many states in the LALR parser", count LR(0) item sets.
- **LALR merging adds only reduce-reduce conflicts.** An exam option claiming LALR merging introduces a shift-reduce conflict is false.
- **LL produces a leftmost derivation; LR produces a rightmost derivation in reverse.**
- **S-attributed ⊂ L-attributed.** Synthesised attributes alone can be evaluated by any bottom-up parser.

## Test yourself

<details><summary>1. How many tokens are in: int max(int a, int b) { return a>b?a:b; }</summary>

`int` `max` `(` `int` `a` `,` `int` `b` `)` `{` `return` `a` `>` `b` `?` `a` `:` `b` `;` `}`: **20 tokens**.
</details>

<details><summary>2. For S → aABb, A → c or ε, B → d or ε, find FOLLOW(A) and FOLLOW(B).</summary>

$\mathrm{FOLLOW}(A) = \mathrm{FIRST}(Bb) = \{d, b\}$ (since $B$ can vanish, $b$ comes through). $\mathrm{FOLLOW}(B) = \{b\}$.
</details>

<details><summary>3. Is the grammar S → aSbS | bSaS | ε LL(1)?</summary>

**No.** It is ambiguous (`abab` has two trees), and no ambiguous grammar is LL(1). Concretely, $\mathrm{FIRST}(aSbS) = \{a\}$ and $\mathrm{FOLLOW}(S) \supseteq \{a, b, \$\}$, so $M[S, a]$ gets both $S \to aSbS$ and $S \to \varepsilon$.
</details>

<details><summary>4. A grammar's LR(0) automaton has 12 states and its canonical LR(1) automaton has 22. How many states does its LALR(1) parser have?</summary>

**12.** LALR merges LR(1) states with the same core, and the cores are exactly the LR(0) item sets. (These are the numbers for the expression grammar.)
</details>

<details><summary>5. A grammar is LR(1) with no conflicts. After merging into LALR(1), what kinds of conflict can appear?</summary>

Only **reduce-reduce** conflicts. Shift actions depend on the core alone, so a merged state can't gain a shift-reduce conflict that wasn't already in some LR(1) state.
</details>

<details><summary>6. With the scheme E → E # T (product), T → T and F (sum), what is 3 # 2 & 4 & 1?</summary>

`&` binds tighter: $3 \times (2 + 4 + 1) = 3 \times 7 =$ **21**.
</details>

<details><summary>7. Why is S → L=R | R, L → *R | id, R → L not SLR(1), though it is unambiguous?</summary>

In the state containing $S \to L\cdot{=}R$ and $R \to L\cdot$, SLR reduces $R \to L$ on $\mathrm{FOLLOW}(R)$, which contains `=`, while the first item shifts `=`. The conflict comes from SLR's coarse lookaheads, not from ambiguity; LALR(1) and LR(1) handle the grammar.
</details>
