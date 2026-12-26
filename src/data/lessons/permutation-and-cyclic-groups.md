---
slug: permutation-and-cyclic-groups
title: Permutation groups, cyclic groups and the Sylow theorems in use
subject: Abstract algebra
unit: Algebra
exams: tifr, isi-cmi, cmi, imsc, iit-jam
level: Intermediate to exam level
summary: Write any permutation in cycles and read off its order, sign and conjugacy class at a glance; know every subgroup and generator of a cyclic group; and use orbit counting and the Sylow theorems to settle questions about groups of a given order.
refs:
  - MIT OpenCourseWare 18.701: Algebra I (Michael Artin) | https://ocw.mit.edu/courses/18-701-algebra-i-fall-2010/
  - Judson, Abstract Algebra: Theory and Applications (free textbook), chapter 5: Permutation groups | https://judsonbooks.org/aata-files/aata-html/permute.html
  - Judson, Abstract Algebra: Theory and Applications, chapter 15: The Sylow theorems | https://judsonbooks.org/aata-files/aata-html/sylow.html
  - Wikipedia: Cyclic group | https://en.wikipedia.org/wiki/Cyclic_group
---

## Ten seats, one rule

Ten students sit in seats 1 to 10. Every minute the teacher claps and each student moves by the same rule: from seat 1 to seat 4, 4 to 7, 7 to 2, 2 to 9, 9 to 1, 3 to 8, 8 to 5, 5 to 3, and 6 and 10 swap. How many claps until everyone is back where they started?

Follow one student at a time. The one in seat 1 visits 4, 7, 2, 9 and is home after 5 claps. The one in seat 3 visits 8, 5 and is home after 3. The pair in 6 and 10 are home after every 2 claps. Everyone is home together for the first time after a number of claps divisible by 5, 3 and 2: **lcm(5, 3, 2) = 30**.

```figure The seating rule split into its cycles. Each student only ever moves around their own loop, so the whole rule repeats when every loop has gone round a whole number of times.
<svg viewBox="0 0 560 270" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="The permutation of ten seats drawn as three disjoint cycles: a 5-cycle 1 to 4 to 7 to 2 to 9, a 3-cycle 3 to 8 to 5, and a 2-cycle swapping 6 and 10.">
<rect width="560" height="270" fill="#f7f8fe"/>
<defs><marker id="ah" markerWidth="10" markerHeight="10" refX="9" refY="5" orient="auto" markerUnits="userSpaceOnUse"><path d="M0,0 L10,5 L0,10 z" fill="#1b2160"/></marker></defs>
<g font-family="sans-serif" font-size="15" fill="#1b2160">
<line x1="127.1" y1="73.8" x2="167.0" y2="102.8" stroke="#2a3bd1" stroke-width="2.2" marker-end="url(#ah)"/>
<line x1="176.9" y1="127.6" x2="161.7" y2="174.5" stroke="#2a3bd1" stroke-width="2.2" marker-end="url(#ah)"/>
<line x1="141.1" y1="191.6" x2="91.9" y2="191.6" stroke="#2a3bd1" stroke-width="2.2" marker-end="url(#ah)"/>
<line x1="69.2" y1="177.4" x2="54.0" y2="130.5" stroke="#2a3bd1" stroke-width="2.2" marker-end="url(#ah)"/>
<line x1="60.6" y1="104.6" x2="100.4" y2="75.6" stroke="#2a3bd1" stroke-width="2.2" marker-end="url(#ah)"/>
<circle cx="115.0" cy="65.0" r="15" fill="#ffffff" stroke="#2a3bd1" stroke-width="2.2"/><text x="115.0" y="70.0" text-anchor="middle">1</text>
<circle cx="181.6" cy="113.4" r="15" fill="#ffffff" stroke="#2a3bd1" stroke-width="2.2"/><text x="181.6" y="118.4" text-anchor="middle">4</text>
<circle cx="156.1" cy="191.6" r="15" fill="#ffffff" stroke="#2a3bd1" stroke-width="2.2"/><text x="156.1" y="196.6" text-anchor="middle">7</text>
<circle cx="73.9" cy="191.6" r="15" fill="#ffffff" stroke="#2a3bd1" stroke-width="2.2"/><text x="73.9" y="196.6" text-anchor="middle">2</text>
<circle cx="48.4" cy="113.4" r="15" fill="#ffffff" stroke="#2a3bd1" stroke-width="2.2"/><text x="48.4" y="118.4" text-anchor="middle">9</text>
<line x1="317.5" y1="93.0" x2="348.6" y2="146.9" stroke="#e8553a" stroke-width="2.2" marker-end="url(#ah)"/>
<line x1="342.6" y1="162.5" x2="280.4" y2="162.5" stroke="#e8553a" stroke-width="2.2" marker-end="url(#ah)"/>
<line x1="269.9" y1="149.5" x2="301.0" y2="95.6" stroke="#e8553a" stroke-width="2.2" marker-end="url(#ah)"/>
<circle cx="310.0" cy="80.0" r="15" fill="#ffffff" stroke="#e8553a" stroke-width="2.2"/><text x="310.0" y="85.0" text-anchor="middle">3</text>
<circle cx="357.6" cy="162.5" r="15" fill="#ffffff" stroke="#e8553a" stroke-width="2.2"/><text x="357.6" y="167.5" text-anchor="middle">8</text>
<circle cx="262.4" cy="162.5" r="15" fill="#ffffff" stroke="#e8553a" stroke-width="2.2"/><text x="262.4" y="167.5" text-anchor="middle">5</text>
<path d="M482.0,98.0 Q505.0,135.0 482.0,172.0" fill="none" stroke="#15803d" stroke-width="2.2" marker-end="url(#ah)"/>
<path d="M458.0,172.0 Q435.0,135.0 458.0,98.0" fill="none" stroke="#15803d" stroke-width="2.2" marker-end="url(#ah)"/>
<circle cx="470.0" cy="90.0" r="15" fill="#ffffff" stroke="#15803d" stroke-width="2.2"/><text x="470.0" y="95.0" text-anchor="middle">6</text>
<circle cx="470.0" cy="180.0" r="15" fill="#ffffff" stroke="#15803d" stroke-width="2.2"/><text x="470.0" y="185.0" text-anchor="middle">10</text>
<text x="115" y="235" text-anchor="middle">length 5</text><text x="310" y="235" text-anchor="middle">length 3</text><text x="470" y="235" text-anchor="middle">length 2</text>
<text x="280" y="262" text-anchor="middle" font-size="14" fill="#55608f">σ = (1 4 7 2 9)(3 8 5)(6 10): back to the start after lcm(5, 3, 2) = 30 steps</text>
</g></svg>
```

That small idea, breaking a permutation into independent loops, answers most exam questions on permutations. This lesson builds it into the theory of $S_n$, then turns to cyclic groups, and ends with the Sylow theorems, the main tool for questions of the form "what can a group of order 45 look like?". Background: [Groups and Lagrange's theorem](/lessons/groups-lagrange) and [Normal subgroups and homomorphisms](/lessons/normal-subgroups-and-homomorphisms).

## Cycles: order and sign

$S_n$ is the group of all bijections of $\{1, \dots, n\}$, with $n!$ elements. We compose right to left: $\sigma\tau$ means "do $\tau$, then $\sigma$".

A **$k$-cycle** $(a_1\, a_2\, \dots\, a_k)$ sends $a_1 \to a_2 \to \dots \to a_k \to a_1$ and fixes everything else. Two cycles with no common entries are **disjoint**, and disjoint cycles commute, since they move different points.

**Every permutation is a product of disjoint cycles, uniquely up to order.** Start at any point and follow it until it returns (it must, since there are finitely many points and $\sigma$ is one-to-one); that is one cycle. Start again at a point not yet used. The cycles are forced by $\sigma$, so they are unique. The list of cycle lengths, including 1 for each fixed point, is the **cycle type**.

**Order.** A $k$-cycle has order $k$. For disjoint cycles $c_1, \dots, c_r$ that commute, $(c_1 \cdots c_r)^m = c_1^m \cdots c_r^m$, and this is the identity exactly when each $c_i^m$ is (they move different points). So
$$\operatorname{ord}(\sigma) = \operatorname{lcm}(\text{cycle lengths}).$$

### Transpositions and the sign

A 2-cycle is a **transposition**. Every cycle is a product of transpositions:
$$(a_1\, a_2\, \dots\, a_k) = (a_1\, a_k)(a_1\, a_{k-1}) \cdots (a_1\, a_2),$$
which uses $k - 1$ of them (check it on $a_1$: the first factor applied, $(a_1\,a_2)$, sends it to $a_2$, and no later factor moves $a_2$). So every permutation is a product of transpositions. The number of transpositions is not fixed, but **its parity is**. This needs a proof, because it is the whole reason the sign exists.

**Lemma.** Let $c(\sigma)$ be the number of cycles of $\sigma$, counting fixed points. For a transposition $\tau = (a\,b)$, $c(\tau\sigma) = c(\sigma) \pm 1$.

*Proof.* $\tau\sigma$ agrees with $\sigma$ except on the two points that $\sigma$ sends to $a$ and to $b$.

- If $a$ and $b$ are in the **same** cycle of $\sigma$, write it as $(a\, x_1 \dots x_i\, b\, y_1 \dots y_j)$ (either list may be empty). In $\tau\sigma$, $x_i$ goes to $b$ and then to $a$, and $y_j$ goes to $a$ and then to $b$. So the cycle becomes $(a\, x_1 \dots x_i)(b\, y_1 \dots y_j)$: it **splits**, and $c$ goes up by 1.
- If they are in **different** cycles $(a\, x_1 \dots x_i)(b\, y_1 \dots y_j)$, the same bookkeeping gives the single cycle $(a\, x_1 \dots x_i\, b\, y_1 \dots y_j)$: they **merge**, and $c$ goes down by 1. ∎

For example $(1\,3)(1\,2\,3\,4\,5) = (1\,2)(3\,4\,5)$ and $(1\,3)(1\,2)(3\,4\,5) = (1\,2\,3\,4\,5)$.

**Theorem.** If $\sigma = \tau_1 \tau_2 \cdots \tau_k$ is a product of transpositions, then $k \equiv n - c(\sigma) \pmod 2$. So the parity of $k$ depends only on $\sigma$.

*Proof.* Build $\sigma$ by starting from the identity, which has $n$ cycles, and multiplying on the left by $\tau_k$, then $\tau_{k-1}$, and so on. Each step changes the number of cycles by exactly $\pm 1$, so after $k$ steps $c(\sigma) \equiv n - k \pmod 2$. ∎

Define $\operatorname{sgn}(\sigma) = (-1)^k = (-1)^{n - c(\sigma)}$. Concatenating products shows $\operatorname{sgn}(\sigma\tau) = \operatorname{sgn}(\sigma)\operatorname{sgn}(\tau)$: the sign is a homomorphism $S_n \to \{\pm1\}$. Its kernel, the **even** permutations, is the **alternating group** $A_n$, of order $n!/2$ for $n \ge 2$.

> A $k$-cycle has sign $(-1)^{k-1}$: **odd-length cycles are even**. The seating rule has sign $(+1)(+1)(-1) = -1$.

## Conjugacy in Sₙ: same shape, new labels

**Conjugation relabels.** For any $\tau$, if $\sigma$ sends $i$ to $j$ then $\tau\sigma\tau^{-1}$ sends $\tau(i)$ to $\tau(j)$: indeed $\tau\sigma\tau^{-1}(\tau(i)) = \tau(\sigma(i)) = \tau(j)$. So to conjugate, apply $\tau$ to every entry of the cycle notation:
$$\tau\,(a_1\,\dots\,a_k)\cdots\,\tau^{-1} = (\tau(a_1)\,\dots\,\tau(a_k))\cdots$$
Consequently **two permutations are conjugate in $S_n$ exactly when they have the same cycle type**: same type means we can choose $\tau$ to carry one cycle notation onto the other entry by entry.

**Class sizes.** If the type has $m_k$ cycles of length $k$, the number of permutations of that type is
$$\frac{n!}{\prod_k k^{m_k}\, m_k!}.$$
Reason: fill the $n$ slots of the pattern with $1, \dots, n$ in $n!$ ways; each $k$-cycle can be written starting at any of its $k$ entries, and cycles of equal length can be listed in any of $m_k!$ orders, each giving the same permutation. The denominator is the size of the centraliser of any element of the class.

For $S_4$: types $1^4, 2\,1^2, 2^2, 3\,1, 4$ give $1, 6, 3, 8, 6$ elements, totalling 24.

```figure The 24 elements of S₄ in their five conjugacy classes, each box one element. Classes are unions of whole cycle types, and the even classes together make up A₄.
<svg viewBox="0 0 560 200" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="The 24 elements of S4 split into five conjugacy classes of sizes 1, 6, 3, 8 and 6, coloured by sign: blue even, coral odd.">
<rect width="560" height="200" fill="#f7f8fe"/>
<g font-family="sans-serif" font-size="14" fill="#1b2160" text-anchor="middle">
<rect x="20.0" y="70" width="21.7" height="50" fill="#c7d0fb" stroke="#1b2160" stroke-width="1.5"/>
<text x="30.8" y="101" font-weight="bold">1</text>
<text x="30.8" y="40">e</text>
<text x="30.8" y="142" font-size="13" fill="#55608f">even</text>
<rect x="41.7" y="70" width="130.0" height="50" fill="#f9c9bd" stroke="#1b2160" stroke-width="1.5"/>
<line x1="63.3" y1="70" x2="63.3" y2="120" stroke="#ffffff" stroke-width="1"/>
<line x1="85.0" y1="70" x2="85.0" y2="120" stroke="#ffffff" stroke-width="1"/>
<line x1="106.7" y1="70" x2="106.7" y2="120" stroke="#ffffff" stroke-width="1"/>
<line x1="128.3" y1="70" x2="128.3" y2="120" stroke="#ffffff" stroke-width="1"/>
<line x1="150.0" y1="70" x2="150.0" y2="120" stroke="#ffffff" stroke-width="1"/>
<text x="106.7" y="101" font-weight="bold">6</text>
<text x="106.7" y="55">transpositions</text>
<text x="106.7" y="142" font-size="13" fill="#55608f">odd</text>
<rect x="171.7" y="70" width="65.0" height="50" fill="#c7d0fb" stroke="#1b2160" stroke-width="1.5"/>
<line x1="193.3" y1="70" x2="193.3" y2="120" stroke="#ffffff" stroke-width="1"/>
<line x1="215.0" y1="70" x2="215.0" y2="120" stroke="#ffffff" stroke-width="1"/>
<text x="204.2" y="101" font-weight="bold">3</text>
<text x="204.2" y="55">(ab)(cd)</text>
<text x="204.2" y="142" font-size="13" fill="#55608f">even</text>
<rect x="236.7" y="70" width="173.3" height="50" fill="#c7d0fb" stroke="#1b2160" stroke-width="1.5"/>
<line x1="258.3" y1="70" x2="258.3" y2="120" stroke="#ffffff" stroke-width="1"/>
<line x1="280.0" y1="70" x2="280.0" y2="120" stroke="#ffffff" stroke-width="1"/>
<line x1="301.7" y1="70" x2="301.7" y2="120" stroke="#ffffff" stroke-width="1"/>
<line x1="323.3" y1="70" x2="323.3" y2="120" stroke="#ffffff" stroke-width="1"/>
<line x1="345.0" y1="70" x2="345.0" y2="120" stroke="#ffffff" stroke-width="1"/>
<line x1="366.7" y1="70" x2="366.7" y2="120" stroke="#ffffff" stroke-width="1"/>
<line x1="388.3" y1="70" x2="388.3" y2="120" stroke="#ffffff" stroke-width="1"/>
<text x="323.3" y="101" font-weight="bold">8</text>
<text x="323.3" y="55">3-cycles</text>
<text x="323.3" y="142" font-size="13" fill="#55608f">even</text>
<rect x="410.0" y="70" width="130.0" height="50" fill="#f9c9bd" stroke="#1b2160" stroke-width="1.5"/>
<line x1="431.7" y1="70" x2="431.7" y2="120" stroke="#ffffff" stroke-width="1"/>
<line x1="453.3" y1="70" x2="453.3" y2="120" stroke="#ffffff" stroke-width="1"/>
<line x1="475.0" y1="70" x2="475.0" y2="120" stroke="#ffffff" stroke-width="1"/>
<line x1="496.7" y1="70" x2="496.7" y2="120" stroke="#ffffff" stroke-width="1"/>
<line x1="518.3" y1="70" x2="518.3" y2="120" stroke="#ffffff" stroke-width="1"/>
<text x="475.0" y="101" font-weight="bold">6</text>
<text x="475.0" y="55">4-cycles</text>
<text x="475.0" y="142" font-size="13" fill="#55608f">odd</text>
<line x1="30.8" y1="44" x2="30.8" y2="66" stroke="#1b2160" stroke-width="1"/>
<text x="280" y="180">even classes: 1 + 3 + 8 = 12 elements, the subgroup A₄</text>
</g></svg>
```

Normal subgroups are unions of classes (they are closed under conjugation), which makes them easy to hunt. In $S_4$ the possible sizes of a normal subgroup must be sums of class sizes including the 1, and divide 24: that leaves $1$, $1+3 = 4$ (the Klein group $V$), $1+3+8 = 12$ ($A_4$) and 24.

**Classes in $A_n$** can be smaller, because fewer conjugators are allowed. For instance, $A_5$ has classes of sizes $1, 15, 20, 12, 12$: the 24 five-cycles split into two classes of 12. We state this without proof; it is what makes $A_5$ simple (no normal subgroups except the trivial ones), since no sum of these sizes that includes 1 divides 60 except 1 and 60.

## Cyclic groups, completely

A group is **cyclic** if it is $\langle g \rangle$ for some $g$. If $g$ has infinite order, $k \mapsto g^k$ is an isomorphism from $\mathbb{Z}$; if $g$ has order $n$, the same map induces $\mathbb{Z}_n \cong \langle g \rangle$. So up to isomorphism the cyclic groups are $\mathbb{Z}$ and the $\mathbb{Z}_n$. Here is everything an exam can ask about them, with proofs. Let $G = \langle g \rangle$ have order $n$.

1. **Every subgroup is cyclic.** Let $H \le G$, $H \ne \{e\}$, and let $m$ be the smallest positive integer with $g^m \in H$. For $g^k \in H$ divide: $k = qm + r$, $0 \le r < m$. Then $g^r = g^k (g^m)^{-q} \in H$, so $r = 0$ by minimality. Hence $H = \langle g^m \rangle$. Since $g^n = e \in H$, the same argument gives $m \mid n$.
2. **$\operatorname{ord}(g^k) = n / \gcd(n, k)$.** With $d = \gcd(n, k)$: $(g^k)^t = e \iff n \mid kt \iff \frac nd \mid \frac kd t \iff \frac nd \mid t$, since $\frac nd$ and $\frac kd$ are coprime.
3. **Exactly one subgroup of each order $d \mid n$**, namely $\langle g^{n/d} \rangle$. By point 1 a subgroup is $\langle g^m \rangle$ with $m \mid n$, and it has order $n/m$; order $d$ forces $m = n/d$.
4. **Generators.** $g^k$ generates $G$ exactly when $\gcd(n, k) = 1$, so there are $\varphi(n)$ generators (Euler's function).
5. **Elements of order $d$**: exactly $\varphi(d)$ for each $d \mid n$. They are the generators of the unique subgroup of order $d$. Counting every element once by its order gives the identity $\sum_{d \mid n} \varphi(d) = n$.
6. **$\mathbb{Z}_m \times \mathbb{Z}_n$ is cyclic exactly when $\gcd(m, n) = 1$.** The order of $(a, b)$ is $\operatorname{lcm}(\operatorname{ord} a, \operatorname{ord} b)$, which divides $\operatorname{lcm}(m, n)$; this equals $mn$ only if $\gcd(m,n) = 1$, and then $(1, 1)$ has order $mn$.
7. **Automorphisms.** A homomorphism $\mathbb{Z}_n \to \mathbb{Z}_n$ is $x \mapsto kx$, and it is a bijection exactly when $k$ is a generator. So $\operatorname{Aut}(\mathbb{Z}_n) \cong U(n)$, the units mod $n$, of order $\varphi(n)$.

```figure Z₁₂ has exactly one subgroup for each divisor of 12, ordered by containment. The box on the right lists the elements of each order; there are φ(d) of order d, and the counts add up to 12.
<svg viewBox="0 0 560 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="The six subgroups of Z12, one for each divisor of 12, arranged by containment and labelled with a generator and the order, with a table of how many elements have each order.">
<rect width="560" height="300" fill="#f7f8fe"/>
<g stroke="#64748b" stroke-width="2">
<line x1="280" y1="40" x2="170" y2="115"/><line x1="280" y1="40" x2="390" y2="115"/>
<line x1="170" y1="115" x2="80" y2="190"/><line x1="170" y1="115" x2="280" y2="190"/><line x1="390" y1="115" x2="280" y2="190"/>
<line x1="80" y1="190" x2="180" y2="265"/><line x1="280" y1="190" x2="180" y2="265"/>
</g>
<g font-family="sans-serif" font-size="14" text-anchor="middle" fill="#1b2160">
<rect x="220" y="24" width="120" height="32" rx="7" fill="#2a3bd1"/><text x="280" y="45" fill="#ffffff">⟨1⟩, order 12</text>
<rect x="115" y="99" width="110" height="32" rx="7" fill="#ffffff" stroke="#2a3bd1" stroke-width="2"/><text x="170" y="120">⟨2⟩, order 6</text>
<rect x="335" y="99" width="110" height="32" rx="7" fill="#ffffff" stroke="#2a3bd1" stroke-width="2"/><text x="390" y="120">⟨3⟩, order 4</text>
<rect x="25" y="174" width="110" height="32" rx="7" fill="#ffffff" stroke="#2a3bd1" stroke-width="2"/><text x="80" y="195">⟨4⟩, order 3</text>
<rect x="225" y="174" width="110" height="32" rx="7" fill="#ffffff" stroke="#2a3bd1" stroke-width="2"/><text x="280" y="195">⟨6⟩, order 2</text>
<rect x="125" y="249" width="110" height="32" rx="7" fill="#ffffff" stroke="#2a3bd1" stroke-width="2"/><text x="180" y="270">⟨0⟩, order 1</text>
<rect x="420" y="160" width="130" height="128" rx="6" fill="#ffffff" stroke="#b7791f" stroke-width="1.5"/>
<text x="485" y="180" font-weight="bold" font-size="13">order d: count φ(d)</text>
<g font-size="13"><text x="485" y="199">12: 1, 5, 7, 11</text><text x="485" y="216">6: 2, 10</text><text x="485" y="233">4: 3, 9</text><text x="485" y="250">3: 4, 8</text><text x="485" y="267">2: 6</text><text x="485" y="284">1: 0</text></g>
</g>
</svg>
```

## Counting with group actions

A group $G$ **acts** on a set $X$ if each $g$ permutes $X$ and $(gh)\cdot x = g\cdot(h \cdot x)$, $e \cdot x = x$. The **orbit** of $x$ is $Gx = \{g \cdot x\}$ and its **stabiliser** is $G_x = \{g : g \cdot x = x\}$, a subgroup.

**Orbit–stabiliser theorem.** $|Gx| = [G : G_x]$, so for finite $G$, $|Gx| \cdot |G_x| = |G|$.

*Proof.* Send the coset $gG_x$ to $g\cdot x$. Then $gG_x = hG_x \iff h^{-1}g \in G_x \iff h^{-1}g\cdot x = x \iff g \cdot x = h \cdot x$. Left to right says the map is well defined, right to left that it is one-to-one, and it is onto the orbit by definition. ∎

Let $G$ act on itself by conjugation. The orbits are the conjugacy classes, the stabiliser of $x$ is its centraliser $C(x)$, and the one-element classes are the elements of the centre $Z(G)$. Adding up orbit sizes gives the **class equation**
$$|G| = |Z(G)| + \sum_i [G : C(x_i)],$$
the sum over one representative of each class with more than one element.

**A group of order $p^n$ ($p$ prime, $n \ge 1$) has a non-trivial centre.** Each $[G : C(x_i)]$ is greater than 1 and divides $p^n$, so it is a multiple of $p$. Then $|Z(G)| = |G| - \sum[G : C(x_i)]$ is a multiple of $p$, and it is at least 1, so it is at least $p$. ∎

**Every group of order $p^2$ is abelian.** $Z(G)$ has order $p$ or $p^2$. If it were $p$, then $G/Z(G)$ would have order $p$, so it would be cyclic, which forces $G$ to be abelian (Example 5 in the normal subgroups lesson) and so $Z(G) = G$, a contradiction. ∎

## The Sylow theorems and how to use them

Lagrange says a subgroup's order divides $|G|$; the converse fails ($A_4$ has none of order 6, proved below). For prime powers, though, the converse holds. Write $|G| = p^a m$ with $p \nmid m$. A subgroup of order $p^a$ is a **Sylow $p$-subgroup**. We state the theorems; the proofs (by group actions) are in the Judson chapter listed in the references.

> **Cauchy.** If a prime $p$ divides $|G|$, then $G$ has an element of order $p$.
>
> **Sylow I.** Sylow $p$-subgroups exist.
>
> **Sylow II.** Any two Sylow $p$-subgroups are conjugate.
>
> **Sylow III.** Their number $n_p$ satisfies $n_p \equiv 1 \pmod p$ and $n_p \mid m$.

By Sylow II, **$n_p = 1$ exactly when the Sylow $p$-subgroup is normal**: its conjugates are all the Sylow $p$-subgroups.

Two facts we use again and again: two distinct subgroups of prime order $p$ meet only in $e$ (their intersection is a subgroup of a group of order $p$), so $n_p$ subgroups of order $p$ contain $n_p(p-1)$ elements of order $p$. And if $P, Q \trianglelefteq G$ with $P \cap Q = \{e\}$, then elements of $P$ commute with elements of $Q$: the commutator $pqp^{-1}q^{-1}$ is $(pqp^{-1})q^{-1} \in Q$ and $p(qp^{-1}q^{-1}) \in P$, so it is $e$.

## Worked examples

### Example 1 (easy): read off everything from the cycles

$\sigma = (1\,2\,3)(4\,5)$ in $S_5$. Order $\operatorname{lcm}(3,2) = 6$. Sign $(+1)(-1) = -1$, odd. Conjugacy class: type $3\,2$, size $\frac{120}{3 \cdot 2} = 20$. Its centraliser therefore has $120/20 = 6$ elements: it is $\langle \sigma \rangle$ itself.

### Example 2: how many elements of order 2 in S5? of order 6 in S6?

Order 2 means every cycle has length 1 or 2: transpositions $\frac{5!}{2 \cdot 3!} = 10$ and double transpositions $\frac{5!}{2^2 \cdot 2! \cdot 1} = 15$. **Total 25.** In $S_6$, lcm 6 needs a 6-cycle ($\frac{720}{6} = 120$) or type $3\,2\,1$ ($\frac{720}{3 \cdot 2} = 120$); type $3\,3$ has order 3 and $2\,2\,2$ order 2. **Total 240.**

### Example 3: the largest order of an element of S7

We want the largest lcm of a partition of 7. Try them: $7 \to 7$; $6+1 \to 6$; $5+2 \to 10$; $4+3 \to 12$; $3+2+2 \to 6$; $4+2+1 \to 4$. **The maximum is 12**, from type $4\,3$. Notice that $7$ itself loses: splitting into coprime parts wins.

```python
from sympy.utilities.iterables import partitions
from math import lcm
print([max(lcm(*[k for k, m in p.items() for _ in range(m)]) for p in partitions(n)) for n in range(1, 13)])
```

This prints `[1, 2, 3, 4, 6, 6, 12, 15, 20, 30, 30, 60]`.

### Example 4: A4 has no subgroup of order 6

Suppose $H \le A_4$ with $|H| = 6$. Then $[A_4 : H] = 2$, so $H$ is normal and $A_4/H \cong \mathbb{Z}_2$. In a group of order 2 every square is the identity, so $g^2 \in H$ for every $g \in A_4$. Every 3-cycle is a square: $(a\,b\,c) = (a\,c\,b)^2$. So $H$ contains all eight 3-cycles, too many for a group of 6 elements. **Contradiction**, so no such $H$.

### Example 5: in Zₙ, count and list

In $\mathbb{Z}_{20}$: generators $\varphi(20) = 8$; elements of order 4: $\varphi(4) = 2$, namely $5$ and $15$; the subgroup of order 10 is $\langle 2 \rangle$. Is $\mathbb{Z}_4 \times \mathbb{Z}_6$ cyclic? $\gcd(4, 6) = 2$, so **no**; its largest element order is $\operatorname{lcm}(4, 6) = 12$. And $U(8) = \{1, 3, 5, 7\}$ is not cyclic because $3^2 \equiv 5^2 \equiv 7^2 \equiv 1 \pmod 8$.

### Example 6 (Sylow, standard): every group of order 15 is cyclic

$15 = 3 \cdot 5$. $n_3 \mid 5$ and $n_3 \equiv 1 \pmod 3$ leave $n_3 = 1$; $n_5 \mid 3$ and $n_5 \equiv 1 \pmod 5$ leave $n_5 = 1$. So $P = \langle x \rangle$ of order 3 and $Q = \langle y \rangle$ of order 5 are both normal, meet in $e$, and therefore commute elementwise. Then $(xy)^k = x^k y^k$, which is $e$ only if $x^k = y^{-k} \in P \cap Q = \{e\}$, that is, only if $3 \mid k$ and $5 \mid k$. So $xy$ has order 15: **$G \cong \mathbb{Z}_{15}$**. The same argument shows a group of order $pq$ ($p < q$ primes) is cyclic whenever $p \nmid q - 1$.

### Example 7 (TIFR and NBHM level): groups of order 45 and 30

*Order 45 = 9 · 5.* $n_5 \mid 9$, $n_5 \equiv 1 \pmod 5$: only 1. $n_3 \mid 5$, $n_3 \equiv 1 \pmod 3$: only 1. So $P$ (order 9) and $Q$ (order 5) are normal, meet in $e$, and commute elementwise. The map $P \times Q \to G$, $(a, b) \mapsto ab$, is then a homomorphism, one-to-one (if $ab = e$ then $a = b^{-1} \in P \cap Q$), and onto by counting. $P$ is abelian (order $3^2$), so **every group of order 45 is abelian**: $\mathbb{Z}_{45}$ or $\mathbb{Z}_3 \times \mathbb{Z}_{15}$.

*Order 30: no simple group.* $n_5 \in \{1, 6\}$ and $n_3 \in \{1, 10\}$. If both were large, we would have $6 \cdot 4 = 24$ elements of order 5 and $10 \cdot 2 = 20$ of order 3, that is 44 elements in a group of 30. So **some Sylow subgroup is normal**.

As a check on Sylow III, $S_4$ (order $24 = 2^3 \cdot 3$) has $n_3 = 4$ (eight 3-cycles, two per subgroup) and $n_2 = 3$ (three copies of $D_4$): $4 \equiv 1 \pmod 3$, $4 \mid 8$, and $3 \equiv 1 \pmod 2$, $3 \mid 3$.

## Shortcuts and traps

> Order is the lcm of the cycle lengths, not the product and not the sum.

- **Overlapping cycles must be multiplied out first.** $(1\,2)(2\,3) = (1\,2\,3)$ has order 3, not $\operatorname{lcm}(2, 2) = 2$.
- **Sign by counting:** $\operatorname{sgn} = (-1)^{n - c}$, with fixed points counted as cycles. Or: the number of even-length cycles decides the sign.
- **Right to left or left to right?** Books differ. Products of disjoint cycles never care; anything else does, so check the convention in the question.
- **Class sizes in $A_n$ differ from those in $S_n$.** Same cycle type does not always mean conjugate in $A_n$.
- **Cyclic group facts are about divisors.** "How many subgroups does $\mathbb{Z}_{n}$ have?" is the number of divisors of $n$. "How many elements of order 8 in $\mathbb{Z}_{24}$?" is $\varphi(8) = 4$.
- **$\mathbb{Z}_m \times \mathbb{Z}_n \cong \mathbb{Z}_{mn}$ needs coprime $m, n$.** $\mathbb{Z}_2 \times \mathbb{Z}_2 \not\cong \mathbb{Z}_4$.
- **Sylow arithmetic:** list the divisors of $m$ that are $\equiv 1 \pmod p$. If only 1 is left, the subgroup is normal. If not, count elements of prime order and look for an overflow.
- **Cayley's theorem**, in one line: $G$ acts on itself by left multiplication, and that action is a one-to-one homomorphism $G \to S_{|G|}$ (only $e$ fixes every element). So every finite group is a permutation group.

## Test yourself

<details><summary>1. Find the order and sign of the permutation (1 5 2)(3 6)(4 7 8 9) in S9.</summary>

Order $\operatorname{lcm}(3, 2, 4) = $ **12**. Sign: $(+1)(-1)(-1) = $ **+1**, even. (Check: $n - c = 9 - 3 = 6$, even.)
</details>

<details><summary>2. How many elements of S6 are conjugate to (1 2)(3 4)?</summary>

Type $2\,2\,1\,1$: $\dfrac{720}{2^2 \cdot 2! \cdot 1^2 \cdot 2!} = $ **45**.
</details>

<details><summary>3. How many generators does Z36 have, and how many elements of order 6?</summary>

Generators: $\varphi(36) = $ **12**. Elements of order 6: $\varphi(6) = $ **2** (they are 6 and 30).
</details>

<details><summary>4. True or false: Z6 × Z35 is cyclic.</summary>

**True.** $\gcd(6, 35) = 1$, so it is isomorphic to $\mathbb{Z}_{210}$.
</details>

<details><summary>5. Show that a group of order 35 is cyclic.</summary>

$35 = 5 \cdot 7$ and $5 \nmid 7 - 1 = 6$. Concretely $n_7 \mid 5$, $n_7 \equiv 1 \pmod 7$ gives $n_7 = 1$, and $n_5 \mid 7$, $n_5 \equiv 1 \pmod 5$ gives $n_5 = 1$. Both Sylow subgroups are normal and meet trivially, so they commute and the product of their generators has order 35.
</details>

<details><summary>6. What is the largest order of an element of S8, and which cycle type gives it?</summary>

**15**, from type $5\,3$. Other candidates: $4+3+1 \to 12$, $6+2 \to 6$, $5+2+1 \to 10$, $8 \to 8$, $7+1 \to 7$.
</details>

<details><summary>7. Can a group of order 20 be simple?</summary>

**No.** $20 = 2^2 \cdot 5$, and $n_5 \mid 4$ with $n_5 \equiv 1 \pmod 5$ forces $n_5 = 1$. The Sylow 5-subgroup is a proper, non-trivial normal subgroup.
</details>
