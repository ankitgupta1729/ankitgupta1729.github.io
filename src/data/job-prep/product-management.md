---
name: Product and project management
icon: compass
order: 13
kinds: product
line: Decide what is worth building, get a team to build it, and find out whether it worked.
titles: product manager, associate product manager, product owner, technical program manager, project manager, scrum master and delivery manager
topics: data-science/experiments, technology/software-engineering
tracks: experiments, sql, interview-craft
lessons: hypothesis-testing-and-confidence, data-interpretation
role:
videos:
  - OXo7nl4Yv34 | How to move to product management from any role | Aced (formerly Exponent)
  - RBZSFKJkUKE | A practice interview: improve air travel | Aced (formerly Exponent)
refs:
  - The Scrum Guide, the official text in thirteen pages | https://scrumguides.org/
  - Silicon Valley Product Group articles | https://www.svpg.com/articles/
  - GOV.UK Service Manual, how good public services are built | https://www.gov.uk/service-manual
  - Nielsen Norman Group articles on research with users | https://www.nngroup.com/articles/
---
## What the work is like

Engineers can build almost anything, and time is short. Somebody has to find out what people need, choose, explain the choice and check the result. That person rarely has power over anyone. You work with facts, clear writing and trust.

| Title | Answers the question |
|---|---|
| Product manager | What should we build, for whom, and why now? |
| Associate product manager | The same, for a smaller part. The usual entry for freshers |
| Product owner | What does the team build next? Often a role inside Scrum |
| Project or delivery manager | Will it be ready, by when, at what cost, and what could go wrong? |
| Technical program manager | How do ten teams finish one thing together? |
| Scrum master | What slows this team down, and how do we remove it? |

Be honest about it: there are far fewer entry posts here than in software or analysis. Many good product managers began as engineers, analysts, designers or in support.

## What to learn, in order

1. **Talking with users.** Ask about what they did last time, not about what they would like some day.
2. **Writing.** One page: the problem, who has it, how we know, what we propose, what we leave out, how we will measure it.
3. **Numbers.** Funnels, retention, and a simple test of two versions. Some SQL, so that you needn't wait for others.
4. **Choosing.** Value against effort, risks first, and saying no with a reason.
5. **How software is made.** Enough about interfaces, databases and releases to have a real talk with engineers.
6. **Delivery.** Breaking work down, dependencies, estimates with a range, risk lists.
7. **Business.** How the company earns, and what one customer costs and brings.

## Where do people leave?

A funnel shows the step that deserves your attention first:

```python
steps = [("Opened the app", 10000), ("Searched", 6200), ("Put in the cart", 1900), ("Paid", 1450)]
for (a, n), (b, m) in zip(steps, steps[1:]):
    print(f"{a} to {b}: {m / n:.0%} go on, {n - m} leave")
print(f"Overall: {steps[-1][1] / steps[0][1]:.1%}")
```

Most people leave between searching and the cart. So a nicer payment page would help little. Look at the search results first: are there any, are they right, are the prices clear?

## A path for freshers: 12 weeks, two hours a day

- **Weeks 1 and 2:** choose an app that you use every day. Talk with five people who use it too. Write down what annoys them, in their words.
- **Weeks 3 and 4:** numbers: funnels, retention, averages that mislead.
- **Weeks 5 and 6:** SQL basics, and a spreadsheet model of a small business.
- **Weeks 7 to 9:** write two product notes of a page each. Show them to an engineer and a designer and change them.
- **Weeks 10 to 12:** case questions aloud, three a week, with a friend who interrupts.

**What to show:** something real. A tool that ten people use, a college event that you ran with a budget, a small change that you measured. A certificate alone convinces few people.

**Ways in:** associate programmes at larger companies, product analyst, business analyst, founder's office in a start-up, customer support with a good eye for patterns.

## A path for experienced people

- **From engineering or design:** you know how things are built. Show that you can choose, and that you have talked with customers.
- **From project management:** the PMP is asked for in many service companies, and a Scrum certificate in many teams. They show the vocabulary. Your stories show the skill.
- **Senior roles** are about direction: which bets, which not, and how you made other people better.

## How hiring usually goes

1. A call about your path and why this product.
2. Product sense: design or improve something for a certain group of people.
3. Numbers: a metric fell, or estimate the size of something.
4. Execution: priorities, a late project, a conflict.
5. Often a written task. Ask how much time they expect, and keep to it.
=== questions
## Product sense
Q: Improve a train booking app for older people.
A: Start with people, not with features. Who exactly: someone of 68 who reads Hindi more easily and is afraid of paying twice? Name three problems: small text and timeouts, fear at the payment step, not knowing whether the ticket is confirmed. Choose one, and say why: the payment, because people give up there and call a relative. Then two or three ideas, one choice, and how I would test it with five real people. Last, the measure: more people over 60 who finish alone, and no rise in wrong bookings.
Q: What is your favourite product, and what would you change?
A: Choose one that you know in depth and not the most famous one. Say whom it serves, what it does better than others, and one real weakness, with a guess at why it is still there. Companies usually have a reason. Then propose a change that respects that reason, and say how you would know that it worked.
Q: How do you find out what users need?
A: I watch them and ask about the last time they did it: "Show me how you paid the electricity bill last month." I don't ask "would you use this?", because people are polite. I read support tickets, look at where they leave, and talk with sales. Five to eight conversations with the same kind of user usually show the pattern. Then numbers tell me how common it is.
Q: How do you decide what not to build?
A: Against the goal for this quarter. Does it serve that goal, how many people does it touch, how sure are we, and what does it cost to build **and to keep**? I say no with the reason and with what would change my mind. A list of things that we won't do, written down, saves the same talk later.
## Numbers
Q: Daily orders fell by 15% since yesterday. What do you do?
A: First, is it real? Check whether the tracking or a report broke. Then cut it: which city, device, app version, payment method, new or old customers, and at what hour did it begin? Then outside causes: a holiday, rain, a competitor's sale. Then our changes: release, price, stock, campaign ended. If only one payment method fell, call payments at once and worry about the analysis later.
Q: Estimate how many cups of tea are sold at railway stations in India in a day.
A: They want the path. Say, some 2 crore passengers a day. Perhaps one in three buys something to drink at a station, and two thirds of those choose tea: about 45 lakh cups. Add staff and visitors, and say roughly 50 lakh. Then test it another way: about 7,000 stations, a few large ones with tens of thousands of cups and thousands of small ones with some hundreds. If both ways land near each other, I say so, and name the weakest guess.
Q: Which measure would you choose for a learning app?
A: One that shows that people learn, such as learners who finish a lesson **and** pass its quiz each week. Not sign-ups or minutes, which can grow while nobody learns. I add one or two guard measures: how many return after four weeks, and how many switch off notifications.
Q: The test shows 3% more purchases, but also more returns. Do you release it?
A: Not yet. I work out money after returns, not purchases. I look at which products come back and why. Perhaps the new page hides the size. If it earns less after returns, or customers trust us less, we don't release. I would change the cause and test again.
## Getting it done
Q: Engineering says that your feature needs three months. You have promised six weeks. What now?
A: I ask what makes it long, because it is often one part. Then we cut: what is the smallest version that solves the main problem for the main group? I go back early to the people I promised, with choices and not with excuses: this part in six weeks, or everything in twelve. And next time I ask the team before I give a date.
Q: Two directors want opposite things. How do you handle it?
A: I talk with each of them alone, to learn what they fear or need behind the demand. Often both can have the thing behind it. If not, I write one page with the goal, the two choices, the cost of each and my recommendation, and ask the person who owns the goal to decide. Afterwards, everyone gets the decision in writing.
Q: How do you plan a project with many unknowns?
A: The riskiest part first, as a small trial: if it fails, we know in two weeks and not in month five. Dates as a range until the unknowns are smaller. A short list of risks, each with an owner. A demo every two weeks, because working software is the only progress that can't be argued about.
Q: What do the three Scrum roles do?
A: The **product owner** decides the order of the work by value. The **developers** decide how to build it and how much fits. The **Scrum master** helps the team to work well and removes what is in its way. None of them is the boss of the others. The daily meeting is for the developers to adjust their plan, not a report to a manager.
Q: Tell me about a product or project that failed.
A: Take a real one, with your own part in it. What we believed, what we saw, when I should have noticed, and what I do differently today. For example: "We built for two months before showing anyone. Nobody needed it. Now I show a sketch in the first week." Don't blame others, and don't hide a success inside a failure.
=== quiz
? 10,000 visit, 2,000 put something in the cart, 1,500 pay. Where is the largest loss?
+ Between the visit and the cart
- Between the cart and paying
- After paying
- It can't be known
= 8,000 leave at the first step, and 500 at the second.
? Which question teaches you most in a talk with a user?
- Would you use this feature?
- Do you like our app?
+ How did you do this last time?
- How much would you pay some day?
= What people did is better evidence than what they say they might do.
? A measure fell sharply overnight. What do you check first?
- Whom to blame
+ Whether the measurement itself broke
- The price
- The colour of the button
= A broken event or report is a common cause and quick to rule out.
? In Scrum, who decides the order of the backlog?
- The Scrum master
+ The product owner
- The oldest developer
- The customer's lawyer
= The product owner orders the work by value.
? What should a team build first in a risky project?
- The easiest part
- The login page
+ The part most likely to fail
- The logo
= Learning early that it can't work saves the most.
? Which is the best main measure for a learning app?
- Downloads
- Minutes in the app
+ Learners who finish a lesson and pass its quiz
- Followers
= It rises only when people learn.
? A change brings 100 more sales worth ₹500 each, and 40 more returns that cost ₹1,500 each. The result is:
- ₹50,000 more
+ ₹10,000 less
- ₹10,000 more
- No change
= 100 × 500 = 50,000 gained, and 40 × 1,500 = 60,000 lost.
? You can't keep a promised date. When do you say so?
- On the day
- When someone asks
+ As soon as you know, with choices
- Never
= Early news leaves others time to change their plans.
