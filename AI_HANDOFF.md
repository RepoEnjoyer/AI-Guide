# AI handoff and memory note

> Read this file before an AI-assisted maintenance session. It preserves intent, evidence standards, and next actions so the guide does not drift when chat history is missing.

## Mission

Make practical AI, vibe coding, prompting, workflows, and safety understandable to ordinary people. The guide should feel like a polished field manual: useful in minutes, deep enough to return to, and honest about uncertainty.

The public-facing memory system is: **CORE it, slice it, prove it, ship it.** Use it where it helps readers connect chapters, but do not force the phrase into every page.

## Audience

- beginners and non-technical readers
- vibe coders and independent builders
- creators, students, researchers, and knowledge workers
- developers who want practical AI operations without math-heavy theory

## Non-negotiable editorial rules

1. No math prerequisite. Define jargon in plain language.
2. Start from a reader outcome, not a product announcement.
3. Every chapter should include concrete steps, examples, failure modes, and a checkpoint/checklist.
4. Separate fact, inference, preference, and marketing claim.
5. Time-sensitive claims need a **Last verified: YYYY-MM-DD** date and direct official/primary link.
6. “Free” must specify free plan, credits, local software, or free API route plus its important limit.
7. Benchmarks are dated signals, never a universal “best model.” Include model mode, task, and setup caveats.
8. Privacy, source verification, permissions, and human review are part of the workflow, not an appendix.
9. Do not recommend unsafe shortcuts, leaked access, license violations, impersonation, or deceptive synthetic media.
10. Credit only **RepoEnjoyer** unless the repository owner explicitly changes this policy.
11. Avoid em dashes in prose. Prefer clear sentences, commas, parentheses, or colons.
12. Keep links relative for repository files and direct for external sources.

## Current information baseline

- Tool/pricing checks last performed **2026-07-17**.
- Benchmark snapshot last performed **2026-07-17**.
- MCP documentation/security guidance checked **2026-07-17**.
- Accessibility sources (W3C/WCAG) checked **2026-07-17**.
- EU AI Act awareness links/timeline checked **2026-07-17**; this is not legal advice and must be rechecked before use.
- Primary dynamic pages live in [`resources/free-tools.md`](resources/free-tools.md) and [`resources/benchmark-snapshot.md`](resources/benchmark-snapshot.md).
- Firebase Studio is a retirement/migration note, not a recommendation for new projects. Official sunset date recorded: 2027-03-22; new workspace/signup disabled from 2026-06-22.

## Repository map

| Path | Purpose |
|---|---|
| `README.md` | visual front door and route picker |
| `START_HERE.md` | beginner onboarding and learning paths |
| `guide/` | numbered long-form curriculum |
| `resources/` | current directories, benchmark data, glossary, recipes |
| `labs/` | five evidence-based practice exercises |
| `case-studies/` | complete examples showing decisions and failures |
| `templates/` | copy-ready prompts and project memory files |
| `cheatsheets/` | one-screen operating reminders |
| `scripts/` | dependency-free internal-link and freshness checks |
| `.github/` | contribution and automated link/Markdown checks |

## Maintenance workflow for the next AI

1. Read `README.md`, this file, and the file(s) being changed.
2. Inspect `git status` and preserve unrelated user work.
3. For current claims, browse the official source. Do not trust the old sentence merely because it is in the repository.
4. Make the smallest coherent update and update the verification date only for claims actually rechecked.
5. Search for duplicated claims that also require updating.
6. Run `node scripts/check-internal-links.mjs`, `node scripts/check-freshness.mjs --max-days=120`, and Markdown lint. Inspect every failure.
7. Summarize outcome, files, evidence, checks, and any unresolved uncertainty.

## Quality rubric (1 to 5 each)

- practical usefulness
- beginner clarity
- information architecture/navigation
- source quality and freshness
- concrete examples/templates
- risk and limitation honesty
- visual readability in GitHub Markdown
- internal link consistency

Do not publish a major chapter below 4 in any category.

## Suggested future additions

- open-model license comparison maintained from primary licenses
- runnable example repository paired with the vibe-coding lab
- additional case studies from research, media, and automation
- translations maintained by fluent contributors
- quarterly source review issue generated from freshness output

## Change log note template

```text
Date:
Goal:
Files changed:
Sources rechecked:
Decisions:
Checks run:
Known uncertainty:
Recommended next action:
```

## Definition of done for maintenance

- reader benefit is obvious
- navigation and neighboring chapters still work
- current claims have dated primary sources
- free-tier language includes the limit
- privacy/safety implications were considered
- Markdown and links were checked
- this handoff is updated when structure, mission, baseline, or future priorities change
