# 09 · Benchmarks without confusion

> **Outcome:** Use leaderboards as a shortlist, understand what a score leaves out, and build a tiny evaluation for your own work.

[← Building AI apps](08-building-ai-apps.md) · [Contents](../NAVIGATION.md) · [Next: AI media →](10-ai-media.md)

**Snapshot verified:** 2026-07-17 · [Current numbers and links](../resources/benchmark-snapshot.md)

## There is no single “best model”

A model can lead a human-preference arena, lose on repository coding, cost too much for your volume, and still be the right choice for nuanced writing. Every benchmark measures a particular task under a particular setup.

Use benchmarks to answer: **Which two or three models should I test?** Not: **Which model should everyone use?**

## What major benchmarks tell you

| Benchmark | Useful signal | Important limitation |
|---|---|---|
| [LMArena](https://lmarena.ai/leaderboard/text) | blind human preference in side-by-side chats | audience/prompt mix, style preference, and new-model uncertainty |
| [Artificial Analysis](https://artificialanalysis.ai/leaderboards/models) | combined capability plus speed and price comparisons | composite weights may not match your work |
| [LiveBench](https://livebench.ai/) | frequently refreshed tasks designed to limit contamination | aggregate scores hide category differences |
| [SWE-bench Verified](https://www.swebench.com/verified.html) | resolving real GitHub issues in repositories | agent harness, tools, budget, and setup strongly affect results |
| provider model cards | intended use, first-party evaluations, limitations | selected by the model creator and not always comparable |

For images and video, arena rankings capture human preference but may not represent prompt adherence, editing consistency, typography, safety, rights, latency, or cost for your workflow.

## Read a leaderboard in seven questions

1. **What exact task is measured?** Chat preference is not factuality or coding.
2. **What model version and mode?** “Thinking,” effort, and preview variants are different configurations.
3. **What tools and harness?** Search, shell access, retries, and scaffolding can dominate agent results.
4. **What budget?** More tokens and test-time compute can improve quality and increase latency/cost.
5. **How large is uncertainty?** Close scores and overlapping confidence intervals may be a tie.
6. **How recent and reproducible?** Models and leaderboards change. Look for dates and methodology.
7. **What is missing?** Privacy, availability, language, accessibility, consistency, and your domain may not be measured.

## Snapshot, not a permanent ranking

As of the verification date, examples of current leaders included:

- **LMArena Text:** Claude Fable 5 and Claude Opus 4.6 Thinking at the top of the overall preference table.
- **LMArena Creative Writing:** Claude Fable 5 first, followed by Claude Opus 4.6 Thinking.
- **Artificial Analysis Intelligence:** Claude Fable 5 and GPT-5.6 Sol variants among the leaders, with Kimi K3 close behind.
- **Artificial Analysis Agentic:** GPT-5.6 Sol max and Claude Fable 5 at the top of its agentic index.
- **LiveBench:** GPT-5.2 High, Claude 4.6 Opus Thinking High Effort, GPT-5.6 Luna Max Effort, and GPT-5.2 Codex tightly grouped.
- **LMArena Text-to-Image:** GPT Image 2 (medium) led the snapshot.
- **LMArena Text-to-Video:** Gemini Omni Flash led with a preliminary score.

The [benchmark snapshot](../resources/benchmark-snapshot.md) records scores, confidence intervals where available, direct sources, and caveats. Open the live leaderboard before making an expensive decision.

## Why leaderboards disagree

- different tasks and graders
- different dates/model versions
- hidden versus public test cases
- human taste versus objective correctness
- tool-enabled agent versus raw model
- different reasoning budgets and sampling settings
- category averaging and weighting
- possible data contamination or benchmark optimization

Disagreement is information. It tells you model quality is multidimensional.

## Build a personal benchmark in one hour

### 1. Select 10 to 20 examples

Use real work. Include ordinary inputs, edge cases, one adversarial input, and examples that previously failed.

### 2. Define a rubric before seeing answers

Example for research summaries:

| Criterion | Weight | Scoring idea |
|---|---:|---|
| factual support | 40% | each claim traceable to supplied sources |
| coverage | 25% | required questions answered |
| usefulness | 20% | clear implications and next actions |
| format | 10% | follows requested structure |
| efficiency | 5% | reasonable latency/cost |

Add automatic checks where possible: valid schema, tests passing, citation URLs opening, expected terms present, forbidden claims absent.

### 3. Keep the comparison fair

- same input and instructions
- comparable reasoning/effort settings
- fresh sessions
- model identity hidden from human graders
- same tool access and token budget
- several runs if randomness matters

### 4. Record operational metrics

Quality alone is not enough. Track latency, cost, failure rate, manual corrections, rate limits, and availability.

### 5. Choose a threshold, not a trophy

Pick the least expensive model that reliably clears the bar. Keep a fallback for difficult cases. Repeat the evaluation when models, prompts, tools, or your input distribution change.

## Benchmark anti-patterns

- citing a rank without the date
- comparing different model modes as if they cost the same
- treating a one-point gap as meaningful without uncertainty
- using a coding benchmark to choose a writing model
- trusting a provider screenshot instead of methodology/live data
- optimizing a product for a public benchmark instead of user success
- hiding failed or inconvenient test examples

[Next: Direct AI images, voice, and video →](10-ai-media.md)
