name: Product and project manager
icon: compass
role:
prep: product-management
order: 12
line: Product sense, numbers, delivery and bringing people who disagree to one plan.

=== fresher
> Associate or trainee. Structure, curiosity about users, and a feeling for numbers.
- Case | improve a product, estimate something | /interview/interview-craft/case-estimation
- Analytical | a metric, a little SQL | /interview/experiments/metrics
- HR | motivation, teamwork | /interview/hr-round
~ interview-craft/case-estimation, experiments/metrics, interview-craft/explaining-simply, sql/group-null-case
## concepts
Q: What is the difference between a product manager and a project manager?
A: The product manager decides what should be built and why, and answers for whether it helped. The project manager sees to it that what was decided arrives: plan, people, risks, dates. In small firms one person does both. The quickest test is the question after launch: "Did it work for users?" goes to the first, "Was it on time and in budget?" to the second.
Q: What is an MVP, and what is a bad one?
A: The smallest version that lets real people do the one thing that matters, so that we learn whether they want it. For a food delivery idea it can be a list of five restaurants, a phone number and a friend with a scooter. A bad one is either too large, with login, ratings and a dark mode before the first order, or so poor that people leave because of faults, and we learn nothing about the idea. Before I build it, I write down what result would make me go on, and what would make me stop.
## design
Q: Design an app that helps people in your city share rides to work.
A: I choose one group first: office workers who travel 10 to 20 km at fixed times. What hurts: cost, waiting, and trust in strangers. I'd start with one office area and with verified work addresses, because trust decides here. First version: say your route and time, get three matches, chat, split the cost. I'd leave out payments and live maps. I'd measure how many share a second ride within two weeks. The largest risk is too few people on one route, so I'd begin narrow and dense.
Q: How many cups of tea are sold at railway stations in India each day? Talk me through it.
A: I say my steps aloud. Indian Railways carries very roughly 2 crore passengers a day. Suburban travellers in large cities, perhaps half of them, buy little: say 1 in 20. Of the other crore, maybe 1 in 3 buys a cup at a station. That gives about 5 lakh plus 33 lakh, so near 40 lakh cups. Then I check it from another side: 7,000 stations would mean about 550 cups each, which is plausible as an average of a few huge ones and many tiny ones. I name my weakest guess, the "1 in 3", and say how I'd test it: an hour at two stations.
## hr
Q: Why product management, and not engineering or design?
A: Give a moment and not a definition. "In our college app I was supposed to write code, but I kept calling students to ask why they didn't use it. We removed three screens, and use doubled. That part I'd do for free." Then show that you know the less pleasant side: no one reports to you, much is writing and waiting, and you answer for results that others build. Avoid "I want to be the CEO of the product". It tells them that you look forward to deciding, and most of the work is understanding.

=== mid
> You've launched things, and can say what they changed.
- Product sense | goals, users, trade-offs | /interview/interview-craft/case-estimation
- Execution | metrics, a fall, an experiment | /interview/experiments
- Technical | how things work, with engineers | /interview/cs-fundamentals/networking-apis
- Behaviour | conflict, influence | /interview/leading/managerial-round
~ experiments/ab-testing, experiments/metrics, leading/planning-delivery, interview-craft/star-behavioural
## concepts
Q: How do you order a list of 40 wishes?
A: First I ask which goal matters this quarter, and lay aside what doesn't serve it. That removes half. For the rest: how many users, how much it helps, how sure am I, how much work. A score helps the talk, but doesn't replace it. I check the top five for what they depend on, and keep room for repairs. Then I publish the order with reasons, and above all what we won't do now.
Q: When would you launch something without an A/B test?
A: When there are too few users to measure, when it's required by law, when it repairs something broken, or when it can't be split, such as a new price for everyone in one city. Then I write down beforehand what I expect, release in steps, compare before and after with a similar group, and talk to users. And I say that our certainty is lower.
## code
Q: From a table `orders(user_id, day)`, find the share of users who ordered again within 7 days of their first order.
A: First each user's first day, then whether there is a later order within the window.
```sql
WITH first AS (SELECT user_id, MIN(day) AS d0 FROM orders GROUP BY user_id)
SELECT ROUND(100.0 * COUNT(DISTINCT o.user_id) / COUNT(DISTINCT f.user_id), 1) AS again_pct
FROM first f
LEFT JOIN orders o ON o.user_id = f.user_id
  AND o.day > f.d0 AND o.day <= DATE(f.d0, '+7 days')
WHERE f.d0 <= DATE((SELECT MAX(day) FROM orders), '-7 days');
```
The last line matters: people whose first order was three days ago haven't had their seven days yet, and would pull the number down. This is written for SQLite. Other databases add days in another way.
## design
Q: Daily use of your app fell by 10% since yesterday. What do you do?
A: First, is it real? I check the tracking, a late data job, a holiday, and the same weekday last week. Then I cut it: Android or iPhone, version, city, new or old users, and which step. If it's only one version, I look at the release. If it's everywhere at the same minute, I look at a service, such as login. If it's slow and even, I look at seasons or a competitor. In parallel I tell people what we know and when I'll report again. I say what I'd do for each finding: take the release back, repair the tracking, or dig deeper. I don't call ten engineers before the first check.
## manager
Q: Engineers say your requirements change all the time. What do you do?
A: I ask for the last three cases. Often I learned something late that I could have known before, so I bring an engineer and a designer into talks with users, and test a drawing before we build. I fix the goal and leave the way open. Changes in the middle of a sprint cost something, and I name what drops out for them. Then I ask again after a month whether it's better.
Q: A salesperson has promised a customer a feature that doesn't exist. What do you do?
A: I find out what was promised, to whom, in which words, and by when. Then I talk with the customer together with the salesperson: what do they want to achieve? Often there's a way with what we have. If not, I tell them honestly what we can do and when, or that we won't. I don't throw the plan away for one contract without showing what it pushes out. Afterwards I speak with sales: they need to know what is coming, and get a short list of what may be promised and whom to ask. If they asked us and got no answer, that part is mine.

=== senior
> A larger area, unclear goals and results across several teams.
- Strategy | where to play, what to refuse | /interview/leading/planning-delivery
- Depth | a product you led, good and bad | /interview/interview-craft/tell-your-project
- Leadership | influence without authority | /interview/leading/tech-lead
~ leading/planning-delivery, leading/tech-lead, experiments/causal-inference
## concepts
Q: How do you choose one main metric for a product, and what can go wrong with it?
A: It should rise only when users get what they came for, and it should lead to income later. For a learning app that's lessons finished in a week per learner, and not downloads or minutes. Minutes would reward a confusing app. Then I add two or three guards that must not get worse, such as complaints, people who cancel, and cost. What goes wrong: teams learn to move the number without helping anyone, for example by cutting lessons into halves. So I look at real users beside the number, and ask once a year whether it still fits.
## design
Q: Should our food delivery company start delivering medicines?
A: I ask what we'd win and whether we have a right to win. We have riders, addresses and daily use. But medicines need licences, prescriptions, storage and trust, and mistakes harm people. I'd look at demand in our searches, margins and what others do. The cheapest test: one city, one pharmacy chain as partner, only common items without prescription, for eight weeks. I'd continue if a fifth of users order again and the riders' time still pays. If the answer needs our own pharmacies, I'd say no.
## manager
Q: Your product has missed its goal two quarters in a row. What do you tell leadership?
A: The truth, with what we learned. "We expected 20% and have 8%. We thought price was the hurdle, and it was trust. We saw it in 30 talks. I suggest we stop the discount work and put the team on returns. If we don't see 12% by June, I'll propose to close it." I don't hide behind the market. Leadership can live with a wrong guess, and not with a surprise.

=== lead
> Group or principal product manager.
- Strategy | portfolio, several products | /interview/leading/planning-delivery
- People | guiding other managers | /interview/leading/people-manager
~ leading/planning-delivery, leading/people-manager, experiments/metrics
## design
Q: How do you build a yearly plan across several teams, when half of it will change?
A: I fix goals and not features: three results for the year, each with a number and a reason. For the next quarter the teams commit to something concrete. For the one after, a direction. Beyond that, questions we want to answer. About a fifth of the time stays free for surprises and repairs. I draw the few things that teams need from each other, since plans break there and not inside a team. Each quarter we look at what we learned, and stop something. I show leadership what would make us change the plan, so that a change looks like a result and not like a failure.
## manager
Q: Two of your product managers want the same engineers. How do you decide?
A: I don't decide by who speaks better. Both write one page: which goal, what we lose by waiting, what is the smallest useful part. I compare against the company's goal and let them question each other's page. Often one can begin with research while the other builds. I decide by Friday, explain it to both together, and say when we'll look again.
Q: How do you help a product manager who writes perfect documents but launches nothing?
A: I ask what they're afraid of. Often it's being wrong in public, so each paper waits for one more check. We take the next idea and cut it until it can reach a hundred users in two weeks. I say aloud that a failed test is a good result for them, and I mean it when it comes. I take approvals away, including mine. They show what was learned in the team round, and not the document. If it's the team around them, such as a slow release, I work on that. After two or three rounds most people find their rhythm. If not, a role in research or analysis may suit them better.

=== manager
> Head of product or programme.
- Leadership | vision, team, results | /interview/leading/people-manager
- Delivery | many projects, risk | /interview/leading/planning-delivery
~ leading/people-manager, leading/planning-delivery, leading/incidents-decisions
## concepts
Q: How do you decide to stop a product that still has loyal users?
A: I look at what it costs in people and attention, whether it can still grow, and what those people could do elsewhere. Then who the users are, and what they'd lose. If I stop it, I do so properly: early notice, a date, a way to take their data along, help with moving to something else, and a person to talk to for large customers. I check contracts and legal duties on data. I tell the team first, and name what was good and what comes next for them. A product that is neither cared for nor closed is the worst for everyone.
## design
Q: How do you organise product teams as the company grows from two to eight?
A: Around what users want to do, and not around parts of the system: finding, paying, getting help. Each team has what it needs to launch alone, and one number that it owns. What several teams need, such as login or design parts, goes to one team that treats the others as its customers. I accept that the borders will be wrong in places, and look at where teams wait for each other most. That shows the next change. I don't change everything at once, since each move costs weeks of knowledge. And I keep two or three people who know the whole.
## manager
Q: A large project is three months late, and you take it over today. What do you do in the first two weeks?
A: I listen before I plan. Talks with each team, the real state of each part (seen and not told), and the list of what must be there on day one. Then I cut: what can follow later? I find the one path that decides the date, and remove what blocks it. After two weeks I give a new date as a range, with its risks, once and honestly. I don't look for guilty people, because those who know most would go silent.
Q: The CEO brings a new idea every week, and your teams can't keep up. What do you do?
A: I don't fight the ideas, since some are good and they come from talks that I don't have. I give them a place: a list that we look at together every two weeks, with one line each on which goal it serves. Then I ask the question that helps: "This can start on Monday. Which of these three should wait?" I offer a cheap test for the strongest one. Teams hear about ideas only after we've decided, and never in the corridor, and I agree on that with the CEO in private. After a while I show which ideas we tried and what they brought. That builds the trust which makes weeks calmer.
