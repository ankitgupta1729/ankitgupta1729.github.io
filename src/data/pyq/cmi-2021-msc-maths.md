---
id: cmi-2021-msc-maths
exam: cmi
year: 2021
subject: Mathematics (M.Sc./Ph.D.)
title: CMI 2021, M.Sc./Ph.D. Mathematics entrance
paper: https://www.cmi.ac.in/admissions/sample-qp/pgmath2021.pdf
source: official
status: verified
key: Checked against CMI's own solutions (https://www.cmi.ac.in/admissions/sample-qp/pgmath2021-solutions.pdf); the nine Part A answers shown and every final result in Part B agree with them. Part A question 8 is left out (see the notes).
marking: Part A has 10 questions at 4 marks each; each has one or more right options, and a question scores only if you mark all the right ones and no wrong one (no negative marks are mentioned). Part A is a screening test with a cut-off of at most 20 out of 40, and Part B is marked only for those who clear it. Part B has 10 long questions at 10 marks each, of which you answer any 6 with justification; to be called for the Ph.D. interview you need at least 15 marks from the starred questions 17 to 20.
notes: Exam held on 1 August 2021. Questions are restated in our own words; open the official paper for the exact wording. Part A question 8 (the singularities of a function on the extended complex plane) is left out for now: in the text we could read, the numerator of the function is ambiguous between two readings that give different answers, and the reading that the layout suggests does not fit CMI's key, so it will be added once checked against the printed paper. In Q15 we read the integrand as x to the power √10 times e to the power −x^(1/100), the reading that fits the substitution in CMI's solution. The long answers here are model solutions written by us; CMI's own solutions are linked above.
---

## Q1 | msq | Group theory · which class equations are impossible | a;b;d | m=4 part=A
Which of the following can **not** be the class equation of a group of the matching order?
- $14 = 1 + 1 + 1 + 1 + 1 + 1 + 1 + 7$
- $18 = 1 + 1 + 1 + 1 + 2 + 3 + 9$
- $6 = 1 + 2 + 3$
- $31 = 1 + 3 + 6 + 6 + 7 + 8$

### Method 1: Shortcut, count the 1s to get $|Z(G)|$ and test it
1. In a class equation, the number of 1s is the order of the centre $Z(G)$, and every term divides $|G|$ (a class size is an index $[G : C_G(x)]$).
2. **(A) impossible:** seven 1s give $|Z(G)| = 7$, so $G/Z(G)$ has order 2 and is cyclic. A group whose quotient by the centre is cyclic is abelian, so every class would have size 1, not 7.
3. **(B) impossible:** four 1s give $|Z(G)| = 4$, but the centre is a subgroup and $4 \nmid 18$.
4. **(D) impossible:** 31 is prime, so $G$ is cyclic and abelian, and all classes have size 1. (Also $3 \nmid 31$.)
5. **(C) possible:** $S_3$ has the identity, three transpositions and two 3-cycles: $6 = 1 + 3 + 2$. **Answer: (A), (B), (D).**

### Sources
- [Lesson: Normal subgroups and homomorphisms](/lessons/normal-subgroups-and-homomorphisms)
- [Conjugacy class: the class equation](https://en.wikipedia.org/wiki/Conjugacy_class)
- [CMI's official solutions](https://www.cmi.ac.in/admissions/sample-qp/pgmath2021-solutions.pdf)

## Q2 | msq | Real analysis · the integral test for $1/(x \log^2 x)$ | c | m=4 part=A
Consider the improper integral $\displaystyle\int_2^\infty \frac{dx}{x(\log x)^2}$ and the series $\displaystyle\sum_{k=2}^\infty \frac{1}{k(\log k)^2}$. Which statements are true?
- The integral converges but the series does not.
- The series converges but the integral does not.
- Both converge.
- Neither converges.

### Method 1: Shortcut, substitute $u = \log x$, then use the integral test
1. With $u = \log x$, $du = dx/x$, the integral becomes $\displaystyle\int_{\log 2}^\infty \frac{du}{u^2} = \frac{1}{\log 2} \approx 1.443$. It converges.
2. The function $1/(x \log^2 x)$ is positive and decreasing on $[2, \infty)$, so by the integral test the series converges exactly when the integral does.
3. So both converge; (A), (B) and (D) each claim that one of them diverges. **Answer: (C).**

### Method 2: Cauchy condensation
1. For positive decreasing terms, $\sum a_k$ converges iff $\sum 2^n a_{2^n}$ does.
2. $2^n a_{2^n} = \dfrac{2^n}{2^n (n \log 2)^2} = \dfrac{1}{(\log 2)^2 n^2}$, a convergent $p$-series with $p = 2$.

### Check it by computer
```python
import mpmath as mp
print(1/mp.log(2), mp.nsum(lambda k: 1/(k*mp.log(k)**2), [2, mp.inf]))   # 1.4427 and about 1.9106, both finite
```

### Sources
- [Lesson: Sequences and series](/lessons/sequences-and-series)
- [Integral test for convergence](https://en.wikipedia.org/wiki/Integral_test_for_convergence)
- [CMI's official solutions](https://www.cmi.ac.in/admissions/sample-qp/pgmath2021-solutions.pdf)

## Q3 | msq | Linear algebra · nilpotent and idempotent-like $2\times 2$ matrices | b;c | m=4 part=A
Let $A$ be a non-zero real $2 \times 2$ matrix. Which statements are true?
- If $A^2 = 0$, then $(I_2 - A)^5 = 0$.
- If $A^2 = 0$, then $I_2 - A$ is invertible.
- If $A^3 = 0$, then $A^2 = 0$.
- If $A^2 = A^3 \ne 0$, then $A$ is invertible.

### Method 1: Shortcut, binomial expansion and the size of a nilpotent matrix
1. **(A) false:** when $A^2 = 0$ the binomial theorem gives $(I - A)^5 = I - 5A$. This is zero only if $A = \tfrac15 I$, whose square is not zero.
2. **(B) true:** $(I - A)(I + A) = I - A^2 = I$, so $I + A$ is the inverse.
3. **(C) true:** $A^3 = 0$ makes $A$ nilpotent, so its only eigenvalue is 0 and its characteristic polynomial is $t^2$. By Cayley–Hamilton, $A^2 = 0$. (A nilpotent $n \times n$ matrix always has $A^n = 0$.)
4. **(D) false:** $A = \begin{pmatrix} 1 & 0 \\ 0 & 0 \end{pmatrix}$ has $A^2 = A^3 = A \ne 0$ but determinant 0. **Answer: (B), (C).**

### Check it by computer
```python
import sympy as sp
N = sp.Matrix([[0, 1], [0, 0]]); E = sp.Matrix([[1, 0], [0, 0]])
print((sp.eye(2) - N)**5, (sp.eye(2) - N).det(), E**2 == E**3, E.det())   # I - 5N (not 0), det 1, True, 0
```

### Sources
- [Lesson: Eigenvalues and eigenvectors](/lessons/eigenvalues-eigenvectors)
- [Nilpotent matrix](https://en.wikipedia.org/wiki/Nilpotent_matrix)
- [CMI's official solutions](https://www.cmi.ac.in/admissions/sample-qp/pgmath2021-solutions.pdf)

## Q4 | msq | Real analysis · the intermediate value theorem for $f - g$ | a;b | m=4 part=A
Let $f: [0,1] \to [0,1]$ be continuous. Which statements are true?
- For every continuous $g: [0,1] \to \mathbb{R}$ with $g(0) = 0$ and $g(1) = 1$, some $x \in [0,1]$ has $f(x) = g(x)$.
- For every continuous $g: [0,1] \to \mathbb{R}$ with $g(0) < 0$ and $g(1) > 1$, some $x \in [0,1]$ has $f(x) = g(x)$.
- For every continuous $g: [0,1] \to \mathbb{R}$ with $0 < g(0) < 1$ and $0 < g(1) < 1$, some $x \in [0,1]$ has $f(x) = g(x)$.
- For every continuous $g: [0,1] \to [0,1]$, some $x \in [0,1]$ has $f(x) = g(x)$.

### Method 1: Shortcut, look at the signs of $h = f - g$ at the ends
1. $h = f - g$ is continuous, and $f$ takes values in $[0, 1]$.
2. **(A) true:** $h(0) = f(0) \ge 0$ and $h(1) = f(1) - 1 \le 0$, so $h$ has a zero by the intermediate value theorem.
3. **(B) true:** $h(0) = f(0) - g(0) > 0$ and $h(1) = f(1) - g(1) < 0$, same argument.
4. **(C) false:** $f = 0$ and $g = \tfrac12$ never meet. The end conditions on $g$ no longer force a sign change.
5. **(D) false:** $f = 0$ and $g = 1$ never meet. **Answer: (A), (B).**

### Sources
- [Lesson: Limits, continuity and differentiability](/lessons/limits-continuity-differentiability)
- [Intermediate value theorem](https://en.wikipedia.org/wiki/Intermediate_value_theorem)
- [CMI's official solutions](https://www.cmi.ac.in/admissions/sample-qp/pgmath2021-solutions.pdf)

## Q5 | msq | Real analysis · continuity of a composite | a;b | m=4 part=A
Let $I, J$ be non-empty open intervals in $\mathbb{R}$, let $f: I \to J$ and $g: J \to \mathbb{R}$ be functions, and let $h = g \circ f: I \to \mathbb{R}$. Which statements are true?
- If $f$ and $g$ are continuous, then $h$ is continuous.
- If $f$ and $g$ are uniformly continuous, then $h$ is uniformly continuous.
- If $h$ is continuous, then $f$ is continuous.
- If $h$ is continuous, then $g$ is continuous.

### Method 1: Shortcut, chain the $\varepsilon$–$\delta$ conditions, and use constants to break the converses
1. **(A) true:** the composite of continuous maps is continuous.
2. **(B) true:** given $\varepsilon > 0$, uniform continuity of $g$ gives $\eta$ with $|s - t| < \eta \Rightarrow |g(s) - g(t)| < \varepsilon$, and that of $f$ gives $\delta$ with $|x - y| < \delta \Rightarrow |f(x) - f(y)| < \eta$. Chain them; $\delta$ does not depend on the point.
3. **(C) false:** let $g$ be constant and $f$ any discontinuous map into $J$ (say a step function). Then $h$ is constant, hence continuous.
4. **(D) false:** let $f$ be constant, $f \equiv c$, and $g$ discontinuous somewhere on $J$. Then $h \equiv g(c)$ is continuous. **Answer: (A), (B).**

### Sources
- [Lesson: Uniform continuity](/lessons/uniform-continuity)
- [Uniform continuity](https://en.wikipedia.org/wiki/Uniform_continuity)
- [CMI's official solutions](https://www.cmi.ac.in/admissions/sample-qp/pgmath2021-solutions.pdf)

## Q6 | msq | Topology · connectedness and compactness in the plane | b;d | m=4 part=A
Let $A, B$ be non-empty subsets of $\mathbb{R}^2$. Which statements are true?
- If $A$ is compact, $B$ is open and $A \cup B$ is compact, then $A \cap B \ne \emptyset$.
- If $A$ and $B$ are path-connected and $A \cap B \ne \emptyset$, then $A \cup B$ is path-connected.
- If $A$ and $B$ are open and connected and $A \cap B \ne \emptyset$, then $A \cap B$ is connected.
- If $A$ is countable and has at least two points, then $A$ is not connected.

### Method 1: Shortcut, a disc and its rim, two horseshoes, and a distance that skips values
1. **(A) false:** take $A$ the unit circle (compact) and $B$ the open unit disc (open). Their union is the closed disc, which is compact, yet they do not meet.
2. **(B) true:** pick $p \in A \cap B$. Any point of $A$ joins $p$ by a path in $A$, any point of $B$ joins $p$ by a path in $B$; join two points through $p$.
3. **(C) false:** in the annulus $1 < |z| < 2$, let $A$ be the part with $y > -\tfrac12$ (a horseshoe opening downwards) and $B$ the part with $y < \tfrac12$ (a horseshoe opening upwards). Both are open and connected, but $A \cap B$, the part with $|y| < \tfrac12$, is two separate pieces, one on the left and one on the right, because the inner radius 1 exceeds $\tfrac12$.
4. **(D) true:** take $a \ne b$ in $A$. The distances $|x - a|$ for $x \in A$ form a countable set, so some $r$ with $0 < r < |b - a|$ is not one of them. Then $\{x \in A : |x - a| < r\}$ and $\{x \in A : |x - a| > r\}$ are disjoint, open in $A$, cover $A$, and contain $a$ and $b$ respectively. **Answer: (B), (D).**

### Sources
- [Lesson: Topological spaces](/lessons/topological-spaces)
- [Connected space](https://en.wikipedia.org/wiki/Connected_space)
- [CMI's official solutions](https://www.cmi.ac.in/admissions/sample-qp/pgmath2021-solutions.pdf)

## Q7 | msq | Topology · countable products | b | m=4 part=A
All products carry the product topology. Which statements are true?
- $X = \prod_{n \ge 1} X_n$ with $X_n = \{1, 2, \dots, 2^n\}$ (discrete) is not compact.
- $Y = \prod_{n \ge 1} Y_n$ with $Y_n = [0, 2^n] \subseteq \mathbb{R}$ is path-connected.
- $Z = \prod_{n \ge 1} Z_n$ with $Z_n = (0, 1/n) \subseteq \mathbb{R}$ is compact.
- $P = \prod_{n \ge 1} P_n$ with $P_n = \{0, 1\}$ (discrete) is homeomorphic to $(0, 1)$.

### Method 1: Shortcut, Tychonoff, coordinate-wise paths and projections
1. **(A) false:** each $X_n$ is finite, hence compact, and by Tychonoff's theorem any product of compact spaces is compact. The growing sizes $2^n$ do not matter.
2. **(B) true:** for $x, y \in Y$, the path $t \mapsto (1 - t)x + ty$ stays in $Y$ (each $Y_n$ is an interval) and is continuous, because a map into a product is continuous exactly when every coordinate is.
3. **(C) false:** the projection to the first factor is continuous and onto $(0, 1)$, which is not compact. A compact space cannot map onto a non-compact one.
4. **(D) false:** $P$ is compact (Tychonoff) while $(0,1)$ is not. ($P$ is the Cantor set, which is also totally disconnected.) **Answer: (B) only.**

### Sources
- [Lesson: Topological spaces](/lessons/topological-spaces)
- [Tychonoff's theorem](https://en.wikipedia.org/wiki/Tychonoff%27s_theorem)
- [CMI's official solutions](https://www.cmi.ac.in/admissions/sample-qp/pgmath2021-solutions.pdf)

## Q9 | msq | Linear algebra · centralisers of $3 \times 3$ matrices | a;c | m=4 part=A
For $A \in M_3(\mathbb{C})$, let $W_A = \{B \in M_3(\mathbb{C}) : AB = BA\}$. Which statements are true?
- For every diagonal $A$, $W_A$ is a subspace of $M_3(\mathbb{C})$ with $\dim W_A \ge 3$.
- For every $A$, $W_A$ is a subspace of $M_3(\mathbb{C})$ with $\dim W_A > 3$.
- Some $A$ has $W_A$ a subspace with $\dim W_A = 3$.
- If $A$ is diagonalisable, every element of $W_A$ is diagonalisable.

### Method 1: Shortcut, try $\operatorname{diag}(1,2,3)$ and the identity
1. $W_A$ is always a subspace: $B \mapsto AB - BA$ is linear and $W_A$ is its kernel.
2. **(A) true:** a diagonal $A$ commutes with every diagonal matrix, and those form a 3-dimensional space inside $W_A$.
3. **(C) true, (B) false:** for $A = \operatorname{diag}(1, 2, 3)$, $(AB - BA)_{ij} = (i - j)b_{ij}$, so $B$ commutes with $A$ iff its off-diagonal entries vanish. So $W_A$ is exactly the diagonal matrices, of dimension 3, not more.
4. **(D) false:** $A = I$ is diagonal, but $W_I$ is all of $M_3(\mathbb{C})$, which contains the non-diagonalisable $E_{12}$ (a single 1 above the diagonal). **Answer: (A), (C).**

### Check it by computer
```python
import sympy as sp
b = sp.symbols('b0:9'); B = sp.Matrix(3, 3, b); A = sp.diag(1, 2, 3)
eqs = list(A*B - B*A)
print(9 - sp.Matrix([[sp.diff(e, v) for v in b] for e in eqs]).rank())   # dim W_A = 3
```

### Sources
- [Lesson: Eigenvalues and eigenvectors](/lessons/eigenvalues-eigenvectors)
- [Centralizer and normalizer](https://en.wikipedia.org/wiki/Centralizer_and_normalizer)
- [CMI's official solutions](https://www.cmi.ac.in/admissions/sample-qp/pgmath2021-solutions.pdf)

## Q10 | msq | Field theory · the field with 243 elements | a;b;d | m=4 part=A
Let $K$ be a field with 243 elements and $F$ its subfield with 3 elements. Which statements are true?
- Some $\alpha \in K$ has $K = F(\alpha)$.
- The equation $x^{242} = 1$ has exactly 242 solutions in $K$.
- The equation $x^{26} = 1$ has exactly 26 solutions in $K$.
- Every irreducible $f(x) \in F[x]$ of degree 5 has a root in $K$.

### Method 1: Shortcut, $K^\times$ is cyclic of order $242 = 2 \cdot 11^2$
1. $243 = 3^5$, so $K = \mathbb{F}_{3^5}$ and its multiplicative group $K^\times$ is cyclic of order 242.
2. **(A) true:** a generator $\alpha$ of $K^\times$ already gives every non-zero element as a power, so $F(\alpha) = K$.
3. **(B) true:** every one of the 242 non-zero elements satisfies $x^{242} = 1$ (Lagrange), and 0 does not.
4. **(C) false:** in a cyclic group of order 242, $x^{26} = 1$ has exactly $\gcd(26, 242) = 2$ solutions, namely $\pm 1$.
5. **(D) true:** $F[x]/(f)$ is a field with $3^5$ elements, so it is isomorphic to $K$ (finite fields of the same order are isomorphic), and the class of $x$ gives a root of $f$ in $K$. Equivalently, $f$ divides $x^{3^5} - x$, which splits in $K$. **Answer: (A), (B), (D).**

### Check it by computer
```python
import math
print(sum(1 for k in range(242) if (26*k) % 242 == 0), math.gcd(26, 242))   # powers g^k with g^(26k) = 1: 2
```

### Sources
- [Lesson: Rings, ideals and fields](/lessons/rings-ideals-fields)
- [Finite field](https://en.wikipedia.org/wiki/Finite_field)
- [CMI's official solutions](https://www.cmi.ac.in/admissions/sample-qp/pgmath2021-solutions.pdf)

## Q11 | long | Group theory · abelian maximal subgroups that are not normal | - | m=10 part=B
Let $G$ be a finite group and let $X$ be the set of subgroups $H$ of $G$ that are abelian, maximal (no subgroup lies strictly between $H$ and $G$) and not normal in $G$. Let $M \ne N$ be two members of $X$.
(A) Show that the subgroup $\langle M, N \rangle$ generated by $M$ and $N$ lies in the centraliser $C_G(M \cap N)$.
(B) Show that $M \cap N = Z(G)$, the centre of $G$.

### Method 1: Shortcut, abelian means everything centralises the intersection, and maximal means $\langle M, N\rangle = G$
1. **(A)** Let $x \in M \cap N$. Every element of $M$ commutes with $x$ because $M$ is abelian and $x \in M$; likewise every element of $N$. So $M \subseteq C_G(M \cap N)$ and $N \subseteq C_G(M \cap N)$.
2. $C_G(M \cap N)$ is a subgroup, so it contains the subgroup generated by $M$ and $N$. **Done.**
3. **(B), $M \cap N \subseteq Z(G)$.** $\langle M, N\rangle$ contains $M$. If it equalled $M$, then $N \subseteq M$, and maximality of $N$ (with $M \ne G$) would force $N = M$. So $\langle M, N\rangle$ is strictly bigger than $M$, and maximality of $M$ gives $\langle M, N\rangle = G$. By (A), $G = C_G(M \cap N)$: every element of $M \cap N$ commutes with all of $G$.
4. **(B), $Z(G) \subseteq M$.** $Z(G)$ is normal, so $MZ(G)$ is a subgroup containing $M$. If $Z(G) \not\subseteq M$, maximality gives $MZ(G) = G$. Then any $g = mz$ ($m \in M$, $z \in Z(G)$) satisfies $gMg^{-1} = mMm^{-1} = M$, so $M$ would be normal, which it is not.
5. So $Z(G) \subseteq M$, and in the same way $Z(G) \subseteq N$. With step 3, $M \cap N = Z(G)$. **Done.**

### Method 2: An example to see it happen
1. In $S_3$, the subgroups of order 2, such as $\langle (1\,2) \rangle$, are abelian, maximal and not normal. Two different ones meet in $\{e\}$, and $Z(S_3) = \{e\}$, as (B) predicts.
2. The normal subgroup $A_3$ is abelian and maximal, but it is excluded from $X$; step 4 is exactly where non-normality is used.

### Check it by computer
```python
from sympy.combinatorics.named_groups import DihedralGroup
D3 = DihedralGroup(3)   # the symmetries of a triangle, isomorphic to S_3
subs = [H for H in [D3.subgroup([g]) for g in D3.elements] if H.order() == 2]
M, N = subs[0], subs[1]
common = set(M.elements) & set(N.elements)
print(len(common), D3.center().order(), all(not H.is_normal(D3) for H in subs))   # 1 1 True
```

### Sources
- [Lesson: Normal subgroups and homomorphisms](/lessons/normal-subgroups-and-homomorphisms)
- [Maximal subgroup](https://en.wikipedia.org/wiki/Maximal_subgroup)
- [CMI's official solutions](https://www.cmi.ac.in/admissions/sample-qp/pgmath2021-solutions.pdf)

## Q12 | long | Multivariable calculus · an open map that pushes the unit circle outwards | - | m=10 part=B
Let $f: \mathbb{R}^2 \to \mathbb{R}^2$ be smooth with invertible derivative at every point, $f(0) = 0$, and $|f(v)| \ge 1$ whenever $|v| = 1$. Let $D = \{v : |v| < 1\}$ be the open unit disc. Show that $D \subseteq f(D)$. (The paper's hint: show that $f(D) \cap D$ is closed in $D$.)

### Method 1: Shortcut, the set $f(D) \cap D$ is non-empty, open and closed in the connected $D$
1. **Non-empty:** $0 = f(0)$ lies in $f(D) \cap D$.
2. **Open in $D$:** by the inverse function theorem, each point $x$ has a neighbourhood that $f$ maps onto an open neighbourhood of $f(x)$. So $f$ is an open map, $f(D)$ is open, and $f(D) \cap D$ is open.
3. **Closed in $D$:** let $y_k = f(x_k)$ with $x_k \in D$ and $y_k \to y \in D$. The closed disc $\overline{D}$ is compact, so a subsequence $x_{k_j} \to x \in \overline{D}$, and by continuity $f(x) = y$.
4. If $|x| = 1$, the hypothesis would give $|y| = |f(x)| \ge 1$, but $|y| < 1$. So $x \in D$ and $y \in f(D)$. This is the one place the condition on the circle is used.
5. $D$ is connected, so its only non-empty subset that is both open and closed is $D$ itself. Hence $f(D) \cap D = D$, i.e. $D \subseteq f(D)$. **Done.**

### Method 2: Why each hypothesis is needed
1. Without the condition on the circle, $f(v) = v/2$ satisfies everything else and $f(D)$ is the disc of radius $\tfrac12$, missing most of $D$.
2. The invertible derivative is used only in step 2, to make $f$ an open map; steps 3 and 4 need nothing beyond continuity and the condition on the circle.

### Sources
- [Lesson: Metric spaces and compactness](/lessons/metric-spaces-compactness)
- [Inverse function theorem](https://en.wikipedia.org/wiki/Inverse_function_theorem)
- [CMI's official solutions](https://www.cmi.ac.in/admissions/sample-qp/pgmath2021-solutions.pdf)

## Q13 | long | Topology · the connected component of a point is closed | - | m=10 part=B
Let $X$ be a topological space and $x_0 \in X$. Let $\mathcal{S}$ be the family of connected subsets $B \subseteq X$ with $x_0 \in B$, and let $A = \bigcup_{B \in \mathcal{S}} B$. Show that $A$ is closed.

### Method 1: Shortcut, $A$ is connected, so its closure is in $\mathcal{S}$
1. $\mathcal{S}$ is not empty, since $\{x_0\}$ is connected. A union of connected sets that all contain a common point is connected, so $A$ is connected and contains $x_0$.
2. The closure of a connected set is connected, so $\overline{A}$ is connected and contains $x_0$: that is, $\overline{A} \in \mathcal{S}$.
3. Every member of $\mathcal{S}$ lies in $A$, so $\overline{A} \subseteq A$. Always $A \subseteq \overline{A}$, hence $A = \overline{A}$ is closed. **Done.**

### Method 2: The two facts used, proved
1. **Union with a common point.** Suppose the union $A$ is split by disjoint relatively open sets $U, V$ covering it, with $x_0 \in U$. Each connected $B$ lies wholly in $U$ or wholly in $V$; since $x_0 \in B \cap U$, it lies in $U$. So $V \cap A = \emptyset$.
2. **Closure.** If $\overline{C}$ were split by relatively open $U, V$, both meeting $\overline{C}$, then each meets $C$ too (a relatively open set meeting $\overline{C}$ meets $C$), splitting $C$. So $\overline{C}$ is connected. $A$ is the connected component of $x_0$, and the result says components are always closed.

### Sources
- [Lesson: Topological spaces](/lessons/topological-spaces)
- [Connected component](https://en.wikipedia.org/wiki/Connected_space#Connected_components)
- [CMI's official solutions](https://www.cmi.ac.in/admissions/sample-qp/pgmath2021-solutions.pdf)

## Q14 | long | Real analysis · uniform continuity limits growth to linear | - | m=10 part=B
Let $f: [1, \infty) \to \mathbb{R} \setminus \{0\}$ be uniformly continuous. Show that $\displaystyle\sum_{n \ge 1} \frac{1}{f(n)}$ diverges.

### Method 1: Shortcut, a uniformly continuous function grows at most linearly
1. **One sign.** $f$ is continuous on the connected set $[1, \infty)$ and never 0, so by the intermediate value theorem it has one sign. Replacing $f$ by $-f$ if needed, assume $f > 0$.
2. **Steps of bounded size.** Take $\varepsilon = 1$: some $\delta > 0$ has $|x - y| < \delta \Rightarrow |f(x) - f(y)| < 1$. Fix an integer $K > 1/\delta$. Going from $n$ to $n + 1$ in $K$ steps of length $1/K < \delta$ gives $|f(n+1) - f(n)| < K$.
3. **Linear bound.** Adding up, $f(n) < f(1) + (n - 1)K$ for every $n \ge 1$.
4. **Compare.** So $\dfrac{1}{f(n)} > \dfrac{1}{f(1) + (n - 1)K}$, and the right side is comparable to $\dfrac{1}{Kn}$: the ratio tends to 1. The harmonic series diverges, so by the limit comparison test $\sum 1/f(n)$ diverges (all terms are positive). **Done.**

### Method 2: What fails without uniform continuity
1. $f(x) = x^2$ is continuous and positive, and $\sum 1/n^2$ converges. It is not uniformly continuous on $[1, \infty)$: its slope is unbounded.
2. The proof really used only that $f$ grows at most linearly, which is what uniform continuity gives (step 2 above).

### Check it by computer
```python
import math
f = lambda x: 3*x + 5*math.sin(x) + 10   # uniformly continuous (bounded slope) and positive
for N in (10**3, 10**5, 10**6):
    print(N, round(sum(1/f(n) for n in range(1, N)), 3))   # grows like (1/3) log N, no limit
```

### Sources
- [Lesson: Uniform continuity](/lessons/uniform-continuity)
- [Harmonic series](https://en.wikipedia.org/wiki/Harmonic_series_(mathematics))
- [CMI's official solutions](https://www.cmi.ac.in/admissions/sample-qp/pgmath2021-solutions.pdf)

## Q15 | long | Integration · a Gamma integral in disguise | - | m=10 part=B note="The integral is finite; in fact it equals 100·Γ(100 + 100√10), about e^2096.6."
Show that $\displaystyle\int_0^\infty x^{\sqrt{10}}\, e^{-x^{1/100}}\, dx < \infty$.

### Method 1: Shortcut, substitute $x = y^{100}$
1. Put $x = y^{100}$, $dx = 100\, y^{99}\, dy$; as $x$ runs over $(0, \infty)$ so does $y$. Then $x^{\sqrt{10}} = y^{100\sqrt{10}}$ and $e^{-x^{1/100}} = e^{-y}$.
2. The integral becomes $100 \displaystyle\int_0^\infty y^{c} e^{-y}\, dy$ with $c = 99 + 100\sqrt{10} \approx 415.2$.
3. This is $100\,\Gamma(c + 1)$, and the Gamma integral $\int_0^\infty y^{s-1} e^{-y} dy$ is finite for every $s > 0$. **So the integral is finite**, equal to $100\,\Gamma(100 + 100\sqrt{10})$.

### Method 2: Bound it without knowing the Gamma function
1. Near 0 the integrand is continuous (at most 1 on $[0,1]$), so only the tail matters. After the substitution, the tail is $100\int_1^\infty y^c e^{-y} dy$.
2. Pick an integer $N > c$. For $y \ge 1$, $y^c \le y^N$, and $\int_0^\infty y^N e^{-y} dy = N!$ by repeated integration by parts. So the tail is at most $100 \cdot N!$, finite. This is CMI's route.
3. The idea: $e^{-y}$ beats every power of $y$. The huge size of the answer (around $e^{2097}$) does not matter; only finiteness is asked.

### Check it by computer
```python
import mpmath as mp
c = 99 + 100*mp.sqrt(10)
direct = 100*mp.quad(lambda y: mp.exp(c*mp.log(y) - y), [0, 200, 415, 600, 1000, mp.inf])
print(mp.log(direct), mp.log(100) + mp.loggamma(c + 1))   # both about 2096.647
```

### Sources
- [Lesson: Integration techniques](/lessons/integration-techniques)
- [Gamma function](https://en.wikipedia.org/wiki/Gamma_function)
- [CMI's official solutions](https://www.cmi.ac.in/admissions/sample-qp/pgmath2021-solutions.pdf)

## Q16 | long | Ring theory · maximal ideals of $F[X]$ with isomorphic quotients | - | m=10 part=B note="Both claims are false: over F_3, (X² + 1) and (X² + 2X + 2) give fields of order 9; over ℝ, (X² + 1) and (X² + 4) both give ℂ."
Let $F$ be a field and $R = F[X]$. Consider the statement: *if $I_1, I_2$ are maximal ideals of $R$ with $R/I_1 \cong R/I_2$ and these fields are not isomorphic to $F$, then $I_1 = I_2$.* Prove or give a counterexample:
(A) the statement holds when $F$ is a finite field;
(B) the statement holds when $F = \mathbb{R}$.

### Method 1: Shortcut, two different irreducible polynomials of the same degree
1. Maximal ideals of $F[X]$ are $(p)$ with $p$ monic irreducible, and two such ideals are equal only if the monic generators are equal. The quotient $F[X]/(p)$ is a field of degree $\deg p$ over $F$; it is $\cong F$ only when $\deg p = 1$.
2. **(A) false.** Over $\mathbb{F}_3$, $p_1 = X^2 + 1$ and $p_2 = X^2 + 2X + 2$ have no roots (their values at $0, 1, 2$ are $1, 2, 2$ and $2, 2, 1$), so as quadratics they are irreducible. Both quotients are fields with 9 elements, hence isomorphic (finite fields of the same order are isomorphic), and neither is $\cong \mathbb{F}_3$. But $(p_1) \ne (p_2)$.
3. **(B) false.** Over $\mathbb{R}$, $X^2 + 1$ and $X^2 + 4$ are irreducible, and both quotients are $\cong \mathbb{C}$ (send $X$ to $i$, respectively to $2i$), which is not $\cong \mathbb{R}$ (it has a square root of $-1$). The ideals differ. **Both claims are false.**

### Method 2: The statement fails for every finite field, not just $\mathbb{F}_3$
1. Over $\mathbb{F}_q$ the number of monic irreducible quadratics is $(q^2 - q)/2$, which is at least 3 once $q \ge 3$. Any two give different ideals with quotient $\mathbb{F}_{q^2}$.
2. For $q = 2$ there is only one irreducible quadratic, $X^2 + X + 1$, but there are two irreducible cubics, $X^3 + X + 1$ and $X^3 + X^2 + 1$, both with quotient $\mathbb{F}_8$.
3. Over $\mathbb{R}$, every non-real quotient is $\mathbb{C}$, and there are infinitely many monic irreducible quadratics $X^2 + bX + c$ with $b^2 < 4c$.

### Check it by computer
```python
import itertools, sympy as sp
X = sp.symbols('X')
for q, d in ((3, 2), (2, 3), (5, 2)):
    count = sum(1 for cs in itertools.product(range(q), repeat=d)
                if sp.Poly([1, *cs], X, modulus=q).is_irreducible)
    print(q, d, count)   # 3 monic irreducible quadratics over F_3, 2 cubics over F_2, 10 quadratics over F_5
```

### Sources
- [Lesson: Rings, ideals and fields](/lessons/rings-ideals-fields)
- [Finite field: irreducible polynomials](https://en.wikipedia.org/wiki/Finite_field)
- [CMI's official solutions](https://www.cmi.ac.in/admissions/sample-qp/pgmath2021-solutions.pdf)

## Q17 | long | Linear algebra · the $QR$ (Iwasawa) decomposition of $GL(2,\mathbb{R})$ | - | m=10 part=B
Let $O(2,\mathbb{R})$ be the orthogonal matrices ($A^{T}A = I$) and $B^{+}(2,\mathbb{R})$ the upper triangular matrices with positive diagonal entries, both subgroups of $GL(2,\mathbb{R})$.
(A) Show that every $A \in GL(2,\mathbb{R})$ can be written $A = A_o A_b$ with $A_o \in O(2,\mathbb{R})$ and $A_b \in B^{+}(2,\mathbb{R})$. (Hint: column operations.)
(B) Show that $\phi: O(2,\mathbb{R}) \times B^{+}(2,\mathbb{R}) \to GL(2,\mathbb{R})$, $(A', A'') \mapsto A'A''$, is one-to-one.
(C) Show that $GL(2,\mathbb{R})$ is homeomorphic to $O(2,\mathbb{R}) \times B^{+}(2,\mathbb{R})$. (Hint: first show that $A \mapsto A_b$ is continuous.)

### Method 1: Shortcut, Gram–Schmidt on the columns
1. **(A)** Let the columns of $A$ be $v_1, v_2$ (independent, since $A$ is invertible). Set $u_1 = v_1/|v_1|$, $a = u_1 \cdot v_2$, $w = v_2 - a u_1$, and $u_2 = w/|w|$; $w \ne 0$ because $v_2$ is not a multiple of $v_1$.
2. Then $v_1 = |v_1|\,u_1$ and $v_2 = a\,u_1 + |w|\,u_2$, which in matrix form reads $A = [u_1\ u_2]\begin{pmatrix} |v_1| & a \\ 0 & |w| \end{pmatrix}$. The first factor has orthonormal columns, so it is in $O(2,\mathbb{R})$; the second is in $B^{+}(2,\mathbb{R})$. **Done.**
3. **(B)** If $A'A'' = C'C''$, then $C'^{-1}A' = C''A''^{-1}$ lies in both $O(2,\mathbb{R})$ and $B^{+}(2,\mathbb{R})$ (each is a group).
4. An orthogonal upper triangular matrix with positive diagonal is $I$: its first column $(d, 0)$ is a unit vector with $d > 0$, so $d = 1$; its second column $(b, e)$ is orthogonal to $(1, 0)$, so $b = 0$, and is a unit vector with $e > 0$, so $e = 1$. Hence $A' = C'$ and $A'' = C''$. **Done.**
5. **(C)** By (A) and (B), $\phi$ is a bijection; it is continuous because the entries of a product are polynomials in the entries. Its inverse is $\psi(A) = (A A_b^{-1}, A_b)$. The entries of $A_b$ are $|v_1|$, $a = (v_1 \cdot v_2)/|v_1|$ and $|w| = |\det A|/|v_1|$ (area of the parallelogram divided by its base), all continuous on $GL(2,\mathbb{R})$ because $v_1 \ne 0$. Matrix inversion is continuous too, so $\psi$ is continuous and $\phi$ is a homeomorphism. **Done.**

### Method 2: Read (A) as column operations
1. Scaling column 1 by $1/|v_1|$ and subtracting $a$ times the new column 1 from column 2, then scaling column 2 by $1/|w|$, is right multiplication by upper triangular matrices with positive diagonal.
2. Their product $T$ is in $B^{+}$, and $AT$ has orthonormal columns. So $A = (AT)\,T^{-1}$ with $T^{-1} \in B^{+}$, the hint's route. As a consequence, $GL(2,\mathbb{R})$ is homeomorphic to $O(2) \times \mathbb{R}_{>0}^2 \times \mathbb{R}$: two circles times $\mathbb{R}^3$.

### Check it by computer
```python
import numpy as np
A = np.array([[2.0, -1.0], [3.0, 4.0]])
Q, R = np.linalg.qr(A)
S = np.diag(np.sign(np.diag(R)))   # flip signs so that R has a positive diagonal
Q, R = Q @ S, S @ R
print(np.round(Q.T @ Q, 12), np.round(R, 6), np.allclose(Q @ R, A))   # identity, upper triangular with positive diagonal, True
```

### Sources
- [Lesson: Inner products and projections](/lessons/inner-products-and-projections)
- [QR decomposition](https://en.wikipedia.org/wiki/QR_decomposition)
- [CMI's official solutions](https://www.cmi.ac.in/admissions/sample-qp/pgmath2021-solutions.pdf)

## Q18 | long | Linear algebra · elements of order $p^3$ in characteristic $p$ are unipotent | - | m=10 part=B
Let $F$ be a field of characteristic $p > 0$, $V$ a finite-dimensional vector space over $F$, and $\phi \in GL(V)$ an element of order $p^3$. Show that in some basis of $V$ the matrix of $\phi$ is upper triangular with every diagonal entry 1.

### Method 1: Shortcut, the Frobenius identity makes $\phi - I$ nilpotent
1. $\phi$ and $I$ commute, and in characteristic $p$ the middle binomial coefficients of $(x - y)^p$ vanish. Applying this three times, $(\phi - I)^{p^3} = \phi^{p^3} - I = 0$.
2. So $N = \phi - I$ is nilpotent. Let $V_k = \ker N^k$; then $0 = V_0 \subseteq V_1 \subseteq \dots \subseteq V_m = V$ for some $m$, and $N(V_k) \subseteq V_{k-1}$.
3. Choose a basis of $V_1$, extend it to a basis of $V_2$, and so on up to $V$. If a basis vector $e_j$ lies in $V_k$, then $Ne_j \in V_{k-1}$, which is spanned by basis vectors listed before $e_j$.
4. So the matrix of $N$ in this basis is strictly upper triangular, and the matrix of $\phi = I + N$ is upper triangular with 1s on the diagonal. **Done.**

### Method 2: By induction, as in CMI's solution
1. From step 1, $\phi$ is a root of $T^{p^3} - 1 = (T - 1)^{p^3}$, so its only eigenvalue is 1 (over $F$ itself, no extension needed). Pick an eigenvector $v_1$: $\phi v_1 = v_1$.
2. $\phi$ maps the line $\langle v_1\rangle$ to itself, so it induces an invertible map $\bar\phi$ of $V/\langle v_1\rangle$, with $\bar\phi^{p^3} = I$. By induction on dimension, $V/\langle v_1\rangle$ has a basis $\bar v_2, \dots, \bar v_n$ in which $\bar\phi$ is unipotent upper triangular.
3. Lift to $v_2, \dots, v_n$. Then $v_1, \dots, v_n$ is the required basis: the first column is $e_1$ and the rest follows from $\bar\phi$. (The argument works for any order that is a power of $p$; "$p^3$" is only one instance.)

### Check it by computer
```python
import sympy as sp
n, p = 6, 2
phi = sp.eye(n) + sp.Matrix(n, n, lambda i, j: 1 if j == i + 1 else 0)   # one Jordan block of size 6 over F_2
order = next(k for k in range(1, 100) if (phi**k).applyfunc(lambda x: x % p) == sp.eye(n))
print(order, ((phi - sp.eye(n))**8).applyfunc(lambda x: x % p).is_zero_matrix)   # order 8 = 2^3, and (phi - I)^8 = 0
```

### Sources
- [Lesson: Eigenvalues and eigenvectors](/lessons/eigenvalues-eigenvectors)
- [Unipotent](https://en.wikipedia.org/wiki/Unipotent)
- [CMI's official solutions](https://www.cmi.ac.in/admissions/sample-qp/pgmath2021-solutions.pdf)

## Q19 | long | Field theory · the field $\mathbb{Q}(\zeta_5, \sqrt[5]{2})$ | - | m=10 part=B note="(A) [K : Q] = 20. (B) No, i is not in Q(ζ₅). (C) No, i is not in K."
Let $\zeta_5 \in \mathbb{C}$ be a primitive fifth root of unity, $\sqrt[5]{2}$ the real fifth root of 2, $i$ a square root of $-1$, and $K = \mathbb{Q}(\zeta_5, \sqrt[5]{2})$.
(A) Find $[K : \mathbb{Q}]$.
(B) Decide whether $i \in \mathbb{Q}(\zeta_5)$. You may use that $[\mathbb{Q}(\zeta_{20}) : \mathbb{Q}] > 4$ for a primitive 20th root of unity $\zeta_{20}$.
(C) Decide whether $i \in K$.

### Method 1: Shortcut, degrees 4 and 5 are coprime, and 8 does not divide 20
1. **(A)** $\zeta_5$ is a root of $x^4 + x^3 + x^2 + x + 1$, irreducible (Eisenstein at 5 after $x \mapsto x + 1$), so $[\mathbb{Q}(\zeta_5):\mathbb{Q}] = 4$. $\sqrt[5]{2}$ is a root of $x^5 - 2$, irreducible by Eisenstein at 2, so $[\mathbb{Q}(\sqrt[5]{2}):\mathbb{Q}] = 5$.
2. Both 4 and 5 divide $[K:\mathbb{Q}]$ (tower law), so 20 does. And $[K : \mathbb{Q}(\zeta_5)] \le 5$, since $\sqrt[5]{2}$ is a root of $x^5 - 2$ over $\mathbb{Q}(\zeta_5)$, so $[K:\mathbb{Q}] \le 20$. **Hence $[K:\mathbb{Q}] = 20$.**
3. **(B)** If $i \in \mathbb{Q}(\zeta_5)$, then $i\zeta_5$, of order $\operatorname{lcm}(4, 5) = 20$, is a primitive 20th root of unity inside $\mathbb{Q}(\zeta_5)$, so $\mathbb{Q}(\zeta_{20}) \subseteq \mathbb{Q}(\zeta_5)$ and its degree is at most 4, contradicting the given fact. **So $i \notin \mathbb{Q}(\zeta_5)$.**
4. **(C)** If $i \in K$, then $\mathbb{Q}(\zeta_5, i) \subseteq K$. By (B), $[\mathbb{Q}(\zeta_5, i) : \mathbb{Q}(\zeta_5)] = 2$, so $[\mathbb{Q}(\zeta_5, i) : \mathbb{Q}] = 8$, which would have to divide $[K:\mathbb{Q}] = 20$. It does not. **So $i \notin K$.**

### Method 2: (B) through the quadratic subfield
1. $\mathbb{Q}(\zeta_5)$ has Galois group $(\mathbb{Z}/5)^\times$, cyclic of order 4, so it has exactly one quadratic subfield, which is $\mathbb{Q}(\sqrt{5})$ (since $\zeta_5 + \zeta_5^{-1} = (\sqrt5 - 1)/2$).
2. If $i$ were in it, $\mathbb{Q}(i)$ would be a second quadratic subfield. Contradiction, and $\mathbb{Q}(\sqrt5)$ is real.

### Check it by computer
```python
import sympy as sp
x = sp.symbols('x'); z = sp.exp(2*sp.pi*sp.I/5); r = sp.root(2, 5)
print(sp.degree(sp.minimal_polynomial(r + z, x), x), sp.factor(x**2 + 1, extension=z))   # 20, and x**2 + 1 stays irreducible over Q(zeta_5)
```

### Sources
- [Lesson: Rings, ideals and fields](/lessons/rings-ideals-fields)
- [Cyclotomic field](https://en.wikipedia.org/wiki/Cyclotomic_field)
- [CMI's official solutions](https://www.cmi.ac.in/admissions/sample-qp/pgmath2021-solutions.pdf)

## Q20 | long | Sequences · a linear recurrence and its generating function | - | m=10 part=B note="p(z) = a₀ + (a₁ − 2a₀)z and q(z) = 1 − 2z − z². For a₀ = 1, a₁ = 2: γ₁,₂ = 1 ± √2 and β₁,₂ = ±1/(2√2), so a_n = ((1+√2)^(n+1) − (1−√2)^(n+1))/(2√2)."
Let $a_0, a_1 \in \mathbb{C}$ and $a_n = 2a_{n-1} + a_{n-2}$ for $n \ge 2$.
(A) Show that there are polynomials $p(z), q(z) \in \mathbb{C}[z]$ with $q(0) \ne 0$ such that $\sum_{n \ge 0} a_n z^n$ is the Taylor series of $p(z)/q(z)$ at 0.
(B) Take $a_0 = 1$, $a_1 = 2$. Show that there are complex numbers $\beta_1, \beta_2, \gamma_1, \gamma_2$ with $a_n = \beta_1\gamma_1^{\,n+1} + \beta_2\gamma_2^{\,n+1}$ for all $n$.

### Method 1: Shortcut, multiply the series by $1 - 2z - z^2$
1. **(A)** Let $A(z) = \sum a_n z^n$ formally. In $(1 - 2z - z^2)A(z)$, the coefficient of $z^n$ for $n \ge 2$ is $a_n - 2a_{n-1} - a_{n-2} = 0$. What is left is $a_0 + (a_1 - 2a_0)z$.
2. So take $p(z) = a_0 + (a_1 - 2a_0)z$ and $q(z) = 1 - 2z - z^2$, with $q(0) = 1$. Then $p/q$ is analytic near 0; call its Taylor coefficients $b_n$. From $q \cdot \sum b_n z^n = p$, the $b_n$ satisfy $b_0 = a_0$, $b_1 - 2b_0 = a_1 - 2a_0$ and $b_n = 2b_{n-1} + b_{n-2}$. By induction $b_n = a_n$ for all $n$. **Done.**
3. **(B)** Now $p = 1$. Factor $1 - 2z - z^2 = (1 - \gamma_1 z)(1 - \gamma_2 z)$ with $\gamma_1 + \gamma_2 = 2$ and $\gamma_1\gamma_2 = -1$, so $\gamma_{1,2} = 1 \pm \sqrt2$ (the roots of $t^2 - 2t - 1$).
4. Partial fractions: $\dfrac{1}{(1 - \gamma_1 z)(1 - \gamma_2 z)} = \dfrac{1}{\gamma_1 - \gamma_2}\left(\dfrac{\gamma_1}{1 - \gamma_1 z} - \dfrac{\gamma_2}{1 - \gamma_2 z}\right)$. Expanding both geometric series, the coefficient of $z^n$ is $\dfrac{\gamma_1^{n+1} - \gamma_2^{n+1}}{\gamma_1 - \gamma_2}$.
5. So $\beta_1 = \dfrac{1}{2\sqrt2}$, $\beta_2 = -\dfrac{1}{2\sqrt2}$, $\gamma_1 = 1 + \sqrt2$, $\gamma_2 = 1 - \sqrt2$. Check: $n = 0$ gives $1$, $n = 1$ gives $\gamma_1 + \gamma_2 = 2$. **Done.**

### Method 2: Characteristic roots directly
1. Try $a_n = \gamma^{n}$: the recurrence needs $\gamma^2 = 2\gamma + 1$, so $\gamma = 1 \pm \sqrt2$, two distinct roots. Every solution is $c_1\gamma_1^n + c_2\gamma_2^n$, which is the required form with $\beta_i = c_i/\gamma_i$.
2. Solve $c_1 + c_2 = 1$ and $c_1\gamma_1 + c_2\gamma_2 = 2$ to recover the same $\beta$s. The sequence $1, 2, 5, 12, 29, 70, \dots$ is the sequence of Pell numbers (shifted by one).

### Check it by computer
```python
import sympy as sp
z = sp.symbols('z'); g1, g2 = 1 + sp.sqrt(2), 1 - sp.sqrt(2); b = 1/(2*sp.sqrt(2))
a = [1, 2]
for n in range(2, 10): a.append(2*a[-1] + a[-2])
print(a, [sp.nsimplify(sp.expand(b*g1**(n+1) - b*g2**(n+1))) for n in range(10)])   # the same list twice
print(sp.series(1/(1 - 2*z - z**2), z, 0, 6))   # 1 + 2z + 5z^2 + 12z^3 + 29z^4 + 70z^5 + ...
```

### Sources
- [Lesson: Counting and recurrences](/lessons/counting-and-recurrences)
- [Generating function](https://en.wikipedia.org/wiki/Generating_function)
- [CMI's official solutions](https://www.cmi.ac.in/admissions/sample-qp/pgmath2021-solutions.pdf)
