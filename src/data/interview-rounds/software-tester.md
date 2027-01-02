name: Software tester and QA analyst
icon: bug
role: software-tester
prep: software-testing
order: 4
line: Test design, bug reports, web, API and data checks, for people who test by hand and want to grow.

=== fresher
> They look for curiosity, order in your thinking and clear writing. Tools can be taught.
- Online test | aptitude, English, basic code | /interview/aptitude
- Technical round | test something aloud, SQL, basics | /interview/testing
- Managerial and HR | shifts, teamwork, learning | /interview/hr-round
~ aptitude/apt-numbers, testing/testing-foundations, testing/test-design, testing/bug-reports, sql/joins, hr-round/hr-introduce-yourself
## concepts
Q: Why do you want to be a tester and not a developer?
A: Say what draws you, without calling it the easier door. "I like finding out how things break. In our college project I was the one who tried the odd cases, and I found that two people could book the same seat. I also like talking with users. I want to write code too, for tests." Panels hear "I couldn't get a development job" between the lines very quickly.
Q: How would you test an ATM?
A: Ask: which bank's cards, which notes, what daily limit? Then groups. **Card:** valid, expired, blocked, put in the wrong way, another bank's. **PIN:** right, wrong three times, no input. **Amount:** below the balance, exactly the balance, above it, above the daily limit, not a multiple of the notes, more than the machine holds. **Breaks:** power or network lost after the account is charged but before the notes come out. **Around it:** receipt, languages, sound for blind users. The break in the middle matters most, because money can vanish there.
Q: What is the difference between functional and non-functional testing? Use one feature.
A: Take "pay by UPI". Functional: the amount leaves the account, the order is marked paid, a wrong PIN is refused. Non-functional: it finishes within five seconds, holds a thousand payments a minute, works on a small old phone, can be used with a screen reader, and doesn't store the PIN. The first says whether it works. The second says whether people can live with it.
Q: What is the difference between smoke and sanity testing?
A: Smoke is broad and shallow: does the new build start, can I log in, open the main pages? It decides whether testing starts at all. Sanity is narrow and a little deeper: does this fix, and what lies right beside it, behave? Teams mix the words, so I'd add what I'd actually run.
## code
Q: Write SQL for the second-highest salary.
A: Take the highest of those below the highest. It copes with equal top salaries, and returns null if there's no second.
```sql
SELECT MAX(salary) AS second_highest
FROM employees
WHERE salary < (SELECT MAX(salary) FROM employees);
```
For the n-th highest I'd use `DENSE_RANK()` in an inner query.
Q: Reverse the words in a sentence, then tell me how you'd test it.
A: Split on spaces, turn the list round, join.
```python
def reverse_words(s): return " ".join(s.split()[::-1])
assert reverse_words("test it well") == "well it test"
assert reverse_words("") == "" and reverse_words("  one  ") == "one"
```
My tests: an ordinary sentence, one word, empty, several spaces in a row, full stops and commas, Hindi text. I'd ask whether extra spaces must be kept, because this version removes them.
## project
Q: Tell me about the most interesting bug you've found.
A: Any real one will do, even in a college project or a public app. Say what you were doing, what you noticed, how you narrowed it, and what it would have cost. "On a bus site, pressing Back after payment and then Pay again took a second booking. I repeated it with two seats and wrote it up with the steps." The narrowing is what they listen for.

=== mid
> Two to five years. They check that you can own a feature alone and that you've started on automation.
- Technical round | scenarios from your project, API, SQL | /interview/testing/web-api-testing
- Practical | write cases, log a bug, query data | /interview/testing/sql-data-testing
- Manager or client | releases, pressure, disagreement | /interview/leading/managerial-round
~ testing/agile-qa, testing/web-api-testing, testing/sql-data-testing, test-automation/what-to-automate, testing/performance-testing
## concepts
Q: How do you choose regression tests for a small change in the payment module?
A: I ask the developer what was touched and look at the change myself. Then three rings: the changed function and its edge cases, things that use it (refunds, invoices, the order list), and a short smoke run of the whole product. I add cases for past bugs in that module, because faults come back to the same places. I write down what I left out and why.
Q: What is a traceability matrix good for, and when is it a waste?
A: It links each requirement to its tests and results, so gaps and effects of a change can be seen. In medical, banking or government work it's often needed for audits. In a small agile team, links between stories and tests in the tracking tool do the same job. A separate sheet that nobody updates is a waste, and worse, it gives false comfort.
Q: How do you test when production works differently from the test system?
A: I list the differences: data size, settings, versions, outside services, rights. The dangerous ones get a plan: settings compared by a script, a copy of the data shape with masked values, and a few safe checks right after release on the real system, with a switch to turn the feature off. I also push to build both systems from the same description, since differences made by hand always return.
Q: What would you check when testing a search box?
A: Right results for whole words, parts, capitals, spelling errors, several words and another script. None found: is the message helpful? Order, filters and paging together, such as page 3 after changing a filter. Special signs, very long text, spaces only. Speed with a full catalogue. New items appear and deleted ones vanish. And privacy: does search show the title of something I may not open?
## design
Q: Write test scenarios for a coupon box at checkout.
A: **Valid:** right code, lower case, spaces around it. **Invalid:** wrong, expired, not yet active, used up, for another customer. **Rules:** minimum amount exactly met, one rupee below, a product that is excluded, two coupons. **Changes:** apply, then remove an item so the minimum is missed; apply, then log out. **Money:** rounding, tax before or after, a discount above the total, refund of one item. **Abuse:** the same code in two tabs at once, or sent straight to the API. I'd run money and abuse first.
## manager
Q: Developers say testing slows the release. How do you answer?
A: With the time of each step. Often the wait is for a build, for data or for answers, and not for tests. I show that, and offer what I can change: testing stories as they land, moving checks to the API, agreeing on the ten checks that block a release. Then I ask for one thing from them, such as a build by noon. It's the same aim on both sides.
Q: You found a serious bug an hour before release. What do you do?
A: I confirm it once more and see how many users it can hit. Then I call the release owner and the developer at once, with facts and three options: delay, release with the feature switched off, or release with the known risk. I give my view. The owner decides, I write it down, and I stay for the release. Later we look at why it was found so late.

=== senior
> Five years and more. You shape how a team tests, and you can defend what you left out.
- Technical | strategy for a product, API, automation choices | /interview/test-automation/test-strategy
- Scenario round | releases, incidents, clients | /interview/leading/incidents-decisions
- Manager | mentoring, estimates, numbers | /interview/leading/planning-delivery
~ test-automation/test-strategy, test-automation/what-to-automate, testing/testing-ai, testing/security-mobile-access, leading/managerial-round
## concepts
Q: How do you know when you have enough tests for a module?
A: When the next test would teach me little. I check four views: rules and their edges covered, risks covered, code not reached by any test, and past faults in this area. Coverage in per cent only shows what was never run. 100% can still miss a wrong rule. A good trial is to put small faults into the code on purpose and see whether the tests notice.
Q: How would you test a feature that uses a language model?
A: I agree on rules instead of exact words: facts that must appear, things that must never appear, format, tone, and when it should refuse. I build a set of real questions with those rules, run it on every change and compare with the last version. I add attacks and questions that have no answer. After release I read a sample every week. The [lesson on testing AI](/interview/testing/testing-ai) has the details.
## design
Q: Plan the testing for moving customers' data from an old system to a new one.
A: **Before:** profile the old data, since it holds surprises, and agree on rules for each field. **Trial:** move a small set with every odd case, and check by hand. **Full rehearsals, twice at least:** time them, compare counts, sums and samples, look for doubled and lost rows, run it again to see that nothing doubles. **Business checks:** can real users finish their ten daily tasks? **The day:** a go or no-go list, and a tested way back. **After:** compare reports between both systems for a month. I'd ask finance to check balances themselves.
## manager
Q: How do you guide a junior tester who misses obvious bugs?
A: I sit beside them for an hour and watch how they test, rather than send a list of misses. Often they follow the written steps and don't look around. We do sessions together with one mission, such as "break the refund", and talk about what each of us noticed. I give them a feature of their own with a review at the end. And I praise the odd question, because that's the habit I want.

=== lead
> Test lead. Plans, people, clients and the go or no-go talk.
- Technical | strategy, estimates, metrics | /interview/test-automation/test-strategy
- Managerial | conflicts, pressure, escalations | /interview/leading/managerial-round
- Client or delivery head | confidence and clarity | /interview/leading/planning-delivery
~ test-automation/test-strategy, leading/planning-delivery, leading/tech-lead, leading/incidents-decisions
## design
Q: You have 6 testers, 4 weeks, and work worth 9 weeks for them. What is your plan?
A: I don't spread the lack evenly. I rank features by risk and show three levels: what gets full testing, what gets the main paths, what gets none. I ask developers to take over unit and API checks for the simple parts, move repeated data work to scripts, and test in the order in which things are finished. I bring this to the owner in the first week with the choice: cut scope, add time or accept the named risks. I never promise nine weeks' work and then announce the truth in week four.
Q: Which numbers do you report to management?
A: Few, each with a meaning: faults found by customers and where, progress against the riskiest features, open critical faults with their age, time from build to a trusted answer. Next to each I write one sentence: what it means and what I'd do. I avoid the count of test cases run and bugs per tester, since both can rise while quality falls.
## manager
Q: Two testers in your team don't speak to each other. What do you do?
A: I talk with each alone and ask for events, not opinions. Often it's about work that overlaps or credit that went to the wrong person. I settle what belongs to me, such as who owns what, and bring them together for the rest with one aim: how will you hand work over? I check after two weeks. If one of them is hurting the other, it's no longer a quarrel, and I act on it with HR.
Q: The client asks why a bug reached production although "everything was tested".
A: I don't defend, and I don't blame. "You're right that it should have been found. It happened only for orders with two currencies, which we hadn't covered. It's fixed since 4 p.m., and 31 orders were corrected. We've added that case, and are going through the other currency rules this week." Then I keep the promise and report back without being asked.

=== manager
> QA or test manager. Budget, hiring, tools, and quality as everyone's job.
- People | growth, moving manual testers to automation | /interview/leading/people-manager
- Delivery | many projects, one team | /interview/leading/planning-delivery
- Leadership | cost of quality, vendors | /interview/leading/incidents-decisions
~ leading/people-manager, leading/planning-delivery, test-automation/test-strategy, hr-round/hr-introduce-yourself
## manager
Q: Half of your team tests only by hand, and the company wants automation. How do you lead this?
A: Nobody learns from a course alone. I pair each person with someone who codes, give real time for it (a fixed half day each week), and start with API checks, where a small script is soon useful. People who know the product deeply stay precious: they decide what's worth checking. I say openly what will change and by when, and offer other paths, such as business analysis or exploratory testing. I measure checks that run daily, not certificates.
Q: How do you justify the cost of your QA team?
A: With the cost of what it prevents, told carefully. "Last year 14 faults reached customers in payments and cost ₹60 lakh in refunds and support. After we tested that area earlier, it was three." I also show speed: releases moved from monthly to weekly. And I ask each year what we can stop doing. A team that only asks for more isn't believed.
Q: A vendor's testers deliver many test cases and find few bugs. What do you do?
A: I look at a sample of the cases: are they about risk, or copied from the requirement line by line? I change what we ask for: fewer cases, sessions with notes, and reports on what they learned. They join our talks early, so they know why things matter. I agree on measures such as faults we found after them. If it doesn't change within a quarter, I change the vendor or bring the work inside.
