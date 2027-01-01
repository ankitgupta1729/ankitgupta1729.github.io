---
name: IT support and networks
icon: headset
order: 11
kinds: it-support
line: Keep people working: their computers, accounts, networks and the systems behind them.
titles: IT support engineer, desktop support, service desk analyst, technical support engineer, network engineer, NOC engineer and system administrator
topics: technology/computer-networks, technology/operating-systems
tracks: cs-fundamentals, interview-craft
lessons: computer-networks, ipv4-arp-dhcp-icmp-nat, ip-subnetting, switching-and-delays, data-link-layer
role:
videos:
  - k7IOn3TiUc8 | CompTIA Network+ course: networks from the beginning | Professor Messer | PLG49S3nxzAnl_tQe3kvnmeMid0mjF8Le8
  - AIfIA7hEgrw | CompTIA A+ course: computers, devices and faults | Professor Messer | PLG49S3nxzAnnes8ZGI-OBlKEukHCX46N8
refs:
  - Professor Messer, free CompTIA A+ and Network+ courses | https://www.professormesser.com/
  - Cisco Networking Academy, free introductory courses | https://www.netacad.com/
  - Microsoft Learn, free training for Windows, Microsoft 365 and Azure | https://learn.microsoft.com/training/
  - Wireshark user's guide | https://www.wireshark.org/docs/wsug_html_chunked/
---
## What the work is like

Someone can't print, can't sign in, or a whole office has lost its connection. You find out what is really wrong, put it right or pass it to the right team, and leave the person less worried than before. It is the widest door into IT in India: many employers take graduates of any subject and diploma holders, and train them.

| Level | Does |
|---|---|
| L1, service desk | Takes calls and tickets, resets passwords, follows known solutions |
| L2, desktop or technical support | Harder faults, devices, accounts, visits to the desk |
| L3, administrator or engineer | Servers, networks, identity, the causes behind repeated faults |
| NOC engineer | Watches networks day and night, in shifts |
| Network engineer | Designs and runs routers, switches, firewalls, Wi-Fi and VPNs |

Ask about shifts, night transport, and how long people usually stay at L1. The good places have a path out of it.

## What to learn, in order

1. **Hardware and Windows.** Boot problems, drivers, updates, Event Viewer, remote help.
2. **Networks.** IP address, subnet mask, gateway, DNS, DHCP, Wi-Fi. Every second fault is here.
3. **Accounts.** Active Directory and Microsoft Entra ID: users, groups, policies, password resets, multi-factor sign-in.
4. **Microsoft 365 or Google Workspace.** Mail, sharing, licences.
5. **Tickets.** ServiceNow or Jira Service Management, priorities, and notes that the next person can use.
6. **Linux basics and some PowerShell.** Automate what you do ten times a week.
7. **For networks:** switching, VLANs, routing, NAT, access lists, VPNs. This is the ground that CCNA covers.
8. **Then a direction:** cloud, security, system administration or networks.

## Find a fault by halves

"The internet isn't working" hides a dozen faults. Cut the problem in half at each step:

1. **Only this person, or others too?** Others too means the network, not the laptop.
2. **Does it have an address?** `ipconfig /all`. An address that starts with 169.254 means that no DHCP server answered.
3. **Can it reach the gateway?** `ping` the gateway. If not, look at the cable, the Wi-Fi or the VLAN.
4. **Can it reach the outside by number?** `ping 8.8.8.8`. If not, look at routing or the firewall.
5. **Can it reach the outside by name?** `nslookup example.com`. If numbers work and names don't, it is DNS.
6. **Only one site?** Then it is the site, a proxy or a block.

Say these steps aloud in an interview. They want to hear an order, not a lucky guess.

## A path for freshers: 10 weeks, two hours a day

- **Weeks 1 and 2:** take a computer apart if you can, install Windows and Linux in virtual machines.
- **Weeks 3 to 5:** networks, with the lessons here and Cisco's free Packet Tracer.
- **Weeks 6 and 7:** build a small Windows domain in virtual machines: users, groups, a shared folder, a policy.
- **Week 8:** Microsoft 365 administration, by reading and with a trial if one is available to you.
- **Week 9:** PowerShell: list locked accounts, restart a service, make a report.
- **Week 10:** practise calls with a friend who plays an angry user.

**What to show:** a page on your home lab, five written solutions in the style of a knowledge base, and clear, kind English or the language of the customers.

**Certificates:** CompTIA A+ suits support, and CCNA is the best known for networks. CCNA is real work and opens doors. Learn first, and pay for an exam only when a job you want asks for it.

## A path for experienced people

- **From L1 to L2:** keep a note of every new fault that you solve. Ask to shadow L2. Fix one repeated problem for good, and measure the tickets that it saved.
- **Towards cloud and DevOps:** scripting and Linux are the bridge. See [DevOps and cloud](/jobs/prepare/devops-cloud).
- **Towards security:** you already know accounts and logs. See [cyber security](/jobs/prepare/cyber-security).

## How hiring usually goes

1. A call that tests how clearly you speak and listen.
2. A technical round on networks, Windows and accounts.
3. A role play with a difficult user.
4. HR: shifts, place of work, and any bond. Read a service bond with care before you sign it.
=== questions
## Networks
Q: What is DNS, and how do you check whether it is the problem?
A: It turns names into IP addresses. If `ping 8.8.8.8` works but `ping example.com` can't find the host, DNS is the suspect. Use `nslookup example.com`, then ask another server: `nslookup example.com 1.1.1.1`. If the second works, the usual DNS server is at fault. `ipconfig /flushdns` clears an old answer.
Q: How does DHCP give out an address?
A: In four steps, remembered as DORA. The computer calls out to find a server (**discover**), a server makes an **offer**, the computer **requests** it, and the server **acknowledges**. The address is lent for a time and renewed halfway through. With no answer, Windows gives itself an address starting with 169.254.
Q: What are the default gateway and the subnet mask for?
A: The mask tells a computer which addresses are on its own network. Everything else is sent to the gateway, which is the router. With a wrong mask or gateway, nearby computers may work while the internet doesn't, or the other way round.
Q: What is the difference between a switch and a router?
A: A switch joins devices on one network and uses MAC addresses. A router joins different networks and uses IP addresses. A home "router" is both of them in one box, with Wi-Fi as well.
Q: What is a VLAN, and why use one?
A: One physical switch is divided into several separate networks, for example staff, guests and phones. It keeps traffic apart for safety and order. To get from one VLAN to another, traffic must pass through a router or a layer 3 switch, where rules can be applied.
Q: How does TCP differ from UDP?
A: TCP sets up a connection, numbers the data, and sends again what is lost: web pages, mail, files. UDP just sends, with no such promise, and so has less delay: voice, video calls, most DNS questions.
## Systems and accounts
Q: A user can't sign in to their computer. What do you check?
A: Is it only them? Caps Lock, keyboard language, the right domain. Is the account locked, expired or disabled, or has the password expired? Does the computer have a network connection, and is its clock right? A clock more than five minutes out breaks Kerberos sign-in. Confirm who they are before any reset, whatever the hurry.
Q: What is Active Directory, and what is a group policy?
A: Active Directory is Microsoft's directory of users, computers and groups in an organisation, with sign-in for all of them. A group policy applies settings to many users or computers at once: password rules, mapped drives, blocked programs. `gpresult /r` shows which policies reached this computer.
Q: A computer is very slow. How do you go about it?
A: Since when, and doing what? Open Task Manager and see what is busy: processor, memory or disk. Look at the programs that start with Windows, at free disk space, at pending updates and at the antivirus. Check the disk's health, because a failing one makes everything slow. Change one thing at a time, and make sure that the files are backed up before anything risky.
Q: What is the difference between an incident, a problem and a change?
A: An incident is something broken that must work again soon. A problem is the cause behind one or more incidents. A change is a planned alteration, with approval and a way back. Restarting a printer server every Monday closes incidents. Finding out why it fails on Mondays solves the problem.
Q: How do you set the priority of a ticket?
A: By impact (how many people, how important the work) and urgency (how soon it hurts). One person who can't print is low. One person who can't run today's salary payment is high. The caller's rank or loudness is not on the list, though it is wise to keep them informed.
## With people
Q: A user is shouting at you. What do you do?
A: Let them finish, without interrupting. Say what you understood: "Your presentation is at eleven and the laptop won't start." Tell them the next step and when they will hear from you, and keep that time. Offer a way round first, such as a spare laptop. I don't take it personally, and if there is abuse I follow the company's rule.
Q: Someone calls, says they are the finance director, and needs a password reset at once. What do you do?
A: The same as for everyone: confirm who they are by the agreed method, such as calling back on the number in the directory. Hurry and high rank are the usual tools of fraud. I stay polite, explain that it protects them, and report the call if it doesn't check out.
Q: You can't solve a ticket. What now?
A: Pass it on early, with what the user saw, when it began, what I tried, what happened and what I suspect. Tell the user who has it now. Then follow it, and read the solution, so that next time it stops with me.
=== quiz
? A Windows laptop has the address 169.254.10.7. What is most likely?
- DNS has failed
+ No DHCP server answered
- The site is blocked
- The screen driver is old
= Windows chose that address for itself because nobody gave it one.
? ping 8.8.8.8 works, but no website opens by name. What do you suspect?
- The cable
+ DNS
- The power supply
- The gateway
= Numbers work and names don't.
? Which device joins two different networks?
- Hub
- Switch
+ Router
- Access point
= It forwards by IP address from one network to another.
? The same server fails every Monday. Finding out why is called:
- Incident management
+ Problem management
- Change management
- Asset management
= An incident restores service. Problem work removes the cause.
? A caller in a great hurry asks for a password reset. First you:
- Reset it
+ Confirm who they are by the agreed method
- Ask for the old password
- Mail the new one
= Urgency is a favourite trick of fraudsters.
? Which protocol suits a voice call best?
- TCP
+ UDP
- FTP
- SMTP
= A late packet is useless in a conversation, so low delay matters more.
? Which command shows full network settings in Windows?
- ping
- netstat
+ ipconfig /all
- format
= It lists the address, mask, gateway, DNS and DHCP server.
? One department can't reach the internet, and the others can. Where do you look first?
- Each laptop, one by one
+ What those users share: their switch or VLAN
- The internet provider
- The website
= The fault is most likely in the part that only they have in common.
