# 02 · Choosing tools and models

> **Outcome:** Pick a sensible tool based on the task, data, budget, and amount of control you need.

[← AI without the hype](01-ai-without-the-hype.md) · [Contents](../NAVIGATION.md) · [Next: Prompting →](03-prompting.md)

## Start with the job

Model names change faster than the underlying jobs. Define the job first:

1. What goes in: a question, files, a codebase, images, audio, or live web data?
2. What comes out: advice, a draft, structured data, code changes, or published media?
3. How wrong can it be before there is real harm?
4. Can the input leave your device or organization?
5. Does it need to be fast, cheap, private, creative, or deeply analytical?

## The practical selection funnel

```mermaid
flowchart TD
    A["Define the task"] --> B{"Sensitive data?"}
    B -->|Yes| C["Approved enterprise or local tool"]
    B -->|No| D{"Needs files, web, or actions?"}
    D -->|Yes| E["Tool-enabled assistant"]
    D -->|No| F["General chat model"]
    C --> G["Test on real examples"]
    E --> G
    F --> G
```

## Tool categories

| Category | Best for | Watch for |
|---|---|---|
| general assistant | research, writing, analysis, files | usage limits, source quality, data settings |
| coding autocomplete | fast edits inside an editor | accepting plausible but wrong code |
| coding agent | multi-file tasks, tests, refactors | overly broad permissions and scope drift |
| app builder | quick websites and prototypes | lock-in, hidden complexity, production limits |
| local runner | privacy, offline use, experiments | hardware needs and weaker small models |
| model API | custom apps and automation | spend, rate limits, security, reliability |
| media generator | images, voice, music, video | rights, consent, consistency, watermarks |
| automation platform | connect triggers and services | silent failures, credential access, runaway loops |

## A seven-question scorecard

Score each candidate from 1 to 5. Weight the columns that matter for your task.

| Question | What to test |
|---|---|
| quality | Does it succeed on 10 examples from your real work? |
| grounding | Can it use your files or the live web and show sources? |
| control | Can you set output formats, permissions, and model options? |
| privacy | Where is data processed, retained, and used? |
| speed | Is the wait acceptable in the actual workflow? |
| cost | What happens after the free tier or at ten times the volume? |
| portability | Can you export prompts, code, data, and results? |

## Choosing model size and effort

- Use a **fast, inexpensive model** for extraction, classification, formatting, and simple drafts.
- Use a **strong general model** for mixed work, nuanced writing, and unfamiliar problems.
- Use a **reasoning/high-effort mode** for difficult debugging, planning, or constraint-heavy analysis.
- Use a **specialist model** when your own tests show a consistent advantage in code, media, translation, or another domain.
- Use a **local small model** when privacy/offline access matters more than frontier quality.

Escalate only when the cheaper option fails your evaluation. This “model ladder” keeps routine work fast and affordable.

## Free does not mean the same thing everywhere

| Label | What it usually means |
|---|---|
| free plan | recurring use with limits that the provider can change |
| free credits | a fixed amount that may expire or renew |
| free model/API | zero-priced inference with rate or availability limits |
| local/free software | no inference bill, but you supply hardware and electricity |
| open weights | downloadable model parameters under a specific license |
| open source | source is available under a license; this does not automatically include weights or training data |

Always read the current plan, privacy terms, and model license. The [free tool directory](../resources/free-tools.md) dates its checks and links to official pages.

## Do a bake-off in 20 minutes

1. Collect five typical examples and two difficult edge cases.
2. Use the same prompt and context with two or three candidates.
3. Hide the model names if possible.
4. Grade correctness, usefulness, format compliance, time, and estimated cost.
5. Choose the smallest/cheapest candidate that clears your threshold.
6. Keep the examples. They are the beginning of your evaluation set.

Do not ask a model to grade itself. Use objective checks, a rubric, or a reviewer who did not see which model produced each answer.

## Recommended default strategy

- Keep one general assistant for everyday work.
- Keep one coding assistant if you build software.
- Add a local runner only if offline/privacy or open-model experimentation matters.
- Add specialist tools only when a repeated task justifies another account and workflow.
- Review your stack quarterly. Remove tools that duplicate another tool without a measurable advantage.

## Red flags

- choosing from a viral screenshot without opening the source
- granting full filesystem, shell, or production access for a small task
- building around a free-tier limit with no fallback
- assuming a consumer plan is approved for confidential work
- selecting one global “best model” instead of matching model to job
- moving important work into a product with no export path

## Practice

Use the [model picker](../resources/model-picker.md) for one current task. Write down the winner and the reason in one sentence. If the reason is only “it ranks first,” run the bake-off.

[Next: Prompting that works →](03-prompting.md)
