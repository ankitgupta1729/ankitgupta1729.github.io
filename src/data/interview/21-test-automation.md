# Test automation
icon: bot
color: #0f766e
group: Testing and quality
blurb: Selenium and Playwright, locators and waits, frameworks, API checks, pipelines, flaky tests and the coding round for testers.
why: Automation interviews are half tools and half judgement. You'll write a small test live, then explain how you'd keep a thousand of them fast and trusted.

=== what-to-automate | What to automate, and where | 1
> Automate checks that are repeated, stable and clear. Put each one at the lowest level that can prove the point.
@ A dishwasher. Wonderful for plates, every day. Nobody uses it to wash one antique vase.
::bars Unit: 70, Service or API: 20, Screen: 10 || A healthy shape: many small fast tests, few through the screen. The numbers are a picture, not a law.

## Worth it?

Writing a test takes 3 hours, keeping it alive takes 10 minutes a week, and by hand the check takes 15 minutes. Run weekly, it saves 5 minutes a week, and pays back after 36 weeks. Run on every change, 20 times a week, it pays back in the first week. **Frequency decides.**

## Good candidates

Regression of core flows, calculations with many inputs, API rules, checks on many browsers, making test data.

## Poor candidates

A screen that changes weekly, a check that runs once, and questions of taste: is this confusing, is it ugly?
!! "Our aim is 100% automation." Nobody can automate the discovery of what they haven't thought of.
!! Counting automated tests as success. Count the faults they catch and the time people wait.
%% **Often, stable, clear, low.**
Q: How do you decide which tests to automate first?
A: I list the regression cases and score each by three things: how often it runs, how much harm a miss would do, and how stable the feature is. The top of the list is usually login, payment and the main flow. For each I ask for the lowest level that can prove it: a tax rule is a unit test, a refund rule is an API test, and only "a customer can buy" goes through the screen.
Q: Your manager wants all manual tests automated in three months. What do you say?
A: I'd ask what problem that should solve, usually slow releases. Then I'd offer a plan for that: the 30 checks that block each release, automated at API level where possible, running on every change within a month, with the time saved shown each week. I'd explain that the rest either runs rarely or needs human eyes, so automating it costs more than it saves.
Q: How do you measure whether automation is worth it?
A: Time from a change to a trusted answer, real faults found by the suite, share of failures that were false alarms, and hours spent repairing tests. If the suite finds nothing and needs repair weekly, I delete part of it. The number of test scripts says nothing.
? A tax formula has 40 combinations. Where do you test them?
+ unit tests
- through the browser
- by hand each release
- in production
= It is logic without a screen: fast, exact and cheap to run.
? Which check should stay manual?
- the total of a basket
- login with a wrong password
+ whether a new sign-up page feels confusing
- the response code of an API
= Judgement needs a person.

=== locators-waits | Locators and waits | 1
> Find elements by what they mean, and wait for a condition, never for a number of seconds.
@ Meeting a friend. "The third person from the left" fails when someone moves. "Ravi, in the red cap" still works. And you wait until Ravi comes, not for exactly five minutes.
## Locators, from strong to weak

1. What a user sees: role and name, label, text. `getByRole('button', { name: 'Pay' })`
2. A test id agreed with developers: `data-testid="pay"`
3. A stable id or name.
4. Short CSS: `form.checkout button[type=submit]`
5. XPath by text or relation, when nothing else works: `//label[text()='City']/following-sibling::input`
6. Never: `/html/body/div[2]/div[3]/span[1]`

## XPath and CSS

CSS is shorter. XPath can also go **up** to a parent and match text. To get the price that belongs to one product:

```text
//div[@class='card'][.//h3[text()='Blue pen']]//span[@class='price']
```

## Waiting

```python
from selenium.webdriver.common.by import By
from selenium.webdriver.support.ui import WebDriverWait
from selenium.webdriver.support import expected_conditions as EC

def pay(driver):
    button = WebDriverWait(driver, 10).until(
        EC.element_to_be_clickable((By.CSS_SELECTOR, "[data-testid=pay]")))
    button.click()
```

Playwright waits by itself until an element is visible, still and enabled before it clicks, and its `expect(...)` checks repeat until they pass or time runs out. You still have to wait for the right *result*, such as the message "Paid".
!! Mixing implicit and explicit waits. Selenium's documentation warns that the total time becomes unpredictable.
!! A stale element error means that the page was redrawn. Find the element again after the change, don't keep the old one.
%% **Name it by meaning. Wait for a fact.**
Q: What is a StaleElementReferenceException, and how do you handle it?
A: The element I hold belonged to an older version of the page, which has since been redrawn. Catching the error and trying again hides the cause. I wait for the change to finish, then look the element up again just before I use it. Page objects that find elements when called, and don't store them, avoid most cases.
Q: Write an XPath for the price of a product whose name you know.
A: Start from the card that contains the name, then go down to the price: `//div[@class='card'][.//h3[text()='Blue pen']]//span[@class='price']`. I avoid positions like `[3]`, because the order of products changes. If the class can hold several words, I use `contains(@class,'card')`, or better, ask for a test id.
Q: How do you handle dropdowns, frames, alerts and new windows in Selenium?
A: A real `<select>` uses the `Select` class. A styled one is clicked open, then the option is clicked. For a frame I switch to it, work, and return with `default_content()`. For an alert I wait until it is present, then accept or dismiss it. For a window I keep the first handle, wait until there are two, switch to the new one, and switch back at the end.
? Which locator survives a redesign best?
- an absolute XPath
- the fifth div in the page
+ the button role with the name "Pay"
- a generated class such as css-1x9ab
= It is tied to the meaning that users rely on.
? Why is a fixed five-second sleep a poor wait?
- it is not allowed in Java
+ it is too long on fast days and too short on slow ones
- it uses too much memory
- it closes the browser
= Wait for the condition. You lose no time, and you don't fail early.

=== selenium-playwright | Selenium, Playwright, Cypress: how they differ | 2
> They drive the browser in different ways, and that explains their speed, limits and habits.
@ Driving a car by phone instructions, by remote control, or from a seat inside.
| | Selenium | Playwright | Cypress |
|---|---|---|---|
| How | WebDriver standard, through a driver | direct connection to the browser | runs inside the browser |
| Languages | Java, Python, C#, JavaScript, Ruby | JavaScript, Python, Java, C# | JavaScript |
| Browsers | nearly all | Chromium, Firefox, WebKit | Chromium family, Firefox, WebKit as an experiment |
| Waits | you write them | built in | built in |
| Several tabs | yes | yes | limited |
| Choose when | large Java teams, many browsers, old systems | new projects | front-end teams in JavaScript |

## Selenium's parts

::flow Your test: Java or Python > Client library > W3C WebDriver commands over HTTP > Driver: chromedriver > Browser

Selenium 4 speaks the W3C standard directly, adds relative locators and a new Grid, and **Selenium Manager** fetches the right driver. **Grid** spreads tests over many machines and browsers.

## Appium

The same idea for phones: your test sends WebDriver commands to the Appium server, which passes them to UiAutomator2 on Android or XCUITest on iPhone. You describe the device and the app in *capabilities*.

## A Playwright test

```javascript
import { test, expect } from '@playwright/test';
test('a coupon lowers the total', async ({ page }) => {
  await page.goto('/basket');
  await page.getByLabel('Coupon').fill('SAVE100');
  await page.getByRole('button', { name: 'Apply' }).click();
  await expect(page.getByTestId('total')).toHaveText('₹700');
});
```

Each test gets a fresh browser context, like a new private window, so tests don't share cookies.
!! Saying one tool is "the best". Say what the team, language and browsers are, then choose.
!! Describing the old JSON Wire Protocol as current. Selenium 4 uses the W3C standard.
%% **WebDriver from outside, Playwright by wire, Cypress from inside.**
Q: Explain the architecture of Selenium WebDriver.
A: My test calls the client library in my language. The library turns each action into an HTTP request defined by the W3C WebDriver standard and sends it to the browser's driver, such as chromedriver. The driver carries it out in the browser and sends the result back. Because each step is a separate request, and the page moves on its own, tests need explicit waits.
Q: Would you move a large Selenium suite to Playwright?
A: Not as one big rewrite. I'd ask what hurts: slow runs, false alarms, or missing skills. Often better waits and moving checks to the API fix most of it. If a change is still worth it, I write new tests in Playwright, move the most troublesome old ones first, run both for a while, and compare time and false alarms. The cost of two tools is real, so I set an end date.
Q: How do you run tests in parallel safely?
A: Each test makes its own data, uses its own user and never depends on order. The driver must belong to one thread, for example through `ThreadLocal` in Java, or the runner's fixtures. Then I raise the number of workers until the machine or the test system slows down. Most failures that appear only in parallel come from shared accounts or shared rows.
? What does Playwright create for each test to keep tests apart?
- a new computer
- a new database
+ a new browser context
- a new domain
= It is a clean private window and costs milliseconds.
? In Selenium 4, the client talks to the driver through
- a shared file
+ the W3C WebDriver standard over HTTP
- SQL
- email
= The older JSON Wire Protocol is gone.

=== frameworks | Building a test framework | 2
> A framework keeps what changes in one place, so a new test is short and a failure explains itself.
@ A kitchen where every tool has its place. Cooks can change, and dinner still comes out.
## The layers

::flow Tests: what should be true > Pages and API clients: how to do it > Data builders: what to use > Core: driver, config, logs > Report

- **Page object:** locators and actions of one screen. No checks inside.
- **API client:** makes data quickly and checks without a screen.
- **Builder:** `order(items=2, coupon="SAVE100")` with sensible defaults.
- **Config:** address, browser and users from the environment, never in the code. Passwords come from the pipeline's secret store.

```python
class Page:                       # stands in for a real browser page
    def __init__(self): self.fields, self.message = {}, ""
    def fill(self, name, value): self.fields[name] = value
    def click(self, name):
        ok = self.fields == {"user": "asha", "password": "right"}
        self.message = "Welcome" if ok else "Wrong name or password"

class LoginPage:
    def __init__(self, page): self.page = page
    def login_as(self, user, password):
        self.page.fill("user", user); self.page.fill("password", password)
        self.page.click("login"); return self.page.message

assert LoginPage(Page()).login_as("asha", "right") == "Welcome"
assert LoginPage(Page()).login_as("asha", "wrong") == "Wrong name or password"
print("2 passed")
```

## Kinds of framework

*Data-driven:* one test, many rows of data. *Keyword-driven:* steps written as words in a table. *Behaviour-driven:* Cucumber or Behave, with Given, When, Then. *Hybrid:* a mixture, which is what most teams have.

## TestNG, JUnit, pytest

| Need | TestNG | pytest |
|---|---|---|
| Set up | `@BeforeMethod` | fixture |
| Many data rows | `@DataProvider` | `@pytest.mark.parametrize` |
| Choose tests | groups | markers |
| Parallel | in `testng.xml` | `pytest-xdist` |
!! Checks inside page objects. The next test can't reuse the page without them.
!! Cucumber for its own sake. If nobody outside the team reads the scenarios, it's an extra layer to maintain.
%% **Tests say what. Pages say how. Config says where.**
Q: Explain the framework you worked on.
A: Start with the problem, then the layers, then one decision. "We release weekly in three countries. Tests are in pytest with Playwright. Page objects hold the locators, API clients create data, settings come from the environment. Smoke tests run on each change in six minutes, the full set at night. My part was data creation through the API, which cut the run from 70 to 25 minutes. I'd do reporting differently: we built our own and should have used Allure." Use your own true numbers.
Q: Which design patterns do you use in test code?
A: Page object for screens, builder for test data, factory to create the right driver for a browser, and singleton or a fixture for shared settings. Strategy helps when payment methods differ but the test is the same. I name a pattern only with the problem it solved, because patterns without a problem make test code hard to read.
Q: What is BDD, and when is it worth using?
A: Behaviour-driven development means agreeing on examples in plain language before the work, and then running them as tests. It is worth it when product people really read and change those examples. If only testers write them, the plain-language layer adds cost and no conversation, and I'd keep the examples in refinement and write ordinary tests.
? Where do locators belong?
- in each test
+ in the page object
- in the report
- in the test data file
= One place to change when the screen changes.
? One test should run with 20 rows of data in pytest. You use
- twenty copies of the test
- a for loop with one assert at the end
+ parametrize
- a class with 20 methods
= Each row becomes its own test with its own result.

=== api-contract-automation | API and contract tests | 2
> Most rules can be proved without a screen. Contracts prove that two services still understand each other.
@ A plug and a socket. You don't need to run the whole house to check that they fit.
## A small API test in Python

```python
from types import SimpleNamespace as Reply

orders, by_key = {}, {}
def create_order(amount, key):    # stands in for a real service
    if amount <= 0: return Reply(status_code=400, body={"error": "amount must be positive"})
    if key in by_key: return Reply(status_code=200, body=orders[by_key[key]])
    n = len(orders) + 1; orders[n] = {"id": n, "amount": amount}; by_key[key] = n
    return Reply(status_code=201, body=orders[n])

def test_a_repeat_creates_one_order():
    first, again = create_order(800, "k1"), create_order(800, "k1")
    assert first.status_code == 201 and again.body["id"] == first.body["id"]
    assert len(orders) == 1

def test_bad_amount_is_refused():
    assert create_order(-5, "k2").status_code == 400

test_a_repeat_creates_one_order(); test_bad_amount_is_refused(); print("2 passed")
```

With a real service the calls go through `requests`, or REST Assured in Java, and the checks stay the same.

## Schema checks

Compare the whole answer with a JSON schema: fields, types, required parts. One check then guards twenty fields. Values still need their own checks.

## Contract tests

The **consumer** writes down what it uses: "I ask for order 7 and need id, total and status." The **provider** runs these expectations in its own pipeline. If someone renames `total`, the provider's build fails before release. Pact is a well-known tool for this.

| | Contract test | End-to-end test |
|---|---|---|
| Speed | seconds | minutes |
| Needs all services running | no | yes |
| Finds | broken agreements | broken journeys |
!! Creating data through the screen in every test. Use the API for the set-up, and the screen only for what you are proving.
!! Checking the exact text of a whole response. It breaks when a harmless field is added.
%% **Rules by API, shape by schema, agreement by contract.**
Q: How would you test a microservice that depends on three others?
A: Unit tests for its logic. Then the service alone with stand-ins for the three, including slow, broken and strange answers. Then contract tests, so the stand-ins match reality. At the end a few journeys through everything in a shared environment. This gives quick answers and keeps the slow, fragile tests to a handful.
Q: How do you chain API calls in a test, for example login and then create an order?
A: A fixture logs in once and returns a client that carries the token. Another creates the order and removes it afterwards. The test receives a ready order and checks one thing. Values pass through variables, not through shared global state, so the tests can run in any order.
Q: What is contract testing, in one minute?
A: Each consumer records the requests it makes and the parts of the answers it relies on. The provider replays this record against its real code at every change. If a change would break a consumer, the provider finds out in its own build, without starting the other services. It doesn't check that the business result is right, so a few journeys through the whole system are still needed.
? A provider renames a field that one consumer uses. Which test fails first, if the set-up is good?
- a load test
- the consumer's unit test
+ the contract test in the provider's pipeline
- a visual test
= That is the purpose of the contract.
? The fastest way to have an order ready for a refund test is
- to click through the shop
+ to create it through the API
- to write it on paper
- to ask another tester
= Set up by API, prove by screen only if the screen is the point.

=== pipelines-flaky | Pipelines and flaky tests | 2
> Fast tests run on each change, slow ones at night, and a test that lies is repaired or removed.
@ A smoke alarm that rings while you cook. After a week you take out the battery, and then there is a real fire.
## A pipeline

::flow Commit > Unit: 2 minutes > API: 5 minutes > Smoke through the screen: 5 minutes > Deploy to test > Full regression: at night > Release in steps

The rule: a developer should get an answer before they start something else. Ten minutes is a common aim.

## Why tests flake

| Cause | Repair |
|---|---|
| waiting for time | wait for a condition |
| shared data or users | each test makes its own |
| order of tests | run them shuffled to expose it |
| real clock, time zones | fix the time in the test |
| outside services | stand-ins |
| a real race in the product | report it, it's a bug |

## How much harm?

If each of 200 tests fails falsely once in 1,000 runs, the whole suite passes a good build with probability $0.999^{200} \approx 0.82$. Nearly one run in five is red for nothing.

```python
for tests in (50, 200, 1000):
    print(tests, "tests:", round(0.999 ** tests, 2))
```
!! Retry until green. A retry may keep the line moving, but log every one and look at the list each week.
!! Leaving a flaky test in the blocking set "for now". Move it out the same day, with an owner and a date.
%% **Quick first. Never trust a liar.**
Q: How do you reduce flaky tests in a suite of 1,000?
A: Measure first: record every result and rank tests by how often they both pass and fail on the same code. Usually a few dozen cause most of the noise. I move those out of the blocking set, give each an owner and group them by cause. Shared data and poor waits tend to lead, and one repair in the framework fixes many. Then a guard: a new test must pass 20 times in a row before it may block anyone.
Q: The suite takes four hours. How do you make it faster?
A: Look at where the time goes. Set data up through the API instead of the screen, move checks down a level, delete doubles, run in parallel, and log in once per worker by saving the session. Then choose by risk: for each change run the tests that touch the changed parts, and everything at night. I'd measure after each step, since the first two usually bring most of it.
Q: Where do tests fit in CI/CD?
A: At every gate, with the cheapest first. Unit tests and static checks on the commit, API and smoke tests before merging, wider regression after deployment to a test system, and after release a few safe checks in production along with alerts. Each gate must be trusted, otherwise people learn to walk round it.
? 500 tests each fail falsely with probability 0.002. Roughly how often is a good build fully green?
- 99%
- 80%
+ 37%
- 2%
= 0.998 to the power 500 is about 0.37.
? A test fails once in thirty runs. What is the best first step?
- delete it
- add a longer sleep
+ collect evidence and find what the failures share
- rerun until it passes
= It may be a weak test or a true fault. Only evidence tells them apart.

=== sdet-coding | The coding round for testers | 2
> Easy to medium problems, clean code, and the tests you'd write for your own answer.
@ A driving test. Nobody asks you to race. They watch whether you look in the mirror.
## What is usually asked

Strings and arrays, hash maps, sorting, stacks, sometimes linked lists. Reported examples from automation interviews include [turning "aaabbbccc" into "a3b3c3"](https://www.glassdoor.com/Interview/Infosys-Selenium-Automation-Test-Engineer-Interview-Questions-EI_IE7927.0,7_KO8,41.htm) and [writing a stack class, or finding the best day to buy and sell a share](https://ambitionbox.com/interviews/razorpay-interview-questions/sdet-i).

```python
def squeeze(text):
    out, i = [], 0
    while i < len(text):
        j = i
        while j < len(text) and text[j] == text[i]: j += 1
        out.append(f"{text[i]}{j - i}"); i = j
    return "".join(out)

def best_profit(prices):
    low, best = float("inf"), 0
    for p in prices:
        low = min(low, p); best = max(best, p - low)
    return best

assert squeeze("aaabbbccc") == "a3b3c3" and squeeze("") == "" and squeeze("a") == "a1"
assert best_profit([7, 1, 5, 3, 6, 4]) == 5 and best_profit([5, 4, 3]) == 0
print("all pass")
```

Both read the input once, so the time grows with its length.

## Your advantage

After the code, say: "Here is how I'd test it." Empty, one item, all equal, very long, wrong type. Developers often forget this. For a tester it is the home ground.

## Java questions for Selenium roles

`==` and `equals`, String and StringBuilder, ArrayList and LinkedList, HashMap inside, checked and unchecked exceptions, interface and abstract class, `static`, `final`, overloading and overriding. WebDriver is an **interface** and ChromeDriver a **class** that implements it, so `WebDriver d = new ChromeDriver();` is a live example of polymorphism.
!! Going silent while coding. Say the plan first, even when it's simple.
!! Learning fifty problems by heart. Learn ten patterns, and practise saying why they work.
%% **Plan, code, test your own code aloud.**
Q: Why do we write `WebDriver driver = new ChromeDriver()` and not `ChromeDriver driver`?
A: WebDriver is an interface that lists what any browser driver can do. If my tests depend only on the interface, I can give them Firefox or a remote Grid without changing them. That is polymorphism, and it's the reason one suite can run on many browsers.
Q: How does a HashMap work in Java, and why must equals and hashCode agree?
A: The key's `hashCode` chooses a bucket, and `equals` finds the right entry inside it. If two equal keys gave different hash codes, they'd land in different buckets and a stored value couldn't be found. Collisions are kept in a list, which Java 8 and later turns into a tree when it grows long. Average look-up takes constant time.
Q: Given two arrays, find the common values, and then tell me how you'd test your function.
A: Put the first array in a set, walk through the second, and collect those that are in the set, using a second set so that repeats appear once. Time grows with the sum of both lengths. Tests: nothing in common, everything in common, one empty, both empty, repeats in either, negative numbers, very different sizes. I'd ask whether repeats should count, because that changes the answer.
? What is the running time of `best_profit` above for n prices?
- constant
+ proportional to n
- proportional to n squared
- proportional to 2 to the n
= One walk through the list.
? `WebDriver` in Selenium's Java library is
- a class
+ an interface
- an enum
- a browser
= ChromeDriver, FirefoxDriver and RemoteWebDriver provide the behaviour.

=== test-strategy | Strategy, risk, estimates and quality numbers | 3
> Say what could hurt most, test that first, and show the remaining risk in words a manager can act on.
@ A lifeguard. You can't watch every drop of water, so you watch the deep end and the small children.
## Rank by risk

Risk = how likely × how bad. Give each part 1 to 5 for both.

| Part | Likely | Bad | Risk |
|---|---|---|---|
| Payment, rewritten this month | 4 | 5 | **20** |
| Search, small change | 2 | 3 | 6 |
| Help pages | 1 | 1 | 1 |

Spend the time in that order, and write down what gets little or none.

## Estimating

Split the work (design, data, running, retests, reporting), estimate three ways, and combine: $(O + 4M + P)/6$. With 4, 6 and 14 days that is $(4 + 24 + 14)/6 = 7$ days. Give a range and name the assumption that would break it.

## Numbers worth watching

- **Escaped defects:** found by customers, by area.
- **Time to a trusted answer** after a change.
- **Share of false alarms.**
- **Change failure rate and time to recover**, two of the [DORA](https://dora.dev/guides/dora-metrics/) measures.

**Defect leakage** = found after release ÷ all found. If 95 were found before and 5 after, it is $5/100 = 5\%$.

## The release talk

"All critical flows pass. Two medium faults are open, both with a way around. We didn't test the old tablet app. If we release to 10% today, we can see payment errors within an hour and go back in five minutes. I suggest we go." That's a recommendation with its risk, and the owner decides.
!! Bugs per tester as a target. People then split bugs, and stop helping each other.
!! "QA approved it." Nobody can approve away a risk they didn't mention.
%% **Likely × bad. Range, not a point. Risk in plain words.**
Q: What would you do if management asks you to approve a release with a critical defect?
A: I make the decision visible and don't turn it into a fight. I say what happens, to how many users, and how we could limit it: switch the feature off, release to a few, or fix in a day. I put it in writing and name my recommendation. If the person who owns the release accepts the risk knowing this, it is their call, unless it harms safety, breaks the law or hides something from customers. Then I say no and take it higher.
Q: How do you build a test strategy for a product that has none?
A: First two weeks: talk to support, developers and product, read the last 50 customer faults, and map the flows that earn money. Then pick three things: a smoke set that runs on every change, a clear definition of done, and a way back when a release fails. Show a result within a month. Tools and dashboards come after, when the team feels the benefit.
Q: How do you estimate testing for a new feature?
A: I break it into design, data and environment, running, retest and reporting, and compare with a similar past feature. I give a best, likely and worst case and say what each depends on, for example a stable build by Wednesday. I also say what I'd cut if half the time is given, since that question always follows.
? 190 defects were found before release and 10 after. What is the leakage?
- 10%
+ 5%
- 19%
- 50%
= 10 of 200.
? Best case 2 days, most likely 5, worst 14. What does the three-point formula give?
- 5
+ 6
- 7
- 8
= (2 + 20 + 14) / 6 = 6.
