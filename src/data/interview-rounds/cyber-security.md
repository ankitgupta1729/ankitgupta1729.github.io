name: Cyber security
icon: shield-check
role:
prep: cyber-security
order: 11
line: Security operations, testing, application and cloud security, up to leading a security team.

=== fresher
> Networks and Linux that you understand, curiosity, and clear limits about what you may test.
- Online test | networks, Linux, basics | /interview/cs-fundamentals
- Technical round | attacks and defences, reading a log | /interview/testing/security-mobile-access
- HR | shifts, honesty, background check | /interview/hr-round
~ cs-fundamentals/networking-apis, cs-fundamentals/linux-shell, testing/security-mobile-access, cs-fundamentals/operating-systems
## concepts
Q: What is the difference between a vulnerability scan and a penetration test?
A: A scan is a program that compares systems with a list of known weaknesses. It's quick, runs weekly and gives false alarms. In a penetration test, a person with written permission tries to get in, joins small weaknesses together and shows what an attacker could really reach. The scan says "the lock is an old model". The test says "I was in the safe". A company needs both, the first all the time.
Q: How does multi-factor login help, and how do attackers get round it?
A: A stolen password alone no longer opens the door. Attackers then phish the code through a false page that passes it on, tire the user with push requests until one is approved, or move the phone number to another SIM card. So app codes are better than SMS, push requests should ask for a number shown on the screen, and hardware keys or passkeys are best, because they only answer the true address.
## code
Q: Find addresses with five or more failed logins within one minute.
A: For each address keep the recent times, drop the old ones, and count.
```python
from collections import defaultdict, deque
def attackers(events, limit=5, window=60):
    seen, bad = defaultdict(deque), set()
    for t, ip, ok in events:                 # in order of time
        if ok: continue
        q = seen[ip]; q.append(t)
        while t - q[0] >= window: q.popleft()
        if len(q) >= limit: bad.add(ip)
    return bad
log = [(i * 10, "10.0.0.9", False) for i in range(5)] + [(i * 60, "10.0.0.7", False) for i in range(1, 9)]
print(attackers(sorted(log)))   # {'10.0.0.9'}
```
Then I'd say what this misses: one try each against a thousand accounts, which needs a count per password or per network instead.

=== mid
> Two to four years. Real alerts, real findings, and how you explained them.
- Technical depth | your field: operations, testing or cloud | /interview/testing/security-mobile-access
- Scenario | an attack, step by step | /interview/leading/incidents-decisions
- Manager | pressure, communication | /interview/leading/managerial-round
~ leading/incidents-decisions, leading/managerial-round, cs-fundamentals/docker-kubernetes, cs-fundamentals/networking-apis
## concepts
Q: An alert shows that a user signed in from two countries within an hour. What do you do?
A: I don't assume. Could it be a VPN, a phone network or a shared account? I look at the device, the browser, whether the second factor was used, and what was done afterwards: new mail rules, large downloads, changed settings. If it's doubtful, I end the sessions, block the login and reach the user by phone, not by mail. Then I look for the same address in other accounts. I note each step with its time.
Q: How do you rate a finding, if the tool says 9.8 but the system is only internal?
A: The score speaks about the weakness alone. I add our situation: can it be reached, by whom, is there a known attack in use, what lies behind it, and what protects it? An old server inside that holds salaries may come before a public page with no data. I write the reason next to the rating, so that it can be questioned, and agree on a date for the repair by class.
## design
Q: How would you build security into a team's release pipeline without stopping it?
A: In steps. First show findings without blocking: secrets in code, known weak packages, risky patterns, image scans. Remove the false alarms. Then block only on what is serious and new. Each finding says how to repair it. Old ones get a plan. For risky features we spend half an hour on "what could someone do with this?" before the code. If the checks take more than a few minutes, people will find a way round, so speed is part of security.
## manager
Q: You find a serious weakness, and the team says they have no time. What do you do?
A: I show what could happen on their own system, with permission, in a minute's demonstration. I offer the smallest repair, or a temporary protection, and write the ticket so that they can start at once. If the date still slips, the owner of the risk signs that they accept it until a named day. That signature often makes time appear. I don't shout, since I'll need them next month too.

=== senior
> You see the whole path of an attack and choose where to spend effort.
- Design | the security of a system or cloud | /interview/software-design
- Depth | a hard case that you led | /interview/interview-craft/tell-your-project
- Leadership | influence on teams | /interview/leading/tech-lead
~ leading/tech-lead, leading/incidents-decisions, leading/planning-delivery
## design
Q: Review this: a mobile app talks to an API, and files go to cloud storage. Where do you look?
A: I draw the data's path and ask at each border: who are you, may you, and can it be read on the way? **App:** secrets inside it, since everything in an app can be read. **API:** rights checked for each object, limits on requests, checked input. **Storage:** closed to the public, links that expire, type and size of files checked, scanned. **Cloud rights:** each service only what it needs. **Logs:** who read what, and no private data inside. **People:** who can reach production? I rank what I find by harm and give the first three.
## manager
Q: How do you get a board to understand a security risk?
A: In their language: event, chance, cost, choice. "If an attacker locks our order system, we lose about ₹2 crore a day, and today it would take us six days. With tested backups, two. That costs ₹60 lakh." One picture, two options and my recommendation. I don't use fear or abbreviations. And I say what we don't know, which makes the rest more credible.

=== lead
> Lead of a security team or field.
- Strategy | what to protect first | /interview/leading/planning-delivery
- Leadership | team, incidents | /interview/leading/incidents-decisions
~ leading/incidents-decisions, leading/planning-delivery, leading/tech-lead
## manager
Q: How do you run a team that watches alerts day and night?
A: The enemy is tiredness. I count alerts per person and how many needed action. If nine of ten are noise, we tune the rules before we hire. Simple steps run by themselves. Shifts are fair, with real handovers, and each week has time for hunting and learning. After each large case we look at what would have shown it earlier. People leave this work because of boredom and noise, more than because of difficulty.

=== manager
> Head of security. Risk, budget, law and trust.
- Leadership | risk, budget, suppliers | /interview/leading/planning-delivery
- People | rare skills, growth | /interview/leading/people-manager
~ leading/people-manager, leading/planning-delivery, leading/incidents-decisions
## manager
Q: Customer data has leaked. You lead the response. What happens on the first day?
A: A small group with one leader, a log of decisions, and a separate channel, because mail may be read. Technical: stop the leak, keep evidence, find how far it goes. Legal: which authorities and customers must be told and by when, since rules such as India's CERT-In directions set short times, so legal is at the table from the first hour. Customers: plain words, what we know and what they should do. I don't say "no data was affected" before we know it. Afterwards we share what we changed.
