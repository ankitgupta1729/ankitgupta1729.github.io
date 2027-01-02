# Managerial and lead rounds
icon: users
color: #4338ca
group: The interview itself
blurb: What managers ask, and what leads and managers are asked: priorities, people, planning, incidents, influence and hiring.
why: From about five years on, the hardest round is rarely technical. It asks how you decide, how you treat people, and what happens when things go wrong.

=== managerial-round | The managerial round at any level | 1
> The manager asks: can I give this person a problem and sleep well?
@ Lending your bicycle. You don't check whether they know the rules of physics. You check whether they'll bring it back.
## Three things behind every question

1. **Ownership.** Do you finish, and do you tell me early when you can't?
2. **Judgement.** When two things are urgent, how do you choose?
3. **People.** What happens when someone disagrees with you?

## The classic situations

| Situation | A good answer contains |
|---|---|
| Deadline can't be met | early news, options, a proposal |
| Two urgent tasks | who is hurt by delay, ask when unsure, say what waits |
| Conflict with a colleague | facts, a talk between two people, shared aim |
| You made a mistake | said so at once, limited harm, changed the process |
| Unclear task | a few questions, a small first version |
| The manager is wrong | say it privately with evidence, then support the decision |

## By level

*Fresher:* learning, honesty, shifts and teamwork from college projects. *Three years:* working alone, estimates, difficult clients. *Senior:* choices for the team, helping others, saying no.
!! Saying "I would" when they asked "when did you". Give the real event first.
!! Making yourself the hero and everyone else the problem.
%% **Own it, choose, bring people along.**
Q: You won't meet a deadline. What do you do?
A: Tell my manager as soon as I know, not on the last day, with options. "The export needs four more days. We can ship on Friday without it, move the date, or have Ravi take over the tests. I suggest shipping without it, because only two customers use it." Then I look at why the estimate was wrong. Managers accept bad news. They don't forgive late news.
Q: How do you prioritise when everything is urgent?
A: I ask of each task what happens if it waits one day, and for whom. Customers who can't work, lost money and legal dates come first, then things that block other people, then the rest. I write the order down and show it to the person who owns it, so that what waits is a decision and not an accident.
Q: Tell me about a conflict with a teammate.
A: Use a true one of medium size. "A developer and I argued in tickets about what was a bug. I asked for 20 minutes together. We found that the requirement could be read two ways. We now add an example to each story before the work starts, and the arguments stopped." Show what you understood about their side.
Q: Your client is angry about a delay that wasn't your fault. What do you say?
A: First the client's problem, not the blame. "I understand that your launch is on Monday and this puts it at risk. Here is what will be ready on Friday, and here is what we can do by hand until then. I'll call you at 5 each day." Inside the team we look at the cause later. A client doesn't care which team was late.
? Two managers each give you an urgent task for today. Best first step?
- do the more interesting one
- work all night on both
+ tell both, and ask them to agree on the order
- pick one and say nothing
= The order of work is theirs to settle, and they can only do so if they know.
? Which answer shows ownership of a mistake?
- "The requirements were unclear."
- "Nobody told me."
+ "I released it without the check. I rolled back in ten minutes and added the check to the pipeline."
- "It was a small bug."
= Fact, repair, and a change so that it won't return.

=== tech-lead | The technical lead's interview | 2
> A lead is measured by what the team decides and delivers, not by their own code.
@ A band's drummer: not the loudest, but everyone keeps time by them.
## What they look for

- **Technical direction:** choosing with reasons, and writing the choice down.
- **Raising others:** reviews, pairing, giving away interesting work.
- **Delivery:** cutting a big goal into steps that each bring something.
- **Influence without authority:** other teams don't report to you.

## Write decisions down

An architecture decision record of one page: context, options, choice, consequences. In the interview, tell one like this: "We needed search. Options: the database's own text search, or a separate engine. We had 200,000 rows and one operations person, so we chose the database, and wrote down that at 5 million rows or with typing errors to handle we'd look again."

## Technical debt

Treat it as a cost with a number. "Each release needs six hours of work by hand, 26 times a year. That's 156 hours. Automating takes 60." Then it competes fairly with features.

## Reviews

Look for correctness, safety, clarity, tests, in that order. Leave style to a tool. Ask questions rather than give orders, and say what is good.
!! Answering only with technology. A lead round is about people deciding together.
!! "I review every line." Then you're the queue that everyone waits in.
%% **Decide, write, teach, deliver.**
Q: Two senior engineers in your team disagree about the architecture. What do you do?
A: I get the aim and the limits agreed first, because most fights are about different assumptions. Each writes one page with costs and risks, and we compare them against the same list. If a small test can decide it, we run one for two days. If not, I decide by a date, write down why, and ask the other engineer to watch for the signs that would prove us wrong. Then the whole team supports one way.
Q: How do you balance your own coding with leading?
A: I keep my hands in the code, but not on the critical path: reviews, prototypes, tools, a small fix each week. If the release depends on my code, I'm blocked every time someone needs me. I protect two mornings a week for deep work and tell the team when I can be interrupted.
Q: How do you convince a product manager to spend time on technical debt?
A: In their terms: money, speed and risk. "The last three delays came from this module. Two weeks now would take three days off every feature that touches it, and there are six this quarter." I offer a part that helps the next feature, rather than a month of clean-up with nothing to show.
Q: How do you help a teammate who is stuck in growth?
A: I look for a task just beyond what they do today, say clearly that it is a stretch, and agree on how often we talk. I review the thinking rather than the result. At the end I let them present it. Giving away the interesting work is hard, and it's the main job.
? Which task should a tech lead avoid taking alone?
- a review
- a prototype
+ the critical piece that blocks the release
- a small internal tool
= Interruptions are part of the role, so that piece will be late.
? By-hand releases cost 5 hours, 24 times a year. Automating costs 40 hours. How much is saved in the first year?
- 40 hours
+ 80 hours
- 120 hours
- nothing
= 120 − 40 = 80.

=== people-manager | The people manager's interview | 2
> They want proof that people do better work, and stay, because of you.
@ A gardener. You can't pull a plant to make it grow. You see to light, water and space, and remove what strangles it.
## What the rounds cover

[Amazon's guide for software development managers](https://atoz.amazon/en-us/jobs/hiring-process/interview-prep/software-development-manager) names system design, its Leadership Principles and management skills such as risk, resources, team growth and stakeholders. [A guide to Google's process](https://www.aced.io/guides/google-engineering-manager-interview) lists coding, system design and people leadership. So prepare both halves.

## The five topics

1. **Growing people.** Regular one-to-ones, clear expectations, real feedback.
2. **Low performance.** Early, specific, kind, in writing.
3. **Hiring.** What you look for, and how you keep it fair.
4. **Delivery.** Goals, plan, risk, saying no.
5. **Change.** New direction, a reorganisation, people leaving.

## Feedback that works

Situation, behaviour, effect, then a question. "In Tuesday's review you answered for Meera twice. She stopped talking. What did you notice?" Soon, in private, about one thing.

## Low performance, step by step

::flow Clear gap: with examples > Ask why: skill, will, or something at home? > Plan: goals and help, four to eight weeks > Weekly talk: written notes > Better: say so. Not better: act, with HR
!! "I've never had to deal with a low performer." After some years as a manager, nobody believes it.
!! Taking credit for the team's results. Say "the team did X, and my part was Y".
%% **Grow, correct, hire, deliver, steer.**
Q: Tell me about a time you managed a low performer.
A: Keep the person unnamed. "An engineer missed three dates in a row. I told him plainly, with the three examples, and asked what was going on. He'd been moved to a system that he didn't know and was ashamed to ask. We agreed on two goals for six weeks and a partner for an hour a day. He met both, and a year later he trained others." Have a second story where it didn't work, and show that you were fair and timely there too.
Q: How do you keep good people?
A: I find out what each one wants before they're tempted to leave: in one-to-ones I ask what work they'd like more of and what annoys them. Then I act on something small quickly. People stay for growth, respect, fair pay and a manager who removes obstacles. When someone does leave, I thank them and ask what I could have seen earlier.
Q: How would you spend your first 90 days as our manager?
A: First month: listen. One-to-ones with everybody, the same five questions, the numbers and the last incidents. Second month: agree with my manager and the team on three problems worth solving, and fix one small painful thing. Third month: a plan for the next half year, with owners. I wouldn't reorganise anything in the first weeks, because I wouldn't know yet why things are as they are.
Q: How do you handle a strong engineer who is rude to others?
A: I treat it as a performance matter and not as a personality. I tell them in private what I saw and what it cost: two people stopped asking questions. I say what must change, by when, and I help. If it continues, there are consequences, however good the code is. The team watches what I tolerate.
? Good feedback is given
- once a year
- in front of the team, so that all learn
+ soon, in private, with a concrete example
- by email only
= It's fresh, it's safe, and it's clear.
? An engineer's work has dropped sharply. What comes first?
- a formal warning
- move them to another team
+ a private talk with examples, and the question why
- ignore it for a quarter
= The cause decides the remedy.

=== planning-delivery | Planning, estimates and stakeholders | 2
> Promise outcomes, give ranges, show risks early, and make every "yes" name its "no".
@ A family with one car and four appointments. A plan is the order you agree on, not the wish that there were four cars.
## From goal to plan

::flow Outcome: what changes for users? > Slices: each useful alone > Riskiest first > Range: 6 to 9 weeks > Check every week > Tell people before they ask

## Capacity, in numbers

Six engineers, two weeks, 10 working days: 60 days. Take away holidays (4), support (8) and meetings and reviews (12), and **36** remain. Plans that count 60 are late before they start.

## When the date is fixed

Scope must move. List what is needed on day one, what can follow, and what nobody would miss. Adding people late usually slows things down, since they must be taught.

## Three sentences for a status report

"We're on track for the 20th, with one risk: the bank's test system. If it isn't ready by Friday, we'll ship without refunds. I need a decision from you by Thursday." State, risk, ask.
!! Reporting green for weeks and then red. Yellow is a useful colour.
!! Giving a single date when you're unsure. Give a range, and what would narrow it.
%% **Outcome, slices, riskiest first, no surprises.**
Q: How do you estimate a project you've never done before?
A: I split it until I recognise pieces, compare those with past work, and mark what is unknown. For the biggest unknown I ask for a few days to try it. Then I give a range with the assumption behind each end and a date for the next, narrower estimate. I'd rather say "8 to 14 weeks, and I'll know more on the 15th" than defend a wrong 10.
Q: Sales has promised a feature that doesn't exist. What do you do?
A: I find out what the customer really needs and by when, because it's often less than what was promised. I bring options with their price: a small version by the date, which pushes work X back by three weeks, or the full one in the next quarter. The person who owns the plan chooses. Afterwards I talk with sales about a way to check with us first. Blaming them wouldn't get the feature built.
Q: How do you say no to a senior leader?
A: I say what I can do, and show the cost of the rest. "Yes, we can do this in March. To do it in February, the payment work moves to April, and we lose the festival season. Which do you prefer?" It gives them a choice instead of a refusal, and if they know something that I don't, they can tell me.
? A team has 5 people for 10 days. Leave takes 3 days, support 7, meetings 10. What can be planned?
- 50 days
- 40 days
+ 30 days
- 20 days
= 50 − 3 − 7 − 10 = 30.
? The release date is fixed and the work is too much. What should move first?
- quality
- the team's weekends
+ scope
- nothing
= Less, and good, beats everything, and broken.

=== incidents-decisions | Incidents, risk and hard decisions | 3
> First stop the harm, then tell people, then find the cause, and change the system rather than the person.
@ A kitchen fire. You turn off the gas. Nobody asks who bought the pan until the flames are out.
## The order

::flow Notice > One person leads > Limit: roll back or switch off > Tell users and leaders: every 30 minutes > Repair > Review without blame > Two or three actions with owners

## A review that helps

Timeline, effect, causes (more than one), what went well, what we change. "Human error" isn't a cause. Ask what made the mistake easy: no check, a confusing button, a tired person at 3 a.m.

## Hard choices

Write down the options, who is affected, what can be undone, and what you don't know. **If it can be undone, decide fast. If it can't, go slowly and ask widely.**

## Ethics at work

You may be asked to hide a fault, use people's data for something they didn't agree to, or claim more than a model can do. Say what you see, suggest a way that is honest, put it in writing, and use the company's reporting line if needed. Interviewers respect a clear limit.
!! Looking for the guilty person while users still can't pay.
!! Ten actions after a review. Two get done. Choose those.
%% **Stop, tell, fix, learn.**
Q: Tell me about a production incident you handled.
A: Give times and numbers. "At 18:10 payments failed for 12% of users after our release. I took the lead, we rolled back in nine minutes, and support had a message for customers by 18:25. The cause was a setting missing in one region. We added a check that compares settings before each release, and it has caught two cases since." Then one honest line on what you'd do better.
Q: A model your team released treats one group of customers unfairly. What do you do?
A: I limit the harm first: go back to the older rule or send those cases to people. I confirm it with the data, by group, and find out who was affected. I tell my manager, and the legal and customer teams, plainly and the same day. Then repair: data, features, thresholds, and a test by group that blocks the next release. We also decide how to put things right for the people affected.
Q: Tell me about a decision you made with too little information.
A: Show the method: what I knew, what I didn't, what it would cost to wait, and whether I could go back. "We had to choose a supplier in two days. I picked the one with a monthly contract, though it was 10% dearer, because leaving would be easy. Three months later we changed, at no cost." A choice that turned out wrong, but was reasonable, is a fine story too.
? During an incident, what comes before finding the cause?
- writing the review
+ limiting the harm
- naming who did it
- planning the next release
= Users first. The logs will still be there in an hour.
? A review says "cause: human error". What is missing?
- the name of the person
- a punishment
+ what made the error easy, and how the system will stop it
- nothing
= People will make mistakes again. The system can catch them.
