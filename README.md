<div align="center">

![The Practical AI Guide](assets/hero.svg)

# The Practical AI Guide

### A friendly field manual for prompting, vibe coding, local models, automation, AI media, and shipping work you can trust.

[![Beginner Friendly](https://img.shields.io/badge/level-beginner%20friendly-34d399?style=flat-square)](START_HERE.md)
[![17 Chapters](https://img.shields.io/badge/chapters-17-a78bfa?style=flat-square)](NAVIGATION.md)
[![5 Hands-on Labs](https://img.shields.io/badge/labs-5-22d3ee?style=flat-square)](labs/README.md)
[![Last Verified](https://img.shields.io/badge/tools%20verified-2026--07--17-f59e0b?style=flat-square)](resources/free-tools.md)
[![License: CC BY 4.0](https://img.shields.io/badge/license-CC%20BY%204.0-60a5fa?style=flat-square)](LICENSE)

**[Get a win in 5 minutes](START_HERE.md#your-first-five-minute-win) · [Pick a route](START_HERE.md#pick-your-route) · [Copy a template](templates/README.md) · [Try a lab](labs/README.md) · [Browse everything](NAVIGATION.md)**

</div>

> [!TIP]
> **New to AI?** Do not read this repository from top to bottom. Start with one real task and use the [five-minute walkthrough](START_HERE.md#your-first-five-minute-win).

## The whole guide in four moves

You do not need a hundred secret prompts. Remember this:

| Move | What it means | Question to ask |
|---|---|---|
| **1. CORE it** | Give context, name the outcome, set rules, and define evaluation. | What would a good result look like? |
| **2. Slice it** | Ask for the smallest useful piece, not the entire dream at once. | What can I inspect in one sitting? |
| **3. Prove it** | Check claims with sources and code with tests or real use. | What evidence says this works? |
| **4. Ship it** | Save the prompt, decision, and working version so you can recover. | Could I explain, repeat, or undo this? |

That is the field loop: **clear target, small step, visible proof, saved progress.** The rest of the guide teaches you how to use it for different kinds of work.

## Pick your mission

| I want to... | Best first stop | Useful next move |
|---|---|---|
| get better answers today | [Prompting that works](guide/03-prompting.md) | copy the [prompt card](templates/prompts/PROMPT_CARD.md) |
| build an app by talking to AI | [Vibe coding](guide/04-vibe-coding.md) | try the [vibe-coded app lab](labs/02-vibe-coded-app.md) |
| choose a model without getting lost | [Model picker](resources/model-picker.md) | run a [prompt bake-off](labs/01-prompt-bakeoff.md) |
| automate repetitive work | [Workflows and automation](guide/06-workflows-and-automation.md) | borrow a [workflow recipe](resources/workflow-cookbook.md) |
| keep my work private or offline | [Local AI](guide/07-local-ai.md) | use the [privacy checklist](cheatsheets/privacy-checklist.md) |
| use coding agents safely | [Coding agents](guide/05-coding-agents.md) | set up [project instructions](templates/project/AGENTS.md) |
| make images, audio, or video | [AI media](guide/10-ai-media.md) | plan a source-grounded creative workflow |
| research or study more effectively | [Everyday workflows](guide/11-everyday-workflows.md) | try the [research lab](labs/04-source-grounded-research.md) |
| turn a demo into a dependable product | [Prototype to production](guide/13-prototype-to-production.md) | work through the [ship checklist](guide/13-prototype-to-production.md#ship-checklist) |
| understand privacy, rights, and risk | [Safety and evaluation](guide/12-safety-privacy-evaluation.md) | review [rights and governance](guide/17-rights-ethics-and-governance.md) |

Still unsure? [Start here](START_HERE.md) asks only what you want to accomplish and points you to a short route.

## Try the method right now

Paste rough notes under this prompt:

```text
Context: These are messy notes from a project I want to finish.
Outcome: Turn them into a short action plan.
Rules: Keep every confirmed fact. Do not invent deadlines or owners.
Evaluation: The result must have a goal, the next three actions,
one unanswered question, and the first task I can finish in 15 minutes.

Notes:
[paste notes]
```

Then inspect the answer. If it is weak, do not start over. Repair it:

```text
The goal is accurate, but the actions are too broad.
Break each action into a step I can complete in one sitting.
Keep the confirmed facts and unanswered question unchanged.
```

That short exchange contains the core skill: define, inspect, correct, and keep what works.

## How the guide fits together

```mermaid
flowchart TD
    A["CORE the request"] --> B["Build one small slice"]
    B --> C["Check the evidence"]
    C --> D["Save and ship"]
    D --> E["Reuse what worked"]
```

### Learn the foundations

- [AI without the hype](guide/01-ai-without-the-hype.md): a plain-English mental model
- [Choosing tools](guide/02-choosing-tools.md): match the tool to the task
- [Prompting](guide/03-prompting.md): the CORE method and repair loop

### Build useful things

- [Vibe coding](guide/04-vibe-coding.md): turn ideas into inspectable slices
- [Coding agents](guide/05-coding-agents.md): delegate bounded work safely
- [Automation](guide/06-workflows-and-automation.md): connect repeatable steps
- [Local AI](guide/07-local-ai.md): run private and offline-friendly models
- [Building AI apps](guide/08-building-ai-apps.md): APIs, retrieval, tools, and evaluations

### Check, connect, and ship

- [Benchmarks](guide/09-benchmarks.md): read scores without falling for leaderboard hype
- [AI media](guide/10-ai-media.md): direct images, audio, and video responsibly
- [Everyday workflows](guide/11-everyday-workflows.md): research, learning, and planning
- [Safety and evaluation](guide/12-safety-privacy-evaluation.md): verify quality and protect data
- [Prototype to production](guide/13-prototype-to-production.md): reliability, cost, and maintenance
- [Context engineering](guide/14-context-engineering.md): preserve useful project memory
- [MCP and tools](guide/15-mcp-and-tool-connections.md): connect apps with narrow permissions
- [Accessible AI](guide/16-accessible-and-inclusive-ai.md): design for more people
- [Rights and governance](guide/17-rights-ethics-and-governance.md): consent, disclosure, and accountability

[Browse the complete table of contents →](NAVIGATION.md)

## Your field kit

| Grab this | When you need it |
|---|---|
| [Prompting cheat sheet](cheatsheets/prompting.md) | before sending or repairing a prompt |
| [Vibe coding cheat sheet](cheatsheets/vibe-coding.md) | during an AI coding session |
| [Privacy checklist](cheatsheets/privacy-checklist.md) | before sharing data with any tool |
| [Free tool directory](resources/free-tools.md) | when choosing a free plan or local option |
| [Model picker](resources/model-picker.md) | when two or more tools look equally good |
| [Prompt templates](templates/prompts/) | when starting research, coding, writing, or review |
| [Project templates](templates/project/) | when a project needs memory, decisions, and guardrails |
| [Five hands-on labs](labs/README.md) | when you learn best by doing |
| [30-day learning plan](resources/30-day-learning-plan.md) | when you want a structured path |
| [FAQ](FAQ.md) | when one question is blocking you |

## Rules that prevent most painful mistakes

1. Never paste passwords, API keys, private client data, or unreleased information into an unapproved service.
2. Ask for a plan before a large change, then work in small pieces you can inspect and reverse.
3. Verify current claims with primary sources and verify code with tests plus actual use.
4. Treat a fluent answer as a draft, not proof.
5. Use the cheapest capable model after testing it on your real task.
6. Save requirements and decisions in files instead of trusting chat memory.
7. Pause for experienced review around authentication, payments, sensitive data, destructive migrations, and high-stakes decisions.

## A living guide

AI products change quickly. Time-sensitive pages include a verification date and direct official sources. A tool appearing here is not an endorsement, and “free” does not mean unlimited or suitable for sensitive information.

Found something stale, confusing, or broken? Read [CONTRIBUTING.md](CONTRIBUTING.md) and open an issue with the official source and the date you checked it.

## License and credit

Created by **RepoEnjoyer**. Written and visual guide content is available under [CC BY 4.0](LICENSE). Code snippets are available under [MIT](LICENSE-CODE).
