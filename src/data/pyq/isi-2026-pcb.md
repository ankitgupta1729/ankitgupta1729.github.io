---
id: isi-2026-pcb
exam: isi-cmi
year: 2026
subject: Computer Science (M.Tech CS and M.Tech Cryptology and Security)
title: ISI Admission Test 2026, M.Tech CS and CrS, PCB (descriptive paper)
paper: https://admission.isical.ac.in/PreviousQuestion/MTech-CS-and-CrS-PCB-2026.pdf
source: official
status: unverified
key: ISI publishes the PCB question paper but no answer key or model solutions, so every answer here is our own full solution. Programs and algorithms were run on test data, and proofs were checked on small cases by computer.
marking: Two groups, each worth 100 marks. Group A (CS) has C1, a compulsory 20-mark programming question, and any five of C2 to C11 at 16 marks each. Group B (non-CS) has N1, a compulsory 20-mark programming question, and any five of N2 to N13 at 16 marks each. Answers are written out in full with working; there is no negative marking.
notes: Five questions appear in both groups with the same wording: N2 is C2, N3 is C3, N7 is C5, N9 is C9 and N10 is C7. Each is solved once here, under its C number. Questions are restated in our own words; the bridge map of N6, the circuit of N11 and the dumbbell of N12 are described in words or redrawn. Open the official paper for the exact wording. Method 1 is the answer we would write in the hall; later methods give a second route or a computer check.
---

## C1 | long | Algorithms · maximum subarray sum (Kadane) | - | m=20 part=CS
An array $A=(a_0,a_1,\dots,a_{n-1})$ of integers is given. Define
$$\operatorname{maxsum}(A)=\max_{0\le s\le t\le n-1}\ (a_s+a_{s+1}+\cdots+a_t),$$
the largest sum of a non-empty block of consecutive entries. For example, for $A=(-2,1,-3,4,-1,2,1,-5,4)$ the answer is $6$, from $s=3$ to $t=6$.

(a) Write a function that computes $\operatorname{maxsum}(A)$, in pseudocode or any programming language. Six marks are for a correct program and six for an efficient one (12 marks).

(b) Argue that your code is correct and give its worst-case running time as a function of the array length (4 + 4 marks).

### Method 1: Shortcut, Kadane's algorithm: best block ending here
1. **Idea.** Let $E_i$ be the largest sum of a block that *ends exactly at* index $i$. Such a block is either $a_i$ alone, or a block ending at $i-1$ extended by $a_i$. So
$$E_0=a_0,\qquad E_i=\max(a_i,\ E_{i-1}+a_i)=a_i+\max(0,E_{i-1}).$$
Every block ends somewhere, so $\operatorname{maxsum}(A)=\max_i E_i$.
2. **Code (C).** One pass, two variables:
```c
int maxsum(int A[], int n) {          /* n >= 1 */
    int best = A[0], here = A[0];     /* here = E_i, best = max of E_0..E_i */
    for (int i = 1; i < n; i++) {
        here = (here > 0) ? here + A[i] : A[i];
        if (here > best) best = here;
    }
    return best;
}
```
3. **Correctness (loop invariant).** Before the loop body runs for index $i$, `here` $=E_{i-1}$ and `best` $=\max(E_0,\dots,E_{i-1})$. This holds at the start ($i=1$: both equal $a_0=E_0$). The body sets `here` to $a_i+\max(0,E_{i-1})=E_i$ by the recurrence, and then `best` to $\max(E_0,\dots,E_i)$. So the invariant holds for $i+1$. When the loop ends, $i=n$ and `best` $=\max_i E_i=\operatorname{maxsum}(A)$.
4. **Why the recurrence is right.** Take the best block ending at $i$. If it has length at least $2$, removing $a_i$ leaves a block ending at $i-1$, whose sum is at most $E_{i-1}$; so the block's sum is at most $E_{i-1}+a_i$. If it has length $1$ its sum is $a_i$. Both values are achieved, so $E_i$ is exactly the larger of the two.
5. **Running time.** The loop does a constant amount of work $n-1$ times: $\Theta(n)$ time in the worst (and every) case, with $O(1)$ extra space. No algorithm can do better than $\Omega(n)$, since any entry left unread could be a huge positive number. **Answer: Kadane's algorithm, correct by the invariant above, in $\Theta(n)$ time.**
6. **Trap.** Starting `best` at $0$ instead of $a_0$ gives $0$ for an all-negative array, but the block must be non-empty, so the right answer there is the largest (least negative) entry. The code above handles it.

### Method 2: Prefix sums, keeping the smallest prefix so far
1. Let $P_0=0$ and $P_k=a_0+\cdots+a_{k-1}$. The block from $s$ to $t$ has sum $P_{t+1}-P_s$.
2. For each end $t$ the best start is the one with the smallest $P_s$ over $s\le t$. So scan $t=0,1,\dots$, keep $m=\min(P_0,\dots,P_t)$, and update $\text{best}=\max(\text{best},P_{t+1}-m)$.
3. This is also one pass and $\Theta(n)$ time. It gives the same value as Kadane's algorithm (in fact `here` in Method 1 equals $P_{t+1}-m$). Remembering where $m$ was reached also gives the start $s$, and $t$ is where `best` was last improved.
4. For comparison, trying every pair $(s,t)$ with running sums is $\Theta(n^2)$, and recomputing each sum from scratch is $\Theta(n^3)$; those would lose the six efficiency marks.

### Check it by computer
```python
import random
def kadane(A):
    best = here = A[0]
    for x in A[1:]:
        here = here + x if here > 0 else x
        best = max(best, here)
    return best
def brute(A):
    return max(sum(A[s:t+1]) for s in range(len(A)) for t in range(s, len(A)))
print(kadane([-2, 1, -3, 4, -1, 2, 1, -5, 4]))          # 6
for _ in range(3000):
    A = [random.randint(-20, 20) for _ in range(random.randint(1, 12))]
    assert kadane(A) == brute(A)
print(kadane([-7, -3, -9]), "all random tests agree")   # -3: the best non-empty block
```

### Sources
- [Lesson: Greedy, divide and conquer, dynamic programming](/lessons/greedy-divide-dp)
- [Maximum subarray problem](https://en.wikipedia.org/wiki/Maximum_subarray_problem)

## C2 | long | Number theory · divisibility by 7 and the hockey-stick identity | - | m=16 part=CS
(This is also N2 in the non-CS group.)

(a) Let $m$ be an $n$-digit number with decimal digits $b_nb_{n-1}\cdots b_1$, and let $a$ be the number $b_nb_{n-1}\cdots b_2$ obtained by deleting the units digit $b_1$. Show that $7$ divides $m$ if and only if $7$ divides $a-2b_1$ (10 marks).

(b) Prove that
$$1+\binom{1001}{1}+\binom{1002}{2}+\cdots+\binom{2023}{1023}+\binom{2024}{1024}=\binom{2025}{1024}\quad\text{(6 marks).}$$

### Method 1: Shortcut, $m=10(a-2b_1)+21b_1$, and Pascal's rule telescopes
1. (a) Deleting the last digit means $m=10a+b_1$. Rewrite it as
$$m=10a+b_1=10(a-2b_1)+21b_1 .$$
2. Since $7\mid 21b_1$, we get $m\equiv10(a-2b_1)\pmod 7$.
3. If $7\mid(a-2b_1)$, then $7\mid m$ at once. Conversely, if $7\mid m$ then $7\mid 10(a-2b_1)$; as $\gcd(10,7)=1$, Euclid's lemma gives $7\mid(a-2b_1)$. **Part (a) proved.** (The number $a-2b_1$ may be negative or zero; divisibility still makes sense. For $n=1$, $a=0$ and the claim reads $7\mid b_1\iff7\mid-2b_1$, also true.)
4. Example: $m=1001$: $a=100$, $b_1=1$, $a-2b_1=98=7\cdot14$, and indeed $1001=7\cdot143$.
5. (b) Write the first term as $1=\binom{1001}{0}$. Pascal's rule $\binom{r}{k-1}+\binom{r}{k}=\binom{r+1}{k}$ then collapses the sum from the left:
$$\binom{1001}{0}+\binom{1001}{1}=\binom{1002}{1},\quad \binom{1002}{1}+\binom{1002}{2}=\binom{1003}{2},\quad\dots$$
6. After adding the terms up to $\binom{1000+k}{k}$ the running total is $\binom{1001+k}{k}$ (induction on $k$, each step one use of Pascal's rule). At $k=1024$ the total is $\binom{2025}{1024}$. **Part (b) proved.**

### Method 2: (b) by counting subsets
1. $\binom{2025}{1024}$ counts the $1024$-element subsets of $\{1,2,\dots,2025\}$. Sort them by $j$, the largest number that is *not* in the subset (one exists, since only $1024$ of the $2025$ numbers are chosen).
2. All numbers above $j$ are chosen; there are $2025-j$ of them, so $2025-j\le1024$, i.e. $j\ge1001$. Write $j=1001+k$ with $0\le k\le1024$.
3. The remaining $1024-(2025-j)=k$ elements come from $\{1,\dots,j-1\}$, a set of $1000+k$ numbers: $\binom{1000+k}{k}$ ways.
4. Every subset has exactly one such $j$, so $\sum_{k=0}^{1024}\binom{1000+k}{k}=\binom{2025}{1024}$, the same identity (the hockey-stick identity). The term $k=0$ is the subset $\{1002,\dots,2025\}$, matching the leading $1$.

### Check it by computer
```python
from math import comb
print(sum(comb(1000 + k, k) for k in range(1025)) == comb(2025, 1024))   # True
ok = all((m % 7 == 0) == ((m // 10 - 2 * (m % 10)) % 7 == 0) for m in range(1, 200000))
print(ok)                                                                 # True: the test never fails
```

### Sources
- [Lesson: Number theory and congruences](/lessons/number-theory-congruences)
- [Lesson: Counting and recurrences](/lessons/counting-and-recurrences)
- [Hockey-stick identity](https://en.wikipedia.org/wiki/Hockey-stick_identity)

## C3 | long | Algorithms · sorting with few comparisons | - | m=16 part=CS
(This is also N3 in the non-CS group.)

$X=(x_1,\dots,x_n)$ is an array of real numbers (not necessarily integers) sorted in ascending order. Let $y_i=f(x_i)$ for $i=1,\dots,n$, where $f(x)=(x+1)(x-1)(x-3)$, and let $Y=(y_1,\dots,y_n)$.

(a) Describe an algorithm that sorts $Y$ using $O(n)$ comparisons (10 marks).

(b) Justify its correctness and count the comparisons it uses (6 marks).

### Method 1: Shortcut, $f$ rises, falls, rises: split into three sorted runs and merge
1. **Shape of $f$.** $f(x)=x^3-3x^2-x+3$, so $f'(x)=3x^2-6x-1$, with roots $c_1=1-\tfrac{2}{\sqrt3}\approx-0.1547$ and $c_2=1+\tfrac{2}{\sqrt3}\approx2.1547$. $f'>0$ outside $[c_1,c_2]$ and $f'<0$ inside. So $f$ is increasing on $(-\infty,c_1]$, decreasing on $[c_1,c_2]$, increasing on $[c_2,\infty)$.
2. **Split.** Because $X$ is sorted, the indices with $x_i\le c_1$ form a prefix, those with $c_1<x_i\le c_2$ a middle block, and those with $x_i>c_2$ a suffix. Find the two cut points by binary search on $X$ (about $\log_2 n$ comparisons each), or by one left-to-right scan ($\le 2n$ comparisons).
3. **Three sorted runs.** On the prefix $y$ is non-decreasing (because $f$ is increasing there and $x$ is sorted), on the middle block non-increasing, on the suffix non-decreasing. Reverse the middle block, which needs no comparisons. Now $Y$ is three ascending runs $P,M,S$.
4. **Merge.** Merge $P$ and $M$ with the usual two-pointer merge, then merge the result with $S$. Merging lists of lengths $p$ and $q$ costs at most $p+q-1$ comparisons.
5. **Count.** Cut points: at most $2\lceil\log_2(n+1)\rceil$. First merge: at most $|P|+|M|-1\le n-1$. Second merge: at most $n-1$. Total at most $2n-2+2\lceil\log_2(n+1)\rceil=O(n)$. **Answer: split at $c_1,c_2$, reverse the middle, two merges; at most $2n+O(\log n)$ comparisons.**
6. **Correctness.** Each run is sorted by step 3, merging two sorted lists gives a sorted list containing exactly their elements, so after two merges we have all $n$ values of $Y$ in ascending order. Equal $x$ values give equal $y$ values and cause no trouble.

### Method 2: Find the runs from $Y$ itself, without computing $c_1,c_2$
1. Someone may object that comparing $x_i$ with the irrational numbers $c_1,c_2$ needs square roots. We can avoid it: scan $Y$ once and cut wherever the direction changes from rising to falling or back. That costs $n-1$ comparisons of neighbours.
2. Because $f$ changes direction only twice, the scan finds at most three monotone runs (plateaus from repeated $x$ values can be attached to either side). Reverse the falling ones and merge as before.
3. Total at most $(n-1)+(n-1)+(n-1)=3n-3$ comparisons, still $O(n)$. General sorting would need $\Theta(n\log n)$; we beat it because $f$'s shape tells us almost all of the order.

```figure The cubic f(x) = (x+1)(x-1)(x-3) rises up to x ≈ -0.155, falls until x ≈ 2.155, then rises again. Sorted x values in the three coloured zones give three monotone runs of y values.
<svg viewBox="0 0 560 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Graph of the cubic with its local maximum near x equals minus 0.155 and local minimum near x equals 2.155, splitting the x axis into an increasing zone, a decreasing zone and an increasing zone">
<rect width="560" height="280" fill="#f7f8fe"/>
<rect x="40" y="20" width="144.5" height="230" fill="#15803d" fill-opacity="0.08"/>
<rect x="184.5" y="20" width="230.9" height="230" fill="#e8553a" fill-opacity="0.08"/>
<rect x="415.5" y="20" width="124.5" height="230" fill="#15803d" fill-opacity="0.08"/>
<path d="M40.0,242.6 L42.0,237.8 L44.0,233.1 L46.0,228.4 L48.0,223.8 L50.0,219.4 L52.0,215.0 L54.0,210.7 L56.0,206.5 L58.0,202.4 L60.0,198.4 L62.0,194.4 L64.0,190.6 L66.0,186.8 L68.0,183.1 L70.0,179.5 L72.0,176.0 L74.0,172.5 L76.0,169.2 L78.0,165.9 L80.0,162.7 L82.0,159.6 L84.0,156.6 L86.0,153.6 L88.0,150.7 L90.0,147.9 L92.0,145.2 L94.0,142.5 L96.0,139.9 L98.0,137.4 L100.0,135.0 L102.0,132.6 L104.0,130.3 L106.0,128.1 L108.0,126.0 L110.0,123.9 L112.0,121.9 L114.0,119.9 L116.0,118.0 L118.0,116.2 L120.0,114.5 L122.0,112.8 L124.0,111.2 L126.0,109.6 L128.0,108.1 L130.0,106.7 L132.0,105.3 L134.0,104.0 L136.0,102.8 L138.0,101.6 L140.0,100.4 L142.0,99.4 L144.0,98.3 L146.0,97.4 L148.0,96.5 L150.0,95.6 L152.0,94.8 L154.0,94.1 L156.0,93.4 L158.0,92.7 L160.0,92.2 L162.0,91.6 L164.0,91.1 L166.0,90.7 L168.0,90.3 L170.0,90.0 L172.0,89.7 L174.0,89.4 L176.0,89.2 L178.0,89.0 L180.0,88.9 L182.0,88.8 L184.0,88.8 L186.0,88.8 L188.0,88.9 L190.0,89.0 L192.0,89.1 L194.0,89.3 L196.0,89.5 L198.0,89.7 L200.0,90.0 L202.0,90.3 L204.0,90.7 L206.0,91.1 L208.0,91.5 L210.0,91.9 L212.0,92.4 L214.0,92.9 L216.0,93.5 L218.0,94.1 L220.0,94.7 L222.0,95.3 L224.0,96.0 L226.0,96.7 L228.0,97.4 L230.0,98.1 L232.0,98.9 L234.0,99.7 L236.0,100.5 L238.0,101.4 L240.0,102.2 L242.0,103.1 L244.0,104.0 L246.0,105.0 L248.0,105.9 L250.0,106.9 L252.0,107.9 L254.0,108.9 L256.0,109.9 L258.0,110.9 L260.0,112.0 L262.0,113.0 L264.0,114.1 L266.0,115.2 L268.0,116.3 L270.0,117.4 L272.0,118.5 L274.0,119.7 L276.0,120.8 L278.0,122.0 L280.0,123.1 L282.0,124.3 L284.0,125.5 L286.0,126.6 L288.0,127.8 L290.0,129.0 L292.0,130.2 L294.0,131.4 L296.0,132.6 L298.0,133.8 L300.0,135.0 L302.0,136.2 L304.0,137.4 L306.0,138.6 L308.0,139.8 L310.0,141.0 L312.0,142.2 L314.0,143.4 L316.0,144.5 L318.0,145.7 L320.0,146.9 L322.0,148.0 L324.0,149.2 L326.0,150.3 L328.0,151.5 L330.0,152.6 L332.0,153.7 L334.0,154.8 L336.0,155.9 L338.0,157.0 L340.0,158.0 L342.0,159.1 L344.0,160.1 L346.0,161.1 L348.0,162.1 L350.0,163.1 L352.0,164.1 L354.0,165.0 L356.0,166.0 L358.0,166.9 L360.0,167.8 L362.0,168.6 L364.0,169.5 L366.0,170.3 L368.0,171.1 L370.0,171.9 L372.0,172.6 L374.0,173.3 L376.0,174.0 L378.0,174.7 L380.0,175.3 L382.0,175.9 L384.0,176.5 L386.0,177.1 L388.0,177.6 L390.0,178.1 L392.0,178.5 L394.0,178.9 L396.0,179.3 L398.0,179.7 L400.0,180.0 L402.0,180.3 L404.0,180.5 L406.0,180.7 L408.0,180.9 L410.0,181.0 L412.0,181.1 L414.0,181.2 L416.0,181.2 L418.0,181.2 L420.0,181.1 L422.0,181.0 L424.0,180.8 L426.0,180.6 L428.0,180.3 L430.0,180.0 L432.0,179.7 L434.0,179.3 L436.0,178.9 L438.0,178.4 L440.0,177.8 L442.0,177.3 L444.0,176.6 L446.0,175.9 L448.0,175.2 L450.0,174.4 L452.0,173.5 L454.0,172.6 L456.0,171.7 L458.0,170.6 L460.0,169.6 L462.0,168.4 L464.0,167.2 L466.0,166.0 L468.0,164.7 L470.0,163.3 L472.0,161.9 L474.0,160.4 L476.0,158.8 L478.0,157.2 L480.0,155.5 L482.0,153.8 L484.0,152.0 L486.0,150.1 L488.0,148.1 L490.0,146.1 L492.0,144.0 L494.0,141.9 L496.0,139.7 L498.0,137.4 L500.0,135.0 L502.0,132.6 L504.0,130.1 L506.0,127.5 L508.0,124.8 L510.0,122.1 L512.0,119.3 L514.0,116.4 L516.0,113.4 L518.0,110.4 L520.0,107.3 L522.0,104.1 L524.0,100.8 L526.0,97.5 L528.0,94.0 L530.0,90.5 L532.0,86.9 L534.0,83.2 L536.0,79.4 L538.0,75.6 L540.0,71.6" fill="none" stroke="#2a3bd1" stroke-width="2.5"/>
<circle cx="184.5" cy="88.8" r="4" fill="#e8553a"/>
<circle cx="415.5" cy="181.2" r="4" fill="#e8553a"/>
<line x1="40" y1="135" x2="540" y2="135" stroke="#1b2160" stroke-width="1.2"/>
<line x1="184.5" y1="20" x2="184.5" y2="250" stroke="#64748b" stroke-dasharray="4 4"/>
<line x1="415.5" y1="20" x2="415.5" y2="250" stroke="#64748b" stroke-dasharray="4 4"/>
<text x="50" y="40" font-size="13" fill="#15803d">run 1: rising</text>
<text x="255" y="40" font-size="13" fill="#e8553a">run 2: falling</text>
<text x="427" y="40" font-size="13" fill="#15803d">run 3: rising</text>
<text x="149" y="268" font-size="13" fill="#1b2160">x ≈ -0.155</text>
<text x="383" y="268" font-size="13" fill="#1b2160">x ≈ 2.155</text>
<text x="544" y="139" font-size="13" fill="#1b2160">x</text>
</svg>
```

### Check it by computer
```python
import random, math
def f(x): return (x + 1) * (x - 1) * (x - 3)
def sort_Y(X):
    cnt = [0]
    def less(a, b): cnt[0] += 1; return a < b
    c1, c2 = 1 - 2 / math.sqrt(3), 1 + 2 / math.sqrt(3)
    i = sum(1 for x in X if x <= c1); j = sum(1 for x in X if x <= c2)   # cut points (binary search in the hall)
    Y = [f(x) for x in X]
    P, M, S = Y[:i], Y[i:j][::-1], Y[j:]
    def merge(a, b):
        out, p, q = [], 0, 0
        while p < len(a) and q < len(b):
            if less(b[q], a[p]): out.append(b[q]); q += 1
            else: out.append(a[p]); p += 1
        return out + a[p:] + b[q:]
    return merge(merge(P, M), S), cnt[0]
worst = 0
for _ in range(2000):
    n = random.randint(1, 60)
    X = sorted(random.uniform(-3, 5) for _ in range(n))
    out, c = sort_Y(X)
    assert out == sorted(f(x) for x in X)
    worst = max(worst, c / n)
print("all sorted correctly; merge comparisons per element at most", round(worst, 2))   # below 2
```

### Sources
- [Lesson: Searching and sorting](/lessons/searching-and-sorting)
- [Lesson: Maxima and minima](/lessons/maxima-and-minima)
- [Merge algorithm](https://en.wikipedia.org/wiki/Merge_algorithm)

## C4 | long | Data structures · order statistics in a balanced BST | - | m=16 part=CS
$R$ is the root of a balanced binary search tree with $n$ nodes. Each node stores an integer (the keys are distinct) and pointers to its left and right children; insertion and deletion take $O(\log n)$ time in the worst case.

(a) Describe a procedure $\text{previous}(R,x)$ that, for any integer $x$, returns the node holding the largest key smaller than $x$, or reports that there is none, in $O(\log n)$ worst-case time. Justify the time bound (8 marks).

(b) Describe a procedure $\text{findLargest}(R,k)$ that, for $1\le k\le n$, returns the $k$-th largest key in the tree in $O(\log n)$ time. You may store extra information in each node, but insertion and deletion must still take $O(\log n)$ worst-case time (8 marks).

### Method 1: Shortcut, walk one root-to-leaf path; add subtree sizes for (b)
1. **(a) Procedure.**
```text
previous(R, x):
    best := NIL; v := R
    while v != NIL:
        if v.key < x:  best := v; v := v.right    # v is a candidate; anything better is to its right
        else:          v := v.left                # v and its right subtree are all >= x
    return best                                   # NIL means "no key smaller than x"
```
2. **Why it is correct.** Invariant: the answer is either `best` or a node in the subtree of `v`. When `v.key < x`, every node in `v`'s left subtree is smaller than `v.key`, so none beats `v`; the only possible improvements lie to the right. When `v.key >= x`, `v` and its whole right subtree are $\ge x$ and are ruled out. When `v` becomes NIL, nothing remains to search, so `best` is the answer.
3. **Time.** Each step moves one level down, so the loop runs at most $h+1$ times, where $h$ is the height. A balanced tree (AVL, red-black) has $h=O(\log n)$, so $\text{previous}$ takes $O(\log n)$ worst-case time.
4. **(b) Extra field.** Store in every node $v$ the size of its subtree: $v.\text{size}=1+\text{size}(v.\text{left})+\text{size}(v.\text{right})$, with $\text{size}(\text{NIL})=0$.
5. **(b) Procedure.** The nodes larger than $v.key$ within $v$'s subtree are exactly its right subtree, so $v$ is the $r$-th largest there with $r=\text{size}(v.\text{right})+1$.
```text
findLargest(R, k):
    v := R
    loop:
        r := size(v.right) + 1
        if k == r: return v.key
        if k < r:  v := v.right                  # answer is among the larger keys
        else:      k := k - r; v := v.left        # skip v and its right subtree
```
6. **Time and upkeep.** Again one step per level: $O(\log n)$. On insertion, add $1$ to `size` of every node on the path from the root to the new leaf; on deletion, subtract $1$ along the path to the removed node. That is $O(\log n)$ extra work. Rebalancing rotations change the children of only two nodes, and their sizes are recomputed from their children in $O(1)$ per rotation (recompute the lower node first); AVL and red-black trees do $O(\log n)$ rotations per update at most. So insertion and deletion stay $O(\log n)$. **Answer: the path walk for (a); subtree sizes with the rank walk for (b), both $O(\log n)$.**

### Method 2: Why the obvious alternatives fail the time bound
1. An in-order traversal from the largest key, counting $k$ steps, is correct but takes $O(k+\log n)$ time, which is $\Theta(n)$ for $k$ near $n$.
2. Storing each node's *rank* (its position in sorted order) makes $\text{findLargest}$ fast but breaks updates: one insertion of a new minimum changes the rank of all $n$ nodes. Subtree sizes are the right extra field because an update changes them only along one path.
3. For (a), a common slip is to stop at the first node with key less than $x$. In a tree with root $10$ and right child $12$, $\text{previous}(R,13)$ must return $12$, not $10$, which is why the walk continues right after recording a candidate.

### Check it by computer
```python
import random
class Node:
    def __init__(s, key, left=None, right=None):
        s.key, s.left, s.right = key, left, right
        s.size = 1 + (left.size if left else 0) + (right.size if right else 0)
def build(keys):                                   # perfectly balanced BST from sorted keys
    if not keys: return None
    m = len(keys) // 2
    return Node(keys[m], build(keys[:m]), build(keys[m+1:]))
size = lambda v: v.size if v else 0
def previous(R, x):
    best, v, steps = None, R, 0
    while v:
        steps += 1
        if v.key < x: best, v = v, v.right
        else: v = v.left
    return (best.key if best else None), steps
def find_largest(R, k):
    v = R
    while True:
        r = size(v.right) + 1
        if k == r: return v.key
        if k < r: v = v.right
        else: k, v = k - r, v.left
keys = sorted(random.sample(range(-5000, 5000), 1000)); R = build(keys)
for x in range(-5100, 5100, 7):
    want = max([k for k in keys if k < x], default=None)
    got, steps = previous(R, x)
    assert got == want and steps <= 11             # height of a balanced tree on 1000 nodes
assert all(find_largest(R, k) == keys[-k] for k in range(1, 1001))
print("previous and findLargest agree with brute force")
```

### Sources
- [Lesson: Trees, BSTs and heaps](/lessons/trees-bst-heaps)
- [Order statistic tree](https://en.wikipedia.org/wiki/Order_statistic_tree)

## C5 | long | Graph theory · spanning trees and edge cuts | - | m=16 part=CS
(This is also N7 in the non-CS group.)

For a graph $G=(V,E)$ and $X\subseteq V$, the induced subgraph $G[X]$ has vertex set $X$ and all edges of $G$ with both ends in $X$. Let $G=(V,E)$ be a connected undirected graph with at least two vertices, $T=(V,F)$ a spanning tree of $G$, $S$ a non-empty proper subset of $V$, and $A$ the set of edges of $G$ with one end in $S$ and the other in $V\setminus S$ (the cut). Prove or disprove:

(a) $A\cap F\ne\varnothing$ (4 marks).

(b) If $G[S]$ has $s$ connected components and $G[V\setminus S]$ has $t$, then $A\cap F$ has at least $s+t-1$ edges (8 marks).

(c) If $A\subseteq F$, then $T[S]$ or $T[V\setminus S]$ is disconnected (4 marks).

### Method 1: Shortcut, count the tree's edges on each side
1. **(a) True.** Pick $u\in S$ and $v\in V\setminus S$ (both exist because $S$ is non-empty and proper). $T$ is connected, so it has a path from $u$ to $v$. The path starts in $S$ and ends outside it, so some edge of the path has one end in $S$ and one outside: that edge is in $A\cap F$.
2. **(b) True. Set-up.** Let $c_S$ and $c_T$ be the numbers of components of the forests $T[S]$ and $T[V\setminus S]$. Every edge of $T[S]$ is an edge of $G[S]$, so each component of $T[S]$ lies inside one component of $G[S]$, and every component of $G[S]$ contains at least one of them. Hence $c_S\ge s$, and likewise $c_T\ge t$.
3. **Count.** A forest with $k$ vertices and $c$ components has $k-c$ edges. The $n-1$ edges of $T$ split into those inside $S$, those inside $V\setminus S$, and those in the cut:
$$n-1=(|S|-c_S)+(|V\setminus S|-c_T)+|A\cap F| .$$
4. Since $|S|+|V\setminus S|=n$, this gives $|A\cap F|=c_S+c_T-1\ge s+t-1$. **Part (b) proved**, with the exact formula as a bonus. (Part (a) is the case $s=t=1$: at least one cut edge.)
5. **(c) False.** Take $G$ to be the single edge $uv$, so $T=G$, and let $S=\{u\}$. Then $A=\{uv\}\subseteq F$, yet $T[S]$ and $T[V\setminus S]$ are single vertices, both connected. (Any tree $G$ with $S$ a single leaf works the same way.)
6. **What is true instead.** By step 4, if $A\subseteq F$ and both $T[S]$ and $T[V\setminus S]$ are connected, then $|A|=|A\cap F|=1+1-1=1$. So the statement holds exactly when the cut has at least two edges; it fails only for cuts of size one. **Answers: (a) true, (b) true, (c) false.**

### Method 2: (b) by contracting components
1. Shrink each component of $T[S]$ and of $T[V\setminus S]$ to a single vertex. Contracting connected pieces of a tree gives a tree, now on $c_S+c_T$ vertices.
2. Its edges are exactly the tree edges that join different pieces. Edges inside a piece vanish, and no tree edge joins two pieces on the same side (it would belong to $T[S]$ or $T[V\setminus S]$ and merge them). So its edges are exactly $A\cap F$.
3. A tree on $c_S+c_T$ vertices has $c_S+c_T-1$ edges, so $|A\cap F|=c_S+c_T-1\ge s+t-1$, as before.

### Check it by computer
```python
import random
def comps(vs, es):
    par = {v: v for v in vs}
    def find(x):
        while par[x] != x: par[x] = par[par[x]]; x = par[x]
        return x
    for u, v in es:
        if u in par and v in par: par[find(u)] = find(v)
    return len({find(v) for v in vs})
for _ in range(3000):
    n = random.randint(2, 9)
    E = {(i, j) for i in range(n) for j in range(i+1, n) if random.random() < 0.4}
    if comps(range(n), E) > 1: continue
    F, par = [], list(range(n))                                  # random spanning tree (Kruskal on shuffled edges)
    def find(x):
        while par[x] != x: x = par[x]
        return x
    for u, v in random.sample(sorted(E), len(E)):
        if find(u) != find(v): par[find(u)] = find(v); F.append((u, v))
    S = set(random.sample(range(n), random.randint(1, n-1))); Sc = set(range(n)) - S
    A = [(u, v) for u, v in E if (u in S) != (v in S)]
    AF = [e for e in A if e in F]
    s, t = comps(S, E), comps(Sc, E)
    assert AF and len(AF) >= s + t - 1
    assert len(AF) == comps(S, F) + comps(Sc, F) - 1
print("(a) and (b) hold in every random case; (c) fails for G = one edge, S = one end")
```

### Sources
- [Lesson: Graph theory](/lessons/graph-theory)
- [Lesson: Minimum spanning trees and shortest paths](/lessons/mst-and-shortest-paths)
- [Cut (graph theory)](https://en.wikipedia.org/wiki/Cut_(graph_theory))

## C6 | long | Databases · closure of attribute sets | - | m=16 part=CS
For a set of attributes $A$ and a fixed set of functional dependencies on a relation $R$, the closure $A^+$ is the set of all attributes that can be derived from $A$. For attribute sets $X,Y,Z$ of $R$, prove or disprove:

(a) $(X\cup Y)^+\cap(X\cup Z)^+=X^+\cup(Y\cap Z)^+$ (8 marks).

(b) $(X\cap Y)^+\cup(X\cap Z)^+=X^+\cap(Y\cup Z)^+$ (8 marks).

### Method 1: Shortcut, closure is monotone: one inclusion always holds, the other fails
1. **Two facts about closure.** $A\subseteq A^+$, and closure is monotone: if $A\subseteq B$ then $A^+\subseteq B^+$ (whatever can be derived from $A$ can be derived from the bigger set $B$).
2. **(a) The right side is always inside the left.** $X\subseteq X\cup Y$ and $X\subseteq X\cup Z$, so $X^+$ lies in both closures on the left. Also $Y\cap Z\subseteq X\cup Y$ and $Y\cap Z\subseteq X\cup Z$, so $(Y\cap Z)^+$ lies in both too. Hence $X^+\cup(Y\cap Z)^+\subseteq(X\cup Y)^+\cap(X\cup Z)^+$.
3. **(a) The reverse fails.** Let $R(P,Q,S,D)$ with dependencies $PQ\to D$ and $PS\to D$, and take $X=\{P\}$, $Y=\{Q\}$, $Z=\{S\}$. Then $(X\cup Y)^+=\{P,Q,D\}$ and $(X\cup Z)^+=\{P,S,D\}$, whose intersection is $\{P,D\}$. But $X^+=\{P\}$ and $Y\cap Z=\varnothing$ with $\varnothing^+=\varnothing$, so the right side is $\{P\}$. $D$ is missing, so **(a) is false** in general.
4. **(b) The left side is always inside the right.** $X\cap Y\subseteq X$ and $X\cap Y\subseteq Y\subseteq Y\cup Z$, so $(X\cap Y)^+\subseteq X^+\cap(Y\cup Z)^+$; the same for $X\cap Z$. Hence the left side is contained in the right side.
5. **(b) The reverse fails.** Let $R(P,Q,S,D)$ with dependencies $P\to D$ and $Q\to D$, and take $X=\{P\}$, $Y=\{Q\}$, $Z=\varnothing$. Then $X\cap Y=X\cap Z=\varnothing$, so the left side is $\varnothing$. The right side is $\{P,D\}\cap\{Q,D\}=\{D\}$. So **(b) is false** in general.
6. **Answer: both equalities are false**; in each, only one inclusion holds ((a): right $\subseteq$ left; (b): left $\subseteq$ right).

### Method 2: Why the counterexamples need dependencies
1. With no functional dependencies at all, $A^+=A$ for every $A$, and both identities become the distributive laws of sets: $(X\cup Y)\cap(X\cup Z)=X\cup(Y\cap Z)$ and $(X\cap Y)\cup(X\cap Z)=X\cap(Y\cup Z)$, which are true.
2. So a counterexample must use a dependency whose left side needs attributes from *both* sides of the equation at once, like $PQ\to D$ in (a): $D$ follows from $X\cup Y$ and from $X\cup Z$, but from neither $X$ nor $Y\cap Z$ alone.
3. In (b), $D$ follows from $X$ and from $Y$ separately, but from nothing they share. Closure does not distribute over union or intersection, which is the whole point of the question.

### Check it by computer
```python
def closure(A, fds):
    A = set(A)
    while True:
        new = A | {b for lhs, rhs in fds if set(lhs) <= A for b in rhs}
        if new == A: return A
        A = new
fa = [("PQ", "D"), ("PS", "D")]
X, Y, Z = set("P"), set("Q"), set("S")
print(sorted(closure(X | Y, fa) & closure(X | Z, fa)), sorted(closure(X, fa) | closure(Y & Z, fa)))   # ['D','P'] vs ['P']
fb = [("P", "D"), ("Q", "D")]
X, Y, Z = set("P"), set("Q"), set()
print(sorted(closure(X & Y, fb) | closure(X & Z, fb)), sorted(closure(X, fb) & closure(Y | Z, fb)))   # [] vs ['D']
```

### Sources
- [Lesson: Normal forms](/lessons/normal-forms)
- [Functional dependency](https://en.wikipedia.org/wiki/Functional_dependency)

## C7 | long | Digital logic · sequence detector with JK flip-flops | - | m=16 part=CS
(This is also N10 in the non-CS group.)

Using JK flip-flops and as few combinational gates as possible, design a sequential circuit that reads a stream of bits and outputs $1$ whenever three consecutive $0$s have appeared in the input (that is, the last three bits read are all $0$), and $0$ otherwise. Show the design steps with justification.

### Method 1: Shortcut, a four-state Moore machine counting trailing zeros
1. **States.** The output depends only on how many $0$s end the input so far, capped at three: $S_0$ (no trailing $0$), $S_1$ (one), $S_2$ (two), $S_3$ (three or more, output $1$). Overlaps count: after $0000$ the last three bits are still $0$, so $S_3$ stays in $S_3$ on a $0$. Any $1$ sends every state back to $S_0$.
2. **Encoding and table.** Use two flip-flops with $S_0=00$, $S_1=01$, $S_2=10$, $S_3=11$ (written $Q_1Q_0$), input $x$, output $z$:

| Present $Q_1Q_0$ | next, $x=0$ | next, $x=1$ | $z$ |
|---|---|---|---|
| 00 ($S_0$) | 01 | 00 | 0 |
| 01 ($S_1$) | 10 | 00 | 0 |
| 10 ($S_2$) | 11 | 00 | 0 |
| 11 ($S_3$) | 11 | 00 | 1 |

3. **Next-state equations** (read from the table, or from two small K-maps): $Q_1^+=\bar x\,(Q_1+Q_0)$ and $Q_0^+=\bar x\,(Q_1+\bar Q_0)$.
4. **JK inputs.** A JK flip-flop gives $Q^+=J\bar Q+\bar KQ$. So $J$ is what $Q^+$ must be when $Q=0$, and $\bar K$ is what $Q^+$ must be when $Q=1$.
   - $Q_1=0$: $Q_1^+=\bar xQ_0$, so $J_1=\bar xQ_0$. $Q_1=1$: $Q_1^+=\bar x$, so $K_1=x$.
   - $Q_0=0$: $Q_0^+=\bar x$, so $J_0=\bar x$. $Q_0=1$: $Q_0^+=\bar xQ_1$, so $K_0=\overline{\bar xQ_1}=x+\bar Q_1$.
5. **Output.** $z=Q_1Q_0$ (Moore: it depends on the state only).
6. **Gate count.** One NOT gate for $\bar x$, one 2-input AND for $J_1$, one 2-input OR for $K_0$ (using the flip-flop's own $\bar Q_1$ output), one 2-input AND for $z$; $K_1=x$ and $J_0=\bar x$ are plain wires. **Answer: $J_1=\bar xQ_0$, $K_1=x$, $J_0=\bar x$, $K_0=x+\bar Q_1$, $z=Q_1Q_0$: two flip-flops and three gates plus an inverter.**

```figure State diagram of the Moore detector. Each state shows its name, code Q1Q0 and output; a 0 moves one state to the right (S3 loops), a 1 returns to S0.
<svg viewBox="0 0 560 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Four states S0 to S3 in a row, arrows labelled 0 going right, a self loop on S3 labelled 0, and arrows labelled 1 returning to S0">
<rect width="560" height="240" fill="#f7f8fe"/>
<defs><marker id="c7a" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#1b2160"/></marker></defs>
<circle cx="70" cy="110" r="36" fill="#ffffff" stroke="#2a3bd1" stroke-width="2"/>
<circle cx="205" cy="110" r="36" fill="#ffffff" stroke="#2a3bd1" stroke-width="2"/>
<circle cx="340" cy="110" r="36" fill="#ffffff" stroke="#2a3bd1" stroke-width="2"/>
<circle cx="475" cy="110" r="36" fill="#ffffff" stroke="#15803d" stroke-width="3"/>
<text x="56" y="106" font-size="15" fill="#1b2160">S0</text><text x="48" y="126" font-size="13" fill="#64748b">00 / 0</text>
<text x="191" y="106" font-size="15" fill="#1b2160">S1</text><text x="183" y="126" font-size="13" fill="#64748b">01 / 0</text>
<text x="326" y="106" font-size="15" fill="#1b2160">S2</text><text x="318" y="126" font-size="13" fill="#64748b">10 / 0</text>
<text x="461" y="106" font-size="15" fill="#15803d">S3</text><text x="453" y="126" font-size="13" fill="#15803d">11 / 1</text>
<line x1="106" y1="110" x2="167" y2="110" stroke="#1b2160" stroke-width="1.6" marker-end="url(#c7a)"/>
<line x1="241" y1="110" x2="302" y2="110" stroke="#1b2160" stroke-width="1.6" marker-end="url(#c7a)"/>
<line x1="376" y1="110" x2="437" y2="110" stroke="#1b2160" stroke-width="1.6" marker-end="url(#c7a)"/>
<text x="132" y="102" font-size="14" fill="#1b2160">0</text><text x="267" y="102" font-size="14" fill="#1b2160">0</text><text x="402" y="102" font-size="14" fill="#1b2160">0</text>
<path d="M458,78 C440,30 510,30 492,78" fill="none" stroke="#1b2160" stroke-width="1.6" marker-end="url(#c7a)"/>
<text x="470" y="34" font-size="14" fill="#1b2160">0</text>
<path d="M205,146 C190,190 90,190 76,147" fill="none" stroke="#e8553a" stroke-width="1.6" marker-end="url(#c7a)"/>
<path d="M340,146 C320,215 95,215 70,147" fill="none" stroke="#e8553a" stroke-width="1.6" marker-end="url(#c7a)"/>
<path d="M475,146 C450,235 90,235 62,145" fill="none" stroke="#e8553a" stroke-width="1.6" marker-end="url(#c7a)"/>
<path d="M40,90 C0,70 0,150 38,128" fill="none" stroke="#e8553a" stroke-width="1.6" marker-end="url(#c7a)"/>
<text x="6" y="80" font-size="14" fill="#e8553a">1</text>
<text x="210" y="166" font-size="14" fill="#e8553a">1</text><text x="345" y="166" font-size="14" fill="#e8553a">1</text><text x="478" y="172" font-size="14" fill="#e8553a">1</text>
</svg>
```

### Method 2: A Mealy machine with three states
1. If the output may depend on the current input as well, three states suffice: $A$ (no trailing $0$), $B$ (one), $C$ (two or more). Output $z=1$ exactly when we are in $C$ and the input is $0$.
2. Encode $A=00$, $B=01$, $C=10$. On $x=0$: $A\to B\to C\to C$; on $x=1$ everything goes to $A$. This gives $J_1=\bar xQ_0$, $K_1=x$, $J_0=\bar x\bar Q_1$, $K_0=1$, and $z=\bar xQ_1$.
3. Gates: one inverter and three 2-input ANDs, the same count as Method 1, still with two flip-flops (three states need two bits). The Moore version is usually preferred because its output cannot glitch when the input changes in the middle of a clock cycle.
4. Either way two flip-flops are the minimum: the machine must tell apart at least three situations (no, one, two trailing zeros), which one flip-flop cannot store.

### Check it by computer
```python
import random
def jk(q, j, k): return (j and not q) or (not k and q)
def moore(bits):
    q1 = q0 = 0; out = []
    for x in bits:
        nx = 1 - x
        j1, k1, j0, k0 = nx and q0, x, nx, x or (1 - q1)
        q1, q0 = int(jk(q1, j1, k1)), int(jk(q0, j0, k0))
        out.append(q1 & q0)                          # output after the clock edge that read x
    return out
def mealy(bits):
    q1 = q0 = 0; out = []
    for x in bits:
        nx = 1 - x
        out.append(nx & q1)                          # output while x is on the input
        j1, k1, j0, k0 = nx and q0, x, nx and (1 - q1), 1
        q1, q0 = int(jk(q1, j1, k1)), int(jk(q0, j0, k0))
    return out
for _ in range(2000):
    b = [random.randint(0, 1) for _ in range(40)]
    want = [int(i >= 2 and b[i-2] == b[i-1] == b[i] == 0) for i in range(40)]
    assert moore(b) == want and mealy(b) == want
print("both designs match 'last three bits are 0' on 2000 random streams")
```

### Sources
- [Lesson: Sequential circuits](/lessons/sequential-circuits)
- [Lesson: Boolean algebra and K-maps](/lessons/boolean-algebra-k-maps)
- [JK flip-flop](https://en.wikipedia.org/wiki/Flip-flop_(electronics)#JK_flip-flop)

## C8 | long | Computer organisation · instruction timing and two-level cache CPI | - | m=16 part=CS
(a) A processor has two user registers R1 and R2. A program segment has four instructions:

| Instruction | Operation | Size (words) |
|---|---|---|
| MOVE R2, 1000 | R2 = Mem[1000] | 2 |
| ADD R1, R2 | R1 = R1 + R2 | 1 |
| MOVE 2000, R1 | Mem[2000] = R1 | 2 |
| MOVE R1, R2 | R1 = R2 | 1 |

A register-memory data transfer takes 4 clock cycles, a register-register transfer 1 cycle, an ADD with both operands in registers 2 cycles, and instruction fetch and decode 3 cycles per word. How many clock cycles does the segment take? (6 marks)

(b) A computer has two cache levels. L1 has hit rate 94% and miss penalty 10 cycles; L2 has hit rate 80% and miss penalty 60 cycles. The base CPI with no cache misses is 1.5, and there are on average 1.2 memory accesses per instruction. What is the effective CPI once cache misses are counted? (10 marks)

### Method 1: Shortcut, fetch cost per word plus execution cost; miss cycles per instruction
1. **(a) Fetch and decode.** The four instructions have $2+1+2+1=6$ words, at 3 cycles a word: $18$ cycles.
2. **Execution.** MOVE R2, 1000 reads memory into a register: 4. ADD R1, R2: 2. MOVE 2000, R1 writes a register to memory: 4. MOVE R1, R2 is register to register: 1. Total $4+2+4+1=11$ cycles.
3. **(a) Answer: $18+11=29$ clock cycles.** (The address word of the two MOVEs with memory is already counted in the fetch, at 3 cycles per word; do not charge it again.)
4. **(b) Miss cost per access.** An access misses L1 with probability $0.06$ and then pays the L1 miss penalty of 10 cycles (the trip to L2). Of those, a fraction $0.2$ also misses L2 and pays a further 60 cycles (the trip to memory). Average extra cycles per access: $0.06\times(10+0.2\times60)=0.06\times22=1.32$.
5. **Per instruction.** With 1.2 accesses per instruction, misses add $1.2\times1.32=1.584$ cycles.
6. **(b) Answer: effective CPI $=1.5+1.584=3.084$.** Here the L2 hit rate is read, as usual, as a local rate: 80% of the accesses that reach L2.

### Method 2: The same CPI from a table of outcomes, and the other reading
1. List where each access is served: L1 with probability $0.94$ (no stall), L2 with $0.06\times0.8=0.048$ (stall 10), memory with $0.06\times0.2=0.012$ (stall $10+60=70$). Average stall per access $=0.048\times10+0.012\times70=0.48+0.84=1.32$, as before; CPI $=1.5+1.2\times1.32=3.084$.
2. Some books state the memory stall as the total time of a double miss, so that a double miss costs 60 cycles in all rather than $10+60$. Then the stall per access is $0.048\times10+0.012\times60=1.2$ and the CPI is $1.5+1.44=2.94$. We give $3.084$ as the answer because "miss penalty of L2" normally means the extra time beyond the L2 lookup; if you use the other reading in the hall, say so.
3. Trap: multiplying the miss penalties by the *global* rates twice, or forgetting the factor $1.2$ (which gives $2.82$), are the usual slips.

### Check it by computer
```python
fetch = 3 * (2 + 1 + 2 + 1)
execute = 4 + 2 + 4 + 1
print("(a)", fetch + execute)                                    # 29
m1, m2, p1, p2, base, acc = 0.06, 0.20, 10, 60, 1.5, 1.2
print("(b)", round(base + acc * m1 * (p1 + m2 * p2), 3))           # 3.084
print("other reading", round(base + acc * (m1 * (1 - m2) * p1 + m1 * m2 * p2), 3))   # 2.94
```

### Sources
- [Lesson: Cache memory](/lessons/cache-memory)
- [Lesson: Instructions and addressing modes](/lessons/instructions-and-addressing-modes)
- [CPU cache: multi-level caches](https://en.wikipedia.org/wiki/CPU_cache#Multi-level_caches)

## C9 | long | Theory of computation · DFA design, minimality and non-regularity | - | m=16 part=CS
(This is also N9 in the non-CS group.)

(a) $L$ is the language over $\{a,b\}$ of all non-empty strings whose first and last letters are the same (so $a$, $b$, $aba$, $bab$ are in $L$; the empty string, $ab$ and $ba$ are not). Draw a DFA for $L$ and argue whether it is the minimal DFA for $L$ (6 + 4 marks).

(b) Prove that $\{a^mb^n: m\ne n\}$ is not regular. You may use the fact that $\{a^nb^n: n\ge0\}$ is not regular (6 marks).

### Method 1: Shortcut, remember the first letter and the last letter
1. **(a) What the machine must remember.** After reading a non-empty prefix, whether it is in $L$ depends on two bits: its first letter and its current last letter. Before reading anything we are in a separate start state.
2. **The DFA (5 states).** Start state $q_0$ (not accepting). On $a$ go to $A_=$, on $b$ go to $B_=$.
   - $A_=$ (first letter $a$, last letter $a$, accepting): $a\to A_=$, $b\to A_{\ne}$.
   - $A_{\ne}$ (first $a$, last $b$, rejecting): $a\to A_=$, $b\to A_{\ne}$.
   - $B_=$ (first $b$, last $b$, accepting): $b\to B_=$, $a\to B_{\ne}$.
   - $B_{\ne}$ (first $b$, last $a$, rejecting): $b\to B_=$, $a\to B_{\ne}$.
   Accepting states: $A_=$ and $B_=$. Every state has both moves, so no dead state is needed.
3. **Correctness.** By induction on the length, after reading a non-empty string $w$ the machine is in the state named by ($w$'s first letter, whether $w$'s last letter equals it). It accepts exactly when the last letter equals the first, which is membership in $L$; the empty string leaves it in the rejecting $q_0$.
4. **(a) Minimality.** Take one string reaching each state: $\varepsilon\ (q_0)$, $a\ (A_=)$, $ab\ (A_{\ne})$, $b\ (B_=)$, $ba\ (B_{\ne})$. Any two can be told apart by some suffix $z$ (exactly one of $xz$, $yz$ is in $L$):
   - an accepting state against a rejecting one: $z=\varepsilon$ separates $a$ or $b$ from $\varepsilon$, $ab$, $ba$;
   - $a$ against $b$: $z=a$ ($aa\in L$, $ba\notin L$);
   - $\varepsilon$ against $ab$: $z=b$ ($b\in L$, $abb\notin L$); $\varepsilon$ against $ba$: $z=a$ ($a\in L$, $baa\notin L$);
   - $ab$ against $ba$: $z=a$ ($aba\in L$, $baa\notin L$).
   So $L$ has at least $5$ Myhill-Nerode classes and every DFA for $L$ needs at least 5 states. **Our 5-state DFA is minimal.**
5. **(b)** Suppose $L'=\{a^mb^n: m\ne n\}$ were regular. Regular languages are closed under complement and intersection, and $a^*b^*$ is regular, so $\overline{L'}\cap a^*b^*$ would be regular.
6. But a string of $a^*b^*$ is some $a^mb^n$, and it lies outside $L'$ exactly when $m=n$. So $\overline{L'}\cap a^*b^*=\{a^nb^n:n\ge0\}$, which is not regular. This contradiction shows **$L'$ is not regular.**

```figure The minimal DFA for strings whose first and last letters agree. The top row remembers a first letter a, the bottom row a first letter b; double circles accept.
<svg viewBox="0 0 560 290" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Five-state DFA: start state q0, with an a-branch of two states and a b-branch of two states, each branch switching between an accepting and a rejecting state">
<rect width="560" height="290" fill="#f7f8fe"/>
<defs><marker id="c9a" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#1b2160"/></marker></defs>
<circle cx="80" cy="145" r="28" fill="#ffffff" stroke="#1b2160" stroke-width="2"/>
<text x="68" y="150" font-size="15" fill="#1b2160">q0</text>
<line x1="14" y1="145" x2="50" y2="145" stroke="#1b2160" stroke-width="1.6" marker-end="url(#c9a)"/>
<circle cx="250" cy="70" r="28" fill="#ffffff" stroke="#15803d" stroke-width="2"/><circle cx="250" cy="70" r="23" fill="none" stroke="#15803d" stroke-width="2"/>
<text x="236" y="75" font-size="15" fill="#15803d">A=</text>
<circle cx="450" cy="70" r="28" fill="#ffffff" stroke="#e8553a" stroke-width="2"/>
<text x="436" y="75" font-size="15" fill="#e8553a">A≠</text>
<circle cx="250" cy="220" r="28" fill="#ffffff" stroke="#15803d" stroke-width="2"/><circle cx="250" cy="220" r="23" fill="none" stroke="#15803d" stroke-width="2"/>
<text x="236" y="225" font-size="15" fill="#15803d">B=</text>
<circle cx="450" cy="220" r="28" fill="#ffffff" stroke="#e8553a" stroke-width="2"/>
<text x="436" y="225" font-size="15" fill="#e8553a">B≠</text>
<line x1="105" y1="132" x2="223" y2="80" stroke="#1b2160" stroke-width="1.6" marker-end="url(#c9a)"/>
<text x="150" y="96" font-size="14" fill="#1b2160">a</text>
<line x1="105" y1="158" x2="223" y2="210" stroke="#1b2160" stroke-width="1.6" marker-end="url(#c9a)"/>
<text x="150" y="206" font-size="14" fill="#1b2160">b</text>
<path d="M274,56 Q350,20 426,56" fill="none" stroke="#1b2160" stroke-width="1.6" marker-end="url(#c9a)"/>
<text x="344" y="30" font-size="14" fill="#1b2160">b</text>
<path d="M426,84 Q350,120 274,84" fill="none" stroke="#1b2160" stroke-width="1.6" marker-end="url(#c9a)"/>
<text x="344" y="120" font-size="14" fill="#1b2160">a</text>
<path d="M274,206 Q350,170 426,206" fill="none" stroke="#1b2160" stroke-width="1.6" marker-end="url(#c9a)"/>
<text x="344" y="180" font-size="14" fill="#1b2160">a</text>
<path d="M426,234 Q350,270 274,234" fill="none" stroke="#1b2160" stroke-width="1.6" marker-end="url(#c9a)"/>
<text x="344" y="270" font-size="14" fill="#1b2160">b</text>
<path d="M236,45 C220,5 280,5 264,45" fill="none" stroke="#1b2160" stroke-width="1.6" marker-end="url(#c9a)"/>
<text x="272" y="20" font-size="14" fill="#1b2160">a</text>
<path d="M475,60 C520,40 520,100 476,82" fill="none" stroke="#1b2160" stroke-width="1.6" marker-end="url(#c9a)"/>
<text x="514" y="75" font-size="14" fill="#1b2160">b</text>
<path d="M236,245 C220,285 280,285 264,245" fill="none" stroke="#1b2160" stroke-width="1.6" marker-end="url(#c9a)"/>
<text x="270" y="282" font-size="14" fill="#1b2160">b</text>
<path d="M475,210 C520,190 520,250 476,232" fill="none" stroke="#1b2160" stroke-width="1.6" marker-end="url(#c9a)"/>
<text x="514" y="225" font-size="14" fill="#1b2160">a</text>
</svg>
```

### Method 2: Minimise by the table-filling algorithm; (b) by the pumping lemma
1. **(a)** Start with two groups, accepting $\{A_=,B_=\}$ and rejecting $\{q_0,A_{\ne},B_{\ne}\}$. On input $a$, $A_=$ stays accepting but $B_=$ goes to rejecting $B_{\ne}$, so they split. On input $b$, $q_0$ goes to accepting $B_=$, $A_{\ne}$ to rejecting $A_{\ne}$, $B_{\ne}$ to accepting $B_=$: so $A_{\ne}$ splits off. On input $a$, $q_0\to A_=$ (accepting) but $B_{\ne}\to B_{\ne}$ (rejecting): they split too. Every state ends alone, so no two states can be merged.
2. **(b) Direct pumping.** Suppose $L'$ is regular with pumping length $p$. Take $w=a^{p}b^{p+p!}$, which is in $L'$. Pumping splits $w=xyz$ with $|xy|\le p$, so $y=a^k$ with $1\le k\le p$. Pumping up $i=1+p!/k$ times (an integer, since $k\mid p!$) gives $a^{p+p!}b^{p+p!}\notin L'$, a contradiction. The closure argument of Method 1 is shorter and is what the hint invites.

### Check it by computer
```python
from itertools import product
d = {('q0','a'):'A=', ('q0','b'):'B=', ('A=','a'):'A=', ('A=','b'):'A!', ('A!','a'):'A=', ('A!','b'):'A!',
     ('B=','b'):'B=', ('B=','a'):'B!', ('B!','b'):'B=', ('B!','a'):'B!'}
acc = {'A=', 'B='}
def run(w):
    q = 'q0'
    for c in w: q = d[(q, c)]
    return q in acc
inL = lambda w: len(w) > 0 and w[0] == w[-1]
words = [''.join(t) for n in range(9) for t in product('ab', repeat=n)]
assert all(run(w) == inL(w) for w in words)
reps = ['', 'a', 'ab', 'b', 'ba']
sep = all(any(inL(x + z) != inL(y + z) for z in words[:31]) for i, x in enumerate(reps) for y in reps[i+1:])
print("DFA correct on all words up to length 8; the 5 strings are pairwise distinguishable:", sep)
```

### Sources
- [Lesson: Finite automata](/lessons/finite-automata)
- [Lesson: Pumping lemma and closure properties](/lessons/pumping-lemma-and-closure)
- [Myhill-Nerode theorem](https://en.wikipedia.org/wiki/Myhill%E2%80%93Nerode_theorem)

## C10 | long | Operating systems · counting processes created by fork | - | m=16 part=CS
A C program is run for different values of N:
```c
int main() {
    for (int i = 1; i <= N; i++) {
        fprintf(stderr, "OPERATING\n");
        fork();
        fork();
    }
    fprintf(stderr, "SYSTEMS\n");
    return 0;
}
```
Every call to fork() succeeds.

(a) How many times are OPERATING and SYSTEMS printed when (i) $N=1$, (ii) $N=2$? (2 + 4 marks)

(b) For general N, let $I_N$ and $J_N$ be the numbers of times OPERATING and SYSTEMS are printed. Derive recurrence relations for $I_N$ and $J_N$ (10 marks).

### Method 1: Shortcut, two forks per pass multiply the processes by four
1. **One pass of the loop.** A process at the top of the loop body prints OPERATING once. The first fork makes 2 processes, and each of them runs the second fork, making 4. All 4 continue with the same value of i.
2. **Processes per pass.** So the number of processes alive at the top of pass $i$ is $4^{i-1}$, and pass $i$ prints OPERATING $4^{i-1}$ times. After the last pass there are $4^N$ processes, each of which prints SYSTEMS once.
3. **(a)(i) $N=1$:** OPERATING once, SYSTEMS $4$ times. **(a)(ii) $N=2$:** OPERATING $1+4=5$ times, SYSTEMS $16$ times.
4. **(b) Recurrences.** Look at the first pass of a run with $N$ passes: the original process prints OPERATING once and becomes 4 processes, each of which now behaves exactly like a fresh run with $N-1$ passes left (same code, loop counter one step on). Hence
$$I_N=4I_{N-1}+1,\quad I_0=0;\qquad J_N=4J_{N-1},\quad J_0=1 .$$
5. **Closed forms.** $J_N=4^N$ and $I_N=1+4+\cdots+4^{N-1}=\dfrac{4^N-1}{3}$. Check: $I_1=1$, $I_2=5$, $I_3=21$; $J_1=4$, $J_2=16$, $J_3=64$.
6. **Why stderr matters.** stderr is unbuffered, so each message is written at once, before the forks. Had the program used printf to a buffered stdout (for example redirected to a file), the unflushed OPERATING text would be copied into every child's buffer and printed many more times; the count above depends on the unbuffered stream.

### Method 2: Count from the last pass backwards
1. Let $P_i=4^{i-1}$ be the number of processes entering pass $i$. Then $I_N=\sum_{i=1}^{N}P_i$, which gives the equivalent recurrence $I_N=I_{N-1}+4^{N-1}$ (the new last pass adds $4^{N-1}$ prints).
2. Both recurrences describe the same numbers: from $I_N=4I_{N-1}+1$ and the closed form, $I_N-I_{N-1}=3I_{N-1}+1=4^{N-1}$.
3. Also $J_N=P_{N+1}=4^N$, and the total number of processes ever created is $J_N-1=4^N-1=3I_N$: each print of OPERATING is followed by exactly three new processes.

### Check it by computer
```python
def run(passes_left):                         # one process with this many passes left; returns (OPERATING, SYSTEMS)
    if passes_left == 0: return 0, 1
    op, sy = run(passes_left - 1)
    return 1 + 4 * op, 4 * sy                 # prints once, then 4 copies continue
for N in range(1, 6):
    I, J = run(N)
    print(N, I, J, I == (4**N - 1) // 3, J == 4**N)
```

### Sources
- [Lesson: Processes and threads](/lessons/processes-and-threads)
- [Lesson: Counting and recurrences](/lessons/counting-and-recurrences)
- [fork (system call)](https://en.wikipedia.org/wiki/Fork_(system_call))

## C11 | long | Computer networks · stop-and-wait and sliding window throughput | - | m=16 part=CS
Node X sends data packets to node Y. The link from X to Y has bandwidth $B_{XY}=5000$ bytes/s and propagation delay $P_{XY}=100$ ms; the link from Y to X has $B_{YX}=9500$ bytes/s and $P_{YX}=40$ ms. Data packets are $S_D=500$ bytes and acknowledgements $S_A=95$ bytes (ignore headers). Nothing is lost and there is no queuing delay.

(a) Find the throughput (bytes/s) X achieves with stop-and-wait (4 marks).

(b) X uses a sliding window protocol instead.

(i) Find the window size $W$ (in data packets) X needs to send at the maximum possible rate, and the actual rate $T_{\max}$ it then achieves (4 + 2 marks).

(ii) If $B_{YX}$ drops to 125 bytes/s with everything else unchanged, can X still achieve $T_{\max}$? If so, give the new $W$; if not, give the new limit on the rate (4 + 2 marks).

### Method 1: Shortcut, one packet per round trip, then fill the pipe, then check the return link
1. **(a) Cycle time.** Sending a data packet takes $500/5000=0.1$ s; it arrives $0.1$ s later; the ack takes $95/9500=0.01$ s to send and $0.04$ s to travel back. Cycle $=0.1+0.1+0.01+0.04=0.25$ s for $500$ bytes. **Throughput $=500/0.25=2000$ bytes/s.**
2. **(b)(i) Maximum rate.** X can never send faster than its own link, $5000$ bytes/s. To keep the link busy, X must still have window left when the first ack returns: $W\times0.1\ \text{s}\ge0.25$ s, so $W\ge2.5$. **$W=3$ packets.**
3. With $W=3$, three packets ($0.3$ s of sending) cover the $0.25$ s cycle, so the link is never idle and **$T_{\max}=5000$ bytes/s** (a window of 3 would allow $3\times500/0.25=6000$ bytes/s, but the link caps it at $5000$).
4. **(b)(ii) The slow return link.** Each ack now takes $95/125=0.76$ s to send, so Y can return at most $1/0.76\approx1.316$ acks per second. At $5000$ bytes/s X would send $10$ packets a second and need $10$ acks a second back.
5. In the long run X cannot have more than $W$ unacknowledged packets, so its sending rate equals the rate at which acks come back, whatever $W$ is. That rate is at most $125/95$ acks/s. **So no, $T_{\max}$ cannot be reached; the new limit is $500\times\tfrac{125}{95}\approx658$ bytes/s** (exactly $657.9$ bytes/s).
6. **Trap.** Recomputing the cycle as $0.1+0.1+0.76+0.04=1$ s and answering $W=10$ ignores that the acks, each taking $0.76$ s, cannot all be sent in time: they would pile up at Y. The "no queuing" assumption cannot rescue it, because the return link simply does not have the capacity.

### Method 2: Bandwidth-delay view and a simulation
1. Throughput with window $W$ is $\min\left(\dfrac{W S_D}{\text{cycle}},\ B_{XY},\ \dfrac{S_D}{S_A}B_{YX}\right)$, the last term being the data rate that the ack stream can support (one ack per data packet).
2. Original numbers: $\min(2000W,\ 5000,\ \tfrac{500}{95}\cdot9500=50000)$. With $W=1$ this is $2000$; $W=3$ reaches $5000$.
3. With $B_{YX}=125$: the third term is $\tfrac{500}{95}\cdot125\approx657.9$, below $5000$, so it is the bottleneck for every window size. A simulation of the two links (below) confirms the rates.

### Check it by computer
```python
import heapq
def rate(W, Byx, Bxy=5000, Pxy=0.1, Pyx=0.04, SD=500, SA=95, T=4000.0):
    tx, rx, sent, acked, acks = 0.0, 0.0, 0, 0, []
    while True:
        while acks and acks[0] <= tx: heapq.heappop(acks); acked += 1
        if sent - acked >= W: tx = max(tx, heapq.heappop(acks)); acked += 1; continue
        end = tx + SD / Bxy
        if end > T: return sent * SD / T
        tx, sent = end, sent + 1
        rx = max(end + Pxy, rx) + SA / Byx        # ack leaves Y when the return link is free
        heapq.heappush(acks, rx + Pyx)
print([round(rate(W, 9500)) for W in (1, 2, 3, 10)])     # [2000, 4000, 5000, 5000]
print([round(rate(W, 125)) for W in (1, 3, 10, 20)])     # about 658 for any window above 1 (500 for W = 1)
print(round(500 * 125 / 95, 1))                          # 657.9
```

### Sources
- [Lesson: Data link layer](/lessons/data-link-layer)
- [Lesson: Computer networks](/lessons/computer-networks)
- [Sliding window protocol](https://en.wikipedia.org/wiki/Sliding_window_protocol)

## N1 | long | Programming · Euclid by subtraction and automorphic numbers | - | m=20 part=Non-CS
(a) A function takes two positive integers:
```c
int job(int x, int y) {
    if (x == y) return x;
    else if (x > y) return job(x - y, y);
    else return job(x, y - x);
}
```
What is job(18, 24)? Mathematically, what does job(x, y) compute for positive integers x and y? (5 + 6 marks)

(b) A positive integer is *automorphic* if its square ends in the number itself: $25$ is automorphic since $25^2=625$, while $16$ is not since $16^2=256$. Fill in the three blanks so that the function below decides whether x is automorphic; here `a / b` is the integer quotient and `a % b` the remainder (9 marks).
```text
boolean isAutomorphic(int x) {
    int a := ______;
    int c := x;
    while (c > 0) {
        a := a * 10;
        c := c / ______;
    }
    if ((x*x) % a == ______) return TRUE;
    else return FALSE;
}
```

### Method 1: Shortcut, subtracting the smaller number keeps the gcd; strip digits to build a power of ten
1. **(a) Trace.** job(18, 24) → job(18, 6) → job(12, 6) → job(6, 6) → $6$. **job(18, 24) = 6.**
2. **What it computes: $\gcd(x,y)$.** Any common divisor $d$ of $x$ and $y$ divides $x-y$, and any common divisor of $x-y$ and $y$ divides $x=(x-y)+y$. So $(x,y)$ and $(x-y,y)$ have the same common divisors and the same gcd; the same holds for $(x,y-x)$.
3. **It stops.** Both arguments stay positive (we subtract the smaller from the strictly larger) and their sum drops by at least $1$ each call, so the recursion ends, and it ends only when $x=y$. Then $\gcd(x,x)=x$ is returned. By step 2 this equals the gcd of the original pair. **job(x, y) $=\gcd(x,y)$**, Euclid's algorithm with subtraction in place of division.
4. **(b) Blanks.** The loop must make $a=10^d$, where $d$ is the number of digits of $x$; then "the square ends in $x$" is exactly $x^2\bmod 10^d=x$. So:
   - first blank: `1` (start $a$ at $10^0$);
   - second blank: `10` (strip one digit of $c$ per pass, so the loop runs $d$ times and $a$ picks up one factor of $10$ per digit);
   - third blank: `x`.
5. **Check on the examples.** $x=25$: the loop runs twice, $a=100$, $625\bmod100=25=x$: TRUE. $x=16$: $a=100$, $256\bmod100=56\ne16$: FALSE. $x=6$: $a=10$, $36\bmod10=6$: TRUE (so $1,5,6,25,76,376,625,\dots$ are automorphic).
6. **A caution worth writing down.** With a 32-bit `int`, `x*x` overflows once $x>46340$; a careful answer computes the square in a 64-bit type (long long in C), or tests $x(x-1)\equiv0\pmod a$ using modular multiplication. **Answer: job computes $\gcd(x,y)$ and job(18, 24) = 6; the blanks are `1`, `10`, `x`.**

### Method 2: The division form, and why automorphic numbers end in 0, 1, 5 or 6
1. Replacing repeated subtraction by the remainder gives the usual Euclid: $\gcd(x,y)=\gcd(y,x\bmod y)$. The subtraction version can be very slow (job(1, 10^9) takes $10^9-1$ steps), while the remainder version needs $O(\log\min(x,y))$ steps.
2. Automorphic means $10^d\mid x^2-x=x(x-1)$. As $x$ and $x-1$ are coprime, the factors $2^d$ and $5^d$ must each go wholly into one of them. That is why, apart from $1$, the automorphic numbers come in two families ending in $5$ ($5,25,625,\dots$) and in $6$ ($6,76,376,\dots$); this gives a quick way to test the filled-in code.

### Check it by computer
```python
def job(x, y):
    while x != y:
        if x > y: x -= y
        else: y -= x
    return x
from math import gcd
print(job(18, 24))                                                      # 6
assert all(job(x, y) == gcd(x, y) for x in range(1, 120) for y in range(1, 120))
def is_automorphic(x):
    a, c = 1, x
    while c > 0:
        a, c = a * 10, c // 10
    return (x * x) % a == x
print([x for x in range(1, 100000) if is_automorphic(x)])              # [1, 5, 6, 25, 76, 376, 625, 9376]
```

### Sources
- [Lesson: C programming and recursion](/lessons/c-programming-and-recursion)
- [Lesson: Number theory and congruences](/lessons/number-theory-congruences)
- [Automorphic number](https://en.wikipedia.org/wiki/Automorphic_number)

## N4 | long | Linear algebra · nilpotent matrices and involutions | - | m=16 part=Non-CS
(a) $A$ is an $n\times n$ matrix with $A^3=0$. Show that $I-A$ is invertible (8 marks).

(b) $V$ is an $n$-dimensional real vector space and $F:V\to V$ is linear with $F\circ F=I$. Prove that $V=\operatorname{Im}(I+F)\oplus\operatorname{Im}(I-F)$, a direct sum of the two images (8 marks).

### Method 1: Shortcut, the geometric series stops, and $v=\tfrac12(v+Fv)+\tfrac12(v-Fv)$
1. **(a)** Multiply out: $(I-A)(I+A+A^2)=I+A+A^2-A-A^2-A^3=I-A^3=I$. In the same way $(I+A+A^2)(I-A)=I$.
2. So $I-A$ has the two-sided inverse $I+A+A^2$. **Part (a) proved.** (This is the series $1/(1-a)=1+a+a^2+\cdots$, which stops because $A^3=0$.)
3. **(b) The two images span $V$.** For any $v\in V$,
$$v=\tfrac12(I+F)v+\tfrac12(I-F)v=(I+F)\!\left(\tfrac v2\right)+(I-F)\!\left(\tfrac v2\right),$$
so $v\in\operatorname{Im}(I+F)+\operatorname{Im}(I-F)$.
4. **The images meet only in $0$.** If $w=(I+F)u$, then $Fw=Fu+F^2u=Fu+u=w$. If $w=(I-F)u'$, then $Fw=Fu'-F^2u'=Fu'-u'=-w$.
5. So a vector $w$ in both images has $w=Fw=-w$, hence $2w=0$ and $w=0$ (we are over $\mathbb R$, where $2\ne0$).
6. A sum of two subspaces that covers $V$ and meets only in $0$ is a direct sum. **Part (b) proved:** $V=\operatorname{Im}(I+F)\oplus\operatorname{Im}(I-F)$, the $+1$ and $-1$ eigenspaces of $F$.

### Method 2: (a) by eigenvalues; (b) by a dimension count
1. **(a)** If $(I-A)v=0$ then $Av=v$, so $v=A^3v=0$. Thus $I-A$ has trivial kernel and, being square, is invertible. (Equivalently, every eigenvalue $\lambda$ of $A$ satisfies $\lambda^3=0$, so $1$ is not an eigenvalue.)
2. **(b)** $(I-F)(I+F)=I-F^2=0$, so $\operatorname{Im}(I+F)\subseteq\ker(I-F)$. By rank-nullity, $\dim\operatorname{Im}(I+F)+\dim\operatorname{Im}(I-F)\le\dim\ker(I-F)+\dim\operatorname{Im}(I-F)=n$.
3. Step 3 of Method 1 shows the sum of the images is all of $V$, so the dimensions add to at least $n$. Hence they add to exactly $n$, and a sum of subspaces whose dimensions add up to the dimension of the sum is direct.

### Check it by computer
```python
import numpy as np
rng = np.random.default_rng(0)
N = np.triu(rng.integers(-5, 6, (3, 3)), 1).astype(float)       # strictly upper triangular: N^3 = 0
I = np.eye(3)
print(np.allclose(np.linalg.matrix_power(N, 3), 0), np.allclose((I - N) @ (I + N + N @ N), I))
P = rng.normal(size=(5, 5)); D = np.diag([1, 1, -1, 1, -1.0])
F = P @ D @ np.linalg.inv(P)                                      # a random involution: F @ F = I
U, W = np.eye(5) + F, np.eye(5) - F
r1, r2 = np.linalg.matrix_rank(U), np.linalg.matrix_rank(W)
print(np.allclose(F @ F, np.eye(5)), r1, r2, np.linalg.matrix_rank(np.hstack([U, W])))   # ranks 3, 2 and 5 together
```

### Sources
- [Lesson: Vector spaces, basis and rank](/lessons/vector-spaces-basis-rank)
- [Lesson: Eigenvalues and eigenvectors](/lessons/eigenvalues-eigenvectors)
- [Involution (mathematics)](https://en.wikipedia.org/wiki/Involution_(mathematics))

## N5 | long | Calculus · the exponential functional equation | - | m=16 part=Non-CS
$f:\mathbb R\to(0,\infty)$ satisfies $f(x+y)=f(x)f(y)$ for all real $x,y$.

(a) Prove that if $f$ is continuous at $0$, then $f$ is continuous at every real $x$ (6 marks).

(b) Prove or disprove: if $f$ is differentiable at $0$, then $f$ is differentiable at every real $x$ (6 marks).

(c) Find all such $f$ that are differentiable everywhere (4 marks).

### Method 1: Shortcut, $f(x+h)-f(x)=f(x)\,(f(h)-1)$
1. **$f(0)=1$.** Put $x=y=0$: $f(0)=f(0)^2$. Since $f(0)>0$, $f(0)=1$.
2. **(a)** For any $x$ and $h$, $f(x+h)-f(x)=f(x)f(h)-f(x)=f(x)\big(f(h)-1\big)$. Continuity at $0$ means $f(h)\to f(0)=1$ as $h\to0$, so the right side tends to $f(x)\cdot0=0$. Hence $f(x+h)\to f(x)$: **$f$ is continuous at every $x$.**
3. **(b) True.** Dividing the same identity by $h$:
$$\frac{f(x+h)-f(x)}h=f(x)\cdot\frac{f(h)-f(0)}{h}\ \longrightarrow\ f(x)\,f'(0)\quad(h\to0).$$
So $f'(x)$ exists for every $x$ and $f'(x)=f'(0)f(x)$. **The statement is true.**
4. **(c)** Let $c=f'(0)$ and $g(x)=f(x)e^{-cx}$. Then $g'(x)=f'(x)e^{-cx}-cf(x)e^{-cx}=(cf(x)-cf(x))e^{-cx}=0$, so $g$ is constant, equal to $g(0)=1$.
5. Hence $f(x)=e^{cx}$. Conversely every $e^{cx}$ is positive, differentiable and satisfies $e^{c(x+y)}=e^{cx}e^{cy}$.
6. **Answer: (a) proved, (b) true, with $f'(x)=f'(0)f(x)$; (c) $f(x)=e^{cx}$ for a real constant $c$**, equivalently $f(x)=a^x$ with $a=e^c>0$ ($c=0$ gives $f\equiv1$).

### Method 2: (c) through logarithms and Cauchy's equation
1. Because $f>0$, $\varphi(x)=\ln f(x)$ is defined, and it satisfies $\varphi(x+y)=\varphi(x)+\varphi(y)$ (Cauchy's equation).
2. From it, $\varphi(nx)=n\varphi(x)$ for integers $n$, then $\varphi(q)=q\varphi(1)$ for rationals $q$. Continuity (which follows from differentiability) extends this to all reals: $\varphi(x)=cx$ with $c=\varphi(1)$, so $f(x)=e^{cx}$.
3. The positivity condition matters: it gives $f(0)=1$ directly and lets us take logarithms. Without continuity at some point there are wild, non-measurable solutions of Cauchy's equation; (a) shows that continuity at a single point already rules them out.

### Check it by computer
```python
import sympy as sp
x, y, h, c = sp.symbols('x y h c', real=True)
f = lambda t: sp.exp(c * t)
print(sp.simplify(f(x + y) - f(x) * f(y)))                              # 0
print(sp.limit((f(x + h) - f(x)) / h, h, 0), sp.diff(f(x), x))         # c*exp(c*x) twice, i.e. f'(0) f(x)
```

### Sources
- [Lesson: Limits, continuity and differentiability](/lessons/limits-continuity-differentiability)
- [Lesson: Differential equations](/lessons/differential-equations)
- [Cauchy's functional equation](https://en.wikipedia.org/wiki/Cauchy%27s_functional_equation)

## N6 | long | Probability · reliability of a bridge network | - | m=16 part=Non-CS
A map shows routes joining places $A,B,C,D$. On each route are bridges, each open with probability $p$ and closed with probability $1-p$, independently; a closed bridge closes its stretch of road. The layout (redrawn below): an upper road runs $A\to W_1\to C\to W_2\to B$ and a lower road $A\to W_3\to D\to W_4\to B$, and a cross road joins $C$ and $D$ through $W_5$. Each $W_i$ is a diamond of five bridges: between its two end points the roads go over the top corner or the bottom corner (two bridges each way), and a fifth bridge joins the top and bottom corners. For $W_5$ the end points are $C$ and $D$.

(a) Find the probability that there is an open route from $A$ to $C$ that does not pass through $D$ (8 marks).

(b) Find the probability that there is an open route from $A$ to $B$ (8 marks).

```figure Left: the layout, five identical blocks W1 to W5 arranged as a bridge between A and B. Right: each block is itself a diamond of five bridges (circles), each open with probability p.
<svg viewBox="0 0 560 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="A network from A to B with an upper road through block W1, junction C and block W2, a lower road through W3, junction D and W4, and a block W5 joining C and D; an inset shows one block as a Wheatstone bridge of five bridges">
<rect width="560" height="280" fill="#f7f8fe"/>
<g stroke="#1b2160" stroke-width="2" fill="none">
<line x1="22" y1="140" x2="45" y2="140"/><line x1="45" y1="60" x2="45" y2="220"/>
<line x1="45" y1="60" x2="70" y2="60"/><line x1="130" y1="60" x2="230" y2="60"/><line x1="290" y1="60" x2="320" y2="60"/>
<line x1="45" y1="220" x2="70" y2="220"/><line x1="130" y1="220" x2="230" y2="220"/><line x1="290" y1="220" x2="320" y2="220"/>
<line x1="320" y1="60" x2="320" y2="220"/><line x1="320" y1="140" x2="343" y2="140"/>
<line x1="180" y1="60" x2="180" y2="115"/><line x1="180" y1="165" x2="180" y2="220"/>
</g>
<rect x="70" y="45" width="60" height="30" rx="5" fill="#ffffff" stroke="#2a3bd1" stroke-width="2"/><text x="88" y="65" font-size="14" fill="#2a3bd1">W1</text>
<rect x="230" y="45" width="60" height="30" rx="5" fill="#ffffff" stroke="#2a3bd1" stroke-width="2"/><text x="248" y="65" font-size="14" fill="#2a3bd1">W2</text>
<rect x="70" y="205" width="60" height="30" rx="5" fill="#ffffff" stroke="#2a3bd1" stroke-width="2"/><text x="88" y="225" font-size="14" fill="#2a3bd1">W3</text>
<rect x="230" y="205" width="60" height="30" rx="5" fill="#ffffff" stroke="#2a3bd1" stroke-width="2"/><text x="248" y="225" font-size="14" fill="#2a3bd1">W4</text>
<rect x="155" y="115" width="50" height="50" rx="5" fill="#ffffff" stroke="#e8553a" stroke-width="2"/><text x="167" y="145" font-size="14" fill="#e8553a">W5</text>
<circle cx="22" cy="140" r="4" fill="#1b2160"/><circle cx="343" cy="140" r="4" fill="#1b2160"/>
<circle cx="180" cy="60" r="4" fill="#1b2160"/><circle cx="180" cy="220" r="4" fill="#1b2160"/>
<text x="14" y="164" font-size="15" fill="#1b2160">A</text><text x="338" y="164" font-size="15" fill="#1b2160">B</text>
<text x="174" y="44" font-size="15" fill="#1b2160">C</text><text x="174" y="250" font-size="15" fill="#1b2160">D</text>
<g stroke="#1b2160" stroke-width="1.6" fill="none">
<line x1="390" y1="140" x2="465" y2="80"/><line x1="465" y1="80" x2="540" y2="140"/>
<line x1="390" y1="140" x2="465" y2="200"/><line x1="465" y1="200" x2="540" y2="140"/>
<line x1="465" y1="80" x2="465" y2="200"/>
</g>
<g fill="#ffffff" stroke="#15803d" stroke-width="1.6">
<circle cx="427" cy="110" r="11"/><circle cx="503" cy="110" r="11"/><circle cx="427" cy="170" r="11"/><circle cx="503" cy="170" r="11"/><circle cx="465" cy="140" r="11"/>
</g>
<g font-size="13" fill="#15803d"><text x="423" y="115">p</text><text x="499" y="115">p</text><text x="423" y="175">p</text><text x="499" y="175">p</text><text x="461" y="145">p</text></g>
<circle cx="390" cy="140" r="4" fill="#1b2160"/><circle cx="540" cy="140" r="4" fill="#1b2160"/>
<text x="372" y="40" font-size="13" fill="#1b2160">one block W, between</text>
<text x="372" y="58" font-size="13" fill="#1b2160">its two end points</text>
</svg>
```

### Method 1: Shortcut, one diamond has reliability $2p^2+2p^3-5p^4+2p^5$, and the whole map is the same diamond again
1. **One diamond.** Call the bridges $e_1$ (left end to top), $e_2$ (top to right end), $e_3$ (left end to bottom), $e_4$ (bottom to right end) and $e_5$ (top to bottom). Condition on the middle bridge $e_5$.
2. If $e_5$ is open, top and bottom merge: we need ($e_1$ or $e_3$) and ($e_2$ or $e_4$), probability $\big(1-(1-p)^2\big)^2$. If $e_5$ is closed, we need the top path $e_1e_2$ or the bottom path $e_3e_4$, probability $1-(1-p^2)^2$.
3. So the probability that a diamond lets us through is
$$r=p\big(2p-p^2\big)^2+(1-p)\big(2p^2-p^4\big)=2p^2+2p^3-5p^4+2p^5 .$$
4. **(a)** An open route from $A$ to $C$ avoiding $D$ cannot use the lower road or the cross road (both pass $D$), and reaching $C$ from the $B$ side would already pass through $C$ first. So it must go straight through $W_1$, whose bridges are used by no other part of the route. **(a) Answer: $r=2p^2+2p^3-5p^4+2p^5$.**
5. **(b)** The five diamonds are independent, and each behaves like a single "super-bridge" that is open with probability $r$. They are arranged in exactly the diamond pattern: $W_1,W_2$ on top, $W_3,W_4$ below, $W_5$ across. So the same formula applies with $r$ in place of $p$:
$$P(A\leftrightarrow B)=2r^2+2r^3-5r^4+2r^5,\qquad r=2p^2+2p^3-5p^4+2p^5 .$$
6. **(b) Answer: $2r^2+2r^3-5r^4+2r^5$ with $r$ from part (a)**, a polynomial of degree $25$ in $p$. Checks: it is $0$ at $p=0$, $1$ at $p=1$, and exactly $\tfrac12$ at $p=\tfrac12$ (the bridge network is self-dual); at $p=0.7$ it is about $0.913$.

### Method 2: The diamond formula by inclusion-exclusion over its four paths
1. A diamond has four minimal routes: $e_1e_2$, $e_3e_4$, $e_1e_5e_4$, $e_3e_5e_2$. Inclusion-exclusion over the events "this route is open" gives $r=2p^2+2p^3-5p^4+2p^5$. The singles contribute $2p^2+2p^3$; the six pairs need $4,4,4,4,4,5$ bridges, contributing $-(5p^4+p^5)$; the four triples each need all five bridges, $+4p^5$; the quadruple, $-p^5$. Total $2p^2+2p^3-5p^4+2p^5$.
2. The answer in (b) is then a composition, not a new calculation: because the blocks share no bridges, a block's internal state matters only through whether it connects its two ends.

### Check it by computer
```python
import itertools, random
def connected(edges, s, t, avoid=None):
    adj = {}
    for u, v in edges: adj.setdefault(u, []).append(v); adj.setdefault(v, []).append(u)
    seen, st = {s}, [s]
    while st:
        x = st.pop()
        for y in adj.get(x, []):
            if y not in seen and y != avoid: seen.add(y); st.append(y)
    return t in seen
r = lambda p: 2*p**2 + 2*p**3 - 5*p**4 + 2*p**5
E = []
for k, (u, v) in {'1': 'AC', '2': 'CB', '3': 'AD', '4': 'DB', '5': 'CD'}.items():
    t, b = 't' + k, 'b' + k
    E += [(u, t), (t, v), (u, b), (b, v), (t, b)]             # the 25 bridges
random.seed(7); p, n = 0.7, 40000
sa = sb = 0
for _ in range(n):
    op = [e for e in E if random.random() < p]
    sa += connected(op, 'A', 'C', avoid='D'); sb += connected(op, 'A', 'B')
print(round(sa / n, 3), round(r(p), 3))                       # (a): simulation vs formula
print(round(sb / n, 3), round(r(r(p)), 3), r(r(0.5)))         # (b): simulation vs formula; exactly 0.5 at p = 1/2
```

### Sources
- [Lesson: Conditional probability and Bayes](/lessons/conditional-probability-bayes)
- [Lesson: Graph theory](/lessons/graph-theory)
- [Inclusion-exclusion principle](https://en.wikipedia.org/wiki/Inclusion%E2%80%93exclusion_principle)

## N8 | long | Polynomials · irreducibility of (x−1)(x−2)…(x−n) − 1 | - | m=16 part=Non-CS
Let $n\ge1$ and $p(x)=(x-1)(x-2)\cdots(x-n)-1$. Suppose $p(x)=f(x)g(x)$, where $f$ and $g$ are polynomials with integer coefficients.

(a) Show that $f(k)=-g(k)$ for $k=1,2,\dots,n$ (2 marks).

(b) Show that either $f(x)=-g(x)$ for all real $x$, or one of $f,g$ is a constant polynomial (8 marks).

(c) Hence prove that $p$ cannot be written as a product of two non-constant polynomials with integer coefficients (6 marks).

### Method 1: Shortcut, $f+g$ has $n$ roots but degree below $n$; then compare leading signs
1. **(a)** For $k\in\{1,\dots,n\}$ the product vanishes, so $f(k)g(k)=p(k)=-1$. Both $f(k)$ and $g(k)$ are integers (integer coefficients, integer input), and the only integer pairs with product $-1$ are $(1,-1)$ and $(-1,1)$. Either way $f(k)=-g(k)$. **Part (a) proved.**
2. **(b)** Let $h=f+g$, a polynomial with integer coefficients. By (a), $h(1)=h(2)=\cdots=h(n)=0$: $h$ has at least $n$ distinct roots.
3. Suppose neither $f$ nor $g$ is constant. Degrees add under multiplication, so $\deg f+\deg g=\deg p=n$ with both at least $1$; hence each is at most $n-1$, and so is $\deg h$ unless $h$ is the zero polynomial.
4. A non-zero polynomial of degree at most $n-1$ has at most $n-1$ roots. $h$ has $n$, so $h=0$, that is $f(x)=-g(x)$ for all $x$. **Part (b) proved.**
5. **(c)** Suppose $p=fg$ with $f,g$ both non-constant. By (b), $g=-f$, so $p=-f^2$. If $f$ has leading coefficient $c\ne0$, then $-f^2$ has leading coefficient $-c^2<0$.
6. But $p$ is monic: its leading coefficient is $+1$. This contradiction shows **no such factorisation exists**: $p$ is irreducible over the integers (apart from the trivial factorisations $p=(\pm1)(\pm p)$).

### Method 2: Why each hypothesis is needed
1. **The "$-1$" matters.** With $+1$ instead, the argument of step 5 breaks: $(x-1)(x-2)+1=x^2-3x+3$ is still irreducible, but $(x-1)(x-2)(x-3)(x-4)+1=(x^2-5x+5)^2$ factors. Indeed there $f=g$ instead of $f=-g$, and $+f^2$ has a positive leading coefficient, so no contradiction arises.
2. **Integer coefficients matter.** Over the reals every polynomial of degree at least $3$ factors, so (a) genuinely uses that $f(k),g(k)$ are integers.
3. **Distinct roots matter.** The roots $1,\dots,n$ are $n$ different numbers, which is what lets a degree count force $h=0$. This is the classic argument (often credited to Schur) for such polynomials.

### Check it by computer
```python
import sympy as sp
x = sp.symbols('x')
for n in range(1, 13):
    p = sp.prod([x - k for k in range(1, n + 1)]) - 1
    factors = sp.factor_list(p)[1]
    assert len(factors) == 1 and factors[0][1] == 1          # a single irreducible factor
print("irreducible over the integers for n = 1..12")
print(sp.factor(sp.prod([x - k for k in range(1, 5)]) + 1))    # the +1 version factors: (x**2 - 5*x + 5)**2
```

### Sources
- [Lesson: Polynomials and inequalities](/lessons/polynomials-inequalities)
- [Lesson: Rings, ideals and fields](/lessons/rings-ideals-fields)
- [Irreducible polynomial](https://en.wikipedia.org/wiki/Irreducible_polynomial)

## N11 | long | Circuits · RC charging followed by an RLC discharge | - | m=16 part=Non-CS
In the circuit, a $10$ V battery in series with $R_1=16\,\Omega$ goes to contact 1 of a switch S. The switch's common terminal goes to the top of a capacitor $C=\tfrac18$ F whose other plate is on the common return wire. Contact 2 leads through an inductor $L=16$ H and then a resistor $R_2=16\,\Omega$ back to the return wire. S has been at position 2, is moved to 1 at $t=0$ s, and back to 2 at $t=2$ s. Find the voltage across $R_2$ for $t>2$ s, in terms of sines, cosines and exponentials.

```figure The circuit redrawn. With S at 1 the capacitor charges from the battery through R1; with S at 2 it discharges through L and R2.
<svg viewBox="0 0 560 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Battery and R1 on the left feeding switch contact 1; the switch common goes to capacitor C; contact 2 feeds inductor L and resistor R2 on the right; all return along the bottom wire">
<rect width="560" height="240" fill="#f7f8fe"/>
<g stroke="#1b2160" stroke-width="2" fill="none">
<line x1="40" y1="200" x2="500" y2="200"/>
<line x1="40" y1="200" x2="40" y2="142"/><line x1="40" y1="122" x2="40" y2="60"/>
<line x1="22" y1="122" x2="58" y2="122"/><line x1="30" y1="142" x2="50" y2="142"/>
<line x1="40" y1="60" x2="90" y2="60"/>
<polyline points="90,60 97,48 111,72 125,48 139,72 153,48 167,72 174,60"/>
<line x1="174" y1="60" x2="230" y2="60"/>
<line x1="280" y1="95" x2="318" y2="62"/>
<line x1="280" y1="95" x2="280" y2="140"/><line x1="262" y1="140" x2="298" y2="140"/><line x1="262" y1="152" x2="298" y2="152"/><line x1="280" y1="152" x2="280" y2="200"/>
<line x1="322" y1="60" x2="360" y2="60"/>
<path d="M360,60 a10,10 0 0 1 20,0 a10,10 0 0 1 20,0 a10,10 0 0 1 20,0 a10,10 0 0 1 20,0"/>
<line x1="440" y1="60" x2="500" y2="60"/><line x1="500" y1="60" x2="500" y2="95"/>
<polyline points="500,95 488,102 512,116 488,130 512,144 488,158 500,165"/>
<line x1="500" y1="165" x2="500" y2="200"/>
</g>
<line x1="280" y1="95" x2="232" y2="62" stroke="#64748b" stroke-width="1.5" stroke-dasharray="4 3"/>
<circle cx="232" cy="60" r="4" fill="#1b2160"/><circle cx="320" cy="60" r="4" fill="#1b2160"/><circle cx="280" cy="95" r="4" fill="#1b2160"/>
<text x="226" y="48" font-size="14" fill="#1b2160">1</text><text x="316" y="48" font-size="14" fill="#1b2160">2</text><text x="290" y="100" font-size="14" fill="#1b2160">S</text>
<text x="60" y="136" font-size="14" fill="#1b2160">10 V</text><text x="14" y="116" font-size="14" fill="#1b2160">+</text>
<text x="104" y="38" font-size="14" fill="#2a3bd1">R1 = 16 Ω</text>
<text x="306" y="152" font-size="14" fill="#2a3bd1">C = 1/8 F</text>
<text x="368" y="38" font-size="14" fill="#2a3bd1">L = 16 H</text>
<text x="420" y="134" font-size="14" fill="#2a3bd1">R2 = 16 Ω</text>
</svg>
```

### Method 1: Shortcut, charge for one time constant, then an underdamped RLC with $s=-\tfrac12\pm\tfrac12 j$
1. **Before $t=0$.** S has been at 2, so any charge on $C$ has long since drained through $L$ and $R_2$: $v_C(0)=0$ and the inductor current is $0$.
2. **$0<t<2$ (S at 1).** $C$ charges through $R_1$ with time constant $\tau=R_1C=16\times\tfrac18=2$ s: $v_C(t)=10\,(1-e^{-t/2})$. The $L$-$R_2$ branch is cut off, so its current stays $0$.
3. **At $t=2$.** $V_0=v_C(2)=10(1-e^{-1})\approx6.321$ V, and the inductor current is still $0$ (it cannot jump).
4. **$t>2$ (S at 2): series RLC.** Let $i$ flow from the top of $C$ through $L$ and $R_2$. Then $L\,\dfrac{di}{dt}+R_2 i=v_C$ and $C\,\dfrac{dv_C}{dt}=-i$, so $i''+\dfrac{R_2}{L}i'+\dfrac1{LC}i=0$, that is $i''+i'+\tfrac12 i=0$. The roots of $s^2+s+\tfrac12=0$ are $s=-\tfrac12\pm\tfrac12 j$: underdamped.
5. **Initial conditions.** With $u=t-2$: $i(0)=0$ gives $i=A\,e^{-u/2}\sin(u/2)$; and $L\,i'(0)=v_C(0)=V_0$ gives $i'(0)=V_0/16=A/2$, so $A=V_0/8$.
6. **Voltage across $R_2$.** $v_{R_2}=16\,i=2V_0\,e^{-u/2}\sin(u/2)$. **Answer:**
$$v_{R_2}(t)=20\,(1-e^{-1})\,e^{-(t-2)/2}\sin\!\left(\frac{t-2}{2}\right)\ \text{V}\approx12.64\,e^{-(t-2)/2}\sin\!\left(\frac{t-2}2\right)\ \text{V},\quad t>2,$$
positive at the end of $R_2$ joined to the inductor. It starts at $0$, peaks at about $4.08$ V at $t=2+\tfrac\pi2\approx3.57$ s, and dies away, changing sign every $2\pi$ s.

### Method 2: Laplace transform of the discharge
1. In the $s$-domain the charged capacitor is $\tfrac{1}{Cs}$ in series with a source $\tfrac{V_0}{s}$, so $I(s)=\dfrac{V_0/s}{Ls+R_2+\frac1{Cs}}=\dfrac{V_0}{Ls^2+R_2s+\frac1C}=\dfrac{V_0/16}{s^2+s+\frac12}$.
2. Write $s^2+s+\tfrac12=(s+\tfrac12)^2+(\tfrac12)^2$. Then $I(s)=\dfrac{V_0}{8}\cdot\dfrac{1/2}{(s+\frac12)^2+(\frac12)^2}$, whose inverse is $\dfrac{V_0}{8}e^{-u/2}\sin(u/2)$, the same current.
3. So $v_{R_2}=16\,i=2V_0e^{-u/2}\sin(u/2)$, as in Method 1. A common slip is to forget the first stage and use $V_0=10$ V; the capacitor has had only one time constant to charge, reaching about 63% of the battery voltage.

### Plot
{"x":[2,16],"y":[-0.5,4],"fns":[{"f":"20*(1-Math.exp(-1))*Math.exp(-(x-2)/2)*Math.sin((x-2)/2)","label":"voltage across R2 (V)"}],"note":"Time t in seconds after the switch returns to position 2 at t = 2 s."}

### Check it by computer
```python
import numpy as np
from scipy.integrate import solve_ivp
R1, R2, L, C, E = 16, 16, 16, 1/8, 10
V0 = solve_ivp(lambda t, v: [(E - v[0]) / (R1 * C)], [0, 2], [0], rtol=1e-10, atol=1e-12).y[0, -1]
sol = solve_ivp(lambda t, y: [-y[1] / C, (y[0] - R2 * y[1]) / L], [2, 20], [V0, 0], dense_output=True, rtol=1e-10, atol=1e-12)
formula = lambda t: 20 * (1 - np.exp(-1)) * np.exp(-(t - 2) / 2) * np.sin((t - 2) / 2)
print(round(V0, 4), max(abs(R2 * sol.sol(t)[1] - formula(t)) for t in np.linspace(2, 20, 200)) < 1e-6)   # 6.3212 True
```

### Sources
- [Lesson: Basic electronics](/lessons/basic-electronics)
- [Lesson: Differential equations](/lessons/differential-equations)
- [RLC circuit](https://en.wikipedia.org/wiki/RLC_circuit)

## N12 | long | Mechanics · a dumbbell sliding down a smooth wall | - | m=16 part=Non-CS
A dumbbell is two point masses $m$ joined by a massless rod of length $L$. It stands vertically against a frictionless wall on a frictionless floor, one ball on the floor and one directly above it, and then begins to slide: the upper ball moves down the wall (speed $v_1$) while the lower ball moves along the floor away from the wall (speed $v_2$). Find, in terms of $L$ and $g$, the speed of the balls at the moment their speeds are equal.

### Method 1: Shortcut, equal speeds at 45°, then energy
1. **Coordinates.** Let $\theta$ be the rod's angle from the vertical. While the upper ball touches the wall it is at $(0,L\cos\theta)$ and the lower ball at $(L\sin\theta,0)$.
2. **Speeds.** Differentiating, $v_1=L\sin\theta\,\dot\theta$ (downwards) and $v_2=L\cos\theta\,\dot\theta$ (along the floor). They are equal when $\sin\theta=\cos\theta$, that is at $\theta=45^\circ$.
3. **Energy.** No friction, and the wall and floor forces do no work (each is perpendicular to the motion of the ball it touches). Only the upper ball loses height, $L(1-\cos\theta)$, so
$$mgL(1-\cos\theta)=\tfrac12m(v_1^2+v_2^2)=\tfrac12mL^2\dot\theta^2 .$$
4. At $\theta=45^\circ$, with $v_1=v_2=v$: $mgL\left(1-\tfrac1{\sqrt2}\right)=\tfrac12m\cdot2v^2=mv^2$.
5. **Is the upper ball still on the wall?** The only horizontal external force is the wall's push $N$, and the horizontal momentum is $mv_2$, so $N=m\,\dfrac{dv_2}{dt}$. From step 3, $v_2^2=2gL\cos^2\theta\,(1-\cos\theta)$, which increases while $\cos\theta>\tfrac23$. So $N>0$ until $\cos\theta=\tfrac23$ ($\theta\approx48.2^\circ$), after $45^\circ$: the ball is still in contact when the speeds become equal, and steps 1 to 4 apply.
6. **Answer:** $v=\sqrt{gL\left(1-\dfrac1{\sqrt2}\right)}=\sqrt{\dfrac{(2-\sqrt2)\,gL}{2}}\approx0.541\sqrt{gL}$.

### Method 2: The instantaneous centre of rotation
1. The upper ball moves vertically and the lower one horizontally, so the rod turns about the point $P=(L\sin\theta,L\cos\theta)$, where the horizontal line through the upper ball meets the vertical line through the lower ball. $P$ is at distance $L\sin\theta$ from the upper ball and $L\cos\theta$ from the lower one.
2. So $v_1:v_2=\sin\theta:\cos\theta$, equal at $45^\circ$, and the kinetic energy is $\tfrac12m(L^2\sin^2\theta+L^2\cos^2\theta)\dot\theta^2=\tfrac12mL^2\dot\theta^2$, as before.
3. Energy conservation then gives the same $v^2=gL(1-\tfrac1{\sqrt2})$. Trap: treating the dumbbell as a rod pivoted at a fixed end (or giving both balls the fall height $L(1-\cos\theta)$) gives a wrong factor; only the upper ball falls.

### Check it by computer
```python
import numpy as np
from scipy.integrate import solve_ivp
g, L = 9.81, 1.0
hit = lambda t, y: y[0] - np.pi / 4; hit.terminal = True
s = solve_ivp(lambda t, y: [y[1], g / L * np.sin(y[0])], [0, 50], [1e-6, 0], events=hit, rtol=1e-12, atol=1e-14, max_step=0.01)
th, w = s.y_events[0][0]                                  # equation of motion from the energy equation, started just off vertical
print(round(L * w * np.sin(th), 6), round(L * w * np.cos(th), 6), round(np.sqrt(g * L * (1 - 1 / np.sqrt(2))), 6))
print(round(np.degrees(np.arccos(2 / 3)), 2))             # contact with the wall lasts until about 48.19 degrees
```

### Sources
- [Lesson: Work, energy and rotation](/lessons/work-energy-rotation)
- [Lesson: Kinematics and Newton's laws](/lessons/kinematics-and-newtons-laws)
- [Instant centre of rotation](https://en.wikipedia.org/wiki/Instant_centre_of_rotation)

## N13 | long | Thermodynamics · a released piston in an insulated cylinder | - | m=16 part=Non-CS
A thermally insulated cylinder, closed at both ends, is divided by a frictionless, heat-conducting piston, at first clamped in the middle. One side holds air of volume $V_0$ at temperature $T_1$ and pressure $p_1$; the other holds the same volume $V_0$ at $T_2$ and $p_2$. The piston is released and the whole system reaches equilibrium of pressure and temperature, with the piston in a new position. Take the molar heat capacity at constant volume as $C_v=\tfrac32R$ and treat the air as an ideal gas.

(a) Find the final pressure and final temperature (10 marks).

(b) Find the total increase in entropy (6 marks).

### Method 1: Shortcut, total internal energy and total volume are both fixed
1. **Amounts of gas.** $n_1=\dfrac{p_1V_0}{RT_1}$ and $n_2=\dfrac{p_2V_0}{RT_2}$.
2. **Energy.** The cylinder is insulated and rigid, so the gas as a whole exchanges no heat and does no work on the outside; the piston only passes energy from one side to the other, and it ends at rest. So the total internal energy is unchanged: $n_1C_vT_1+n_2C_vT_2=(n_1+n_2)C_vT_f$.
3. **Final temperature.** $T_f=\dfrac{n_1T_1+n_2T_2}{n_1+n_2}$. Since $n_1T_1=p_1V_0/R$ and $n_2T_2=p_2V_0/R$,
$$T_f=\frac{p_1+p_2}{\dfrac{p_1}{T_1}+\dfrac{p_2}{T_2}}=\frac{(p_1+p_2)\,T_1T_2}{p_1T_2+p_2T_1}.$$
4. **Final pressure.** Both sides end at the same $p_f$ and $T_f$, filling the total volume $2V_0$: $p_f\cdot2V_0=(n_1+n_2)RT_f=(p_1+p_2)V_0$ by the previous line. **So $p_f=\dfrac{p_1+p_2}2$**, whatever the temperatures. The new volumes are $V_1=n_1RT_f/p_f$ and $V_2=n_2RT_f/p_f$.
5. **(b) Entropy.** For $n$ moles of ideal gas going from $(T,V)$ to $(T',V')$, $\Delta S=nC_v\ln\dfrac{T'}T+nR\ln\dfrac{V'}V$. For side 1, $\dfrac{V_1}{V_0}=\dfrac{p_1T_f}{p_fT_1}$, so $\Delta S_1=n_1(C_v+R)\ln\dfrac{T_f}{T_1}-n_1R\ln\dfrac{p_f}{p_1}$, and the same for side 2. With $C_v+R=\tfrac52R$ and $n_iR=p_iV_0/T_i$:
$$\Delta S=\frac{p_1V_0}{T_1}\left[\frac52\ln\frac{T_f}{T_1}-\ln\frac{p_f}{p_1}\right]+\frac{p_2V_0}{T_2}\left[\frac52\ln\frac{T_f}{T_2}-\ln\frac{p_f}{p_2}\right],$$
with $T_f$ and $p_f=\tfrac{p_1+p_2}2$ from part (a).
6. **Answer: $p_f=\dfrac{p_1+p_2}{2}$, $T_f=\dfrac{(p_1+p_2)T_1T_2}{p_1T_2+p_2T_1}$, and $\Delta S$ as above.** It is never negative and is zero only when $p_1=p_2$ and $T_1=T_2$ (nothing happens). For example $p_1=2p_2$, $T_1=300$ K, $T_2=500$ K give $T_f\approx346.2$ K and $\Delta S>0$.

### Method 2: Why the answer does not depend on how the piston moves
1. Releasing the piston starts an irreversible process: it may overshoot and oscillate, and heat flows through it. The details do not matter, because internal energy and entropy are state functions and the end state is fixed by the two conservation laws of Method 1 (energy and total volume) plus equal pressure and temperature.
2. To compute $\Delta S$ we may therefore replace the real process by any reversible path between the same states, which is exactly what the formula $nC_v\ln\frac{T'}T+nR\ln\frac{V'}V$ does for each side.
3. Check of the signs: each side's entropy change splits into a mixing-of-temperatures part and a pressure-equalising part. The total is positive by the second law (an isolated system moving irreversibly), and the numbers in the computer check confirm it.
4. The factor $\tfrac52$ comes from $C_p=C_v+R$ with the given $C_v=\tfrac32R$ (a monatomic value; real air has $C_v\approx\tfrac52R$, which would make the factor $\tfrac72$ but leave $p_f$ and $T_f$ unchanged).

### Check it by computer
```python
import math, random
R = 8.314
def final(p1, p2, T1, T2, V0=1.0):
    n1, n2 = p1 * V0 / (R * T1), p2 * V0 / (R * T2)
    Tf = (n1 * T1 + n2 * T2) / (n1 + n2); pf = (p1 + p2) / 2
    V1, V2 = n1 * R * Tf / pf, n2 * R * Tf / pf
    Cv = 1.5 * R
    dS = n1 * (Cv * math.log(Tf / T1) + R * math.log(V1 / V0)) + n2 * (Cv * math.log(Tf / T2) + R * math.log(V2 / V0))
    closed = (p1*V0/T1) * (2.5*math.log(Tf/T1) - math.log(pf/p1)) + (p2*V0/T2) * (2.5*math.log(Tf/T2) - math.log(pf/p2))
    return Tf, pf, V1 + V2, dS, closed
print([round(v, 6) for v in final(2e5, 1e5, 300, 500, 1e-3)])   # Tf about 346.15 K, pf = 1.5e5 Pa, total volume 2e-3, dS twice, positive
for _ in range(10000):
    Tf, pf, V, dS, c = final(random.uniform(1e4, 1e6), random.uniform(1e4, 1e6), random.uniform(100, 900), random.uniform(100, 900))
    assert dS > -1e-12 and abs(dS - c) < 1e-9 and abs(V - 2) < 1e-9
print("entropy never decreases; closed form matches")
```

### Sources
- [Lesson: Thermodynamics: the laws](/lessons/thermodynamics-laws)
- [Lesson: Statistical mechanics](/lessons/statistical-mechanics)
- [Entropy of an ideal gas](https://en.wikipedia.org/wiki/Ideal_gas#Entropy)
