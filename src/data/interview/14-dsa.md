# Data structures and algorithms
icon: binary
color: #cc3a2a
group: Code and data
blurb: Big-O, the core structures and the dozen patterns behind most coding rounds.
why: Data roles usually get easy to medium problems. Interviewers want a clear plan, working code, the complexity, and a few test cases, spoken aloud.

=== big-o | Big-O notation | 1
> Big-O says how the work grows when the input grows. It ignores constants and small terms.
@ Finding a name. In a pile of loose cards you may check all of them: O(n). In a phone book you open the middle and halve again: O(log n).
::sim bigo

| Big-O | Name | For n = 1,000,000 | Example |
|---|---|---|---|
| O(1) | constant | 1 | dict look-up |
| O(log n) | logarithmic | 20 | binary search |
| O(n) | linear | 1,000,000 | one loop |
| O(n log n) | | 20,000,000 | good sorting |
| O(n²) | quadratic | 10¹² | loop in a loop |
| O(2ⁿ) | exponential | hopeless | all subsets |

## How to work it out

- One after another: **add**, keep the largest. $O(n)+O(n^2)=O(n^2)$.
- Nested: **multiply**.
- Halving each time: $\log n$.
- Recursion: number of calls × work in each.

**Worked example.**

```python
def has_pair(xs, target):        # O(n) time, O(n) space
    seen = set()
    for x in xs:                 # n times
        if target - x in seen:   # O(1) on average
            return True
        seen.add(x)
    return False
print(has_pair([4, 9, 1, 7], 8), has_pair([4, 9], 8))    # True False
```

## Which speed do I need?

About $10^7$ simple steps a second in Python. $n\le20$: $2^n$ is fine. $n\le5{,}000$: $n^2$. $n\le10^6$: $n\log n$ or $n$.

**Space** counts too: extra memory, including the call stack of a recursion.

**Amortised**: `list.append` is O(1) on average, although now and then the list is copied to a bigger place.
!! O(n) isn't always faster than O(n²) for tiny inputs. Constants matter when n is small.
!! Hidden loops: `x in list`, slicing, `list.insert(0, x)` and string `+=` are all O(n).
%% **Loops in a row: add. Loops inside: multiply. Halving: log.**
Q: What is the time complexity of common Python operations?
A: List: index and append O(1), insert or delete at the front O(n), search O(n), sort O(n log n). Dict and set: insert, delete and look-up O(1) on average, O(n) at worst. `heapq`: push and pop O(log n). `deque`: both ends O(1).
Q: What is the difference between worst, average and amortised complexity?
A: Worst: the most work for any input. Average: expected over typical inputs. Amortised: the average per operation over a long run, guaranteed. Quicksort: average O(n log n), worst O(n²). List append: amortised O(1).
? What is the complexity of two separate loops over n items, one after the other?
+ O(n)
- O(2n²)
- O(n²)
- O(log n)
= n + n = 2n, and constants are dropped.
? `for i in range(n): for j in range(i): work()` takes
- O(n)
- O(n log n)
+ O(n²)
- O(2ⁿ)
= 0 + 1 + … + (n − 1) = n(n − 1)/2, which grows like n².

=== arrays-two-pointers | Two pointers and sliding windows | 1
> Replace a loop in a loop by moving two markers through the data once.
@ Two friends search a sorted shelf for two books that cost exactly 500 together. One starts at the cheap end, one at the expensive end. Too dear? The right one steps down. Too cheap? The left one steps up.
**When?** Sorted array and a pair → two pointers from both ends. "Longest/shortest *consecutive* part that…" → sliding window.

```python
def pair_sum(a, target):               # a is sorted: O(n), O(1) space
    i, j = 0, len(a) - 1
    while i < j:
        s = a[i] + a[j]
        if s == target: return i, j
        if s < target: i += 1
        else: j -= 1
print(pair_sum([1, 3, 4, 6, 9], 10))   # (0, 4)

def longest_unique(s):                 # longest part without repeats: O(n)
    last, start, best = {}, 0, 0
    for i, ch in enumerate(s):
        if last.get(ch, -1) >= start: start = last[ch] + 1
        last[ch] = i
        best = max(best, i - start + 1)
    return best
print(longest_unique("abcabcbb"))      # 3
```

## Fixed window

```python
def best_sum(a, k):                    # largest sum of k neighbours
    s = best = sum(a[:k])
    for i in range(k, len(a)):
        s += a[i] - a[i - k]           # add the new one, drop the old one
        best = max(best, s)
    return best
print(best_sum([2, 1, 5, 1, 3, 2], 3))   # 9
```

## Prefix sums

Store running totals, and any range sum is one subtraction: `P[j] - P[i]`. With a dict of earlier totals you can count subarrays that add up to $k$ in O(n), even with negative numbers.

## Kadane: the largest subarray sum

At each number choose: extend the current run or start anew. `cur = max(x, cur + x)`.
!! A sliding window that shrinks when the sum is too big needs non-negative numbers. Otherwise use prefix sums.
!! Test the empty input, one element, all equal, and the answer at the very end.
%% **Sorted + pair = two pointers. Consecutive + best = window.**
Q: How do you find a pair with a given sum in an unsorted array?
A: One pass with a set: for each x, check whether target − x was seen. O(n) time and space. If memory is tight, sort first and use two pointers: O(n log n) time and O(1) extra space.
Q: Find the maximum subarray sum.
A: Kadane's algorithm: keep the best sum ending here, `cur = max(x, cur + x)`, and the best overall. One pass, O(1) space. Start with the first element so that all-negative arrays work. For [−2, 1, −3, 4, −1, 2, 1, −5, 4] the answer is 6.
? Two pointers from both ends for a pair sum requires that the array is
- unique
+ sorted
- positive
- even in length
= Moving a pointer must change the sum in a known direction.
? Moving a fixed window one step to the right costs
- O(k)
+ O(1)
- O(n)
- O(log k)
= Add the entering value and subtract the leaving one.

=== hashing | Hash tables | 1
> A hash function turns a key into a shelf number, so you can go straight to it.
@ A cloakroom. Your ticket number tells the attendant exactly which hook. He doesn't look at every coat.
::sim hash

**Collision**: two keys get the same shelf. Solve by **chaining** (a small list per shelf) or **open addressing** (try the next free shelf; Python's way). When the table gets too full (**load factor**), it grows and all keys are placed again.

## The most useful structure in interviews

| Task | Use |
|---|---|
| Have I seen this? | set |
| How often? | Counter |
| Where was it? | dict value → index |
| Group by a feature | dict key → list |
| Remember results | dict (memo) |

```python
from collections import defaultdict
def group_anagrams(words):
    g = defaultdict(list)
    for w in words: g["".join(sorted(w))].append(w)    # same letters, same key
    return list(g.values())
print(group_anagrams(["eat", "tea", "tan", "ate", "nat"]))   # [['eat', 'tea', 'ate'], ['tan', 'nat']]
```

## Beyond look-ups

**Bloom filter**: tiny memory, says "surely not" or "probably yes". **Consistent hashing**: when a server joins or leaves, few keys move. **Locality-sensitive hashing**: similar items land together, for finding near-duplicates.
!! O(1) is an average. Bad hashing or an attack can make it O(n).
!! Keys must not change after insertion. That is why lists can't be keys.
%% **"Have I seen it?" → set. "How many?" → Counter.**
Q: How does a hash table work?
A: It stores pairs in an array. A hash function maps each key to a position, so insert and look-up go straight there: O(1) on average. Two keys on one position are handled by chaining or probing. When the table fills beyond a limit, it doubles and rehashes, which keeps operations fast on average.
Q: Find the first character that doesn't repeat.
A: Count all characters with a `Counter`, then go through the string again and return the first with count 1. O(n) time; the space is limited by the alphabet.
? What happens when two keys hash to the same slot?
- The second key silently replaces the first one
+ The table resolves the collision, for example by chaining
- An error is raised
- Both get deleted
= Collisions are normal and handled by design.
? A Bloom filter answers "no". The item
+ is certainly not in the set
- is probably not in the set
- is certainly in the set
- was deleted
= It can give false positives, but never false negatives.

=== linear-structures | Stacks, queues and linked lists | 1
> Stack: last in, first out. Queue: first in, first out. Linked list: each item knows only the next.
@ A pile of plates. A line at the bakery. A treasure hunt where each clue tells you where the next one is.
| Structure | Add | Remove | In Python |
|---|---|---|---|
| Stack | top, O(1) | top, O(1) | list: `append`, `pop` |
| Queue | back, O(1) | front, O(1) | `collections.deque` |
| Linked list | O(1) at a known place | O(1) at a known place | your own class |

Arrays give O(1) access by index; linked lists need O(n) to reach the k-th item.

```python
def balanced(s):                        # stack: matching brackets
    pairs, st = {")": "(", "]": "[", "}": "{"}, []
    for c in s:
        if c in "([{": st.append(c)
        elif c in pairs:
            if not st or st.pop() != pairs[c]: return False
    return not st
print(balanced("{[()]}"), balanced("(]"))    # True False

class Node:
    def __init__(self, val, next=None): self.val, self.next = val, next
def reverse(head):                      # three pointers, O(1) space
    prev = None
    while head: head.next, prev, head = prev, head, head.next
    return prev
h = reverse(Node(1, Node(2, Node(3)))); print(h.val, h.next.val, h.next.next.val)   # 3 2 1
```

## Tricks

- **Fast and slow pointers**: one moves twice as fast. If they meet, there's a loop (Floyd). When the fast one ends, the slow one is in the middle.
- **Monotonic stack**: keep it sorted to find the *next greater element* in O(n).
- **Two stacks make a queue.**
- **LRU cache**: a dict plus a doubly linked list gives O(1) for both get and put. In Python, `OrderedDict`.
!! `list.pop(0)` is O(n). Use `deque.popleft()`.
!! In linked lists, save `next` before you change it.
%% **Stack = undo button. Queue = waiting line.**
Q: How do you detect a cycle in a linked list?
A: Two pointers: slow moves one step, fast two. With a cycle, fast gains one step per turn and must meet slow; without one, fast reaches the end. O(n) time, O(1) space. To find where the cycle starts, put one pointer back at the head and move both one step at a time until they meet.
Q: Design an LRU cache.
A: A hash map from key to node gives O(1) look-up; a doubly linked list keeps the order of use. On `get`, move the node to the front. On `put`, add to the front, and if it's over capacity, remove the last node and its key. In Python, `OrderedDict` with `move_to_end` does this in a few lines.
? Which structure would you use for "undo" in an editor?
+ Stack
- Queue
- Heap
- Hash table
= The latest action must be undone first.
? In a singly linked list with a pointer only to the head, reaching the last item takes
- O(1)
- O(log n)
+ O(n)
- O(n²)
= You must follow every link.

=== binary-search | Binary search | 1
> If the data is sorted, or a yes/no answer flips only once, look in the middle and throw away half.
@ Guess a number from 1 to 100. "Higher." "Lower." You need at most 7 guesses.
::sim binsearch

```python
def search(a, x):
    lo, hi = 0, len(a) - 1
    while lo <= hi:
        mid = (lo + hi) // 2
        if a[mid] == x: return mid
        if a[mid] < x: lo = mid + 1
        else: hi = mid - 1
    return -1
print(search([1, 3, 5, 8, 9], 8), search([1, 3], 2))     # 3 -1

from bisect import bisect_left, bisect_right
a = [1, 2, 2, 2, 5]
print(bisect_left(a, 2), bisect_right(a, 2))    # 1 4: the 2s are at positions 1, 2, 3
```

## Search for the answer itself

"What is the smallest speed that finishes in time?" If speed 5 works, 6 works too: the answers look like *no no no yes yes yes*. Binary search finds the flip.

```python
import math
def min_speed(piles, hours):            # smallest eating speed that finishes in time
    lo, hi = 1, max(piles)
    while lo < hi:
        mid = (lo + hi) // 2
        if sum(math.ceil(p / mid) for p in piles) <= hours: hi = mid
        else: lo = mid + 1
    return lo
print(min_speed([3, 6, 7, 11], 8))      # 4
```
!! Off-by-one errors are the main danger. Decide: is `hi` included? Then check with 1 and 2 elements.
!! `while lo < hi` with `lo = mid` loops for ever. Something must shrink in every round.
%% **Sorted, or no…no-yes…yes? Halve it.**
Q: Search in a sorted array that was rotated, for example [6, 7, 1, 2, 4].
A: At each step one half is properly sorted. Compare `a[lo]` with `a[mid]` to find which. If the target lies within the sorted half's range, search there, otherwise in the other. It stays O(log n) when values are distinct.
Q: How does binary search relate to machine learning?
A: In choosing a threshold that reaches a required recall (recall falls steadily as the threshold rises), finding a temperature for a target perplexity in t-SNE, and fast look-up in sorted features when trees search for splits with histograms.
? At most how many steps does binary search need for 1,000 items?
- 7
+ 10
- 100
- 500
= 2¹⁰ = 1,024 ≥ 1,000.
? Binary search on the answer works when
- the possible answers are whole numbers and the input is already sorted
+ the condition changes from false to true only once as the value grows
- the answer is a prime number
- there is only one input
= That single flip is what allows you to throw away half.

=== sorting | Sorting algorithms | 1
> Simple sorts compare neighbours: n². Clever sorts divide the work: n log n. No comparison sort can do better.
@ Sorting exam papers. Alone, you insert each into the pile. With friends, you split the stack, each sorts a part, and you merge.
| Algorithm | Average | Worst | Space | Stable? |
|---|---|---|---|---|
| Bubble, insertion | n² | n² | 1 | yes |
| Selection | n² | n² | 1 | no |
| **Merge** | n log n | n log n | n | yes |
| **Quick** | n log n | n² | log n | no |
| Heap | n log n | n log n | 1 | no |
| Counting | n + k | n + k | k | yes |
| Timsort (Python) | n log n | n log n | n | yes |

**Stable**: equal items keep their order. It lets you sort by name, and then by age.

```python
def merge_sort(a):
    if len(a) < 2: return a
    m = len(a) // 2
    L, R, out, i, j = merge_sort(a[:m]), merge_sort(a[m:]), [], 0, 0
    while i < len(L) and j < len(R):
        if L[i] <= R[j]: out.append(L[i]); i += 1
        else: out.append(R[j]); j += 1
    return out + L[i:] + R[j:]

def quick_sort(a):
    if len(a) < 2: return a
    p = a[len(a) // 2]
    return quick_sort([x for x in a if x < p]) + [x for x in a if x == p] + quick_sort([x for x in a if x > p])
print(merge_sort([5, 2, 9, 1]), quick_sort([5, 2, 9, 1, 5]))
```

**Insertion sort** is quick for tiny or almost sorted data. That is why Timsort uses it for short runs.

**Quickselect** finds the k-th smallest in O(n) on average: partition, then go on with one side only.

**Too big for memory?** External merge sort: sort chunks, write them to disk, merge them.
!! Quicksort is slow (n²) on sorted data if you always take the first element as pivot. Choose at random or the median of three.
%% **Merge: split, sort, zip. Quick: pick, part, repeat.**
Q: Merge sort or quicksort?
A: Quicksort is usually faster in memory, needs little extra space and suits the cache, but its worst case is n² and it isn't stable. Merge sort guarantees n log n, is stable, and suits linked lists and data on disk, at the cost of extra memory. In practice I call the built-in `sorted`, which is Timsort.
Q: Why can't comparison sorting be faster than n log n?
A: There are $n!$ possible orders. Each comparison has two outcomes, so $k$ comparisons can separate at most $2^k$ orders. We need $2^k\ge n!$, and $\log_2 n!\approx n\log_2 n$. Counting and radix sort avoid the limit because they don't compare items.
? Which sort is stable and has a worst case of O(n log n)?
- Quicksort
- Heapsort
+ Merge sort
- Selection sort
= Taking from the left half on ties keeps equal items in order.
? The array is almost sorted, with 20 elements. Which simple method is excellent?
+ Insertion sort
- Selection sort
- Heapsort
- Random shuffle
= It does very little work when items are already near their place.

=== trees | Trees and binary search trees | 1
> A tree is a parent with children who are trees themselves. That is why recursion fits so well.
@ A family tree. To count all the descendants, ask each child to count theirs, and add one for the child.
```python
class Node:
    def __init__(self, val, left=None, right=None): self.val, self.left, self.right = val, left, right
root = Node(5, Node(3, Node(1), Node(4)), Node(8, None, Node(9)))

def depth(n): return 0 if n is None else 1 + max(depth(n.left), depth(n.right))
def inorder(n): return [] if n is None else inorder(n.left) + [n.val] + inorder(n.right)
def invert(n):
    if n: n.left, n.right = invert(n.right), invert(n.left)
    return n
print(depth(root), inorder(root))         # 3 [1, 3, 4, 5, 8, 9]
print(inorder(invert(root)))              # [9, 8, 5, 4, 3, 1]
```

## Ways to walk

| Order | Visit | Use |
|---|---|---|
| Pre-order | node, left, right | copy a tree |
| In-order | left, node, right | sorted output from a BST |
| Post-order | left, right, node | delete, sizes |
| Level order | row by row, with a queue | shortest depth |

## Binary search tree

Smaller values left, larger right. Search, insert and delete take $O(h)$. Balanced: $h\approx\log n$. If you insert sorted data, it becomes a linked list: $O(n)$. **AVL** and **red–black** trees rebalance themselves. **B-trees** have hundreds of children per node: ideal for disks and databases.

## Others

**Heap**: the smallest on top. **Trie**: a tree of letters, for autocomplete. **Segment tree**: range questions with updates.
!! "Is this a valid BST?" It isn't enough to compare with direct children. Pass down an allowed range (low, high), or check that the in-order walk rises.
%% **Trust the recursion**: solve for one node, and let the children do the same.
Q: Invert (mirror) a binary tree.
A: Swap the left and right child of each node. Recursively: if the node is None, return None; otherwise set left, right to the inverted right and inverted left, and return the node. O(n) time, O(h) stack space. It can also be done with a queue, swapping at each node.
Q: Find the lowest common ancestor of two nodes in a BST.
A: Start at the root. If both values are smaller, go left; if both are larger, go right; otherwise the current node is where they part: the answer. O(h) time. In an ordinary binary tree, search both sides recursively: if each side finds one, this node is the answer.
? Which walk of a BST gives sorted values?
- Pre-order
+ In-order
- Post-order
- Level order
= Left (smaller), node, right (larger).
? Inserting 1, 2, 3, 4, 5 in that order into a plain BST gives a tree of height
- 2
- 3
+ 5
- 1
= Each value goes to the right of the last one: a chain.

=== heaps | Heaps and top-k problems | 1
> A heap always knows its smallest item. Adding or removing costs log n.
@ A hospital waiting room sorted by urgency. The next patient is always clear, but nobody bothers to sort all the others.
A binary heap is a tree stored in an array: the children of $i$ are at $2i+1$ and $2i+2$. Each parent is ≤ its children.

```python
import heapq
def top_k(nums, k):                     # keep the k largest: O(n log k), O(k) memory
    h = []
    for x in nums:
        heapq.heappush(h, x)
        if len(h) > k: heapq.heappop(h)     # throw out the smallest
    return sorted(h, reverse=True)
print(top_k([5, 1, 9, 3, 7, 8], 3))         # [9, 8, 7]
print(heapq.nlargest(2, [5, 1, 9]), heapq.nsmallest(2, [5, 1, 9]))
print(list(heapq.merge([1, 4, 7], [2, 5], [3])))   # merge sorted streams
```

Python has only a **min**-heap in its long-standing API. For a max-heap, push negative numbers, or tuples `(-priority, item)`.

## Where it's used

- **Top k** of a huge stream, without sorting everything.
- **Merging** k sorted files: O(n log k).
- **Dijkstra**: take the closest place next.
- **Running median**: a max-heap for the lower half, a min-heap for the upper half; keep their sizes equal.
- **Beam search**, task scheduling.
!! For the k **largest**, use a **min**-heap of size k. The smallest of the best is the one to beat.
!! A heap isn't sorted. Only the first item is guaranteed.
%% **k largest → min-heap of size k.**
Q: Find the k most frequent elements.
A: Count with a hash map, then keep a min-heap of size k by count: O(n log k). `Counter(x).most_common(k)` does it in one line. Alternatively, bucket sort by count: an array where position c holds the items seen c times; read it from the end: O(n).
Q: How would you find the median of a stream of numbers?
A: Two heaps. A max-heap holds the smaller half and a min-heap the larger half, with sizes differing by at most one. Insert in O(log n), rebalance, and read the median from the tops in O(1). For huge streams where an approximate answer is fine, use a sketch such as t-digest.
? To keep the 10 largest of a billion numbers, you need memory for
- a billion numbers
+ about 10 numbers
- 30 numbers per element
- log n numbers
= The min-heap never grows beyond k (+1) items.
? In a min-heap of n items, finding the minimum costs
+ O(1)
- O(log n)
- O(n)
- O(n log n)
= It is at the root. Removing it costs O(log n).

=== graphs | Graphs: BFS, DFS and shortest paths | 2
> A graph is dots and lines. BFS spreads like ripples and finds the fewest steps. DFS goes deep first, like exploring a maze.
@ A rumour. BFS: first all your friends hear it, then all their friends. DFS: one friend tells one friend, who tells one friend… until it stops, and then the previous person tries another.
::sim graph

```python
from collections import deque
import heapq
G = {"A": ["B", "C"], "B": ["D"], "C": ["D", "E"], "D": ["F"], "E": ["F"], "F": []}
def bfs(s, goal):
    q, prev = deque([s]), {s: None}
    while q:
        u = q.popleft()
        if u == goal:
            path = []
            while u: path.append(u); u = prev[u]
            return path[::-1]
        for v in G[u]:
            if v not in prev: prev[v] = u; q.append(v)
print(bfs("A", "F"))                      # ['A', 'B', 'D', 'F']

W = {"A": {"B": 1, "C": 4}, "B": {"C": 2, "D": 6}, "C": {"D": 3}, "D": {}}
def dijkstra(s):
    dist, pq = {s: 0}, [(0, s)]
    while pq:
        d, u = heapq.heappop(pq)
        if d > dist[u]: continue
        for v, w in W[u].items():
            if d + w < dist.get(v, float("inf")): dist[v] = d + w; heapq.heappush(pq, (d + w, v))
    return dist
print(dijkstra("A"))                      # {'A': 0, 'B': 1, 'C': 3, 'D': 6}
```

| Question | Algorithm | Cost |
|---|---|---|
| Fewest steps | BFS | V + E |
| Connected? cycle? | DFS, union–find | V + E |
| Order with prerequisites | topological sort | V + E |
| Cheapest path, no negatives | Dijkstra | E log V |
| Negative edges | Bellman–Ford | V·E |
| Cheapest network joining all | Kruskal, Prim | E log V |

A **grid** is a graph as well: each cell has up to four neighbours. "Count the islands" = start a search from each unvisited land cell.

**Topological sort** orders tasks so that each comes after those it needs: that's how Airflow and compilers plan their work. It exists only without cycles.
!! Mark nodes as visited when you *add* them to the queue, not when you take them out, or they pile up.
!! Dijkstra gives wrong answers with negative weights.
%% **BFS = queue = ripples. DFS = stack = maze.**
Q: BFS or DFS?
A: BFS for the fewest steps in an unweighted graph, or when the target is likely close. DFS for exploring everything, finding cycles, topological order and backtracking, since it uses little memory on wide graphs. Both visit each node and edge once: O(V + E).
Q: How do you tell whether courses with prerequisites can all be completed?
A: Model courses as a directed graph and check for a cycle. Kahn's algorithm: count incoming edges, start with courses that have none, remove them and lower the counts of their followers. If all courses get removed, it's possible, and the removal order is a valid plan. O(V + E).
? Which structure does BFS use?
- Stack
+ Queue
- Heap
- Set only
= First in, first out makes it spread level by level.
? A topological order exists only if the directed graph
- is connected
+ has no cycles
- has weights
- is a tree
= In a cycle, each task would have to come before itself.

=== recursion-backtracking | Recursion and backtracking | 2
> Recursion solves a big problem by solving a smaller copy of it. Backtracking tries a choice, goes on, and undoes it if it leads nowhere.
@ A maze with chalk. Pick a path, mark it. Dead end? Go back, rub out the mark, and try the next.
Every recursion needs a **base case** (when to stop) and a step that makes the problem **smaller**.

```python
def subsets(a):
    out, cur = [], []
    def go(i):
        if i == len(a): out.append(cur[:]); return    # copy!
        cur.append(a[i]); go(i + 1)      # take it
        cur.pop();        go(i + 1)      # undo, and leave it
    go(0); return out
print(len(subsets([1, 2, 3])))           # 8

def permutations(a):
    if not a: return [[]]
    return [[x] + p for i, x in enumerate(a) for p in permutations(a[:i] + a[i + 1:])]
print(len(permutations([1, 2, 3])))      # 6

def to_binary(n): return str(n) if n < 2 else to_binary(n // 2) + str(n % 2)
print(to_binary(10))                     # 1010
```

## The template

::flow Done?: save the answer > For each choice > Allowed?: skip if not > Choose > Recurse > Undo

Used for: combinations, permutations, Sudoku, N queens, word search.

**Pruning** makes it practical: stop as soon as a partial answer can't work.

| Problem | Number of answers |
|---|---|
| Subsets | $2^n$ |
| Permutations | $n!$ |
| Choose k of n | $\binom nk$ |
!! `out.append(cur)` stores a *reference*, and all results end up empty. Append a copy.
!! Python stops at about 1,000 nested calls. Rewrite deep recursions with a loop and a stack.
%% **Choose, explore, un-choose.**
Q: What is the difference between recursion and iteration?
A: Recursion calls itself on smaller inputs, and the call stack remembers the state; iteration uses loops and explicit variables. Recursion is clearer for trees and nested problems but uses O(depth) memory and can overflow. Any recursion can be rewritten with a loop and a stack.
Q: Generate all valid combinations of n pairs of brackets.
A: Backtrack while tracking how many are open and closed. Add "(" if open < n; add ")" if closed < open. When the length is 2n, save it. The rules prune all invalid strings early, so only valid ones are built. For n = 3 there are 5.
? How many subsets does a set of 5 elements have?
- 10
- 25
+ 32
- 120
= Each element is in or out: 2⁵ = 32.
? What happens to a recursion without a base case?
- It returns None after the first call
+ It continues until the call stack overflows
- It returns 0
- Python fixes it
= Python raises RecursionError.

=== dynamic-programming | Dynamic programming | 2
> If the same small problems keep coming back, solve each once and write the answer down.
@ Climbing stairs, someone asks "how many steps so far?" You don't count from the ground again. You remember the last answer and add one.
**When?** The question asks for the best, the number of ways or "is it possible?", and the answer builds on answers to smaller versions.

## Four steps

::flow State: what does dp[i] mean, in words? > Rule: how does it follow from smaller ones? > Base: the smallest cases > Order: fill from small to large

```python
from functools import lru_cache
def coins(coins_, amount):               # fewest coins
    dp = [0] + [float("inf")] * amount   # dp[a] = fewest coins that make a
    for a in range(1, amount + 1):
        dp[a] = min((dp[a - c] + 1 for c in coins_ if c <= a), default=float("inf"))
    return dp[amount] if dp[amount] < float("inf") else -1
print(coins([1, 3, 4], 6))               # 2: 3 + 3. Greedy would take 4 + 1 + 1

@lru_cache(None)                         # top-down: recursion plus memory
def ways(n): return 1 if n <= 1 else ways(n - 1) + ways(n - 2)
print(ways(10))                          # 89 ways to climb 10 stairs
```

## Two strings: edit distance

::sim edit

`dp[i][j]` = cost of turning the first *i* letters of A into the first *j* of B. If the letters match, copy the diagonal; otherwise 1 + the smallest of delete, insert, replace.

## Families

| Family | Examples |
|---|---|
| Line | stairs, robbing houses, longest rising subsequence |
| Knapsack | subset sum, coin change |
| Two strings | edit distance, longest common subsequence |
| Grid | number of paths, cheapest path |

You have already met it in Viterbi, in the Bellman equation and in CTC.

**Memory**: often only the last row is needed.
!! Greedy (take the best now) is simpler, but correct only for some problems. Test it with a small counter-example such as coins 1, 3, 4.
!! If you can't say what `dp[i]` means in one sentence, don't start coding.
%% **State, rule, base, order.** Remember instead of recomputing.
Q: What is the difference between top-down and bottom-up?
A: Top-down is recursion that stores its results (memoisation): easy to write from the rule, and it solves only the states it needs. Bottom-up fills a table with loops from the smallest case: no call stack, and memory can often be cut to one row. They have the same complexity.
Q: How do you recognise a dynamic programming problem?
A: It asks for a best value, a count or a yes/no over many choices; the answer for a large input is built from smaller ones (optimal substructure), and those repeat (overlapping subproblems). I start with a plain recursion, see that calls repeat, add a cache, and then maybe turn it into a table.
? With coins 1, 3 and 4, how many coins does the greedy method use for 6?
- 2
+ 3
- 4
- 6
= Greedy takes 4 + 1 + 1. The best answer is 3 + 3: two coins.
? Naive recursive Fibonacci is O(2ⁿ). With memoisation it becomes
- O(log n)
+ O(n)
- O(n²)
- O(1)
= Each of the n values is computed once.
