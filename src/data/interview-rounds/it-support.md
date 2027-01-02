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

=== lead
> Service desk or infrastructure lead.
- Leadership | service levels, shifts, suppliers | /interview/leading/planning-delivery
~ leading/planning-delivery, leading/people-manager, leading/incidents-decisions
## manager
Q: Your team closes tickets on time, but users are unhappy. Why might that be, and what do you do?
A: Perhaps tickets are closed before the problem is solved, or people wait without hearing anything. I read 30 tickets and call ten users. Then I measure other things: solved at the first contact, reopened, and one question after closing. I tell the team that a clear message every few hours counts as much as the repair. I'd rather miss a target and say so than meet it by closing tickets too early.

=== manager
> IT manager. Budget, suppliers, continuity, people.
- Leadership | cost, risk, people | /interview/leading/people-manager
~ leading/people-manager, leading/planning-delivery, leading/incidents-decisions
## manager
Q: You must cut the IT budget by 15%. Where do you begin?
A: With a list of everything we pay for and who uses it. There are always licences for people who have left, two tools for one job, and contracts that renew by themselves. Then better prices with fewer suppliers, and longer use of devices where it's safe. I don't touch backups, security updates and the support of old systems, and I say what risk each further cut would bring. Leadership then chooses with open eyes.
