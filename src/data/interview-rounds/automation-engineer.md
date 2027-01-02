name: QA automation engineer and SDET
icon: bot
role: automation-engineer
prep: software-testing
order: 5
line: Code, Selenium and Playwright, API tests, frameworks and pipelines, up to leading quality engineering.

=== fresher
> Coding at an easy level, test design, and one small project on GitHub put you ahead.
- Online test | two coding problems, aptitude, questions on basics | /interview/aptitude
- Technical round | language basics, test design, Selenium or Playwright | /interview/test-automation
- HR | learning, location, shifts | /interview/hr-round
~ aptitude/apt-numbers, test-automation/locators-waits, test-automation/sdet-coding, testing/test-design, cs-fundamentals/oop-solid, cs-fundamentals/git
## concepts
Q: findElement and findElements: what is the difference when nothing matches?
A: `findElement` throws a NoSuchElementException. `findElements` returns an empty list. So to check that something is **absent**, I use the second and compare the size with zero, rather than catch an error. With an implicit wait set, both look for the full time before giving up, which makes checks for absence slow.
Q: What are the four ideas of object-oriented programming, with examples from test code?
A: **Encapsulation:** a page object hides its locators and shows actions. **Inheritance:** all pages extend a base page with waiting and screenshots. **Polymorphism:** a test holds a `WebDriver` and runs on Chrome or Firefox. **Abstraction:** a `PaymentMethod` interface says what paying means, and card and UPI each do it their way. I'd add that I prefer giving an object what it needs over deep inheritance.
Q: Close and quit: what is the difference?
A: `close()` shuts the current window. `quit()` shuts all windows and ends the driver's session. If tests use only `close()`, driver processes stay behind, and after some days the build machine runs out of memory. So `quit()` belongs in the clean-up that always runs, also after a failure.
## code
Q: Count how often each character appears, and return the first that appears once.
A: Count in one walk, look in a second.
```python
from collections import Counter
def first_single(s):
    n = Counter(s)
    return next((c for c in s if n[c] == 1), None)
assert first_single("swiss") == "w" and first_single("aabb") is None and first_single("") is None
```
Time grows with the length. I ask whether capitals and small letters are the same, and I name the tests: empty, all repeated, the single one at the end.
Q: Check whether brackets in a text are balanced.
A: Push each opening one, and match each closing one with the last that was opened.
```python
def balanced(s):
    pair, stack = {")": "(", "]": "[", "}": "{"}, []
    for c in s:
        if c in "([{": stack.append(c)
        elif c in pair and (not stack or stack.pop() != pair[c]): return False
    return not stack
assert balanced("{[()]}") and not balanced("(]") and not balanced("((") and balanced("")
```
The last case many forget is an opening bracket that's never closed, which is why the end checks for an empty stack.
## project
Q: Show me a test you're proud of.
A: Open your repository and walk through one: what it proves, how it makes its own data, how it waits, what its failure message says. Then break the product on purpose, or describe it, and show that the message points at the cause. One clear test says more than 200 that log in and out.

=== mid
> Two to five years. Live coding, your framework in detail, API tests and pipelines.
- Coding | easy to medium, then tests for it | /interview/test-automation/sdet-coding
- Automation depth | waits, parallel runs, framework | /interview/test-automation/frameworks
- API and test design | a service, its cases, its data | /interview/test-automation/api-contract-automation
- Manager and HR | releases, ownership | /interview/leading/managerial-round
~ test-automation/selenium-playwright, test-automation/frameworks, test-automation/pipelines-flaky, test-automation/api-contract-automation, dsa/hashing
## concepts
Q: How does your framework run on different environments and browsers without code changes?
A: Everything that differs lives outside the tests: address, browser, number of workers and users come from a settings file or environment variables, with sensible defaults. A factory reads them and builds the driver. Passwords come from the pipeline's secret store. In the pipeline one job is repeated over a list of browsers. I check it with a simple rule: a new environment must need a new file, and no new code.
Q: How do you test an app on Android and iPhone with one suite?
A: Appium talks to both through the WebDriver standard. Flows are the same and locators differ, so each screen has one class with two sets of locators, by accessibility id where possible, since that can be the same on both. I run a small smoke set on real phones for each build, and a wider one at night on a device cloud. Infosys candidates, among others, [have reported](https://www.glassdoor.com/Interview/Infosys-Selenium-Automation-Test-Engineer-Interview-Questions-EI_IE7927.0,7_KO8,41.htm) questions on Appium's architecture.
Q: When would you use a mock in a test, and when is it dangerous?
A: I use one to reach states that are hard to produce (a bank that times out), to be fast, and to avoid costs such as real messages. It's dangerous when it no longer behaves like the real thing: tests stay green and production fails. So I keep it small, check it against a contract or recorded real answers, and keep a few tests with the real service.
## code
Q: Write a helper that tries again until a condition holds or time runs out.
A: This is what an explicit wait does inside. The message at the end matters, because that's what someone reads at 2 a.m.
```python
import time
def wait_until(check, timeout=5, every=0.1, what="condition"):
    end, last = time.monotonic() + timeout, None
    while time.monotonic() < end:
        try:
            value = check()
            if value: return value
        except Exception as e: last = e
        time.sleep(every)
    raise TimeoutError(f"{what} not met in {timeout} s; last error: {last}")
start = time.monotonic()
assert wait_until(lambda: time.monotonic() - start > 0.2) is True
```
I use the monotonic clock, since the ordinary one can be moved while the test runs.
Q: Find the customers whose order total in the report differs from the orders table.
A: Add up the orders first, then compare, and keep customers who are on one side only.
```sql
WITH o AS (SELECT customer_id, SUM(amount) AS total FROM orders GROUP BY customer_id)
SELECT COALESCE(o.customer_id, r.customer_id) AS customer_id, o.total, r.total AS reported
FROM o FULL OUTER JOIN report r ON r.customer_id = o.customer_id
WHERE o.total IS NULL OR r.total IS NULL OR ABS(o.total - r.total) > 0.01;
```
MySQL has no full join, so there I'd combine a left and a right join with UNION. The small tolerance avoids false alarms from rounding.
## design
Q: How would you test a food delivery app's order tracking?
A: **States:** placed, accepted, cooking, picked up, near, delivered, cancelled at each stage. I test each step and the forbidden ones at API level by sending events. **Order of events:** late, doubled, in the wrong order. **Map:** the rider stands still, loses signal, jumps. **Clock:** the estimate changes sensibly. **Two sides:** rider, restaurant and customer see the same state. Through the screen I keep only one happy path and one cancellation. Load: many riders sending their place each few seconds.
## manager
Q: Your test failed the build, and the developer says "just rerun it". What do you do?
A: I look first. If the evidence shows a false alarm, I take the test out of the gate, tell everyone and repair it, because my unreliable test cost them time. If it shows a true fault, I show the evidence. Rerunning without looking teaches the team that red means nothing. In the longer run I publish the list of unreliable tests and bring it down.

=== senior
> Senior SDET. You design test systems, write real code and influence how developers build.
- Coding | medium problems | /interview/dsa
- System design | a product, and how to test it at scale | /interview/software-design
- Test architecture | platform, data, speed, trust | /interview/test-automation/test-strategy
- Leadership | ownership, disagreement, mentoring | /interview/leading
~ test-automation/test-strategy, test-automation/pipelines-flaky, dsa/graphs, cs-fundamentals/docker-kubernetes, leading/tech-lead
## concepts
Q: How do you test a system that is "eventually consistent"?
A: I don't check at once and I don't sleep. I wait for the state with a limit that the product promised, such as five seconds, and fail if it's later. Then I test what users see in between: no double orders, no money missing, a clear "in progress". I send events twice and in the wrong order, and stop one service in the middle. At the end everything must agree, so a check compares both stores.
Q: How would you bring fault injection, or chaos testing, into a company for the first time?
A: Small and in the daytime. First a guess: "If the recommendation service dies, the home page still opens." I try it in the test system, with the team present, and a button that stops it. We repair what we learn, usually a missing timeout. Only after several clean runs, with good monitoring, would I try it on a small share of production. The aim is to confirm what we believe, and not to break things for show.
## code
Q: Design a class that runs tests in an order that respects what each needs, and finds circles.
A: It's a depth-first walk with three marks: new, in progress, done. Meeting one that's in progress means a circle.
```python
def run_order(needs):
    state, out = {}, []
    def visit(t, path):
        if state.get(t) == "done": return
        if state.get(t) == "busy": raise ValueError("circle: " + " > ".join(path + [t]))
        state[t] = "busy"
        for d in needs.get(t, []): visit(d, path + [t])
        state[t] = "done"; out.append(t)
    for t in needs: visit(t, [])
    return out
print(run_order({"refund": ["order"], "order": ["login"], "login": []}))   # ['login', 'order', 'refund']
```
Then I'd say that tests shouldn't need each other at all. Shared set-up belongs in fixtures, so that each test can run alone and in parallel.
## design
Q: Design a test platform that runs 50,000 tests for 300 developers, with answers in ten minutes.
A: **Choose:** map tests to code, run only what a change can touch, and everything at night. **Split:** share tests over workers by their past duration, so that all finish together. If the total is 50 hours and 10% is chosen, that's 300 minutes, so 30 busy workers reach ten minutes, and I'd plan 45. **Isolate:** each worker gets its own container and data. **Trust:** record every result, find unreliable tests by themselves, move them out and name an owner. **Show:** one page per change with the failure, the log and who owns it. **Cost:** cheap machines that may vanish, with jobs that can be repeated. Amazon candidates [have reported](https://leetcode.com/discuss/post/7629323/amazon-sdet-ii-interview-experience-chen-8w7b/) design rounds for scalable test systems.
## manager
Q: How do you get developers to write tests?
A: I make it easy and visible. I build the helpers, so a good test takes ten minutes. I pair on the first few. In reviews I ask, "Which test would fail if this line were wrong?" I show cases where a test saved a weekend. A rule on coverage alone gives empty tests, so I'd rather agree that each repaired bug comes with one test. After some months developers defend it themselves.

=== lead
> Automation or quality engineering lead. Direction, standards and a team that others come to for help.
- Architecture | tools, platform, several products | /interview/test-automation/test-strategy
- Coding or review | read code, find the weak point | /interview/test-automation/sdet-coding
- Leadership | roadmap, influence, hiring | /interview/leading/tech-lead
~ test-automation/test-strategy, leading/tech-lead, leading/planning-delivery, test-automation/selenium-playwright
## design
Q: Give me a one-year automation roadmap for a company with 2,000 manual cases and no pipeline.
A: **Months 1 to 2:** sort the cases by risk and use. Usually half can go. Choose one product and one tool. **Months 3 to 4:** 50 checks, mostly API, running on every change, and a smoke set of ten through the screen. **Months 5 to 8:** testers and developers add checks as part of each story, a second product joins. **Months 9 to 12:** parallel runs, test data on request, releases every week. I report time to release and faults that escaped. I don't promise a percentage of automation, because it says nothing about safety.
Q: How do you choose a test tool for the whole company?
A: Needs first: kinds of product, languages that people know, browsers and phones, what it must connect to. Two candidates, two weeks, the same five hard cases for each, tried by the people who will use them. I compare time to write, time to run, false alarms, help when it fails, cost, and how we'd leave it. Then a written choice with a date to look again. A tool that only I love will die when I change jobs.
## manager
Q: Management wants to replace manual testers with AI tools that write tests. What do you advise?
A: I'd try it honestly: one team, six weeks, before and after. In my experience such tools write the ordinary cases fast and help with locators and data, and they also produce tests that check nothing. Someone must still know what matters. So I'd propose using the saved time for risk and exploration, and I'd show the result with faults found and hours spent. Deciding on jobs before the trial would be guessing. Use your own findings here if you have them.

=== manager
> Quality engineering manager. People, budget, and quality built in by every team.
- People | growth, hiring SDETs, performance | /interview/leading/people-manager
- Strategy | quality across many teams | /interview/test-automation/test-strategy
- Stakeholders | product, engineering, security | /interview/leading/planning-delivery
~ leading/people-manager, leading/incidents-decisions, test-automation/test-strategy, leading/planning-delivery
## manager
Q: Should SDETs sit in product teams or in one central team?
A: In the product teams for daily work, because they learn the domain and are there when decisions are made. A small central group owns shared tools and standards. The risk of spreading out is loneliness and ten frameworks, so they meet every two weeks, review each other's work and have one career path. I've seen central teams become a queue. Whichever I choose, I'd look at how long a team waits for a test.
Q: How do you hire a good SDET?
A: I look for three things: writes clear code, thinks of what can go wrong, explains without blaming. A practical hour shows all three: a small service with two faults, and the task to test it with any tool. Then we talk about what they'd do with another day. I don't reject someone for a tool they haven't used. And I let a developer from the team take part, as they'll work together daily.
## design
Q: The company had four serious incidents this quarter. Where do you start?
A: I read all four reviews and look for what they share: changes without a slow rollout, a missing alert, one old module. I don't start with "more testing", since a faster way back often helps more. I'd pick two measures, such as gradual release with automatic stop, and tests for the one module, with owners and dates. I report monthly on failures per release and time to recover, and say early if a measure doesn't work.
