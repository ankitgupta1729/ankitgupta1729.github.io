# Python, NumPy and pandas
icon: braces
color: #0b74b8
group: Code and data
blurb: The language questions, the pandas questions, and how to write code others can trust.
why: Almost every loop has a Python round. Expect small functions, a pandas task, and "what does this print?" traps about mutability and scope.

=== types-mutability | Types, mutability and references | 1
> A variable is a name tag, not a box. Two tags can hang on the same object, and if that object can change, both see the change.
@ Two people share one shopping list on the fridge. One adds milk, and the other sees it too. If each had a photocopy, they wouldn't.
| Type | Mutable? | Ordered? | Duplicates? | Example |
|---|---|---|---|---|
| list | yes | yes | yes | `[1, 2]` |
| tuple | no | yes | yes | `(1, 2)` |
| set | yes | no | no | `{1, 2}` |
| dict | yes | insertion order | keys unique | `{"a": 1}` |
| str, int, float, bool | no | – | – | `"hi"` |

```python
a = [1, 2, 3]
b = a            # same object, second name
c = a.copy()     # new list
b.append(4)
print(a, c)              # [1, 2, 3, 4] [1, 2, 3]
print(a is b, a == c)    # True False
```

- `==` compares **values**; `is` compares **identity**. Use `is` for `None`.
- **Shallow copy** (`.copy()`, `[:]`): new outside, shared inside. **Deep copy** (`copy.deepcopy`): everything new.

## The classic trap

```python
def add(x, box=[]):      # the default list is made ONCE
    box.append(x)
    return box
print(add(1), add(2))    # [1, 2] [1, 2]

def add_ok(x, box=None):
    box = [] if box is None else box
    box.append(x)
    return box
print(add_ok(1), add_ok(2))   # [1] [2]
```

## Which one is fast?

`x in list` scans everything, $O(n)$. `x in set` or `dict` is $O(1)$ on average, thanks to hashing. Only **hashable** things (unchanging ones, such as strings, numbers and tuples of them) can be dict keys.
!! `[[0] * 3] * 2` makes two names for the *same* row. Use `[[0] * 3 for _ in range(2)]`.
!! `0.1 + 0.2 == 0.3` is `False`, because binary can't store 0.1 exactly. Use `math.isclose`.
%% **Names are tags. Change the thing, and all tags see it.**
Q: What is the difference between a list and a tuple?
A: A list can change; a tuple can't. So a tuple of hashable items can be a dictionary key or live in a set, and it is slightly smaller and faster. I use lists for collections that grow, and tuples for fixed records such as coordinates or several return values.
Q: Is Python call-by-value or call-by-reference?
A: Neither quite: it passes object references by value ("call by sharing"). The function gets a new name for the same object. If it *changes* a mutable object (`lst.append`), the caller sees it. If it *reassigns* the name (`lst = []`), the caller doesn't.
? What does this print? `a = [1]; b = a; b += [2]; print(a)`
- [1]
+ [1, 2]
- [2]
- an error
= For lists, += changes the object in place, and a and b are the same object.
? Which can be used as a dictionary key?
- [1, 2]
- {1, 2}
+ (1, 2)
- {"a": 1}
= Keys must be hashable. Lists, sets and dicts are mutable and not hashable.

=== functions-scope | Functions, arguments and scope | 1
> Functions are objects: you can pass them around, return them and nest them. A closure remembers the variables of the place where it was born.
@ A backpack. When an inner function leaves home, it packs the variables it needs and carries them along. That's a closure.
```python
def report(title, *rows, sep=" | ", **options):
    return title, rows, sep, options
print(report("Sales", 10, 20, sep="-", bold=True))
# ('Sales', (10, 20), '-', {'bold': True})
```

`*args` collects extra positional arguments in a tuple. `**kwargs` collects extra named ones in a dict. In a call, `*` and `**` unpack.

## Where does Python look for a name? LEGB

**L**ocal → **E**nclosing function → **G**lobal → **B**uilt-in. Use `nonlocal` to change a variable of the enclosing function, `global` for a module one (rarely a good idea).

```python
def counter():
    n = 0
    def step():
        nonlocal n
        n += 1
        return n
    return step
tick = counter()
print(tick(), tick(), tick())     # 1 2 3
```

## Lambda, map, filter, sorted

```python
people = [("Asha", 31), ("Ravi", 25), ("Mei", 28)]
print(sorted(people, key=lambda p: p[1])[0])        # ('Ravi', 25)
print([n.upper() for n, age in people if age > 26]) # clearer than map + filter
```

## A late-binding surprise

```python
print([f() for f in [lambda: i for i in range(3)]])      # [2, 2, 2]
print([f() for f in [lambda i=i: i for i in range(3)]])  # [0, 1, 2]
```

The lambda looks up `i` when it *runs*, not when it is made.
!! Assigning to a name anywhere in a function makes it local throughout. `print(x); x = 1` raises `UnboundLocalError`.
%% **LEGB**: Local, Enclosing, Global, Built-in.
Q: What are *args and **kwargs for?
A: They let a function accept any number of positional and named arguments. Typical uses: wrappers and decorators that must pass on whatever they receive, and functions with many optional settings. I keep explicit names where I can, because they document the function and catch typing errors.
Q: What is a closure? Give a use.
A: An inner function that remembers variables from the function that created it, even after that one has finished. Uses: decorators, counters, and pre-configured functions such as `make_scaler(mean, std)`, which returns a function that scales with those values.
? What does `sorted(["b", "A", "c"], key=str.lower)` return?
- ['A', 'b', 'c'] sorted in place
+ a new list ['A', 'b', 'c']
- ['b', 'c', 'A']
- None
= sorted returns a new list. list.sort() sorts in place and returns None.
? In `def f(a, *b, c=1)`, how can c be given?
- By position
+ Only by name
- It can't be changed
- Only as a tuple
= Parameters after *b are keyword-only.

=== comprehensions-generators | Comprehensions, iterators and generators | 1
> A list comprehension builds everything now. A generator hands you one item at a time, when you ask.
@ A buffet or a chef. The buffet cooks all 1,000 dishes first. The chef cooks the next one when you order. The chef's kitchen can be tiny.
```python
nums = [3, 8, 5, 10]
print([n * 2 for n in nums if n > 4])       # [16, 10, 20]
print({n: n ** 2 for n in nums})            # dict comprehension
print(sum(n * n for n in range(1_000_000)))  # generator: no big list in memory
```

## Generators with `yield`

```python
def read_in_chunks(items, size):
    for i in range(0, len(items), size):
        yield items[i:i + size]          # pause here, continue on the next request
for chunk in read_in_chunks(list(range(7)), 3):
    print(chunk)                         # [0, 1, 2]  [3, 4, 5]  [6]
```

- **Iterable**: something you can loop over (has `__iter__`).
- **Iterator**: gives the next item (has `__next__`) and raises `StopIteration` at the end.
- A generator is the easiest way to write an iterator.

## Handy tools

`enumerate(xs)` gives index and item. `zip(a, b)` walks in step and stops at the shorter. `itertools` has `chain`, `islice`, `groupby`, `combinations`. `collections` has `Counter`, `defaultdict`, `deque`.

```python
from collections import Counter, defaultdict
print(Counter("mississippi").most_common(2))    # [('i', 4), ('s', 4)]
groups = defaultdict(list)
for w in ["ant", "bee", "asp"]: groups[w[0]].append(w)
print(dict(groups))                             # {'a': ['ant', 'asp'], 'b': ['bee']}
```
!! A generator can be used once. Loop over it a second time and it's empty.
!! `itertools.groupby` groups only *neighbouring* equal items. Sort first.
%% `[...]` = **now, all of it**. `(...)` = **later, one by one**.
Q: When would you use a generator instead of a list?
A: When the data is large or endless, or I may stop early: reading a 50 GB log line by line, or building a pipeline of filters. It uses almost no memory and starts at once. I'd use a list when I need the length, random access or several passes.
Q: Process a file too large for memory: count the lines that contain "ERROR".
A: Files are iterators, so read line by line: `with open(path) as f: n = sum("ERROR" in line for line in f)`. Only one line is in memory at a time. It works because `True` counts as 1.
? What does `g = (x for x in range(3)); print(list(g), list(g))` print?
- [0, 1, 2] [0, 1, 2]
+ [0, 1, 2] []
- [] []
- an error
= The first list uses up the generator.
? `yield` in a function makes calling it return
- the first value
+ a generator object
- a list
- None
= No code in the body runs until the first item is requested.

=== decorators | Decorators and context managers | 2
> A decorator wraps a function to add something before or after it, without touching its code. A context manager guarantees that clean-up happens.
@ Gift wrap. The present inside is the same; the wrapping adds something. And a context manager is a self-closing door: however you leave, it shuts.
```python
import time, functools
def timed(func):
    @functools.wraps(func)               # keep the name and docstring
    def wrapper(*args, **kwargs):
        start = time.perf_counter()
        result = func(*args, **kwargs)
        print(f"{func.__name__}: {time.perf_counter() - start:.4f}s")
        return result
    return wrapper

@timed                                   # same as: total = timed(total)
def total(n):
    return sum(range(n))
print(total(100_000))
```

## A decorator with settings needs one more layer

```python
import functools
def retry(times):
    def deco(func):
        @functools.wraps(func)
        def wrapper(*a, **k):
            for i in range(times):
                try: return func(*a, **k)
                except ValueError:
                    if i == times - 1: raise
        return wrapper
    return deco
calls = []
@retry(3)
def flaky():
    calls.append(1)
    if len(calls) < 3: raise ValueError
    return "ok"
print(flaky(), len(calls))     # ok 3
```

Ready-made ones: `@functools.lru_cache` (remember results), `@property`, `@staticmethod`, `@classmethod`, `@dataclass`.

## Context managers

```python
from contextlib import contextmanager
@contextmanager
def section(name):
    print("start", name)
    try: yield
    finally: print("end", name)     # runs even after an error
with section("load"):
    print("working")
```

`with open(...) as f:` closes the file even if your code fails. A class does the same with `__enter__` and `__exit__`.
!! With several decorators, the one nearest the function is applied first.
!! Without `functools.wraps`, the function loses its name and docstring, which confuses logs and tools.
%% **Decorator = function in, better function out.**
Q: What is a decorator? Give a real use.
A: A function that takes a function and returns a new one with extra behaviour. Uses: timing, logging, retries, caching, checking permissions, registering routes in FastAPI. It keeps that concern in one place instead of repeating it in every function.
Q: What does lru_cache do, and when is it dangerous?
A: It remembers results by arguments, so repeated calls return at once: it turns naive recursive Fibonacci from exponential to linear. Arguments must be hashable. It is risky when the function has side effects, depends on outside state or time, or gets endless different arguments, since the cache holds memory.
? In `@a` above `@b` above `def f()`, the result equals
- b(a(f))
+ a(b(f))
- a(f) + b(f)
- f(a, b)
= The nearest decorator wraps first, then the outer one.
? What guarantees that a file is closed even when an exception happens?
- f.close() on the last line
+ with open(...) as f
- a decorator
- the garbage collector, at once
= The context manager's exit code runs however the block ends.

=== oop | Classes and object-oriented Python | 1
> A class is a blueprint; an object is a house built from it. Methods are what it can do, attributes are what it knows.
@ The blueprint has no address and no residents. Each house has its own.
```python
class Account:
    bank = "Polymath Bank"                 # class attribute: shared
    def __init__(self, owner, balance=0):
        self.owner, self._balance = owner, balance   # instance attributes
    @property
    def balance(self): return self._balance
    def deposit(self, x):
        if x <= 0: raise ValueError("Deposit must be positive")
        self._balance += x
    def __repr__(self): return f"Account({self.owner!r}, {self._balance})"

class Savings(Account):
    def __init__(self, owner, balance=0, rate=0.05):
        super().__init__(owner, balance)
        self.rate = rate
    def add_interest(self): self.deposit(self._balance * self.rate)

s = Savings("Asha", 100); s.add_interest(); print(s, s.balance)   # Account('Asha', 105.0) 105.0
```

## The four pillars

| Idea | In one line |
|---|---|
| Encapsulation | keep data and its rules together; hide the inside |
| Inheritance | a Savings account **is an** Account |
| Polymorphism | same call, different behaviour: `shape.area()` |
| Abstraction | show what it does, not how |

**Composition** ("has a") is often better than inheritance ("is a"). A car *has an* engine.

## Methods

- Instance method: gets `self`.
- `@classmethod`: gets the class; often another way to build objects (`from_csv`).
- `@staticmethod`: gets neither; just lives there.

## Special ("dunder") methods

`__len__`, `__getitem__`, `__eq__`, `__add__`, `__call__`, `__repr__` let your objects work with `len()`, `[]`, `==`, `+` and so on.

`@dataclass` writes `__init__`, `__repr__` and `__eq__` for you.
!! A mutable *class* attribute (`items = []`) is shared by all objects. Create it in `__init__`.
!! If you define `__eq__` without `__hash__`, objects can't go into sets or be dict keys.
%% **A-PIE**: Abstraction, Polymorphism, Inheritance, Encapsulation.
Q: What is the difference between a class method and a static method?
A: A class method gets the class as its first argument, so it can create objects or use class data, and works with subclasses. A static method gets nothing automatically; it is a plain function kept in the class because it belongs there by topic.
Q: What is MRO?
A: Method resolution order: the order in which Python searches classes for an attribute with multiple inheritance. It uses the C3 algorithm, which keeps children before parents and left before right. `ClassName.__mro__` shows it, and `super()` follows it.
Q: When would you avoid inheritance?
A: When the relation isn't truly "is a", or I only want to reuse code. Deep trees are hard to follow, and a change in the parent breaks children. Composition, passing in the object I need, is more flexible and easier to test.
? Which method is called by `obj[3]`?
- __call__
- __len__
+ __getitem__
- __iter__
= Square brackets map to __getitem__.
? A class attribute `tags = []` is appended to through one instance. Other instances
- are unaffected
+ see the change too
- raise an error
- get a copy
= They all share the one list that lives on the class.

=== concurrency-memory | The GIL, concurrency and memory | 2
> For waiting, use threads or async. For heavy calculation, use processes, or libraries that run outside Python.
@ One pen shared by many writers (the GIL). Only one can write at a time. If they spend most of their time waiting for the post, sharing is fine. If all want to write non-stop, buy more pens (processes).
The **global interpreter lock** lets only one thread run Python bytecode at a time in the standard build. It is released during input/output, and inside many NumPy operations.

| Work | Use | Example |
|---|---|---|
| Waiting (network, disk) | threads or `asyncio` | 500 web requests |
| Calculating in pure Python | processes | parsing millions of rows |
| Arrays | NumPy | already runs in C |

```python
from concurrent.futures import ThreadPoolExecutor
import time
def fetch(i): time.sleep(0.05); return i * i
t = time.perf_counter()
with ThreadPoolExecutor(10) as ex: print(list(ex.map(fetch, range(10))))
print(time.perf_counter() - t < 0.4)      # True: 10 waits at the same time
```

**asyncio** runs many waiting tasks in *one* thread: `await` says "I'm waiting, let others go on". It needs libraries made for it.

A **free-threaded** build without the GIL arrived as an experiment in Python 3.13 and is officially supported since 3.14. It isn't the default, and some packages are still adapting.

## Memory

- Objects are freed when their **reference count** reaches 0. A **cycle collector** handles objects that point at each other.
- A list of ints stores pointers to objects; a NumPy array stores raw numbers. A million integers: about 35 MB against 8 MB.
- Use generators, `del` big objects, smaller dtypes, and `tracemalloc` to find leaks.
!! Threads don't speed up pure Python calculations. They may even slow them down.
!! Two threads changing the same variable can lose updates (**race condition**). Use a `Lock` or a `Queue`.
%% **Waiting → threads. Working → processes.**
Q: What is the GIL, and how do you work around it?
A: A lock in CPython that lets one thread at a time execute Python bytecode, which keeps memory management simple and safe. It hurts CPU-heavy threaded code, not I/O-heavy code. Ways round: processes, vectorised libraries (NumPy, Polars), compiled code (Numba, Cython), or the newer free-threaded builds.
Q: Threads or asyncio for calling 1,000 APIs?
A: Both work, since it's all waiting. Asyncio with a library such as httpx handles thousands of connections cheaply in one thread, but all code must be async. A thread pool of 20 to 50 is simpler to add to existing code. Either way I'd limit parallel calls, set timeouts, and retry with growing pauses.
? You have to resize 100,000 images with pure Python code on an 8-core machine. Best choice?
- Threads
- asyncio
+ A process pool
- A single loop
= It is CPU work, so only separate processes use all the cores.
? When does CPython free an ordinary object?
- At the end of the program, all at once
+ When its reference count drops to zero
- Every 60 seconds
- When you call print
= The cycle collector then deals with groups of objects that refer to each other.

=== errors-testing | Errors, debugging and tests | 1
> Fail early with a clear message, catch only what you can handle, and let small tests guard your code.
@ A circuit breaker. It cuts off at the fault and shows you which one, instead of letting the house burn quietly.
Three kinds of error: **syntax** (won't start), **runtime** (stops while running), **semantic** (runs, but gives the wrong answer). The last is the worst.

```python
def ratio(a, b):
    try:
        return a / b
    except ZeroDivisionError:
        return None                 # we know what this means here
    finally:
        pass                        # clean-up runs in every case
print(ratio(6, 3), ratio(1, 0))     # 2.0 None
```

- `raise ValueError("Age can't be negative")`: complain early.
- `except Exception: pass` hides bugs. Avoid it.
- `else` runs when no error occurred.

## Tests with pytest

```python
import pytest
def clean_price(s): return float(s.replace("₹", "").replace(",", ""))
@pytest.mark.parametrize("raw,want", [("₹1,200", 1200.0), ("99", 99.0)])
def test_clean_price(raw, want): assert clean_price(raw) == want
def test_bad_input():
    with pytest.raises(ValueError): clean_price("free")
```

**Unit**: one function. **Integration**: parts together. **Fixture**: reusable set-up. **Mock**: a stand-in for a slow or outside thing.

## Finding a bug

Reproduce it → make it smaller → read the traceback from the **bottom** up → `breakpoint()` and step (`n` next, `s` step in, `c` continue, `p x` print) → fix → add a test so it never returns.

Use `logging` rather than `print`: it has levels, times and can be turned down.
!! For data code, also test the *data*: no missing keys, sensible ranges, expected columns.
!! Don't use `assert` to check user input. It disappears when Python runs with `-O`.
%% **Reproduce, reduce, read, fix, test.**
Q: How do you test a data science codebase?
A: Unit tests for cleaning and feature functions with tiny hand-made tables, including empty and missing cases. Checks on data at each stage (schema, ranges, uniqueness). Tests on the model: it can overfit a tiny set, its output has the right shape and range, it beats a baseline, and predictions change sensibly when an input changes. All run automatically on every commit.
Q: What is the difference between an error and an exception in Python?
A: A syntax error stops the program before it runs. An exception happens while running and can be caught and handled. I catch specific exceptions close to where I can do something useful, and let the rest rise to a place that logs them.
? Where in a traceback do you usually find the actual error message?
- The first line
+ The last line
- The middle
- In a separate file
= Python prints the calls from oldest to newest, with the error at the end.
? Which is the best way to handle a missing file?
- except: pass
+ except FileNotFoundError: and give a clear message
- ignore it
- wrap the entire program in try and ignore errors
= Catch the specific error you expect and know how to handle.

=== numpy | NumPy: arrays, broadcasting, vectorising | 1
> Work on whole arrays at once. It's shorter, and often 10 to 100 times faster than a loop.
@ Stamping 1,000 letters one by one, or running the sheet through a printing press.
```python
import numpy as np
a = np.arange(12).reshape(3, 4)
print(a.shape, a[1, 2], a[:, 0], a[a > 8])    # (3, 4) 6 [0 4 8] [ 9 10 11]
print(a.sum(axis=0))    # down the rows: one number per column  [12 15 18 21]
print(a.sum(axis=1))    # across the columns: one per row       [ 6 22 38]
```

**The axis you name is the one that disappears.**

## Broadcasting

Shapes are compared from the right. Two sizes fit if they are equal or one of them is 1. Missing dimensions count as 1.

::fig broadcast || (3, 4) with (4,): the row is stretched down. (3, 4) with (3, 1): the column is stretched across.

| A | B | Result |
|---|---|---|
| (3, 4) | (4,) | (3, 4) |
| (3, 4) | (3, 1) | (3, 4) |
| (3, 4) | (3,) | **error** |

```python
import numpy as np
X = np.random.default_rng(0).normal(5, 2, (100, 3))
Z = (X - X.mean(axis=0)) / X.std(axis=0)       # standardise all columns at once
print(Z.mean(axis=0).round(6) + 0, Z.std(axis=0).round(6))
A, B = np.random.rand(4, 2), np.random.rand(5, 2)
D = np.sqrt(((A[:, None] - B[None]) ** 2).sum(-1))   # all pairwise distances
print(D.shape)                                  # (4, 5)
```

## View or copy?

A slice is a **view**: change it, and the original changes. Boolean or list indexing makes a **copy**.

## Good to know

`*` multiplies elements; `@` is matrix multiplication. `np.where(cond, a, b)` picks element by element. `np.einsum` writes any sum of products. Set a seed with `np.random.default_rng(42)`.
!! `a[0:2]` shares memory with `a`. Use `.copy()` if you'll change it.
!! Integers overflow silently in NumPy: `np.array([200], dtype=np.uint8) + np.uint8(100)` gives 44.
%% **The named axis vanishes. Shapes line up from the right.**
Q: Why is NumPy faster than Python lists?
A: The data sits in one block of memory with a single type, so there are no pointers to chase and no type checks for each element. Loops run in compiled C, using vector instructions and sometimes several cores. The gain disappears if you loop over elements in Python.
Q: Compute the Euclidean distance between two points in Python.
A: `np.linalg.norm(p - q)` with arrays, or `math.dist(p, q)` with plain sequences. By hand: `sum((a - b) ** 2 for a, b in zip(p, q)) ** 0.5`.
? Arrays of shape (5, 3) and (5,) are added. The result is
- shape (5, 3)
- shape (5, 5)
+ an error
- shape (3, 5)
= From the right: 3 against 5 don't match. Reshape the second to (5, 1).
? For a of shape (2, 3, 4), what is the shape of `a.mean(axis=1)`?
+ (2, 4)
- (3, 4)
- (2, 3)
- (2, 1, 4)
= The named axis (size 3) disappears.

=== pandas-basics | pandas: selecting, cleaning, combining | 1
> A DataFrame is a table with labelled rows and columns. Learn to select, filter, assign and join, and you can do most of the job.
@ A spreadsheet you talk to. "Show me rows where the city is Pune, just the name and amount, largest first."
```python
import pandas as pd
df = pd.DataFrame({"name": ["Asha", "Ravi", "Mei", "Tom"], "city": ["Pune", "Delhi", "Pune", None],
                   "amount": [250, 400, None, 100], "date": ["2026-01-05", "2026-01-20", "2026-02-02", "2026-02-10"]})
print(df.loc[df["city"] == "Pune", ["name", "amount"]].shape)   # (2, 2)
df["date"] = pd.to_datetime(df["date"])
df["month"] = df["date"].dt.month
df["amount"] = df["amount"].fillna(df["amount"].median())
print(df.sort_values("amount", ascending=False).head(1)["name"].item())   # Ravi
print(df.isna().sum().sum())     # 1: the missing city
```

## loc or iloc?

- `loc`: by **label**; the end of a slice is **included**.
- `iloc`: by **position**; the end is **excluded**.

## Joining

```python
import pandas as pd
orders = pd.DataFrame({"id": [1, 2, 3], "cust": [10, 11, 99]})
custs = pd.DataFrame({"cust": [10, 11, 12], "name": ["Asha", "Ravi", "Mei"]})
m = orders.merge(custs, on="cust", how="left", indicator=True, validate="many_to_one")
print(m["_merge"].value_counts()["left_only"])   # 1 order without a customer
```

`merge` joins on keys. `concat` stacks tables. `validate` catches unexpected duplicates.

## Filter with several conditions

`df[(df.a > 1) & (df.b == "x")]`. Use `&`, `|`, `~` and brackets, not `and`, `or`. Or `df.query("a > 1 and b == 'x'")`.
!! `df[df.a > 1]["b"] = 0` changes a temporary copy, not `df`. Write `df.loc[df.a > 1, "b"] = 0`.
!! Duplicate keys on both sides multiply rows. Compare the row count before and after each merge.
%% **loc = label. iloc = integer.**
Q: What is the difference between merge, join and concat?
A: `merge` combines on column values, like an SQL join. `join` is a short form that uses the index. `concat` glues tables together along an axis, rows on rows or columns next to columns, without matching keys other than the index.
Q: Your DataFrame uses too much memory. What do you do?
A: Load only the columns I need (`usecols`), use smaller types (`int32`, `float32`), turn repeated strings into `category`, which can save 90%, and read Parquet instead of CSV. If it's still too big: process in chunks, or switch to Polars, DuckDB or Spark.
? With index 0..9, what does `df.loc[2:5]` return?
- 3 rows
+ 4 rows
- 5 rows
- 2 rows
= loc includes the end label: 2, 3, 4, 5. iloc[2:5] gives 3 rows.
? A left merge of 100 orders with a customer table returns 130 rows. The cause is
- missing customers
+ duplicate customer keys in the right table
- a wrong data type
- missing customer keys in the orders table
= Each duplicate match creates another row. Use validate="many_to_one" to catch it.

=== pandas-groupby | pandas: groupby, window and reshape | 1
> Split into groups, apply a calculation, combine the answers.
@ Sorting coins into jars by type, counting each jar, and writing one summary line per jar.
```python
import pandas as pd
df = pd.DataFrame({"dept": ["A", "A", "A", "A", "B", "B"], "name": list("uvwxyz"),
                   "salary": [50, 60, 55, 70, 80, 90]})
print(df.groupby("dept", as_index=False).agg(avg=("salary", "mean"), n=("name", "count")))
```

## agg, transform, filter

| Method | Returns | Use |
|---|---|---|
| `agg` | one row per group | summary table |
| `transform` | same length as the input | add a group value to each row |
| `filter` | the rows of groups that pass | drop small groups |

```python
import pandas as pd
df = pd.DataFrame({"dept": ["A", "A", "A", "A", "B", "B"], "salary": [50, 60, 55, 70, 80, 90]})
df["share"] = df["salary"] / df.groupby("dept")["salary"].transform("sum")
# top 3 per group: a favourite question
top = df.sort_values("salary", ascending=False).groupby("dept").head(3)
print(len(top))                                                            # 5
# the same with ranks, keeping ties
print((df.groupby("dept")["salary"].rank(method="dense", ascending=False) <= 3).sum())   # 5
```

## Windows over time

```python
import pandas as pd
s = pd.DataFrame({"shop": ["x"] * 4, "sales": [10, 20, 30, 40]})
g = s.groupby("shop")["sales"]
s["prev"] = g.shift(1)                              # lag
s["change"] = g.pct_change()
s["avg_prev2"] = g.transform(lambda v: v.shift(1).rolling(2).mean())   # past values only
s["running"] = g.cumsum()
print(s.iloc[3].tolist())      # ['x', 40, 30.0, 0.333..., 25.0, 100]
```

## Reshape

`pivot_table` (long → wide, with totals), `melt` (wide → long), `stack` and `unstack`, `pd.crosstab` for counts.
!! `groupby` drops rows with a missing key by default. Pass `dropna=False` to keep them.
!! `apply` with a Python function is slow. Look for a built-in first.
%% **Split, apply, combine.** agg shrinks, transform keeps.
Q: Find the top 3 salaries in each category.
A: `df.sort_values("salary", ascending=False).groupby("category").head(3)` keeps whole rows. For values only: `df.groupby("category")["salary"].nlargest(3)`. I'd ask how to treat ties. If tied people should all count, use `rank(method="dense", ascending=False) <= 3` per group.
Q: What is the difference between transform and apply?
A: `transform` must return one value per input row (or one value that is spread over the group), so it lines up with the original table: ideal for new columns. `apply` can return anything, so it is flexible but slower. `agg` gives one row per group.
? You want to add each department's average salary as a column in the original table. Use
- groupby().agg()
+ groupby().transform("mean")
- pivot_table(aggfunc="mean")
- melt
= transform returns a result with the same length and index as the input.
? Which turns monthly columns into rows?
- pivot
+ melt
- merge
- unstack
= melt goes from wide to long.

=== python-performance | Writing fast, clean Python | 2
> Measure first. Then use a better algorithm, then vectorise, then compile or parallelise. In that order.
@ Late for work every day? Before you buy a faster car, check whether you're taking the longest road.
::flow Measure: cProfile, %timeit > Algorithm: list → set, avoid nested loops > Vectorise: NumPy, pandas > Tools: Numba, Polars, DuckDB > Parallel: processes, Dask, Spark

```python
import timeit
setup = "data = list(range(5000)); s = set(data)"
slow = timeit.timeit("4999 in data", setup, number=2000)
fast = timeit.timeit("4999 in s", setup, number=2000)
print(slow > 20 * fast)       # True
```

## Common wins

| Slow | Fast |
|---|---|
| `for i, row in df.iterrows()` | column maths, or `itertuples` if you must |
| `s += piece` in a long loop | `"".join(pieces)` |
| `x in big_list` | `x in big_set` |
| appending to an array in a loop | collect in a list, convert once |
| `df.apply(f, axis=1)` | `np.where`, `np.select` |

**Numba** compiles number-heavy loops with one decorator. **Dask** splits work that doesn't fit in memory. **Polars** and **DuckDB** use all cores and are often much faster than pandas on one machine.

## Style that interviewers notice

Clear names. Small functions that do one thing. Type hints: `def mean(xs: list[float]) -> float`. A docstring that says *why*. No magic numbers. Follow PEP 8 and let `ruff` format it.

## Environments

One isolated environment per project, with pinned versions. **uv** does it all, fast: `uv init`, `uv add pandas`, `uv run main.py`; it writes a `uv.lock`, so everyone gets the same versions. Older ways: `venv` + `pip` + `requirements.txt`, Pipenv, Poetry, conda.
!! "Premature optimisation is the root of much evil." Clear code first; speed up only what the profiler points at.
!! Never install packages into the system Python.
%% **Measure → algorithm → vectorise → compile → parallel.**
Q: A pandas script takes 40 minutes. How do you speed it up?
A: Profile to find the slow lines; usually a row-wise `apply`, a loop or repeated merges. Replace with vectorised operations, filter early, use categories, avoid repeating work. Read Parquet with only the needed columns. If it's still slow, move the heavy joins and aggregations to DuckDB or Polars, and to Spark only if the data truly outgrows one machine.
Q: Why use a virtual environment?
A: Projects need different versions of the same package. An environment isolates them, a lock file makes them reproducible on another machine or in production, and the system's own Python stays untouched.
? You need to test 1 million IDs for membership in a list of 100,000. The best improvement is
- multithreading
+ converting the list to a set
- a faster computer
- sorting the million IDs
= Each check drops from O(n) to O(1).
? Which is usually the fastest way to compute `c = a * b` for two DataFrame columns?
- iterrows
- apply with axis=1
+ df["a"] * df["b"]
- a list comprehension over df.values
= Column arithmetic runs in compiled code.
