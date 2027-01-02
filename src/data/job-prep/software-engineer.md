---
name: Software engineer and developer
icon: code-xml
order: 3
kinds: software-engineer
line: Turn a need into working software, and keep it working as people come to depend on it.
titles: software developer, SDE, programmer, backend, frontend or full-stack developer, and Java, Python, Android or web developer
topics: technology/algorithms, technology/operating-systems, technology/databases, technology/software-engineering
tracks: dsa, cs-fundamentals, python, sql, system-design, interview-craft
lessons: arrays-stacks-queues-lists, hashing, trees-bst-heaps, graph-traversals, greedy-divide-dp, processes-and-threads, transactions-and-concurrency
role: software-engineer
videos:
refs:
  - roadmap.sh, paths for backend, frontend and full stack | https://roadmap.sh/
  - MDN Web Docs, the reference for the web | https://developer.mozilla.org/
  - Dev.java, Oracle's own Java tutorials | https://dev.java/learn/
  - The Odin Project, a complete free web course | https://www.theodinproject.com/
  - Pro Git, the free book | https://git-scm.com/book/en/v2
---
## What the work is like

Writing new code is the smaller part of the day. You also read other people's code, ask what a request really means, review changes, chase a fault through logs, and talk about trade-offs. "Developer" and "engineer" mean the same in most Indian job posts. The level matters more than the word.

| Level | Typical experience | What is expected |
|---|---|---|
| SDE 1, associate, trainee | 0 to 2 years | Finishes well-described tasks with some help, writes tests, asks good questions |
| SDE 2, senior associate | 2 to 5 years | Owns a feature from design to production, reviews others |
| SDE 3, senior, lead | 5 years and more | Designs systems, lowers risk, makes the people around them better |

These ranges vary a lot between companies, so treat them as a guide.

**Service and product companies.** IT services firms hire many freshers through campus and off-campus drives, train them, and place them on clients' projects. Product companies and startups hire fewer, and test coding harder. Both are good starts. What counts later is what you built and learned there.

## What to learn, in order

1. **One language, properly.** Java, Python, JavaScript or C++. Go deep enough to explain its collections, its errors and its memory.
2. **Data structures and algorithms.** Arrays, strings, hash maps, two pointers, stacks, linked lists, trees, graphs, recursion and basic dynamic programming.
3. **Git.** Branches, pull requests, and undoing a mistake.
4. **Databases.** SQL joins, indexes, transactions.
5. **One framework.** Spring Boot, Django, FastAPI, Express or React: the one that your target jobs name.
6. **How the machine works.** Processes, threads, memory, and HTTP.
7. **Testing and deployment.** Unit tests, Docker, a simple pipeline, one cloud service.
8. **System design.** Needed from about two or three years of experience.

## Solve it the way interviewers want to hear it

"Given a list of numbers and a target, find two numbers that add up to it."

1. **Repeat and ask.** Can numbers repeat? Is there always an answer? Do you want the positions or the values? How long is the list?
2. **Start simple, and say its cost.** Try every pair: O(n²) time, no extra memory.
3. **Find the waste.** For each number you search the rest for its partner. A hash map remembers what you have seen and answers that at once.
4. **Write it cleanly, then walk through an example.**

```python
def two_sum(nums, target):
    seen = {}                       # number -> its position
    for i, n in enumerate(nums):
        if target - n in seen:
            return [seen[target - n], i]
        seen[n] = i
    return []

print(two_sum([2, 7, 11, 15], 9))   # the usual case
print(two_sum([3, 3], 6))           # the same number twice
print(two_sum([1, 2], 10))          # no answer
```

5. **Finish with cost and edges.** O(n) time and O(n) memory. Tested with repeats and with no answer.

Thinking aloud matters as much as the code. An interviewer can help someone whose thoughts they can follow.

## A path for freshers: 16 weeks, two to three hours a day

- **Weeks 1 to 3:** your language, with small programs every day.
- **Weeks 4 to 9:** data structures and algorithms, two problems a day, one new and one from last week. About 120 problems understood well beat 500 copied.
- **Weeks 6 to 7:** SQL and Git, alongside.
- **Weeks 8 to 12:** one real project: a small service with a database, login, tests and a live address.
- **Weeks 13 and 14:** operating systems, networks, databases and object-oriented design, for the theory round.
- **Weeks 15 and 16:** mock interviews, your CV, and applications every weekday.

**A project that stands out** solves a real problem for someone, has users (five is enough), a clear readme, tests, and a live link. Be ready to explain every line and the worst bug you met.

**Outside computer science?** Many teams hire from any branch on skill. Off-campus drives, internships and open-source work are the usual doors.

## A path for experienced people

- **2 to 5 years:** medium-level algorithm problems, one design round, and a deep talk on your own project. Prepare its numbers: how many requests, how fast, what failed, what you would change.
- **5 to 10 years:** system design carries the most weight. Practise by drawing systems that you use: a payment, a chat, a ticket booking rush.
- **Returning after a break:** say so in one plain line, and show something recent that you built.

## How hiring usually goes

1. An online test: aptitude and one or two coding problems, timed.
2. One to three technical rounds: live coding, theory, your project. Design too, for experienced people.
3. A round with the hiring manager: how you work, decide and disagree.
4. HR: pay, notice period, joining date. Ask for the offer in writing before you resign.
=== questions
## Language and design
Q: What are the four ideas of object-oriented programming, in plain words?
A: - **Encapsulation:** an object keeps its data to itself and offers methods to change it, so the rules can't be broken from outside.
- **Abstraction:** you see what it does, not how. You call `pay()` without knowing the bank's steps.
- **Inheritance:** a class builds on another.
- **Polymorphism:** the same call behaves as each object needs: `shape.area()` for a circle or a square.

Add a judgement: prefer composition when something *has a* part, and inheritance only when it truly *is a* kind of the other.
Q: What do the SOLID principles say?
A: One reason to change for each class; open to extension, closed to modification; a subtype must work wherever its parent does; small interfaces instead of one huge one; depend on abstractions, not on details.

Pick one and give a real example. Say a class both works out an invoice and emails it. Tax rules and mail templates change for different reasons, so split it.
Q: What is the difference between an abstract class and an interface in Java?
A: An abstract class can hold state and constructors, and a class can extend only one. An interface describes what something can do, and a class can implement many. Since Java 8, interfaces may have default methods, but still no instance fields. Use an abstract class for shared code among close relatives, and an interface for a shared ability among unrelated classes.
Q: How does a hash map work, and what happens when two keys collide?
A: The key's hash picks a bucket in an array. If two keys land in the same bucket, they share it, in a list or a tree, and `equals` tells them apart. Lookups take constant time on average and get slower when many keys collide. When the map fills past a limit, it grows and places the keys again.

In Java, if you override `equals` you must override `hashCode`, or the map may not find a key that you put in.
## Systems
Q: What is the difference between a process and a thread?
A: A process has its own memory. Threads live inside a process and share its memory. So threads are cheaper to create and can share data easily, but they can also spoil each other's data. A crash usually takes down the whole process, but not other processes.
Q: What is a race condition? Show one and fix it.
A: The result depends on who gets there first. Two threads read a balance of 100, each adds 50, and both write 150: one deposit is lost.

Fix it by making read, change and write one unbreakable step: a lock, an atomic operation, or in a database `UPDATE accounts SET balance = balance + 50 WHERE id = 7`, which the database does safely by itself.
Q: What is a deadlock, and how do you avoid it?
A: Two threads each hold what the other needs, and wait for ever. The simplest prevention is to take locks in the same order everywhere. Others are time limits on waiting, holding locks briefly, and using one lock in place of two.
Q: What does a database index do, and why not index every column?
A: It is a sorted structure, usually a B-tree, that lets the database find rows without reading the whole table. But each index takes space and must be updated on every insert, update and delete. Index the columns that you filter, join or sort by often, and check with `EXPLAIN` that the index is really used.
Q: What do the letters in ACID mean?
A: Atomic: all of it happens or none. Consistent: the rules of the database hold before and after. Isolated: transactions running together don't see each other's half-done work, as far as the isolation level promises. Durable: once committed, it survives a crash. A money transfer shows all four.
Q: What makes an API RESTful, and what does each common method do?
A: Addresses name things (`/orders/42`), methods say what to do, and the server keeps no memory of the client between requests.

GET reads, POST creates, PUT replaces, PATCH changes a part, DELETE removes. GET, PUT and DELETE can be repeated without a further effect. Use the status code properly: 201 created, 400 bad input, 404 not found, 409 conflict.
## Design, for experienced people
Q: Design a URL shortener.
A: **Ask:** how many links a day, how many reads for each write, do links expire, is there tracking? Say 10 million new links a month and 100 reads for each.

**Numbers:** 10 million a month is about 4 writes and 400 reads a second. Seven characters from 62 give about 3.5 trillion codes, which is plenty.

**Core:** a service turns a unique number into base 62 and stores code and address. A read looks in a cache first, then in the database, and answers with a redirect.

**Choices:** a 301 redirect is cached by browsers, which saves load but hides repeat visits. A 302 keeps the counts. A counter needs care with several servers, so hand each server a block of numbers.

**Then talk about** harmful links, rate limits, and what happens when the cache goes down.
Q: How would you handle a sudden rush, such as ticket booking opening at 10 AM?
A: Protect the part that must be right, which is the seat count. Put a queue or waiting room in front, serve the event page from a cache or CDN, and reserve a seat for a few minutes with an atomic update, so that no seat is sold twice. Make payment requests safe to repeat. Slow down gracefully: a clear "you are number 812" is better than a page that fails. Load test before the day.
Q: SQL or NoSQL?
A: Start from the data and the questions you will ask of it. SQL suits related data, transactions and questions you can't predict. Key-value and document stores suit very large, simple lookups by a known key, or records whose shape varies. "NoSQL is faster" is not an answer. For most new products a relational database is the safe start.
## On the job
Q: How do you find the cause of a bug that you can't reproduce?
A: Collect facts first: when, who, which version, what changed. Read logs and metrics around the time. Form one guess at a time and look for the evidence that would prove it wrong. Add logging where you are blind. Time zones, race conditions, old cached data and unusual input are common causes. Once found, write a test that fails, then fix it.
Q: What do you look for in a code review?
A: Does it do the right thing, and what happens when it fails? Is it tested? Will the next person understand it? Security and data loss come before style, and a tool should handle style. I ask questions instead of giving orders, and I say what is good as well.
Q: Tell me about a time you disagreed with a technical decision.
A: Use a true story in four parts: the situation, what you thought and the evidence you brought, how it was decided, and what happened after. The best stories end with commitment to the decision, even if it wasn't yours, and with something that you learned.
=== quiz
? What is the average time to look up a key in a hash map?
+ O(1)
- O(log n)
- O(n)
- O(n log n)
= The hash points straight at the bucket. The worst case, with many collisions, is slower.
? Two threads each add 1 to a shared counter 1,000 times without a lock. What is the final value?
- Always 2,000
- Always 1,000
+ It may be less than 2,000
- It always crashes
= Updates can overwrite each other, so some are lost.
? Which HTTP method should be safe to send twice with the same effect as once?
- POST
+ PUT
- None of them
- Only CONNECT
= PUT replaces the thing with what you send, so a repeat changes nothing more.
? An index on a column makes which operation slower?
- Finding a row by that column
- Sorting by that column
+ Inserting a row
- Joining on that column
= The index must be updated along with the table.
? You need to check whether brackets in a text are balanced. Which structure fits best?
- Queue
+ Stack
- Heap
- Graph
= The last bracket opened must be the first one closed.
? Searching a sorted array of 1,000,000 numbers by halving takes about how many steps?
- 10
+ 20
- 1,000
- 500,000
= 2 to the power 20 is a little over a million.
? In Java, you override equals but not hashCode. What can go wrong?
- The code won't compile
+ A hash map may not find an equal key
- equals is ignored everywhere
- Sorting fails
= Equal objects must have equal hashes, or they are looked for in the wrong bucket.
? What should you do first when given a coding problem in an interview?
- Write the code at once
+ Ask about the input and repeat the problem in your own words
- Name the best algorithm
- Ask for a hint
= It avoids solving the wrong problem, and it is how good engineers work.
