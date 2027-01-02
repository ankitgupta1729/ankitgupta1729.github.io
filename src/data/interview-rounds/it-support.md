name: IT support and networks
icon: headset
role:
prep: it-support-networks
order: 13
line: Help desk, system and network work: finding faults in order, and staying kind while you do.

=== fresher
> Calm order in finding faults, basic networks, and a friendly voice.
- Test or call | basics, English, patience | /interview/hr-round/hr-introduce-yourself
- Technical round | networks, Windows, Linux | /interview/cs-fundamentals/networking-apis
- HR | shifts, place | /interview/hr-round
~ cs-fundamentals/networking-apis, cs-fundamentals/operating-systems, cs-fundamentals/linux-shell, hr-round/hr-what-they-check
## concepts
Q: A user says, "The internet isn't working." What do you ask and check?
A: Since when, only you or others too, all pages or one? Then from near to far: cable or Wi-Fi, an address from the network (`ipconfig`: one that begins with 169.254 means that DHCP didn't answer), can I reach the gateway, an outside address such as 8.8.8.8, and a name? If the address works and the name doesn't, it's DNS. If others have the same trouble, I stop repairing one computer and report an incident.
Q: The printer shows as offline for one person only. What do you do?
A: If others can print, the printer and the network to it are fine, so I look at this computer: right printer chosen, old jobs stuck in the queue, the print service, a changed address of the printer, and the driver. I delete the jobs, restart the service, and add the printer again by name if needed. Then I print a page together with the user, because "it should work now" isn't the end of a ticket.
Q: What happens when you type a web address and press Enter?
A: The computer asks a name server for the number behind the name, unless it still remembers it. It opens a connection to that number, normally on port 443, and both sides agree on encryption, where the browser checks the site's certificate. Then it sends the request, the server answers, and the browser loads pictures and scripts and draws the page. I like this question for support, since every step can fail in its own way: "server not found" is the name, "certificate not valid" is often a wrong clock, and a page without pictures is none of both.
Q: What are DHCP and DNS, and how do they show when they fail?
A: **DHCP** gives each device its address, the gateway and the name servers when it joins. If it fails, new devices have no network while others, whose address is still valid, work on. That's why it looks strange: some can, some can't. **DNS** turns names into numbers. If it fails, nearly everything seems broken, but reaching a number directly still works. So one test tells them apart: does the computer have a proper address, and does `nslookup` with the name of a site give an answer?
## code
Q: A Linux server reports that its disk is full. How do you find what fills it?
A: First which disk, then the largest folders on it, then deeper.
```bash
df -h                                        # which disk is full?
df -i                                        # or are only the inodes used up?
sudo du -xh --max-depth=1 /var | sort -h | tail   # largest folders, same disk only
sudo find /var -xdev -type f -size +500M     # single large files
```
Often it's a log that nobody rotates. I don't delete a log that a program still has open, because the space comes back only when the program closes it. `sudo lsof +L1` shows such files. I empty or rotate it, and then set up rotation and a warning at 80%, so that it doesn't return on a Sunday.
## project
Q: Tell me how you explained something technical to someone who was afraid of it.
A: "My uncle was afraid of online banking. I didn't explain encryption. I let him do each step himself and showed him two things to check, the address and the amount. He now pays his bills alone." It shows patience and that you let others do it themselves. That's the daily work here.

=== mid
> You close hard tickets alone and make the same ones disappear.
- Technical depth | servers, directory, networks, cloud | /interview/cs-fundamentals/networking-apis
- Scenario | an outage, a difficult user | /interview/leading/incidents-decisions
- Manager | service levels, teamwork | /interview/leading/managerial-round
~ cs-fundamentals/networking-apis, cs-fundamentals/linux-shell, leading/incidents-decisions, leading/managerial-round
## concepts
Q: An office has slow connections every day at 11. How do you find the reason?
A: The fixed hour is a clue. I look at the use of the line and of the switches over the day, and at who uses the most at 11: a backup, updates, a camera system, a daily video meeting. I test by cable and by Wi-Fi, since a crowded channel looks the same to users. If it's the backup, I move it to the night or limit it. I measure for a few days afterwards, and tell the office what it was.
Q: How do you plan updates for 500 computers without trouble?
A: In rings. First ten machines of ours, after two days 50 from different departments, after a week the rest, in the evening. I check beforehand which programs are critical, and know how to take the update back. People are told what happens and when. For a weakness that is being attacked already, I shorten the steps to hours. I keep a list of machines that didn't take it, because those are the dangerous ones.
Q: How many devices fit in a /26 network, and is 192.168.1.70 in the same one as 192.168.1.130?
A: 32 minus 26 leaves 6 bits, so 64 addresses, of which 62 can be used, as the first names the network and the last is for broadcast. The blocks start at 0, 64, 128 and 192. 70 lies in the block from 64 to 127, and 130 in the one from 128 to 191. So they're in different networks and need a router to talk. A frequent fault in real life is a wrong mask on one device: it reaches some neighbours and not others, and everyone suspects the cable.
Q: A backup has run without errors for a year. Are you satisfied?
A: Not until I've restored from it. "Without errors" only says that something was copied. So each month I restore a random file, and twice a year a whole system in a separate place, and note how long it takes. I check that new servers were added at all. I want three copies, on two kinds of storage, one of them elsewhere, and one that can't be changed or deleted, since attackers go for backups first. And I ask the departments how much work they could bear to lose, because one backup a night means up to a day.
## project
Q: Tell me about a hard fault that you found.
A: Show your order and not your luck. "Calls broke off in one meeting room, only in the afternoon. Cable, phone and switch were fine. I kept a list for a week and saw that it happened when the next room was in use. Their wireless screen used the same channel. We moved it, and I wrote it down for the other floors." Say what you suspected first and why that was wrong. Interviewers listen for whether you changed one thing at a time, and whether the user knew what was going on meanwhile.
## manager
Q: The same problem comes back every week. What do you do?
A: I count it and its cost: 15 tickets a week, 20 minutes each. Then I look for the cause behind it and write a problem record instead of the sixteenth quick repair. If the cause lies with another team, I bring them the numbers. Until it's solved, a short guide lets users help themselves. My aim is for the ticket to vanish, and not to be fast at closing it.

=== senior
> You design and guide, and you're called when nobody else finds it.
- Design | a network or a move | /interview/leading/planning-delivery
- Leadership | juniors, suppliers | /interview/leading/tech-lead
~ leading/planning-delivery, leading/tech-lead, leading/incidents-decisions
## design
Q: Plan the network for a new office with 200 people.
A: Questions first: which applications, calls, visitors, growth, how long may it be down? Then: two lines from different providers, a firewall pair, separate networks for staff, guests, phones and cameras, Wi-Fi planned by measuring and not by guessing, power from the switches for phones and access points, and spare ports. Login by person. Everything labelled and written down. I'd test the failure of one line before people move in, and be there on the first Monday.
Q: Plan the move of 40 servers from the office to the cloud.
A: I list what each does, who uses it, what it talks to, and whether it's needed at all, since a few can simply be switched off. Then for each one: leave, move as it is, replace with a ready service, or rebuild. Network and logins come first, with limits on cost and rights. I begin with something unimportant to learn from, and move in groups that talk to each other, at the weekend, with a tested way back. I compare the cost for a whole year, with data that leaves the cloud. The old servers stay switched off for a month before they're thrown out.
## manager
Q: You made a change that stopped mail for the whole company for an hour. What do you do?
A: I say it at once, before others search for the cause: "That was my change, I'm taking it back now." First the service, then the explanation. I keep people informed through another channel, because mail is down. The next day I write what happened, minute by minute, without excuses: what I assumed, what the check didn't show, and what will stop it next time, such as a trial on one server and a second person for changes to mail. I've seen that people forgive a mistake that is named in the first five minutes, and not one that they discover.

=== lead
> Service desk or infrastructure lead.
- Leadership | service levels, shifts, suppliers | /interview/leading/planning-delivery
~ leading/planning-delivery, leading/people-manager, leading/incidents-decisions
## design
Q: How do you set service levels for a help desk?
A: By harm, and not by who calls. How many people can't work, and how badly? That gives four classes, from "the whole site is down" with an answer in 15 minutes, to a wish with an answer in three days. I separate the time to the first answer from the time to the solution, and promise only what last year's numbers support. The departments agree to it in writing. Each month I show what we kept and what we missed and why. Directors get no secret fast lane, but one clear rule if they need one. And I review the classes, since otherwise everything becomes urgent.
## manager
Q: Your team closes tickets on time, but users are unhappy. Why might that be, and what do you do?
A: Perhaps tickets are closed before the problem is solved, or people wait without hearing anything. I read 30 tickets and call ten users. Then I measure other things: solved at the first contact, reopened, and one question after closing. I tell the team that a clear message every few hours counts as much as the repair. I'd rather miss a target and say so than meet it by closing tickets too early.
Q: One person in your team knows the old systems, and nobody else does. What do you do?
A: I talk with them first, with respect, because this knowledge has carried us for years. They aren't the problem, the risk is. Together we list what only they know, and order it by harm. Then a second person does each task while the expert watches, and writes the guide. That's better than asking the expert to write it, since they no longer see what is hard. I give time for it and take other work off them. I check by letting the second person do it alone during the expert's holiday. In parallel I plan how to retire the oldest system.

=== manager
> IT manager. Budget, suppliers, continuity, people.
- Leadership | cost, risk, people | /interview/leading/people-manager
~ leading/people-manager, leading/planning-delivery, leading/incidents-decisions
## design
Q: How do you decide whether to extend, replace or switch off an old system?
A: I ask five things. Who uses it and for what? What does it cost per year, people included? Does it still get security updates? What breaks if it stops tomorrow? What would a replacement cost, with moving the data and training? If it's little used, I switch it off for a trial week and see who calls. If it has no updates but is needed, it's moved to a closed network at once, and gets a date for its end. I bring the management two options with the risk of waiting. Most old systems survive because nobody asked, and not because someone needs them.
## manager
Q: You must cut the IT budget by 15%. Where do you begin?
A: With a list of everything we pay for and who uses it. There are always licences for people who have left, two tools for one job, and contracts that renew by themselves. Then better prices with fewer suppliers, and longer use of devices where it's safe. I don't touch backups, security updates and the support of old systems, and I say what risk each further cut would bring. Leadership then chooses with open eyes.
Q: A department has bought its own software without telling IT. How do you react?
A: With curiosity first: "What did you need that we didn't give you?" Usually we were too slow. Then I look at the risk: which data is inside, who has access, what happens when someone leaves, who pays next year? If it's good, we take it in properly, with company logins and a contract. If it's dangerous, I explain why and offer a replacement with a date. I don't switch it off on the same day. Then I repair the cause: a simple way to ask for a tool, with an answer in a week. A ban alone only makes people hide it better.
