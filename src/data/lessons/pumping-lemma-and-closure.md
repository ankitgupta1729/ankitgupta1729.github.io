---
slug: pumping-lemma-and-closure
title: Pumping lemmas, closure properties and classifying languages
subject: Theory of computation
unit: Context-free languages
exams: gate, tifr, cmi, iiith, jest
level: Exam level
summary: How to prove a language is not regular or not context-free with the two pumping lemmas, which operations keep each class closed, and a fast routine for placing any language in the Chomsky hierarchy, the kind of question GATE and TIFR ask every year.
refs:
  - MIT OpenCourseWare 18.404J: Theory of Computation (Michael Sipser), lectures 3 to 5 | https://ocw.mit.edu/courses/18-404j-theory-of-computation-fall-2020/
  - Wikipedia: Pumping lemma for context-free languages | https://en.wikipedia.org/wiki/Pumping_lemma_for_context-free_languages
  - Wikipedia: Myhill–Nerode theorem | https://en.wikipedia.org/wiki/Myhill%E2%80%93Nerode_theorem
  - Wikipedia: Closure properties of formal languages | https://en.wikipedia.org/wiki/Closure_(computer_science)
  - Stanford CS103: Mathematical Foundations of Computing | https://web.stanford.edu/class/cs103/
---

## Five languages, one minute

Before any theory, try to sort these five languages into "regular", "context-free but not regular" and "not even context-free". Trust your gut.

1. Strings over $\{a, b\}$ with as many $ab$ substrings as $ba$ substrings.
2. $\{a^n b^m c^m d^n : n, m \ge 0\}$.
3. $\{a^n b^m c^n d^m : n, m \ge 0\}$.
4. $\{a^{n^2} : n \ge 0\}$.
5. Strings over $\{a, b\}$ that are **not** of the form $ww$.

The answers: 1 is regular (such strings are exactly the empty string and those that start and end with the same letter). 2 is context-free: the $a$–$d$ match surrounds the $b$–$c$ match, like nested brackets. 3 is not context-free: the matches cross, like `( [ ) ]`, and one stack cannot do that. 4 is not context-free: over a single letter, every context-free language is regular, and the gaps between squares grow. 5 is context-free, even though $\{ww\}$ itself is not.

If your gut got all five, this lesson will give you proofs for it. If not, it will give you a routine that does. The tools are two pumping lemmas (to prove "not in the class"), grammars and machines (to prove "in the class"), and closure properties (to move between the two).

## The regular pumping lemma, used well

The [finite automata lesson](/lessons/finite-automata) proved the lemma: if $L$ is regular, there is a $p$ such that every $s \in L$ with $|s| \ge p$ splits as $s = xyz$ with $|xy| \le p$, $|y| \ge 1$ and $xy^iz \in L$ for all $i \ge 0$. To show $L$ is not regular, you choose $s$ and $i$; the opponent chooses $p$ and the split.

The whole art is choosing $s$ so that the condition $|xy| \le p$ traps $y$ in a place where pumping breaks something.

### Example 1: $L = \{a^i b^j : i > j\}$

Take $s = a^{p+1} b^p$. Then $y = a^k$ with $1 \le k \le p$. Pumping **up** keeps more $a$s than $b$s, which proves nothing. Pump **down**: $i = 0$ gives $a^{p+1-k} b^p$ with $p + 1 - k \le p$, so it is not in $L$. Pumping down ($i = 0$) is a legal move and it is often the one that works.

### Example 2: $L = \{a^{n^2}\}$

Take $s = a^{p^2}$. Then $y = a^k$ with $1 \le k \le p$, and $xy^2z$ has length $p^2 + k$. But $p^2 < p^2 + k \le p^2 + p < (p+1)^2$, so the length falls strictly between two consecutive squares. Not in $L$. The same "gap" argument kills $\{a^{2^n}\}$ and $\{a^q : q \text{ prime}\}$ (for primes, pump with $i = q + 1$: length $q + qk = q(1+k)$ is composite).

### Example 3: closure does the work

Is $L = \{w \in \{a,b\}^* : w \text{ has equally many } a\text{s and } b\text{s}\}$ regular? Rather than pumping, intersect: $L \cap a^*b^* = \{a^n b^n\}$. If $L$ were regular, the intersection with the regular $a^*b^*$ would be regular, and it is not. So $L$ is not regular. This trick is faster than any pumping argument, and examiners love it.

### A sharper tool: Myhill–Nerode

Call two strings $x, y$ **distinguishable** for $L$ if some suffix $z$ puts exactly one of $xz, yz$ in $L$. The Myhill–Nerode theorem says: $L$ is regular if and only if there is no infinite set of pairwise distinguishable strings, and the largest such set has exactly as many strings as the minimal DFA has states.

For $\{a^n b^n\}$, the strings $a, a^2, a^3, \dots$ are pairwise distinguishable ($a^i b^i \in L$ but $a^j b^i \notin L$), so the language is not regular. Unlike the pumping lemma, this works in both directions, and it counts states exactly: a TIFR-style question asking "how many states must a DFA for $L$ have?" is a Myhill–Nerode question.

## The pumping lemma for context-free languages

**Lemma.** If $L$ is context-free, there is a $p$ such that every $s \in L$ with $|s| \ge p$ can be written $s = uvxyz$ with

1. $|vxy| \le p$,
2. $|vy| \ge 1$,
3. $uv^ixy^iz \in L$ for every $i \ge 0$.

Two pieces are pumped together, $v$ and $y$, and they lie within a window of length $p$.

### Why it is true

Put the grammar in [Chomsky normal form](/lessons/context-free-grammars-pda) with $k$ variables and set $p = 2^k$. A CNF parse tree whose longest path has $h$ variables yields at most $2^{h-1}$ letters, so a string of length at least $2^k$ has a parse tree with a path of at least $k + 1$ variables. Take a smallest such tree and its longest path. Among the **lowest** $k + 1$ variables on that path, two are the same, say $R$ (pigeonhole: only $k$ different variables).

```figure Left: the upper R yields vxy and the lower R yields x. Right: replacing the lower R's subtree by a copy of the upper one pumps v and y together.
<svg viewBox="0 0 620 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Parse tree with a variable R repeated on one path; the yield splits as u v x y z, and copying the upper R subtree in place of the lower one gives u v v x y y z">
<rect width="620" height="300" fill="#f7f8fe"/>
<g font-family="sans-serif" font-size="15" text-anchor="middle" fill="#1b2160">
<polygon points="155,22 15,240 295,240" fill="#ffffff" stroke="#64748b" stroke-width="2"/>
<text x="171" y="28" fill="#64748b" font-weight="bold">S</text>
<polygon points="170,95 90,240 250,240" fill="#e8ecff" stroke="#2a3bd1" stroke-width="2"/>
<text x="186" y="101" fill="#2a3bd1" font-weight="bold">R</text>
<polygon points="175,160 140,240 205,240" fill="#fde7e1" stroke="#e8553a" stroke-width="2"/>
<text x="191" y="166" fill="#e8553a" font-weight="bold">R</text>
<line x1="17" y1="252" x2="88" y2="252" stroke="#1b2160" stroke-width="2"/><text x="52.5" y="272">u</text>
<line x1="92" y1="252" x2="138" y2="252" stroke="#1b2160" stroke-width="2"/><text x="115.0" y="272">v</text>
<line x1="142" y1="252" x2="203" y2="252" stroke="#1b2160" stroke-width="2"/><text x="172.5" y="272">x</text>
<line x1="207" y1="252" x2="248" y2="252" stroke="#1b2160" stroke-width="2"/><text x="227.5" y="272">y</text>
<line x1="252" y1="252" x2="293" y2="252" stroke="#1b2160" stroke-width="2"/><text x="272.5" y="272">z</text>
<polygon points="465,22 325,240 605,240" fill="#ffffff" stroke="#64748b" stroke-width="2"/>
<text x="481" y="28" fill="#64748b" font-weight="bold">S</text>
<polygon points="480,80 380,240 580,240" fill="#e8ecff" stroke="#2a3bd1" stroke-width="2"/>
<text x="496" y="86" fill="#2a3bd1" font-weight="bold">R</text>
<polygon points="485,135 420,240 545,240" fill="#dbe2ff" stroke="#2a3bd1" stroke-width="2"/>
<text x="501" y="141" fill="#2a3bd1" font-weight="bold">R</text>
<polygon points="488,185 455,240 515,240" fill="#fde7e1" stroke="#e8553a" stroke-width="2"/>
<text x="504" y="191" fill="#e8553a" font-weight="bold">R</text>
<line x1="327" y1="252" x2="378" y2="252" stroke="#1b2160" stroke-width="2"/><text x="352.5" y="272">u</text>
<line x1="382" y1="252" x2="418" y2="252" stroke="#1b2160" stroke-width="2"/><text x="400.0" y="272">v</text>
<line x1="422" y1="252" x2="453" y2="252" stroke="#1b2160" stroke-width="2"/><text x="437.5" y="272">v</text>
<line x1="457" y1="252" x2="513" y2="252" stroke="#1b2160" stroke-width="2"/><text x="485.0" y="272">x</text>
<line x1="517" y1="252" x2="543" y2="252" stroke="#1b2160" stroke-width="2"/><text x="530.0" y="272">y</text>
<line x1="547" y1="252" x2="578" y2="252" stroke="#1b2160" stroke-width="2"/><text x="562.5" y="272">y</text>
<line x1="582" y1="252" x2="603" y2="252" stroke="#1b2160" stroke-width="2"/><text x="592.5" y="272">z</text>
<line x1="310" y1="15" x2="310" y2="285" stroke="#dfe3f6" stroke-width="2"/>
<text x="155" y="294" font-size="13" fill="#64748b">original tree: u v x y z</text><text x="465" y="294" font-size="13" fill="#64748b">upper R copied into lower: u v² x y² z</text>
</g></svg>
```

- The upper $R$ derives $vxy$ and the lower one derives $x$. Since $R \Rightarrow^* vRy$, we can repeat that piece any number of times, or skip it ($R \Rightarrow^* x$ directly). That is condition 3.
- The upper $R$'s subtree has a longest path of at most $k + 1$ variables (we chose the lowest ones), so $|vxy| \le 2^k = p$. That is condition 1.
- The upper $R$ uses a rule $R \to BC$ and, in CNF, both $B$ and $C$ derive non-empty strings; the lower $R$ sits inside one of them, so the other contributes to $v$ or $y$. If $v$ and $y$ were both empty we could cut out the piece and get a smaller tree for $s$, contradicting our choice. That is condition 2.

### Worked example: $a^n b^n c^n$ is not context-free

Take $s = a^p b^p c^p$. Because $|vxy| \le p$, the window $vxy$ cannot touch both the $a$s and the $c$s (there are $p$ $b$s in between). So $vy$ misses at least one of the three letters, and contains at least one letter. Pump with $i = 2$: at least one count goes up and at least one stays at $p$. The counts are no longer equal, and if $v$ or $y$ straddles a boundary, letters also come out of order. Either way $uv^2xy^2z \notin L$.

### Worked example: $\{ww : w \in \{a,b\}^*\}$ is not context-free

The choice of $s$ matters. With $s = a^p b a^p b$ the opponent wins: take $v$ = the last $a$ of the first block, $x$ = the first $b$, $y$ = the first $a$ of the second block. Then $uv^ixy^iz = a^{p-1+i}\,b\,a^{p-1+i}\,b$, which is always of the form $ww$. Choose $s = a^p b^p a^p b^p$ instead, and pump **down** ($i = 0$). Write $uxz$, which has length $4p - |vy|$ with $1 \le |vy| \le p$. If that length is odd, $uxz$ is not of the form $ww$ and we are done, so suppose it is even, $2q$ with $q = 2p - |vy|/2$, and split $uxz = tt'$ with $|t| = |t'| = q$. Since $|vxy| \le p$, there are three cases.

- **Window inside the first half.** The last $2p$ letters $a^p b^p$ are untouched, and the shortened first half has length $2p - |vy| < q$. So $t$ runs past it into the untouched $a^p$, and **$t$ ends in $a$**. But $t'$ is the last $q$ letters, a suffix of $a^p b^p$, so **$t'$ ends in $b$**. Hence $t \ne t'$.
- **Window inside the second half.** Symmetric: $t$ is a prefix of the untouched $a^p b^p$, so it **starts with $a$**; $t'$ starts inside the untouched first half's last letters, which are $b$s, so it **starts with $b$**.
- **Window across the centre.** Then $vxy$ lies inside the middle $b^p a^p$, and $uxz = a^p b^j a^m b^p$ with $j < p$ or $m < p$. If $j, m \ge 1$, the string has two $a$-blocks and two $b$-blocks, so $w$ would have to be both $a^p b^j$ and $a^m b^p$, forcing $j = m = p$: contradiction. If $j = 0$ or $m = 0$, the string is $a^x b^y$ with $x, y \ge 1$, and $ww$ never looks like that (it would contain $ba$ where the two copies meet).

In every case $uxz \notin L$, so $\{ww\}$ is not context-free.

### Worked example: $\{a^i b^j c^k : i \le j \le k\}$

Take $s = a^p b^p c^p$. The window touches at most two kinds of letter.

- $vy$ contains some $a$ (and no $c$): pump up, $i = 2$. Now $a$s exceed $c$s, or $b$s exceed $c$s. Not in $L$.
- $vy$ has $b$s but no $a$s: if it has no $c$s, pump up to get $j > k$; if it has $c$s too, pump down to get $j < i$ (the $a$s stay at $p$). Not in $L$.
- $vy$ has only $c$s: pump down to get $k < j$. Not in $L$.

### When the lemma is too weak

Like its regular cousin, the CFL lemma only proves *non-membership*, and some non-context-free languages pass it. **Ogden's lemma** strengthens it by letting you mark $p$ positions and forcing $vy$ to contain a marked one. For unary languages there is a cleaner fact: **every context-free language over a one-letter alphabet is regular** (a consequence of Parikh's theorem). So $\{a^{n^2}\}$, $\{a^{2^n}\}$ and $\{a^q : q \text{ prime}\}$ are not context-free, because they are not regular.

## Closure properties

Closure facts let you prove a language is in a class (build it from known pieces) or not in a class (combine it with known pieces and reach something known to be outside).

| Operation | Regular | DCFL | CFL | CSL | Recursive | RE |
|---|---|---|---|---|---|---|
| Union | Yes | No | Yes | Yes | Yes | Yes |
| Intersection | Yes | No | **No** | Yes | Yes | Yes |
| Complement | Yes | **Yes** | **No** | Yes | Yes | **No** |
| Concatenation | Yes | No | Yes | Yes | Yes | Yes |
| Kleene star | Yes | No | Yes | Yes | Yes | Yes |
| Reversal | Yes | No | Yes | Yes | Yes | Yes |
| Intersection with a regular language | Yes | Yes | Yes | Yes | Yes | Yes |
| Union with a regular language | Yes | Yes | Yes | Yes | Yes | Yes |
| Homomorphism | Yes | No | Yes | No (yes if ε-free) | No | Yes |
| Inverse homomorphism | Yes | Yes | Yes | Yes | Yes | Yes |
| Difference $L_1 - L_2$ | Yes | No | No | Yes | Yes | No |

How to remember the surprising ones:

- **CFL ∩ CFL is not context-free:** $\{a^n b^n c^m\} \cap \{a^m b^n c^n\} = \{a^n b^n c^n\}$. Both pieces are even deterministic.
- **CFL complement fails:** if CFLs were closed under complement, De Morgan would give intersection too. Concretely, the complement of $\{a^nb^nc^n\}$ is context-free (a union of "out of order", "$\#a \ne \#b$" and "$\#b \ne \#c$"), but $\{a^nb^nc^n\}$ is not.
- **DCFLs are closed under complement but not union:** the two halves of $\{a^n b^n\} \cup \{a^n b^{2n}\}$ are deterministic, the union is not.
- **CSL complement holds:** this is the Immerman–Szelepcsényi theorem (1987), a famous result.
- **RE complement fails:** HALT is recognisable, its complement is not ([decidability](/lessons/decidability)).
- **Homomorphism can erase:** every RE language is a homomorphic image of a recursive language (erase the computation history), so recursive and CSL classes cannot be closed under erasing homomorphisms.

```figure The Chomsky hierarchy with the deterministic CFLs added. Each band shows a language that is in that class and not in the one inside it.
<svg viewBox="0 0 620 360" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Nested boxes for the Chomsky hierarchy, from regular inside to recursively enumerable outside, with an example language in each band">
<rect width="620" height="360" fill="#f7f8fe"/>
<g font-family="sans-serif" font-size="14" fill="#1b2160">
<rect x="10" y="10" width="600" height="340" rx="12" fill="#f7f8fe" stroke="#64748b" stroke-width="2"/>
<text x="22" y="32" font-weight="bold" fill="#64748b">Recursively enumerable</text>
<text x="22" y="52" font-size="13">HALT (accepted strings)</text>
<rect x="24" y="62" width="572" height="282" rx="12" fill="#ffffff" stroke="#7c3aed" stroke-width="2"/>
<text x="36" y="84" font-weight="bold" fill="#7c3aed">Recursive (decidable)</text>
<text x="36" y="104" font-size="13">a diagonal language built against every LBA</text>
<rect x="38" y="114" width="544" height="224" rx="12" fill="#f7f8fe" stroke="#b7791f" stroke-width="2"/>
<text x="50" y="136" font-weight="bold" fill="#b7791f">Context-sensitive</text>
<text x="50" y="156" font-size="13">aⁿbⁿcⁿ,  ww,  a^(n²)</text>
<rect x="52" y="166" width="516" height="166" rx="12" fill="#ffffff" stroke="#15803d" stroke-width="2"/>
<text x="64" y="188" font-weight="bold" fill="#15803d">Context-free</text>
<text x="64" y="208" font-size="13">wwᴿ,  aⁱbʲcᵏ with i=j or j=k</text>
<rect x="66" y="218" width="488" height="108" rx="12" fill="#f7f8fe" stroke="#e8553a" stroke-width="2"/>
<text x="78" y="240" font-weight="bold" fill="#e8553a">Deterministic CF</text>
<text x="78" y="260" font-size="13">aⁿbⁿ,  wcwᴿ,  #a = #b</text>
<rect x="80" y="270" width="460" height="50" rx="12" fill="#ffffff" stroke="#2a3bd1" stroke-width="2"/>
<text x="92" y="292" font-weight="bold" fill="#2a3bd1">Regular</text>
<text x="92" y="312" font-size="13">a*b*,  even number of 1s</text>
</g></svg>
```

## A routine for classifying languages

When a question lists six languages and asks which are context-free, go down this list for each one.

1. **Is it finite, or does it impose only bounded memory?** Then regular. $\{a^n b^n : n \le 1000\}$ is finite, hence regular. "Length divisible by 3", "contains $aba$", "$m + n$ even" are regular.
2. **Unary?** Then context-free means regular, and regular unary languages have lengths that are eventually periodic. Squares, primes, powers of two: not context-free.
3. **Count the independent comparisons.** One comparison of two counts, or several **nested** comparisons: context-free. Two simultaneous comparisons on the same counts ($i = j = k$), or **crossing** ones ($a^n b^m c^n d^m$, $ww$): not context-free.
4. **Is a guess needed?** If a stack machine must guess where the middle is, or which of two conditions to check ($ww^R$; $i = j$ or $j = k$), it is context-free but not deterministic.
5. **Complements and "not equal".** "Not equal" is usually easier than "equal": $\{a^n b^m : n \ne m\}$ is a DCFL, and the complement of $\{ww\}$ is context-free (generate an odd-length string, or two halves that differ at some position).
6. **Prove it.** For "yes", write the grammar or describe the PDA. For "no", pump, or intersect with a regular language to reach a known non-CFL.

### A table to learn from

| Language | Class | Reason |
|---|---|---|
| equal numbers of $ab$ and $ba$ substrings | regular | same first and last letter |
| $\{a^m b^n : m + n \text{ even}\}$ | regular | parity only |
| $\{a^n b^n : n \le 1000\}$ | regular | finite |
| $\{a^n b^m : n \ne m\}$ | DCFL, not regular | one comparison, no guess |
| $\{w : \#a(w) = \#b(w)\}$ | DCFL, not regular | stack holds the surplus |
| $\{a^n b^m c^m d^n\}$ | DCFL | nested comparisons |
| $\{wcw^R\}$ | DCFL | the marker shows the middle |
| $\{ww^R\}$ | CFL, not DCFL | middle must be guessed |
| $\{a^i b^j c^k : i = j \text{ or } j = k\}$ | CFL, not DCFL | guess which test; inherently ambiguous |
| $\{a^m b^n : m \le n \le 2m\}$ | CFL | $S \to aSb \mid aSbb \mid \varepsilon$ |
| complement of $\{ww\}$ | CFL | odd length, or a mismatch at some position |
| $\{a^n b^m c^n d^m\}$ | CSL, not CFL | crossing |
| $\{ww\}$ | CSL, not CFL | crossing copy |
| $\{w : \#a = \#b = \#c\}$ | CSL, not CFL | intersect with $a^*b^*c^*$ |
| $\{a^{n^2}\}$, $\{a^{2^n}\}$, primes | CSL, not CFL | unary, not regular |

The grammar for the complement of $\{ww\}$ is short enough to learn: $S \to AB \mid BA \mid O$, $A \to a \mid XAX$, $B \to b \mid XBX$, $X \to a \mid b$, $O \to X \mid XXO$. Here $A$ generates an odd-length string with $a$ in the centre, $B$ the same with $b$. The string $AB$ has even length and, lined up as two halves, has an $a$ in the first half opposite a $b$ in the second. It was checked against brute force for all strings up to length 8.

## Shortcuts and traps

- **The pumping lemma is a one-way test.** Satisfying it proves nothing. Only failing it proves non-membership.
- **You choose $s$ and $i$; you do not choose the split.** An answer that picks a convenient $u, v, x, y, z$ is wrong. Cover every split.
- **Pump down.** $i = 0$ is allowed, and it is often the only move that works ($a^i b^j$ with $i > j$).
- **A subset of a regular language can be anything.** $\{a^n b^n\} \subseteq a^*b^*$. A superset can be anything too: $\Sigma^*$ is regular.
- **Union of non-regular languages can be regular:** $\{a^n b^n\} \cup$ its complement is $\Sigma^*$.
- **Regular ∩ CFL is context-free, and regular ∩ DCFL is deterministic.** Use it to cut a language down to a shape you recognise.
- **Infinite union** of regular languages can be anything: every language is a union of singletons.
- **Concatenation trap:** $L \cdot L$ with $L = \{a^n b^n\}$ is $\{a^n b^n a^m b^m\}$, context-free, not the crossing language.

## Test yourself

<details><summary>1. Is the language a to the n b to the m c to the k with n + m = k context-free? Regular?</summary>

**Context-free, not regular.** $S \to aSc \mid T$, $T \to bTc \mid \varepsilon$ (nested matching). It is not regular: intersect with $a^*c^*$ to get $\{a^n c^n\}$.
</details>

<details><summary>2. Which split condition in the CFL pumping lemma stops you from proving a to the n b to the n is not context-free?</summary>

None needs to stop you; the language **is** context-free, so no proof exists. The opponent picks $v = a^k$, $y = b^k$ around the middle, and every pump stays in the language.
</details>

<details><summary>3. L1 and L2 are context-free. Which of these must be context-free: their union, their intersection, the intersection of L1 with a regular language, the complement of L1?</summary>

The **union** and **L1 ∩ regular** must be. The intersection and the complement need not be.
</details>

<details><summary>4. Show quickly that strings with equal numbers of a, b and c is not context-free.</summary>

Intersect with the regular $a^*b^*c^*$. The result is $\{a^n b^n c^n\}$, which is not context-free. Since CFL ∩ regular is always context-free, the original cannot be context-free.
</details>

<details><summary>5. How many states does the minimal DFA for strings over a, b whose length is divisible by 3 and that end in b have?</summary>

**4**, not 6. It is tempting to remember (length mod 3) × (last letter), but the last letter matters only when the length is already a multiple of 3: from length 1 or 2 mod 3, the rest of the string must supply a final letter anyway. The Myhill–Nerode classes are: length $\equiv 0$ ending in $b$ (accepting), length $\equiv 0$ not ending in $b$ (including the empty string), length $\equiv 1$, length $\equiv 2$. A brute-force count of distinguishable prefixes confirms 4.
</details>

<details><summary>6. True or false: the complement of a deterministic context-free language is context-free.</summary>

**True.** DCFLs are closed under complement, and every DCFL is context-free.
</details>

<details><summary>7. Is a to the n b to the n squared context-free?</summary>

**No.** Take $s = a^p b^{p^2}$. If $vy$ has only $a$s or only $b$s, pumping breaks the relation at once. If $v$ has $a$s and $y$ has $b$s, say $k$ and $m$ letters with $|vxy| \le p$, pumping to $i = 2$ gives $a^{p+k} b^{p^2+m}$, and $(p+k)^2 \ge p^2 + 2p > p^2 + m$ since $m < p$. So it is never in $L$.
</details>
