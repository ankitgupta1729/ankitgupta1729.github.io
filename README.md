# Polymath

A free home for curious people. Clear explainers across 22 subjects, from mathematics and physics to AI and medicine, with daily news, a world atlas, interactive models, exam practice and an assistant that runs on your own device. Built by [Ankit Gupta](https://github.com/ankitgupta1729).

**Live site: https://ankitgupta1729.github.io/**

## What's inside

| Part | Where | Notes |
|---|---|---|
| 89 articles in 22 subjects | [/blog](https://ankitgupta1729.github.io/blog/) | Each new one ends with a short quiz and a source to read further |
| News | [/news](https://ankitgupta1729.github.io/news/) | 20 sections, from the AI labs' own announcements to maths, physics and biology, refreshed every two hours |
| Daily digest and newsletter | [/today](https://ankitgupta1729.github.io/today/), [/newsletter](https://ankitgupta1729.github.io/newsletter/) | By web, RSS or free email |
| World atlas | [/atlas](https://ankitgupta1729.github.io/atlas/) | 200 country pages, 12 measures, three quizzes |
| Periodic table, timeline, look it up | [/elements](https://ankitgupta1729.github.io/elements/), [/timeline](https://ankitgupta1729.github.io/timeline/), [/explore](https://ankitgupta1729.github.io/explore/) | The last searches Wikipedia in 12 languages |
| 25 simulations | [/labs](https://ankitgupta1729.github.io/labs/) | Epidemics, elections, genetics, markets, music and more |
| 40 AI tools | [/playground](https://ankitgupta1729.github.io/playground/) | They run in the browser |
| Jobs in India | [/jobs](https://ankitgupta1729.github.io/jobs/) | Openings from employers' own boards, a page for freshers, government notices, and a preparation page for each kind of job |
| Interview prep | [/interview](https://ankitgupta1729.github.io/interview/) | 229 lessons, questions with model answers by topic and [by role, level and round](https://ankitgupta1729.github.io/interview/rounds/), quizzes, 31 simulations, tests, mock interviews, study plans and a Python and SQL lab. The syllabus follows [AI-ML-DS](https://github.com/ankitgupta1729/AI-ML-DS) |
| PDF notes | [/library](https://ankitgupta1729.github.io/library/) | 102 sets of revision notes with a reader: contents, search, highlights, bookmarks, notes, night mode and spaced revision |
| Notebook | [/notebook](https://ankitgupta1729.github.io/notebook/) | Markdown notes with maths, checklists, tags, templates and export; pictures and videos kept in the browser, YouTube from a chosen moment |
| Writing editor | everywhere you write | One Markdown and maths editor for posts, answers, comments, the board, chat, feedback and quick notes. See below |
| Whiteboard | [/whiteboard](https://ankitgupta1729.github.io/whiteboard/) | Endless board with pen, shapes, text, sticky notes and pictures |
| Bookmarks, backup | [/reading-list](https://ankitgupta1729.github.io/reading-list/), [/saved](https://ankitgupta1729.github.io/saved/) | Saved pages; backup and restore of everything kept in the browser |
| Code editor | [/code](https://ankitgupta1729.github.io/code/) | Python, SQL, MATLAB syntax, Octave, Go, C, C++, Java, R, JavaScript, TypeScript and Prolog, compiled and run in the browser, with 186 Python libraries, file tabs, a console, data files and formatting |
| Exam practice | [/exams](https://ankitgupta1729.github.io/exams/) | JEE, NEET, GATE, ISI, CMI, TIFR, IMSc and NBHM, JEST, IIT JAM, IISER and NEST, CAT and UPSC |
| Site guide | [/guide](https://ankitgupta1729.github.io/guide/) | Where to start, and a map of every section |
| 3D lab | [/3d](https://ankitgupta1729.github.io/3d/) | 122 models to turn, take apart and change: run, stop, step and speed, views, wireframe, photo, video, and STL, GLB or OBJ files |
| 3D viewer and printing guide | [/3d/viewer](https://ankitgupta1729.github.io/3d/viewer/), [/3d/guide](https://ankitgupta1729.github.io/3d/guide/) | Open your own STL, OBJ, GLB, PLY or 3MF file: measure, check, slice, estimate filament, convert. A guide to 3D models and printers |
| Get the app | [/install](https://ankitgupta1729.github.io/install/) | Install on Windows, macOS, Linux, Android, iPhone, iPad and ChromeOS, as a web app or a desktop app |
| Topics | [/categories](https://ankitgupta1729.github.io/categories/) | 178 topics in the 22 subjects. Each page fills itself with an introduction, complete video courses, MIT courses, free textbooks, and new videos, podcasts, articles and papers |
| What's new | [/fresh](https://ankitgupta1729.github.io/fresh/) | New videos, podcasts, articles and papers for all 22 subjects, gathered by a pipeline, and the busiest topics of the week, with filters and a feed for each subject |
| Video library | [/watch](https://ankitgupta1729.github.io/watch/) | Every video, with search. Videos play inside the site on every page |
| YouTube channels | [/channels](https://ankitgupta1729.github.io/channels/) | Well-known channels by subject, with their newest videos |
| Community | [/community](https://ankitgupta1729.github.io/community/) | Questions, discussions, bugs and ideas with votes and answers, a live room, and the leaderboard |
| Questions and bugs | [/doubts](https://ankitgupta1729.github.io/doubts/) | The full board, with search |
| Chat | [/chat](https://ankitgupta1729.github.io/chat/) | Seven community rooms and private messages |
| How it is made | [/how-its-made](https://ankitgupta1729.github.io/how-its-made/) | Every language, tool and service, part by part |
| Ask Poly | on every page | Answers from the site, then from live look-ups, or with an open-weight model |

## The apps

Six apps run inside the site, each in its own folder under `public/apps`.

| App | Folder | What it does |
|---|---|---|
| PrepPilot | `prep-pilot` | Chat with sources, marked mock tests, flashcards, planner and progress for GATE CS and DA |
| ITEMS | `items-income-tax-system` | Practice management for tax professionals: clients, returns, accounts and reports |
| Income Tax Evaluation | `income-tax-evaluation` | Tax-office dashboard with both regimes compared |
| MCP Sentiment Tool | `mcp-sentiment` | TextBlob's sentiment scoring in the browser, with a live MCP server |
| MCP Client | `mcp-client` | An agent that finds tools on MCP servers and uses them |
| Madrigal Influence | `madrigal` | Compiled demo on synthetic data. Refresh it with `scripts/import-madrigal.py` |

## Two repositories, one site

- **[ankitgupta1729.github.io](https://github.com/ankitgupta1729/ankitgupta1729.github.io)** publishes the live site. **Make changes there.**
- **[polymath](https://github.com/ankitgupta1729/polymath)** is a full public copy, updated once a day by `mirror.yml`. Changes made directly in it are overwritten.

The site as it was before December 2026 is kept in the `old-site` branch (source) and the `gh-pages` branch (built pages) of the first repository. To go back to it, open Settings, then Pages, and set Source to "Deploy from a branch", `gh-pages`.

## What runs by itself

| Workflow | When | What it does |
|---|---|---|
| `deploy.yml` | Every push, and every two hours | Fetches headlines, videos, podcasts, articles, papers and courses, makes the day's digest, builds and publishes |
| `add-source.yml` | When you send the form | Checks a video, article, paper, channel or feed, adds it, and publishes |
| `freshness.yml` | Every 15 minutes, as far as GitHub allows | Checks the live site; starts an update if the news is over 2 hours old or the morning's newsletter is missing, and opens an issue (GitHub emails you) if it stays that way |
| `keep-awake.yml` | Twice a day | Reads the free database so it isn't paused |
| `links.yml` | Weekly | Reports outside links that have died |
| `mirror.yml` | Daily, in `polymath` only | Copies the code and data across |
| `desktop.yml` | When `desktop/` changes, or by hand | Builds the Windows, macOS and Linux apps with Pake and puts them on the `desktop-v1` release |

GitHub Actions and Pages are free for public repositories. GitHub switches off schedules after 60 days without a commit, and the news commits prevent that.

- **Change the news sources** in `scripts/feeds.mjs`. A feed that fails is skipped. Only headlines, links and dates are stored.
- **The newsletters** are three feeds: `/daily.xml`, `/weekly.xml` (Sundays, after 7 am in India) and `/rss.xml`. All three emails are built in `src/lib/email.ts`. [Blogtrottr](https://blogtrottr.com) turns them into email, free, with an advert in each message. To use your own provider, fill in `NEWSLETTER` in `src/consts.ts`.

## The content pipeline

New material reaches every subject page by itself. Nothing needs a key or costs anything.

```text
src/data/channels.json ─► scripts/update-videos.mjs ─► src/data/news/videos.json ─┐
src/data/sources.json ──► scripts/update-fresh.mjs ──────────────────────────────┼─► src/data/fresh.json ─► subject pages,
scripts/feeds.mjs ──────► scripts/update-news.mjs ──► src/data/news/latest.json ──┤    articles, exams, /fresh, /watch, feeds
src/data/podcasts.json ──────────────────────────────────────────────────────────┤
src/data/picks.json ─────────────────────────────────────────────────────────────┴─► src/data/archive.json ─┐
                                                                                                             ├─► topic pages, interviews
src/data/topics.json, courses.json ──► scripts/update-learn.mjs ──► src/data/learn.json ─────────────────────┘
```

- **Videos** come from YouTube's public channel feeds. Shorts are left out. A channel about everything is sorted into subjects by the words in each title.
- **Articles** come from the feeds of chosen publishers, and **papers** from arXiv and Europe PMC, twice a day.
- **Podcasts** come from each show's own feed, and play from the publisher's own file.
- **Topics:** `src/data/topics.json` lists 178 topics with the words that identify them. Each new item is sorted by its title into up to three topics, and `archive.json` keeps the newest of each for longer than the subject pages do.
- **Lasting material**, renewed about once a week: introductions from Wikipedia (CC BY-SA 4.0, credited on the page), courses and lecture playlists from MIT Learn's open catalogue, textbooks from OpenStax, and the YouTube courses in `src/data/courses.json`. A playlist or podcast is used only if it carries the name we expect, so a wrong or moved address can't put a stranger's work on the site. What failed, and why, is at the end of `learn.json` and in `fresh-status.json`.
- Apart from those credited introductions, only the title, link, source and date are kept. Nothing is written by a machine.
- No single source can fill a page. A source that fails keeps its last items, and `src/data/fresh-status.json` says which ones are failing and since when. After five days the run shows a warning.

### Add something yourself

**The easy way, also from a phone:** open the [Add a video, article or source](https://github.com/ankitgupta1729/ankitgupta1729.github.io/issues/new?template=add-source.yml) form, paste the address, choose what it is and its subject, and submit. It is checked, added and published in about five minutes, and the issue closes itself.

- **A channel or feed** keeps adding its new videos or articles from then on.
- **One video, article or paper** stays on the subject's page.
- **Suggestions from other people** are checked too, but wait until you put the label `approved` on them.

You can also press **Run workflow** on [Add a source](https://github.com/ankitgupta1729/ankitgupta1729.github.io/actions/workflows/add-source.yml), or edit the JSON files above. To remove a source, delete its entry from the same file. To hide a single item from the topic pages, add its address to `src/data/hidden.json`.

## Work on it

```bash
npm ci
npm run dev      # http://localhost:4321
npm run build    # writes ./dist
node scripts/update-news.mjs   # fetch headlines now
```

| To change | Edit |
|---|---|
| Name, links, menus, subjects, projects, chat models | `src/consts.ts` |
| Articles | `src/content/blog/*.md(x)` |
| Practice questions, formulas, glossary, timeline, elements, countries | `src/data/` |
| Interview lessons and questions | `src/data/interview/*.md`, one file per topic (format below) |
| Interview roles, coding problems, coverage map | `src/data/interview-roles.ts`, `interview-lab.ts`, `interview-coverage.ts` |
| Questions by role, level and round | `src/data/interview-rounds/<role>.md` (format in `docs/CONTENT.md`) |
| What kinds of employer ask, and published reports | `src/data/interview-companies.ts` |
| Interview diagrams and simulations | `src/lib/figs.ts`, `public/interview-sims.js` |
| Mock tests and quizzes | `src/lib/quizzes.ts` |
| Channels, feeds and single picks for the subjects | `src/data/channels.json`, `sources.json`, `picks.json` |
| News sources | `scripts/feeds.mjs`; `src/data/news/status.json` shows which feeds answered |
| Code editor languages and examples | `src/data/code-examples.ts`, `src/runtimes/*.js` (bundled by `scripts/runtimes.mjs`) |
| PDF notes | `scripts/notes-library.py <folder of PDFs>` writes `public/library/` and `src/data/library.json`; the reader is `public/reader.js` |
| Python libraries | `scripts/python-packages.py` writes `public/py/` |
| Exam dates | `src/lib/examAlerts.ts` |
| AI tools | `src/data/tools.ts` (text), `public/play/*.js` (code) |
| PrepPilot questions and topics | `public/apps/prep-pilot/bank.js`, `concepts.js` |
| Income-tax rules by year | `public/apps/shared/tax.js` |

### Interview lesson format

```text
=== slug | Title | 1          level: 1 core, 2 often asked, 3 deeper
> The answer in one sentence.
@ An everyday picture of the idea.
Body in Markdown, with $maths$ and code.
::fig name || Caption         also ::flow, ::plot, ::bars, ::sim name, ::play tool-slug
!! A common mistake.
%% A phrase that helps to remember it.
Q: An interview question?
A: A model answer.
? A quiz question
- wrong option
+ right option
= Why it is right.
```

Everything else (question bank, revision cards, tests, search, sheets) is built from these files.

In a fork, set Settings, Pages, Source to **GitHub Actions**, and remove the `if:` line in `deploy.yml`. Links are made relative after each build by `scripts/relativize.mjs`, so the site works at any address.

## Chat, and other parts of the database

`/chat` is a React and TypeScript app in `src/chat`. Its tables, rules and functions are in [`supabase/chat.sql`](supabase/chat.sql). To set it up in your own project, paste that file into the Supabase SQL editor and run it. It is safe to run again. The browser can only read what the row-level security policies allow, and every change goes through a function that checks it. To make someone a moderator, run:

```sql
insert into chat_people (user_id, moderator) select id, true from auth.users where email = 'you@example.org' on conflict (user_id) do update set moderator = true;
```

Reports from the rest of the site, and the button that deletes an account, need [`supabase/safety.sql`](supabase/safety.sql). Paste it into the SQL editor and run it after `chat.sql`. Reports then appear in the `site_reports` table in Supabase's table editor. Set `done_at` when you have dealt with one. Until the file has been run, reports and deletions fall back to email.

## 3D lab

`/3d` has 122 models in `src/lab3d`. Each file in `sims` exports one function that receives a stage and the control values, and returns `frame`, `read` and, if needed, `change` and `press`. Names, controls and explanations are in `meta.ts` and `meta-more.ts`. The pictures in `public/3d` are screenshots of the models.

Every model gets the same tools from `Lab.tsx` and `tools.ts`: Run / Stop, Step, Speed (0.25× to 4×, done in small steps so the physics stays accurate), Reset view, Reset all, Full screen; Front, Side and Top views, Turn by itself, Wireframe, Grid and Model facts (frame rate, parts, triangles, size); a photo (PNG), an 8-second video (WebM) and a 3D file: STL (50 mm, Z up, for slicers), GLB with colours, or OBJ. Copy link puts the settings in the address (`#s=…`). Keys on the model: Space, `.`, R, 1 2 3, A, W, G, F and the arrows. `/3d/viewer` opens a visitor's own STL, OBJ, GLB, glTF, PLY or 3MF file in the browser, and `/3d/guide` is the guide to 3D models and printers.

## Jobs in India

`/jobs` lists openings in India, `/jobs/government` lists government notices, and `/jobs/prepare/<role>` has a preparation page for each kind of job.

- **Where jobs come from:** `src/data/jobs-sources.json` names employers' own public job boards on Greenhouse, Lever and Ashby, the three systems whose public feeds need no key. `scripts/update-jobs.mjs` reads them during a publish, twice a day at most, keeps the openings in India, and writes `src/data/jobs.json`. `src/data/jobs-status.json` shows which boards answered. `scripts/jobs-lib.mjs` picks out the place, kind of work, experience and skills; a fact that isn't stated stays empty. Only these facts, at most 260 letters of the opening lines, and the link are stored. The full description is loaded from the employer's board when a visitor opens a job.
- **Closed jobs** leave at the next check. A board that doesn't answer keeps its jobs for three days. Openings over a year old are left out.
- **Add an employer:** add `{"ats": "greenhouse", "id": "<last part of the board's address>", "name": "...", "say": "word the board must carry in its company name"}`. For Lever and Ashby leave out `say`, and check the address by eye, because they don't send a name.
- **Hide one job** (after a report): add its `id` or address to `src/data/jobs-hidden.json`.
- **Government notices:** the same script reads ISRO's table, IBPS's list, BARC's table and BEL's list (`isro`, `ibps`, `barc` and `bel` in `scripts/jobs-lib.mjs`). Only the number, title, dates and link are kept, because BARC allows links freely but asks for permission before its text is copied. UPSC's server refuses programs, and BEL's sends an incomplete certificate (so its reader gets no answer until they repair it; don't switch the check off): both are linked, or typed by hand. `jobs-status.json` shows whether each page answered. Notices typed by hand, with more detail, are in `src/data/jobs-govt.json`, added by hand from the official notice; each leaves the page after its last date.
- **Saved jobs, notes and skills** stay in the visitor's browser (`jobsMine`, `jobsSkills`, `jobsVisit`). Feeds: `/jobs/feed/all.xml`, `freshers.xml` and one per kind of work.
- **Preparation pages** are `src/data/job-prep/<role>.md`; see `docs/CONTENT.md`.

**For freshers.** `/jobs/freshers` shows the openings that ask for no experience, and the links in `src/data/jobs-freshers.json`: large employers' own career pages, official internship portals and searches on Naukri. Add only an organisation's own address. Naukri is linked, never read or copied: the button under the job list (`naukri()` in `public/jobs.js`) opens the visitor's search on Naukri itself.

## Ask Poly

`public/chat.js` answers in this order: small talk, sums, algebra and units (math.js), quizzes and exam dates; then facts that change, always looked up live; then the best model available, or an instant answer. Instant answers come from the site's own index (`public/search.js`) and from `public/poly-live.js`, which asks Wikipedia, Wikidata, Wiktionary, Stack Overflow and Open-Meteo from the reader's browser. None of those needs a key.

A free hosted model can answer everyone without a download: `server/ask-poly` is a Cloudflare Worker that runs open-weight models on Workers AI. It holds no key, and on the Workers Free plan it stops at the daily allowance instead of charging, after which Poly carries on with instant answers until midnight UTC. It is on. To move it, deploy that folder again and put the new address in `AI.host.url` in `src/consts.ts`. **Keep the Cloudflare account on the Workers Free plan and never add a card to it.**

## Solved past papers and Poly's solutions

Past papers live in `src/data/pyq/<id>.md`, one complete paper per file, and become `/pyq/<id>` (practise mode with marking, or read-all mode, part and topic filters, saved answers) and rows in search. A question is `## A1 | mcq | Topic · subtopic | b` (or `tf` with `T`/`F`), restated in our own words with a link to the official PDF, followed by `### Method 1: Shortcut…`, `### Method 2…`, and optional `### Check it by computer` (Python), `### Plot` (JSON: `{x, y, fns:[{f,label}]}`) and `### Sources`. Every answer is checked against the official key and, where it can be, by running the code.

Every question on the site, in past papers, practice, tests (after you submit) and interview questions, opens one solution box (`src/components/solution/SolBody.astro`; built in the browser by `PolySolution.html()` in `src/lib/solution-client.ts`). It has three tabs: **Text solution**, **Video solution** and **Sources**. The video is a step-by-step player: each step appears on a board while Poly reads it with the device's own voice (`src/lib/speech.js` turns maths into words), with captions, speed, voice choice, step jumps, full screen and keys (Space, arrows). Without speech it plays as timed captions. Sources come from the question file, or from `refsFor()` in `src/lib/solutions.ts`, which maps a topic to MIT OpenCourseWare, OpenStax, NCERT, Wikipedia and other reliable references. Answers are hidden until you press Show solution. Fuller solutions for practice questions can be added to `src/data/practice-solutions.ts`.

Solutions are signed by **Poly ✓**, the site's solutions account (`/poly`). It is a byline, not a database user, and the page says plainly that the solutions are written with AI help and checked.

## Syllabus lessons

`src/data/syllabus.ts` maps each exam's official syllabus (GATE CS and DA, TIFR, ISI, CMI, IIIT Hyderabad, JEST, CAT, UPSC, JEE, NEET, IISER and NEST, IIT JAM, NBHM) as subjects → units → topics. A topic links to a lesson (`lesson:slug`), an article or interview lesson, or a site search, and each unit names a free course (NPTEL, MIT OpenCourseWare, NCERT, OSTEP). Pages: `/syllabus` and `/syllabus/<exam>`. Lessons are `src/data/lessons/<slug>.md` and solved papers `src/data/pyq/<id>.md`; the format and the standard they must meet are in `docs/CONTENT.md`, and `node scripts/check-content.mjs` checks them (add `--run` to run their Python). Answers with no official key carry a Not verified tag.

Lessons are Markdown files in `src/data/lessons/*.md` (parsed by `src/lib/lessons.ts`), shown at `/lessons/<slug>` with three tabs: **Read**, **Watch with narration** (each paragraph, equation and figure becomes a narrated step in the Poly player) and **Sources**. Besides Markdown and maths, a lesson can use a `figure` block (hand-written SVG with a caption) and a `widget` block (an interactive simulator from `public/lesson-widgets.js`: `turing`, `dfa`, `subnet`, `pipeline`, `cache`, `eigen`, `box`, `clt`, `trains`, `cosets`, `tcp`, `bill`). Frontmatter `sims:` links to 3D lab models. Every lesson ends with questions whose answers stay hidden until opened.

## Past-paper archive

`src/data/pyq-archive.ts` lists every official TIFR GS paper since 2010 and the official archive page for each other exam (GATE papers since 2007 with keys from 2021, CMI papers with solutions, UPSC, JEST, NBHM, JEE Advanced). `/pyq#archive` shows them; papers solved here are marked and open on Polymath. Solved so far: TIFR GS 2026 Mathematics (40 questions) and TIFR GS 2026 Computer Science and LIDS (45 questions).

## Daily content report

`.github/workflows/daily-report.yml` runs at 08:37 India time. `scripts/daily-report.mjs` counts what the pipeline added in the last 24 hours (videos, articles, podcasts and papers per subject, exam-page items, channel videos, headlines, new articles, rebuilds), saves it to `src/data/updates.json` (shown at `/updates` and in `/updates.xml`), and comments it on the **Daily content report** issue, mentioning the owner, so GitHub emails it. Unsubscribe from that issue to stop the emails; `/updates` also offers the feed by email through Blogtrottr.

## App updates

Installed apps load every page from the site, so publishing updates them silently. A push is announced only if it adds an entry at the top of `src/data/releases.json`:

```json
{ "id": "2026-12-28", "title": "What is new, in a few words", "note": "One sentence for the What's new list." }
```

- **Add one entry for each finished thing readers can use**, not for fixes, work in progress or automatic content. Group a day's work into one entry. The `id` is the day; for a second one that day add a letter (`2026-12-28b`).
- `public/sw.js` compares `/releases.json` with the last entry the device was told about. Each entry is told once per device, and a device gets at most one notice in seven days (`WEEK`). Entries added in between are grouped into the next notice. A device that is new to the app starts from the newest entry and is told nothing.
- Readers who turned on alerts at `/install#updates` get it as a notification on Android and in Chrome or Edge, even with the app closed. Everyone else sees one small notice in the app (`src/lib/app-update.ts`); iPhone, iPad and Safari don't offer background checks.
- An app left open for more than six hours reloads by itself when the reader comes back, unless they typed or pressed something on that page.
- The desktop apps load the live site, so they always run the newest version.

## Writing editor

`public/editor.js` turns any `<textarea data-md>` into the site's editor; `site.js` loads it when such a box appears. Options: `data-md="compact"` or `"chat"`, `data-md-upload="cloud|local|none"`, `data-md-draft="key"`, `data-md-view="write|split|preview"`. React pages put the textarea alone inside an element with `data-md-wrap`. It has a toolbar, Write / Split / Preview, shortcuts, list continuation, undo and redo, tables, checklists, callouts (`> [!TIP]`), fold-away sections, a formula builder, pictures, video and audio by upload, paste or drop (uploads go to the public `post-images` bucket for signed-in readers, or to IndexedDB as `media:<id>` for local notes), YouTube from a chosen moment, timestamps, drafts and full screen.

`Poly.markdown()` in `site.js` renders it all: KaTeX for formulas, with MathJax (`public/vendor/mathjax.js`) for anything KaTeX can't draw or for everything if the reader picks it; YouTube and Vimeo links on their own line become players (YouTube's no-cookie address, nothing loads until play); times like 2:15 seek the post's video; `.mp4`, `.webm`, `.mp3` and `.m4a` links play in the page; and other lone links become cards. Everything is sanitised with DOMPurify first, and players are added afterwards from checked addresses only.

## The app

`public/manifest.webmanifest` (icons, maskable icons, screenshots in `public/app/`, shortcuts) and `public/sw.js` make the site installable and readable offline. `/install` detects the device, offers the browser's own install button where there is one, and gives the steps for every system. `.github/workflows/desktop.yml` wraps the live site with Pake (Tauri) into `Polymath-Windows-x64.msi`, `Polymath-macOS.dmg`, `Polymath-Linux-x86_64.AppImage` and `Polymath-Linux-amd64.deb`; the apps load the site, so they never need updating. They are not code-signed, so `/install` explains the first-run step on each system.

## Database

Comments, likes, doubts, forum posts and accounts use a free Supabase project, set in `src/consts.ts`. Without it, everything is kept in the visitor's own browser. If the project has been paused, open the Supabase dashboard and press **Resume project**. For Google and GitHub sign-in, add `https://ankitgupta1729.github.io/**` under Authentication, URL Configuration, Redirect URLs.

## Credits and licences

Articles are CC BY 4.0. Code is MIT. Data: World Bank Open Data (CC BY 4.0), [countries](https://github.com/mledoze/countries) (ODbL), Natural Earth (public domain, in its edition for India), PubChem (public domain), Wikipedia (CC BY-SA 4.0). Flags: country-flag-icons (MIT). Icons: Lucide (ISC). AI models and datasets are credited on the playground page. The sentiment word list is from Pattern (PDDL) and the method from TextBlob (MIT). PDF reading uses pdf.js (Apache 2.0).

The code editor redistributes GNU Octave 7.2 ([source](https://github.com/gnu-octave/octave), GPL-3.0; the function files in `public/octave` come from it unchanged except for removed comments and tests, and one quieter warning in `optimget`), webR ([source](https://github.com/r-wasm/webr), GPL), and the Go 1.27.5 compiler and linker in `public/go` (BSD licence, built with `GOOS=js GOARCH=wasm go build cmd/compile cmd/link cmd/gofmt`). Pyodide, sql.js, PGlite, numbl, Clang, TeaVM, Tau Prolog and CodeMirror are installed from npm under their own licences. MATLAB is a trademark of MathWorks, which isn't connected with this project.
