---
name: Cyber security
icon: shield-check
order: 2
kinds: security
line: Protect people's systems and data, notice attacks early, and help to recover from them.
titles: SOC analyst, security analyst, security engineer, information security analyst, application security engineer, penetration tester and cloud security engineer
topics: cryptography/network-security, technology/computer-networks, cryptography/public-key-cryptography
tracks: cs-fundamentals, python, interview-craft
lessons: computer-networks, application-layer, ipv4-arp-dhcp-icmp-nat, ip-subnetting, processes-and-threads
role:
videos:
  - KiEptGbnEBc | CompTIA SY0-701 Security+ training course | Professor Messer | PLG49S3nxzAnl4QDVqK-hOnoqcSKEIDDuv
refs:
  - OWASP Top 10, the best-known list of web risks | https://owasp.org/www-project-top-ten/
  - PortSwigger Web Security Academy, free labs | https://portswigger.net/web-security
  - MITRE ATT&CK, how attackers really work | https://attack.mitre.org/
  - NIST Cybersecurity Framework | https://www.nist.gov/cyberframework
  - CERT-In, India's national response team | https://www.cert-in.org.in/
---
## What the work is like

Security is a group of jobs, not one. They share the same foundations, and people move between them, but the days look different.

| Job | A normal day | Good for a start? |
|---|---|---|
| SOC analyst | Watches alerts, decides which are real, follows them up, often in shifts | Yes, the most common first job |
| Governance, risk and compliance | Policies, audits, ISO 27001, risk registers | Yes, if you write and organise well |
| Application security | Reviews code and design, tests web apps, helps developers fix faults | After some development |
| Penetration tester | Attacks systems with written permission, then writes reports | After one to three years, usually |
| Cloud security engineer | Identity, logging and safe settings in AWS, Azure or Google Cloud | After cloud or operations work |
| Incident responder | Contains a live attack, gathers evidence, leads the recovery | After SOC work |

Films show the breaking in. Most paid work is noticing, preventing, explaining and writing.

## What to learn, in order

1. **Networks.** IP addresses, ports, DNS, TCP and UDP, HTTP, TLS. Open Wireshark and watch your own computer load a page.
2. **Linux and Windows.** Files, permissions, processes, services, logs, and the command line of both.
3. **The ideas of security.** Confidentiality, integrity, availability, least privilege, defence in depth, threat, vulnerability and risk.
4. **Web attacks.** Injection, broken access control, cross-site scripting, request forgery. Learn each one in a lab, and then how to stop it.
5. **Cryptography in use.** Hashing, symmetric and public keys, certificates, how passwords are stored.
6. **Logs and a SIEM.** Write searches in Splunk or Microsoft Sentinel, build an alert, and tune away its false alarms.
7. **Python and scripting.** Read a log, call an API, save yourself an hour.
8. **The cloud.** Identity and access, public storage, security groups, audit logs.
9. **Writing.** A finding nobody understands doesn't get fixed.

## Read an alert like an analyst

At 02:10 an alert says: 240 failed logins for 60 accounts in five minutes, all from one address, then one success.

1. **What does the pattern say?** Many accounts with a few tries each is password spraying. One account with hundreds of tries would be brute force.
2. **What matters most?** The success. One account may now belong to someone else.
3. **Is it real?** Check the address, its country, the device, and where this person normally signs in. Could it be a broken script inside the company?
4. **Contain it.** End the account's sessions, reset its password, and block the address, following the team's playbook.
5. **Look further.** What did the account do after 02:10? Mail rules, downloads, new devices. Did the other 59 accounts see more attempts?
6. **Write it down.** Times, evidence, actions, what is still unknown, and who was told.
7. **Make it harder next time.** Multi-factor sign-in, a block on common passwords, a better alert.

This short script does the first step. It runs in the [code editor](/code):

```python
from collections import defaultdict

log = [("10.0.0.9", f"user{i % 60}", "fail") for i in range(240)] + [("10.0.0.9", "user17", "ok"), ("10.0.0.4", "asha", "ok")]
tried, won = defaultdict(list), defaultdict(set)
for address, user, result in log:
    (tried[address].append(user) if result == "fail" else won[address].add(user))

for address, users in tried.items():
    kind = "password spraying" if len(set(users)) > 10 else "brute force"
    print(address, len(users), "failures,", len(set(users)), "accounts:", kind)
    print("accounts to check first:", sorted(won[address]))
```

## A path for freshers: 16 weeks, two hours a day

- **Weeks 1 to 4:** networks and Linux. Explain aloud what happens when you open a website, from DNS to TLS.
- **Weeks 5 and 6:** security ideas, following the free Security+ course below.
- **Weeks 7 to 10:** web attacks in PortSwigger's free labs. Keep notes on how each one is prevented.
- **Weeks 11 and 12:** logs. Install the free version of a SIEM or use its online training, load sample data, and write five alerts.
- **Weeks 13 and 14:** Python for logs and APIs.
- **Weeks 15 and 16:** two written reports from practice labs, and the questions below, aloud.

**What to show:** a small home lab, clear write-ups of practice machines that allow it, and one detection rule with the reasoning behind it.

**Certificates:** CompTIA Security+ is widely recognised for a first job. OSCP is respected for penetration testing and is hard. ISO 27001 courses help in audit work. CISSP needs years of experience, so it comes later. None is required by law, and a fresher can be hired on projects and clear thinking.

**Stay legal.** Under India's Information Technology Act, getting into a computer without the owner's permission is an offence, even if you harm nothing. Practise only on your own machines, on labs built for it, and inside the written rules of a bug bounty programme.

## A path for experienced people

- **From support, networks or system administration:** you already know how things break. Add logging, identity and one cloud, and aim for SOC level 2 or security engineering.
- **From development:** application security needs people who can read code and talk to developers. Learn threat modelling and secure code review.
- **Inside security:** go deep in one area, and learn to put risk in money and time. Senior interviews ask what you would fix first with a small budget.

## How hiring usually goes

1. A screening call, sometimes with a multiple-choice test on networks and security.
2. A technical round on basics, followed up until you say "I don't know". Saying it honestly, with how you would find out, is a good answer.
3. A scenario: an alert, a phishing mail or a leaked key. They watch your order of thinking.
4. For testing roles, a practical task with a report. The report counts as much as the finding.
5. A background check. Be truthful about everything.
=== questions
## Basics
Q: What is the CIA triad? Give an example of each part being broken.
A: - **Confidentiality:** only the right people can read it. Broken when a customer list leaks.
- **Integrity:** it isn't changed without permission. Broken when someone alters the account number on an invoice.
- **Availability:** it is there when needed. Broken when ransomware or a flood of traffic stops a hospital's system.
Q: What is the difference between a threat, a vulnerability and a risk?
A: A **vulnerability** is a weakness, such as an unpatched server. A **threat** is who or what could use it, such as a ransomware group. **Risk** puts them together with the damage: how likely is it, and how bad would it be? An unpatched test machine with no data and no network connection is vulnerable, but carries little risk.
Q: Explain symmetric and asymmetric encryption. Which does HTTPS use?
A: Symmetric encryption uses one shared key, and it is fast. Asymmetric encryption uses a pair, one public and one private, and it is slower, but two strangers can use it without having shared a secret first.

HTTPS uses both. During the TLS handshake, asymmetric methods prove who the server is and let the two sides agree on a key. After that, a symmetric cipher such as AES protects the traffic.
Q: How are hashing, encryption and encoding different?
A: - **Encoding** (Base64) changes the form so that data travels well. Anyone can reverse it. It protects nothing.
- **Encryption** (AES) is reversible with the key. It protects secrecy.
- **Hashing** (SHA-256) is one way. It shows whether data changed.

Passwords are hashed with a slow, salted method such as Argon2 or bcrypt, never encrypted and never stored with plain SHA-256.
Q: What is a salt, and what attack does it stop?
A: A random value stored with each password and hashed together with it. Two people with the same password then get different hashes, and a table of hashes worked out in advance (a rainbow table) is useless. A salt doesn't make one weak password harder to guess. The slowness of the hash does that.
Q: What is the principle of least privilege?
A: Everyone and every program gets only the access the work needs, for only as long as it is needed. It doesn't stop the first break-in, but it limits how far one goes. Examples: a reporting tool that can read but not write, and admin rights granted for an hour instead of for good.
## Networks
Q: What happens, in order, when you type a web address and press Enter?
A: The browser checks its caches, then asks **DNS** for the IP address. It opens a **TCP** connection to port 443 with a three-way handshake (or uses QUIC over UDP). The **TLS** handshake checks the certificate and agrees on keys. The browser sends an **HTTP** request, the server answers, and the browser draws the page and fetches what it refers to.

In a security interview, add where each step can be attacked: a false DNS answer, a fake certificate, a stolen cookie.
Q: What is the difference between a firewall, an IDS and an IPS?
A: A **firewall** allows or blocks traffic by rules. An **IDS** watches and raises an alert. An **IPS** sits in the path and can also block. An IPS with poor rules can stop real business, so new rules usually run in alert mode first.
Q: How does a SYN flood work, and how is it handled?
A: The attacker sends many SYN packets and never finishes the handshake. The server keeps a half-open entry for each until its table is full and real users are refused. SYN cookies help, because the server stores nothing until the handshake completes. Large floods are filtered upstream, by a cloud or network provider.
Q: Name common ports and what runs on them.
A: 22 SSH, 25 SMTP, 53 DNS, 80 HTTP, 443 HTTPS, 445 SMB, 3306 MySQL, 3389 Remote Desktop. Then say what worries you: 445 or 3389 open to the whole internet is a common way in for ransomware.
## Web and application security
Q: What is SQL injection, and how do you prevent it?
A: Input is pasted into a query, so the database reads part of it as a command.

```python
# unsafe: name could be  ' OR '1'='1
query = "SELECT * FROM users WHERE name = '" + name + "'"

# safe: the database receives the value separately from the command
cursor.execute("SELECT * FROM users WHERE name = %s", (name,))
```

Parameterised queries are the fix. Checking input, a database account with few rights, and a web application firewall are useful extra layers, not replacements.
Q: Explain cross-site scripting and its three kinds.
A: The attacker's script runs in another person's browser, as if the site had sent it.

- **Stored:** saved on the site, for example in a comment, and sent to everyone who opens the page.
- **Reflected:** carried in a link and echoed back by the page.
- **DOM-based:** the page's own script puts unsafe data into the page.

Prevent it by escaping output for the place it lands in, using a framework that does so by default, cleaning any HTML you must accept, and adding a Content Security Policy.
Q: How are CSRF and XSS different?
A: In **CSRF**, another site makes the victim's browser send a request that carries the victim's cookies. The attacker can't read the answer. In **XSS**, the attacker's code runs inside the trusted site, so it can read and do whatever the victim can. Anti-CSRF tokens and `SameSite` cookies stop the first. XSS can defeat those tokens, so it is usually the more serious fault.
Q: What is broken access control? Give an example.
A: The site checks who you are but not whether you may do this. You open `/invoice/1001`, change the number to 1002, and see another customer's invoice. It is first in the OWASP Top 10. The fix is on the server: check the owner for every request, and refuse by default. Hiding the button changes nothing.
## In the security operations centre
Q: How do you handle a reported phishing mail?
A: Thank the person, so that people keep reporting. Look at the sender, the headers, the links and any attachment in a sandbox, never on your own machine. Find everyone who received it, remove it from their mailboxes, and block the sender and the address it points to.

Then ask who clicked. For them, end sessions, reset the password, check for new mail rules and sign-ins, and scan the device. Record it, and share a short, kind note on what to look for.
Q: What are a false positive and a false negative? Which is worse?
A: A false positive is an alarm with no attack. A false negative is an attack with no alarm. A missed attack does more direct harm. But thousands of false alarms tire the team until real ones are missed, so tuning alerts is security work too.
Q: What are the phases of incident response?
A: Preparation, detection and analysis, containment, eradication, recovery, and lessons learned. Say why the order matters: if you wipe a machine before you contain and record, you lose the evidence and may miss the other machines the attacker holds.
Q: A server shows signs of ransomware. What do you do first?
A: Isolate it from the network without switching it off, because its memory may hold evidence and sometimes keys. Start the incident plan and tell the people it names. Find out how far it has spread, protect the backups by taking them offline, and only then clean and restore, after closing the way in.

In India, many organisations must report such incidents to CERT-In within six hours of noticing them, under its directions of April 2022, so the legal team is told early.
Q: What is the MITRE ATT&CK framework for?
A: It is a public catalogue of what attackers do, arranged by goal (tactics, such as persistence) and by method (techniques, such as a scheduled task). Teams use it to describe incidents in the same words, to see which methods they can't yet detect, and to plan exercises.
## On the job
Q: A manager wants to skip a security fix to meet a deadline. What do you say?
A: I explain the risk in their terms: what could happen, how likely it is, and what it would cost. I offer choices, such as a smaller fix now, a temporary control like blocking the feature from outside, or a date for the full fix. If they still decide to accept the risk, it is written down with the name of someone who has the right to accept it.
Q: How do you keep up to date?
A: Name real habits: advisories from CERT-In and the vendors you use, one or two good newsletters, a lab each week. Then tell them about one recent attack: how it got in, and what would have stopped it. The story convinces more than the list.
=== quiz
? 300 failed logins, one try each against 300 accounts, from one address. What is this?
- Brute force on one account
+ Password spraying
- A SYN flood
- SQL injection
= One common password tried on many accounts stays under the lockout limit of each one.
? Which is the right way to store passwords?
- AES encryption with a secret key
- Base64
- SHA-256 without a salt
+ A slow, salted hash such as Argon2 or bcrypt
= A slow hash makes each guess expensive, and the salt makes every stored value different.
? You change the number in a web address and see another person's bill. What failed?
- Encryption
+ Access control
- Availability
- DNS
= The server knew who you were but never checked whether the bill was yours.
? What is the surest fix for SQL injection?
- Hide error messages
- Longer passwords
+ Parameterised queries
- HTTPS
= The value is sent apart from the command, so it can't become part of it.
? A laptop seems infected. What usually comes first?
- Format it
+ Isolate it from the network
- Email the whole company
- Pay the ransom
= Isolation stops the spread and keeps the evidence.
? Which pair matches?
- IDS blocks, IPS only alerts
+ IDS alerts, IPS can block
- Both only encrypt
- Both are kinds of virus
= Detection compared with prevention.
? Salting a password mainly stops what?
- Phishing
- Shoulder surfing
+ Hash tables worked out in advance
- Keyloggers
= Each salt would need a table of its own, which makes them useless.
? Which of these is legal for practice?
- Scanning your bank's site carefully
- Trying a friend's password to show that it is weak
+ A training lab built for it, or your own machines
- Any site without a login page
= Permission is what makes the difference, and it should be in writing.
