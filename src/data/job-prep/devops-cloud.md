---
name: DevOps, cloud and reliability
icon: cloud-cog
order: 10
kinds: devops
line: Make releasing software routine, and keep it running when things go wrong.
titles: DevOps engineer, cloud engineer, site reliability engineer (SRE), platform engineer, build and release engineer and infrastructure engineer
topics: technology/operating-systems, technology/computer-networks, technology/software-engineering
tracks: cs-fundamentals, python, system-design, interview-craft
lessons: processes-and-threads, computer-networks, ip-subnetting, application-layer
role: devops-engineer
videos:
  - G_nVMUtaqCk | From zero to DevOps engineer: a roadmap for your background | TechWorld with Nana
refs:
  - Kubernetes: the official basics tutorial | https://kubernetes.io/docs/tutorials/kubernetes-basics/
  - Docker: get started | https://docs.docker.com/get-started/
  - Google's Site Reliability Engineering books, free online | https://sre.google/books/
  - Terraform tutorials | https://developer.hashicorp.com/terraform/tutorials
  - Linux Journey, free Linux lessons | https://linuxjourney.com/
---
## What the work is like

Developers want to release often. Users want things to keep working. This job makes both possible: machines set up by code, releases that take one click, alerts that mean something, and calm people when something breaks.

| Title | Leans towards |
|---|---|
| DevOps engineer | Pipelines, containers, automation for development teams |
| Cloud engineer | Networks, identity and services in AWS, Azure or Google Cloud |
| Site reliability engineer | Reliability as software work: targets, incidents, capacity |
| Platform engineer | Tools that other engineers use to serve themselves |
| Cloud support, operations | Tickets and monitoring. A usual way in for freshers |

Many posts include an on-call rota. Ask how often it comes round, and how many calls a normal week brings.

## What to learn, in order

1. **Linux.** Files, permissions, processes, systemd, logs, disks, and the shell.
2. **Networks.** IP ranges, DNS, TCP, TLS, load balancers, firewalls.
3. **Git and one scripting language.** Bash, then Python or Go.
4. **Containers.** Writing small, safe Docker images.
5. **A pipeline.** GitHub Actions, GitLab CI or Jenkins: build, test, scan, release.
6. **One cloud, well.** AWS is named most often in Indian job posts, then Azure. Start with identity, networks, machines, storage and the bill.
7. **Infrastructure as code.** Terraform, and Ansible for setting up machines.
8. **Kubernetes.** Pods, deployments, services, ingress, probes, limits.
9. **Watching.** Prometheus, Grafana, logs, traces, and alerts worth waking up for.

## How much failure is allowed?

"It must never go down" can't be met, and trying costs a fortune. Reliability work starts with a number that everyone agrees on. This turns a target into minutes:

```python
for target in (99.0, 99.9, 99.95, 99.99):
    allowed = (100 - target) / 100 * 30 * 24 * 60
    print(f"{target}% in 30 days allows {allowed:6.1f} minutes of failure")
```

The allowance is called an **error budget**. While some of it is left, release freely. When it is spent, stop new features and work on stability. It ends the quarrel between speed and safety with arithmetic.

## A path for freshers: 20 weeks, two hours a day

- **Weeks 1 to 4:** Linux, used every day. Install it, break it, repair it.
- **Weeks 5 and 6:** networks. Use `dig`, `curl -v`, `ss` and `traceroute` until they feel natural.
- **Weeks 7 and 8:** Git, Bash and some Python.
- **Weeks 9 and 10:** Docker. Package an app with a database.
- **Weeks 11 and 12:** a pipeline that tests and releases it.
- **Weeks 13 to 15:** one cloud's free tier. **Set a budget alert on the first day.** Forgotten machines cost real money.
- **Weeks 16 and 17:** rebuild all of it with Terraform. Delete it, and build it again.
- **Weeks 18 to 20:** Kubernetes on your own computer, monitoring, and the questions.

**What to show:** a repository where one command builds everything, a diagram, a dashboard, and a short note on a failure that you caused and fixed.

**Certificates:** a cloud associate certificate (AWS, Azure) helps a fresher's CV. The Kubernetes ones (CKA, CKAD) are practical exams, and respected. They cost money, so a good project comes first.

## A path for experienced people

- **From system administration or support:** you know how things fail. Learn to do everything through code and Git.
- **From development:** you can write tools. Add networks, Linux and being on call.
- **Senior roles** ask for design: failure of a whole zone, moving without downtime, cost, security, and how you get teams to change their habits.

## How hiring usually goes

1. A screening call on Linux, networks and your tools.
2. Scenarios: "the site is slow, where do you start?"
3. A live task: fix a broken deployment, write a script or a pipeline.
4. Design and incidents that you have handled.
5. The manager: on-call, priorities, working with developers.
=== questions
## Linux and networks
Q: A server is slow. What do you check, in order?
A: First, what changed and who is affected. Then the four resources: **CPU** (`top`: is it busy, or waiting for the disk?), **memory** (`free -h`: is it swapping?), **disk** (`df -h` for space, `iostat` for load) and **network** (`ss -s`, errors). Then the application's own logs and its dependencies. A slow database makes every web server look ill.
Q: The disk is full, but du doesn't show what is using it. Why?
A: A process still holds a deleted file open, so its space isn't freed. `lsof +L1` finds such files. Restart the process or empty the file. It could also be files hidden under a mount point, or no free inodes, which `df -i` shows: millions of tiny files.
Q: What is the difference between a hard link and a soft link?
A: A hard link is another name for the same data. The data stays until the last name is gone, and it can't cross file systems. A soft link is a small file holding a path. It breaks if the target moves, but it can point anywhere, including to folders.
Q: What is the difference between a layer 4 and a layer 7 load balancer?
A: Layer 4 passes on TCP or UDP connections by address and port, without reading them. It is fast and simple. Layer 7 understands HTTP, so it can route by path or host, end TLS, add headers and retry. Use layer 7 for web traffic that needs rules, and layer 4 for raw speed or other protocols.
Q: How many addresses are usable in a /26 network?
A: 32 − 26 = 6 bits for hosts, so 64 addresses. Less the network and the broadcast address, 62. In an AWS subnet, five are reserved, so 59. Practise with the lesson on [subnets](/lessons/ip-subnetting).
## Containers and Kubernetes
Q: How is a container different from a virtual machine?
A: A virtual machine has its own operating system on virtual hardware. A container is a process with its own view of files, network and limits, sharing the host's kernel. So it is light and starts in moments, but it is less isolated, and a kernel fault concerns every container on that host.
Q: How do you make a Docker image small and safe?
A: A small, trusted base image with a fixed version. A multi-stage build, so that compilers stay behind. Copy the list of dependencies before the code, so that the cache works. Run as a user who isn't root. No secrets in any layer. Scan it in the pipeline, and rebuild regularly for security fixes.
Q: A pod is in CrashLoopBackOff. What do you do?
A: `kubectl describe pod` for events and the exit code, then `kubectl logs --previous` for the last words of the container that died. Usual causes: a missing setting or secret, a wrong command, a dependency that isn't reachable, too little memory (exit code 137), or a liveness probe that is too strict and kills a slow starter.
Q: What is the difference between liveness and readiness probes?
A: Readiness: can this pod take traffic now? If not, it is taken out of the service but left alone. Liveness: is it stuck for good? If so, it is restarted. Don't check the database in a liveness probe. When the database has a bad minute, every pod would restart and make things worse.
Q: What are requests and limits?
A: A request is what the scheduler reserves for the pod. A limit is the most it may use. Above its CPU limit a container is slowed down. Above its memory limit it is killed. Set memory requests close to real use, and take the numbers from measurements.
## Pipelines and cloud
Q: Describe a good pipeline from commit to production.
A: Quick checks first: style, unit tests, secret scan. Build the image **once**, and give it the commit's id. Scan it. Put it in a test environment and run a few important tests through it. Release the same image to production in steps, watching errors and speed, with an automatic way back. Every step is in Git, and nobody changes production by hand.
Q: What is Terraform state, and how do you keep it safe?
A: It records which real resources belong to which lines of code. Keep it in a shared, encrypted place with versions, and with locking, so that two people can't apply at once. It may hold secrets, so limit who can read it. Don't edit it by hand. When someone changes a resource in the console, `plan` shows the difference, which is called drift.
Q: How do you keep secrets out of code?
A: Keep them in a secret manager, and let the application fetch them with its own identity. Prefer identities that give short-lived credentials over keys that live for ever. Scan commits. If a key does get into Git, change the key first. Deleting the commit isn't enough, because someone may have copied it.
Q: How would you cut a cloud bill by a third?
A: Make the cost visible by team with tags. Then: turn off what nobody uses, stop test machines at night, resize what sits at 5% CPU, move old files to cheaper storage, check traffic between zones, and only then commit to savings plans for the steady part. Going first to discounts locks in the waste.
## Reliability
Q: What are an SLI, an SLO and an SLA?
A: **SLI:** the measurement, such as the share of requests answered in under 300 ms. **SLO:** our own target for it, such as 99.9% over 30 days. **SLA:** the promise to customers, with a penalty, and set looser than the SLO so that we notice first.
Q: Tell me how you handle a serious incident.
A: First, reduce the harm: go back to the last release, switch the feature off, move the traffic. Finding the cause can wait. One person leads, one works on the fix, one keeps people informed at set times. Write a timeline as you go. Afterwards, hold a review without blame: what happened, why it made sense at the time, and two or three changes with owners and dates.
Q: What makes an alert worth waking someone for?
A: Users are hurt or soon will be, and a person can do something about it now. "Checkout errors above 2% for five minutes" qualifies. "CPU at 85%" usually doesn't. Everything else can wait for the morning, on a dashboard or as a ticket. If people learn to ignore alerts, you have none.
=== quiz
? A 99.9% target over 30 days allows about how much failure?
- 4 minutes
+ 43 minutes
- 7 hours
- No failure at all
= 0.1% of 43,200 minutes is 43.2.
? Exit code 137 in Kubernetes usually means:
- A normal finish
+ The container was killed, often for memory
- A wrong image name
- No network
= 137 is 128 + 9, the kill signal.
? Which probe takes a pod out of traffic without restarting it?
- Liveness
+ Readiness
- Startup
- None
= Readiness answers "can it serve right now?".
? An access key was pushed to a public repository. What comes first?
- Delete the commit
- Make the repository private
+ Revoke the key and issue a new one
- Wait and watch
= Bots find such keys within minutes, so the old one must stop working.
? df shows a full disk and du doesn't explain it. Which command helps?
- ping
+ lsof +L1
- uname -a
- chmod
= It lists open files that have been deleted but still take up space.
? Why build the image once and reuse it in every environment?
- To save disk space
+ So that what you tested is exactly what you release
- Because Docker demands it
- To avoid writing tests
= A rebuild could pick up a different dependency.
? How many usable hosts does a /27 have in ordinary networking?
- 32
+ 30
- 27
- 62
= Five host bits give 32, less network and broadcast.
? During an incident caused by the latest release, the best first move is usually to:
- Find the exact line at fault
+ Go back to the last good version
- Write the report
- Add more servers
= Stop the harm first, and investigate in peace.
