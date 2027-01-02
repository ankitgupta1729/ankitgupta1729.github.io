---
name: Software testing and QA
icon: bug
order: 1
kinds: qa
line: Find the faults before the customers do, by hand and with code.
titles: QA engineer, quality engineer, quality assurance engineer, test engineer, automation engineer, software tester and SDET
topics: technology/software-engineering
tracks: testing, test-automation, sql, python, cs-fundamentals, hr-round
lessons: relational-algebra-and-sql, application-layer
role: automation-engineer
videos:
  - 72nT2AjlS6s | QA manual testing, beginner to advanced | JVN Testing Tutorials
  - 25U-KUpWd1c | Selenium WebDriver with Java | Software Testing Mentor | PLL34mf651faPB-LyEP0-a7Avp_RHO0Lsm
refs:
  - ISTQB Foundation Level syllabus and sample papers, free | https://www.istqb.org/certifications/certified-tester-foundation-level/
  - Selenium documentation | https://www.selenium.dev/documentation/
  - Playwright documentation | https://playwright.dev/docs/intro
  - Postman Learning Center, for API testing | https://learning.postman.com/
  - Martin Fowler: the practical test pyramid | https://martinfowler.com/articles/practical-test-pyramid.html
---
## What the work is like

A tester asks one question all day: how could this go wrong for a real person? You read what the team plans to build, look for gaps in it, work out what to check, check it, and report what you find so clearly that a developer can fix it without calling you.

The job titles overlap, and employers use them loosely. Read the description, not only the title.

| Title | Mostly does | Code needed |
|---|---|---|
| Manual tester, QA analyst | Test cases, exploratory testing, bug reports, release checks | Little, but SQL helps |
| Automation or QA engineer | Scripts that test web pages, apps and APIs on every change | Java, Python or JavaScript |
| Quality engineer, SDET | Test frameworks, pipelines and testable design, close to a developer's job | As much as a developer |
| Performance tester | Load, speed and stability, with JMeter, k6 or Gatling | Some |

Fewer openings today are for manual testing alone. Start there if you like, but plan to learn automation within your first year.

## What to learn, in order

1. **How software is built.** Requirements, sprints, builds, releases, and where testing fits in each.
2. **Designing tests.** Equivalence classes, boundary values, decision tables and state transitions. This is the heart of the job, and the part freshers skip.
3. **Writing a good bug report.** Steps, expected result, actual result, evidence, severity.
4. **The web.** HTTP methods and status codes, cookies, the browser's developer tools.
5. **APIs with Postman.** Send requests, check the status, the body and the error cases.
6. **SQL.** Enough to check that what the screen shows is what the database holds: joins, grouping, filtering.
7. **One programming language.** Java is asked for most often with Selenium. Python and JavaScript are easier to begin with.
8. **One browser tool.** Selenium is the one most job posts name. Playwright and Cypress are newer and quicker to set up.
9. **Git and a pipeline.** Run your tests by themselves on every change, with GitHub Actions or Jenkins.

## Design tests like a professional

Suppose a form accepts ages from 18 to 60. Nobody can try every number, so divide them into groups that should behave alike, then test the edges, because that is where mistakes gather.

- **Equivalence classes:** below 18, from 18 to 60, above 60, and things that are not numbers.
- **Boundary values:** 17, 18, 60 and 61. Many testers add 19 and 59.
- **Awkward input:** an empty box, 18.5, -20, a very long number, spaces, letters, Hindi digits.

Six or eight well-chosen tests find more here than fifty random ones. An interviewer who asks you to "test this login page" or "test a lift" is looking for this habit: groups first, then edges, then the unusual.

A first automated test for the same rule takes a few lines. This one runs in the [code editor](/code):

```python
def can_register(age):
    return isinstance(age, int) and 18 <= age <= 60

cases = [(17, False), (18, True), (60, True), (61, False), (18.5, False), ("18", False)]
for value, expected in cases:
    got = can_register(value)
    print("pass" if got == expected else "FAIL", repr(value), got)
```

## A path for freshers: 12 weeks, two hours a day

- **Weeks 1 and 2:** testing basics and test design. Write test cases for a site you use, such as a train booking page.
- **Weeks 3 and 4:** the web, the browser's developer tools, Postman. Test a public practice API and note every error it returns.
- **Week 5:** SQL. Use the [coding lab](/interview/lab).
- **Weeks 6 to 8:** one language, up to functions, classes, files and errors.
- **Weeks 9 and 10:** Selenium or Playwright on a practice site. Use page objects from the start.
- **Week 11:** put it on GitHub and run it on every push.
- **Week 12:** practise the questions below aloud, and take the [mock interview](/interview/mock).

**What to show:** one repository with a small framework, a readme that says what is tested and why, ten strong bug reports, and a test plan of one page. That says more than a list of tools.

**Certificates:** the ISTQB Foundation Level is the one Indian job posts mention most. The exam has 40 questions in 60 minutes, and you need 26 right. It helps a fresher's CV pass the first filter. It doesn't replace practice, and many employers don't ask for it.

## A path for experienced testers

- **From manual to automation:** automate the regression tests you already run by hand. You know which ones matter, and that is an advantage a new developer lacks.
- **From automation to SDET:** learn data structures at an easy to medium level, design patterns, API and contract testing, Docker, and how to keep a large suite fast and trustworthy.
- **Towards lead:** be ready to talk about what you chose not to test, how you judged the risk of a release, and how you measured quality without counting bugs per person.
- **AI features:** products built on language models need testers who can judge answers that change each time. Learn about evaluation sets, and read the [lessons on language models](/interview/llms).

## How hiring usually goes

1. A screening call, or an online test with aptitude, basic code and testing questions.
2. A technical round: test design on a small example, bug reports, SQL, and questions on your project.
3. For automation roles, a live exercise: find an element, write a test, or solve an easy coding problem.
4. A round with the manager: how you handle a developer who says "it works on my machine", or a release date that can't move.
=== questions
## Basics
Q: What is the difference between quality assurance, quality control and testing?
A: Quality assurance improves **the way work is done**, so that fewer faults are made: standards, reviews, a clear definition of done. Quality control checks **the product** that came out. Testing is the largest part of quality control: running the software to find where it differs from what was expected.

In many companies "QA" is simply the name of the testing team, so say that you know both meanings.
Q: What is the difference between verification and validation?
A: **Verification:** are we building it right? It compares the work with the specification, often without running anything: reviews of requirements, design and code.

**Validation:** are we building the right thing? It checks with the running product that it does what the user needs. A feature can pass verification and still fail validation, because the specification itself was wrong.
Q: What are severity and priority? Give an example where they differ.
A: Severity is how badly the fault hurts the product. Priority is how soon it should be fixed.

- **Low severity, high priority:** the company's name is misspelt on the home page. Nothing breaks, but it should be fixed today.
- **High severity, low priority:** the app crashes when a report covers more than 50 years, which no customer has needed so far.
Q: What does a good bug report contain?
A: A title that says what goes wrong and where, the environment (build, device, browser), numbered steps from a known start, the expected result, the actual result, evidence such as a screenshot, log or request, how often it happens, and the severity.

The test of a good report: someone who has never seen the fault can make it happen on the first try.
Q: Explain smoke, sanity and regression testing.
A: - **Smoke:** a few quick checks on a new build to see whether it is worth testing at all. Does it open, can I log in, does the main page load?
- **Sanity:** a narrow, quick check that one change or fix works.
- **Regression:** a wider check that what worked before still works after a change. It is repeated at every release, which is why it is the first thing to automate.
Q: What is the life cycle of a bug?
A: New, assigned, open, fixed, ready for retest, then either closed or reopened. Side exits are duplicate, rejected (not a bug), cannot reproduce and deferred. The names differ between teams and tools, so add that you would follow the workflow the team has set in Jira or a similar tool.
## Designing tests
Q: How would you test a login page?
A: Ask first: who uses it, and what are the rules for passwords and lockouts? Then go through groups.

- **Works:** right name and password, Enter key and button, "remember me", log out.
- **Fails safely:** wrong password, unknown user, empty boxes, spaces, capital letters. The message shouldn't reveal whether the user exists.
- **Edges:** shortest and longest allowed password, special and non-English characters, pasted text.
- **Security:** the password is hidden and sent over HTTPS, repeated failures are slowed or locked, `' OR '1'='1` does nothing, the back button after logging out shows nothing private.
- **Everything else:** slow network, two tabs, screen reader and keyboard only, phone size, many users at once.

Finish by saying which five you would run first if you had ten minutes.
Q: When do you use a decision table?
A: When the result depends on a **combination** of conditions. Say a shop gives free delivery to members, or to anyone whose order is above ₹500. Two conditions give four columns: member or not, above ₹500 or not. Writing all four makes sure that none is forgotten, and often uncovers a case the requirement never mentioned.
Q: What is exploratory testing, and how is it different from random clicking?
A: You design, run and learn at the same time, with a stated mission and a time limit, such as "60 minutes on refunds with a part-paid order", and you take notes. What you learn from one test decides the next. Random clicking has no mission and no record, so nobody can repeat it or judge what was covered.
Q: There is no time to test everything before a release. What do you do?
A: Say so early, with facts. Then rank by risk: how likely a part is to break, and how much it would hurt if it did. New and changed code, payments, login and anything that loses data come first. Agree with the product owner on what is left untested, write it down, and suggest something that limits the damage, such as releasing to 5% of users first.
Q: How do you test something when there are no written requirements?
A: Find other sources of truth: the people who asked for it, the older version, similar products, standards, help pages, and the law where money or health is involved. Write down what you assume and get a quick yes from the product owner. Your questions often become the requirements.
## Automation and APIs
Q: Which tests should be automated, and which should not?
A: Automate what is repeated often, is stable, matters, and has a clear right answer: regression checks, calculations, the same test on many inputs, API checks.

Keep by hand what changes every week, what will run once, and what needs judgement, such as whether a page is confusing. Automation has a running cost, because every test must be kept working.
Q: What is the test pyramid?
A: Many fast unit tests at the bottom, fewer tests of services and APIs in the middle, and a small number of tests through the screen at the top. Tests through the screen are slow and break easily, so each should prove something that the lower layers can't. A suite with the shape upside down takes hours and is soon ignored.
Q: Explain implicit, explicit and fluent waits in Selenium. Why is Thread.sleep a bad idea?
A: - **Implicit:** one setting for the driver, which keeps looking for an element for up to a given time.
- **Explicit:** waits for a stated condition on one element, such as "can be clicked".
- **Fluent:** an explicit wait for which you also choose how often to look and which errors to ignore.

`Thread.sleep(5000)` always waits five seconds. It wastes time when the page is fast and still fails when the page is slow. Selenium's documentation also advises against mixing implicit and explicit waits, because the total wait becomes hard to predict.

```java
WebDriverWait wait = new WebDriverWait(driver, Duration.ofSeconds(10));
WebElement pay = wait.until(ExpectedConditions.elementToBeClickable(By.id("pay")));
pay.click();
```
Q: What is the Page Object Model?
A: Each page or part of a page gets a class that holds its locators and its actions, such as `loginAs(user, password)`. Tests call the actions and never touch a locator. When the page changes, you correct one class instead of fifty tests, and the tests read like sentences.
Q: A test passes sometimes and fails sometimes. How do you deal with it?
A: Treat it as a fault to find, not a reason to press "run again". Collect evidence: screenshots, logs, the time and the machine. The usual causes are waiting for the wrong thing, tests that share data or depend on order, real time and time zones, and outside services.

Move the test out of the blocking set while you look, so the team keeps trusting the rest. Sometimes the product really is unreliable, and the test has found a true race condition.
Q: What do you check in an API test, beyond the 200 status?
A: The body (right values, right types, nothing missing, nothing private that shouldn't be there), the headers, the time taken, and the effect, for example that the order is really in the database.

Then the unhappy paths: no token (401), a token without the right (403), a wrong id (404), bad input (400 or 422), and the same request sent twice. For payments that last one matters most: a repeat must not charge twice.
Q: PUT and POST: what is the difference, and why should a tester care?
A: PUT is meant to be **idempotent**: sending the same request twice leaves the same result as sending it once. POST usually creates something new each time. So a tester repeats both. Two identical PUTs must leave one record, and two identical POSTs to create an order need a clear rule, often an idempotency key.
## On the job
Q: A developer says your bug is not a bug. What do you do?
A: Go back to the evidence, not the argument. Show it happening, point to the requirement or to what the user would experience, and ask what they see. If the requirement is unclear, the product owner decides. If I was wrong, I close it and add what I learned to the test notes. The aim is a good product, not a won argument.
Q: A serious fault was found in production in an area you tested. How do you answer?
A: Calmly and in order. Help to limit the damage and reproduce the fault. Add a test that would have caught it. Then look at why it got through: an unclear requirement, a missing environment, test data that was too clean, no time. Change the process at that point. Interviewers listen for ownership without blame, in either direction.
=== quiz
? A field accepts 1 to 100. Which set is the best boundary test?
- 1, 50, 100
+ 0, 1, 100, 101
- 10, 20, 30, 40
- 1 and 100 only
= The edges and the first values outside them catch the common mistakes, such as writing < where <= was meant.
? The company's logo is missing on the home page, but everything works. Which fits best?
- High severity, low priority
+ Low severity, high priority
- High severity, high priority
- It is not a bug
= Nothing is broken for the user, so the severity is low, but it looks bad to everyone, so it is fixed soon.
? Which status code should an API return when a logged-in user opens someone else's order?
- 200
- 401
+ 403
- 500
= 401 means we don't know who you are. 403 means we know, and you may not. Some teams return 404 on purpose, to hide that the order exists.
? A new build arrives. What do you run first?
- The full regression suite
+ A smoke test
- A load test
- User acceptance testing
= If the build doesn't even open, hours of regression testing would be wasted.
? Which is the best reason to automate a test?
- It was hard to write by hand
- The manager likes dashboards
+ It is repeated at every release and has a clear right answer
- The feature changes every day
= Repetition pays back the cost of writing and maintaining it. A feature that changes daily breaks the script daily.
? Which Selenium wait fits "wait until the Pay button can be clicked"?
- Thread.sleep
- Implicit wait
+ Explicit wait
- Page load timeout
= An explicit wait checks one stated condition on one element.
? Where should most of a healthy project's automated tests be?
+ Unit tests
- Tests through the browser
- Manual tests
- Load tests
= That is the base of the test pyramid: many small, fast tests that point straight at the fault.
? Two conditions, each true or false, decide the discount. How many columns does a full decision table need?
- 2
- 3
+ 4
- 8
= Two conditions with two values each give 2 × 2 = 4 combinations.
