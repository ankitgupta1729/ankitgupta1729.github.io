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
## design
Q: Design an app that helps people in your city share rides to work.
A: I choose one group first: office workers who travel 10 to 20 km at fixed times. What hurts: cost, waiting, and trust in strangers. I'd start with one office area and with verified work addresses, because trust decides here. First version: say your route and time, get three matches, chat, split the cost. I'd leave out payments and live maps. I'd measure how many share a second ride within two weeks. The largest risk is too few people on one route, so I'd begin narrow and dense.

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
## manager
Q: Engineers say your requirements change all the time. What do you do?
A: I ask for the last three cases. Often I learned something late that I could have known before, so I bring an engineer and a designer into talks with users, and test a drawing before we build. I fix the goal and leave the way open. Changes in the middle of a sprint cost something, and I name what drops out for them. Then I ask again after a month whether it's better.

=== senior
> A larger area, unclear goals and results across several teams.
- Strategy | where to play, what to refuse | /interview/leading/planning-delivery
- Depth | a product you led, good and bad | /interview/interview-craft/tell-your-project
- Leadership | influence without authority | /interview/leading/tech-lead
~ leading/planning-delivery, leading/tech-lead, experiments/causal-inference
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
## manager
Q: Two of your product managers want the same engineers. How do you decide?
A: I don't decide by who speaks better. Both write one page: which goal, what we lose by waiting, what is the smallest useful part. I compare against the company's goal and let them question each other's page. Often one can begin with research while the other builds. I decide by Friday, explain it to both together, and say when we'll look again.

=== manager
> Head of product or programme.
- Leadership | vision, team, results | /interview/leading/people-manager
- Delivery | many projects, risk | /interview/leading/planning-delivery
~ leading/people-manager, leading/planning-delivery, leading/incidents-decisions
## manager
Q: A large project is three months late, and you take it over today. What do you do in the first two weeks?
A: I listen before I plan. Talks with each team, the real state of each part (seen and not told), and the list of what must be there on day one. Then I cut: what can follow later? I find the one path that decides the date, and remove what blocks it. After two weeks I give a new date as a range, with its risks, once and honestly. I don't look for guilty people, because those who know most would go silent.
