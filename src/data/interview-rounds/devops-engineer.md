name: DevOps, cloud and reliability engineer
icon: cloud-cog
role: devops-engineer
prep: devops-cloud
order: 10
line: Linux, networks, containers, pipelines and keeping services up, from a first job to leading the platform.

=== fresher
> Linux and networks that you really understand, and something you've automated yourself.
- Online test | Linux, networks, scripts | /interview/cs-fundamentals
- Technical round | commands, containers, a fault to find | /interview/cs-fundamentals/docker-kubernetes
- HR | shifts, place, learning | /interview/hr-round
~ cs-fundamentals/linux-shell, cs-fundamentals/networking-apis, cs-fundamentals/docker-kubernetes, cs-fundamentals/git
## concepts
Q: A website doesn't open. How do you find the cause from your terminal?
A: From the outside in. Does the name resolve (`dig`)? Does the machine answer on the port (`nc -vz host 443`)? What does the server say (`curl -v`)? A time-out points to a network or firewall, "refused" to a service that isn't running, a certificate error to TLS, and 502 to the app behind the proxy. On the server: is the process up, what do the logs say, is the disk full? Saying the order aloud matters more than any single command.
Q: What do file rights such as 640 mean?
A: Three digits for owner, group and everyone else. Each is a sum: 4 read, 2 write, 1 run. 640 lets the owner read and write, the group read, and others nothing. For a folder, "run" means the right to enter it. `chmod 777` makes an error go away and opens the file to everybody, so it's never the repair. The right question is which user the program runs as.
Q: What is infrastructure as code good for?
A: The set-up is written in files: servers, networks, rights. So it can be reviewed, repeated for a test system, rolled back, and read by a new colleague. Changes made by hand are forgotten, and nobody knows afterwards why the two systems differ. The price is discipline: once a thing is in code, no one should change it by hand.
## code
Q: Write a shell line that finds the ten addresses with the most requests in a web log.
A: Take the first field, sort so that equal ones stand together, count, sort by count.
```bash
awk '{print $1}' access.log | sort | uniq -c | sort -rn | head -10
```
`uniq` only joins neighbours, which is why the first `sort` is needed. If asked for only failed requests, I'd add a condition on the status field: `awk '$9 >= 500 {print $1}'`.
Q: Write a script that warns when a disk is more than 85% full.
A: Ask the system for the numbers, and return a code that a scheduler can act on.
```python
import shutil
def check(paths, limit=85):
    full = {p: round(100 * (u := shutil.disk_usage(p)).used / u.total) for p in paths}
    return {p: v for p, v in full.items() if v > limit}
late = check(["/"], limit=101)
print("ok" if not late else f"WARNING {late}")
```
I'd mention that a fixed percentage is rough: 15% of a huge disk is plenty. A better alarm says when the disk will be full at today's pace.

=== mid
> Two to four years. You've run things in production, and can explain one failure in detail.
- Technical depth | Kubernetes, cloud, networks | /interview/cs-fundamentals/docker-kubernetes
- Practical | repair a broken system, write a pipeline | /interview/test-automation/pipelines-flaky
- Scenario | an incident, step by step | /interview/leading/incidents-decisions
- Manager | on call, ownership | /interview/leading/managerial-round
~ cs-fundamentals/docker-kubernetes, mlops/cloud, test-automation/pipelines-flaky, leading/incidents-decisions
## concepts
Q: A pod stays in "Pending". What do you look at?
A: `kubectl describe pod` and its events, which usually name the reason. Typical ones: no node has enough free memory or processor for the request, a taint or a rule keeps it away, a volume can't be attached in that zone, or a quota is used up. If the requests are simply too large, I compare them with what the app really uses. If the cluster is full, I check whether the autoscaler tried and what stopped it.
Q: How do you update a service on Kubernetes without losing requests?
A: A rolling update alone isn't enough. The new pod must say when it's ready, so a readiness check that tests what matters. The old pod must finish its work: on the stop signal it stops taking new requests, completes those in progress, and a short pause gives the load balancer time to notice. I set how many may be missing at once, and a budget so that maintenance doesn't take too many. Then I test it with steady traffic during an update and count the errors.
Q: What is the difference between a security group and a network ACL in AWS?
A: A security group belongs to a machine or service and remembers connections: if the request was allowed in, the answer may leave. It only has rules that allow. A network ACL belongs to a subnet, doesn't remember, so both directions need rules, and it can also deny. In daily work I use security groups, with other groups as sources instead of addresses, and keep ACLs as a coarse second wall.
## design
Q: Design the path to production for ten small services.
A: One template for all. On each change: build once, unit tests, a scan of packages and image, and the image gets the commit as its name. The same image goes to test and then to production, with only settings changed. Git holds the wished state, and a tool such as Argo CD makes the cluster match it. Release goes to 10% first, and stops by itself if errors rise. Secrets come from a store. Going back means returning to the last commit. Time from commit to live: under 20 minutes.
## manager
Q: You're called at 3 a.m. and don't know the system that is failing. What do you do?
A: I accept the alarm so that others know it's handled, read the runbook and look at what changed last, since most failures follow a change. If going back is safe, I do that first. If I'm not getting anywhere within 15 minutes, or customers are hurt, I call the person who knows. That's what the list is for. I write down times as I go. Next day I improve the runbook, because I'm the best judge of what was missing.

=== senior
> Reliability as a design question, cost, and influence on how others build.
- Design | many regions, failure, data | /interview/rounds/software-engineer
- Depth | a hard incident, root causes | /interview/leading/incidents-decisions
- Leadership | standards, mentoring | /interview/leading/tech-lead
~ leading/incidents-decisions, cs-fundamentals/docker-kubernetes, mlops/cloud, leading/tech-lead
## concepts
Q: The service promises 99.9% a month. What does that allow, and how do you use it?
A: 0.1% of a 30-day month is about 43 minutes. That's the error budget. While it lasts, teams release freely. When it's nearly spent, we slow down and work on stability. It turns "be careful" into a number that product and engineering share. I alarm on how fast it burns: at 14 times the normal speed, one hour uses 2% of the month, which is worth waking someone for.
## design
Q: How would you design for the loss of a whole cloud region?
A: First the business answer: how long may we be away, and how much data may we lose? For an hour and five minutes of data, I'd keep copies of data and images in a second region, a small system running there, and everything as code, so that it grows within the hour. For seconds, both regions must be live, which makes writing data hard and doubles the cost. I name what we depend on besides: DNS, login, payment partner. And we practise the switch twice a year, because untested plans fail in the first ten minutes.
Q: A retry storm took down your platform. Explain, and prevent it.
A: One service got slow, and its callers gave up and tried again. Three layers with three tries each can turn one request into 27. The slow service drowned, though its first trouble was over. Repairs: retry only at one layer, wait longer each time with some chance, a limit on retries as a share of traffic, circuit breakers that stop calling for a while, and a server that refuses early when it's full. Time limits get shorter from the outside to the inside.
## manager
Q: Developers don't want to be on call for their services. How do you handle it?
A: I understand it. Bad alarms at night would put anyone off. So I first make it bearable: remove alarms that need no action, write runbooks, arrange fair turns and time off. Then I do the first weeks together with them. I explain the gain: those who feel the pain repair its cause, and they get the say in how it's built. And I show the numbers after three months: calls per week, before and after.

=== lead
> Platform or reliability lead.
- Architecture | platform for many teams | /interview/leading/tech-lead
- Leadership | roadmap, cost, risk | /interview/leading/planning-delivery
~ leading/tech-lead, leading/planning-delivery, leading/incidents-decisions, mlops/cloud
## design
Q: Kubernetes or something simpler for a company of 30 engineers?
A: I ask what we need in two years. For a handful of services, a managed container service gives releases, scaling and little care. Kubernetes pays when there are many services, special needs or several clouds, and when two or three people can look after it. I've seen teams serve Kubernetes more than their customers. I'd choose the simple one, keep everything in containers and as code, and name the signs that would make us move.
## manager
Q: How do you get money for work on reliability that nobody sees?
A: I show what its absence costs. "Last year: 14 incidents, 31 hours, about ₹90 lakh in lost orders, and two engineers left because of the nights." Then a plan in parts with a result each quarter, and the error budget as a rule that the product side has agreed to. I choose as the first part something that also speeds up releases, because people can feel that.

=== manager
> People, budgets, suppliers, and a calm voice in an incident.
- People | on call, growth, hiring | /interview/leading/people-manager
- Delivery and risk | audits, cost, suppliers | /interview/leading/planning-delivery
~ leading/people-manager, leading/planning-delivery, leading/incidents-decisions, hr-round/hr-introduce-yourself
## manager
Q: The cloud bill is 40% over budget. Leadership wants it solved this month. What do you do?
A: In the first week I find where it went: new traffic is good news, idle machines aren't. Quick steps: switch off what nobody uses, stop test systems at night, right sizes, old copies. That often brings 15 to 20%. Then reserved prices for steady use, and owners with their own number each week. I tell leadership openly what this month can bring and what needs a quarter, and what I won't cut, such as backups.
