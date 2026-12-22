# Vidyorbit

A free learning site: 40 AI tools that run in the browser, 47 articles, 17 simulations, and practice for JEE, NEET, GATE, ISI, CAT and UPSC. Built by [Ankit Gupta](https://github.com/ankitgupta1729).

**Live site: https://ankitgupta1729.github.io/vidyorbit/**

## The apps

Six apps run inside the site, each in its own folder under `public/apps`.

| App | Folder | What it does |
|---|---|---|
| GATE Tutor | `gate-tutor` | Chat with sources, marked mock tests, flashcards, planner and progress for GATE CS and DA |
| ITEMS | `items-income-tax-system` | Practice management for tax professionals: clients, returns, accounts and reports |
| Income Tax Evaluation | `income-tax-evaluation` | Tax-office dashboard with both regimes compared |
| MCP Sentiment Tool | `mcp-sentiment` | TextBlob's sentiment scoring in the browser, with a live MCP server |
| MCP Client | `mcp-client` | An agent that finds tools on MCP servers and uses them |
| Madrigal Influence | `madrigal` | Compiled demo on synthetic data. Refresh it with `scripts/import-madrigal.py` |

They share a design, a tax engine, a search index and an optional on-device model in `public/apps/shared`.

## Hosting

GitHub Pages builds and publishes every push to `main` (`.github/workflows/deploy.yml`). In a fork, open Settings, then Pages, and set Source to **GitHub Actions**.

**For Google and GitHub sign-in on the new address:** in Supabase, open Authentication, then URL Configuration, and add `https://ankitgupta1729.github.io/vidyorbit/**` to the redirect URLs.

Cloudflare Pages also works: build command `npm run build`, output folder `dist`, and an environment variable `SITE_URL` set to the site's address.

## Work on it

```bash
npm ci
npm run dev      # http://localhost:4321
npm run build    # writes ./dist
```

| To change | Edit |
|---|---|
| Name, links, menus, projects, chat models | `src/consts.ts` |
| Articles | `src/content/blog/*.md(x)` |
| Practice questions | `src/data/practice.ts` |
| Exam dates | `src/lib/examAlerts.ts` |
| AI tools: text and links | `src/data/tools.ts` |
| AI tools: code | `public/play/*.js` |
| Formulas, glossary | `src/data/` |
| GATE Tutor: questions and topics | `public/apps/gate-tutor/bank.js`, `concepts.js` |
| Income-tax rules by year | `public/apps/shared/tax.js` |

Links are made relative after each build by `scripts/relativize.mjs`, so the site works at any address or sub-folder.

## Database

Comments, likes, doubts and forum posts use the same Supabase project as the original site. To keep them separate, create a new free Supabase project and change `SUPABASE` in `src/consts.ts`. Without a database, everything is kept in the visitor's own browser.

**Free Supabase projects pause after about a week without use.** `.github/workflows/keep-awake.yml` reads a few rows twice a day to prevent that. If the project is already paused, open the Supabase dashboard and press **Resume project**. GitHub switches off scheduled jobs in a public repository after 60 days without a commit.

## The assistant

Ask Vidya answers at once from the site's own content. Visitors can also switch on an open-weight chat model (Qwen3, Llama 3.2, Qwen2.5 or SmolLM2 from Hugging Face). It downloads once and runs on their device, so there is no key, server or bill.

Articles are CC BY 4.0. Code is MIT. Models and data are credited on the AI playground page. The sentiment word list is from Pattern (PDDL) and the method from TextBlob (MIT). PDF reading uses pdf.js (Apache 2.0).
