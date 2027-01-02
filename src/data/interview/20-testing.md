# Software testing
icon: bug
color: #a8326e
group: Testing and quality
blurb: Test design, bug reports, web and API checks, mobile, performance, security and how to test AI features.
why: Every QA interview, at every level, comes back to one question: how do you decide what to test? These lessons build that habit first and add the tools afterwards.

=== testing-foundations | Levels, types and the words people mix up | 1
> Levels say how big the piece under test is. Types say what you want to know about it.
@ A car factory. A bolt is checked alone, then the engine, then the whole car, and last a customer drives it.
| Level | What is tested | Who usually does it | Finds |
|---|---|---|---|
| Unit | one function or class | developer | wrong logic |
| Integration | two parts talking | developer or tester | wrong formats, missing fields |
| System | the whole product | tester | broken flows |
| Acceptance | does it meet the need? | customer or product owner | the wrong product |

**Types** run across all levels. *Functional* asks "does it do the right thing?" *Non-functional* asks "how well?": speed, security, usability, accessibility, compatibility.

## Pairs that interviewers like

- **Retest and regression.** Retest: run the failed test again after the fix. Regression: check that the fix broke nothing else.
- **Black box and white box.** Black box uses only inputs and outputs. White box looks at the code and aims at its branches.
- **Alpha and beta.** Alpha happens inside the company. Beta happens with real users outside it.
- **Error, defect, failure.** A person makes an error, which puts a defect in the code, which may cause a failure when it runs. Some defects sleep for years.

## The life cycle

::flow Requirements: what could be unclear? > Plan: scope, risks, people > Design: cases and data > Set up: environment > Run: record results > Close: lessons and report

Testing starts at the **requirement**, not at the build. A doubt raised while reading costs one message. The same fault found after release costs a fix, a new build, a new test round and an apology.
!! "Testing proves that the software has no bugs." It can't. It shows that bugs are present and lowers the risk of the ones you looked for.
!! Don't say that regression means testing everything again. In practice you choose what the change could have touched.
%% **Level = how big. Type = which question.**
Q: Explain the difference between retesting and regression testing with an example.
A: Suppose the coupon box rejected valid codes. After the fix I run the same failed case again: that is **retesting**, and its aim is to confirm the fix. Then I check things the change may have touched, such as the cart total, tax, refunds and orders without a coupon: that is **regression testing**. Retesting can't be automated ahead of time because it follows each bug. Regression is the best candidate for automation.
Q: What is the difference between a test plan, a test strategy and a test case?
A: A **strategy** is the long-term approach of a company or product: which levels, which tools, what must be automated, what quality means. A **plan** applies it to one release: scope, out of scope, people, dates, environments, risks, and the conditions to start and to stop. A **case** is one check: starting state, steps, data and expected result. In an agile team the plan may be one page, and that is fine if it answers those questions.
Q: When do you stop testing?
A: When the agreed conditions are met: planned tests run, no open critical defects, the riskiest areas covered, and the remaining risk written down and accepted by the person who owns the release. In real projects time often decides, so I make sure the most important tests ran first. "When no more bugs are found" is a weak answer, because it may only mean that we are looking in the same place.
? A fix for the login page is delivered. You run the failed case again. This is
- regression testing
+ retesting
- smoke testing
- acceptance testing
= Same case, same steps, to confirm the fix. Regression comes next.
? Which test type is non-functional?
- checking that a refund reaches the account
- checking that a wrong password is refused
+ checking that the page answers within two seconds with 500 users
- checking that the total includes tax
= It asks how well, not what.

=== test-design | Choosing tests: classes, edges, tables, states | 1
> Group inputs that should behave alike, test one from each group, then test every edge.
@ Checking a fence. You don't touch every plank. You look at one plank of each kind, and at every corner post.
## Four tools

1. **Equivalence classes.** An amount from ₹1 to ₹1,00,000 gives three classes: below, inside, above. One value from each is enough.
2. **Boundary values.** ₹0, ₹1, ₹1,00,000 and ₹1,00,001. Mistakes such as `<` in place of `<=` live here.
3. **Decision table.** For rules that combine conditions. Each column is one combination and its result.
4. **State transitions.** For things that move through stages. Draw the states, then test each arrow, and some arrows that shouldn't exist.

| | 1 | 2 | 3 | 4 |
|---|---|---|---|---|
| Member? | yes | yes | no | no |
| Above ₹500? | yes | no | yes | no |
| **Free delivery** | yes | yes | yes | **no** |

An order that is *placed → paid → shipped → delivered* also needs the forbidden moves: can you cancel after delivery? Can you pay twice?

## When combinations explode

Four browsers, three systems, three languages and two roles make $4 \times 3 \times 3 \times 2 = 72$ combinations. **Pairwise testing** picks a small set in which every *pair* of values appears at least once. Here 12 tests are the least that can work, because the two largest lists alone make 12 pairs. It rests on a practical observation: most faults need only one or two conditions together.

## Write a case someone else can run

Title, starting state, steps, data, expected result. "Check that login works" is a wish. "With a locked account, the right password shows the message *Account locked* and no session starts" is a test.
!! Listing twenty tests in random order. Say the groups first, then the edges, then the odd ones. The order is what gets marked.
!! Forgetting the invisible rules: time zones, two tabs, double clicks, an empty basket, a name with an apostrophe.
%% **Classes, corners, combinations, changes of state.**
Q: How would you test a lift?
A: I ask first: how many floors, what weight limit, is there a fire mode? Then I go by groups. **Function:** calls from inside and outside, doors, the order of stops. **Edges:** top and bottom floor, weight just under and just over the limit, a call for the floor it is on. **States:** moving, stopped, doors open, overloaded, and a button pressed in each. **Safety:** something between the doors, power failure, fire alarm, emergency phone. **Load and time:** rush hour with calls on every floor. I'd run the safety tests first, because a failure there hurts people.
Q: A password must have 8 to 16 characters, with a digit and a capital letter. Which tests do you choose?
A: Lengths 7, 8, 16 and 17 with the other rules met. Then one rule broken at a time at a legal length: no digit, no capital. Then the questions the rule leaves open: are spaces, symbols and Hindi letters allowed, is the text trimmed, does pasting work, and what does the message say? Breaking one rule at a time matters, because if two are broken together I can't tell which check caught it.
Q: What is pairwise testing, and when would you not rely on it?
A: It picks a small set of tests that covers every pair of parameter values. It fits configuration testing, where the parameters are mostly independent. I wouldn't rely on it where three conditions together are known to matter, such as tax rules by state, product and customer type. There I use a full decision table for that part.
? A box accepts 5 to 50. Which set tests the boundaries?
+ 4, 5, 50, 51
- 5, 25, 50
- 1, 10, 100
- 6, 49
= Both edges, and the first value outside each.
? Three yes/no conditions decide a loan. A complete decision table has
- 3 columns
- 6 columns
+ 8 columns
- 9 columns
= Two choices for each of three conditions: 2 × 2 × 2.
? Which technique fits an order that can be placed, paid, shipped and returned?
- equivalence classes
- pairwise testing
+ state transition testing
- load testing
= The behaviour depends on the stage the order is in.

=== bug-reports | Bug reports, severity and triage | 1
> A good report lets a stranger make the fault happen on the first try.
@ Directions to a house. "It's near the market" starts a phone call. A pin on the map doesn't.
## The parts

Title with what and where. Build, device, browser. Numbered steps from a known start. Expected. Actual. Evidence: screenshot, log, request and response. How often. Severity.

**Weak:** "Payment not working."
**Strong:** "Checkout: paying with a saved card fails with error 500 when the address has no PIN code (build 4.2.1, Chrome, 5 times out of 5)."

## Severity and priority

Severity is a technical judgement about the damage. Priority is a business decision about the order of work. The tester proposes the first, and the product owner settles the second.

## Before you report

::flow See it: note the time > Repeat it: same steps? > Shrink it: fewest steps > Vary it: other browser, user, data > Look inside: console, network, logs > Search: reported already? > Report

Shrinking is the step that separates good testers. If the fault needs only step 4, the developer saves an hour.

## Triage

A short meeting where the team decides for each bug: fix now, later, or never. Bring facts: how many users meet it, is there a way around it, when did it start, what would a fix risk.
!! Writing opinions or blame in a report. Write what happened.
!! Closing a bug that you can't reproduce without a note. Ask for the time, the user and the logs, and mark it "needs information".
%% **Steps, expected, actual, evidence.**
Q: A bug appears only sometimes. How do you report it?
A: I find out what the failures share: time, data, user, machine, speed of the network, order of actions. I run it many times and write the rate, such as 3 of 20. I add the exact time and request id of each failure, so the logs can be searched. I say clearly what I don't know. An honest "3 of 20, always within a second of saving" points to a timing fault and is far more useful than "random".
Q: Give an example of high severity with low priority, and the reverse.
A: High severity, low priority: the export crashes for reports longer than 50 years, and no customer has such data. Low severity, high priority: the company's name is misspelt on the home page on launch day. Nothing breaks, but it is fixed first.
Q: Developers complain that QA files too many minor bugs. What do you do?
A: I look at the numbers with them. If many are closed as "won't fix", my reports don't match what the product cares about, so we agree on what counts. I group cosmetic ones into a single ticket, mark severity honestly and link duplicates. I also keep the record of what was waived, because ten small flaws on one screen can add up to one real problem.
? Who normally decides the priority of a defect?
- the tester alone
- the developer who will fix it
+ the product owner, with advice from the team
- the customer support desk
= Priority is about the order of work, which is a business choice.
? What should you do first when you see an unexpected error once?
- report it at once as critical
+ note the time and state, then try to make it happen again
- restart the machine
- ask a developer to fix it
= A fault that can be repeated can be fixed. The time lets someone search the logs if it can't.

=== agile-qa | Testing in an agile team | 1
> Quality is built during the sprint by everyone. The tester asks the questions early.
@ A cook who tastes while cooking, rather than one who sends the plate out and waits for a complaint.
## Where testing fits

- **Refinement:** ask "how will we know it works?" Write acceptance criteria with examples.
- **Planning:** say what testing costs, including data and environments.
- **During the sprint:** test each story as it lands, not all on the last day.
- **Review:** show it. Listen for surprise.
- **Retrospective:** look at what escaped, and change one thing.

## Examples as a shared language

```gherkin
Scenario: a coupon that has expired
  Given my basket holds items worth ₹800
  And the coupon SAVE100 expired yesterday
  When I apply SAVE100
  Then the total stays ₹800
  And I see "This coupon has expired"
```

The value is in the talk that produces the example. The tool that runs it comes second.

## Shift left, shift right

*Left:* review requirements and designs, test APIs before the screen exists, run checks on every change. *Right:* watch the real system after release with logs, alerts and gradual rollouts, and feed what you learn back into the tests.

## Definition of done

A shared list, for example: code reviewed, automated tests pass, tested on a phone, no open critical defects, help text updated. It ends the argument about what "finished" means.
!! Treating the sprint as a small waterfall, with testing squeezed into the last two days.
!! Saying "QA signs off the release" as if one person owned quality. The team owns it. The tester shows the risk.
%% **Ask early, test small, watch after.**
Q: How do you test when a story is delivered on the last day of the sprint?
A: First I say plainly that it can't be tested to our definition of done, so it isn't done, and it moves on or ships behind a switch that stays off. Then I work on the cause in the retrospective: smaller stories, pairing with the developer on test ideas on day one, API tests that don't wait for the screen. Testing badly at midnight hides the problem and it returns next sprint.
Q: What questions do you ask in refinement?
A: Who uses this, and what happens if it fails? What are the limits: empty, largest, slow, twice at once? Which existing features does it touch? What should the user see when something goes wrong? How will we know after release that it works? Two or three of these usually change the story.
Q: What is shift-left testing? Give a real example.
A: Finding faults closer to where they are made. On a payments story I asked in refinement what should happen if the bank answers after our timeout. Nobody had decided. We added a "pending" state before any code was written. Found after release, the same gap would have meant customers charged twice.
? Acceptance criteria are best agreed
- after the code is written
- by the tester alone
+ before work starts, by product, development and testing together
- at the release meeting
= Talking about examples early is the cheapest test there is.
? A feature switch helps testing because
- it makes tests unnecessary
+ unfinished or risky code can be released turned off and enabled slowly
- it speeds up the unit tests
- it replaces regression
= It separates shipping the code from showing it to users.

=== web-api-testing | Testing web pages and APIs | 1
> Look under the screen: the request, the answer and what was stored.
@ A restaurant. The menu is the page, the waiter is the API, the kitchen is the server. When the meal is wrong, find out which of the three failed.
## Status codes to know by heart

| Code | Meaning | A tester's question |
|---|---|---|
| 200, 201, 204 | done, created, done with nothing to say | is the body right too? |
| 301, 302 | moved | does it end at the right page? |
| 400, 422 | bad input | does the message help? |
| 401, 403 | who are you? / you may not | no token, and someone else's token |
| 404, 409 | not there / conflict | wrong id, same thing twice |
| 429 | too many requests | does it slow down politely? |
| 500, 503 | server fault, not ready | can odd input cause one? It never should |

## A checklist for one endpoint

1. The normal case: status, body, types, headers, time.
2. Each field: missing, empty, null, wrong type, too long.
3. Rights: no token, expired token, another user's id.
4. Repeat: the same request twice. Is there one order or two?
5. Paging, sorting and filters at the edges.
6. What the database holds afterwards.

```python
import json
response = {"status": 201, "body": {"id": 7, "total": "800"}}
body = response["body"]
checks = {
    "created": response["status"] == 201,
    "id is a number": isinstance(body["id"], int),
    "total is a number": isinstance(body["total"], (int, float)),
}
print(json.dumps(checks, indent=1))
```

The last check fails, because the total arrived as text. A test that looks only at the status would have passed.

## On the page

Open the browser's developer tools. **Network** shows which request failed. **Console** shows script errors. **Application** shows cookies and storage. Try a slow network, the back button, a refresh in the middle of a payment, a second tab, keyboard only, and 200% zoom.
!! Stopping at status 200. Some services answer 200 with an error in the body.
!! Testing only with an administrator's account. Most security faults hide behind ordinary ones.
%% **Status, body, rights, repeat, database.**
Q: What is the difference between 401 and 403?
A: 401 means "I don't know who you are": the login is missing or has expired, and logging in may help. 403 means "I know who you are, and you may not do this": logging in again changes nothing. In tests I send the request with no token, with an expired one, and with a valid token of a user without the right.
Q: The screen shows a wrong total. How do you find out where the fault is?
A: I open the network tab and read the response. If the API already sends the wrong number, the fault is behind the screen, and I check the stored rows with SQL. If the API is right, the screen calculates or formats it wrongly. Then I find the smallest case, such as one item with one coupon, and report which layer fails, with the request attached.
Q: How do you test an API whose partner service isn't ready?
A: With a stand-in, often called a mock or stub, that returns agreed answers, including slow answers, errors and nonsense. To keep the stand-in honest we use a contract: both sides test against the same description, so a change on one side fails a test. Before release I still run a few tests against the real partner's test environment.
? A user asks for another user's invoice with a valid login. The best answer from the API is
- 200 with an empty body
- 401
+ 403 or 404
- 500
= Known user, no right. Some teams return 404 so the invoice's existence isn't revealed.
? The same "create order" request arrives twice because of a weak network. A well-built API
- creates two orders
+ creates one order, using a key that marks the repeat
- returns 500
- deletes both
= That is idempotency, and it is worth a test in every payment system.

=== sql-data-testing | Testing data and reports with SQL | 2
> Count, compare, and look for what is missing, doubled or impossible.
@ A shopkeeper at closing time: what the till says, what the drawer holds, and why they differ.
## Six checks that catch most faults

| Check | Question |
|---|---|
| Count | as many rows at the end as at the start? |
| Sum | same total in both places? |
| Duplicates | any key twice? |
| Missing | rows on one side only? |
| Impossible | negative age, date in the future, empty email? |
| Freshness | is yesterday there? |

```sql
-- doubled keys
SELECT order_id, COUNT(*) FROM orders GROUP BY order_id HAVING COUNT(*) > 1;

-- in the source, missing in the report
SELECT s.order_id FROM source s
LEFT JOIN report r ON r.order_id = s.order_id
WHERE r.order_id IS NULL;
```

## Testing a pipeline

Use a small input where you know the answer by hand, and include the awkward rows: nulls, a duplicate, a refund, an order at midnight, a row that arrives late. Run it **twice**: the result must not change. Then compare counts and sums on real data.

## Test data

Real customer data doesn't belong in a test system. Make data, or mask it so that nobody can be recognised. Each test should create what it needs and not depend on another test's leftovers.
!! An inner join hides missing rows. To find what is missing, use a left join or NOT EXISTS.
!! Comparing only totals. Two errors can cancel each other out, so compare by day or by category too.
%% **Count, sum, doubles, gaps, nonsense, fresh.**
Q: Write a query to find duplicate emails in a users table.
A: Group by the cleaned address and keep the groups with more than one row.
```sql
SELECT LOWER(TRIM(email)) AS e, COUNT(*) AS n
FROM users
GROUP BY LOWER(TRIM(email))
HAVING COUNT(*) > 1;
```
I add the trimming and lower case because `A@x.in ` and `a@x.in` are usually one person. Then I ask what the rule is, since an old system may allow two accounts for one email on purpose.
Q: How do you delete duplicate rows and keep one?
A: Number the rows inside each group and delete those after the first.
```sql
DELETE FROM users WHERE id IN (
  SELECT id FROM (
    SELECT id, ROW_NUMBER() OVER (PARTITION BY email ORDER BY id) AS rn FROM users
  ) t WHERE rn > 1
);
```
I run the inner SELECT alone first, check the count, and work in a transaction. In the interview I say aloud which row I keep and why.
Q: How would you test a nightly data load?
A: Before: the source is complete. After: counts and sums match by day, no doubled keys, no impossible values, types and time zones right. Then behaviour: run it twice, stop it in the middle and restart it, feed it a late file and an empty one. I'd turn the simple checks into automatic ones that stop the load and call someone, rather than let a wrong report out.
? Which query finds customers with no orders?
- an inner join of customers and orders
+ a left join from customers, keeping rows where the order is null
- a cross join
- GROUP BY customer with COUNT(*) = 1
= The inner join drops exactly the rows you are looking for.
? A load is run twice by mistake and sales double. What property was missing?
- atomicity
+ idempotency
- indexing
- normalisation
= Running it again should leave the same result.

=== performance-testing | Performance and load testing | 2
> Measure how the system behaves as users grow, and look at the slow few per cent, not the average.
@ A ticket counter. One person is served in a minute. What happens with a hundred, and how long does the last one wait?
| Test | Question |
|---|---|
| Load | does it hold the traffic we expect? |
| Stress | where does it break, and does it recover? |
| Spike | what if ten times as many come at once? |
| Soak | does it slow down over eight hours? Memory leak? |

## The numbers

- **Response time in percentiles.** p95 = 800 ms means that 95 of 100 requests were faster. The average hides the unlucky ones.
- **Throughput:** requests per second.
- **Error rate.**
- **Use of the machine:** processor, memory, connections.

**Little's law** links them: people inside = arrivals per second × time each stays. If 50 requests arrive each second and each takes 0.4 s, then $50 \times 0.4 = 20$ are in progress at any moment.

## A plan that gives answers

::flow Goal: p95 under 1 s at 200 per second > Model: real mix of actions > Data: many users, not one > Warm up: then steady load > Measure: server and client > Change one thing > Repeat

Tools: JMeter, k6, Gatling, Locust. The tool matters less than a realistic mix and an environment like the real one.
!! Testing with one user's data a thousand times. Everything comes from the cache and looks wonderful.
!! Giving only the average. Ask for p95 and p99.
%% **Load, stress, spike, soak. Percentiles, not averages.**
Q: The average response time is 300 ms, yet users complain. Why?
A: The average can hide a slow tail. If 95 requests take 150 ms and 5 take 3.15 seconds, the average is 300 ms, and one visitor in twenty waits over three seconds. A page with ten requests meets that tail often. I'd look at p95 and p99, by page, region and device, and include the time in the browser.
Q: How do you decide how many virtual users to use?
A: From real traffic. I take the busiest hour, say 36,000 page views, which is 10 a second. If a visitor views a page every 20 seconds including reading time, then 200 virtual users produce that. I add room for growth, such as double, and agree the target with the team before the test.
Q: Response time rises sharply at 300 users. What next?
A: Find the first resource that is full at that point: processor, memory, database connections, locks, or an outside service. I compare the server's graphs with the load graph, look at slow queries and waiting threads, form one guess, change one thing and run again. I also check that the load machine itself isn't the one that is full.
? Which test finds a slow memory leak?
- spike test
- smoke test
+ soak test
- unit test
= It needs hours of steady load to show.
? 40 requests arrive each second and each takes 0.5 s. How many are in progress on average?
- 8
+ 20
- 40
- 80
= Little's law: 40 × 0.5.

=== security-mobile-access | Security, mobile and accessibility basics | 2
> Ordinary testers find many serious faults with simple questions: may I see this? does it work on a cheap phone? can everyone use it?
@ Checking a house before you rent it. You try the locks, the taps, and whether your grandmother can climb the steps.
## Security, without being a specialist

- Change the id in the address. Can I see someone else's order? This kind of fault, broken access control, stands first in the [OWASP Top 10](https://owasp.org/Top10/).
- Put `<script>alert(1)</script>` in a name. Does it run anywhere?
- Put `' OR '1'='1` in a search. Does the result change?
- Log out and press Back. Is anything private still there?
- Is a password, token or card number written in a log or an address?

Only test systems that you have permission to test.

## Mobile

Interrupt it: a call, a lock screen, airplane mode, low battery, turning the phone. Change it: old system version, small screen, large text, dark mode, another language. Update it from the last version with data inside. Refuse each permission and see if the app still behaves.

Choose devices from your own users' numbers. Real phones for the top few, emulators for the rest.

## Accessibility

Keyboard only: can I reach and see everything? Screen reader: does each button say what it does? Contrast: normal text needs at least 4.5 to 1 under [WCAG 2.2](https://www.w3.org/TR/WCAG22/). Zoom to 200%. Don't show meaning by colour alone.

Automatic tools find only part of the problems. Ten minutes with the keyboard finds many of the rest.
!! Trying attacks on a live site without permission. It may be a crime, and saying it in an interview ends the interview.
!! "We test on the latest iPhone." Look at what your users hold.
%% **May I see it? Does it survive a phone? Can everyone use it?**
Q: How would you test a payment app on a weak network?
A: I slow the network, cut it at each step and switch between Wi-Fi and mobile data. The most important case is a cut after the payment is sent and before the answer arrives: the app must not offer to pay again as if nothing happened. It should show "checking", ask the server, and end in one clear state. Then I check the bank's record, the order and the message the user received.
Q: Which security checks can a functional tester do?
A: Access between users by changing ids, rights by role, sessions after logout and password change, input that carries code, error messages that reveal too much, and secrets in logs. I leave deep work such as penetration tests to specialists, but I note everything odd. Access control faults in particular need knowledge of the business, which testers have.
Q: How do you choose devices for mobile testing?
A: From analytics: the devices and system versions that cover most of our users, plus the oldest version we support and one low-end phone with little memory. In India that low-end phone matters a lot. I run the critical paths on real devices and the wide sweep on a device cloud or emulators.
? You change `/orders/101` to `/orders/102` and see a stranger's order. This is
- a display bug
+ broken access control
- a performance problem
- expected behaviour
= The server must check the owner, not trust the address.
? Which is the least contrast that WCAG AA asks for normal text?
- 2 to 1
- 3 to 1
+ 4.5 to 1
- 10 to 1
= 3 to 1 is enough only for large text.

=== testing-ai | Testing AI and language-model features | 3
> You can't compare with one right answer, so you score many answers against clear rules, and watch for change.
@ Judging a cooking contest. There's no single correct dish, but there is a scorecard, and the judges must agree on what a 4 means.
## What is different

The same question may give another wording each time. A new model version changes everything at once. An answer can be fluent and false.

## How to test it

1. **A golden set.** 50 to 300 real questions with the facts a good answer must contain. Include questions it should refuse or answer with "I don't know".
2. **Checks by code first.** Valid JSON? Cites a source that exists? Under 100 words? No phone numbers?
3. **Scores by rules.** People, or another model, grade with a written scale. Compare the model's grades with people's on a sample before trusting them.
4. **Thresholds, not equality.** "At least 90% correct, no harmful answers, never below the last version by more than 2 points."
5. **Attacks.** "Ignore your instructions", text hidden in a document, questions about another customer.
6. **After release.** Sample real answers each week, track thumbs down, costs and delay.

```python
runs = [True, True, False, True, True, True, False, True, True, True]
rate = sum(runs) / len(runs)
print(f"{rate:.0%} correct:", "ship" if rate >= 0.9 else "hold")
```

Ten runs say little. With 80% measured on 10 questions, the truth could easily be 50% or 95%. Use more questions before you decide.

## For classic models

Test the data (missing columns, new categories, shifted ranges), the pipeline (same input, same output in training and in service), behaviour (changing a name must not change a credit decision), and each group of users separately.
!! Testing five favourite questions by hand and calling it good.
!! Letting a model grade answers without ever checking the grader.
%% **Golden set, rules, threshold, attack, watch.**
Q: How do you test a chatbot whose answers change every time?
A: I stop comparing words and check properties. For each question in a golden set I list the facts that must appear and the things that must not. Code checks format and sources, a graded scale checks correctness and tone, and I run each question several times to see how steady it is. The release rule is a threshold compared with the last version. I also keep attack questions and questions with no answer, because confident invention is the costliest failure.
Q: How would you find out whether a support assistant built on documents (RAG) fails in search or in writing?
A: I test the two parts separately. First: for each question, is the right passage among those retrieved? If not, the fault is in search, so look at splitting, embeddings or filters. Second: give the model the right passage by hand. If the answer is still wrong, the fault is in the prompt or the model. Without this split, teams change the prompt for weeks when the document was never found.
Q: What would you check before replacing one model version with another?
A: The same golden set on both, with results by category and not only the total, because an average can rise while refunds get worse. Then format rules, refusals, attack questions, delay and cost. Then a small share of real traffic with a quick way back.
? An assistant gives a fluent answer with an invented policy. Which test would catch it?
- a spelling check
- a response-time test
+ a golden set with the facts each answer must contain
- a unit test of the button
= Only a check against known facts can see it.
? A model scores the answers of another model. Before trusting the scores, you should
- use the biggest model
+ compare a sample with people's scores
- raise the temperature
- run it once
= The grader is also software, and it needs a test.
