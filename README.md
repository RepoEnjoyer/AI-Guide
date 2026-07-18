<div align="center">

![The Practical AI Guide](assets/hero.svg)

# The Practical AI Guide

### A friendly field manual for prompting, vibe coding, AI workflows, local models, media tools, and shipping reliable projects.

[![Beginner Friendly](https://img.shields.io/badge/level-beginner%20friendly-34d399?style=flat-square)](START_HERE.md)
[![No Math Required](https://img.shields.io/badge/math-not%20required-a78bfa?style=flat-square)](guide/01-ai-without-the-hype.md)
[![Last Verified](https://img.shields.io/badge/tools%20verified-2026--07--17-22d3ee?style=flat-square)](resources/free-tools.md)
[![License: CC BY 4.0](https://img.shields.io/badge/license-CC%20BY%204.0-f59e0b?style=flat-square)](LICENSE)

**[Start here](START_HERE.md) · [30-day plan](resources/30-day-learning-plan.md) · [Learn prompting](guide/03-prompting.md) · [Start vibe coding](guide/04-vibe-coding.md) · [Try a lab](labs/README.md) · [FAQ](FAQ.md)**

</div>

> [!NOTE]
> This is not an AI encyclopedia and it does not require calculus, vectors, or a computer science degree. It is a practical map for getting useful results, understanding the tradeoffs, and avoiding expensive mistakes.

## Choose your route

| I want to... | Start here | You will leave with... |
|---|---|---|
| understand AI without the hype | [AI without the hype](guide/01-ai-without-the-hype.md) | a clear mental model and realistic expectations |
| use the best free tools | [Free AI tools](resources/free-tools.md) | a verified, task-based shortlist |
| get consistently better answers | [Prompting](guide/03-prompting.md) | a reusable prompt method and repair tactics |
| build an app by talking to AI | [Vibe coding](guide/04-vibe-coding.md) | a safe spec-to-release workflow |
| use coding agents well | [Coding agents](guide/05-coding-agents.md) | guardrails, context files, and review habits |
| automate repetitive work | [Workflows and automation](guide/06-workflows-and-automation.md) | a trigger-to-review automation blueprint |
| keep data on my computer | [Local AI](guide/07-local-ai.md) | an Ollama/LM Studio starter plan |
| build an AI-powered product | [Build AI apps](guide/08-building-ai-apps.md) | a simple architecture and evaluation loop |
| compare models intelligently | [Benchmarks](guide/09-benchmarks.md) | a current snapshot and a way to test for yourself |
| create images, audio, or video | [AI media](guide/10-ai-media.md) | ethical, repeatable creative workflows |
| research, learn, and work faster | [Everyday workflows](guide/11-everyday-workflows.md) | recipes for research, study, writing, and planning |
| protect privacy and quality | [Safety and evaluation](guide/12-safety-privacy-evaluation.md) | a practical preflight and release checklist |
| turn a prototype into a product | [Prototype to production](guide/13-prototype-to-production.md) | a realistic path from demo to dependable software |
| stop losing context between sessions | [Context engineering](guide/14-context-engineering.md) | durable project memory and clean context packets |
| connect AI to files and apps | [MCP and tool connections](guide/15-mcp-and-tool-connections.md) | a permission and security review method |
| make AI usable by more people | [Accessible and inclusive AI](guide/16-accessible-and-inclusive-ai.md) | concrete interface, media, and evaluation checks |
| understand rights and responsibility | [Rights and governance](guide/17-rights-ethics-and-governance.md) | consent, disclosure, ownership, and risk controls |
| learn by doing | [Hands-on labs](labs/README.md) | five guided projects with evidence and rubrics |

## The guide at a glance

```mermaid
flowchart TD
    A["1. Understand"] --> B["2. Choose tools"]
    B --> C["3. Prompt clearly"]
    C --> D["4. Build or automate"]
    D --> E["5. Test and verify"]
    E --> F["6. Ship and improve"]
    F --> G["7. Save what worked"]
```

Each new task starts the loop again with better prompts, examples, evaluations, and project memory.

### Foundations

1. [AI without the hype](guide/01-ai-without-the-hype.md): what modern AI can and cannot do
2. [Choosing tools and models](guide/02-choosing-tools.md): match the tool to the job
3. [Prompting that works](guide/03-prompting.md): context, constraints, examples, and iteration

### Building

4. [Vibe coding](guide/04-vibe-coding.md): build with AI while staying in control
5. [Coding agents](guide/05-coding-agents.md): delegate bounded engineering tasks safely
6. [Workflows and automation](guide/06-workflows-and-automation.md): connect repeatable steps
7. [Local AI](guide/07-local-ai.md): private and offline-friendly models
8. [Building AI apps](guide/08-building-ai-apps.md): APIs, retrieval, tools, and evals

### Choosing and shipping

9. [Benchmarks without confusion](guide/09-benchmarks.md): what the scores really mean
10. [AI media](guide/10-ai-media.md): images, audio, video, and creative direction
11. [Everyday workflows](guide/11-everyday-workflows.md): research, learning, and productivity
12. [Safety, privacy, and evaluation](guide/12-safety-privacy-evaluation.md): earn trust through checks
13. [Prototype to production](guide/13-prototype-to-production.md): reliability, cost, and maintenance

### Connecting and governing

14. [Context engineering](guide/14-context-engineering.md): durable memory and relevant context
15. [MCP and tool connections](guide/15-mcp-and-tool-connections.md): useful integrations with narrow permissions
16. [Accessible and inclusive AI](guide/16-accessible-and-inclusive-ai.md): interfaces and media more people can use
17. [Rights, ethics, and governance](guide/17-rights-ethics-and-governance.md): consent, disclosure, accountability, and practical controls

### Practice

- [Five hands-on labs](labs/README.md): compare, build, automate, research, and hand off
- [Complete reading-notes app case study](case-studies/reading-notes-app.md): from vague idea to reliable slices
- [30-day learning plan](resources/30-day-learning-plan.md): one useful outcome per day

## What makes this useful

- **Task-first, not brand-first.** Start with the outcome, then choose a tool.
- **Free means clearly labeled.** A free plan, limited credits, or local software are not the same thing.
- **Current claims are dated.** Tool limits and benchmark standings move quickly.
- **Copy-ready building blocks.** Specs, prompts, checklists, and context files live in [`templates/`](templates/README.md).
- **Verification is part of the workflow.** AI output is a draft until tests, sources, or a human check it.
- **Friendly to non-developers.** Technical terms are translated in the [glossary](resources/glossary.md).

## Fast rules that prevent most failures

1. Give the model the goal, relevant context, constraints, and a definition of done.
2. Ask for a plan before asking for a large implementation.
3. Keep tasks small enough to inspect and reverse.
4. Never paste passwords, API keys, private customer data, or unreleased business information into an unapproved service.
5. Verify claims with primary sources and verify code with tests.
6. Use the cheapest capable model, not the largest model by habit.
7. Save decisions in files so the next AI session does not need to guess.
8. Treat benchmark leaders as candidates, then run your own small evaluation.

## Companion resources

| Resource | Purpose |
|---|---|
| [Free tool directory](resources/free-tools.md) | free plans, local options, limitations, and official links |
| [Model picker](resources/model-picker.md) | select by task, privacy, speed, and budget |
| [Benchmark snapshot](resources/benchmark-snapshot.md) | dated leaderboard results and caveats |
| [Workflow cookbook](resources/workflow-cookbook.md) | practical recipes from input to reviewed output |
| [Glossary](resources/glossary.md) | plain-English explanations of AI terms |
| [Prompt templates](templates/prompts/) | reusable prompts for research, coding, writing, and review |
| [Project templates](templates/project/) | PRD, agent instructions, decisions, and evaluation sets |
| [Cheat sheets](cheatsheets/) | one-screen reminders for prompting and vibe coding |
| [Hands-on labs](labs/README.md) | guided practice with rubrics and evidence |
| [30-day plan](resources/30-day-learning-plan.md) | structured path from first prompt to durable project |
| [FAQ](FAQ.md) | direct answers to common AI and vibe-coding questions |
| [Deepfake and scam defense](resources/deepfakes-and-scams.md) | a separate-channel verification playbook |
| [AI handoff](AI_HANDOFF.md) | memory and maintenance notes for future AI contributors |

## A living guide

AI products change quickly. Any time-sensitive page includes a **last verified** date and links to official sources. A tool appearing here is not an endorsement, and “free” does not mean unlimited or appropriate for sensitive data.

Found something stale or unclear? Read [CONTRIBUTING.md](CONTRIBUTING.md) and open an issue. Please include an official source and the date you checked it.

## License and credit

Created by **RepoEnjoyer**. Written content is available under [CC BY 4.0](LICENSE). Code snippets are available under [MIT](LICENSE-CODE).
