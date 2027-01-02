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
Q: What is the difference between encryption, hashing and encoding?
A: **Encryption** hides a text from everyone without the key, and with the key it comes back. **Hashing** makes a fixed fingerprint that can't be turned back, so it's used to check files and to store passwords, there with a salt and a slow method such as Argon2 or bcrypt. **Encoding**, for example Base64, only changes the form so that data can travel. Anybody can read it, so it protects nothing. A frequent mistake is to find Base64 in a program and call it encrypted.
Q: What is SQL injection, and how do you prevent it?
A: The program builds a query by gluing in what the user typed, so the typed text can become part of the command. With `' OR '1'='1` a login check can turn true for everyone. The repair is to send the query and the values separately, with prepared statements, so that the input always stays a value. On top: the database user may only do what the application needs, and error messages don't show details. Filtering quotes by hand isn't a repair, because someone always finds another spelling.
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
## project
Q: How have you practised security without breaking the law?
A: Name real things: a small network of virtual machines at home, practice sites made for it, puzzles called capture the flag, or a bug bounty programme within its rules. Then one thing in detail: "I set up a web server, attacked it from a second machine, and then looked for my own traces in its log. Finding them was harder than the attack." Say plainly that you never test a system without written permission. Interviewers listen closely to that sentence, because they'd give you the keys.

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
Q: An employee opened an attachment, and files on their computer are being locked. What do you do in the first 30 minutes?
A: I take the computer off the network, but leave it switched on, since memory can hold evidence and sometimes a key. Then I ask how far it goes: which shared folders did it reach, who else received the mail, is the same file running elsewhere? I block the sender, the file and the addresses it talks to, and lock the user's accounts. Backups get separated at once, as attackers look for them. I call the incident lead early, even if I'm not sure, and write down times. Restoring comes later, after we know how it came in.
## code
Q: From a web server's log, show the addresses that caused the most "404 not found" answers, and say why that matters.
A: In the usual log format the address is the first field and the status the ninth.
```bash
awk '$9 == 404 {n[$1]++} END {for (ip in n) print n[ip], ip}' access.log | sort -rn | head
```
One address with hundreds of different missing pages in a few minutes is probably a scanner that tries known paths. I'd look at which of its requests were answered with 200, because those are the doors that it found. A single page that is missing for many addresses is just a broken link. And if the site stands behind a proxy, the first field may be the proxy, so I'd check that before blocking anyone.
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
## concepts
Q: What does "zero trust" mean in practice, beyond the slogan?
A: Being inside the office network no longer counts as proof. Every request is checked: who is it, on which device, in what state, for which application? In practice I'd begin with strong login for everyone, a list of devices and their condition, access per application in place of a VPN into the whole network, and separate areas inside, so that one stolen laptop doesn't reach the database. It takes years and isn't one product. I'd start with administrators and the two most valuable systems, since the gain is largest there.
## design
Q: Review this: a mobile app talks to an API, and files go to cloud storage. Where do you look?
A: I draw the data's path and ask at each border: who are you, may you, and can it be read on the way? **App:** secrets inside it, since everything in an app can be read. **API:** rights checked for each object, limits on requests, checked input. **Storage:** closed to the public, links that expire, type and size of files checked, scanned. **Cloud rights:** each service only what it needs. **Logs:** who read what, and no private data inside. **People:** who can reach production? I rank what I find by harm and give the first three.
Q: How do you decide which logs to collect, when storing everything is too expensive?
A: I start from the attacks that would hurt us most and ask what each would leave behind. Logins, changes of rights, administrators' actions, outgoing connections, and access to sensitive data come first. Those I keep searchable for months, because intruders are often found late, and older ones in cheap storage. Noisy logs with little use I shorten or count only. Each rule must name the log that it needs, so a log without a rule or a legal reason is questioned. And the log store itself is protected, because a good attacker cleans up.
## manager
Q: How do you get a board to understand a security risk?
A: In their language: event, chance, cost, choice. "If an attacker locks our order system, we lose about ₹2 crore a day, and today it would take us six days. With tested backups, two. That costs ₹60 lakh." One picture, two options and my recommendation. I don't use fear or abbreviations. And I say what we don't know, which makes the rest more credible.

=== lead
> Lead of a security team or field.
- Strategy | what to protect first | /interview/leading/planning-delivery
- Leadership | team, incidents | /interview/leading/incidents-decisions
~ leading/incidents-decisions, leading/planning-delivery, leading/tech-lead
## design
Q: Plan an exercise that tests how your company reacts to an attack.
A: Small first. Two hours around a table with IT, legal, communication and one director. The story comes in steps: "It's Friday, 6 p.m. The order system is locked and a journalist calls." For each step: who decides, who calls whom, where is that number if the mail is down? I don't look for guilty people, I collect gaps. Typical ones are old phone lists, nobody who may switch off the shop, and a backup that was never restored. Each gap gets an owner and a date. Half a year later we test for real, with a restore.
## manager
Q: How do you run a team that watches alerts day and night?
A: The enemy is tiredness. I count alerts per person and how many needed action. If nine of ten are noise, we tune the rules before we hire. Simple steps run by themselves. Shifts are fair, with real handovers, and each week has time for hunting and learning. After each large case we look at what would have shown it earlier. People leave this work because of boredom and noise, more than because of difficulty.
Q: A developer on another team calls security "the department of no". How do you change that?
A: I ask which "no" annoyed them last, since there is usually a real case. Often we said no late and without another way. So we answer within a day, come in at the drawing and not before release, and always bring a way that works. I find one person in each team who likes the topic and give them time and training. We offer ready parts, such as a login or a template that is already safe, because the safe way should be the easiest. And I thank teams in public when they report their own mistake.

=== manager
> Head of security. Risk, budget, law and trust.
- Leadership | risk, budget, suppliers | /interview/leading/planning-delivery
- People | rare skills, growth | /interview/leading/people-manager
~ leading/people-manager, leading/planning-delivery, leading/incidents-decisions
## design
Q: You join a company of 300 people without a security team. What do you do in the first 90 days?
A: **Days 1 to 30:** listen and list. What do we earn money with, which systems and data matter, who has administrator rights, when was a backup last restored? **Days 31 to 60:** the few things that stop most attacks: a second factor for everyone, updates, backups kept apart and tested, rights of people who left removed. **Days 61 to 90:** a plan for a year with three priorities, a cost, and one named person for emergencies. I report risks in the company's language. I don't buy a large tool in the first month, because nobody would be there to look at it.
## manager
Q: Customer data has leaked. You lead the response. What happens on the first day?
A: A small group with one leader, a log of decisions, and a separate channel, because mail may be read. Technical: stop the leak, keep evidence, find how far it goes. Legal: which authorities and customers must be told and by when, since rules such as India's CERT-In directions set short times, so legal is at the table from the first hour. Customers: plain words, what we know and what they should do. I don't say "no data was affected" before we know it. Afterwards we share what we changed.
Q: You've asked for more budget, and the answer is "nothing has happened so far". What do you say?
A: "That's good, and I'd like to show how close it was." Then facts from our own house: accounts of ours found in leaked lists, how many people clicked in the last test, the three days that a restore took. I compare the cost with one week without orders. I offer two levels, each with what it lowers and what stays open. If the answer is still no, I ask the management to accept the named risk in writing, calmly, and bring it back in six months. I don't promise that money makes us safe.
