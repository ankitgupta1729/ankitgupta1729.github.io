# Computer science essentials
icon: monitor
color: #565a7c
group: Code and data
blurb: Operating systems, networks, APIs, Git, Linux, Docker and clean design: what working engineers assume you know.
why: These come up as quick questions, or when a project discussion goes deep: "How did you deploy it? What happens when two people call it at once?"

=== oop-solid | SOLID and design patterns | 2
> Write code that is easy to change: small parts, clear jobs, loose links.
@ Electrical sockets. The lamp doesn't care which power station is behind the wall, and you can swap the lamp without rebuilding the house.
| Letter | Principle | In plain words |
|---|---|---|
| **S** | Single responsibility | one class, one job |
| **O** | Open/closed | add new behaviour without editing old code |
| **L** | Liskov substitution | a child must work wherever the parent does |
| **I** | Interface segregation | several small interfaces, not one giant |
| **D** | Dependency inversion | depend on an idea, not on a concrete thing |

```python
from typing import Protocol
class Model(Protocol):
    def predict(self, x: list[float]) -> float: ...
class Mean:
    def predict(self, x): return sum(x) / len(x)
class Service:
    def __init__(self, model: Model): self.model = model    # any model fits
    def answer(self, x): return round(self.model.predict(x), 2)
print(Service(Mean()).answer([1, 2, 4]))     # 2.33
```

## Patterns worth naming

- **Factory**: one function decides which object to create (`make_model("xgb")`).
- **Strategy**: swap an algorithm at run time.
- **Observer**: tell subscribers when something happens.
- **Singleton**: only one instance, such as a configuration. Use rarely.
- **Adapter**: make a foreign interface fit yours.
- **Pipeline**: steps in a row, as in scikit-learn.

**DRY**: don't repeat yourself. **KISS**: keep it simple. **YAGNI**: you aren't going to need it.
!! Don't force patterns into a 50-line script. Too much structure is also bad design.
%% **SOLID**: Single, Open, Liskov, Interface, Dependency.
Q: Which design patterns have you used in ML projects?
A: Strategy, to switch between models behind one `predict` interface. Factory, to build models from a configuration file. Pipeline, for the same steps in training and serving. Adapter, to put different LLM providers behind one interface, so we could change provider without touching the app.
Q: What does "loose coupling, high cohesion" mean?
A: Loose coupling: parts know little about each other, so a change in one doesn't break others. High cohesion: what's inside one part belongs together. Together they make code easier to test, reuse and change.
? A class loads data, trains a model, and sends e-mails. Which principle does it break?
+ Single responsibility
- Liskov substitution
- Interface segregation
- None
= It has three reasons to change. Split it.
? Swapping the scoring algorithm at run time behind one interface is the
- Singleton pattern
+ Strategy pattern
- Observer pattern
- Adapter pattern
= Each algorithm is a strategy that the caller can exchange.

=== operating-systems | Processes, threads and memory | 2
> A process is a program with its own memory. Threads are workers inside it who share that memory.
@ A house and its residents. Each house (process) has its own kitchen. Residents (threads) share theirs, which is handy until two reach for the same pan.
| | Process | Thread |
|---|---|---|
| Memory | separate | shared |
| Start | slow | fast |
| Crash | affects only itself | may take the whole process down |
| Communication | pipes, sockets, queues | shared variables, with locks |

**Concurrency**: dealing with several things in turns. **Parallelism**: doing several at the same moment.

## Trouble with sharing

- **Race condition**: the result depends on who comes first.
- **Mutex**: a lock for one. **Semaphore**: a lock for up to *n*.
- **Deadlock** needs all four: mutual exclusion, hold and wait, no taking away, circular wait. Break one of them, for example by always locking in the same order.

## Memory

- **Stack**: function calls and local variables; automatic.
- **Heap**: objects of any lifetime.
- **Virtual memory**: each process thinks it has all the memory; the system maps **pages** to real RAM. Too many page faults, and the machine crawls (**thrashing**).
- **Cache**: L1 about 1 ns, RAM about 100 ns, SSD about 100,000 ns. Reading data in order is much faster than jumping around.

## Scheduling

Round robin gives each a turn. Priority scheduling can **starve** low priorities; **ageing** fixes this by raising the priority of those who wait.
!! More threads than cores don't speed up calculations. They add switching.
%% **Process = house. Thread = resident. Lock = bathroom door.**
Q: What is the difference between a process and a thread?
A: A process has its own memory and resources. Threads live inside a process and share them. Threads are cheaper to start and share data easily, but need locks and one bad thread can crash all. Processes are isolated and safer, but communicate more slowly. In Python, the GIL makes processes the choice for CPU-heavy work.
Q: What happens when a machine runs out of RAM during training?
A: The system first moves pages to disk (swap), which slows everything enormously. If that isn't enough, Linux ends a process (the OOM killer), and you see "Killed". Remedies: smaller batches, streaming data, smaller types, freeing references, fewer data-loader workers.
? Which isn't one of the conditions for a deadlock?
- Mutual exclusion
- Hold and wait
+ High CPU load
- Circular wait
= The fourth condition is that locks can't be taken away.
? Two threads each add 1 to a shared counter 1,000,000 times without a lock. The final value is
- always exactly 2,000,000
+ possibly less than 2,000,000
- always 1,000,000
- 0
= Read, add and write can interleave, and updates get lost.

=== networking-apis | Networks, HTTP and APIs | 1
> A client sends a request, a server sends a response. HTTP is the language, and an API is the menu.
@ A restaurant. You (client) order from a menu (API). The waiter (HTTP) carries the order to the kitchen (server) and brings the dish back, or "sorry, we don't have that" (404).
**What happens when you type a web address?** DNS finds the IP address → a TCP connection opens → TLS sets up encryption → HTTP request → the server answers → the browser draws the page.

| Method | Does | Repeatable without harm? |
|---|---|---|
| GET | read | yes |
| POST | create, or run something | no |
| PUT | replace | yes |
| PATCH | change part | not always |
| DELETE | remove | yes |

| Code | Meaning |
|---|---|
| 200, 201 | fine, created |
| 301, 304 | moved, not changed |
| 400 | your request is wrong |
| 401, 403 | who are you? / you may not |
| 404 | not found |
| 429 | too many requests: slow down |
| 500, 503 | server error, overloaded |

## A model behind an API

```py
from fastapi import FastAPI
from pydantic import BaseModel, Field
app = FastAPI()
class House(BaseModel):
    area: float = Field(gt=0)
    rooms: int = Field(ge=1)
@app.post("/predict")
def predict(h: House):
    return {"price": float(model.predict([[h.area, h.rooms]])[0])}
```

FastAPI checks the input and writes the documentation. Flask is older and simpler; Streamlit makes quick data apps.

**REST**: resources and URLs. **gRPC**: compact binary, fast between services. **GraphQL**: the client chooses the fields. **WebSocket**: two-way, stays open. **Server-sent events**: the server streams, as with LLM tokens.

**TCP** guarantees order and delivery. **UDP** is fast without guarantees: video calls, games.
!! Always set a timeout. When retrying, wait longer each time and add some randomness (**exponential backoff with jitter**).
!! Retrying a payment can charge twice. Send an **idempotency key**.
%% **2xx fine, 3xx elsewhere, 4xx your fault, 5xx our fault.**
Q: How would you deploy a model as an API?
A: Load the model once at start-up, not per request. Define input and output with Pydantic. Add `/health`, logging, timeouts and log-in. Package it in Docker, run several workers behind a load balancer, and record latency and predictions. For heavy or batch jobs, put requests in a queue and answer later.
Q: What is the difference between authentication and authorisation?
A: Authentication: who are you? (password, token). Authorisation: what may you do? (roles, permissions). 401 means the first failed, 403 the second.
? Your script gets status 429 from an API. You should
- retry at once until it works
+ wait and retry with growing pauses
- change the URL
- ignore it
= 429 means too many requests. Respect Retry-After if it is given.
? Which method should be used to read data without changing anything?
+ GET
- POST
- DELETE
- PUT
= GET is safe and can be cached.

=== git | Git and teamwork | 1
> Git saves snapshots of your project. Branches let you try things without disturbing anyone.
@ A computer game with save points. You save before the big fight. If it goes wrong, you load. A branch is a second save slot.
::flow Working folder: you edit > git add > Staging area: what will be saved > git commit > Local history > git push > Remote: GitHub

| I want to… | Command |
|---|---|
| start a branch | `git switch -c feature/login` |
| see what changed | `git status`, `git diff` |
| save | `git add -p`, `git commit -m "Add login"` |
| get others' work | `git pull` |
| put work aside | `git stash`, `git stash pop` |
| undo a published commit | `git revert <id>` |
| take back the last local commit, keep the changes | `git reset --soft HEAD~1` |
| find a lost commit | `git reflog` |
| find the commit that broke it | `git bisect` |

`git fetch` downloads. `git pull` downloads **and** merges.

## Merge or rebase?

**Merge** joins two histories with an extra commit: true to what happened. **Rebase** moves your commits on top of the latest main: a straight, tidy history. Never rebase commits that others already have.

## A good workflow

Small branch → small commits with clear messages → pull request → review and automatic tests → merge. Solve conflicts by reading *both* sides, then run the tests.

Large files (data, models) don't belong in Git. Use DVC, Git LFS or object storage.
!! Never commit passwords or keys. Removing them later isn't enough: they stay in the history. Change the key at once.
!! `git reset --hard` throws away uncommitted work for good.
%% **Edit, add, commit, push.** Revert is polite, reset is private.
Q: What is the difference between git merge and git rebase?
A: Both bring changes from one branch into another. Merge creates a commit with two parents and leaves history as it was. Rebase replays my commits on top of the target, giving a straight line but new commit IDs. I rebase my own unpublished branch to tidy up, and merge into shared branches.
Q: You committed an API key to a public repository. What do you do?
A: Revoke the key immediately and create a new one, because bots scan public repositories within minutes. Check the logs for misuse. Then remove it from history with `git filter-repo`, push, and tell the team. Finally, move secrets to environment variables or a vault, and add a scanner that blocks them before a commit.
? Which command safely undoes a commit that teammates already pulled?
- git reset --hard
+ git revert
- git rebase
- git stash
= Revert adds a new commit that cancels the old one, and rewrites nothing.
? What does `git fetch` do?
+ Downloads new commits without changing your files
- Downloads new commits and merges them
- Uploads your commits
- Deletes old branches
= Pull = fetch + merge.

=== linux-shell | Linux and the shell | 1
> The shell joins small tools with pipes. Learn fifteen commands and you can work on any server.
@ An assembly line. One worker finds, the next sorts, the next counts. The pipe is the conveyor belt.
| Task | Command |
|---|---|
| where am I, what's here | `pwd`, `ls -lah` |
| look into a file | `head`, `tail -f app.log`, `less` |
| search text | `grep -ri "error" logs/` |
| find files | `find . -name "*.csv" -size +100M` |
| count, sort | `wc -l`, `sort`, `uniq -c` |
| columns | `cut -d, -f2`, `awk -F, '{s+=$3} END {print s}'` |
| rights | `chmod +x run.sh`, `chown` |
| processes | `ps aux`, `top`, `kill <pid>` |
| disk, memory | `df -h`, `du -sh *`, `free -h` |
| network | `curl`, `ssh`, `scp` |
| keep running after log-out | `nohup … &`, `tmux` |

## One line that impresses

```bash
# the 5 most frequent error messages
grep "ERROR" app.log | cut -d' ' -f4- | sort | uniq -c | sort -rn | head -5
```

`>` overwrites a file, `>>` appends, `2>&1` sends errors along with the output, `&&` runs the next only if the first worked.

**Permissions**: `rwx` for owner, group and others. `chmod 640`: owner reads and writes (4+2), group reads (4), others nothing.

**Cron** runs jobs on a schedule: `30 2 * * *` means every day at 02:30. The fields are minute, hour, day, month, weekday.
!! `rm -rf` has no bin. Check with `ls` first, above all with variables: `rm -rf "$DIR/"` is a disaster if DIR is empty.
!! Cron has a tiny environment. Use full paths and write a log.
%% **Pipe small tools together.** 4 read, 2 write, 1 run.
Q: A server is slow. What do you check first?
A: `top` for CPU and memory, `free -h` for memory and swap, `df -h` for a full disk, `iostat` for disk load, and the logs with `tail` and `grep` for recent errors. Then what changed: a new release, a scheduled job, more traffic? I fix the cause and add an alert so we notice earlier next time.
Q: How do you schedule a Python script to run every night?
A: For one simple job: cron with full paths, the right virtual environment, output to a log and an alert on failure. As soon as there are several dependent steps, retries or back-fills, I move to an orchestrator such as Airflow.
? What does `sort | uniq -c | sort -rn | head -3` show?
- The last three lines
+ The three most frequent lines
- Three random lines
- The three longest lines
= Group equal lines, count, sort by count, take the top.
? `chmod 754 file` gives others
+ read only
- read and write
- everything
- nothing
= 7 owner (rwx), 5 group (r-x), 4 others (r--).

=== docker-kubernetes | Docker and Kubernetes | 1
> Docker packs your app with everything it needs, so it runs the same everywhere. Kubernetes runs many of those packages and keeps them alive.
@ Shipping containers. It doesn't matter what's inside: every crane and ship can handle them. Kubernetes is the harbour master.
| | Container | Virtual machine |
|---|---|---|
| Contains | app + libraries | a whole operating system |
| Start | seconds | minutes |
| Size | megabytes | gigabytes |
| Isolation | good (shared kernel) | stronger |

**Image** = recipe, read-only. **Container** = a running dish. **Registry** = the shop for images. **Volume** = storage that outlives the container.

```dockerfile
FROM python:3.12-slim
WORKDIR /app
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt
COPY . .
USER 1000
CMD ["uvicorn", "main:app", "--host", "0.0.0.0", "--port", "8000"]
```

`docker build -t myapp .` then `docker run -p 8000:8000 myapp`.

**Layer order matters.** Each line is a cached layer. Copy `requirements.txt` first, and changing your code won't reinstall all packages.

**Smaller images**: slim base, multi-stage build, `.dockerignore`.

`CMD` is the default command, easily replaced. `ENTRYPOINT` is fixed; extra words are passed to it. **Docker Compose** starts several containers together (app + database).

## Kubernetes in five words

- **Pod**: one or a few containers that live together.
- **Deployment**: keeps *n* copies running; rolling updates.
- **Service**: a steady address in front of changing pods.
- **Ingress**: the door from outside.
- **HPA**: adds pods when load rises.

**Liveness** probe: restart if dead. **Readiness** probe: send traffic only when ready, which matters when a model takes a minute to load.
!! Data written inside a container disappears with it. Use a volume.
!! Don't put secrets in the image. Anyone who has the image can read them.
%% **Image = recipe. Container = dish. Kubernetes = kitchen manager.**
Q: What is the difference between a Docker image and a container?
A: An image is a read-only template made of layers: code, libraries and settings. A container is a running instance of it with a thin writable layer. From one image I can start many containers.
Q: When do you need Kubernetes?
A: When many services run on several machines and need scaling, rolling updates, self-healing and shared configuration. For one or two services, a managed container platform (Cloud Run, ECS, App Service) is far simpler. I'd start there.
? Why copy requirements.txt before the rest of the code?
- Docker requires it
+ So installed packages stay cached when only the code changes
- To make the finished container start faster every time
- For security
= Layers are rebuilt from the first changed line downwards.
? Which Kubernetes check keeps traffic away until the model is loaded?
- Liveness probe
+ Readiness probe
- Ingress
- HPA
= A failed readiness check removes the pod from the service without restarting it.

=== other-languages | Beyond Python: Go, compiled languages and logic | 3
> Python is quick to write. Compiled languages are quick to run. Know why teams mix them.
@ Sketching and engraving. You sketch the idea in Python and engrave the part that must be perfect and fast.
| | Python | Go | Rust / C++ |
|---|---|---|---|
| Types | dynamic | static | static |
| Runs | interpreted bytecode | compiled | compiled |
| Speed | slow loops | fast | fastest |
| Memory | automatic | automatic | by hand / checked by the compiler |
| Loved for | data, ML | servers, cloud tools | engines, numeric cores |

Much of the "Python" ecosystem runs on something else: NumPy in C, Polars and Pydantic's core in Rust, Docker and Kubernetes in Go.

## Go in a minute

```go
package main
import "fmt"
func worker(id int, jobs <-chan int, out chan<- int) {
    for j := range jobs { out <- j * j }
}
func main() {
    jobs, out := make(chan int, 5), make(chan int, 5)
    for w := 0; w < 3; w++ { go worker(w, jobs, out) }
    for i := 1; i <= 5; i++ { jobs <- i }
    close(jobs)
    sum := 0
    for i := 0; i < 5; i++ { sum += <-out }
    fmt.Println(sum) // 55
}
```

- `go f()` starts a **goroutine**: a very light thread.
- A **channel** passes values safely between them: "share memory by communicating".
- Errors are ordinary return values: `if err != nil`.
- Interfaces are met without announcing it.

## Prolog: say what, not how

```prolog
parent(asha, ravi).
parent(ravi, mei).
grandparent(X, Z) :- parent(X, Y), parent(Y, Z).
% ?- grandparent(asha, Who).   answers: Who = mei
```

You state facts and rules; the language searches for answers by matching and backtracking. SQL is declarative in the same spirit.

**Static typing** finds many errors before running. Python's type hints with a checker such as mypy bring part of that.
!! Rewriting in a faster language rarely helps if the time goes on the database or the network. Measure first.
%% **Python to think, compiled code to run.**
Q: Why is Python so popular for ML if it is slow?
A: The heavy work runs in compiled libraries on CPU or GPU; Python only gives the orders. It is easy to read, quick to change and has the largest set of ML libraries. Where Python itself is the bottleneck, teams use Numba or Cython, or write that service in Go, Rust or C++.
Q: What are goroutines, and how do they differ from threads?
A: Functions that run concurrently, managed by Go's own scheduler, which spreads them over a few system threads. They start with a few kilobytes of stack, so a program can have hundreds of thousands. They usually talk through channels rather than shared variables.
? NumPy operations are fast because
- Python itself runs loops at full speed
+ they run compiled C code on compact arrays
- they use the internet
- they skip calculations
= Python only starts the operation.
? In Go, what is a channel used for?
- Storing a list of a fixed size
+ Passing values between goroutines
- Importing packages
- Handling errors
= It moves data and synchronises at the same time.
